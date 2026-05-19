import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { Copy, Check, ChevronDown } from 'lucide-react';

export default function QuestionsList({ items }) {
  if (!items || !Array.isArray(items) || items.length === 0) return null;

  return (
    <motion.div 
      initial="hidden" animate="show"
      variants={{
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.08 } }
      }}
      className="max-w-3xl mx-auto space-y-4"
    >
      {items.map((item, index) => (
        <QuestionItem key={index} item={item} index={index} />
      ))}
    </motion.div>
  );
}

function QuestionItem({ item, index }) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`Q: ${item.question}\n\nA: ${item.answer}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
      className={`glass rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'border-indigo-300 shadow-md dark:border-indigo-500/30 dark:shadow-indigo-500/5 bg-white dark:bg-transparent' : 'bg-white/80 dark:bg-transparent'}`}
    >
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="p-5 sm:p-6 cursor-pointer flex justify-between items-start hover:bg-zinc-50 dark:hover:bg-black/40 transition-colors group"
      >
        <div className="flex space-x-4 flex-1">
          <span className="flex-shrink-0 text-sm font-bold font-mono text-zinc-500 dark:text-zinc-500 mt-0.5">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className={`text-base sm:text-lg font-bold transition-colors ${isOpen ? 'text-indigo-700 dark:text-indigo-400' : 'text-zinc-900 dark:text-zinc-200'}`}>
            {item.question}
          </h3>
        </div>
        
        <div className="flex items-center space-x-3 ml-4">
          <button 
            onClick={handleCopy}
            className="p-2 rounded-full opacity-0 group-hover:opacity-100 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-all"
          >
            {copied ? <Check className="w-4 h-4 text-green-600 dark:text-green-500" /> : <Copy className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />}
          </button>
          <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <ChevronDown className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-zinc-200 dark:border-white/5 bg-zinc-50 dark:bg-black/40"
          >
            <div className="p-5 sm:p-6 sm:pl-12">
              <div className="prose prose-zinc dark:prose-invert max-w-none prose-p:leading-loose prose-p:text-zinc-700 dark:prose-p:text-zinc-300 marker:text-indigo-600 dark:marker:text-indigo-400 prose-strong:text-zinc-900 dark:prose-strong:text-white text-sm sm:text-base font-medium">
                <ReactMarkdown>{item.answer}</ReactMarkdown>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
