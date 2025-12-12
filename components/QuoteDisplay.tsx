
import React from 'react';
import { Quote } from '../types';

interface QuoteDisplayProps {
  quote: Quote;
  isLoading: boolean;
}

const QuoteDisplay: React.FC<QuoteDisplayProps> = ({ quote, isLoading }) => {
  return (
    <div className={`transition-all duration-700 max-w-4xl px-6 text-center ${isLoading ? 'opacity-30 blur-sm' : 'opacity-100'}`}>
      <span className="block mb-6 text-xs font-bold tracking-[0.4em] uppercase text-white/60">
        {quote.category || 'Inspiration'}
      </span>
      
      <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white leading-tight mb-12 drop-shadow-2xl italic">
        "{quote.text}"
      </h1>
      
      <div className="flex flex-col items-center gap-2">
        <div className="h-px w-12 bg-white/40 mb-4"></div>
        <p className="text-xl md:text-2xl font-light text-white/90 tracking-wide">
          {quote.author}
        </p>
      </div>
    </div>
  );
};

export default QuoteDisplay;
