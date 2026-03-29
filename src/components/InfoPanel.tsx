import { useGameStore } from '../store/gameStore';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { formatFormula } from '../utils/formatters';
import { twMerge } from 'tailwind-merge';

export function InfoPanel() {
  const selectedItem = useGameStore(state => state.selectedItem);
  const setSelectedItem = useGameStore(state => state.setSelectedItem);
  const addToVessel = useGameStore(state => state.addToVessel);

  return (
    <AnimatePresence>
      {selectedItem && (
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 50, scale: 0.9 }}
          className="fixed right-6 top-1/2 -translate-y-1/2 w-80 pointer-events-auto z-30"
        >
          <div className="bg-zinc-900/90 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-2xl relative overflow-hidden flex flex-col max-h-[80vh]">
            
            {/* Close Button */}
            <button 
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-full p-1.5 z-20 transition-all"
            >
              <X size={16} strokeWidth={3} />
            </button>

            {/* Molecule Visualization Area */}
            <div className="h-48 relative flex items-center justify-center bg-white/5 border-b border-white/5 shrink-0 overflow-hidden">
              <div 
                className="absolute inset-0 opacity-30 blur-3xl animate-pulse"
                style={{ backgroundColor: selectedItem.baseColor }}
              />
              <div 
                className={twMerge(
                  "font-black tracking-tighter drop-shadow-2xl text-center relative z-10 transition-all duration-500",
                  selectedItem.formula.length > 10 ? 'text-4xl' : selectedItem.formula.length > 6 ? 'text-6xl' : 'text-8xl'
                )}
                style={{ 
                  color: selectedItem.baseColor === '#FFFFFF' ? '#E2E8F0' : selectedItem.baseColor, 
                  whiteSpace: 'nowrap', 
                  lineHeight: 1,
                  textShadow: `0 0 40px ${selectedItem.baseColor}66`
                }}
              >
                {formatFormula(selectedItem.formula)}
              </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col gap-4 overflow-y-auto custom-scrollbar">
              <div className="space-y-1">
                <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Chemical Entity</div>
                <h2 className="text-2xl font-black text-white leading-tight">
                  {selectedItem.name}
                </h2>
                <div className="text-sm font-mono text-zinc-400">{formatFormula(selectedItem.formula)}</div>
              </div>
              
              <div className="space-y-2">
                <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Description</div>
                <p className="text-zinc-300 text-sm leading-relaxed font-medium">
                  {selectedItem.details.kidFriendly}
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Scientific Context</div>
                <p className="text-zinc-400 text-xs leading-relaxed italic">
                  {selectedItem.details.hardcore}
                </p>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 mt-4 shrink-0">
                <button 
                  onClick={() => {
                    const invSlot = useGameStore.getState().inventory.find(i => i.item.id === selectedItem.id);
                    if (invSlot && invSlot.count > 0) {
                      addToVessel(selectedItem.id);
                    }
                  }}
                  disabled={(() => {
                    const invSlot = useGameStore.getState().inventory.find(i => i.item.id === selectedItem.id);
                    return !invSlot || invSlot.count <= 0;
                  })()}
                  className="flex-[3] py-3 px-4 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center text-zinc-900 bg-white hover:bg-zinc-200 disabled:opacity-20 disabled:grayscale shadow-lg active:scale-95"
                >
                  Add to Vessel
                </button>
                <button className="flex-[2] py-3 px-4 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all duration-300 text-white bg-white/10 hover:bg-white/20 border border-white/10 shadow-lg active:scale-95">
                  Details
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
