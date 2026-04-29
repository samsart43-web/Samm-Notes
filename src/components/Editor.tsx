import React from 'react';
import { Note } from '../types';
import { format } from 'date-fns';

interface EditorProps {
  note: Note | null;
  onUpdateNote: (note: Note) => void;
}

export const Editor: React.FC<EditorProps> = ({ note, onUpdateNote }) => {
  if (!note) {
    return (
      <div className="flex-1 flex items-center justify-center text-zinc-500">
        Select or create a note to start writing
      </div>
    );
  }

  const handleChange = (field: 'title' | 'content', value: string) => {
    let updatedTitle = field === 'title' ? value : note.title;
    if (field === 'content' && !note.title) {
        updatedTitle = value.split('\n')[0].slice(0, 30);
    }
    onUpdateNote({
      ...note,
      [field]: value,
      title: updatedTitle,
      updatedAt: Date.now()
    });
  };

  const wordCount = note.content.split(/\s+/).filter(Boolean).length;
  const readingTime = Math.ceil(wordCount / 200);

  return (
    <div className="flex-1 flex flex-col p-8 md:p-12">
      <input
        type="text"
        value={note.title}
        onChange={(e) => handleChange('title', e.target.value)}
        placeholder="Note title"
        className="text-4xl font-bold bg-transparent outline-none mb-4 text-zinc-900 dark:text-white"
      />
      <div className="text-sm text-zinc-400 mb-6 flex gap-4">
        <span>Last edited: {format(note.updatedAt, 'MMM d, yyyy HH:mm')}</span>
        <span>{wordCount} words</span>
        <span>{readingTime} min read</span>
      </div>
      <textarea
        value={note.content}
        onChange={(e) => handleChange('content', e.target.value)}
        placeholder="Start writing..."
        className="flex-1 bg-transparent outline-none resize-none text-zinc-700 dark:text-zinc-300 leading-relaxed"
      />
    </div>
  );
};
