import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const SplashScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [text, setText] = useState('');
  const fullText = "Nelson-GPT";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i + 1));
      i++;
      if (i > fullText.length) {
        clearInterval(interval);
        setTimeout(onComplete, 1200);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-nelson-bg-light dark:bg-nelson-bg-dark flex flex-col items-center justify-center z-50">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-nelson-text-main dark:text-white tracking-tight mb-2">
          {text}
          <span className="animate-pulse text-nelson-primary">|</span>
        </h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-nelson-text-muted dark:text-gray-400 mt-4 text-lg"
        >
          Trusted Pediatric AI
        </motion.p>
      </motion.div>
      
      <motion.div 
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 1.2 }}
         className="absolute bottom-10 text-xs text-nelson-text-muted dark:text-gray-600 uppercase tracking-widest font-semibold"
      >
        Powered by Nelson Textbook of Pediatrics
      </motion.div>
    </div>
  );
};
