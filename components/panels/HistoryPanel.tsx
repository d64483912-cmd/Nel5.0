import React from 'react';
import { ChatSession } from '../../types';
import { Clock, MessageSquare, Trash2, Pin } from 'lucide-react';
import clsx from 'clsx';

interface HistoryPanelProps {
  sessions: ChatSession[];
  onSelectSession: (id: string) => void;
  onDeleteSession: (id: string) => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ sessions, onSelectSession, onDeleteSession }) => {
  return (
    <div className="flex flex-col h-full bg-nelson-bg-light dark:bg-nelson-bg-dark overflow-y-auto pb-20">
      <div className="p-6">
        <h2 className="text-2xl font-bold font-serif text-nelson-text-main dark:text-white mb-6">History</h2>
        
        {sessions.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-nelson-text-muted">
            <Clock size={48} strokeWidth={1} className="mb-4 opacity-50" />
            <p>No recent conversations</p>
          </div>
        ) : (
          <div className="space-y-3">
             {sessions.map((session) => (
               <div 
                 key={session.id}
                 className="group bg-white dark:bg-nelson-surface-dark p-4 rounded-xl border border-nelson-border-light dark:border-nelson-border-dark hover:border-nelson-primary/50 dark:hover:border-nelson-primary/50 transition-all cursor-pointer relative"
                 onClick={() => onSelectSession(session.id)}
               >
                 <div className="flex items-start justify-between">
                   <div className="flex items-center gap-3">
                     <div className={clsx(
                       "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                       session.mode === 'clinical' ? "bg-lime-100 text-lime-700 dark:bg-lime-900/30 dark:text-lime-300" : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300"
                     )}>
                       <MessageSquare size={18} />
                     </div>
                     <div>
                       <h3 className="font-semibold text-nelson-text-main dark:text-white line-clamp-1">{session.title}</h3>
                       <p className="text-xs text-nelson-text-muted mt-0.5">
                         {new Date(session.lastModified).toLocaleDateString()} • {session.messages.length} messages
                       </p>
                     </div>
                   </div>
                   <button 
                     onClick={(e) => { e.stopPropagation(); onDeleteSession(session.id); }}
                     className="p-2 text-nelson-text-muted hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                   >
                     <Trash2 size={16} />
                   </button>
                 </div>
               </div>
             ))}
          </div>
        )}
      </div>
    </div>
  );
};
