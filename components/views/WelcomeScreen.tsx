import React, { useState } from 'react';
import { Mode } from '../../types';
import { ArrowUp, Book, Stethoscope } from 'lucide-react';
import { SUGGESTED_QUESTIONS } from '../../constants';
import clsx from 'clsx';
import { motion } from 'framer-motion';

interface WelcomeScreenProps {
  onStartChat: (message: string, mode: Mode) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStartChat }) => {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<Mode>('clinical');

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (input.trim()) {
      onStartChat(input, mode);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 pb-20 pt-10 max-w-2xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <h1 className="text-3xl font-bold tracking-tight text-nelson-text-main dark:text-white mb-2 font-serif">
          Nelson-GPT
        </h1>
        <p className="text-nelson-text-muted dark:text-gray-400 font-medium">
          Trusted Pediatric AI
        </p>
      </motion.div>

      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full bg-white dark:bg-nelson-surface-dark rounded-[24px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] dark:shadow-none border border-nelson-border-light dark:border-nelson-border-dark p-4 relative overflow-hidden"
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit();
            }
          }}
          placeholder="Ask about pediatric conditions, guidelines, or treatments..."
          className="w-full h-32 bg-transparent text-lg resize-none outline-none placeholder:text-nelson-text-muted/60 dark:text-white"
          autoFocus
        />

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2 bg-nelson-bg-light dark:bg-[#1A1918] p-1 rounded-full border border-nelson-border-light dark:border-nelson-border-dark">
            <button
              onClick={() => setMode('academic')}
              className={clsx(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all",
                mode === 'academic' 
                  ? "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200" 
                  : "text-nelson-text-muted hover:text-nelson-text-main"
              )}
            >
              <Book size={14} />
              Academic
            </button>
            <button
              onClick={() => setMode('clinical')}
              className={clsx(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all",
                mode === 'clinical' 
                  ? "bg-lime-100 text-lime-800 dark:bg-lime-900/40 dark:text-lime-200" 
                  : "text-nelson-text-muted hover:text-nelson-text-main"
              )}
            >
              <Stethoscope size={14} />
              Clinical
            </button>
          </div>

          <button
            onClick={handleSubmit}
            disabled={!input.trim()}
            className={clsx(
              "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200",
              input.trim() 
                ? "bg-nelson-primary text-white hover:scale-105 shadow-lg shadow-amber-500/30" 
                : "bg-nelson-border-light dark:bg-nelson-border-dark text-nelson-text-muted cursor-not-allowed"
            )}
          >
            <ArrowUp size={20} strokeWidth={3} />
          </button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-8 w-full"
      >
        <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-hide">
          {SUGGESTED_QUESTIONS.map((q, idx) => (
            <button
              key={idx}
              onClick={() => onStartChat(q, mode)}
              className="flex-shrink-0 px-4 py-2 bg-white dark:bg-nelson-surface-dark border border-nelson-border-light dark:border-nelson-border-dark rounded-xl text-sm text-nelson-text-muted hover:border-nelson-primary hover:text-nelson-primary transition-colors whitespace-nowrap"
            >
              {q}
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
