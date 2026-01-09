
import React, { useState, useMemo, useCallback } from 'react';
import { Category, Sentence } from './types';
import { STATIC_SENTENCES } from './constants';
import CategoryTabs from './components/CategoryTabs';
import SentenceCard from './components/SentenceCard';
import { generateSentences } from './services/geminiService';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>(Category.PHONETIC);
  const [customSentences, setCustomSentences] = useState<Sentence[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [prompt, setPrompt] = useState('');

  const filteredSentences = useMemo(() => {
    if (activeCategory === Category.CUSTOM) {
      return customSentences;
    }
    return STATIC_SENTENCES.filter(s => s.category === activeCategory);
  }, [activeCategory, customSentences]);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    try {
      const results = await generateSentences(prompt, activeCategory);
      setCustomSentences(prev => [...results, ...prev]);
      setActiveCategory(Category.CUSTOM);
      setPrompt('');
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen pb-20 px-4 md:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <header className="py-12 text-center">
        <div className="inline-flex items-center justify-center p-3 mb-6 rounded-2xl bg-blue-600/20 text-blue-500 border border-blue-500/20">
          <i className="fas fa-microphone-lines text-3xl"></i>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-white to-slate-500 bg-clip-text text-transparent">
          CloneVoice Master
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          The definitive collection of scripts and phrases optimized for high-fidelity voice cloning, 
          acoustic modeling, and phonetic diversity.
        </p>
      </header>

      {/* Main Controls */}
      <section className="sticky top-4 z-50 glass p-4 rounded-3xl mb-12 shadow-2xl">
        <CategoryTabs activeCategory={activeCategory} onSelect={setActiveCategory} />
      </section>

      {/* Generator Section */}
      <section className="mb-12">
        <div className="glass rounded-3xl p-6 md:p-8 border-dashed border-2 border-slate-700/50">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <i className="fas fa-wand-sparkles absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"></i>
              <input 
                type="text" 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="What kind of sentences do you need? (e.g., 'Angry chef in a busy kitchen')"
                className="w-full bg-slate-900 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
              />
            </div>
            <button 
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="w-full md:w-auto px-8 py-4 bg-white text-slate-900 font-bold rounded-2xl hover:bg-blue-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  Generating...
                </>
              ) : (
                <>
                  <i className="fas fa-plus"></i>
                  AI Generate
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Sentence List */}
      <main>
        {filteredSentences.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredSentences.map((sentence) => (
              <SentenceCard key={sentence.id} sentence={sentence} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-800/20 rounded-3xl border border-slate-800">
            <i className="fas fa-inbox text-5xl text-slate-700 mb-4"></i>
            <h3 className="text-xl font-medium text-slate-500">No sentences found in this category.</h3>
            {activeCategory === Category.CUSTOM && (
              <p className="text-slate-600 mt-2">Use the generator above to create custom AI training data.</p>
            )}
          </div>
        )}
      </main>

      {/* Tips Footer */}
      <footer className="mt-20 glass rounded-3xl p-8 border-blue-500/20">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <i className="fas fa-lightbulb text-yellow-400"></i>
          Expert Cloning Tips
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h4 className="text-blue-400 font-semibold mb-2">Phonetic Balance</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Ensure your dataset covers every phoneme in the target language multiple times. Use "Harvard Sentences" for baseline acoustic coverage.
            </p>
          </div>
          <div>
            <h4 className="text-blue-400 font-semibold mb-2">Prosodic Variety</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Vary sentence lengths and types (questions, exclamations, lists) to capture the full range of natural intonation and cadence.
            </p>
          </div>
          <div>
            <h4 className="text-blue-400 font-semibold mb-2">Clean Environment</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Record in a dry room with zero reverb. High-quality cloning requires a 48kHz sample rate and at least 24-bit depth for the source audio.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
