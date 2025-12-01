import React, { useEffect, useState } from 'react';
import { Note } from '../types';

const Dashboard: React.FC = () => {
    const [stats, setStats] = useState({
        totalNotes: 0,
        vocabMastered: 0,
        vocabLearning: 0,
        streak: 3 // Mock streak
    });

    useEffect(() => {
        // Load Notes Count
        const notesStr = localStorage.getItem('span2_notes');
        const notes: Note[] = notesStr ? JSON.parse(notesStr) : [];

        // Load SRS Stats
        const srsStr = localStorage.getItem('vocab_srs');
        const srsData = srsStr ? JSON.parse(srsStr) : {};

        let mastered = 0;
        let learning = 0;

        Object.values(srsData).forEach((item: any) => {
            if (item.box >= 4) mastered++;
            else learning++;
        });

        setStats({
            totalNotes: notes.length,
            vocabMastered: mastered,
            vocabLearning: learning,
            streak: 3
        });
    }, []);

    return (
        <div className="h-full overflow-y-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 tracking-tight">Dashboard</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Stat Cards */}
                <div className="bg-white/80 dark:bg-gray-900/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-gray-200/50 dark:border-white/10 transition-colors">
                    <div className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">Study Streak</div>
                    <div className="text-3xl font-bold text-orange-500">{stats.streak} Days 🔥</div>
                </div>
                <div className="bg-white/80 dark:bg-gray-900/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-gray-200/50 dark:border-white/10 transition-colors">
                    <div className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">Total Notes</div>
                    <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">{stats.totalNotes}</div>
                </div>
                <div className="bg-white/80 dark:bg-gray-900/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-gray-200/50 dark:border-white/10 transition-colors">
                    <div className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">Vocab Mastered</div>
                    <div className="text-3xl font-bold text-green-500 dark:text-green-400">{stats.vocabMastered}</div>
                </div>
                <div className="bg-white/80 dark:bg-gray-900/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-gray-200/50 dark:border-white/10 transition-colors">
                    <div className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">Learning</div>
                    <div className="text-3xl font-bold text-blue-500 dark:text-blue-400">{stats.vocabLearning}</div>
                </div>
            </div>

            {/* Recent Activity / Charts Placeholder */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white/80 dark:bg-gray-900/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-gray-200/50 dark:border-white/10 h-64 flex flex-col justify-center items-center text-gray-400 dark:text-gray-500 transition-colors">
                    <p>Weekly Progress Chart (Coming Soon)</p>
                </div>
                <div className="bg-white/80 dark:bg-gray-900/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-gray-200/50 dark:border-white/10 h-64 flex flex-col justify-center items-center text-gray-400 dark:text-gray-500 transition-colors">
                    <p>Topic Mastery (Coming Soon)</p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
