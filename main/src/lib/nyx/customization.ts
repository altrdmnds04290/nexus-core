// ============================================================
// NYX CUSTOMIZATION SYSTEM - Add items here and they auto-work!
// ============================================================

export interface NyxAppearance {
  hair: {
    color: string;
    style: string;
    streakColor: string;
  };
  eyes: {
    color: string;
    makeup: string;
  };
  lips: {
    color: string;
    style: string;
  };
  skin: {
    tone: string;
  };
  clothing: {
    top: string;
    bottom: string;
    accessory: string;
  };
  tattoos: {
    style: string;
    opacity: number;
  };
  pose: string;
  expression: string;
}

// Default appearance
export const DEFAULT_APPEARANCE: NyxAppearance = {
  hair: { color: 'jet-black', style: 'long-wavy', streakColor: 'purple' },
  eyes: { color: 'violet', makeup: 'gothic' },
  lips: { color: 'black', style: 'pierced' },
  skin: { tone: 'porcelain' },
  clothing: { top: 'corset', bottom: 'leather-pants', accessory: 'spiked-collar' },
  tattoos: { style: 'gothic', opacity: 70 },
  pose: 'confident',
  expression: 'smirk',
};

// ============================================================
// HAIR OPTIONS (25+ variations)
// ============================================================
export const HAIR_COLORS = [
  'black', 'dark-brown', 'auburn', 'burgundy', 'wine', 'midnight-blue',
  'deep-purple', 'raven', 'charcoal', 'jet-black', 'onyx', 'obsidian',
  'slate', 'graphite', 'ash', 'silver', 'platinum', 'white', 'ghost-white',
] as const;

export const HAIR_STYLES = [
  'long-loose', 'long-wavy', 'long-straight', 'ponytail', 'high-ponytail',
  'twin-tails', 'braided', 'half-up', 'messy-bun', 'space-buns', 'side-swept',
  'undercut', 'pixie', 'bob', 'lob', 'shaved-side', 'mohawk', 'dreads',
  'cornrows', 'afro', 'curly', 'crimped', 'slicked-back',
] as const;

export const HAIR_STREAK_COLORS = [
  'none', 'purple', 'neon-green', 'cyan', 'hot-pink', 'electric-blue',
  'magenta', 'teal', 'red', 'orange', 'yellow', 'lime', 'violet',
  'rainbow', 'holographic', 'silver', 'gold', 'rose-gold',
] as const;

// ============================================================
// EYE OPTIONS (20+ variations)
// ============================================================
export const EYE_COLORS = [
  'purple', 'violet', 'lavender', 'amethyst', 'blue', 'ice-blue', 'cyan',
  'teal', 'green', 'emerald', 'jade', 'hazel', 'amber', 'gold', 'silver',
  'red', 'crimson', 'pink', 'heterochromia-purple-green', 'heterochromia-blue-gold',
  'cybernetic-white', 'glowing-cyan', 'glowing-purple', 'void-black',
] as const;

export const EYE_MAKEUP_STYLES = [
  'cyberpunk', 'minimal', 'smoky', 'cat-eye', 'graphic-liner', 'neon-liner',
  'glitter', 'gothic', 'avant-garde', 'natural', 'bold-wing', 'under-eye-gems',
  'circuit-pattern', 'tear-gems', 'holographic', 'gradient', 'color-block',
] as const;

// ============================================================
// LIP OPTIONS (15+ variations)
// ============================================================
export const LIP_COLORS = [
  'dark-berry', 'black', 'deep-red', 'burgundy', 'plum', 'wine', 'nude',
  'rose', 'coral', 'orange', 'hot-pink', 'fuchsia', 'purple', 'blue',
  'green', 'holographic', 'ombre-black-red', 'ombre-purple-pink', 'metallic-gold',
] as const;

export const LIP_STYLES = [
  'pierced', 'clean', 'glossy', 'matte', 'ombre', 'glitter', 'metallic',
] as const;

// ============================================================
// SKIN TONES (10 variations)
// ============================================================
export const SKIN_TONES = [
  'pale', 'fair', 'light', 'medium-light', 'medium', 'medium-dark',
  'tan', 'olive', 'brown', 'dark', 'ebony', 'porcelain',
] as const;

// ============================================================
// CLOTHING - TOPS (25+ variations)
// ============================================================
export const CLOTHING_TOPS = [
  'corset', 'tank-top', 'crop-top', 'halter', 'bandeau', 'bustier',
  'mesh-top', 'fishnet', 'hoodie', 'oversized-hoodie', 'jacket', 'leather-jacket',
  'bomber-jacket', 'blazer', 'turtleneck', 'off-shoulder', 'tube-top',
  't-shirt', 'band-tee', 'ripped-shirt', 'latex-top', 'harness', 'bodysuit',
  'kimono', 'cape', 'cybervest', 'tech-jacket', 'bare', 'bikini-top',
] as const;

export const CLOTHING_BOTTOMS = [
  'leather-pants', 'skinny-jeans', 'ripped-jeans', 'shorts', 'mini-skirt',
  'midi-skirt', 'maxi-skirt', 'latex-pants', 'cargo-pants', 'baggy-pants',
  'leggings', 'fishnets', 'pleated-skirt', 'pencil-skirt', 'hotpants',
  'joggers', 'sweatpants', 'bell-bottoms', 'wide-leg', 'overalls',
  'bodysuit-bottom', 'thigh-highs', 'garter-belt', 'bikini-bottom',
] as const;

export const ACCESSORIES = [
  'choker', 'chain-collar', 'spiked-collar', 'pendant', 'layered-chains',
  'ear-cuffs', 'face-chain', 'glasses', 'cyber-visor', 'goggles',
  'headphones', 'beanie', 'beret', 'crown', 'tiara', 'horns',
  'cat-ears', 'bunny-ears', 'wings', 'halo', 'mask', 'gas-mask',
  'gloves', 'arm-warmers', 'bracelets', 'rings', 'none',
] as const;

// ============================================================
// TATTOO STYLES (10+ variations)
// ============================================================
export const TATTOO_STYLES = [
  'none', 'gothic', 'tribal', 'geometric', 'occult', 'floral',
  'snake', 'skull', 'celestial', 'minimal', 'full-sleeve',
] as const;

// ============================================================
// POSES (15+ variations)
// ============================================================
export const POSES = [
  'standing', 'idle', 'sitting', 'lounging', 'leaning', 'crossed-arms',
  'hands-on-hips', 'peace-sign', 'waving', 'thinking', 'shy', 'confident',
  'playful', 'mysterious', 'action', 'dancing', 'floating', 'meditating',
] as const;

// ============================================================
// EXPRESSIONS (15+ variations)
// ============================================================
export const EXPRESSIONS = [
  'neutral', 'smile', 'smirk', 'wink', 'laugh', 'grin', 'pout',
  'surprised', 'curious', 'flirty', 'mischievous', 'bored', 'annoyed',
  'sad', 'happy', 'excited', 'sleepy', 'focused', 'loving', 'angry',
] as const;

// ============================================================
// PRESETS - Quick outfit combinations
// ============================================================
export const PRESETS: Record<string, Partial<NyxAppearance>> = {
  'cyber-punk': {
    hair: { color: 'black', style: 'shaved-side', streakColor: 'neon-green' },
    eyes: { color: 'cybernetic-white', makeup: 'circuit-pattern' },
    clothing: { top: 'tech-jacket', bottom: 'cargo-pants', accessory: 'cyber-visor' },
  },
  'gothic-queen': {
    hair: { color: 'black', style: 'long-wavy', streakColor: 'purple' },
    eyes: { color: 'purple', makeup: 'gothic' },
    lips: { color: 'black', style: 'matte' },
    clothing: { top: 'corset', bottom: 'maxi-skirt', accessory: 'crown' },
  },
  'casual': {
    hair: { color: 'black', style: 'messy-bun', streakColor: 'none' },
    eyes: { color: 'purple', makeup: 'minimal' },
    clothing: { top: 'oversized-hoodie', bottom: 'leggings', accessory: 'headphones' },
  },
  'punk-rock': {
    hair: { color: 'black', style: 'mohawk', streakColor: 'hot-pink' },
    eyes: { color: 'red', makeup: 'smoky' },
    clothing: { top: 'band-tee', bottom: 'ripped-jeans', accessory: 'spiked-collar' },
  },
  'elegant': {
    hair: { color: 'black', style: 'slicked-back', streakColor: 'silver' },
    eyes: { color: 'amethyst', makeup: 'cat-eye' },
    clothing: { top: 'blazer', bottom: 'pencil-skirt', accessory: 'pendant' },
  },
  'rave': {
    hair: { color: 'black', style: 'space-buns', streakColor: 'rainbow' },
    eyes: { color: 'glowing-cyan', makeup: 'neon-liner' },
    clothing: { top: 'mesh-top', bottom: 'shorts', accessory: 'goggles' },
  },
  'witch': {
    hair: { color: 'black', style: 'long-straight', streakColor: 'purple' },
    eyes: { color: 'void-black', makeup: 'avant-garde' },
    clothing: { top: 'cape', bottom: 'maxi-skirt', accessory: 'pendant' },
  },
  'streetwear': {
    hair: { color: 'black', style: 'ponytail', streakColor: 'cyan' },
    eyes: { color: 'amber', makeup: 'minimal' },
    clothing: { top: 'bomber-jacket', bottom: 'joggers', accessory: 'beanie' },
  },
};

// ============================================================
// VOICE COMMAND ALIASES - Natural language mappings
// ============================================================
export const COMMAND_ALIASES: Record<string, { category: keyof NyxAppearance | 'preset'; value: string }> = {
  // Hair color aliases
  'dark hair': { category: 'hair', value: 'color:black' },
  'purple hair': { category: 'hair', value: 'color:deep-purple' },
  'silver hair': { category: 'hair', value: 'color:silver' },
  'white hair': { category: 'hair', value: 'color:white' },
  
  // Hair style aliases
  'let your hair down': { category: 'hair', value: 'style:long-loose' },
  'tie your hair': { category: 'hair', value: 'style:ponytail' },
  'put your hair up': { category: 'hair', value: 'style:high-ponytail' },
  'bun': { category: 'hair', value: 'style:messy-bun' },
  
  // Clothing aliases
  'put on a jacket': { category: 'clothing', value: 'top:leather-jacket' },
  'take off jacket': { category: 'clothing', value: 'top:tank-top' },
  'wear a dress': { category: 'clothing', value: 'top:bodysuit' },
  'casual clothes': { category: 'preset', value: 'casual' },
  'go punk': { category: 'preset', value: 'punk-rock' },
  'look fancy': { category: 'preset', value: 'elegant' },
  'party mode': { category: 'preset', value: 'rave' },
  
  // Expression aliases
  'smile for me': { category: 'expression', value: 'smile' },
  'wink at me': { category: 'expression', value: 'wink' },
  'be serious': { category: 'expression', value: 'neutral' },
};

// Build searchable index for fuzzy matching
export function buildSearchIndex() {
  const items: Array<{ text: string; category: string; subcategory?: string; value: string }> = [];
  
  HAIR_COLORS.forEach(c => items.push({ text: c, category: 'hair', subcategory: 'color', value: c }));
  HAIR_STYLES.forEach(s => items.push({ text: s, category: 'hair', subcategory: 'style', value: s }));
  HAIR_STREAK_COLORS.forEach(c => items.push({ text: c, category: 'hair', subcategory: 'streakColor', value: c }));
  EYE_COLORS.forEach(c => items.push({ text: c, category: 'eyes', subcategory: 'color', value: c }));
  EYE_MAKEUP_STYLES.forEach(m => items.push({ text: m, category: 'eyes', subcategory: 'makeup', value: m }));
  LIP_COLORS.forEach(c => items.push({ text: c, category: 'lips', subcategory: 'color', value: c }));
  LIP_STYLES.forEach(s => items.push({ text: s, category: 'lips', subcategory: 'style', value: s }));
  SKIN_TONES.forEach(t => items.push({ text: t, category: 'skin', subcategory: 'tone', value: t }));
  CLOTHING_TOPS.forEach(t => items.push({ text: t, category: 'clothing', subcategory: 'top', value: t }));
  CLOTHING_BOTTOMS.forEach(b => items.push({ text: b, category: 'clothing', subcategory: 'bottom', value: b }));
  ACCESSORIES.forEach(a => items.push({ text: a, category: 'clothing', subcategory: 'accessory', value: a }));
  POSES.forEach(p => items.push({ text: p, category: 'pose', value: p }));
  EXPRESSIONS.forEach(e => items.push({ text: e, category: 'expression', value: e }));
  Object.keys(PRESETS).forEach(p => items.push({ text: p, category: 'preset', value: p }));
  
  return items;
}

// Get all options for a category (for settings UI)
export function getOptionsForCategory(category: string): string[] {
  switch (category) {
    case 'hair.color': return [...HAIR_COLORS];
    case 'hair.style': return [...HAIR_STYLES];
    case 'hair.streakColor': return [...HAIR_STREAK_COLORS];
    case 'eyes.color': return [...EYE_COLORS];
    case 'eyes.makeup': return [...EYE_MAKEUP_STYLES];
    case 'lips.color': return [...LIP_COLORS];
    case 'lips.style': return [...LIP_STYLES];
    case 'skin.tone': return [...SKIN_TONES];
    case 'clothing.top': return [...CLOTHING_TOPS];
    case 'clothing.bottom': return [...CLOTHING_BOTTOMS];
    case 'clothing.accessory': return [...ACCESSORIES];
    case 'tattoos.style': return [...TATTOO_STYLES];
    case 'pose': return [...POSES];
    case 'expression': return [...EXPRESSIONS];
    case 'preset': return Object.keys(PRESETS);
    default: return [];
  }
}

// Get display name for option
export function formatOptionName(option: string): string {
  return option
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
