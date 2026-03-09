import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Folder, File, FileText, Image, Music, Video, FileCode,
  ChevronRight, ChevronDown, HardDrive, Smartphone, Cloud,
  ArrowLeft, Home, MoreVertical, Plus, Upload
} from 'lucide-react';

interface FileItem {
  id: string;
  name: string;
  type: 'folder' | 'file' | 'image' | 'audio' | 'video' | 'code' | 'document';
  size?: string;
  modified?: string;
  children?: FileItem[];
}

export const FilesDrawer = () => {
  const [currentPath, setCurrentPath] = useState<string[]>(['storage', 'emulated', '0']);
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['storage']));

  const fileSystem: FileItem[] = [
    { 
      id: 'storage', 
      name: 'Internal Storage', 
      type: 'folder',
      children: [
        { 
          id: 'dcim', 
          name: 'DCIM', 
          type: 'folder',
          children: [
            { id: 'img1', name: 'photo_001.jpg', type: 'image', size: '3.2 MB' },
            { id: 'img2', name: 'photo_002.jpg', type: 'image', size: '2.8 MB' },
          ]
        },
        { 
          id: 'downloads', 
          name: 'Download', 
          type: 'folder',
          children: [
            { id: 'dl1', name: 'document.pdf', type: 'document', size: '1.5 MB' },
            { id: 'dl2', name: 'archive.zip', type: 'file', size: '24 MB' },
          ]
        },
        { 
          id: 'music', 
          name: 'Music', 
          type: 'folder',
          children: [
            { id: 'mp1', name: 'track_01.mp3', type: 'audio', size: '8.2 MB' },
            { id: 'mp2', name: 'track_02.flac', type: 'audio', size: '42 MB' },
          ]
        },
        { id: 'android', name: 'Android', type: 'folder' },
        { id: 'documents', name: 'Documents', type: 'folder' },
        { id: 'movies', name: 'Movies', type: 'folder' },
        { id: 'pictures', name: 'Pictures', type: 'folder' },
        { id: 'config', name: 'config.nexus', type: 'code', size: '2 KB' },
      ]
    },
    { id: 'sdcard', name: 'SD Card', type: 'folder' },
    { id: 'dropbox', name: 'Dropbox', type: 'folder' },
  ];

  const getIcon = (type: FileItem['type']) => {
    switch (type) {
      case 'folder': return <Folder className="w-5 h-5 text-terminal-amber" />;
      case 'image': return <Image className="w-5 h-5 text-terminal-pink" />;
      case 'audio': return <Music className="w-5 h-5 text-accent" />;
      case 'video': return <Video className="w-5 h-5 text-destructive" />;
      case 'code': return <FileCode className="w-5 h-5 text-primary" />;
      case 'document': return <FileText className="w-5 h-5 text-secondary" />;
      default: return <File className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const toggleFolder = (id: string) => {
    setExpandedFolders(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const renderFileTree = (items: FileItem[], depth = 0) => {
    return items.map((item, i) => (
      <motion.div
        key={item.id}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: i * 0.02 }}
      >
        <button
          onClick={() => item.type === 'folder' && toggleFolder(item.id)}
          className={`w-full flex items-center gap-2 py-2 px-2 rounded-lg hover:bg-primary/10 transition-all group`}
          style={{ paddingLeft: `${depth * 16 + 8}px` }}
        >
          {item.type === 'folder' && (
            expandedFolders.has(item.id) 
              ? <ChevronDown className="w-4 h-4 text-muted-foreground" />
              : <ChevronRight className="w-4 h-4 text-muted-foreground" />
          )}
          {item.type !== 'folder' && <div className="w-4" />}
          {getIcon(item.type)}
          <span className="flex-1 text-left text-sm truncate">{item.name}</span>
          {item.size && <span className="text-xs text-muted-foreground">{item.size}</span>}
          <MoreVertical className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100" />
        </button>
        {item.type === 'folder' && item.children && expandedFolders.has(item.id) && (
          <div>{renderFileTree(item.children, depth + 1)}</div>
        )}
      </motion.div>
    ));
  };

  return (
    <div className="h-full flex flex-col max-h-[60vh]">
      {/* Header */}
      <div className="p-4 border-b border-primary/20 shrink-0">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <HardDrive className="w-5 h-5 text-terminal-amber" />
            <h2 className="font-display text-lg text-glow-amber">FILE SYSTEM</h2>
          </div>
          <div className="flex gap-1">
            <button className="p-2 rounded-lg hover:bg-primary/10 transition-all">
              <Plus className="w-4 h-4 text-muted-foreground" />
            </button>
            <button className="p-2 rounded-lg hover:bg-primary/10 transition-all">
              <Upload className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="flex items-center gap-1 text-xs overflow-x-auto">
          <button className="p-1 rounded hover:bg-primary/10">
            <ArrowLeft className="w-4 h-4 text-muted-foreground" />
          </button>
          <button className="p-1 rounded hover:bg-primary/10">
            <Home className="w-4 h-4 text-muted-foreground" />
          </button>
          <ChevronRight className="w-3 h-3 text-muted-foreground" />
          {currentPath.map((segment, i) => (
            <span key={i} className="flex items-center">
              <button className="px-1 py-0.5 rounded hover:bg-primary/10 text-muted-foreground hover:text-foreground">
                {segment}
              </button>
              {i < currentPath.length - 1 && <ChevronRight className="w-3 h-3 text-muted-foreground" />}
            </span>
          ))}
        </div>
      </div>

      {/* Storage info */}
      <div className="px-4 py-3 border-b border-primary/20 shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 flex-1">
            <Smartphone className="w-4 h-4 text-primary" />
            <span className="text-xs">Internal</span>
            <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
              <div className="w-[67%] h-full bg-gradient-to-r from-primary to-terminal-cyan" />
            </div>
            <span className="text-xs text-muted-foreground">172/256 GB</span>
          </div>
          <div className="flex items-center gap-2">
            <Cloud className="w-4 h-4 text-secondary" />
            <span className="text-xs text-muted-foreground">Dropbox</span>
          </div>
        </div>
      </div>

      {/* File tree */}
      <div className="flex-1 overflow-y-auto p-2">
        {renderFileTree(fileSystem)}
      </div>
    </div>
  );
};
