import { Moon, Sun, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar({ theme, toggleTheme }) {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-50 px-4 py-4 sm:px-6 lg:px-8 border-b border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-2xl"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3 group cursor-pointer">
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-500 dark:bg-gradient-to-r dark:from-indigo-500 dark:to-purple-500 blur-lg opacity-20 dark:opacity-40 group-hover:opacity-40 dark:group-hover:opacity-70 transition-opacity duration-500"></div>
            <div className="relative bg-zinc-900 dark:bg-white p-2 rounded-xl border border-zinc-200 dark:border-white/10 shadow-lg overflow-hidden">
              <div className="absolute inset-0 bg-indigo-500/10 dark:bg-gradient-to-tr dark:from-indigo-500/20 dark:to-purple-500/20"></div>
              <Layers className="w-5 h-5 text-white dark:text-zinc-900 relative z-10" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-transparent dark:group-hover:bg-clip-text dark:group-hover:bg-gradient-to-r dark:group-hover:from-indigo-400 dark:group-hover:to-purple-400 transition-all duration-300">
              Recallify
            </h1>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleTheme}
            className="relative p-2 rounded-full hover:bg-zinc-200 dark:hover:bg-white/10 transition-colors group"
            aria-label="Toggle dark mode"
          >
            <motion.div
              initial={false}
              animate={{ rotate: theme === 'light' ? 0 : 180 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4 text-zinc-800" />
              ) : (
                <Sun className="w-4 h-4 text-zinc-200" />
              )}
            </motion.div>
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
