import { create } from 'zustand';
import { CHEMISTRY_DATA, ChemistryItem, Reaction, ReactionOutput } from '../data/chemistry';

interface ScatteredItem {
  id: string; // unique instance id
  itemId: string; // reference to ChemistryItem id
  position: [number, number, number];
}

export interface InventorySlot {
  item: ChemistryItem;
  count: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  icon: string;
  requirement: {
    type: 'synthesize' | 'collect' | 'level' | 'discover';
    count?: number;
    targetId?: string;
  };
}

export interface PowerUp {
  id: string;
  type: 'double_xp' | 'instant_level' | 'rare_reward';
  duration?: number; // in seconds
  active: boolean;
  expiresAt?: number;
}

interface GameState {
  inventory: InventorySlot[];
  reactionVessel: ChemistryItem[];
  selectedItem: ChemistryItem | null;
  discoveredItems: string[];
  level: number;
  xp: number;
  maxXp: number;
  score: number;
  achievements: Achievement[];
  activePowerUps: PowerUp[];
  powerUpsActivated: number;
  showLevelUp: boolean;
  
  playerPosition: [number, number, number];
  scatteredItems: ScatteredItem[];
  
  // Actions
  addToInventory: (itemId: string, amount?: number) => void;
  addToVessel: (itemId: string) => void;
  removeFromVessel: (index: number) => void;
  clearVessel: () => void;
  synthesize: () => { success: boolean; result?: Reaction; message?: string };
  setSelectedItem: (item: ChemistryItem | null) => void;
  setPlayerPosition: (pos: [number, number, number]) => void;
  pickupItem: (instanceId: string) => void;
  addXp: (amount: number) => void;
  checkAchievements: () => void;
  activatePowerUp: (type: PowerUp['type']) => void;
  spawnPowerUp: (type: PowerUp['type'], position: [number, number, number]) => void;
}

// Generate some initial scattered items
const initialScatteredItems: ScatteredItem[] = [
  // Level 1
  { id: 'scat_1', itemId: 'elem_H', position: [4, 0.5, 2] },
  { id: 'scat_2', itemId: 'elem_O', position: [5, 0.5, 4] },
  { id: 'scat_6', itemId: 'elem_C', position: [2, 0.5, -6] },
  { id: 'scat_4', itemId: 'comp_H2O', position: [-6, 0.5, -2] },
  { id: 'scat_17', itemId: 'comp_O2', position: [-2, 0.5, -7] },
  { id: 'scat_18', itemId: 'comp_CO2', position: [5, 0.5, -7] },
  
  // Level 2
  { id: 'scat_3', itemId: 'elem_Na', position: [-4, 0.5, 6] },
  { id: 'scat_5', itemId: 'elem_Cl', position: [6, 0.5, -4] },
  { id: 'scat_19', itemId: 'elem_N', position: [-8, 0.5, 5] },
  { id: 'scat_12', itemId: 'comp_HCl', position: [3, 0.5, 5] },
  { id: 'scat_20', itemId: 'comp_NaCl', position: [0, 0.5, -9] },
  { id: 'scat_21', itemId: 'comp_CH4', position: [-7, 0.5, -8] },
  
  // Level 3
  { id: 'scat_9', itemId: 'elem_S', position: [7, 0.5, 2] },
  { id: 'scat_10', itemId: 'elem_Mg', position: [-7, 0.5, 4] },
  { id: 'scat_11', itemId: 'elem_Ca', position: [-5, 0.5, -5] },
  { id: 'scat_22', itemId: 'elem_Zn', position: [9, 0.5, 6] },
  { id: 'scat_23', itemId: 'elem_P', position: [-9, 0.5, 3] },
  { id: 'scat_13', itemId: 'comp_NaOH', position: [-3, 0.5, -4] },
  { id: 'scat_15', itemId: 'comp_CaCO3', position: [9, 0.5, -3] },
  { id: 'scat_24', itemId: 'comp_CaO', position: [10, 0.5, 0] },
  
  // Level 4
  { id: 'scat_7', itemId: 'elem_Fe', position: [8, 0.5, 0] },
  { id: 'scat_8', itemId: 'elem_Cu', position: [-8, 0.5, 0] },
  { id: 'scat_25', itemId: 'elem_Ag', position: [-10, 0.5, -5] },
  { id: 'scat_26', itemId: 'elem_K', position: [11, 0.5, 4] },
  { id: 'scat_14', itemId: 'comp_CuO', position: [-9, 0.5, -2] },
  { id: 'scat_16', itemId: 'comp_H2SO4', position: [1, 0.5, 7] },
  { id: 'scat_27', itemId: 'comp_CuSO4', position: [-11, 0.5, 2] },
  { id: 'scat_28', itemId: 'comp_Fe2O3', position: [12, 0.5, -2] },
  
  // Level 5
  { id: 'scat_29', itemId: 'elem_Au', position: [15, 0.5, 15] },
  { id: 'scat_30', itemId: 'elem_Pt', position: [-15, 0.5, -15] },
  { id: 'scat_31', itemId: 'comp_Diamond', position: [0, 0.5, 15] },
  { id: 'scat_32', itemId: 'elem_Ne', position: [12, 0.5, 12] },
  { id: 'scat_33', itemId: 'elem_B', position: [-12, 0.5, 12] },

  // Level 6
  { id: 'scat_34', itemId: 'elem_Ar', position: [14, 0.5, -14] },
  { id: 'scat_35', itemId: 'elem_Be', position: [-14, 0.5, -14] },
  { id: 'scat_36', itemId: 'comp_C6H12O6', position: [0, 0.5, -15] },
  { id: 'scat_37', itemId: 'comp_H2S', position: [16, 0.5, 0] },
  { id: 'scat_38', itemId: 'comp_K2CO3', position: [-16, 0.5, 0] },

  // Level 7
  { id: 'scat_39', itemId: 'elem_Ba', position: [18, 0.5, 18] },
  { id: 'scat_40', itemId: 'elem_Pb', position: [-18, 0.5, 18] },
  { id: 'scat_41', itemId: 'elem_Sn', position: [18, 0.5, -18] },
  { id: 'scat_42', itemId: 'comp_C12H22O11', position: [-18, 0.5, -18] },
  { id: 'scat_43', itemId: 'comp_N2O', position: [0, 0.5, 18] },

  // Level 8
  { id: 'scat_44', itemId: 'elem_Kr', position: [20, 0.5, 20] },
  { id: 'scat_45', itemId: 'elem_Sr', position: [-20, 0.5, 20] },
  { id: 'scat_46', itemId: 'elem_Hg', position: [20, 0.5, -20] },
  { id: 'scat_47', itemId: 'comp_C2H2', position: [-20, 0.5, -20] },
  { id: 'scat_48', itemId: 'comp_BaSO4', position: [0, 0.5, -20] },

  // Level 9
  { id: 'scat_49', itemId: 'elem_Cr', position: [22, 0.5, 22] },
  { id: 'scat_50', itemId: 'elem_Ni', position: [-22, 0.5, 22] },
  { id: 'scat_51', itemId: 'comp_C6H6', position: [22, 0.5, -22] },
  { id: 'scat_52', itemId: 'comp_PbO', position: [-22, 0.5, -22] },

  // Level 10+
  { id: 'scat_53', itemId: 'elem_Xe', position: [24, 0.5, 24] },
  { id: 'scat_54', itemId: 'comp_SnCl2', position: [-24, 0.5, 24] },
  { id: 'scat_55', itemId: 'comp_HgO', position: [24, 0.5, -24] },
  { id: 'scat_56', itemId: 'comp_Cr2O3', position: [-24, 0.5, -24] },
  { id: 'scat_57', itemId: 'comp_NiSO4', position: [0, 0.5, 24] },
  { id: 'scat_58', itemId: 'comp_Ag2O', position: [0, 0.5, -24] },
  { id: 'scat_59', itemId: 'comp_K2Cr2O7', position: [26, 0.5, 0] },
  { id: 'scat_60', itemId: 'comp_KAlSO42_12H2O', position: [-26, 0.5, 0] },

  // Level 11-15
  { id: 'scat_61', itemId: 'elem_Ti', position: [28, 0.5, 28] },
  { id: 'scat_62', itemId: 'elem_V', position: [-28, 0.5, 28] },
  { id: 'scat_63', itemId: 'elem_Co', position: [28, 0.5, -28] },
  { id: 'scat_64', itemId: 'elem_Ga', position: [-28, 0.5, -28] },
  { id: 'scat_65', itemId: 'elem_Ge', position: [0, 0.5, 30] },

  // Level 16-20
  { id: 'scat_66', itemId: 'elem_As', position: [32, 0.5, 32] },
  { id: 'scat_67', itemId: 'elem_Se', position: [-32, 0.5, 32] },
  { id: 'scat_68', itemId: 'elem_Rb', position: [32, 0.5, -32] },
  { id: 'scat_69', itemId: 'elem_W', position: [-32, 0.5, -32] },
  { id: 'scat_70', itemId: 'elem_U', position: [0, 0.5, -30] },

  // Level 21-30
  { id: 'scat_71', itemId: 'comp_KClO4', position: [35, 0.5, 35] },
  { id: 'scat_72', itemId: 'comp_Na2S2O3', position: [-35, 0.5, 35] },
  { id: 'scat_73', itemId: 'comp_K3FeCN6', position: [35, 0.5, -35] },
  { id: 'scat_74', itemId: 'comp_K4FeCN6', position: [-35, 0.5, -35] },
  { id: 'scat_75', itemId: 'comp_Cu2O', position: [40, 0.5, 0] },
  { id: 'scat_76', itemId: 'comp_AgI', position: [-40, 0.5, 0] },
  { id: 'scat_77', itemId: 'comp_PbI2', position: [0, 0.5, 40] },
  { id: 'scat_78', itemId: 'comp_HgCl2', position: [0, 0.5, -40] },
  { id: 'scat_79', itemId: 'comp_Hg2Cl2', position: [45, 0.5, 45] },
  { id: 'scat_80', itemId: 'comp_CrO3', position: [-45, 0.5, 45] },

  // Level 31-35
  { id: 'scat_81', itemId: 'comp_NiCl2', position: [45, 0.5, -45] },
  { id: 'scat_82', itemId: 'comp_CoCl2', position: [-45, 0.5, -45] },
  { id: 'scat_83', itemId: 'comp_WO3', position: [50, 0.5, 0] },
  { id: 'scat_84', itemId: 'comp_UO2', position: [0, 0.5, 50] },
];

function parseFormula(formula: string): Record<string, number> {
  let i = 0;

  function parseGroup(): Record<string, number> {
    const groupCounts: Record<string, number> = {};
    while (i < formula.length && formula[i] !== ')') {
      if (formula[i] === '(') {
        i++; // skip '('
        const innerCounts = parseGroup();
        i++; // skip ')'
        let multiplier = 0;
        while (i < formula.length && /[0-9]/.test(formula[i])) {
          multiplier = multiplier * 10 + parseInt(formula[i], 10);
          i++;
        }
        if (multiplier === 0) multiplier = 1;
        for (const [elem, count] of Object.entries(innerCounts)) {
          groupCounts[elem] = (groupCounts[elem] || 0) + count * multiplier;
        }
      } else {
        let elem = formula[i++];
        if (i < formula.length && /[a-z]/.test(formula[i])) {
          elem += formula[i++];
        }
        let count = 0;
        while (i < formula.length && /[0-9]/.test(formula[i])) {
          count = count * 10 + parseInt(formula[i], 10);
          i++;
        }
        if (count === 0) count = 1;
        groupCounts[elem] = (groupCounts[elem] || 0) + count;
      }
    }
    return groupCounts;
  }

  return parseGroup();
}

const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);

const ACIDS: Record<string, { anion: string, valency: number, name: string, isPoly: boolean }> = {
  'comp_HCl': { anion: 'Cl', valency: 1, name: '氯化', isPoly: false },
  'comp_H2SO4': { anion: 'SO4', valency: 2, name: '硫酸', isPoly: true },
  'comp_HNO3': { anion: 'NO3', valency: 1, name: '硝酸', isPoly: true },
  'comp_H2CO3': { anion: 'CO3', valency: 2, name: '碳酸', isPoly: true },
  'comp_H3PO4': { anion: 'PO4', valency: 3, name: '磷酸', isPoly: true },
  'comp_H2SO3': { anion: 'SO3', valency: 2, name: '亚硫酸', isPoly: true },
  'comp_HF': { anion: 'F', valency: 1, name: '氟化', isPoly: false },
  'comp_CH3COOH': { anion: 'CH3COO', valency: 1, name: '乙酸', isPoly: true },
  'comp_HClO': { anion: 'ClO', valency: 1, name: '次氯酸', isPoly: true },
};

const BASES: Record<string, { cation: string, valency: number, name: string, isPoly: boolean }> = {
  'comp_NaOH': { cation: 'Na', valency: 1, name: '钠', isPoly: false },
  'comp_KOH': { cation: 'K', valency: 1, name: '钾', isPoly: false },
  'comp_CaOH2': { cation: 'Ca', valency: 2, name: '钙', isPoly: false },
  'comp_FeOH2': { cation: 'Fe', valency: 2, name: '亚铁', isPoly: false },
  'comp_FeOH3': { cation: 'Fe', valency: 3, name: '铁', isPoly: false },
  'comp_AlOH3': { cation: 'Al', valency: 3, name: '铝', isPoly: false },
  'comp_NH3': { cation: 'NH4', valency: 1, name: '铵', isPoly: true },
};

function getSaltFormula(cation: string, cVal: number, cPoly: boolean, anion: string, aVal: number, aPoly: boolean, isAcetate: boolean) {
  const g = gcd(cVal, aVal);
  const cCount = aVal / g;
  const aCount = cVal / g;
  
  let cStr = cation;
  if (cCount > 1) {
    cStr = cPoly ? `(${cation})${cCount}` : `${cation}${cCount}`;
  }
  
  let aStr = anion;
  if (aCount > 1) {
    aStr = aPoly ? `(${anion})${aCount}` : `${anion}${aCount}`;
  }
  
  if (isAcetate) {
     return `${aStr}${cStr}`;
  }
  return `${cStr}${aStr}`;
}

function generateAcidBaseReaction(acidId: string, baseId: string): Reaction & { _dynamicSaltItem?: ChemistryItem } | null {
  const acid = ACIDS[acidId];
  const base = BASES[baseId];
  if (!acid || !base) return null;

  const hCount = acid.valency;
  const ohCount = base.valency;
  
  const lcm = (a: number, b: number) => (a * b) / gcd(a, b);
  const totalH2O = lcm(hCount, ohCount);
  
  const acidCoeff = totalH2O / hCount;
  const baseCoeff = totalH2O / ohCount;
  
  const isAcetate = acid.anion === 'CH3COO';
  const saltFormula = getSaltFormula(base.cation, base.valency, base.isPoly, acid.anion, acid.valency, acid.isPoly, isAcetate);
  const saltName = acid.name + base.name;
  
  const acidItem = CHEMISTRY_DATA.Items.find(i => i.id === acidId)!;
  const baseItem = CHEMISTRY_DATA.Items.find(i => i.id === baseId)!;
  
  const acidStr = acidCoeff > 1 ? `${acidCoeff}${acidItem.formula}` : acidItem.formula;
  const baseStr = baseCoeff > 1 ? `${baseCoeff}${baseItem.formula}` : baseItem.formula;
  
  let equation = `${acidStr} + ${baseStr} -> ${saltFormula}`;
  if (baseId !== 'comp_NH3') {
    const waterStr = totalH2O > 1 ? `${totalH2O}H₂O` : `H₂O`;
    equation += ` + ${waterStr}`;
  }
  
  let saltItem = CHEMISTRY_DATA.Items.find(i => i.formula === saltFormula);
  if (!saltItem) {
    saltItem = {
      id: `comp_dynamic_${saltFormula}`,
      type: 'compound',
      name: saltName,
      formula: saltFormula,
      baseColor: '#FFFFFF',
      expression: 'happy',
      unlockLevel: 1,
      assets: { uiIcon: saltFormula, model3D: 'SM_Crystal_NaCl' },
      details: { kidFriendly: `这是酸碱中和生成的${saltName}！`, hardcore: `酸碱中和产物，化学式为${saltFormula}。` }
    };
  }
  
  const outputs: ReactionOutput[] = [{ itemId: saltItem.id, count: 1 }];
  if (baseId !== 'comp_NH3') {
    outputs.push({ itemId: 'comp_H2O', count: totalH2O });
  }
  
  return {
    id: `rxn_ab_${acidId}_${baseId}`,
    reactionType: "中和反应",
    inputs: [
      { itemId: acidId, count: acidCoeff },
      { itemId: baseId, count: baseCoeff }
    ],
    outputs,
    uiDisplay: {
      equation,
      conditions: "常温",
      principle: "酸碱中和反应，生成盐和水。"
    },
    _dynamicSaltItem: saltItem
  };
}

const MAX_SCATTERED_ITEMS = 120;

const INITIAL_ACHIEVEMENTS: Achievement[] = [
  { id: 'ach_first_synth', title: '首次合成', description: '成功合成你的第一个化合物', unlocked: false, icon: '🧪', requirement: { type: 'synthesize', count: 1 } },
  { id: 'ach_collector', title: '初级收集者', description: '收集 10 个物品', unlocked: false, icon: '🎒', requirement: { type: 'collect', count: 10 } },
  { id: 'ach_discoverer', title: '探索者', description: '发现 5 种独特的物品', unlocked: false, icon: '🔍', requirement: { type: 'discover', count: 5 } },
  { id: 'ach_level_10', title: '化学精英', description: '达到等级 10', unlocked: false, icon: '🥈', requirement: { type: 'level', count: 10 } },
  { id: 'ach_level_20', title: '炼金大师', description: '达到等级 20', unlocked: false, icon: '🥉', requirement: { type: 'level', count: 20 } },
  { id: 'ach_level_50', title: '物质主宰', description: '达到等级 50', unlocked: false, icon: '🏅', requirement: { type: 'level', count: 50 } },
  { id: 'ach_level_100', title: '维度穿梭者', description: '达到等级 100', unlocked: false, icon: '🎓', requirement: { type: 'level', count: 100 } },
  { id: 'ach_organic', title: '有机化学家', description: '发现葡萄糖或蔗糖', unlocked: false, icon: '🍎', requirement: { type: 'discover', targetId: 'comp_C6H12O6' } },
  { id: 'ach_nuclear', title: '核能专家', description: '发现铀元素或其化合物', unlocked: false, icon: '☢️', requirement: { type: 'discover', targetId: 'elem_U' } },
  { id: 'ach_precious', title: '财富象征', description: '获得金、铂或钻石', unlocked: false, icon: '💎', requirement: { type: 'collect', count: 1 } },
  { id: 'ach_rare_finder', title: '稀有猎人', description: '获得一个稀有物品 (金、铂或钻石)', unlocked: false, icon: '💎', requirement: { type: 'collect', count: 1 } },
  { id: 'ach_power_user', title: '能量满满', description: '激活 5 个道具', unlocked: false, icon: '⚡', requirement: { type: 'collect', count: 5 } },
  { id: 'ach_crystal', title: '晶体收藏家', description: '发现明矾或赤血盐', unlocked: false, icon: '✨', requirement: { type: 'discover', targetId: 'comp_KAlSO42_12H2O' } },
];

export const useGameStore = create<GameState>((set, get) => ({
  // Start with only level 1 items
  inventory: CHEMISTRY_DATA.Items.filter(item => item.unlockLevel === 1).map(item => ({ item, count: 1 })),
  reactionVessel: [],
  selectedItem: null,
  discoveredItems: CHEMISTRY_DATA.Items.filter(item => item.unlockLevel === 1).map(item => item.id),
  level: 1,
  xp: 0,
  maxXp: 100,
  score: 0,
  achievements: INITIAL_ACHIEVEMENTS,
  activePowerUps: [],
  powerUpsActivated: 0,
  showLevelUp: false,
  
  playerPosition: [-2, 0, 4],
  scatteredItems: initialScatteredItems.filter(s => {
    const item = CHEMISTRY_DATA.Items.find(i => i.id === s.itemId);
    return item ? item.unlockLevel === 1 : true; // Keep powerups
  }),

  addToInventory: (itemId: string, amount: number = 1) => {
    const item = CHEMISTRY_DATA.Items.find(i => i.id === itemId);
    if (!item) return;

    set((state) => {
      const existingIndex = state.inventory.findIndex(i => i.item.id === itemId);
      let newInventory = [...state.inventory];
      if (existingIndex !== -1) {
        // Count is infinite, so we don't really need to add, but we'll keep it at 1
        newInventory[existingIndex] = { ...newInventory[existingIndex], count: 1 };
        const [slot] = newInventory.splice(existingIndex, 1);
        newInventory.unshift(slot);
      } else {
        newInventory.unshift({ item, count: 1 });
      }

      const newDiscovered = state.discoveredItems.includes(itemId) 
        ? state.discoveredItems 
        : [...state.discoveredItems, itemId];

      return { inventory: newInventory, discoveredItems: newDiscovered };
    });
  },

  addToVessel: (itemId: string) => {
    set((state) => {
      const invIndex = state.inventory.findIndex(i => i.item.id === itemId);
      if (invIndex === -1) return state;

      // Infinite items: don't decrement inventory count
      const item = CHEMISTRY_DATA.Items.find(i => i.id === itemId)!;
      return {
        reactionVessel: [...state.reactionVessel, item]
      };
    });
  },

  removeFromVessel: (index: number) => {
    set((state) => {
      const newVessel = [...state.reactionVessel];
      newVessel.splice(index, 1);
      // Infinite items: no need to add back to inventory as it never left
      return { reactionVessel: newVessel };
    });
  },

  clearVessel: () => {
    set((state) => {
      let newInventory = [...state.inventory];
      state.reactionVessel.forEach(removedItem => {
        const existingIndex = newInventory.findIndex(i => i.item.id === removedItem.id);
        if (existingIndex !== -1) {
          newInventory[existingIndex] = { ...newInventory[existingIndex], count: newInventory[existingIndex].count + 1 };
        } else {
          newInventory.unshift({ item: removedItem, count: 1 });
        }
      });
      return { reactionVessel: [], inventory: newInventory };
    });
  },

  synthesize: () => {
    const state = get();
    const reactionVessel = state.reactionVessel;
    
    if (reactionVessel.length === 0) {
      return { success: false, message: "反应容器是空的！" };
    }
    
    // Count inputs
    const inputCounts: Record<string, number> = {};
    reactionVessel.forEach(item => {
      inputCounts[item.id] = (inputCounts[item.id] || 0) + 1;
    });

    const vesselItemIds = Object.keys(inputCounts);

    // 1. Find matching hardcoded reaction (flexible matching by unique items)
    let matchedReaction = CHEMISTRY_DATA.Reactions.find(reaction => {
      const requiredItemIds = reaction.inputs.map(input => input.itemId);
      
      // Check if vessel has exactly the required unique items (ignoring counts)
      if (vesselItemIds.length !== requiredItemIds.length) return false;
      
      return requiredItemIds.every(id => vesselItemIds.includes(id));
    }) as Reaction & { _dynamicSaltItem?: ChemistryItem } | undefined;

    // 2. Dynamic Acid-Base Reaction
    if (!matchedReaction && vesselItemIds.length === 2) {
      const id1 = vesselItemIds[0];
      const id2 = vesselItemIds[1];
      if (ACIDS[id1] && BASES[id2]) {
        matchedReaction = generateAcidBaseReaction(id1, id2) || undefined;
      } else if (ACIDS[id2] && BASES[id1]) {
        matchedReaction = generateAcidBaseReaction(id2, id1) || undefined;
      }
    }

    if (matchedReaction) {
      set((currentState) => {
        let newInventory = [...currentState.inventory];
        let newDiscovered = [...currentState.discoveredItems];

        // 1. Clear the vessel (consume all items since they match the reaction components)
        // No need to keep leftovers if we don't care about stoichiometry.

        // 2. Add outputs to inventory
        matchedReaction!.outputs.forEach(output => {
          const existingIndex = newInventory.findIndex(i => i.item.id === output.itemId);
          if (existingIndex !== -1) {
            newInventory[existingIndex] = { ...newInventory[existingIndex], count: newInventory[existingIndex].count + output.count };
            const [slot] = newInventory.splice(existingIndex, 1);
            newInventory.unshift(slot);
          } else {
            let item = CHEMISTRY_DATA.Items.find(i => i.id === output.itemId);
            if (!item && matchedReaction!._dynamicSaltItem && matchedReaction!._dynamicSaltItem.id === output.itemId) {
              item = matchedReaction!._dynamicSaltItem;
            }
            if (item) {
              newInventory.unshift({ item, count: output.count });
              if (!newDiscovered.includes(output.itemId)) {
                newDiscovered.push(output.itemId);
              }
            }
          }
        });

        // Award XP for synthesis
        setTimeout(() => {
          get().addXp(30);
          set(state => ({
            achievements: state.achievements.map(ach => 
              ach.id === 'ach_first_synth' ? { ...ach, unlocked: true } : ach
            )
          }));
        }, 0);

        return { reactionVessel: [], inventory: newInventory, discoveredItems: newDiscovered };
      });

      return { success: true, result: matchedReaction };
    }

    // 3. Fallback: Formula-based synthesis
    const vesselElements: Record<string, number> = {};
    reactionVessel.forEach(item => {
      const parsed = parseFormula(item.formula);
      for (const [elem, count] of Object.entries(parsed)) {
        vesselElements[elem] = (vesselElements[elem] || 0) + count;
      }
    });

    let matchedCompound: ChemistryItem | null = null;
    let multiplier = 0;

    // Sort compounds by complexity (number of elements) descending
    const candidates = CHEMISTRY_DATA.Items.filter(i => i.type === 'compound')
      .sort((a, b) => Object.keys(parseFormula(b.formula)).length - Object.keys(parseFormula(a.formula)).length);

    for (const item of candidates) {
      const compElements = parseFormula(item.formula);
      const compKeys = Object.keys(compElements);
      const vesselKeys = Object.keys(vesselElements);
      
      if (vesselKeys.length !== compKeys.length) continue;
      const hasAllKeys = vesselKeys.every(k => compKeys.includes(k));
      if (!hasAllKeys) continue;

      const firstKey = compKeys[0];
      const n = vesselElements[firstKey] / compElements[firstKey];
      
      if (!Number.isInteger(n) || n <= 0) continue;

      const isMatch = compKeys.every(k => vesselElements[k] === compElements[k] * n);
      
      if (isMatch) {
        // Avoid synthesizing exactly what's already in the vessel if it's just one type of item
        const uniqueVesselItems = new Set(reactionVessel.map(i => i.id));
        if (uniqueVesselItems.size === 1 && uniqueVesselItems.has(item.id)) {
          continue;
        }
        
        matchedCompound = item;
        multiplier = n;
        break;
      }
    }

    if (matchedCompound) {
      set((currentState) => {
        let newInventory = [...currentState.inventory];
        let newDiscovered = [...currentState.discoveredItems];

        const existingIndex = newInventory.findIndex(i => i.item.id === matchedCompound!.id);
        if (existingIndex !== -1) {
          newInventory[existingIndex] = { ...newInventory[existingIndex], count: newInventory[existingIndex].count + multiplier };
          const [slot] = newInventory.splice(existingIndex, 1);
          newInventory.unshift(slot);
        } else {
          newInventory.unshift({ item: matchedCompound!, count: multiplier });
          if (!newDiscovered.includes(matchedCompound!.id)) {
            newDiscovered.push(matchedCompound!.id);
          }
        }

        return { reactionVessel: [], inventory: newInventory, discoveredItems: newDiscovered };
      });

      // Award XP for formula synthesis
      setTimeout(() => get().addXp(20), 0);

      const dummyReaction: Reaction = {
        id: `rxn_formula_${matchedCompound.id}`,
        reactionType: "元素组合",
        inputs: reactionVessel.map(item => ({ itemId: item.id, count: 1 })),
        outputs: [{ itemId: matchedCompound.id, count: multiplier }],
        uiDisplay: {
          equation: `元素组合 -> ${multiplier > 1 ? multiplier : ''}${matchedCompound.formula}`,
          conditions: "常温",
          principle: "根据化学式直接合成化合物。"
        }
      };

      return { success: true, result: dummyReaction };
    }

    return { success: false, message: "没有发生反应，请尝试其他组合！" };
  },

  setSelectedItem: (item) => set({ selectedItem: item }),
  
  setPlayerPosition: (pos) => set({ playerPosition: pos }),
  
  pickupItem: (instanceId: string) => {
    const { scatteredItems } = get();
    const item = scatteredItems.find(s => s.id === instanceId);
    if (!item) return;

    // Check if it's a power-up (stored in itemId with prefix 'pw_')
    if (item.itemId.startsWith('pw_')) {
      const type = item.itemId.replace('pw_', '') as PowerUp['type'];
      get().activatePowerUp(type);
      set(state => ({
        scatteredItems: state.scatteredItems.filter(s => s.id !== instanceId)
      }));
      return;
    }

    get().addToInventory(item.itemId);
    get().addXp(10); // Base XP for picking up items
    set(state => ({
      scatteredItems: state.scatteredItems.filter(s => s.id !== instanceId)
    }));
    get().checkAchievements();
  },

  addXp: (amount: number) => {
    const { xp, maxXp, level, activePowerUps } = get();
    const isDoubleXp = activePowerUps.some(p => p.type === 'double_xp' && p.active);
    const actualAmount = isDoubleXp ? amount * 2 : amount;
    
    let newXp = xp + actualAmount;
    let newLevel = level;
    let newMaxXp = maxXp;
    let leveledUp = false;

    while (newXp >= newMaxXp) {
      newXp -= newMaxXp;
      newLevel++;
      newMaxXp = 100; 
      leveledUp = true;

      // Spawn items for the new level GRADUALLY to prevent lag
      const newItems = initialScatteredItems.filter(s => {
        const item = CHEMISTRY_DATA.Items.find(i => i.id === s.itemId);
        return item ? item.unlockLevel === newLevel : false;
      }).map(s => ({ ...s, id: `${s.id}_lvl${newLevel}_${Date.now()}` }));

      if (newItems.length > 0) {
        // Batch the addition of items to prevent a single massive state update
        // We add them in chunks of 5 every 100ms
        const chunkSize = 5;
        for (let i = 0; i < newItems.length; i += chunkSize) {
          const chunk = newItems.slice(i, i + chunkSize);
          setTimeout(() => {
            set(state => {
              const combined = [...state.scatteredItems, ...chunk];
              // Cap the number of items to prevent lag
              if (combined.length > MAX_SCATTERED_ITEMS) {
                return { scatteredItems: combined.slice(combined.length - MAX_SCATTERED_ITEMS) };
              }
              return { scatteredItems: combined };
            });
          }, (i / chunkSize) * 100);
        }
      }

      // Chance to spawn a power-up on level up
      if (Math.random() > 0.5) {
        const types: PowerUp['type'][] = ['double_xp', 'instant_level', 'rare_reward'];
        const randomType = types[Math.floor(Math.random() * types.length)];
        const pos: [number, number, number] = [
          (Math.random() - 0.5) * 30,
          0.5,
          (Math.random() - 0.5) * 30
        ];
        get().spawnPowerUp(randomType, pos);
      }
    }

    if (leveledUp) {
      set({ showLevelUp: true });
      setTimeout(() => set({ showLevelUp: false }), 3000);
    }

    set({ xp: newXp, level: newLevel, maxXp: newMaxXp });
    get().checkAchievements();
  },

  checkAchievements: () => {
    const { achievements, inventory, discoveredItems, level, powerUpsActivated } = get();
    const totalCollected = inventory.reduce((acc, slot) => acc + slot.count, 0);
    const hasRare = inventory.some(slot => ['elem_Au', 'elem_Pt', 'comp_Diamond'].includes(slot.item.id));
    
    const updatedAchievements = achievements.map(ach => {
      if (ach.unlocked) return ach;

      let shouldUnlock = false;
      const { type, count } = ach.requirement;

      switch (type) {
        case 'collect':
          if (ach.id === 'ach_rare_finder' || ach.id === 'ach_precious') {
            if (hasRare) shouldUnlock = true;
          } else if (ach.id === 'ach_power_user') {
            if (powerUpsActivated >= (count || 5)) shouldUnlock = true;
          } else {
            if (totalCollected >= (count || 0)) shouldUnlock = true;
          }
          break;
        case 'discover':
          if (ach.requirement.targetId) {
            if (discoveredItems.includes(ach.requirement.targetId)) shouldUnlock = true;
            // Special case for nuclear: check for U or UO2
            if (ach.id === 'ach_nuclear' && (discoveredItems.includes('elem_U') || discoveredItems.includes('comp_UO2'))) shouldUnlock = true;
            // Special case for crystal: check for Alum or K3FeCN6
            if (ach.id === 'ach_crystal' && (discoveredItems.includes('comp_KAlSO42_12H2O') || discoveredItems.includes('comp_K3FeCN6'))) shouldUnlock = true;
          } else if (discoveredItems.length >= (count || 0)) {
            shouldUnlock = true;
          }
          break;
        case 'level':
          if (level >= (count || 0)) shouldUnlock = true;
          break;
        case 'synthesize':
          // This is handled inside synthesize action
          break;
      }

      if (shouldUnlock) {
        // Award bonus XP for unlocking achievement
        setTimeout(() => get().addXp(50), 0);
        return { ...ach, unlocked: true };
      }
      return ach;
    });

    if (JSON.stringify(updatedAchievements) !== JSON.stringify(achievements)) {
      set({ achievements: updatedAchievements });
    }
  },

  activatePowerUp: (type: PowerUp['type']) => {
    set(state => ({ powerUpsActivated: state.powerUpsActivated + 1 }));
    
    if (type === 'instant_level') {
      const { maxXp, xp } = get();
      get().addXp(maxXp - xp);
      return;
    }

    if (type === 'rare_reward') {
      const rareItems = ['elem_Au', 'elem_Pt', 'comp_Diamond']; 
      const randomRare = rareItems[Math.floor(Math.random() * rareItems.length)];
      get().addToInventory(randomRare, 1);
      return;
    }

    const duration = 30000; // 30 seconds
    const expiresAt = Date.now() + duration;

    set(state => ({
      activePowerUps: [
        ...state.activePowerUps.filter(p => p.type !== type),
        { id: `pw_${Date.now()}`, type, active: true, expiresAt, duration }
      ]
    }));

    setTimeout(() => {
      set(state => ({
        activePowerUps: state.activePowerUps.map(p => 
          p.expiresAt && p.expiresAt <= Date.now() ? { ...p, active: false } : p
        )
      }));
    }, duration);
  },

  spawnPowerUp: (type: PowerUp['type'], position: [number, number, number]) => {
    const id = `pw_inst_${Date.now()}`;
    set(state => ({
      scatteredItems: [
        ...state.scatteredItems,
        { id, itemId: `pw_${type}`, position }
      ]
    }));
  },
}));
