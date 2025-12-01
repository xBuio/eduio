
import React, { useMemo } from 'react';
import ReactMarkdown, { Options } from 'react-markdown';
import { VOCABULARY_LIST } from '../constants';

// --- Static Pre-processing ---

// 1. Sort words by length (descending) so "rely on" matches before "rely".
const sortedVocab = [...VOCABULARY_LIST].sort((a, b) => b.word.length - a.word.length);

// 2. Create a fast lookup map
const vocabMap = new Map();
VOCABULARY_LIST.forEach(item => {
    vocabMap.set(item.word.toLowerCase(), item);
});

// 3. Create the Master Regex
// Matches whole words only (\b), case insensitive.
// We escape special regex chars in words just in case.
const escapeRegExp = (string: string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const pattern = sortedVocab.map(v => escapeRegExp(v.word)).join('|');
const vocabRegex = new RegExp(`\\b(${pattern})\\b`, 'gi');

// --- Helper Components ---

const HighlightedText: React.FC<{ text: string }> = ({ text }) => {
  // Quick check to avoid split if no match
  if (!text || !text.match(vocabRegex)) return <>{text}</>;

  const parts = text.split(vocabRegex);

  return (
    <>
      {parts.map((part, i) => {
        const lower = part.toLowerCase();
        if (vocabMap.has(lower)) {
          const item = vocabMap.get(lower);
          return (
            <span key={i} className="group relative inline-block cursor-help mx-0.5 align-baseline">
              {/* Highlighted Word */}
              <span className="font-extrabold text-indigo-800 border-b-2 border-indigo-200 group-hover:border-indigo-600 transition-colors">
                {part}
              </span>
              
              {/* Apple-style Tooltip */}
              <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 w-64 -translate-x-1/2 translate-y-2 opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 z-50">
                <span className="block rounded-xl bg-gray-900/95 backdrop-blur-md p-4 text-center text-white shadow-2xl border border-white/10">
                  <span className="block mb-1 text-[10px] font-bold tracking-widest text-indigo-300 uppercase">
                    {item.source}
                  </span>
                  <span className="block mb-2 text-lg font-bold text-white tracking-tight">
                    {item.word}
                  </span>
                  <span className="block text-xs leading-relaxed text-gray-300 font-medium">
                    {item.definition}
                  </span>
                </span>
                {/* Triangle Arrow */}
                <span className="absolute top-full left-1/2 -ml-2 -mt-1 border-8 border-transparent border-t-gray-900/95"></span>
              </span>
            </span>
          );
        }
        return part;
      })}
    </>
  );
};

// --- Custom Renderer Factory ---

const createHighlighter = (Tag: any) => ({ node, children, ...props }: any) => {
  return (
    <Tag {...props}>
      {React.Children.map(children, child => {
        if (typeof child === 'string') {
          return <HighlightedText text={child} />;
        }
        return child;
      })}
    </Tag>
  );
};

// --- Main Component ---

export const MarkdownWithVocab = (props: Options) => {
  // Define the base components we want to intercept for highlighting
  const baseComponents = {
    p: createHighlighter('p'),
    li: createHighlighter('li'),
    strong: createHighlighter('strong'),
    em: createHighlighter('em'),
    span: createHighlighter('span'),
    div: createHighlighter('div'),
    h1: createHighlighter('h1'),
    h2: createHighlighter('h2'),
    h3: createHighlighter('h3'),
  };

  // Merge with any components passed in props (e.g. from AssessmentCenter)
  // If the prop overrides 'p', we wrap that overridden component
  const mergedComponents = useMemo(() => {
      const final = { ...baseComponents };
      if (props.components) {
          Object.entries(props.components).forEach(([key, value]) => {
              final[key as keyof typeof final] = createHighlighter(value);
          });
      }
      return final;
  }, [props.components]);

  return <ReactMarkdown {...props} components={mergedComponents} />;
};
