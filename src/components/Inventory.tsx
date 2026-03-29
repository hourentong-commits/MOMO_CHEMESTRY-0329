import { useGameStore } from '../store/gameStore';
import { motion, AnimatePresence } from 'motion/react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { formatFormula } from '../utils/formatters';
import { Box } from 'lucide-react';

export function Inventory() {
  const inventory = useGameStore(state => state.inventory);
  const selectedItem = useGameStore(state => state.selectedItem);
  const setSelectedItem = useGameStore(state => state.setSelectedItem);

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 pointer-events-auto z-20 w-full max-w-5xl px-6">
      <div className="relative group">
        {/* Ambient Glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-[2.5rem] blur-xl opacity-50 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
        
        <div className="relative bg-zinc-900/80 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-6 shadow-2xl flex flex-col gap-4 max-h-[40vh]">
          
          {/* Header */}
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-white/5 rounded-lg border border-white/10">
                <Box size={16} className="text-zinc-400" />
              </div>
              <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-[0.2em]">Inventory / 收集框</h3>
            </div>
            <div className="text-[10px] text-zinc-500 font-medium bg-white/5 px-2 py-0.5 rounded-full border border-white/5">
              {inventory.length} ITEMS
            </div>
          </div>

          {/* Grid Container */}
          <div className="flex flex-wrap justify-start items-start gap-4 overflow-y-auto custom-scrollbar pr-2 pb-2">
            <AnimatePresence mode="popLayout">
              {inventory.map((invSlot, index) => {
                const item = invSlot.item;
                const count = invSlot.count;
                const isSelected = selectedItem?.id === item.id;
                
                return (
                  <motion.div
                    key={`${item.id}-${index}`}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedItem(item)}
                    className={twMerge(
                      clsx(
                        "relative flex-shrink-0 cursor-pointer transition-all duration-300 flex flex-col items-center justify-center p-3",
                        "w-24 h-28 rounded-3xl border",
                        isSelected 
                          ? "bg-white/15 border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.1)] ring-1 ring-white/20" 
                          : "bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10"
                      )
                    )}
                  >
                    {/* Item Visualization */}
                    <div className="flex-1 flex items-center justify-center w-full relative mb-1">
                      <div 
                        className="absolute w-12 h-12 rounded-full blur-xl opacity-20"
                        style={{ backgroundColor: item.baseColor }}
                      />
                      <div 
                        className={twMerge(
                          "font-black tracking-tighter z-10 text-center flex items-center justify-center w-full transition-transform duration-300",
                          isSelected ? "scale-110" : "scale-100",
                          item.formula.length > 4 ? "text-xl" : "text-3xl",
                          item.formula.length > 7 ? "text-base" : "",
                          item.formula.length > 10 ? "text-sm" : ""
                        )}
                        style={{ 
                          color: item.baseColor === '#FFFFFF' ? '#E2E8F0' : item.baseColor,
                          textShadow: `0 0 20px ${item.baseColor}44`
                        }}
                      >
                        {formatFormula(item.formula)}
                      </div>
                    </div>
                    
                    {/* Label */}
                    <div className={twMerge(
                      "text-[10px] font-bold tracking-wider uppercase transition-colors duration-300",
                      isSelected ? "text-white" : "text-zinc-500"
                    )}>
                      {item.name}
                    </div>

                    {/* Selection Indicator */}
                    {isSelected && (
                      <motion.div 
                        layoutId="selection-glow"
                        className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/5 to-transparent pointer-events-none"
                      />
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
            
            {inventory.length === 0 && (
              <div className="w-full flex flex-col items-center justify-center py-12 gap-3">
                <div className="p-4 bg-white/5 rounded-full border border-white/5">
                  <Box size={32} className="text-zinc-600" />
                </div>
                <div className="text-zinc-500 font-medium text-sm tracking-wide">
                  Your collection is empty. Explore the island to find elements.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
