
import React from 'react';
import { Category } from '../types';

interface CategoryTabsProps {
  activeCategory: Category;
  onSelect: (cat: Category) => void;
}

const CategoryTabs: React.FC<CategoryTabsProps> = ({ activeCategory, onSelect }) => {
  const categories = Object.values(Category);

  const getIcon = (cat: Category) => {
    switch (cat) {
      case Category.PHONETIC: return 'fa-wave-square';
      case Category.EMOTIONAL: return 'fa-heart';
      case Category.CONVERSATIONAL: return 'fa-comments';
      case Category.TECHNICAL: return 'fa-microchip';
      case Category.NARRATIVE: return 'fa-book-open';
      case Category.CUSTOM: return 'fa-robot';
      default: return 'fa-star';
    }
  };

  return (
    <div className="flex overflow-x-auto pb-4 gap-2 no-scrollbar">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`flex items-center gap-2 px-5 py-3 rounded-full whitespace-nowrap transition-all duration-300 ${
            activeCategory === cat 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' 
              : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
          }`}
        >
          <i className={`fas ${getIcon(cat)}`}></i>
          <span className="font-medium">{cat}</span>
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;
