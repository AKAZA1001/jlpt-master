import { useState, useEffect } from 'react';
import { 
  Heart, 
  Volume2, 
  Award,
  Zap
} from 'lucide-react';
import type { VocabularyItem } from '../../data/jlptData';
import { speak } from '../../utils/speech';

interface DashboardProps {
  n4VocabCount: number;
  n5VocabCount: number;
  kanjiCount: number;
  grammarCount: number;
  onNavigate: (tab: string) => void;
  setJlptLevel: (level: 'N4' | 'N5' | 'All') => void;
  vocabularyList: VocabularyItem[];
  favorites: string[];
  toggleFavorite: (japanese: string) => void;
}

export default function Dashboard({
  n4VocabCount,
  n5VocabCount,
  kanjiCount,
  grammarCount,
  onNavigate,
  setJlptLevel,
  vocabularyList,
  favorites,
  toggleFavorite,
}: DashboardProps) {
  const [dailyWord, setDailyWord] = useState<VocabularyItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (vocabularyList.length > 0) {
      const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
      const index = dayOfYear % vocabularyList.length;
      setDailyWord(vocabularyList[index]);
    }
  }, [vocabularyList]);

  const handleSpeakWotd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!dailyWord) return;
    speak(
      dailyWord.japanese,
      () => setIsPlaying(true),
      () => setIsPlaying(false)
    );
  };

  const isWotdFavorite = dailyWord ? favorites.includes(dailyWord.japanese) : false;

  const handleMetricClick = (tab: string, level?: 'N4' | 'N5' | 'All') => {
    if (level) {
      setJlptLevel(level);
    }
    onNavigate(tab);
  };

  return (
    <div className="dashboard-container">
      {/* Top Metrics Row (Matches Screenshot) */}
      <div className="metrics-row">
        <div className="metric-box" onClick={() => handleMetricClick('hiragana')}>
          <span className="metric-symbol">あ</span>
          <span className="metric-number">46</span>
          <span className="metric-label">Hiragana</span>
        </div>

        <div className="metric-box" onClick={() => handleMetricClick('katakana')}>
          <span className="metric-symbol">ア</span>
          <span className="metric-number">46</span>
          <span className="metric-label">Katakana</span>
        </div>

        <div className="metric-box" onClick={() => handleMetricClick('vocabulary', 'N5')}>
          <span className="metric-symbol" style={{ fontSize: '26px', margin: '4px 0 8px' }}>📖</span>
          <span className="metric-number" style={{ color: '#fbbf24' }}>{n5VocabCount}</span>
          <span className="metric-label">N5 Vocab</span>
        </div>

        <div className="metric-box" onClick={() => handleMetricClick('vocabulary', 'N4')}>
          <span className="metric-symbol" style={{ fontSize: '26px', margin: '4px 0 8px' }}>📚</span>
          <span className="metric-number" style={{ color: '#10b981' }}>{n4VocabCount}</span>
          <span className="metric-label">N4 Vocab</span>
        </div>

        <div className="metric-box" onClick={() => handleMetricClick('kanji')}>
          <span className="metric-symbol" style={{ fontFamily: '"Noto Sans JP", sans-serif' }}>漢</span>
          <span className="metric-number" style={{ color: '#a78bfa' }}>{kanjiCount}</span>
          <span className="metric-label">Kanji</span>
        </div>

        <div className="metric-box" onClick={() => handleMetricClick('grammar')}>
          <span className="metric-symbol" style={{ fontSize: '26px', margin: '4px 0 8px' }}>📝</span>
          <span className="metric-number" style={{ color: '#ec4899' }}>{grammarCount}</span>
          <span className="metric-label">Grammar</span>
        </div>
      </div>

      {/* Quick Start Section (Matches Screenshot) */}
      <h2 className="quickstart-header">
        <Zap size={22} style={{ color: 'var(--color-rose)' }} />
        <span>Quick Start</span>
      </h2>

      <div className="quickstart-grid">
        <div className="quickstart-card" onClick={() => handleMetricClick('hiragana')}>
          <span className="quickstart-symbol">あ</span>
          <span className="quickstart-title">Learn Hiragana</span>
          <span className="quickstart-subtitle">46 characters</span>
        </div>

        <div className="quickstart-card" onClick={() => handleMetricClick('katakana')}>
          <span className="quickstart-symbol">ア</span>
          <span className="quickstart-title">Learn Katakana</span>
          <span className="quickstart-subtitle">46 characters</span>
        </div>

        <div className="quickstart-card" onClick={() => handleMetricClick('vocabulary')}>
          <span className="quickstart-symbol" style={{ fontSize: '32px' }}>📖</span>
          <span className="quickstart-title">Vocabulary</span>
          <span className="quickstart-subtitle">1500+ words</span>
        </div>

        <div className="quickstart-card" onClick={() => handleMetricClick('kanji')}>
          <span className="quickstart-symbol" style={{ fontFamily: '"Noto Sans JP", sans-serif', fontSize: '36px' }}>漢</span>
          <span className="quickstart-title">Kanji</span>
          <span className="quickstart-subtitle">{kanjiCount} kanji</span>
        </div>

        <div className="quickstart-card" onClick={() => handleMetricClick('grammar')}>
          <span className="quickstart-symbol" style={{ fontSize: '32px' }}>📝</span>
          <span className="quickstart-title">Grammar</span>
          <span className="quickstart-subtitle">{grammarCount} patterns</span>
        </div>

        <div className="quickstart-card" onClick={() => handleMetricClick('study')}>
          <span className="quickstart-symbol" style={{ fontSize: '32px' }}>🃏</span>
          <span className="quickstart-title">Flashcards</span>
          <span className="quickstart-subtitle">SRS practice</span>
        </div>

        <div className="quickstart-card" onClick={() => handleMetricClick('quiz')}>
          <span className="quickstart-symbol" style={{ fontSize: '32px' }}>✏️</span>
          <span className="quickstart-title">Quiz Mode</span>
          <span className="quickstart-subtitle">Test yourself</span>
        </div>

        <div className="quickstart-card" onClick={() => handleMetricClick('listening')}>
          <span className="quickstart-symbol" style={{ fontSize: '32px' }}>🎧</span>
          <span className="quickstart-title">Listening</span>
          <span className="quickstart-subtitle">Audio practice</span>
        </div>
      </div>

      {/* Word of the Day - Cleaned layout below */}
      {dailyWord && (
        <div className="glass-card word-of-the-day-card" style={{ marginTop: '40px' }}>
          <div className="wotd-header">
            <div className="wotd-title-label">
              <Award size={18} />
              <span>Word of the Day 今日の一言</span>
            </div>
            <button 
              className={`fav-btn ${isWotdFavorite ? 'active' : ''}`}
              onClick={() => toggleFavorite(dailyWord.japanese)}
              aria-label="Add to Favorites"
            >
              <Heart size={18} fill={isWotdFavorite ? "currentColor" : "none"} />
            </button>
          </div>

          <div className="wotd-body">
            <div className="wotd-jp-wrapper">
              <span className="wotd-japanese">{dailyWord.japanese}</span>
              <span className="wotd-reading">【{dailyWord.hiragana}】</span>
            </div>
            <p className="wotd-ex-romaji" style={{ marginTop: '-10px', fontSize: '15px' }}>
              Romaji: {dailyWord.romaji}
            </p>
            <div className="wotd-english">{dailyWord.english}</div>

            <div className="wotd-example-box">
              <p className="wotd-ex-jp">{dailyWord.example}</p>
              <p className="wotd-ex-romaji">{dailyWord.exampleRomaji}</p>
              <p className="wotd-ex-en">{dailyWord.translation}</p>
            </div>

            <div className="wotd-actions" style={{ marginTop: '10px' }}>
              <button 
                className={`btn btn-primary ${isPlaying ? 'playing' : ''}`} 
                onClick={handleSpeakWotd}
                style={{ minWidth: '150px' }}
              >
                <Volume2 size={18} />
                <span>{isPlaying ? 'Speaking...' : 'Listen'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
