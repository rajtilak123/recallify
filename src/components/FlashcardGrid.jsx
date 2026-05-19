import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check } from 'lucide-react';

export default function FlashcardGrid({ items }) {
  if (!items || !Array.isArray(items) || items.length === 0) return null;

  return (
    <motion.div 
      initial="hidden"
      animate="show"
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { staggerChildren: 0.1 }
        }
      }}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
    >
      {items.map((item, index) => (
        <Flashcard key={index} item={item} />
      ))}
    </motion.div>
  );
}

function Flashcard({ item }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`Q: ${item.question}\nA: ${item.answer}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      variants={{
        hidden: { opacity: 0, y: 30, scale: 0.9 },
        show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 300, damping: 24 } }
      }}
      className="perspective-1000 h-[320px] cursor-pointer relative group"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      {/* Ambient hover glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 dark:from-indigo-500/20 dark:to-purple-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
      
      <button 
        onClick={handleCopy}
        className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/5 hover:bg-black/10 dark:bg-white/10 dark:hover:bg-white/20 backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-green-600 dark:text-green-400" /> : <Copy className="w-3.5 h-3.5 text-zinc-700 dark:text-zinc-300" />}
      </button>

      <motion.div
        className="w-full h-full transform-style-3d relative rounded-3xl"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        {/* Front */}
        <div className="absolute inset-0 backface-hidden glass bg-white/90 dark:bg-[#111]/70 rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-lg dark:shadow-sm border border-zinc-200 dark:border-white/5">
          <div className="absolute inset-[1px] rounded-3xl border border-white/60 dark:border-white/5 pointer-events-none" />
          <span className="absolute top-6 left-6 text-[10px] font-bold text-zinc-500 dark:text-zinc-500 uppercase tracking-widest">
            Front
          </span>
          <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 leading-snug">
            {item.question}
          </h3>
        </div>

        {/* Back */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-zinc-900 dark:bg-white rounded-3xl p-8 flex flex-col items-center justify-center text-center overflow-y-auto shadow-2xl border border-zinc-800 dark:border-white">
          <div className="absolute inset-[1px] rounded-3xl border border-white/10 dark:border-black/5 pointer-events-none" />
          <span className="absolute top-6 left-6 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
            Back
          </span>
          <p className="text-lg text-zinc-200 dark:text-zinc-800 leading-relaxed font-semibold">
            {item.answer}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
