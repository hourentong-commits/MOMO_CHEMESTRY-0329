import React from 'react';
import { useGameStore } from '../store/gameStore';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Award, Star, Zap, X, CheckCircle2, Lock } from 'lucide-react';
import { getRankByLevel } from '../utils/rankUtils';

interface AchievementsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AchievementsPanel: React.FC<AchievementsPanelProps> = ({ isOpen, onClose }) => {
  const { achievements, level } = useGameStore();
  const currentRank = getRankByLevel(level);
  const RankIcon = currentRank.icon;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-zinc-900/90 border border-white/10 rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-gradient-to-r from-zinc-900 to-zinc-800">
              <div className="flex items-center gap-3">
                <div 
                  className="p-2 rounded-xl border"
                  style={{ backgroundColor: `${currentRank.color}22`, borderColor: `${currentRank.color}44` }}
                >
                  <RankIcon className="w-6 h-6" style={{ color: currentRank.color }} />
                </div>
                <div>
                  <h2 className="text-xl font-black text-white uppercase tracking-wider">
                    {currentRank.name} <span className="text-sm font-bold opacity-50">• {currentRank.hunterTitle}</span>
                  </h2>
                  <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">Level {level} Milestones</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white/5 rounded-full transition-colors group"
              >
                <X className="w-5 h-5 text-zinc-500 group-hover:text-white" />
              </button>
            </div>

            {/* Achievements List */}
            <div className="p-6 max-h-[60vh] overflow-y-auto custom-scrollbar grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((ach) => (
                <motion.div
                  key={ach.id}
                  whileHover={{ scale: 1.02 }}
                  className={`relative p-4 rounded-2xl border transition-all duration-300 ${
                    ach.unlocked 
                      ? 'bg-zinc-800/50 border-yellow-500/30 shadow-lg shadow-yellow-500/5' 
                      : 'bg-zinc-900/50 border-white/5 grayscale opacity-60'
                  }`}
                >
                  <div className="flex gap-4">
                    <div className={`w-12 h-12 flex items-center justify-center text-2xl rounded-xl ${
                      ach.unlocked ? 'bg-yellow-500/20' : 'bg-zinc-800'
                    }`}>
                      {ach.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className={`font-black text-sm uppercase tracking-wider ${
                          ach.unlocked ? 'text-white' : 'text-zinc-500'
                        }`}>
                          {ach.title}
                        </h3>
                        {ach.unlocked ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <Lock className="w-4 h-4 text-zinc-700" />
                        )}
                      </div>
                      <p className="text-xs text-zinc-500 leading-relaxed">
                        {ach.description}
                      </p>
                    </div>
                  </div>

                  {/* Progress Indicator (Optional) */}
                  {!ach.unlocked && ach.requirement.count && (
                    <div className="mt-3 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-zinc-700 w-1/3" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-6 bg-zinc-950/50 border-t border-white/5 flex justify-center">
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Total Unlocked</p>
                  <p className="text-2xl font-black text-white">{achievements.filter(a => a.unlocked).length}</p>
                </div>
                <div className="w-px h-8 bg-white/10" />
                <div className="text-center">
                  <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Completion</p>
                  <p className="text-2xl font-black text-white">
                    {Math.round((achievements.filter(a => a.unlocked).length / achievements.length) * 100)}%
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
