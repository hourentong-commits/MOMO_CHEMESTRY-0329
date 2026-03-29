import { Star, FlaskConical, Microscope, Award, Sparkles, Trophy, Zap, Shield, Crown, Flame, Ghost, Gem } from 'lucide-react';

export const PLAYER_RANKS = [
  { level: 1, name: '初级学徒', hunterTitle: '元素拾荒者', icon: Star, color: '#3B82F6' },
  { level: 5, name: '实验室助理', hunterTitle: '化合物猎人', icon: FlaskConical, color: '#10B981' },
  { level: 10, name: '化学分析师', hunterTitle: '稀有元素搜寻者', icon: Microscope, color: '#F59E0B' },
  { level: 15, name: '资深研究员', hunterTitle: '分子追踪专家', icon: Award, color: '#8B5CF6' },
  { level: 20, name: '炼金术士', hunterTitle: '晶体捕手', icon: Sparkles, color: '#EC4899' },
  { level: 30, name: '诺贝尔奖得主', hunterTitle: '原子征服者', icon: Trophy, color: '#FACC15' },
  { level: 40, name: '量子大师', hunterTitle: '能量收割者', icon: Zap, color: '#06B6D4' },
  { level: 50, name: '元素守护者', hunterTitle: '物质主宰', icon: Shield, color: '#10B981' },
  { level: 60, name: '星际化学家', hunterTitle: '宇宙尘埃猎手', icon: Crown, color: '#F59E0B' },
  { level: 80, name: '造物主', hunterTitle: '万物起源者', icon: Flame, color: '#EF4444' },
  { level: 100, name: '虚空行者', hunterTitle: '维度穿梭猎人', icon: Ghost, color: '#6366F1' },
  { level: 150, name: '永恒炼金师', hunterTitle: '真理追寻者', icon: Gem, color: '#D946EF' },
];

export const getRankByLevel = (level: number) => {
  const rank = [...PLAYER_RANKS].reverse().find(r => level >= r.level);
  return rank || PLAYER_RANKS[0];
};
