import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <div className="relative text-center pt-8 pb-16 sm:pt-12 sm:pb-20">
      
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-zinc-900 dark:text-white tracking-tighter mb-6 leading-tight"
      >
        Turn Notes Into <br className="hidden sm:block" />
        <span className="text-gradient bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400">
          Smart Memory.
        </span>
      </motion.h2>

      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="text-lg sm:text-xl text-zinc-700 dark:text-zinc-400 max-w-2xl mx-auto font-medium"
      >
        Experience the next generation of study tools. Generate high-fidelity flashcards, quizzes, and recall games instantly.
      </motion.p>
    </div>
  );
}
