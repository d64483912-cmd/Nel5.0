import React from 'react';
import { MessageSquare, Clock, Settings, User } from 'lucide-react';
import { ViewState } from '../types';
import clsx from 'clsx';

interface NavigationDockProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

export const NavigationDock: React.FC<NavigationDockProps> = ({ currentView, onNavigate }) => {
  const navItems = [
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'history', label: 'History', icon: Clock },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-white dark:bg-nelson-surface-dark border-t border-nelson-border-light dark:border-nelson-border-dark flex items-center justify-around px-4 z-40 pb-safe">
      {navItems.map((item) => {
        const isActive = currentView === item.id || (currentView === 'welcome' && item.id === 'chat');
        const Icon = item.icon;
        
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id as ViewState)}
            className="relative flex flex-col items-center justify-center w-full h-full group"
          >
            <div className={clsx(
              "p-1.5 rounded-xl transition-all duration-300",
              isActive ? "text-nelson-primary bg-amber-50 dark:bg-amber-900/20" : "text-nelson-text-muted hover:text-nelson-text-main dark:hover:text-gray-300"
            )}>
              <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className={clsx(
              "text-[10px] mt-1 font-medium transition-colors",
              isActive ? "text-nelson-primary" : "text-nelson-text-muted"
            )}>
              {item.label}
            </span>
            {isActive && (
              <span className="absolute top-0 w-8 h-0.5 bg-nelson-primary rounded-b-full shadow-[0_0_8px_rgba(217,119,6,0.6)]" />
            )}
          </button>
        );
      })}
    </div>
  );
};
