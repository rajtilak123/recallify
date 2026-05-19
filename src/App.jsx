import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import InputSection from './components/InputSection';
import FlashcardGrid from './components/FlashcardGrid';
import QuestionsList from './components/QuestionsList';
import MemoryGame from './components/MemoryGame';
import { generateStudyMaterial } from './lib/gemini';
import { Sparkles } from 'lucide-react';

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });
  
  const [notes, setNotes] = useState('');
  const [activeTab, setActiveTab] = useState('flashcards');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [generatedData, setGeneratedData] = useState(() => {
    try {
      const saved = localStorage.getItem('recallify_data');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      console.warn("Cleared corrupted local storage data.");
      localStorage.removeItem('recallify_data');
      return null;
    }
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    if (generatedData) {
      localStorage.setItem('recallify_data', JSON.stringify(generatedData));
    } else {
      localStorage.removeItem('recallify_data');
    }
  }, [generatedData]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const handleGenerate = async (mode = activeTab) => {
    if (!notes.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const data = await generateStudyMaterial(notes, mode);
      setGeneratedData({ mode, data });
      setActiveTab(mode);
      setTimeout(() => {
        document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'flashcards', label: 'Flashcards' },
    { id: 'questions', label: 'Questions' },
    { id: 'memory', label: 'Memory Game' }
  ];

  return (
    <div className="relative min-h-screen transition-colors duration-500 overflow-hidden">
      {/* Ambient Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[var(--orb-1)] blur-[100px] pointer-events-none mix-blend-multiply dark:mix-blend-screen animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute top-[20%] right-[-10%] w-[35%] h-[35%] rounded-full bg-[var(--orb-2)] blur-[100px] pointer-events-none mix-blend-multiply dark:mix-blend-screen animate-pulse" style={{ animationDuration: '12s', animationDelay: '2s' }} />
      <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] rounded-full bg-[var(--orb-3)] blur-[100px] pointer-events-none mix-blend-multiply dark:mix-blend-screen animate-pulse" style={{ animationDuration: '10s', animationDelay: '1s' }} />

      <Navbar theme={theme} toggleTheme={toggleTheme} />
      
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <HeroSection />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12"
        >
          <InputSection 
            notes={notes} 
            setNotes={setNotes} 
            onGenerate={() => handleGenerate(activeTab)} 
            onClear={() => { setNotes(''); setGeneratedData(null); setError(null); }}
            loading={loading}
            hasData={!!generatedData}
          />
        </motion.div>
        
        {error && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mt-8 p-4 bg-red-100 dark:bg-red-500/10 border border-red-300 dark:border-red-500/20 rounded-2xl text-red-700 dark:text-red-400 text-center text-sm font-medium backdrop-blur-md shadow-sm">
            {error}
          </motion.div>
        )}
        
        {/* Elite Tab System */}
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          className="mt-16 flex justify-center"
        >
          <div className="glass flex p-1.5 rounded-full relative z-20">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (generatedData && generatedData.mode !== tab.id && notes.trim()) handleGenerate(tab.id);
                }}
                disabled={loading}
                className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-colors duration-300 z-10 disabled:opacity-50 
                  ${activeTab === tab.id 
                    ? 'text-white' 
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="active-tab"
                    className="absolute inset-0 bg-zinc-900 dark:bg-gradient-to-r dark:from-indigo-500 dark:to-purple-600 rounded-full shadow-lg -z-10"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </motion.div>
        
        {/* Results Section */}
        <div id="results-section" className="mt-12 min-h-[400px]">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div key="loading" initial={{ opacity: 0, filter: 'blur(10px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, filter: 'blur(10px)' }} className="flex flex-col items-center justify-center h-64 space-y-6">
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <div className="absolute inset-0 border-t-2 border-indigo-600 dark:border-indigo-500 rounded-full animate-spin"></div>
                  <div className="absolute inset-2 border-r-2 border-purple-600 dark:border-purple-500 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
                  <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400 animate-pulse" />
                </div>
                <div className="flex flex-col items-center">
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2 tracking-wide uppercase">AI is analyzing</p>
                  <div className="w-32 h-1 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div className="h-full bg-indigo-600 dark:bg-gradient-to-r dark:from-indigo-500 dark:to-purple-500" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 2, repeat: Infinity }} />
                  </div>
                </div>
              </motion.div>
            ) : generatedData ? (
              <motion.div key="content" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                {generatedData.mode === 'flashcards' && <FlashcardGrid items={generatedData.data} />}
                {generatedData.mode === 'questions' && <QuestionsList items={generatedData.data} />}
                {generatedData.mode === 'memory' && <MemoryGame items={generatedData.data} />}
              </motion.div>
            ) : (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-64 text-center glass rounded-3xl p-8 border-dashed border-2 border-zinc-300 dark:border-zinc-800">
                <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-6 shadow-inner border border-indigo-100 dark:border-indigo-500/20">
                  <Sparkles className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 mb-2">Ready to transform your notes?</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-sm leading-relaxed">
                  Paste your study material above. Our AI will synthesize it into highly effective learning tools.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

export default App;
