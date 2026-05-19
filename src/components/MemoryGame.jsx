import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb } from 'lucide-react';

export default function MemoryGame({ items }) {
  if (!items || !Array.isArray(items) || items.length === 0) return null;

  return (
    <motion.div 
      initial="hidden" animate="show"
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
      className="max-w-3xl mx-auto grid gap-4"
    >
      <div className="flex items-center justify-center space-x-2 mb-6">
        <Lightbulb className="w-5 h-5 text-indigo-600 dark:text-indigo-500" />
        <span className="text-sm font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-widest">Active Recall</span>
      </div>
      
      {items.map((item, index) => (
        <MemoryCard key={index} item={item} />
      ))}
    </motion.div>
  );
}

function MemoryCard({ item }) {
  const [revealed, setRevealed] = useState(false);
  const parts = item.sentence.split('___');

  return (
    <motion.div
      variants={{ hidden: { opacity: 0, scale: 0.98 }, show: { opacity: 1, scale: 1 } }}
      className={`glass p-6 sm:p-8 rounded-2xl flex items-center justify-between group cursor-pointer transition-all duration-300 shadow-sm dark:shadow-none
        ${revealed 
          ? 'border-green-400 dark:border-green-500/30 bg-green-50 dark:bg-green-900/10' 
          : 'hover:border-indigo-400 dark:hover:border-indigo-500/30 bg-white/90 dark:bg-black/20'}`}
      onClick={() => setRevealed(true)}
    >
      <div className="text-base sm:text-lg text-zinc-800 dark:text-zinc-300 leading-relaxed font-semibold">
        {parts[0]}
        <span 
          className={`relative inline-flex items-center justify-center mx-1.5 px-3 py-1 rounded-lg transition-all duration-500 font-bold overflow-hidden
            ${revealed 
              ? 'text-green-800 dark:text-green-400' 
              : 'bg-zinc-200 dark:bg-zinc-800 text-transparent min-w-[120px] shadow-inner border border-zinc-300 dark:border-zinc-700'
            }`}
        >
          {revealed && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="absolute inset-0 bg-green-200 dark:bg-green-900/30 rounded-lg"
            />
          )}
          <span className="relative z-10">{item.answer}</span>
          
          {/* Unrevealed dashed line */}
          {!revealed && <div className="absolute bottom-2 left-3 right-3 h-[2px] bg-zinc-400 dark:bg-zinc-500 border-dashed border-b-2" />}
        </span>
        {parts[1]}
      </div>
    </motion.div>
  );
}
