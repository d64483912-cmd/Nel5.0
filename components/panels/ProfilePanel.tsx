import React from 'react';
import { User, Mail, Award, LogOut } from 'lucide-react';

export const ProfilePanel: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-nelson-bg-light dark:bg-nelson-bg-dark overflow-y-auto pb-20">
      <div className="p-6">
        <h2 className="text-2xl font-bold font-serif text-nelson-text-main dark:text-white mb-6">Profile</h2>
        
        <div className="bg-white dark:bg-nelson-surface-dark rounded-2xl p-6 border border-nelson-border-light dark:border-nelson-border-dark flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center text-amber-600 dark:text-amber-400">
             <User size={32} />
          </div>
          <div>
             <h3 className="text-xl font-bold text-nelson-text-main dark:text-white">Dr. House</h3>
             <p className="text-nelson-text-muted">Pediatric Resident</p>
          </div>
        </div>

        <div className="space-y-2">
           <div className="bg-white dark:bg-nelson-surface-dark p-4 rounded-xl border border-nelson-border-light dark:border-nelson-border-dark flex items-center gap-3">
              <Mail className="text-nelson-text-muted" size={20} />
              <div className="flex-1">
                 <div className="text-xs text-nelson-text-muted">Email</div>
                 <div className="text-sm font-medium text-nelson-text-main dark:text-white">greg@princeton.edu</div>
              </div>
           </div>
           
           <div className="bg-white dark:bg-nelson-surface-dark p-4 rounded-xl border border-nelson-border-light dark:border-nelson-border-dark flex items-center gap-3">
              <Award className="text-nelson-text-muted" size={20} />
              <div className="flex-1">
                 <div className="text-xs text-nelson-text-muted">Subscription</div>
                 <div className="text-sm font-medium text-nelson-text-main dark:text-white">Pro Plan (Active)</div>
              </div>
           </div>
        </div>

        <button className="mt-8 w-full py-3 rounded-xl border border-red-200 dark:border-red-900/30 text-red-600 dark:text-red-400 font-medium flex items-center justify-center gap-2 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors">
           <LogOut size={18} />
           Sign Out
        </button>
      </div>
    </div>
  );
};
