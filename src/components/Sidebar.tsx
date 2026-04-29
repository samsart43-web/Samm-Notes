import React from 'react';
import { Plus, Search, Pin } from 'lucide-react';
import { Note } from '../types';
import { cn } from '../utils/cn';

interface SidebarProps {
  notes: Note[];
  activeNoteId: string | null;
  onSelectNote: (id: string) => void;
  onNewNote: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  notes, activeNoteId, onSelectNote, onNewNote, searchQuery, setSearchQuery 
}) => {
  const filteredNotes = notes
    .filter(note => note.title.toLowerCase().includes(searchQuery.toLowerCase()) || note.content.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.updatedAt - a.updatedAt);

  return (
    <div className="w-80 h-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-xl border-r border-zinc-200 dark:border-zinc-800 flex flex-col">
      <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-zinc-900 dark:bg-white flex items-center justify-center">
                <span className="text-white dark:text-zinc-900 font-bold">S</span>
            </div>
            <h1 className="text-xl font-semibold text-zinc-900 dark:text-white">Samm Notes</h1>
        </div>
        <button onClick={onNewNote} className="p-2 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white transition-all">
          <Plus size={20} />
        </button>
      </div>
      
      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
          <input 
            type="text"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 border-transparent focus:border-zinc-300 dark:focus:border-zinc-700 outline-none transition-all"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {filteredNotes.map(note => (
          <button
            key={note.id}
            onClick={() => onSelectNote(note.id)}
            className={cn(
              "w-full text-left p-3 rounded-lg transition-all",
              activeNoteId === note.id 
                ? "bg-zinc-200 dark:bg-zinc-800" 
                : "hover:bg-zinc-100 dark:hover:bg-zinc-800/50"
            )}
          >
            <div className="flex justify-between items-start">
              <h3 className="font-medium text-zinc-900 dark:text-white truncate">{note.title || 'Untitled'}</h3>
              {note.pinned && <Pin size={14} className="text-zinc-500" />}
            </div>
            <p className="text-sm text-zinc-500 truncate">{note.content || 'No content'}</p>
          </button>
        ))}
      </div>
    </div>
  );
};
