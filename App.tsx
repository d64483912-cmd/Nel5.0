import React, { useState, useEffect } from 'react';
import './index.css';
import { SplashScreen } from './components/views/SplashScreen';
import { WelcomeScreen } from './components/views/WelcomeScreen';
import { ChatInterface } from './components/views/ChatInterface';
import { NavigationDock } from './components/NavigationDock';
import { SettingsPanel } from './components/panels/SettingsPanel';
import { HistoryPanel } from './components/panels/HistoryPanel';
import { ProfilePanel } from './components/panels/ProfilePanel';
import { ViewState, Mode, ChatSession, UserSettings, Message } from './types';
import { MOCK_RESPONSES, MOCK_HISTORY } from './constants';
import clsx from 'clsx';

// Simple UUID fallback
const generateId = () => Math.random().toString(36).substr(2, 9);

export default function App() {
  const [view, setView] = useState<ViewState>('splash');
  const [currentMode, setCurrentMode] = useState<Mode>('clinical');
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [sessions, setSessions] = useState<ChatSession[]>(MOCK_HISTORY);
  const [settings, setSettings] = useState<UserSettings>({
    theme: 'system',
    fontSize: 'medium',
    aiStyle: 'evidence',
    showDisclaimer: true
  });
  const [isTyping, setIsTyping] = useState(false);

  // Theme Handling
  useEffect(() => {
    const root = window.document.documentElement;
    const isDark = settings.theme === 'dark' || (settings.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  const updateSession = (id: string, updater: (s: ChatSession) => ChatSession) => {
    setSessions(prev => prev.map(s => s.id === id ? updater(s) : s));
  };

  const processUserMessage = async (sessionId: string, text: string, mode: Mode) => {
    // 1. Add User Message
    const userMsg: Message = {
      id: generateId(),
      role: 'user',
      content: text,
      timestamp: Date.now()
    };
    
    // 2. Add Placeholder Bot Message
    const botMsgId = generateId();
    const botMsg: Message = {
      id: botMsgId,
      role: 'assistant',
      content: '',
      timestamp: Date.now(),
      isStreaming: true
    };

    // Update state synchronously for UI
    updateSession(sessionId, (s) => ({
      ...s,
      messages: [...s.messages, userMsg, botMsg],
      lastModified: Date.now()
    }));

    setIsTyping(true);

    // 3. Simulate AI Response (Mock)
    const keyword = Object.keys(MOCK_RESPONSES).find(k => text.toLowerCase().includes(k)) as keyof typeof MOCK_RESPONSES;
    const responseText = MOCK_RESPONSES[keyword] || MOCK_RESPONSES.default;

    let i = 0;
    const interval = setInterval(() => {
      // Simulate variable typing speed
      i += Math.floor(Math.random() * 5) + 2; 
      
      const currentText = responseText.slice(0, i);
      
      updateSession(sessionId, (s) => ({
        ...s,
        messages: s.messages.map(m => m.id === botMsgId ? { ...m, content: currentText } : m)
      }));

      if (i >= responseText.length) {
        clearInterval(interval);
        updateSession(sessionId, (s) => ({
          ...s,
          messages: s.messages.map(m => m.id === botMsgId ? { ...m, isStreaming: false } : m)
        }));
        setIsTyping(false);
      }
    }, 20);
  };

  const handleStartChat = (initialMessage: string, mode: Mode) => {
    const newSessionId = generateId();
    const newSession: ChatSession = {
      id: newSessionId,
      title: initialMessage.slice(0, 30) + (initialMessage.length > 30 ? '...' : ''),
      messages: [], // Will be populated by processUserMessage
      lastModified: Date.now(),
      mode
    };
    
    setSessions([newSession, ...sessions]);
    setCurrentSessionId(newSessionId);
    setCurrentMode(mode);
    setView('chat');
    
    // Trigger message processing
    processUserMessage(newSessionId, initialMessage, mode);
  };

  const handleSendMessage = (text: string, mode: Mode) => {
    if (!currentSessionId) return;
    processUserMessage(currentSessionId, text, mode);
  };

  const activeSession = sessions.find(s => s.id === currentSessionId);

  // Render logic based on view state
  const renderMainContent = () => {
    switch (view) {
      case 'splash':
        return <SplashScreen onComplete={() => setView('welcome')} />;
      case 'welcome':
        return <WelcomeScreen onStartChat={handleStartChat} />;
      case 'chat':
        if (!activeSession) return <div onClick={() => setView('welcome')}>Start New Chat</div>;
        return (
          <ChatInterface 
            session={activeSession} 
            onSendMessage={handleSendMessage}
            isTyping={isTyping}
            onBack={() => setView('welcome')}
            currentMode={currentMode}
            onModeChange={setCurrentMode}
          />
        );
      case 'settings':
        return <SettingsPanel settings={settings} onUpdate={(s) => setSettings({...settings, ...s})} />;
      case 'history':
        return (
          <HistoryPanel 
            sessions={sessions} 
            onSelectSession={(id) => { setCurrentSessionId(id); setView('chat'); }}
            onDeleteSession={(id) => setSessions(sessions.filter(s => s.id !== id))}
          />
        );
      case 'profile':
        return <ProfilePanel />;
    }
  };

  if (view === 'splash') return <SplashScreen onComplete={() => setView('welcome')} />;

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <main className="flex-1 relative overflow-hidden">
        {renderMainContent()}
      </main>
      
      {view !== 'welcome' && (
        <NavigationDock 
          currentView={view} 
          onNavigate={(v) => setView(v)} 
        />
      )}
    </div>
  );
}