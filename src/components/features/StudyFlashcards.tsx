import { useState } from 'react';
import { 
  HelpCircle, 
  CheckCircle, 
  XCircle, 
  Volume2, 
  Play,
  RotateCcw
} from 'lucide-react';
import type { VocabularyItem, KanjiItem } from '../../data/jlptData';
import { speak } from '../../utils/speech';

interface StudyFlashcardsProps {
  vocabularyList: VocabularyItem[];
  kanjiList: KanjiItem[];
}

type StudyMode = 'setup' | 'session' | 'score';
type CardType = 'vocab' | 'kanji';

export default function StudyFlashcards({
  vocabularyList,
  kanjiList,
}: StudyFlashcardsProps) {
  // Session Configuration States
  const [cardType, setCardType] = useState<CardType>('vocab');
  const [deckSize, setDeckSize] = useState<number>(10);
  const [studyMode, setStudyMode] = useState<StudyMode>('setup');

  // Active Session States
  const [sessionCards, setSessionCards] = useState<(VocabularyItem | KanjiItem)[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [stats, setStats] = useState({ easy: 0, hard: 0 });
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  // Initialize Session
  const startSession = () => {
    const rawList = cardType === 'vocab' ? [...vocabularyList] : [...kanjiList];
    
    // Shuffle list
    const shuffled = rawList.sort(() => 0.5 - Math.random());
    
    // Slice to deck size
    const selected = shuffled.slice(0, deckSize);
    
    setSessionCards(selected);
    setCurrentIndex(0);
    setIsFlipped(false);
    setStats({ easy: 0, hard: 0 });
    setStudyMode('session');
  };

  const currentCard = sessionCards[currentIndex];

  const handleSpeech = (e: React.MouseEvent) => {
    e.stopPropagation(); // Stop card from flipping when clicking audio
    if (!currentCard) return;

    const textToSpeak = 'japanese' in currentCard ? currentCard.japanese : currentCard.example;
    speak(
      textToSpeak,
      () => setIsAudioPlaying(true),
      () => setIsAudioPlaying(false)
    );
  };

  const handleEvaluation = (difficulty: 'easy' | 'hard') => {
    // Record statistics
    setStats(prev => ({
      ...prev,
      [difficulty]: prev[difficulty] + 1
    }));

    // Move to next card or finish session
    if (currentIndex < sessionCards.length - 1) {
      setIsFlipped(false);
      // Wait for card flip animation to finish before changing content
      setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
      }, 200);
    } else {
      setStudyMode('score');
    }
  };

  const restartSession = () => {
    startSession();
  };

  const exitSession = () => {
    setStudyMode('setup');
  };


  // Render Setup Mode
  if (studyMode === 'setup') {
    return (
      <div className="study-container">
        <div className="page-header" style={{ textAlign: 'center' }}>
          <h1>Flashcard Drill 集中学習</h1>
          <p>Sharpen your Japanese memory. Configure a quick quiz deck, flip cards to test yourself, and mark cards to track your score.</p>
        </div>

        <div className="glass-card setup-panel">
          <div className="setup-form-group">
            <label>Material Type</label>
            <select 
              className="setup-select" 
              value={cardType} 
              onChange={(e) => setCardType(e.target.value as CardType)}
            >
              <option value="vocab">Vocabulary Words (語彙)</option>
              <option value="kanji">Kanji Characters (漢字)</option>
            </select>
          </div>

          <div className="setup-form-group">
            <label>Deck Size</label>
            <select 
              className="setup-select" 
              value={deckSize} 
              onChange={(e) => setDeckSize(Number(e.target.value))}
            >
              <option value={10}>10 Cards</option>
              <option value={20}>20 Cards</option>
              <option value={50}>50 Cards</option>
              <option value={100}>100 Cards</option>
            </select>
          </div>

          <button 
            className="btn btn-primary" 
            onClick={startSession}
            style={{ width: '100%', padding: '14px', marginTop: '10px' }}
          >
            <Play size={18} />
            <span>Start Session</span>
          </button>
        </div>
      </div>
    );
  }

  // Render Session Mode
  if (studyMode === 'session' && currentCard) {
    const isVocab = 'japanese' in currentCard;
    const vocabCard = currentCard as VocabularyItem;
    const kanjiCard = currentCard as KanjiItem;

    return (
      <div className="study-container">
        <div className="flashcard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <button className="btn btn-outline" onClick={exitSession} style={{ padding: '8px 14px' }}>
            Quit
          </button>
          <span className="study-info-text">
            Card {currentIndex + 1} of {sessionCards.length}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="study-progress-bar-wrapper" style={{ marginBottom: '40px' }}>
          <div 
            className="study-progress-bar-fill" 
            style={{ width: `${((currentIndex + 1) / sessionCards.length) * 100}%` }}
          />
        </div>

        <div className="flashcard-section">
          {/* 3D Flippable Card */}
          <div 
            className={`flashcard-3d-perspective ${isFlipped ? 'flipped' : ''}`}
            onClick={() => setIsFlipped(!isFlipped)}
          >
            <div className="flashcard-inner">
              {/* Front Face */}
              <div className="flashcard-face flashcard-front">
                <span className="badge badge-purple" style={{ position: 'absolute', top: '24px' }}>
                  {cardType === 'vocab' ? 'Vocab' : 'Kanji'}
                </span>
                
                <div className="flashcard-character">
                  {isVocab ? vocabCard.japanese : kanjiCard.kanji}
                </div>

                <div className="flashcard-hint">
                  <HelpCircle size={14} />
                  <span>Click card to reveal answer</span>
                </div>
              </div>

              {/* Back Face */}
              <div className="flashcard-face flashcard-back">
                {isVocab ? (
                  <>
                    <div className="flashcard-reading-row">
                      <span className="flashcard-reading">{vocabCard.hiragana}</span>
                      <span className="flashcard-romaji">{vocabCard.romaji}</span>
                    </div>
                    <div className="flashcard-meaning">{vocabCard.english}</div>
                    
                    <div className="flashcard-back-details">
                      <div className="flashcard-back-ex-box">
                        <p className="flashcard-ex-jp">{vocabCard.example}</p>
                        <p className="flashcard-ex-en">{vocabCard.translation}</p>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flashcard-reading-row">
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <span style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--text-light)' }}>ONYOMI</span>
                        <span className="flashcard-reading" style={{ fontSize: '18px' }}>{kanjiCard.onyomi || '-'}</span>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '6px' }}>
                        <span style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--text-light)' }}>KUNYOMI</span>
                        <span className="flashcard-reading" style={{ fontSize: '18px', color: 'var(--color-teal)' }}>{kanjiCard.kunyomi || '-'}</span>
                      </div>
                    </div>
                    <div className="flashcard-meaning">{kanjiCard.meaning}</div>

                    <div className="flashcard-back-details">
                      <div className="flashcard-back-ex-box">
                        <p className="flashcard-ex-jp">Compound: {kanjiCard.example} ({kanjiCard.romaji})</p>
                      </div>
                    </div>
                  </>
                )}

                <button 
                  className={`speech-btn ${isAudioPlaying ? 'playing' : ''}`}
                  onClick={handleSpeech}
                  style={{ position: 'absolute', bottom: '24px', width: '38px', height: '38px' }}
                >
                  <Volume2 size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Action Row Controls */}
          <div className="study-controls-row">
            {!isFlipped ? (
              <button 
                className="btn btn-primary" 
                onClick={() => setIsFlipped(true)}
                style={{ padding: '14px' }}
              >
                Reveal Answer
              </button>
            ) : (
              <>
                <button 
                  className="btn btn-secondary" 
                  onClick={() => handleEvaluation('hard')}
                  style={{ color: 'var(--color-rose)', border: '1px solid var(--color-rose-glow)', backgroundColor: 'var(--color-rose-glow)' }}
                >
                  <XCircle size={18} />
                  <span>Hard (Review)</span>
                </button>
                <button 
                  className="btn btn-primary" 
                  onClick={() => handleEvaluation('easy')}
                  style={{ backgroundColor: 'var(--color-teal)', boxShadow: '0 4px 14px var(--color-teal-glow)' }}
                >
                  <CheckCircle size={18} />
                  <span>Easy (Got it)</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Render Score/Recap Mode
  if (studyMode === 'score') {
    const accuracy = Math.round((stats.easy / sessionCards.length) * 100);
    return (
      <div className="study-container">
        <div className="glass-card score-card">
          <h2>Session Completed!</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '-12px' }}>Great effort! Here is your performance overview:</p>

          <div className="score-badge-circle">
            <span className="score-value">{stats.easy}</span>
            <span className="score-total">out of {sessionCards.length}</span>
          </div>

          <div className="score-stats-grid">
            <div className="score-stat-box">
              <div className="score-stat-val green">{accuracy}%</div>
              <div className="score-stat-lbl">Accuracy Rate</div>
            </div>
            <div className="score-stat-box">
              <div className="score-stat-val" style={{ color: 'var(--color-purple)' }}>{stats.hard}</div>
              <div className="score-stat-lbl">Flagged for Review</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', width: '100%', marginTop: '10px' }}>
            <button 
              className="btn btn-outline" 
              onClick={exitSession}
              style={{ flexGrow: 1 }}
            >
              <span>Back to Setup</span>
            </button>
            <button 
              className="btn btn-primary" 
              onClick={restartSession}
              style={{ flexGrow: 1 }}
            >
              <RotateCcw size={16} />
              <span>Retry Deck</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
