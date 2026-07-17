import { useState } from 'react';
import { Volume2, Play, RotateCcw, AlertCircle } from 'lucide-react';
import type { VocabularyItem } from '../../data/jlptData';
import { speak } from '../../utils/speech';

interface ListeningPracticeProps {
  vocabularyList: VocabularyItem[];
}

type ModeState = 'setup' | 'practice' | 'score';

interface ListeningQuestion {
  correctItem: VocabularyItem;
  options: string[];
}

export default function ListeningPractice({ vocabularyList }: ListeningPracticeProps) {
  const [questionCount, setQuestionCount] = useState(10);
  const [mode, setMode] = useState<ModeState>('setup');

  const [questions, setQuestions] = useState<ListeningQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  // Helper to shuffle list
  const shuffle = <T,>(arr: T[]): T[] => [...arr].sort(() => 0.5 - Math.random());

  const startDrill = () => {
    if (vocabularyList.length < 5) return;
    
    // Pick unique vocab items
    const selectedSource = shuffle(vocabularyList).slice(0, Math.min(questionCount, vocabularyList.length));
    const allMeanings = vocabularyList.map(item => item.english);

    const generated: ListeningQuestion[] = selectedSource.map(correctItem => {
      const correctVal = correctItem.english;
      const filteredPool = Array.from(new Set(allMeanings.filter(m => m !== correctVal)));
      const distractors = shuffle(filteredPool).slice(0, 3);
      const options = shuffle([correctVal, ...distractors]);

      return {
        correctItem,
        options
      };
    });

    setQuestions(generated);
    setCurrentIdx(0);
    setScore(0);
    setSelectedIdx(null);
    setIsAnswered(false);
    setMode('practice');
    
    // Auto play the first audio after state updates
    setTimeout(() => {
      playAudio(generated[0].correctItem.japanese);
    }, 400);
  };

  const playAudio = (text: string) => {
    setIsAudioPlaying(true);
    speak(
      text,
      () => setIsAudioPlaying(true),
      () => setIsAudioPlaying(false)
    );
  };

  const handleOptionClick = (idx: number) => {
    if (isAnswered) return;
    setSelectedIdx(idx);
    setIsAnswered(true);

    const currentQuestion = questions[currentIdx];
    if (currentQuestion.options[idx] === currentQuestion.correctItem.english) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedIdx(null);
      setIsAnswered(false);
      
      // Auto play next audio
      setTimeout(() => {
        playAudio(questions[currentIdx + 1].correctItem.japanese);
      }, 400);
    } else {
      setMode('score');
    }
  };

  if (mode === 'setup') {
    return (
      <div className="quiz-box">
        <div className="page-header" style={{ textAlign: 'center' }}>
          <h1>Listening Audio Practice 聴解</h1>
          <p>Sharpen your listening comprehension. Listen to spoken Japanese vocabulary and choose the matching English translation.</p>
        </div>

        <div className="glass-card setup-panel">
          <div className="setup-form-group">
            <label>Drill Size</label>
            <select 
              className="setup-select" 
              value={questionCount} 
              onChange={(e) => setQuestionCount(Number(e.target.value))}
            >
              <option value={10}>10 Audio Phrases</option>
              <option value={20}>20 Audio Phrases</option>
            </select>
          </div>

          <button 
            className="btn btn-primary" 
            onClick={startDrill}
            style={{ width: '100%', padding: '14px', marginTop: '10px' }}
          >
            <Play size={18} />
            <span>Start Listening Session</span>
          </button>
        </div>
      </div>
    );
  }

  if (mode === 'practice' && questions.length > 0) {
    const question = questions[currentIdx];
    return (
      <div className="quiz-box">
        <div className="flashcard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <button className="btn btn-outline" onClick={() => setMode('setup')} style={{ padding: '8px 14px' }}>
            Exit Session
          </button>
          <span className="study-info-text">
            Phrase {currentIdx + 1} of {questions.length} | Score: {score}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="study-progress-bar-wrapper" style={{ marginBottom: '35px' }}>
          <div 
            className="study-progress-bar-fill" 
            style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
          />
        </div>

        <div className="listening-section">
          <div className="glass-card listening-card">
            <button 
              className={`audio-pulse-button ${isAudioPlaying ? 'playing' : ''}`}
              onClick={() => playAudio(question.correctItem.japanese)}
              title="Repeat Audio"
            >
              <Volume2 size={42} />
            </button>
            <p style={{ fontSize: '15px', color: 'var(--text-muted)', fontWeight: '600' }}>
              {isAudioPlaying ? 'Speaking phrase...' : 'Click the button above to repeat the audio'}
            </p>
          </div>
        </div>

        <div className="quiz-question" style={{ marginTop: '25px' }}>
          What is the English meaning of the spoken phrase?
        </div>

        {/* Options */}
        <div className="quiz-options">
          {question.options.map((opt, idx) => {
            const isSelected = selectedIdx === idx;
            const isCorrect = opt === question.correctItem.english;
            
            let btnClass = '';
            if (isAnswered) {
              if (isCorrect) {
                btnClass = 'correct';
              } else if (isSelected) {
                btnClass = 'incorrect';
              }
            }

            return (
              <button
                key={`${opt}-${idx}`}
                onClick={() => handleOptionClick(idx)}
                className={`quiz-option-btn ${btnClass}`}
                disabled={isAnswered}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {/* Reveal details and next button */}
        {isAnswered && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            <div className="glass-card wotd-example-box" style={{ width: '100%', maxWidth: '500px', display: 'flex', gap: '16px', alignItems: 'center', background: 'var(--color-primary-glow)', border: '1px solid var(--color-primary)' }}>
              <AlertCircle size={20} style={{ color: 'var(--color-primary)' }} />
              <div style={{ textAlign: 'left' }}>
                <span style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                  {question.correctItem.japanese}
                </span>
                <span style={{ fontSize: '14px', color: 'var(--text-muted)', marginLeft: '8px' }}>
                  【{question.correctItem.hiragana}】
                </span>
                <div style={{ fontSize: '13px', color: 'var(--text-light)', marginTop: '2px' }}>
                  {question.correctItem.english}
                </div>
              </div>
            </div>
            
            <button 
              className="btn btn-primary"
              onClick={handleNext}
              style={{ minWidth: '180px', padding: '12px 30px' }}
            >
              <span>{currentIdx < questions.length - 1 ? 'Next Phrase' : 'View Results'}</span>
            </button>
          </div>
        )}
      </div>
    );
  }

  if (mode === 'score') {
    const accuracy = Math.round((score / questions.length) * 100);
    return (
      <div className="quiz-box">
        <div className="glass-card score-card">
          <h2>Listening Session Completed!</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '-12px' }}>Great listening skills! Here is your result:</p>

          <div className="score-badge-circle" style={{ borderColor: 'var(--color-teal)', boxShadow: '0 8px 24px var(--color-teal-glow)' }}>
            <span className="score-value">{score}</span>
            <span className="score-total">out of {questions.length}</span>
          </div>

          <div className="score-stats-grid">
            <div className="score-stat-box" style={{ flexGrow: 1 }}>
              <div className="score-stat-val green">{accuracy}%</div>
              <div className="score-stat-lbl">Accuracy Rate</div>
            </div>
            <div className="score-stat-box" style={{ flexGrow: 1 }}>
              <div className="score-stat-val red">{questions.length - score}</div>
              <div className="score-stat-lbl">Missed Phrases</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', width: '100%', marginTop: '10px' }}>
            <button 
              className="btn btn-outline" 
              onClick={() => setMode('setup')}
              style={{ flexGrow: 1 }}
            >
              <span>Drill Settings</span>
            </button>
            <button 
              className="btn btn-primary" 
              onClick={startDrill}
              style={{ flexGrow: 1, backgroundColor: 'var(--color-teal)', boxShadow: '0 4px 14px var(--color-teal-glow)' }}
            >
              <RotateCcw size={16} />
              <span>Listen Again</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
