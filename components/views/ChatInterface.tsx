import React, { useEffect, useRef, useState } from 'react';
import { ChatSession, Mode } from '../../types';
import { MarkdownRenderer } from '../ui/MarkdownRenderer';
import { ArrowLeft, Mic, Send, RotateCcw, Copy, Check, MoreVertical, Stethoscope, Book } from 'lucide-react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface ChatInterfaceProps {
  session: ChatSession;
  onSendMessage: (text: string, mode: Mode) => void;
  isTyping: boolean;
  onBack: () => void;
  currentMode: Mode;
  onModeChange: (m: Mode) => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  session,
  onSendMessage,
  isTyping,
  onBack,
  currentMode,
  onModeChange
}) => {
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [session.messages, isTyping]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSend = () => {
    if(!input.trim()) return;
    onSendMessage(input, currentMode);
    setInput('');
  };

  return (
    <div className="flex flex-col h-full bg-nelson-bg-light dark:bg-nelson-bg-dark relative">
      {/* Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-white/80 dark:bg-nelson-surface-dark/80 backdrop-blur-md border-b border-nelson-border-light dark:border-nelson-border-dark">
        <div className="flex items-center gap-3 overflow-hidden">
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <ArrowLeft size={20} className="text-nelson-text-main dark:text-white" />
          </button>
          <h2 className="font-semibold text-nelson-text-main dark:text-white truncate">
            {session.title || 'New Chat'}
          </h2>
        </div>
        <button className="p-2 -mr-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-nelson-text-muted">
          <MoreVertical size={20} />
        </button>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-8 pb-40 scroll-smooth">
        {session.messages.map((msg) => (
          <motion.div 
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={clsx(
              "flex flex-col max-w-3xl mx-auto",
              msg.role === 'user' ? "items-end" : "items-start"
            )}
          >
            {msg.role === 'user' ? (
              <div className="bg-[#F4EFEA] dark:bg-[#3A3632] text-nelson-text-main dark:text-gray-100 px-5 py-3 rounded-[20px] rounded-br-sm text-base md:text-lg max-w-[90%] shadow-sm">
                {msg.content}
              </div>
            ) : (
              <div className="w-full space-y-2">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-6 h-6 rounded-full bg-nelson-primary flex items-center justify-center">
                    <span className="text-white text-[10px] font-bold font-serif">N</span>
                  </div>
                  <span className="text-sm font-semibold text-nelson-text-main dark:text-white">Nelson-GPT</span>
                  {currentMode === 'clinical' && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-lime-100 text-lime-800 font-medium">Clinical Mode</span>
                  )}
                </div>
                <div className="pl-8 w-full">
                  <div className="bg-white dark:bg-nelson-surface-dark border border-nelson-border-light dark:border-nelson-border-dark p-4 md:p-6 rounded-[20px] rounded-tl-sm shadow-sm">
                    <MarkdownRenderer content={msg.content} />
                    
                    {/* Action Footer */}
                    {!msg.isStreaming && (
                      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-nelson-border-light dark:border-nelson-border-dark">
                        <button 
                          onClick={() => handleCopy(msg.content, msg.id)}
                          className="flex items-center gap-1.5 text-xs text-nelson-text-muted hover:text-nelson-primary transition-colors"
                        >
                          {copiedId === msg.id ? <Check size={14} /> : <Copy size={14} />}
                          {copiedId === msg.id ? 'Copied' : 'Copy'}
                        </button>
                        <button className="flex items-center gap-1.5 text-xs text-nelson-text-muted hover:text-nelson-primary transition-colors">
                          <RotateCcw size={14} />
                          Regenerate
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        ))}
        {isTyping && (
          <div className="flex flex-col items-start max-w-3xl mx-auto pl-8">
             <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-full bg-nelson-primary/50 flex items-center justify-center animate-pulse">
                  <span className="text-white text-[10px] font-bold font-serif">N</span>
                </div>
                <span className="text-sm font-medium text-nelson-text-muted">Thinking...</span>
             </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Dock */}
      <div className="fixed bottom-16 left-0 right-0 p-4 bg-gradient-to-t from-nelson-bg-light via-nelson-bg-light/95 to-transparent dark:from-nelson-bg-dark dark:via-nelson-bg-dark/95 z-20">
        <div className="max-w-3xl mx-auto relative">
            {/* Floating Mode Toggle */}
            <div className="absolute -top-10 left-0 flex gap-2">
               <button 
                 onClick={() => onModeChange('academic')}
                 className={clsx(
                    "p-1.5 rounded-full transition-colors border",
                    currentMode === 'academic' 
                      ? "bg-amber-100 border-amber-200 text-amber-800" 
                      : "bg-white dark:bg-nelson-surface-dark border-nelson-border-light dark:border-nelson-border-dark text-nelson-text-muted"
                 )}
                 title="Academic Mode"
               >
                 <Book size={16} />
               </button>
               <button 
                 onClick={() => onModeChange('clinical')}
                 className={clsx(
                    "p-1.5 rounded-full transition-colors border",
                    currentMode === 'clinical' 
                      ? "bg-lime-100 border-lime-200 text-lime-800" 
                      : "bg-white dark:bg-nelson-surface-dark border-nelson-border-light dark:border-nelson-border-dark text-nelson-text-muted"
                 )}
                 title="Clinical Mode"
               >
                 <Stethoscope size={16} />
               </button>
            </div>

            <div className="flex items-center gap-2 bg-white dark:bg-nelson-surface-dark p-2 rounded-full border border-nelson-border-light dark:border-nelson-border-dark shadow-lg">
                <button className="p-3 text-nelson-text-muted hover:text-nelson-primary transition-colors rounded-full hover:bg-black/5 dark:hover:bg-white/5">
                <Mic size={20} />
                </button>
                <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={currentMode === 'clinical' ? "Ask clinical question..." : "Ask academic question..."}
                className="flex-1 bg-transparent outline-none text-nelson-text-main dark:text-white placeholder:text-nelson-text-muted"
                />
                <button 
                onClick={handleSend}
                disabled={!input.trim()}
                className={clsx(
                    "p-3 rounded-full transition-all duration-200",
                    input.trim() 
                    ? "bg-nelson-primary text-white shadow-md hover:scale-105" 
                    : "bg-nelson-bg-light dark:bg-gray-800 text-nelson-text-muted dark:text-gray-500"
                )}
                >
                <Send size={20} className={input.trim() ? "translate-x-0.5 translate-y-0.5" : ""} />
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};