import { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { hiraganaData, katakanaData } from '../../data/kanaData';
import type { VocabularyItem, KanjiItem } from '../../data/jlptData';
import { grammarData } from '../../data/grammarData';

interface QuizModeProps {
  vocabularyList: VocabularyItem[];
  kanjiList: KanjiItem[];
}

type QuizType = 'hiragana' | 'katakana' | 'vocab' | 'kanji' | 'grammar';
type QuizState = 'setup' | 'quiz' | 'score';

interface Question {
  questionText: string;
  displayChar: string;
  correctAnswer: string;
  options: string[];
}

export default function QuizMode({ vocabularyList, kanjiList }: QuizModeProps) {
  const [quizType, setQuizType] = useState<QuizType>('hiragana');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [quizState, setQuizState] = useState<QuizState>('setup');

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  // Helper to shuffle array
  const shuffle = <T,>(arr: T[]): T[] => [...arr].sort(() => 0.5 - Math.random());

  // Generate Quiz Questions
  const generateQuiz = () => {
    let sourceList: any[] = [];
    let getCorrect = (_item: any) => '';
    let getDisplay = (_item: any) => '';
    let getQuestionText = (_item: any) => '';
    let getOptionPool = (_item: any) => '';

    if (quizType === 'hiragana') {
      sourceList = [...hiraganaData];
      getDisplay = (item) => item.kana;
      getCorrect = (item) => item.romaji;
      getQuestionText = () => "Select the correct Romaji reading for this Hiragana:";
      getOptionPool = (item) => item.romaji;
    } else if (quizType === 'katakana') {
      sourceList = [...katakanaData];
      getDisplay = (item) => item.kana;
      getCorrect = (item) => item.romaji;
      getQuestionText = () => "Select the correct Romaji reading for this Katakana:";
      getOptionPool = (item) => item.romaji;
    } else if (quizType === 'vocab') {
      sourceList = [...vocabularyList];
      getDisplay = (item) => `${item.japanese} (${item.hiragana})`;
      getCorrect = (item) => item.english;
      getQuestionText = () => "Select the correct English translation of this word:";
      getOptionPool = (item) => item.english;
    } else if (quizType === 'kanji') {
      sourceList = [...kanjiList];
      getDisplay = (item) => item.kanji;
      getCorrect = (item) => item.meaning;
      getQuestionText = () => "Select the correct English meaning for this Kanji:";
      getOptionPool = (item) => item.meaning;
    } else if (quizType === 'grammar') {
      sourceList = [...grammarData];
      getDisplay = (item) => item.pattern;
      getCorrect = (item) => item.meaning;
      getQuestionText = () => "Select the correct English meaning of this particle:";
      getOptionPool = (item) => item.meaning;
    }

    if (sourceList.length === 0) return;

    // Shuffle and pick items
    const selectedSource = shuffle(sourceList).slice(0, Math.min(questionCount, sourceList.length));
    const allOptionsPool = sourceList.map(item => getOptionPool(item));

    const generated: Question[] = selectedSource.map(item => {
      const correctVal = getCorrect(item);
      
      // Filter out correct answer to generate distractors
      const filteredPool = Array.from(new Set(allOptionsPool.filter(opt => opt !== correctVal)));
      const distractors = shuffle(filteredPool).slice(0, 3);
      
      // Combine and shuffle options
      const optionsList = shuffle([correctVal, ...distractors]);

      return {
        questionText: getQuestionText(item),
        displayChar: getDisplay(item),
        correctAnswer: correctVal,
        options: optionsList
      };
    });

    setQuestions(generated);
    setCurrentIdx(0);
    setScore(0);
    setSelectedOptionIdx(null);
    setIsAnswered(false);
    setQuizState('quiz');
  };

  const handleOptionClick = (idx: number) => {
    if (isAnswered) return;
    setSelectedOptionIdx(idx);
    setIsAnswered(true);

    const currentQuestion = questions[currentIdx];
    if (currentQuestion.options[idx] === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOptionIdx(null);
      setIsAnswered(false);
    } else {
      setQuizState('score');
    }
  };

  // Render Setup Mode
  if (quizState === 'setup') {
    return (
      <div className="quiz-box">
        <div className="page-header" style={{ textAlign: 'center' }}>
          <h1>Interactive Quiz Mode クイズ</h1>
          <p>Challenge yourself! Select a script, vocabulary level, or grammar list to test your comprehension with immediate feedback.</p>
        </div>

        <div className="glass-card setup-panel">
          <div className="setup-form-group">
            <label>Quiz Subject</label>
            <select 
              className="setup-select" 
              value={quizType} 
              onChange={(e) => setQuizType(e.target.value as QuizType)}
            >
              <option value="hiragana">Hiragana (平仮名)</option>
              <option value="katakana">Katakana (片仮名)</option>
              <option value="vocab">Vocabulary Words (語彙)</option>
              <option value="kanji">Kanji Characters (漢字)</option>
              <option value="grammar">Grammar Particles (文法)</option>
            </select>
          </div>

          <div className="setup-form-group">
            <label>Number of Questions</label>
            <select 
              className="setup-select" 
              value={questionCount} 
              onChange={(e) => setQuestionCount(Number(e.target.value))}
            >
              <option value={10}>10 Questions</option>
              <option value={20}>20 Questions</option>
              <option value={30}>30 Questions</option>
            </select>
          </div>

          <button 
            className="btn btn-primary" 
            onClick={generateQuiz}
            style={{ width: '100%', padding: '14px', marginTop: '10px' }}
          >
            <Play size={18} />
            <span>Launch Quiz</span>
          </button>
        </div>
      </div>
    );
  }

  // Render Quiz Mode
  if (quizState === 'quiz' && questions.length > 0) {
    const question = questions[currentIdx];
    return (
      <div className="quiz-box">
        <div className="flashcard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <button className="btn btn-outline" onClick={() => setQuizState('setup')} style={{ padding: '8px 14px' }}>
            Exit Quiz
          </button>
          <span className="study-info-text">
            Question {currentIdx + 1} of {questions.length} | Score: {score}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="study-progress-bar-wrapper" style={{ marginBottom: '35px' }}>
          <div 
            className="study-progress-bar-fill" 
            style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
          />
        </div>

        <div className="quiz-question">{question.questionText}</div>
        
        <div className="quiz-character-display">
          {question.displayChar}
        </div>

        {/* Options */}
        <div className="quiz-options">
          {question.options.map((opt, idx) => {
            const isSelected = selectedOptionIdx === idx;
            const isCorrectAnswer = opt === question.correctAnswer;
            
            let btnClass = '';
            if (isAnswered) {
              if (isCorrectAnswer) {
                btnClass = 'correct'; // Show green for correct answer
              } else if (isSelected) {
                btnClass = 'incorrect'; // Show red for selected incorrect answer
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

        {/* Next Button */}
        {isAnswered && (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button 
              className="btn btn-primary"
              onClick={handleNext}
              style={{ minWidth: '180px', padding: '12px 30px' }}
            >
              <span>{currentIdx < questions.length - 1 ? 'Next Question' : 'View Results'}</span>
            </button>
          </div>
        )}
      </div>
    );
  }

  // Render Score Summary Mode
  if (quizState === 'score') {
    const accuracy = Math.round((score / questions.length) * 100);
    return (
      <div className="quiz-box">
        <div className="glass-card score-card">
          <h2>Quiz Completed!</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '-12px' }}>Here is your scorecard:</p>

          <div className="score-badge-circle" style={{ borderColor: 'var(--color-purple)', boxShadow: '0 8px 24px var(--color-purple-glow)' }}>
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
              <div className="score-stat-lbl">Incorrect Answers</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', width: '100%', marginTop: '10px' }}>
            <button 
              className="btn btn-outline" 
              onClick={() => setQuizState('setup')}
              style={{ flexGrow: 1 }}
            >
              <span>Quiz Settings</span>
            </button>
            <button 
              className="btn btn-primary" 
              onClick={generateQuiz}
              style={{ flexGrow: 1, backgroundColor: 'var(--color-purple)', boxShadow: '0 4px 14px var(--color-purple-glow)' }}
            >
              <RotateCcw size={16} />
              <span>Quiz Again</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
