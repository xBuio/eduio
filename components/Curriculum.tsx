
import React, { useState, useEffect } from 'react';
import { SYLLABUS, VOCABULARY_LIST, GRAMMAR_TOPICS } from '../constants';
import { VocabularyItem } from '../types';
import { MarkdownWithVocab } from './MarkdownWithVocab';

interface SRSState {
  box: number;
  nextReview: number;
}

const Flashcard: React.FC<{ item: VocabularyItem; srs?: SRSState; onResult: (w: string, d: 'easy' | 'good' | 'hard') => void }> = ({ item, srs, onResult }) => {
  const [flipped, setFlipped] = useState(false);

  const getBoxColor = (box?: number) => {
    if (box === undefined || box === 0) return 'bg-gray-100 text-gray-500';
    if (box <= 2) return 'bg-orange-100 text-orange-600';
    if (box <= 4) return 'bg-blue-100 text-blue-600';
    return 'bg-green-100 text-green-600';
  };

  return (
    <div
      onClick={() => setFlipped(!flipped)}
      className="relative h-64 w-full cursor-pointer group perspective-1000"
      style={{ perspective: '1000px' }}
    >
      <div
        className="relative w-full h-full duration-500 transition-transform"
        style={{
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
        }}
      >
        {/* Front */}
        <div
          className="absolute w-full h-full bg-white/80 dark:bg-gray-900/60 backdrop-blur-md border border-gray-200/50 dark:border-white/10 rounded-2xl shadow-xl group-hover:shadow-2xl transition-all flex flex-col items-center justify-center p-6 text-center backface-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="absolute top-4 right-4 flex gap-2">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md ${getBoxColor(srs?.box)}`}>
              Lvl {srs?.box || 0}
            </span>
            <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider bg-gray-50 dark:bg-gray-700 px-2 py-1 rounded-md">{item.source}</span>
          </div>
          <h4 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">{item.word}</h4>
          <span className="absolute bottom-4 text-xs text-gray-400 dark:text-gray-500 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            Click to flip
          </span>
        </div>

        {/* Back */}
        <div
          className="absolute w-full h-full bg-indigo-50/90 dark:bg-indigo-900/40 backdrop-blur-md border border-indigo-200 dark:border-indigo-500/20 rounded-2xl shadow-inner flex flex-col items-center justify-center p-6 text-center backface-hidden"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          <p className="text-base font-semibold text-gray-800 dark:text-gray-200 mb-3 leading-snug">{item.definition}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 italic leading-relaxed mb-6">"{item.example}"</p>

          <div className="flex gap-2 w-full mt-auto" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => { onResult(item.word, 'hard'); setFlipped(false); }}
              className="flex-1 py-2 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg text-xs font-bold hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
            >
              Hard
            </button>
            <button
              onClick={() => { onResult(item.word, 'good'); setFlipped(false); }}
              className="flex-1 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg text-xs font-bold hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
            >
              Good
            </button>
            <button
              onClick={() => { onResult(item.word, 'easy'); setFlipped(false); }}
              className="flex-1 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-lg text-xs font-bold hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors"
            >
              Easy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Curriculum: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'schedule' | 'vocab' | 'grammar'>('schedule');
  const [srsData, setSrsData] = useState<Record<string, SRSState>>({});

  useEffect(() => {
    const saved = localStorage.getItem('vocab_srs');
    if (saved) setSrsData(JSON.parse(saved));
  }, []);

  const handleSRSResult = (word: string, difficulty: 'easy' | 'good' | 'hard') => {
    const current = srsData[word] || { box: 0, nextReview: 0 };
    let newBox = current.box;

    // Simple Leitner System
    if (difficulty === 'easy') newBox = Math.min(newBox + 1, 5);
    else if (difficulty === 'good') newBox = current.box; // Maintain level
    else if (difficulty === 'hard') newBox = Math.max(newBox - 1, 0); // Drop level

    // Calculate next review (Fibonacci-like spacing)
    // Box 0: 0 days (Review now)
    // Box 1: 1 day
    // Box 2: 3 days
    // Box 3: 7 days
    // Box 4: 14 days
    // Box 5: 30 days
    const days = [0, 1, 3, 7, 14, 30][newBox];
    const nextReview = Date.now() + days * 24 * 60 * 60 * 1000;

    const newData = { ...srsData, [word]: { box: newBox, nextReview } };
    setSrsData(newData);
    localStorage.setItem('vocab_srs', JSON.stringify(newData));
  };

  // Helper to scroll to grammar topic
  const scrollToTopic = (index: number) => {
    setActiveTab('grammar');
    setTimeout(() => {
      const el = document.getElementById(`grammar-topic-${index}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  // Helper to find matching grammar topic index
  const findTopicIndex = (week: typeof SYLLABUS[0]) => {
    const weekStr = JSON.stringify(week).toLowerCase();
    for (let i = 0; i < GRAMMAR_TOPICS.length; i++) {
      const title = GRAMMAR_TOPICS[i].title.toLowerCase();

      // Priority Match: "High Note X Unit Y"
      const hnMatch = title.match(/high note \d+ unit \d+/);
      if (hnMatch) {
        if (weekStr.includes(hnMatch[0])) return i;
        continue;
      }

      // Standard Match: "Unit X"
      const unitMatch = title.match(/unit \d+/);
      if (unitMatch) {
        // Use regex with boundary to ensure exact number match (e.g. Unit 1 vs Unit 10)
        const regex = new RegExp(`\\b${unitMatch[0]}\\b`);
        if (regex.test(weekStr)) return i;
      }
    }
    return -1;
  };

  // Group Vocab by Week/Source
  const groupedVocab = VOCABULARY_LIST.reduce((acc, item) => {
    const key = item.week === 99 ? 'Extras' : `Week ${item.week}`;
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {} as Record<string, VocabularyItem[]>);

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white tracking-tight">SPAN Program</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Your local ODTÜ Prep roadmap & resources</p>
        </div>
        <div className="flex space-x-1 bg-gray-200 dark:bg-gray-700 p-1 rounded-lg">
          {['Schedule', 'Vocab', 'Grammar'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase() as any)}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === tab.toLowerCase()
                ? 'bg-white dark:bg-gray-600 shadow text-red-600 dark:text-red-400'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 pb-6">
        {activeTab === 'schedule' && (
          <div className="space-y-4">
            {SYLLABUS.map((week) => {
              const topicIndex = findTopicIndex(week);

              return (
                <div key={week.weekNum} className="glass-panel p-6 rounded-2xl flex flex-col md:flex-row gap-6 bg-white/80 dark:bg-gray-900/60 backdrop-blur-md border border-gray-200/50 dark:border-white/10 shadow-xl">
                  <div className="flex-shrink-0 flex flex-col items-center justify-center w-24 md:border-r border-gray-100 dark:border-gray-700 md:pr-6">
                    <span className="text-xs font-bold text-red-400 uppercase tracking-wide">WEEK</span>
                    <span className="text-5xl font-bold text-red-500 leading-none my-2">{week.weekNum}</span>
                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400 text-center">{week.dates}</span>
                  </div>
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-xs font-bold text-blue-400 uppercase mb-2">Focus Topics</h4>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {week.focusTopics.map((t, i) => (
                          <span key={i} className="bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-200 px-3 py-1 rounded-full text-sm border border-gray-100 dark:border-gray-600">{t}</span>
                        ))}
                      </div>
                      <h4 className="text-xs font-bold text-blue-400 uppercase mb-2">Grammar</h4>
                      <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-300 space-y-1">
                        {week.grammar.map((g, i) => <li key={i}>{g}</li>)}
                      </ul>
                    </div>
                    <div className="flex flex-col">
                      <h4 className="text-xs font-bold text-purple-400 uppercase mb-2">Homework & Self-Study</h4>
                      <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-300 space-y-1 mb-4 flex-1">
                        {week.homework.map((h, i) => <li key={i}>{h}</li>)}
                      </ul>
                      {week.assessments && week.assessments.length > 0 && (
                        <div className="bg-orange-50 dark:bg-orange-900/20 rounded-xl p-3 border border-orange-100 dark:border-orange-900/50 mb-4">
                          <h4 className="text-xs font-bold text-orange-500 dark:text-orange-400 uppercase mb-1">Assessments</h4>
                          <div className="text-sm text-orange-700 dark:text-orange-300 font-medium">
                            {week.assessments.join(', ')}
                          </div>
                        </div>
                      )}

                      {topicIndex !== -1 && (
                        <button
                          onClick={() => scrollToTopic(topicIndex)}
                          className="w-full group flex items-center justify-between px-4 py-3 bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 rounded-xl transition-all border border-indigo-100 dark:border-indigo-900/50 mt-auto"
                        >
                          <span className="font-bold text-sm">View Lesson Materials</span>
                          <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {activeTab === 'vocab' && (
          <div className="grid grid-cols-1 gap-12 pb-12">
            {Object.entries(groupedVocab).map(([group, words]) => (
              <div key={group}>
                <div className="mb-6 pb-2 border-b border-gray-200 dark:border-white/10">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {group}
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {words.map((w, idx) => (
                    <Flashcard
                      key={idx}
                      item={w}
                      srs={srsData[w.word]}
                      onResult={handleSRSResult}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'grammar' && (
          <div className="space-y-8">
            <div className="p-5 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/50 rounded-2xl mb-6 shadow-sm">
              <div className="flex gap-4">
                <div className="text-3xl">👨‍🏫</div>
                <div>
                  <h4 className="text-lg font-bold text-blue-900 dark:text-blue-100 mb-1">Professor's Syllabus Notes</h4>
                  <p className="text-sm text-blue-800 dark:text-blue-200 leading-relaxed">
                    These lectures are designed to simulate an actual ODTÜ classroom experience. They cover the critical "exam traps" and nuanced rules found in your coursebook and handouts. Read them carefully!
                  </p>
                </div>
              </div>
            </div>

            {GRAMMAR_TOPICS.map((topic, i) => (
              <div key={i} id={`grammar-topic-${i}`} className="glass-panel p-8 rounded-3xl bg-white/80 dark:bg-gray-900/60 backdrop-blur-md border border-gray-200/50 dark:border-white/10 shadow-xl transition-shadow hover:shadow-2xl">
                <div className="border-b border-gray-100 dark:border-gray-700 pb-4 mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{topic.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 font-medium">{topic.description}</p>
                </div>

                <div className="prose prose-slate dark:prose-invert prose-lg max-w-none text-gray-700 dark:text-gray-300 prose-headings:text-gray-900 dark:prose-headings:text-white prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-li:text-gray-700 dark:prose-li:text-gray-300 prose-strong:text-indigo-700 dark:prose-strong:text-indigo-400 prose-strong:font-bold prose-ul:list-disc prose-ul:pl-5">
                  <MarkdownWithVocab>{topic.content || ''}</MarkdownWithVocab>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Curriculum;
