
import React, { useState } from 'react';
import { MessageSquare, Mic } from 'lucide-react';
import ChatBot from './ChatBot';
import SpeakingBot from './SpeakingBot';

const AITutor: React.FC = () => {
  const [mode, setMode] = useState<'chat' | 'speak'>('chat');

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white tracking-tight">AI Professor</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Chat or speak with your personal ODTÜ tutor.</p>
        </div>
        <div className="flex bg-gray-200 dark:bg-gray-700 p-1 rounded-lg">
          <button
            onClick={() => setMode('chat')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-bold transition-all ${mode === 'chat' ? 'bg-white dark:bg-gray-600 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
          >
            <MessageSquare className="w-4 h-4" /> Text Chat
          </button>
          <button
            onClick={() => setMode('speak')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-bold transition-all ${mode === 'speak' ? 'bg-white dark:bg-gray-600 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
          >
            <Mic className="w-4 h-4" /> Voice Mode
          </button>
        </div>
      </div>

      <div className="flex-1 glass-panel rounded-2xl overflow-hidden bg-white/80 dark:bg-gray-900/60 backdrop-blur-md border border-gray-200/50 dark:border-white/10 shadow-xl relative">
        {mode === 'chat' ? (
          <ChatBot />
        ) : (
          <SpeakingBot />
        )}
      </div>
    </div>
  );
};

export default AITutor;
