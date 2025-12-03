import React from 'react';
import { UserSettings } from '../../types';
import { Moon, Sun, Monitor, Type, ShieldAlert, FileText } from 'lucide-react';
import clsx from 'clsx';

interface SettingsPanelProps {
  settings: UserSettings;
  onUpdate: (s: Partial<UserSettings>) => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, onUpdate }) => {
  return (
    <div className="flex flex-col h-full bg-nelson-bg-light dark:bg-nelson-bg-dark overflow-y-auto pb-20">
      <div className="p-6">
        <h2 className="text-2xl font-bold font-serif text-nelson-text-main dark:text-white mb-6">Settings</h2>
        
        <div className="space-y-8">
          {/* Appearance */}
          <section>
            <h3 className="text-sm font-semibold text-nelson-text-muted uppercase tracking-wider mb-3">Appearance</h3>
            <div className="bg-white dark:bg-nelson-surface-dark rounded-xl border border-nelson-border-light dark:border-nelson-border-dark overflow-hidden">
              <div className="flex divide-x divide-nelson-border-light dark:divide-nelson-border-dark">
                <button 
                  onClick={() => onUpdate({ theme: 'light' })}
                  className={clsx(
                    "flex-1 p-4 flex flex-col items-center gap-2 transition-colors",
                    settings.theme === 'light' ? "bg-amber-50 dark:bg-amber-900/20 text-nelson-primary" : "hover:bg-gray-50 dark:hover:bg-white/5 text-nelson-text-muted"
                  )}
                >
                  <Sun size={24} />
                  <span className="text-xs font-medium">Light</span>
                </button>
                <button 
                  onClick={() => onUpdate({ theme: 'dark' })}
                  className={clsx(
                    "flex-1 p-4 flex flex-col items-center gap-2 transition-colors",
                    settings.theme === 'dark' ? "bg-amber-50 dark:bg-amber-900/20 text-nelson-primary" : "hover:bg-gray-50 dark:hover:bg-white/5 text-nelson-text-muted"
                  )}
                >
                  <Moon size={24} />
                  <span className="text-xs font-medium">Dark</span>
                </button>
                <button 
                  onClick={() => onUpdate({ theme: 'system' })}
                  className={clsx(
                    "flex-1 p-4 flex flex-col items-center gap-2 transition-colors",
                    settings.theme === 'system' ? "bg-amber-50 dark:bg-amber-900/20 text-nelson-primary" : "hover:bg-gray-50 dark:hover:bg-white/5 text-nelson-text-muted"
                  )}
                >
                  <Monitor size={24} />
                  <span className="text-xs font-medium">Auto</span>
                </button>
              </div>
            </div>
          </section>

          {/* Text Size */}
          <section>
             <h3 className="text-sm font-semibold text-nelson-text-muted uppercase tracking-wider mb-3">Text Size</h3>
             <div className="bg-white dark:bg-nelson-surface-dark rounded-xl border border-nelson-border-light dark:border-nelson-border-dark p-4">
                <div className="flex items-center justify-between">
                   <Type size={16} />
                   <div className="flex-1 mx-4 relative h-1 bg-nelson-border-light dark:bg-nelson-border-dark rounded-full">
                      <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between">
                         {(['small', 'medium', 'large'] as const).map((size) => (
                           <button 
                             key={size}
                             onClick={() => onUpdate({ fontSize: size })}
                             className={clsx(
                               "w-4 h-4 rounded-full border-2 transition-all",
                               settings.fontSize === size 
                                ? "bg-nelson-primary border-nelson-primary scale-125" 
                                : "bg-white border-gray-300 dark:border-gray-600"
                             )}
                           />
                         ))}
                      </div>
                   </div>
                   <Type size={24} />
                </div>
                <div className="flex justify-between mt-2 text-xs text-nelson-text-muted">
                    <span>Small</span>
                    <span>Medium</span>
                    <span>Large</span>
                </div>
             </div>
          </section>

          {/* AI Style */}
          <section>
             <h3 className="text-sm font-semibold text-nelson-text-muted uppercase tracking-wider mb-3">Response Style</h3>
             <div className="bg-white dark:bg-nelson-surface-dark rounded-xl border border-nelson-border-light dark:border-nelson-border-dark flex flex-col divide-y divide-nelson-border-light dark:divide-nelson-border-dark">
                {[
                  { id: 'concise', label: 'Concise', desc: 'Brief, direct answers' },
                  { id: 'detailed', label: 'Detailed', desc: 'Comprehensive explanations' },
                  { id: 'evidence', label: 'Evidence-Based', desc: 'Heavy citation focus' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onUpdate({ aiStyle: item.id as any })}
                    className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors text-left"
                  >
                     <div>
                        <div className="text-sm font-medium text-nelson-text-main dark:text-white">{item.label}</div>
                        <div className="text-xs text-nelson-text-muted">{item.desc}</div>
                     </div>
                     {settings.aiStyle === item.id && <div className="w-2 h-2 rounded-full bg-nelson-primary" />}
                  </button>
                ))}
             </div>
          </section>

          {/* Info */}
          <section>
             <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-4 flex gap-3 border border-amber-100 dark:border-amber-900/30">
                <ShieldAlert className="text-nelson-primary shrink-0" size={20} />
                <div>
                   <h4 className="text-sm font-semibold text-amber-800 dark:text-amber-200">Medical Disclaimer</h4>
                   <p className="text-xs text-amber-700/80 dark:text-amber-300/70 mt-1">
                      Nelson-GPT is an AI assistant for educational and reference purposes only. Always verify with clinical judgment.
                   </p>
                </div>
             </div>
          </section>

          <div className="flex justify-center pt-8">
             <span className="text-xs text-nelson-text-muted flex items-center gap-1">
               <FileText size={12} />
               v1.0.2 • Nelson Textbook 21st Ed.
             </span>
          </div>
        </div>
      </div>
    </div>
  );
};
