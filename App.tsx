
import React, { useState, useEffect, useCallback } from 'react';
import { Quote, Gradient } from './types';
import { GRADIENTS, INITIAL_QUOTE } from './constants';
import { fetchMotivationalQuote } from './services/geminiService';
import QuoteDisplay from './components/QuoteDisplay';

const App: React.FC = () => {
  const [quote, setQuote] = useState<Quote>(INITIAL_QUOTE);
  const [gradient, setGradient] = useState<Gradient>(GRADIENTS[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRefresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    // Pick a new random gradient
    const otherGradients = GRADIENTS.filter(g => g.name !== gradient.name);
    const newGradient = otherGradients[Math.floor(Math.random() * otherGradients.length)];
    setGradient(newGradient);

    try {
      const newQuote = await fetchMotivationalQuote();
      setQuote(newQuote);
    } catch (err) {
      setError("Failed to reach the stars. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [gradient]);

  useEffect(() => {
    // Initial fetch to get a fresh quote if desired, 
    // though we start with a nice static one for instant paint.
    const firstLoad = async () => {
        try {
            setLoading(true);
            const q = await fetchMotivationalQuote();
            setQuote(q);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    }
    firstLoad();
  }, []);

  return (
    <div className={`relative min-h-screen w-full flex items-center justify-center overflow-hidden transition-all duration-1000 bg-gradient-to-br ${gradient.from} ${gradient.via} ${gradient.to}`}>
      
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-black rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>

      <main className="relative z-10 flex flex-col items-center">
        <QuoteDisplay quote={quote} isLoading={loading} />

        <div className="mt-16 flex flex-col items-center gap-6">
          <button
            onClick={handleRefresh}
            disabled={loading}
            className={`
              px-8 py-4 bg-white/10 hover:bg-white/20 active:scale-95
              backdrop-blur-md border border-white/30 rounded-full
              text-white font-semibold tracking-wider transition-all duration-300
              flex items-center gap-3 group
              ${loading ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}
            `}
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Sourcing wisdom...</span>
              </>
            ) : (
              <>
                <span>Generate New Inspiration</span>
                <svg 
                  className="w-5 h-5 transition-transform duration-300 group-hover:rotate-180" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </>
            )}
          </button>
          
          {error && (
            <p className="text-white/70 text-sm bg-red-500/20 px-4 py-2 rounded-lg backdrop-blur-sm border border-red-500/30">
              {error}
            </p>
          )}
        </div>
      </main>

      {/* Footer / Branding */}
      <footer className="absolute bottom-8 left-0 w-full flex justify-center text-white/40 text-xs tracking-widest uppercase">
        <p>© 2024 InspiraQuote • Powered by Gemini AI</p>
      </footer>
    </div>
  );
};

export default App;
