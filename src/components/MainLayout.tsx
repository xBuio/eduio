import React from 'react';
import {
    LayoutDashboard,
    BookOpen,
    Bot,
    Mic,
    Youtube,
    LogOut,
    Menu,
    Settings,
    Sun,
    Moon,
    ClipboardCheck,
    Home
} from 'lucide-react';
import { Section } from '../../types';
import { useAuth } from '../hooks/useAuth';

interface MainLayoutProps {
    children: React.ReactNode;
    activeSection: Section;
    setActiveSection: (section: Section) => void;
    isDarkMode: boolean;
    toggleTheme: () => void;
}

const MainLayout: React.FC<MainLayoutProps> = ({
    children,
    activeSection,
    setActiveSection,
    isDarkMode,
    toggleTheme
}) => {
    const { user, logout } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

    const menuItems = [
        { id: Section.DASHBOARD, label: 'Home', icon: Home },
        { id: Section.CURRICULUM, label: 'Curriculum', icon: LayoutDashboard },
        { id: Section.NOTEBOOK, label: 'Smart Notebook', icon: BookOpen },
        { id: Section.AI_TUTOR, label: 'AI Tutor', icon: Bot },
        { id: Section.ASSESSMENT, label: 'Practice', icon: ClipboardCheck },
        { id: Section.YOUTUBE, label: 'Video Study', icon: Youtube },
    ];

    const getPageTitle = () => {
        const item = menuItems.find(i => i.id === activeSection);
        return item ? item.label : 'Dashboard';
    };

    return (
        <div className="flex h-screen w-full bg-transparent text-white overflow-hidden font-sans">
            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
        fixed md:relative z-50 h-full w-72 flex-shrink-0 
        flex flex-col
        bg-white/80 dark:bg-black/30 backdrop-blur-md border-r border-gray-200/50 dark:border-white/5
        transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
                {/* Logo Section */}
                <div className="p-6 flex items-center gap-3 border-b border-gray-200/50 dark:border-white/5">
                    <div className="relative w-10 h-10 flex items-center justify-center bg-transparent rounded-xl">
                        <img src="/logo.png" alt="Eduio" className="w-10 h-10 object-contain" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">Eduio</h1>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">AI Study Companion</p>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeSection === item.id;
                        return (
                            <button
                                key={item.id}
                                onClick={() => {
                                    setActiveSection(item.id);
                                    setIsMobileMenuOpen(false);
                                }}
                                className={`
                  w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 group
                  ${isActive
                                        ? 'bg-indigo-50 dark:bg-indigo-600/20 text-indigo-600 dark:text-indigo-400 shadow-sm border border-indigo-200 dark:border-indigo-500/10 shadow-indigo-500/20'
                                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-gray-200'
                                    }
                `}
                            >
                                <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-300'}`} />
                                {item.label}
                                {isActive && (
                                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400 shadow-[0_0_8px_rgba(79,70,229,0.5)]" />
                                )}
                            </button>
                        );
                    })}
                </nav>

                {/* User Profile Section */}
                <div className="p-4 border-t border-gray-200/50 dark:border-white/5 bg-gray-50/50 dark:bg-black/20">
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-white/5 border border-gray-200/50 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/10 transition-colors">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-inner">
                            {user?.name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{user?.name || 'User'}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user?.email}</p>
                        </div>
                        <button
                            onClick={logout}
                            className="p-2 text-gray-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
                            title="Log Out"
                        >
                            <LogOut className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content Wrapper */}
            <div className="flex-1 flex flex-col h-full min-w-0 bg-transparent">
                {/* Header */}
                <header className="h-16 px-6 flex items-center justify-between border-b border-gray-200/50 dark:border-white/5 bg-white/80 dark:bg-black/10 backdrop-blur-md sticky top-0 z-30">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="md:hidden p-2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5 rounded-lg"
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white tracking-tight">{getPageTitle()}</h2>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={toggleTheme}
                            className="p-2 text-gray-400 hover:text-yellow-400 hover:bg-yellow-400/10 rounded-lg transition-colors"
                        >
                            {isDarkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                        </button>
                        <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                            <Settings className="w-5 h-5" />
                        </button>
                    </div>
                </header>

                {/* Scrollable Content Area */}
                <main className="flex-1 overflow-y-auto p-6 md:p-8 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-800 scrollbar-track-transparent">
                    <div className="max-w-7xl mx-auto h-full">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
