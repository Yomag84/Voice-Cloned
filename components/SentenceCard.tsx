
import React, { useState } from 'react';
import { Sentence } from '../types';

interface SentenceCardProps {
  sentence: Sentence;
}

const SentenceCard: React.FC<SentenceCardProps> = ({ sentence }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(sentence.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePlayPreview = () => {
    const utterance = new SpeechSynthesisUtterance(sentence.text);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="glass rounded-2xl p-6 transition-all hover:translate-y-[-4px] hover:shadow-2xl hover:border-blue-500/30 group">
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-400 bg-blue-400/10 px-3 py-1 rounded-full">
          Focus: {sentence.focus}
        </span>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={handlePlayPreview}
            className="p-2 text-slate-400 hover:text-white transition-colors"
            title="Preview with System TTS"
          >
            <i className="fas fa-play"></i>
          </button>
          <button 
            onClick={handleCopy}
            className={`p-2 transition-colors ${copied ? 'text-green-400' : 'text-slate-400 hover:text-white'}`}
            title="Copy to Clipboard"
          >
            <i className={`fas ${copied ? 'fa-check' : 'fa-copy'}`}></i>
          </button>
        </div>
      </div>
      
      <p className="text-xl font-medium leading-relaxed mb-4 text-slate-100">
        "{sentence.text}"
      </p>
      
      <p className="text-sm text-slate-400 italic">
        {sentence.description}
      </p>
    </div>
  );
};

export default SentenceCard;
