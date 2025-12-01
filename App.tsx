import React, { useState, useEffect } from 'react';
import LoginPage from './components/LoginPage';
import SmartNotebook from './components/SmartNotebook';
import Curriculum from './components/Curriculum';
import YoutubeStudy from './components/YoutubeStudy';
import AssessmentCenter from './components/AssessmentCenter';
import AITutor from './components/AITutor';
import Dashboard from './components/Dashboard';
import { Section, Note } from './types';
import { translations, Language } from './translations';
import ErrorBoundary from './components/ErrorBoundary';
import { useAuth } from './src/hooks/useAuth';
import MainLayout from './src/components/MainLayout';
import ParticleBackground from './components/ParticleBackground';
import DashboardHome from './components/DashboardHome';

const App: React.FC = () => {
  const { user, login, logout, loading } = useAuth();

  const [activeSection, setActiveSection] = useState<Section>(() => {
    const saved = localStorage.getItem('eduio_current_view');
    return (saved as Section) || Section.DASHBOARD;
  });

  // Persist navigation state
  useEffect(() => {
    localStorage.setItem('eduio_current_view', activeSection);
  }, [activeSection]);

  // Clear navigation state on logout
  useEffect(() => {
    if (!user && !loading) {
      localStorage.removeItem('eduio_current_view');
      setActiveSection(Section.DASHBOARD);
    }
  }, [user, loading]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState<Language>('en');

  // Load notes from local storage
  useEffect(() => {
    const saved = localStorage.getItem('span2_notes');
    if (saved) setNotes(JSON.parse(saved));
  }, []);

  // Dark Mode Logic
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Language Logic
  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang) setLanguage(savedLang);
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    }
  };

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'tr' : 'en';
    setLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  const t = translations[language];

  const saveNote = (title: string, content: string, tags: string[], id?: string) => {
    if (id) {
      // Update existing note
      const updatedNotes = notes.map(note =>
        note.id === id
          ? { ...note, title, content, tags, date: new Date().toISOString() }
          : note
      );
      setNotes(updatedNotes);
      localStorage.setItem('span2_notes', JSON.stringify(updatedNotes));
    } else {
      // Create new note
      const newNote: Note = {
        id: Date.now().toString(),
        title,
        content,
        date: new Date().toISOString(),
        tags: tags
      };
      const updatedNotes = [newNote, ...notes];
      setNotes(updatedNotes);
      localStorage.setItem('span2_notes', JSON.stringify(updatedNotes));
    }
  };

  const deleteNote = (id: string) => {
    const updatedNotes = notes.filter(n => n.id !== id);
    setNotes(updatedNotes);
    localStorage.setItem('span2_notes', JSON.stringify(updatedNotes));
  };

  const NavButton = ({ section, icon, label }: { section: Section, icon: any, label: string }) => (
    <button
      onClick={() => {
        setActiveSection(section);
        setIsMobileMenuOpen(false);
      }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${activeSection === section
        ? 'bg-black text-white shadow-lg dark:bg-indigo-600'
        : 'text-gray-600 hover:bg-white hover:text-black hover:shadow-sm dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white'
        }`}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </button>
  );

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-gray-50 dark:bg-black text-gray-900 dark:text-white">
      <ParticleBackground className={`transition-opacity duration-1000 ${user ? 'opacity-20' : 'opacity-100'}`} />

      <div className="relative z-10 h-full w-full">
        {!user ? (
          <LoginPage onLogin={login} />
        ) : (
          <MainLayout
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            isDarkMode={isDarkMode}
            toggleTheme={toggleTheme}
          >
            <ErrorBoundary>
              {activeSection === Section.DASHBOARD && <DashboardHome onNavigate={setActiveSection} />}
              {activeSection === Section.CURRICULUM && <Curriculum />}
              {activeSection === Section.NOTEBOOK && <SmartNotebook onSave={saveNote} onDelete={deleteNote} savedNotes={notes} />}
              {activeSection === Section.YOUTUBE && <YoutubeStudy />}
              {activeSection === Section.ASSESSMENT && <AssessmentCenter />}
              {activeSection === Section.AI_TUTOR && <AITutor />}
            </ErrorBoundary>
          </MainLayout>
        )}
      </div>
    </div>
  );
};

export default App;
