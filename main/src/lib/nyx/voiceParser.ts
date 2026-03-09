import Fuse from 'fuse.js';
import { 
  buildSearchIndex, 
  COMMAND_ALIASES, 
  PRESETS,
  NyxAppearance,
  DEFAULT_APPEARANCE,
} from './customization';

export interface ParsedCommand {
  type: 'change' | 'preset' | 'action' | 'unknown';
  category?: string;
  subcategory?: string;
  value?: string;
  confidence: number;
  originalText: string;
}

// Build fuzzy search index
const searchIndex = buildSearchIndex();
const fuse = new Fuse(searchIndex, {
  keys: ['text'],
  threshold: 0.4, // 0 = exact, 1 = match anything
  includeScore: true,
});

// Action keywords
const CHANGE_KEYWORDS = ['put on', 'wear', 'change', 'switch', 'make', 'set', 'give', 'add', 'try'];
const REMOVE_KEYWORDS = ['take off', 'remove', 'no', 'without', 'hide'];
const CATEGORY_HINTS: Record<string, string[]> = {
  'hair': ['hair', 'hairstyle', 'haircut', 'locks', 'bangs', 'fringe'],
  'eyes': ['eyes', 'eye', 'makeup', 'eyeliner', 'eyeshadow', 'lashes'],
  'lips': ['lips', 'lipstick', 'lip'],
  'clothing.top': ['top', 'shirt', 'jacket', 'hoodie', 'corset', 'wear', 'outfit'],
  'clothing.bottom': ['pants', 'skirt', 'shorts', 'jeans', 'bottoms', 'legs'],
  'clothing.accessory': ['accessory', 'choker', 'necklace', 'glasses', 'hat', 'jewelry'],
  'pose': ['pose', 'stand', 'sit', 'position'],
  'expression': ['expression', 'face', 'look', 'smile', 'wink', 'mood'],
};

// Parse natural language command
export function parseVoiceCommand(text: string): ParsedCommand {
  const normalizedText = text.toLowerCase().trim();
  
  // Check for preset commands first
  for (const presetName of Object.keys(PRESETS)) {
    if (normalizedText.includes(presetName.replace('-', ' '))) {
      return {
        type: 'preset',
        value: presetName,
        confidence: 0.95,
        originalText: text,
      };
    }
  }
  
  // Check for direct command aliases
  for (const [alias, mapping] of Object.entries(COMMAND_ALIASES)) {
    if (normalizedText.includes(alias)) {
      const [subcategory, value] = mapping.value.includes(':') 
        ? mapping.value.split(':') 
        : [undefined, mapping.value];
      return {
        type: mapping.category === 'preset' ? 'preset' : 'change',
        category: mapping.category === 'preset' ? undefined : mapping.category,
        subcategory,
        value: value,
        confidence: 0.9,
        originalText: text,
      };
    }
  }
  
  // Detect category from context hints
  let detectedCategory: string | undefined;
  for (const [category, hints] of Object.entries(CATEGORY_HINTS)) {
    for (const hint of hints) {
      if (normalizedText.includes(hint)) {
        detectedCategory = category;
        break;
      }
    }
    if (detectedCategory) break;
  }
  
  // Use fuzzy matching to find the best match
  const results = fuse.search(normalizedText);
  
  if (results.length > 0) {
    const bestMatch = results[0];
    const confidence = 1 - (bestMatch.score || 0);
    
    // If confidence is too low, return unknown
    if (confidence < 0.3) {
      return {
        type: 'unknown',
        confidence: confidence,
        originalText: text,
      };
    }
    
    const item = bestMatch.item;
    
    // Handle presets
    if (item.category === 'preset') {
      return {
        type: 'preset',
        value: item.value,
        confidence,
        originalText: text,
      };
    }
    
    return {
      type: 'change',
      category: detectedCategory || item.category,
      subcategory: item.subcategory,
      value: item.value,
      confidence,
      originalText: text,
    };
  }
  
  return {
    type: 'unknown',
    confidence: 0,
    originalText: text,
  };
}

// Apply parsed command to appearance state
export function applyCommand(
  command: ParsedCommand, 
  currentAppearance: NyxAppearance
): NyxAppearance {
  if (command.type === 'unknown') {
    return currentAppearance;
  }
  
  if (command.type === 'preset' && command.value) {
    const preset = PRESETS[command.value];
    if (preset) {
      return {
        ...currentAppearance,
        ...preset,
        hair: { ...currentAppearance.hair, ...preset.hair },
        eyes: { ...currentAppearance.eyes, ...preset.eyes },
        lips: { ...currentAppearance.lips, ...preset.lips },
        skin: { ...currentAppearance.skin, ...preset.skin },
        clothing: { ...currentAppearance.clothing, ...preset.clothing },
      };
    }
  }
  
  if (command.type === 'change' && command.category && command.value) {
    const newAppearance = { ...currentAppearance };
    
    // Handle nested categories (e.g., hair.color)
    if (command.subcategory) {
      const categoryKey = command.category as keyof NyxAppearance;
      const currentCategory = newAppearance[categoryKey];
      
      if (typeof currentCategory === 'object' && currentCategory !== null) {
        if (categoryKey === 'hair') {
          newAppearance.hair = { ...newAppearance.hair, [command.subcategory]: command.value };
        } else if (categoryKey === 'eyes') {
          newAppearance.eyes = { ...newAppearance.eyes, [command.subcategory]: command.value };
        } else if (categoryKey === 'lips') {
          newAppearance.lips = { ...newAppearance.lips, [command.subcategory]: command.value };
        } else if (categoryKey === 'skin') {
          newAppearance.skin = { ...newAppearance.skin, [command.subcategory]: command.value };
        } else if (categoryKey === 'clothing') {
          newAppearance.clothing = { ...newAppearance.clothing, [command.subcategory]: command.value };
        }
      }
    } else {
      // Handle direct categories (pose, expression)
      if (command.category === 'pose') {
        newAppearance.pose = command.value;
      } else if (command.category === 'expression') {
        newAppearance.expression = command.value;
      }
    }
    
    return newAppearance;
  }
  
  return currentAppearance;
}

// Generate response based on command
export function generateResponse(command: ParsedCommand): string {
  if (command.type === 'unknown') {
    const responses = [
      "Hmm, I didn't quite catch that...",
      "What was that? Try something like 'put on a jacket'",
      "I'm not sure what you mean. Want to try again?",
      "Sorry, I didn't understand. You can ask me to change my outfit, hair, or expression!",
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }
  
  if (command.type === 'preset') {
    const responses = [
      `Ooh, going for ${command.value?.replace('-', ' ')}! Nice choice~`,
      `${command.value?.replace('-', ' ')} vibes it is!`,
      `Love this look! ${command.value?.replace('-', ' ')} mode activated~`,
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }
  
  const value = command.value?.replace(/-/g, ' ');
  const category = command.subcategory || command.category;
  
  const responses = [
    `Changing my ${category} to ${value}~`,
    `Ooh, ${value}! Good choice~`,
    `${value} coming right up!`,
    `Sure, I'll try ${value}!`,
    `How do I look with ${value}?`,
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
}
