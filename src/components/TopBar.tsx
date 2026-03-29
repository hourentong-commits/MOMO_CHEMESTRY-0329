import { useGameStore } from '../store/gameStore';
import { Trophy, Star, ChevronLeft } from 'lucide-react';

export function TopBar() {
  const level = useGameStore(state => state.level);
  const discoveredItems = useGameStore(state => state.discoveredItems);

  return (
    <div className="fixed top-4 left-4 right-4 pointer-events-auto z-20 flex justify-between items-start">
      {/* Top Left: Player Profile */}
      <div className="relative flex items-center">
        {/* Badge Icon */}
        <div className="absolute -left-2 z-10 w-20 h-24 bg-[url('https://api.iconify.design/game-icons/crested-helmet.svg?color=white')] bg-no-repeat bg-center bg-contain drop-shadow-lg flex items-center justify-center">
           <div className="w-14 h-16 bg-gradient-to-b from-blue-300 to-blue-600 rounded-t-full rounded-b-md border-4 border-yellow-400 shadow-inner flex items-center justify-center relative overflow-hidden">
             <div className="w-6 h-6 bg-cyan-200 rounded-full shadow-[0_0_10px_rgba(165,243,252,0.8)] border-2 border-white"></div>
             <div className="absolute top-0 w-full h-1/2 bg-white/20"></div>
           </div>
        </div>
        
        {/* Name and Level Plate */}
        <div className="ml-12 bg-gradient-to-r from-blue-600/90 to-blue-400/80 backdrop-blur-md border-2 border-blue-300/50 rounded-r-full rounded-l-3xl pl-8 pr-6 py-1.5 shadow-lg flex flex-col justify-center min-w-[140px]">
          <span className="text-white font-black text-sm drop-shadow-md tracking-wider">元素猎人</span>
          <div className="flex items-center gap-1 mt-0.5">
            <span className="text-yellow-300 font-bold text-xs drop-shadow-sm">等级:</span>
            <span className="text-white font-black text-sm drop-shadow-sm">{level}</span>
          </div>
        </div>
      </div>

      {/* Top Right: Achievements / Level Up */}
      <div className="flex flex-col items-end gap-3">
        {/* Achievement Banner */}
        <div className="bg-gradient-to-r from-blue-800/80 to-blue-500/80 backdrop-blur-md border-2 border-blue-300/40 rounded-full pl-2 pr-6 py-2 shadow-lg flex items-center gap-3 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay"></div>
          <button className="w-8 h-8 rounded-full bg-blue-400/30 hover:bg-blue-400/50 flex items-center justify-center transition-colors z-10">
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex flex-col z-10">
            <span className="text-white font-bold text-sm drop-shadow-md">奖励勋章：合成大师！</span>
          </div>
          <div className="w-10 h-12 bg-gradient-to-b from-blue-300 to-blue-600 rounded-t-full rounded-b-md border-2 border-yellow-400 shadow-inner flex items-center justify-center relative z-10 ml-2">
             <div className="w-4 h-4 bg-cyan-200 rounded-full shadow-[0_0_10px_rgba(165,243,252,0.8)] border border-white"></div>
          </div>
        </div>

        {/* Level Up Notification */}
        <div className="bg-gradient-to-r from-purple-600/80 to-indigo-500/80 backdrop-blur-md border-2 border-purple-300/40 rounded-full pl-4 pr-2 py-1.5 shadow-lg flex items-center gap-3 relative">
          <span className="text-white font-bold text-sm drop-shadow-md">等级升级：</span>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-600 border-2 border-white flex items-center justify-center shadow-[0_0_15px_rgba(250,204,21,0.6)]">
            <span className="text-white font-black text-sm drop-shadow-md">{level}</span>
          </div>
          {/* Sparkles */}
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-300 rounded-full blur-[2px] animate-pulse"></div>
          <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-white rounded-full blur-[1px] animate-pulse delay-75"></div>
        </div>
      </div>
    </div>
  );
}
