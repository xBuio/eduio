
import React, { useState } from 'react';
import { explainYoutubeVideo } from '../services/geminiService';
import { MarkdownWithVocab } from './MarkdownWithVocab';

const YoutubeStudy: React.FC = () => {
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!description) {
      alert("Please enter a video description or topic summary.");
      return;
    }
    setLoading(true);
    try {
      const result = await explainYoutubeVideo(description);
      setExplanation(result);
    } catch (e) {
      alert("Error analyzing video content.");
    } finally {
      setLoading(false);
    }
  };

  // Extract Video ID for embed
  const getVideoId = (link: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = link.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const videoId = getVideoId(url);

  return (
    <div className="h-full flex flex-col gap-6">
      <h2 className="text-3xl font-bold text-gray-800 dark:text-white tracking-tight">Video Explainer</h2>

      <div className="glass-panel p-6 rounded-2xl shadow-sm bg-white dark:bg-gray-800">
        <div className="flex gap-4 mb-4">
          <input
            type="text"
            placeholder="Paste YouTube Link..."
            className="flex-1 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 outline-none focus:border-red-500 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 font-medium"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-1 block">Video Topic / Description / Transcript Snippet</label>
          <textarea
            placeholder="Since we can't auto-fetch captions without an API key, paste the video description or what the video is about here. The AI will treat this as the lecture content."
            className="w-full h-24 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg p-3 text-sm outline-none focus:border-red-500 resize-none text-gray-900 dark:text-white font-medium placeholder-gray-400 dark:placeholder-gray-500"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>
        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="w-full bg-red-600 dark:bg-red-700 hover:bg-red-700 dark:hover:bg-red-800 text-white font-bold py-3 rounded-lg transition-colors flex justify-center items-center gap-2 shadow-md"
        >
          {loading ? 'Analyzing...' : 'Explain Like an ODTÜ Professor'}
        </button>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-6 overflow-hidden">
        {videoId && (
          <div className="w-full md:w-1/3 h-fit aspect-video rounded-xl overflow-hidden shadow-xl border-4 border-white dark:border-gray-700 bg-black shrink-0">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${videoId}`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        )}

        {explanation && (
          <div className="flex-1 glass-panel rounded-2xl p-8 overflow-y-auto bg-white/90 dark:bg-gray-800/90">
            <div className="prose prose-red dark:prose-invert max-w-none text-gray-900 dark:text-gray-100 prose-headings:text-gray-900 dark:prose-headings:text-white prose-p:text-gray-900 dark:prose-p:text-gray-200 prose-li:text-gray-900 dark:prose-li:text-gray-200 prose-strong:text-gray-900 dark:prose-strong:text-white">
              <MarkdownWithVocab>{explanation}</MarkdownWithVocab>
            </div>
          </div>
        )}
        {!explanation && !videoId && (
          <div className="flex-1 flex items-center justify-center text-gray-400 dark:text-gray-500 italic font-medium">
            Enter a link and description to start the lesson.
          </div>
        )}
      </div>
    </div>
  );
};

export default YoutubeStudy;
