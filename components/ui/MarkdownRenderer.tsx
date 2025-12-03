import React from 'react';
import ReactMarkdown from 'react-markdown';
import { MOCK_CITATIONS } from '../../constants';
import { BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MarkdownRendererProps {
  content: string;
}

const CitationBadge: React.FC<{ id: string }> = ({ id }) => {
  const citation = MOCK_CITATIONS[id];
  const [isHovered, setIsHovered] = React.useState(false);

  if (!citation) return <sup className="text-xs text-nelson-primary font-bold">[{id}]</sup>;

  return (
    <span 
      className="relative inline-block align-super"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button className="text-[10px] font-bold text-nelson-primary bg-amber-100 dark:bg-amber-900/30 px-1.5 py-0.5 rounded-full hover:bg-amber-200 dark:hover:bg-amber-800 transition-colors mx-0.5 cursor-pointer">
        {id}
      </button>
      
      <AnimatePresence>
        {isHovered && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-white dark:bg-nelson-surface-dark rounded-xl shadow-xl border border-nelson-border-light dark:border-nelson-border-dark text-left"
          >
            <div className="flex items-start gap-2 mb-1">
              <BookOpen className="w-3 h-3 text-nelson-primary mt-1 shrink-0" />
              <p className="text-xs font-semibold text-nelson-text-main dark:text-gray-200">
                {citation.source}
              </p>
            </div>
            <p className="text-[10px] text-nelson-text-muted mb-2">
              {citation.chapter}, p.{citation.page}
            </p>
            <div className="text-xs text-nelson-text-main dark:text-gray-300 italic bg-nelson-bg-light dark:bg-black/20 p-2 rounded">
              "{citation.excerpt}"
            </div>
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white dark:bg-nelson-surface-dark border-b border-r border-nelson-border-light dark:border-nelson-border-dark rotate-45"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
};

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  // Custom parsing to handle [1], [2] citation style
  // We'll replace them with a unique delimiter we can target in components, or use a rehype plugin.
  // For simplicity without heavy deps, we can preprocess or use a custom component logic.
  
  // Simple regex replacement approach for this demo:
  // Split text by citation markers.
  const parts = content.split(/(\[\d+\])/g);

  return (
    <div className="prose prose-stone dark:prose-invert prose-p:leading-relaxed prose-headings:font-semibold prose-headings:text-nelson-text-main dark:prose-headings:text-white max-w-none text-sm md:text-base">
      {parts.map((part, index) => {
        const match = part.match(/^\[(\d+)\]$/);
        if (match) {
          return <CitationBadge key={index} id={match[1]} />;
        }
        return (
          <ReactMarkdown 
            key={index}
            components={{
                // Custom handling for inline elements if needed
                p: ({node, ...props}) => <span {...props} />, // Render inline to avoid block breaking around citations if simply splitting
            }}
          >
            {part}
          </ReactMarkdown>
        );
      })}
    </div>
  );
};
