import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code, Play, Check, X, AlertTriangle, Sparkles, 
  RefreshCw, Download, Upload, Eye, EyeOff,
  Terminal as TerminalIcon, Zap
} from 'lucide-react';
import { aiService } from '@/lib/ai/aiService';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface SandboxFile {
  name: string;
  content: string;
  language: string;
  isModified: boolean;
}

interface ReviewResult {
  approved: boolean;
  issues: string[];
  suggestions: string[];
}

export const UpgradeSandbox = () => {
  const [files, setFiles] = useState<SandboxFile[]>([]);
  const [activeFile, setActiveFile] = useState<number>(0);
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isReviewing, setIsReviewing] = useState(false);
  const [reviewResult, setReviewResult] = useState<ReviewResult | null>(null);
  const [previewHtml, setPreviewHtml] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  // Generate code from prompt
  const generateCode = useCallback(async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setError(null);
    addLog(`Generating code for: "${prompt.slice(0, 50)}..."`);

    try {
      const code = await aiService.generateCode(prompt);
      
      // Detect language
      const lang = code.includes('import React') || code.includes('tsx') ? 'tsx' :
                    code.includes('function') || code.includes('const ') ? 'ts' :
                    code.includes('<html') || code.includes('<div') ? 'html' :
                    code.includes('{') ? 'json' : 'txt';

      const fileName = `upgrade_${Date.now()}.${lang}`;
      
      setFiles(prev => [...prev, {
        name: fileName,
        content: code,
        language: lang,
        isModified: true,
      }]);
      setActiveFile(files.length);
      addLog(`Generated ${fileName} (${code.length} chars)`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Generation failed';
      setError(msg);
      addLog(`ERROR: ${msg}`);
    } finally {
      setIsGenerating(false);
    }
  }, [prompt, files.length]);

  // AI review of code
  const reviewCode = useCallback(async () => {
    const file = files[activeFile];
    if (!file) return;

    setIsReviewing(true);
    setReviewResult(null);
    addLog(`Reviewing ${file.name}...`);

    try {
      const result = await aiService.reviewCode(file.content);
      setReviewResult(result);
      addLog(`Review complete: ${result.approved ? 'APPROVED ✓' : 'NEEDS CHANGES ✗'}`);
      if (result.issues.length > 0) {
        result.issues.forEach(i => addLog(`  Issue: ${i}`));
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Review failed';
      setError(msg);
      addLog(`ERROR: ${msg}`);
    } finally {
      setIsReviewing(false);
    }
  }, [files, activeFile]);

  // Preview HTML/component
  const togglePreview = useCallback(() => {
    const file = files[activeFile];
    if (!file) return;

    if (showPreview) {
      setShowPreview(false);
      return;
    }

    if (file.language === 'html') {
      setPreviewHtml(file.content);
    } else {
      setPreviewHtml(`<pre style="color:#0f0;background:#111;padding:16px;font-family:monospace;white-space:pre-wrap;">${file.content.replace(/</g, '&lt;')}</pre>`);
    }
    setShowPreview(true);
  }, [files, activeFile, showPreview]);

  // Apply upgrade (write to project)
  const applyUpgrade = useCallback(() => {
    const file = files[activeFile];
    if (!file) return;

    addLog(`APPLYING: ${file.name} to live system...`);
    addLog(`Writing ${file.content.length} bytes...`);

    // Store in localStorage for now (real implementation would use native bridge)
    const upgrades = JSON.parse(localStorage.getItem('nexus-upgrades') || '[]');
    upgrades.push({
      name: file.name,
      content: file.content,
      appliedAt: Date.now(),
      reviewed: reviewResult?.approved ?? false,
    });
    localStorage.setItem('nexus-upgrades', JSON.stringify(upgrades));

    setFiles(prev => prev.map((f, i) => 
      i === activeFile ? { ...f, isModified: false } : f
    ));
    addLog(`✓ Upgrade applied successfully!`);
  }, [files, activeFile, reviewResult]);

  // Update file content
  const updateFileContent = useCallback((content: string) => {
    setFiles(prev => prev.map((f, i) => 
      i === activeFile ? { ...f, content, isModified: true } : f
    ));
  }, [activeFile]);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-primary/20 shrink-0">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-2 rounded-lg bg-accent/20">
            <Zap className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h2 className="font-display text-lg text-foreground">UPGRADE SANDBOX</h2>
            <p className="text-xs text-muted-foreground">Generate → Review → Apply</p>
          </div>
        </div>

        {/* Prompt input */}
        <div className="flex gap-2">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && generateCode()}
            placeholder="Describe the upgrade you want..."
            className="flex-1 px-3 py-2 rounded-lg bg-input border border-primary/20 text-sm outline-none focus:border-primary/50"
          />
          <button
            onClick={generateCode}
            disabled={isGenerating || !prompt.trim()}
            className="px-4 py-2 rounded-lg bg-accent/20 border border-accent/50 text-accent hover:bg-accent/30 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {isGenerating ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            <span className="text-xs">Generate</span>
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* File tabs + editor */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* File tabs */}
          {files.length > 0 && (
            <div className="flex items-center gap-1 px-2 py-1 border-b border-primary/10 overflow-x-auto shrink-0">
              {files.map((file, i) => (
                <button
                  key={i}
                  onClick={() => setActiveFile(i)}
                  className={`flex items-center gap-1 px-3 py-1 rounded-t text-xs whitespace-nowrap transition-colors ${
                    i === activeFile
                      ? 'bg-card border border-b-0 border-primary/30 text-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Code className="w-3 h-3" />
                  {file.name}
                  {file.isModified && <span className="text-accent">●</span>}
                </button>
              ))}
            </div>
          )}

          {/* Editor */}
          {files.length > 0 ? (
            <div className="flex-1 overflow-hidden">
              <textarea
                value={files[activeFile]?.content || ''}
                onChange={(e) => updateFileContent(e.target.value)}
                className="w-full h-full p-4 bg-transparent text-foreground font-mono text-sm resize-none outline-none leading-relaxed"
                spellCheck={false}
              />
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <Code className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p className="text-sm">Describe an upgrade above to generate code</p>
                <p className="text-xs mt-1 opacity-50">AI generates → Reviews → You apply</p>
              </div>
            </div>
          )}

          {/* Action bar */}
          {files.length > 0 && (
            <div className="flex items-center gap-2 p-2 border-t border-primary/10 shrink-0">
              <button
                onClick={reviewCode}
                disabled={isReviewing}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-secondary/20 border border-secondary/30 text-secondary text-xs hover:bg-secondary/30 transition-colors disabled:opacity-50"
              >
                {isReviewing ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Eye className="w-3 h-3" />}
                AI Review
              </button>
              <button
                onClick={togglePreview}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary/20 border border-primary/30 text-primary text-xs hover:bg-primary/30 transition-colors"
              >
                {showPreview ? <EyeOff className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                Preview
              </button>
              <div className="flex-1" />
              <button
                onClick={applyUpgrade}
                className="flex items-center gap-1 px-4 py-1.5 rounded-lg bg-accent/20 border border-accent/50 text-accent text-xs hover:bg-accent/30 transition-colors font-display"
              >
                <Upload className="w-3 h-3" />
                APPLY LIVE
              </button>
            </div>
          )}
        </div>

        {/* Side panel: Review + Preview + Logs */}
        <div className="w-64 border-l border-primary/10 flex flex-col overflow-hidden">
          <Tabs defaultValue="logs" className="flex-1 flex flex-col overflow-hidden">
            <TabsList className="mx-2 mt-2 grid grid-cols-3">
              <TabsTrigger value="logs" className="text-[10px]">Logs</TabsTrigger>
              <TabsTrigger value="review" className="text-[10px]">Review</TabsTrigger>
              <TabsTrigger value="preview" className="text-[10px]">Preview</TabsTrigger>
            </TabsList>

            <ScrollArea className="flex-1 p-2">
              <TabsContent value="logs" className="mt-2">
                {logs.length === 0 ? (
                  <p className="text-xs text-muted-foreground text-center py-4">No logs yet</p>
                ) : (
                  <div className="space-y-1">
                    {logs.map((log, i) => (
                      <p key={i} className={`text-[10px] font-mono ${
                        log.includes('ERROR') ? 'text-destructive' :
                        log.includes('✓') ? 'text-primary' :
                        'text-muted-foreground'
                      }`}>{log}</p>
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="review" className="mt-2">
                {reviewResult ? (
                  <div className="space-y-3">
                    <div className={`flex items-center gap-2 p-2 rounded-lg ${
                      reviewResult.approved ? 'bg-primary/20 text-primary' : 'bg-destructive/20 text-destructive'
                    }`}>
                      {reviewResult.approved ? <Check className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                      <span className="text-xs font-display">{reviewResult.approved ? 'APPROVED' : 'NEEDS CHANGES'}</span>
                    </div>
                    {reviewResult.issues.length > 0 && (
                      <div>
                        <p className="text-xs text-destructive font-display mb-1">Issues:</p>
                        {reviewResult.issues.map((issue, i) => (
                          <p key={i} className="text-[10px] text-muted-foreground">• {issue}</p>
                        ))}
                      </div>
                    )}
                    {reviewResult.suggestions.length > 0 && (
                      <div>
                        <p className="text-xs text-secondary font-display mb-1">Suggestions:</p>
                        {reviewResult.suggestions.map((s, i) => (
                          <p key={i} className="text-[10px] text-muted-foreground">• {s}</p>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground text-center py-4">Click "AI Review" to analyze code</p>
                )}
              </TabsContent>

              <TabsContent value="preview" className="mt-2">
                {showPreview ? (
                  <div
                    className="rounded border border-primary/20 bg-background p-2 min-h-[200px]"
                    dangerouslySetInnerHTML={{ __html: previewHtml }}
                  />
                ) : (
                  <p className="text-xs text-muted-foreground text-center py-4">Click "Preview" to see output</p>
                )}
              </TabsContent>
            </ScrollArea>
          </Tabs>

          {/* Error display */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mx-2 mb-2 p-2 rounded-lg bg-destructive/20 border border-destructive/30"
              >
                <div className="flex items-start gap-2">
                  <X className="w-3 h-3 text-destructive mt-0.5 cursor-pointer" onClick={() => setError(null)} />
                  <p className="text-[10px] text-destructive">{error}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
