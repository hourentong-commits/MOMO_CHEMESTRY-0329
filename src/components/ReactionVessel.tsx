import { useGameStore } from '../store/gameStore';
import { motion, AnimatePresence } from 'motion/react';
import { FlaskConical, X, Zap } from 'lucide-react';
import { useState } from 'react';

export function ReactionVessel() {
  const vessel = useGameStore(state => state.reactionVessel);
  const removeFromVessel = useGameStore(state => state.removeFromVessel);
  const clearVessel = useGameStore(state => state.clearVessel);
  const synthesize = useGameStore(state => state.synthesize);
  const [reactionMessage, setReactionMessage] = useState<string | null>(null);

  const handleSynthesize = () => {
    const result = synthesize();
    if (result.success) {
      setReactionMessage(`合成成功！获得：${result.result?.outputs.map(o => o.itemId).join(', ')}`);
    } else {
      setReactionMessage(result.message || "合成失败");
    }
    setTimeout(() => setReactionMessage(null), 3000);
  };

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] pointer-events-none">
      <div className="relative w-full h-full flex flex-col items-center justify-center pointer-events-auto">
        
        {/* Vessel Background */}
        <div className="absolute inset-0 bg-slate-800/40 backdrop-blur-xl rounded-full border-4 border-slate-600/50 shadow-2xl flex items-center justify-center overflow-hidden">
          <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-emerald-500/20 to-transparent"></div>
          <FlaskConical size={120} className="text-slate-500/30" />
        </div>

        {/* Items in Vessel */}
        <div className="relative z-10 flex flex-wrap justify-center gap-4 p-8">
          <AnimatePresence>
            {vessel.map((item, index) => (
              <motion.div
                key={`${item.id}-${index}`}
                initial={{ scale: 0, y: -50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0, opacity: 0 }}
                className="relative w-16 h-16 rounded-xl shadow-lg flex items-center justify-center border-2 border-white/20 cursor-pointer hover:border-red-400/50 group"
                style={{ backgroundColor: item.baseColor }}
                onClick={() => removeFromVessel(index)}
              >
                <span className="text-xl font-bold text-white drop-shadow-md mix-blend-difference">
                  {item.formula}
                </span>
                <div className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <X size={12} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="absolute -bottom-16 flex gap-4">
          <button
            onClick={clearVessel}
            disabled={vessel.length === 0}
            className="px-6 py-3 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold transition-colors shadow-lg flex items-center gap-2"
          >
            <X size={20} /> 清空
          </button>
          <button
            onClick={handleSynthesize}
            disabled={vessel.length === 0}
            className="px-8 py-3 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold transition-colors shadow-lg shadow-emerald-500/30 flex items-center gap-2"
          >
            <Zap size={20} /> 合成
          </button>
        </div>

        {/* Message Toast */}
        <AnimatePresence>
          {reactionMessage && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute -top-20 bg-slate-800 text-white px-6 py-3 rounded-xl shadow-xl border border-slate-600 font-medium whitespace-nowrap"
            >
              {reactionMessage}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
