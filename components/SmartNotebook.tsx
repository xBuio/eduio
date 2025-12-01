
import React, { useState, useRef, useMemo } from 'react';
import { analyzePdfContent, organizeNotes } from '../services/geminiService';
import { MarkdownWithVocab } from './MarkdownWithVocab';
import { Note } from '../types';

interface SmartNotebookProps {
  onSave: (title: string, content: string, tags: string[], id?: string) => void;
  onDelete: (id: string) => void;
  savedNotes: Note[];
}

const SmartNotebook: React.FC<SmartNotebookProps> = ({ onSave, onDelete, savedNotes }) => {
  const [noteContent, setNoteContent] = useState('');
  const [title, setTitle] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);
  const [activeTab, setActiveTab] = useState<'write' | 'saved'>('write');
  const [viewingNote, setViewingNote] = useState<Note | null>(null);
  const [activeNoteId, setActiveNoteId] = useState<string | undefined>(undefined);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTags, setFilterTags] = useState<string[]>([]);
  const [filterTagInput, setFilterTagInput] = useState('');

  // Delete Modal State
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [noteToDeleteId, setNoteToDeleteId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;

      // If it's an image, embed it immediately into Markdown
      if (file.type.startsWith('image/')) {
        setNoteContent(prev => prev + `\n\n![${file.name}](${base64String})\n`);
      }

      // Prepare data for AI Analysis
      const base64Data = base64String.split(',')[1];

      try {
        const analysis = await analyzePdfContent(base64Data, file.type);
        setNoteContent(prev => prev + '\n\n### AI Analysis\n' + analysis);
      } catch (err) {
        // If analysis fails, we still keep the image if it was an image upload
        if (!file.type.startsWith('image/')) {
          alert("Failed to analyze document.");
        } else {
          console.error("Image analysis failed, but image was uploaded.");
        }
      } finally {
        setIsProcessing(false);
        // Reset file input
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAIOrganize = async () => {
    if (!noteContent.trim()) return;
    setIsProcessing(true);
    try {
      const organized = await organizeNotes(noteContent);
      setNoteContent(organized);
    } catch (err) {
      alert("Failed to organize notes.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleAddFilterTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && filterTagInput.trim()) {
      e.preventDefault();
      const newTag = filterTagInput.trim();
      if (!filterTags.some(t => t.toLowerCase() === newTag.toLowerCase())) {
        setFilterTags([...filterTags, newTag]);
      }
      setFilterTagInput('');
    }
  };

  const removeFilterTag = (tagToRemove: string) => {
    setFilterTags(filterTags.filter(tag => tag !== tagToRemove));
  };

  // Delete Handlers
  const initiateDelete = (id: string) => {
    setNoteToDeleteId(id);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (noteToDeleteId) {
      onDelete(noteToDeleteId);
      // If we deleted the note we are currently viewing, go back to list
      if (viewingNote?.id === noteToDeleteId) {
        setViewingNote(null);
      }
      setDeleteModalOpen(false);
      setNoteToDeleteId(null);
    }
  };

  const cancelDelete = () => {
    setDeleteModalOpen(false);
    setNoteToDeleteId(null);
  };

  const filteredNotes = useMemo(() => {
    return savedNotes.filter(note => {
      const matchesText = searchQuery.trim() === '' ||
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesTags = filterTags.length === 0 ||
        filterTags.every(filterTag =>
          note.tags.some(noteTag => noteTag.toLowerCase() === filterTag.toLowerCase())
        );

      return matchesText && matchesTags;
    });
  }, [savedNotes, searchQuery, filterTags]);

  // Read Mode View
  if (viewingNote) {
    return (
      <>
        {/* Modal Overlay */}
        {deleteModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm">
            <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl border border-gray-100 transform transition-all scale-100">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Note?</h3>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                Are you sure you want to delete <span className="font-semibold text-gray-800">"{viewingNote.title}"</span>? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={cancelDelete}
                  className="flex-1 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 px-4 py-2.5 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl transition-colors text-sm shadow-lg shadow-red-200"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="h-full flex flex-col gap-6">
          <div className="flex justify-between items-center">
            <button
              onClick={() => setViewingNote(null)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
              Back to Notes
            </button>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setTitle(viewingNote.title);
                  setNoteContent(viewingNote.content);
                  setTags(viewingNote.tags || []);
                  setActiveNoteId(viewingNote.id);
                  setViewingNote(null);
                  setActiveTab('write');
                }}
                className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-semibold hover:bg-indigo-100 transition-colors"
              >
                Edit Note
              </button>
              <button
                onClick={() => initiateDelete(viewingNote.id)}
                className="px-4 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-semibold hover:bg-red-100 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>

          <div className="flex-1 glass-panel rounded-2xl p-8 overflow-y-auto bg-white/80 dark:bg-gray-900/60 backdrop-blur-md border border-gray-200/50 dark:border-white/10">
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">{viewingNote.title}</h1>
            <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-100 dark:border-gray-700 pb-6">
              {viewingNote.tags.map((tag, idx) => (
                <span key={idx} className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-gray-200 dark:border-gray-600">
                  #{tag}
                </span>
              ))}
            </div>
            <div className="prose prose-lg prose-slate dark:prose-invert max-w-none text-gray-800 dark:text-gray-200
                  prose-headings:font-bold prose-headings:text-gray-900 dark:prose-headings:text-white
                  prose-h1:text-4xl prose-h1:mb-6
                  prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:border-b prose-h2:pb-2 prose-h2:border-gray-200 dark:prose-h2:border-gray-700
                  prose-h3:text-xl prose-h3:mt-6
                  prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-p:leading-relaxed
                  prose-li:text-gray-700 dark:prose-li:text-gray-300 prose-li:marker:text-indigo-500
                  prose-strong:font-extrabold prose-strong:text-black dark:prose-strong:text-white
                  prose-blockquote:border-l-4 prose-blockquote:border-indigo-300 prose-blockquote:bg-indigo-50 dark:prose-blockquote:bg-indigo-900/20 prose-blockquote:py-1 prose-blockquote:px-4 prose-blockquote:rounded-r-lg prose-blockquote:not-italic
                  prose-img:rounded-xl prose-img:shadow-md prose-img:my-4 prose-img:max-h-[500px] prose-img:object-contain">
              <MarkdownWithVocab>{viewingNote.content}</MarkdownWithVocab>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Default View (Editor + Saved List)
  return (
    <>
      {/* Modal Overlay for List View */}
      {deleteModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl border border-gray-100 transform transition-all scale-100">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Note?</h3>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
              Are you sure you want to delete this note? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={cancelDelete}
                className="flex-1 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-colors text-sm"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 px-4 py-2.5 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl transition-colors text-sm shadow-lg shadow-red-200"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="h-full flex flex-col gap-6">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white tracking-tight">Smart Notebook</h2>
          <div className="flex bg-gray-200 dark:bg-gray-700 p-1 rounded-lg">
            <button
              onClick={() => { setActiveTab('write'); setActiveNoteId(undefined); setTitle(''); setNoteContent(''); setTags([]); }}
              className={`px-4 py-1.5 text-sm rounded-md transition-all font-medium ${activeTab === 'write' ? 'bg-white dark:bg-gray-600 shadow text-indigo-600 dark:text-indigo-400' : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'}`}
            >
              Editor
            </button>
            <button
              onClick={() => setActiveTab('saved')}
              className={`px-4 py-1.5 text-sm rounded-md transition-all font-medium ${activeTab === 'saved' ? 'bg-white dark:bg-gray-600 shadow text-indigo-600 dark:text-indigo-400' : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'}`}
            >
              Saved Notes
            </button>
          </div>
        </div>

        {activeTab === 'write' ? (
          <div className="flex-1 flex gap-6 overflow-hidden">
            {/* Editor Area */}
            <div className="flex-1 flex flex-col glass-panel rounded-2xl p-6 shadow-xl overflow-hidden bg-white/80 dark:bg-gray-900/60 backdrop-blur-md border border-gray-200/50 dark:border-white/10">
              <input
                type="text"
                placeholder="Note Title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="text-4xl font-extrabold tracking-tight bg-transparent border-b border-gray-300 dark:border-gray-700 focus:border-indigo-500 outline-none pb-3 mb-4 placeholder-gray-400 text-gray-900 dark:text-white"
              />

              <div className="flex flex-wrap gap-2 mb-4 items-center">
                {tags.map((tag, index) => (
                  <span key={index} className="flex items-center gap-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-xs font-semibold px-2.5 py-1 rounded-full border border-indigo-100 dark:border-indigo-900/50">
                    #{tag}
                    <button onClick={() => removeTag(tag)} className="hover:text-indigo-900 dark:hover:text-indigo-100 rounded-full">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                  </span>
                ))}
                <input
                  type="text"
                  placeholder="+ Add tag (Enter)"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleAddTag}
                  className="bg-transparent text-sm outline-none placeholder-gray-400 text-gray-700 dark:text-gray-300 min-w-[100px]"
                />
              </div>

              <textarea
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                placeholder="Start typing your notes here... Markdown is supported."
                className="flex-1 w-full bg-transparent resize-none outline-none text-gray-900 dark:text-gray-100 leading-relaxed font-sans text-base"
              />

              <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700 mt-4">
                <div className="flex gap-2">
                  <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept="application/pdf,image/*"
                    onChange={handleFileUpload}
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isProcessing}
                    className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 rounded-lg text-sm text-gray-700 dark:text-gray-200 font-medium transition-colors shadow-sm"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"></path></svg>
                    Add PDF/Img
                  </button>
                  <button
                    onClick={() => {
                      if (isListening) {
                        recognitionRef.current?.stop();
                        setIsListening(false);
                      } else {
                        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
                        if (!SpeechRecognition) {
                          alert("Browser does not support speech recognition.");
                          return;
                        }
                        const recognition = new SpeechRecognition();
                        recognition.continuous = true;
                        recognition.interimResults = false; // Simplify for now
                        recognition.lang = 'en-US';

                        recognition.onresult = (event: any) => {
                          const transcript = event.results[event.results.length - 1][0].transcript;
                          setNoteContent(prev => prev + ' ' + transcript);
                        };

                        recognition.start();
                        recognitionRef.current = recognition;
                        setIsListening(true);
                      }
                    }}
                    className={`flex items-center gap-2 px-3 py-2 border rounded-lg text-sm font-medium transition-colors ${isListening
                      ? 'bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 animate-pulse'
                      : 'bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200'
                      }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg>
                    {isListening ? 'Listening...' : 'Dictate'}
                  </button>
                  <button
                    onClick={handleAIOrganize}
                    disabled={isProcessing}
                    className="flex items-center gap-2 px-3 py-2 bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-900/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 rounded-lg text-sm font-medium transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                    {isProcessing ? 'Processing...' : 'AI Organize'}
                  </button>
                </div>
                <button
                  onClick={() => {
                    if (!title || !noteContent) return;
                    const element = document.createElement("a");
                    const file = new Blob([noteContent], { type: 'text/markdown' });
                    element.href = URL.createObjectURL(file);
                    element.download = `${title.replace(/\s+/g, '_')}.md`;
                    document.body.appendChild(element);
                    element.click();
                    document.body.removeChild(element);
                  }}
                  className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 rounded-lg text-sm text-gray-700 dark:text-gray-200 font-medium transition-colors shadow-sm"
                  title="Export as Markdown"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                  Export
                </button>
                <button
                  onClick={() => {
                    if (title && noteContent) {
                      onSave(title, noteContent, tags, activeNoteId);
                      setTitle('');
                      setNoteContent('');
                      setTags([]);
                      setActiveNoteId(undefined);
                      setActiveTab('saved');
                    }
                  }}
                  className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-md"
                >
                  {activeNoteId ? 'Update Note' : 'Save Note'}
                </button>
              </div>
            </div>

            {/* Preview Panel */}
            <div className="w-80 glass-panel rounded-2xl p-6 shadow-xl overflow-y-auto hidden lg:block bg-white/80 dark:bg-gray-900/60 backdrop-blur-md border border-gray-200/50 dark:border-white/10">
              <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">Live Preview</h3>
              <div className="prose prose-sm prose-slate dark:prose-invert text-gray-800 dark:text-gray-200
                  prose-headings:font-bold prose-headings:text-gray-900 dark:prose-headings:text-white
                  prose-strong:font-extrabold prose-strong:text-black dark:prose-strong:text-white
                  prose-ul:list-disc prose-li:marker:text-indigo-500
                  prose-img:rounded-lg prose-img:shadow-sm">
                {noteContent ? (
                  <MarkdownWithVocab>{noteContent}</MarkdownWithVocab>
                ) : (
                  <p className="text-gray-400 italic">Content preview will appear here...</p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col h-full overflow-hidden">
            {/* Search Bar */}
            <div className="mb-6 space-y-3">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-3 border border-gray-200/50 dark:border-white/10 rounded-xl leading-5 bg-white/80 dark:bg-gray-900/60 backdrop-blur-md text-gray-900 dark:text-white font-medium placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 sm:text-sm shadow-xl"
                  placeholder="Search notes by title or content..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Tag Filter */}
              <div className="relative flex flex-wrap gap-2 items-center bg-white/80 dark:bg-gray-900/60 backdrop-blur-md border border-gray-200/50 dark:border-white/10 rounded-xl p-2 shadow-xl min-h-[50px]">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none h-full top-0">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path></svg>
                </div>

                <div className="pl-8 flex flex-wrap gap-2 items-center w-full">
                  {filterTags.map((tag, index) => (
                    <span key={index} className="flex items-center gap-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300 text-xs font-semibold px-2.5 py-1 rounded-full border border-indigo-200 dark:border-indigo-900/50">
                      #{tag}
                      <button onClick={() => removeFilterTag(tag)} className="hover:text-indigo-900 dark:hover:text-indigo-100 rounded-full">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                      </button>
                    </span>
                  ))}
                  <input
                    type="text"
                    placeholder={filterTags.length === 0 ? "Filter by tags (type & enter)..." : "+ tag..."}
                    value={filterTagInput}
                    onChange={(e) => setFilterTagInput(e.target.value)}
                    onKeyDown={handleAddFilterTag}
                    className="flex-1 bg-transparent text-sm outline-none placeholder-gray-400 text-gray-900 dark:text-white font-medium min-w-[150px]"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-y-auto pb-4">
              {filteredNotes.length === 0 ? (
                <div className="col-span-full text-center text-gray-500 dark:text-gray-400 py-12 font-medium">
                  {savedNotes.length === 0 ? "No notes saved yet." : "No notes matching your filters."}
                </div>
              ) : (
                filteredNotes.map((note) => (
                  <div
                    key={note.id}
                    onClick={() => setViewingNote(note)}
                    className="glass-panel p-5 rounded-xl hover:shadow-2xl transition-all cursor-pointer group relative bg-white/80 dark:bg-gray-900/60 backdrop-blur-md border border-gray-200/50 dark:border-white/10 flex flex-col h-64"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg text-gray-900 dark:text-white line-clamp-1 flex-1 pr-2">{note.title}</h3>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          initiateDelete(note.id);
                        }}
                        className="text-gray-400 hover:text-red-500 p-1 rounded-full hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors z-10 shrink-0"
                        title="Delete Note"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                      </button>
                    </div>

                    {note.tags && note.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {note.tags.slice(0, 3).map((tag, idx) => (
                          <span key={idx} className="bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-gray-100 dark:border-gray-600">
                            #{tag}
                          </span>
                        ))}
                        {note.tags.length > 3 && (
                          <span className="text-[10px] text-gray-400 self-center">+{note.tags.length - 3}</span>
                        )}
                      </div>
                    )}

                    <div className="text-sm text-gray-600 dark:text-gray-400 line-clamp-4 prose prose-sm dark:prose-invert flex-1 overflow-hidden pointer-events-none relative">
                      <MarkdownWithVocab>{note.content}</MarkdownWithVocab>
                      <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white dark:from-gray-800 to-transparent"></div>
                    </div>

                    <div className="flex justify-between items-center mt-auto border-t border-gray-100 dark:border-gray-700 pt-3">
                      <span className="text-xs text-gray-400 font-medium">{new Date(note.date).toLocaleDateString()}</span>
                      <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">Read more →</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default SmartNotebook;
