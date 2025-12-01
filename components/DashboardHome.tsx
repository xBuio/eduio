import React from 'react';
import { Mic, LibraryBig, BookOpen, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { Section } from '../types';

interface DashboardHomeProps {
    onNavigate: (section: Section) => void;
}

const DashboardHome: React.FC<DashboardHomeProps> = ({ onNavigate }) => {
    return (
        <div className="h-full overflow-y-auto pb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[minmax(180px,auto)]">

                {/* 1. Hero Welcome (Large - Col Span 2) */}
                <div className="col-span-1 md:col-span-2 relative overflow-hidden rounded-3xl bg-white/70 dark:bg-gray-900/60 backdrop-blur-md border border-gray-200/50 dark:border-white/10 shadow-sm dark:shadow-xl p-8 flex flex-col justify-center group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -mr-16 -mt-16 transition-all group-hover:bg-indigo-500/20"></div>
                    <div className="relative z-10">
                        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-2">
                            Welcome back, Utku! 👋
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400 font-medium">
                            "Consistency is key. You're on track with Week 1."
                        </p>
                    </div>
                </div>

                {/* 2. Current Focus (Medium) */}
                <div className="col-span-1 md:col-span-1 rounded-3xl bg-white/70 dark:bg-gray-900/60 backdrop-blur-md border border-gray-200/50 dark:border-white/10 shadow-sm dark:shadow-xl p-6 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg text-orange-600 dark:text-orange-400">
                                <BookOpen className="w-5 h-5" />
                            </div>
                            <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Current Focus</h3>
                        </div>
                        <p className="text-xl font-bold text-gray-900 dark:text-white leading-tight">
                            High Note 2<br />Unit 7 & 8
                        </p>
                    </div>
                    <div className="mt-4">
                        <div className="flex justify-between text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
                            <span>Progress</span>
                            <span>45%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                            <div className="bg-orange-500 h-full rounded-full w-[45%] shadow-[0_0_10px_rgba(249,115,22,0.5)]"></div>
                        </div>
                    </div>
                </div>

                {/* 3. Quick Action (Small - Square) */}
                <div
                    onClick={() => onNavigate(Section.AI_TUTOR)}
                    className="col-span-1 md:col-span-1 rounded-3xl bg-indigo-50/50 dark:bg-indigo-900/20 backdrop-blur-md border border-indigo-100 dark:border-indigo-500/20 shadow-sm dark:shadow-xl p-6 flex flex-col justify-between cursor-pointer hover:scale-[1.02] transition-all group"
                >
                    <div className="flex justify-between items-start">
                        <div className="p-3 bg-indigo-100 dark:bg-indigo-600/20 rounded-2xl text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                            <Mic className="w-6 h-6" />
                        </div>
                        <ArrowRight className="w-5 h-5 text-indigo-400 dark:text-indigo-500 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Speaking Practice</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Start Voice Mode</p>
                    </div>
                </div>

                {/* 4. Vocabulary Stats (Small - Square) */}
                <div className="col-span-1 md:col-span-1 rounded-3xl bg-white/70 dark:bg-gray-900/60 backdrop-blur-md border border-gray-200/50 dark:border-white/10 shadow-sm dark:shadow-xl p-6 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-2xl text-green-600 dark:text-green-400">
                            <LibraryBig className="w-6 h-6" />
                        </div>
                    </div>
                    <div>
                        <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-1">12</h3>
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">New Words Learned</p>
                    </div>
                </div>

                {/* 5. Homework Tracker (Wide - Bottom) */}
                <div className="col-span-1 md:col-span-2 lg:col-span-3 rounded-3xl bg-white/70 dark:bg-gray-900/60 backdrop-blur-md border border-gray-200/50 dark:border-white/10 shadow-sm dark:shadow-xl p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg text-red-600 dark:text-red-400">
                            <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Pending Tasks</h3>
                    </div>

                    <div className="space-y-4">
                        {[
                            { title: "HN 2 WB U7", due: "Due Tomorrow", color: "text-red-500" },
                            { title: "Life Skills Presentation", due: "Due Friday", color: "text-orange-500" },
                            { title: "Review Present Perfect", due: "Self Study", color: "text-blue-500" }
                        ].map((task, idx) => (
                            <div key={idx} className="flex items-center justify-between p-4 bg-white/50 dark:bg-black/20 rounded-xl border border-gray-100 dark:border-white/5 hover:bg-white/80 dark:hover:bg-white/5 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className={`w-2 h-2 rounded-full ${idx === 0 ? 'bg-red-500' : idx === 1 ? 'bg-orange-500' : 'bg-blue-500'}`}></div>
                                    <span className="font-semibold text-gray-800 dark:text-gray-200">{task.title}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <Clock className="w-4 h-4 text-gray-400" />
                                    <span className={`font-medium ${task.color}`}>{task.due}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default DashboardHome;
