import React from 'react';
import { useGameStore } from '../store/gameStore';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Sparkles } from 'lucide-react';
import { getRankByLevel } from '../utils/rankUtils';

export const LevelUpOverlay: React.FC = () => {
  const showLevelUp = useGameStore(state => state.showLevelUp);
  const level = useGameStore(state => state.level);
  const currentRank = getRankByLevel(level);
  const RankIcon = currentRank.icon;

  return (
    <AnimatePresence>
      {showLevelUp && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center pointer-events-none">
          {/* Background Flash */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-blue-500/10 backdrop-blur-[2px]"
            style={{ backgroundColor: `${currentRank.color}11` }}
          />

          {/* Content */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 1.5, opacity: 0, y: -50 }}
            transition={{ type: 'spring', damping: 12, stiffness: 200 }}
            className="relative flex flex-col items-center"
          >
            {/* Glow Effect */}
            <div 
              className="absolute inset-0 blur-[100px] rounded-full" 
              style={{ backgroundColor: `${currentRank.color}44` }}
            />
            
            <div 
              className="relative bg-zinc-900/90 border rounded-[3rem] p-12 flex flex-col items-center gap-6"
              style={{ borderColor: `${currentRank.color}55`, boxShadow: `0 0 50px ${currentRank.color}33` }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-12 -left-12 opacity-50"
                style={{ color: currentRank.color }}
              >
                <Sparkles size={48} />
              </motion.div>
              
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="absolute -bottom-12 -right-12 text-purple-400 opacity-50"
              >
                <Sparkles size={64} />
              </motion.div>

              <div 
                className="p-6 rounded-full border shadow-inner"
                style={{ backgroundColor: `${currentRank.color}22`, borderColor: `${currentRank.color}33` }}
              >
                <RankIcon className="w-16 h-16" style={{ color: currentRank.color }} />
              </div>

              <div className="text-center">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-col items-center gap-1 mb-2"
                >
                  <p className="font-black uppercase tracking-[0.4em] text-sm" style={{ color: currentRank.color }}>
                    {currentRank.name}
                  </p>
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                    称号: {currentRank.hunterTitle}
                  </p>
                </motion.div>
                <motion.h2 
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="text-7xl font-black text-white uppercase tracking-tighter"
                >
                  LEVEL {level}
                </motion.h2>
              </div>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-white/5 border border-white/10 px-6 py-2 rounded-full"
              >
                <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest">
                  New elements & compounds unlocked!
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
