import { useGameStore } from '../store/gameStore';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, FlaskConical, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { formatFormula } from '../utils/formatters';
import { twMerge } from 'tailwind-merge';

export function ReactionUI() {
  const vessel = useGameStore(state => state.reactionVessel);
  const removeFromVessel = useGameStore(state => state.removeFromVessel);
  const clearVessel = useGameStore(state => state.clearVessel);
  const synthesize = useGameStore(state => state.synthesize);
  const [message, setMessage] = useState<string | null>(null);

  const handleSynthesize = () => {
    const result = synthesize();
    if (result.success && result.result) {
      setMessage(`Success!\n${formatFormula(result.result.uiDisplay.equation)}\n${result.result.uiDisplay.principle}`);
    } else {
      setMessage(result.message || "Synthesis Failed");
    }
    setTimeout(() => setMessage(null), 8000);
  };

  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 pointer-events-auto flex flex-col gap-4 z-20 w-80">
      <div className="bg-zinc-900/90 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-6 shadow-2xl relative overflow-hidden">
        
        <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4 relative z-10">
          <div className="p-2 bg-white/5 rounded-xl border border-white/10 shadow-sm">
            <FlaskConical className="w-5 h-5 text-zinc-400" />
          </div>
          <h2 className="text-lg font-black text-white uppercase tracking-widest">Synthesizer</h2>
        </div>

        <div className="min-h-[160px] bg-white/5 rounded-3xl p-4 mb-6 border border-white/5 shadow-inner relative z-10">
          <AnimatePresence mode="popLayout">
            {vessel.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-zinc-500 text-[10px] font-bold uppercase tracking-widest text-center gap-2"
              >
                <div className="w-8 h-8 rounded-full border border-dashed border-zinc-700 flex items-center justify-center">
                  <Zap size={14} className="text-zinc-700" />
                </div>
                Add items to begin
              </motion.div>
            ) : (
              <div className="flex flex-wrap gap-3">
                {vessel.map((item, index) => (
                  <motion.div
                    key={`${item.id}-${index}`}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ scale: 1.05 }}
                    onClick={() => removeFromVessel(index)}
                    className="relative w-14 h-14 rounded-2xl cursor-pointer flex items-center justify-center border border-white/10 bg-white/5 transition-all group overflow-hidden shadow-sm"
                  >
                    <div 
                      className="absolute inset-0 opacity-20 blur-lg"
                      style={{ backgroundColor: item.baseColor }}
                    />
                    <span 
                      className={twMerge(
                        "font-black z-10 text-center flex items-center justify-center w-full transition-transform duration-300",
                        item.formula.length > 10 ? 'text-[8px]' : item.formula.length > 7 ? 'text-[10px]' : item.formula.length > 4 ? 'text-xs' : 'text-sm'
                      )}
                      style={{ 
                        color: item.baseColor === '#FFFFFF' ? '#E2E8F0' : item.baseColor, 
                        whiteSpace: 'nowrap', 
                        lineHeight: 1,
                        textShadow: `0 0 10px ${item.baseColor}44`
                      }}
                    >
                      {formatFormula(item.formula)}
                    </span>
                    <div className="absolute inset-0 bg-red-500/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-20">
                      <Trash2 className="w-4 h-4 text-white" />
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex gap-3">
          <button
            onClick={clearVessel}
            disabled={vessel.length === 0}
            className="flex-1 py-3 px-4 rounded-2xl font-bold text-[10px] uppercase tracking-widest transition-all duration-300 bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white disabled:opacity-20 border border-white/5 active:scale-95"
          >
            Clear
          </button>
          <button
            onClick={handleSynthesize}
            disabled={vessel.length === 0}
            className="flex-[2] py-3 px-4 rounded-2xl font-bold text-[10px] uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 bg-white text-zinc-900 hover:bg-zinc-200 disabled:opacity-20 shadow-lg active:scale-95"
          >
            <Zap className="w-3 h-3 fill-current" />
            Synthesize
          </button>
        </div>

        <AnimatePresence>
          {message && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6 text-center text-zinc-300 font-medium text-[11px] bg-white/5 py-4 px-5 rounded-3xl border border-white/5 whitespace-pre-line shadow-xl backdrop-blur-md"
            >
              {message}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
