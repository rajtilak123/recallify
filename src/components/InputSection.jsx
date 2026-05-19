import { Sparkles, Trash2, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

export default function InputSection({ notes, setNotes, onGenerate, onClear, loading, hasData }) {
  const maxLength = 5000;
  
  return (
    <div className="w-full max-w-4xl mx-auto glass rounded-[32px] p-2 relative overflow-hidden group shadow-lg dark:shadow-none">
      
      {/* Animated Gradient Border effect via pseudo-element container */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 dark:from-indigo-500/20 dark:via-purple-500/20 dark:to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      
      <div className="relative bg-white/95 dark:bg-[#0a0a0a]/80 backdrop-blur-3xl rounded-[28px] p-6 sm:p-8 border border-zinc-200/50 dark:border-white/5 h-full">
        <div className="flex justify-between items-center mb-6">
          <label htmlFor="notes" className="text-sm font-bold tracking-wide text-zinc-900 dark:text-zinc-300 uppercase">
            Source Material
          </label>
          {notes.length > 0 && (
            <button
              onClick={onClear}
              disabled={loading}
              className="text-xs font-semibold text-zinc-600 dark:text-zinc-500 hover:text-red-600 dark:hover:text-red-500 transition-colors flex items-center space-x-1.5 disabled:opacity-50 px-3 py-1.5 rounded-full hover:bg-red-50 dark:hover:bg-red-500/10"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>

        <div className="relative">
          <textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value.slice(0, maxLength))}
            placeholder="Paste your lecture notes, documents, or articles here..."
            className="w-full h-56 sm:h-64 p-5 rounded-2xl bg-zinc-50 dark:bg-black/40 border border-zinc-200 dark:border-zinc-800 
              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none transition-all duration-300
              text-zinc-900 dark:text-zinc-200 placeholder-zinc-500 dark:placeholder-zinc-600 text-base leading-relaxed
              shadow-inner"
            disabled={loading}
          />
        </div>
        
        <div className="mt-5 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
          <div className="text-xs font-semibold text-zinc-600 dark:text-zinc-500 flex items-center space-x-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
            <span>{notes.length} / {maxLength} chars</span>
          </div>
          
          <div className="flex space-x-3 w-full sm:w-auto">
            {hasData && notes.trim() && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onGenerate}
                disabled={loading}
                className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 text-zinc-800 dark:text-zinc-300 font-bold hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 shadow-sm"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                <span>Retry</span>
              </motion.button>
            )}
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onGenerate}
              disabled={loading || !notes.trim()}
              className="flex-1 sm:flex-none relative overflow-hidden group px-8 py-2.5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-black font-bold shadow-xl transition-all disabled:opacity-50 cursor-pointer border border-zinc-900 dark:border-white"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-center justify-center space-x-2">
                <Sparkles className="w-4 h-4 group-hover:animate-pulse" />
                <span>Synthesize</span>
              </div>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
