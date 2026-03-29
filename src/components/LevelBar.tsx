import React from 'react';
import { useGameStore } from '../store/gameStore';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Zap, Star, Award } from 'lucide-react';
import { getRankByLevel } from '../utils/rankUtils';

export const LevelBar: React.FC = () => {
  const { level, xp, maxXp, activePowerUps, achievements } = useGameStore();
  
  const xpPercentage = (xp / maxXp) * 100;
  const activePowerUpList = activePowerUps.filter(p => p.active);
  const unlockedAchievementsCount = achievements.filter(a => a.unlocked).length;
  const currentRank = getRankByLevel(level);
  const RankIcon = currentRank.icon;

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-3 w-full max-w-md px-4">
      {/* Level and XP Bar */}
      <div className="w-full bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl overflow-hidden relative">
        {/* Background Glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 pointer-events-none" />
        
        <div className="flex justify-between items-end mb-2 relative z-10">
          <div className="flex items-center gap-2">
            <div 
              className="p-1.5 rounded-lg border"
              style={{ backgroundColor: `${currentRank.color}22`, borderColor: `${currentRank.color}44` }}
            >
              <RankIcon className="w-4 h-4" style={{ color: currentRank.color }} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest leading-none mb-1">
                {currentRank.name} • <span style={{ color: currentRank.color }}>{currentRank.hunterTitle}</span>
              </p>
              <p className="text-xl font-black text-white leading-none">LVL {level}</p>
            </div>
          </div>
          
          <div className="text-right">
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest leading-none mb-1">Experience</p>
            <p className="text-sm font-mono text-blue-400">{Math.floor(xp)} / {maxXp} XP</p>
          </div>
        </div>

        {/* Progress Bar Container */}
        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 relative z-10">
          <motion.div 
            className="h-full bg-gradient-to-r from-blue-600 to-indigo-400 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
            initial={{ width: 0 }}
            animate={{ width: `${xpPercentage}%` }}
            transition={{ type: 'spring', stiffness: 50, damping: 15 }}
          />
        </div>

        {/* Achievement Mini-Counter / Medal */}
        <div className="absolute top-0 right-0 p-2">
          <div 
            className="flex items-center gap-1 border rounded-full px-2 py-0.5 shadow-sm"
            style={{ backgroundColor: `${currentRank.color}11`, borderColor: `${currentRank.color}33` }}
          >
            <RankIcon className="w-3 h-3" style={{ color: currentRank.color }} />
            <span className="text-[9px] font-bold" style={{ color: currentRank.color }}>{unlockedAchievementsCount}</span>
          </div>
        </div>
      </div>

      {/* Active Power-ups */}
      <AnimatePresence>
        {activePowerUpList.length > 0 && (
          <div className="flex gap-2">
            {activePowerUpList.map(p => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: -10, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center gap-2 bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30 rounded-full px-3 py-1 shadow-lg shadow-emerald-500/10"
              >
                <Zap className="w-3 h-3 text-emerald-400 fill-emerald-400/20" />
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                  {p.type === 'double_xp' ? '2X XP ACTIVE' : p.type.replace('_', ' ')}
                </span>
                {p.expiresAt && (
                  <div className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                )}
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
