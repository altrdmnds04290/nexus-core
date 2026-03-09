import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronDown, Sparkles, Mic } from 'lucide-react';
import { useNyx } from './NyxProvider';
import { 
  getOptionsForCategory, 
  formatOptionName, 
  PRESETS,
} from '@/lib/nyx/customization';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Slider } from '@/components/ui/slider';

interface CategorySectionProps {
  title: string;
  categoryPath: string;
  currentValue: string;
  onSelect: (value: string) => void;
}

const CategorySection = ({ title, categoryPath, currentValue, onSelect }: CategorySectionProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const options = getOptionsForCategory(categoryPath);
  
  return (
    <div className="border border-primary/20 rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3 hover:bg-primary/10 transition-colors"
      >
        <span className="text-sm font-medium text-foreground">{title}</span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-primary">{formatOptionName(currentValue)}</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-2 grid grid-cols-3 gap-1 border-t border-primary/10">
              {options.map(option => (
                <button
                  key={option}
                  onClick={() => onSelect(option)}
                  className={`px-2 py-1.5 text-xs rounded transition-colors ${
                    option === currentValue
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {formatOptionName(option)}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const NyxSettingsPanel = () => {
  const { 
    appearance, 
    updateAppearance, 
    applyPreset,
    isSettingsOpen, 
    setIsSettingsOpen,
    isVoiceSupported,
    isListening,
    startListening,
    stopListening,
  } = useNyx();
  
  if (!isSettingsOpen) return null;
  
  return (
    <motion.div
      initial={{ opacity: 0, x: 300 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 300 }}
      className="fixed top-4 right-4 bottom-4 w-80 glass-dark rounded-xl border border-primary/30 z-[110] flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-primary/20">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-terminal-pink" />
          <h2 className="font-display text-lg text-foreground">Nyx Settings</h2>
        </div>
        <button
          onClick={() => setIsSettingsOpen(false)}
          className="p-1.5 rounded-lg hover:bg-destructive/20 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      
      {/* Voice Controls */}
      {isVoiceSupported && (
        <div className="p-4 border-b border-primary/20 space-y-2">
          <p className="text-xs text-muted-foreground mb-2">Voice Commands</p>
          <div className="flex gap-2">
            <button
              onClick={isListening ? stopListening : startListening}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-colors ${
                isListening 
                  ? 'bg-destructive/20 text-destructive border border-destructive/50' 
                  : 'bg-primary/20 text-primary border border-primary/50 hover:bg-primary/30'
              }`}
            >
              <Mic className={`w-4 h-4 ${isListening ? 'animate-pulse' : ''}`} />
              <span className="text-xs">{isListening ? 'Stop Listening' : 'Start Listening'}</span>
            </button>
          </div>
          <p className="text-[10px] text-muted-foreground">
            Say "Hey Nyx, put on a leather jacket" or "Nyx, go punk rock"
          </p>
        </div>
      )}
      
      {/* Tabs */}
      <Tabs defaultValue="presets" className="flex-1 flex flex-col overflow-hidden">
        <TabsList className="mx-4 mt-2 grid grid-cols-4">
          <TabsTrigger value="presets" className="text-xs">Presets</TabsTrigger>
          <TabsTrigger value="hair" className="text-xs">Hair</TabsTrigger>
          <TabsTrigger value="face" className="text-xs">Face</TabsTrigger>
          <TabsTrigger value="outfit" className="text-xs">Outfit</TabsTrigger>
        </TabsList>
        
        <ScrollArea className="flex-1 px-4 pb-4">
          {/* Presets Tab */}
          <TabsContent value="presets" className="mt-4 space-y-2">
            <p className="text-xs text-muted-foreground mb-3">Quick outfit combinations</p>
            {Object.keys(PRESETS).map(presetName => (
              <button
                key={presetName}
                onClick={() => applyPreset(presetName)}
                className="w-full p-3 rounded-lg border border-primary/20 hover:border-primary/50 hover:bg-primary/10 transition-all text-left"
              >
                <span className="text-sm font-medium text-foreground">
                  {formatOptionName(presetName)}
                </span>
              </button>
            ))}
          </TabsContent>
          
          {/* Hair Tab */}
          <TabsContent value="hair" className="mt-4 space-y-3">
            <CategorySection
              title="Hair Color"
              categoryPath="hair.color"
              currentValue={appearance.hair.color}
              onSelect={(v) => updateAppearance('hair', { color: v })}
            />
            <CategorySection
              title="Hair Style"
              categoryPath="hair.style"
              currentValue={appearance.hair.style}
              onSelect={(v) => updateAppearance('hair', { style: v })}
            />
            <CategorySection
              title="Streak Color"
              categoryPath="hair.streakColor"
              currentValue={appearance.hair.streakColor}
              onSelect={(v) => updateAppearance('hair', { streakColor: v })}
            />
          </TabsContent>
          
          {/* Face Tab */}
          <TabsContent value="face" className="mt-4 space-y-3">
            <CategorySection
              title="Eye Color"
              categoryPath="eyes.color"
              currentValue={appearance.eyes.color}
              onSelect={(v) => updateAppearance('eyes', { color: v })}
            />
            <CategorySection
              title="Eye Makeup"
              categoryPath="eyes.makeup"
              currentValue={appearance.eyes.makeup}
              onSelect={(v) => updateAppearance('eyes', { makeup: v })}
            />
            <CategorySection
              title="Lip Color"
              categoryPath="lips.color"
              currentValue={appearance.lips.color}
              onSelect={(v) => updateAppearance('lips', { color: v })}
            />
            <CategorySection
              title="Lip Style"
              categoryPath="lips.style"
              currentValue={appearance.lips.style}
              onSelect={(v) => updateAppearance('lips', { style: v })}
            />
            <CategorySection
              title="Skin Tone"
              categoryPath="skin.tone"
              currentValue={appearance.skin.tone}
              onSelect={(v) => updateAppearance('skin', { tone: v })}
            />
            <CategorySection
              title="Expression"
              categoryPath="expression"
              currentValue={appearance.expression}
              onSelect={(v) => updateAppearance('expression', v)}
            />
          </TabsContent>
          
          {/* Outfit Tab */}
          <TabsContent value="outfit" className="mt-4 space-y-3">
            <CategorySection
              title="Top"
              categoryPath="clothing.top"
              currentValue={appearance.clothing.top}
              onSelect={(v) => updateAppearance('clothing', { top: v })}
            />
            <CategorySection
              title="Bottom"
              categoryPath="clothing.bottom"
              currentValue={appearance.clothing.bottom}
              onSelect={(v) => updateAppearance('clothing', { bottom: v })}
            />
            <CategorySection
              title="Accessory"
              categoryPath="clothing.accessory"
              currentValue={appearance.clothing.accessory}
              onSelect={(v) => updateAppearance('clothing', { accessory: v })}
            />
            <CategorySection
              title="Tattoo Style"
              categoryPath="tattoos.style"
              currentValue={appearance.tattoos?.style || 'gothic'}
              onSelect={(v) => updateAppearance('tattoos', { style: v })}
            />
            
            {/* Tattoo Opacity Slider */}
            <div className="border border-primary/20 rounded-lg p-3 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Tattoo Opacity</span>
                <span className="text-xs text-primary">{appearance.tattoos?.opacity || 70}%</span>
              </div>
              <Slider
                value={[appearance.tattoos?.opacity || 70]}
                onValueChange={(value) => updateAppearance('tattoos', { opacity: value[0] })}
                min={0}
                max={100}
                step={5}
                className="w-full"
              />
            </div>
            
            <CategorySection
              title="Pose"
              categoryPath="pose"
              currentValue={appearance.pose}
              onSelect={(v) => updateAppearance('pose', v)}
            />
          </TabsContent>
        </ScrollArea>
      </Tabs>
    </motion.div>
  );
};
