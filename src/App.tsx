import { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './components/features/Dashboard';
import VocabularyList from './components/features/VocabularyList';
import KanjiList from './components/features/KanjiList';
import StudyFlashcards from './components/features/StudyFlashcards';
import FavoritesList from './components/features/FavoritesList';

// New tab features
import KanaLearn from './components/features/KanaLearn';
import GrammarList from './components/features/GrammarList';
import QuizMode from './components/features/QuizMode';
import ListeningPractice from './components/features/ListeningPractice';
import Progress from './components/features/Progress';

// Datasets
import { vocabulary as vocabularyN4, kanji as kanjiN4 } from './data/jlptData';
import { vocabularyN5 as fetchedVocabN5, kanjiN5 } from './data/n5Data';
import { parsedN5Nouns } from './data/parsedN5Nouns';
import { grammarData } from './data/grammarData';

// Deduplicate and merge N5 vocabulary
const mergedVocabN5 = (() => {
  const seen = new Set<string>();
  const merged: typeof fetchedVocabN5 = [];
  [...fetchedVocabN5, ...parsedN5Nouns].forEach(item => {
    const key = item.japanese.trim();
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(item);
    }
  });
  return merged;
})();

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);
  const [jlptLevel, setJlptLevel] = useState<'N4' | 'N5' | 'All'>('N4');
  
  // Theme state: defaults to dark for premium aesthetic
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'false' ? 'light' : 'dark';
  });

  // Favorites state: loaded from localStorage 'favorites'
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Apply theme class to body element
  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
    localStorage.setItem('theme', theme === 'dark' ? 'true' : 'false');
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const toggleFavorite = (word: string) => {
    setFavorites(prev => {
      let updated;
      if (prev.includes(word)) {
        updated = prev.filter(w => w !== word);
      } else {
        updated = [...prev, word];
      }
      localStorage.setItem('favorites', JSON.stringify(updated));
      return updated;
    });
  };

  // Derive active lists based on level
  const activeVocab = jlptLevel === 'N4' 
    ? vocabularyN4 
    : jlptLevel === 'N5' 
    ? mergedVocabN5 
    : [...vocabularyN4, ...mergedVocabN5];

  const activeKanji = jlptLevel === 'N4' 
    ? kanjiN4 
    : jlptLevel === 'N5' 
    ? kanjiN5 
    : [...kanjiN4, ...kanjiN5];



  const renderTabContent = () => {
    switch (currentTab) {
      case 'dashboard':
        return (
          <Dashboard 
            n4VocabCount={vocabularyN4.length}
            n5VocabCount={mergedVocabN5.length}
            kanjiCount={activeKanji.length}
            grammarCount={grammarData.length}
            onNavigate={setCurrentTab}
            setJlptLevel={setJlptLevel}
            vocabularyList={activeVocab}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        );
      case 'hiragana':
        return <KanaLearn type="hiragana" />;
      case 'katakana':
        return <KanaLearn type="katakana" />;
      case 'vocabulary':
        return (
          <VocabularyList 
            vocabularyList={activeVocab}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        );
      case 'kanji':
        return (
          <KanjiList 
            kanjiList={activeKanji}
          />
        );
      case 'grammar':
        return <GrammarList />;
      case 'study':
        return (
          <StudyFlashcards 
            vocabularyList={activeVocab}
            kanjiList={activeKanji}
          />
        );
      case 'favorites':
        return (
          <FavoritesList 
            vocabularyList={activeVocab}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        );
      case 'quiz':
        return (
          <QuizMode 
            vocabularyList={activeVocab}
            kanjiList={activeKanji}
          />
        );
      case 'listening':
        return (
          <ListeningPractice 
            vocabularyList={activeVocab}
          />
        );
      case 'progress':
        return (
          <Progress 
            n4Count={vocabularyN4.length}
            n5Count={mergedVocabN5.length}
            kanjiCount={kanjiN4.length + kanjiN5.length}
            grammarCount={grammarData.length}
            favCount={favorites.length}
          />
        );
      default:
        return (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <h2>Page not found</h2>
          </div>
        );
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <Sidebar 
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
        theme={theme}
        toggleTheme={toggleTheme}
        jlptLevel={jlptLevel}
        setJlptLevel={setJlptLevel}
      />

      {/* Sidebar Backdrop Overlay */}
      {isMobileOpen && (
        <div 
          className="sidebar-overlay" 
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Mobile Top Bar */}
      <div className="mobile-header">
        <button 
          className="menu-toggle" 
          onClick={() => setIsMobileOpen(true)}
          aria-label="Open Menu"
        >
          <Menu size={24} />
        </button>
        <span className="mobile-title">JLPT {jlptLevel === 'All' ? 'N4/N5' : jlptLevel} Master</span>
        <div style={{ width: '24px' }}></div>
      </div>

      {/* Main Tab Panels */}
      <main className="main-content">
        {renderTabContent()}
      </main>
    </div>
  );
}
