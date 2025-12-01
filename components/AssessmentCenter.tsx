import React, { useState, useEffect } from 'react';
import { generateAssessment, generateWritingFeedback } from '../services/geminiService';
import { MarkdownWithVocab } from './MarkdownWithVocab';
import { AssessmentType } from '../types';
import { PenTool, BrainCircuit, LibraryBig, BookOpenText } from 'lucide-react';

const AssessmentCenter: React.FC = () => {
    const [activeType, setActiveType] = useState<AssessmentType>(AssessmentType.WRITING);
    const [generatedContent, setGeneratedContent] = useState<string>('');
    const [studentInput, setStudentInput] = useState('');
    const [clozeInputs, setClozeInputs] = useState<{ [key: number]: string }>({});
    const [feedback, setFeedback] = useState('');
    const [loading, setLoading] = useState(false);

    const handleGenerate = async () => {
        setLoading(true);
        setFeedback('');
        setStudentInput('');
        setClozeInputs({});
        try {
            if (activeType === AssessmentType.WRITING) {
                setGeneratedContent("Prompt: Write a paragraph of 130-150 words explaining TWO advantages of using public transport for commuting. Give reasons and/or explanations for each.");
            } else {
                const content = await generateAssessment(activeType as 'vocabulary' | 'language' | 'reading');
                setGeneratedContent(content);
            }
        } catch (e) {
            alert("Error generating assessment.");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            let submission = studentInput;

            // If language, construct submission from cloze inputs
            if (activeType === AssessmentType.LANGUAGE) {
                submission = "Student answers for the blanks:\n";
                Object.keys(clozeInputs).forEach(key => {
                    submission += `${parseInt(key) + 1}. ${clozeInputs[parseInt(key)]}\n`;
                });
                submission += `\nContext (Original Question text):\n${generatedContent}`;
            } else if (!submission.trim()) {
                setLoading(false);
                return;
            }

            if (activeType === AssessmentType.WRITING) {
                const fb = await generateWritingFeedback(submission, generatedContent);
                setFeedback(fb);
            } else {
                const fb = await generateWritingFeedback(submission, "Check the student's answers. If they are correct, say 'Correct'. If not, explain why. For Language questions, verify if the filled words are correct in context.");
                setFeedback(fb);
            }
        } catch (e) {
            alert("Error submitting.");
        } finally {
            setLoading(false);
        }
    };

    const getIcon = (type: AssessmentType) => {
        const iconClass = "w-8 h-8 text-indigo-600 dark:text-indigo-400";
        switch (type) {
            case AssessmentType.WRITING: return <PenTool className={iconClass} />;
            case AssessmentType.LANGUAGE: return <BrainCircuit className={iconClass} />;
            case AssessmentType.VOCABULARY: return <LibraryBig className={iconClass} />;
            case AssessmentType.READING: return <BookOpenText className={iconClass} />;
        }
    };

    // Logic to render inline inputs for Language
    const renderContentWithInputs = (content: string) => {
        if (activeType !== AssessmentType.LANGUAGE) {
            return <MarkdownWithVocab>{content}</MarkdownWithVocab>;
        }

        // Split by regex catching 3 or more underscores
        const parts = content.split(/_{3,}/);
        if (parts.length === 1) return <MarkdownWithVocab>{content}</MarkdownWithVocab>;

        return (
            <div className="leading-loose text-lg text-gray-900 dark:text-gray-100">
                {parts.map((part, index) => (
                    <span key={index}>
                        {/* We pass 'span' as 'p' so MarkdownWithVocab renders a span instead of block p, keeping flow inline */}
                        <MarkdownWithVocab components={{ p: 'span' }}>{part}</MarkdownWithVocab>
                        {index < parts.length - 1 && (
                            <input
                                type="text"
                                value={clozeInputs[index] || ''}
                                onChange={(e) => setClozeInputs(prev => ({ ...prev, [index]: e.target.value }))}
                                className="cloze-input border-b-2 border-gray-400 dark:border-gray-500 focus:border-indigo-600 dark:focus:border-indigo-400 bg-indigo-50/50 dark:bg-indigo-900/20 px-2 py-0.5 mx-1 min-w-[120px] text-center font-semibold text-indigo-900 dark:text-indigo-200 rounded-t-sm outline-none"
                                placeholder="Type Answer"
                            />
                        )}
                    </span>
                ))}
            </div>
        );
    };

    return (
        <div className="h-full flex flex-col gap-6">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Assessment Center</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.values(AssessmentType).map((type) => (
                    <button
                        key={type}
                        onClick={() => { setActiveType(type); setGeneratedContent(''); setFeedback(''); setClozeInputs({}); }}
                        className={`p-4 rounded-xl text-left transition-all border ${activeType === type
                            ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-indigo-500 shadow-xl ring-1 ring-indigo-500'
                            : 'bg-white/40 dark:bg-gray-900/40 backdrop-blur-md border-gray-200/50 dark:border-white/10 hover:bg-white/60 dark:hover:bg-gray-900/60 hover:shadow-lg'
                            }`}
                    >
                        <div className="mb-3">{getIcon(type)}</div>
                        <div className="font-semibold text-gray-900 dark:text-gray-200 capitalize">{type}</div>
                    </button>
                ))}
            </div>

            <div className="flex-1 flex gap-6 overflow-hidden">
                {/* Question/Prompt Area */}
                <div className="flex-1 glass-panel rounded-2xl p-8 overflow-y-auto flex flex-col bg-white/80 dark:bg-gray-900/60 backdrop-blur-md border border-gray-200/50 dark:border-white/10">
                    <div className="flex justify-between items-center mb-6 border-b border-gray-200 dark:border-gray-700 pb-4">
                        <h3 className="font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                            {generatedContent ? 'Current Task' : 'Select a Module'}
                        </h3>
                        <button
                            onClick={handleGenerate}
                            disabled={loading}
                            className="text-xs font-bold bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-3 py-1.5 rounded-full hover:bg-indigo-200 dark:hover:bg-indigo-900/50 transition-colors"
                        >
                            {loading ? 'Generating...' : 'New Question'}
                        </button>
                    </div>

                    {generatedContent ? (
                        <div className={`prose prose-slate dark:prose-invert prose-lg max-w-none mb-6 text-gray-900 dark:text-gray-100 prose-headings:text-gray-900 dark:prose-headings:text-white prose-p:text-gray-900 dark:prose-p:text-gray-200 prose-li:text-gray-900 dark:prose-li:text-gray-200 prose-strong:text-gray-900 dark:prose-strong:text-white`}>
                            {renderContentWithInputs(generatedContent)}
                        </div>
                    ) : (
                        <div className="flex-1 flex items-center justify-center text-gray-500 dark:text-gray-500 italic font-medium">
                            Select a type and click "New Question" to start practicing.
                        </div>
                    )}

                    {generatedContent && (
                        <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
                            {activeType !== AssessmentType.LANGUAGE && (
                                <textarea
                                    value={studentInput}
                                    onChange={(e) => setStudentInput(e.target.value)}
                                    placeholder="Type your answer here..."
                                    className="w-full h-40 bg-white/50 dark:bg-gray-900/40 backdrop-blur-sm border border-gray-200/50 dark:border-white/10 rounded-xl p-4 resize-none outline-none focus:border-indigo-500 mb-4 font-sans text-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                                ></textarea>
                            )}
                            <button
                                onClick={handleSubmit}
                                disabled={loading || (activeType !== AssessmentType.LANGUAGE && !studentInput) || (activeType === AssessmentType.LANGUAGE && Object.keys(clozeInputs).length === 0)}
                                className="w-full bg-indigo-600 dark:bg-indigo-700 hover:bg-indigo-700 dark:hover:bg-indigo-800 text-white font-bold py-3 rounded-xl transition-colors shadow-lg"
                            >
                                {loading ? 'Grading...' : 'Submit for Grading'}
                            </button>
                        </div>
                    )}
                </div>

                {/* Feedback Area */}
                {feedback && (
                    <div className="w-1/3 glass-panel rounded-2xl p-6 overflow-y-auto border-l-4 border-green-500 bg-white/80 dark:bg-gray-900/60 backdrop-blur-md border border-gray-200/50 dark:border-white/10">
                        <h3 className="font-bold text-gray-900 dark:text-white uppercase tracking-wide mb-4">Professor's Feedback</h3>
                        <div className="prose prose-sm prose-slate dark:prose-invert text-gray-800 dark:text-gray-200 prose-headings:text-gray-900 dark:prose-headings:text-white prose-p:text-gray-800 dark:prose-p:text-gray-200 prose-strong:text-gray-900 dark:prose-strong:text-white">
                            <MarkdownWithVocab>{feedback}</MarkdownWithVocab>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AssessmentCenter;