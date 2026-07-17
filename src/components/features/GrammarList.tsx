import { useState, useMemo } from 'react';
import { Volume2, BookOpen, ChevronUp, ChevronDown } from 'lucide-react';
import { grammarData } from '../../data/grammarData';

import { speak } from '../../utils/speech';

export default function GrammarList() {
  const [selectedLevel, setSelectedLevel] = useState<'All' | 'N5' | 'N4'>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedIds, setExpandedIds] = useState<number[]>([1]); // ID 1 expanded by default
  const [currentlySpeaking, setCurrentlySpeaking] = useState<string | null>(null);

  const categories = [
    'All',
    'Basic',
    'Verbs',
    'Te-form',
    'Verb Forms',
    'Conditionals',
    'Conjunctions',
    'Expressions',
    'Change',
    'Purpose'
  ];

  const handleToggle = (id: number) => {
    if (expandedIds.includes(id)) {
      setExpandedIds(prev => prev.filter(x => x !== id));
    } else {
      setExpandedIds(prev => [...prev, id]);
    }
  };

  const handleSpeak = (e: React.MouseEvent, text: string) => {
    e.stopPropagation();
    setCurrentlySpeaking(text);
    speak(
      text,
      () => setCurrentlySpeaking(text),
      () => setCurrentlySpeaking(null)
    );
  };

  // Filter grammar patterns
  const filteredGrammar = useMemo(() => {
    return grammarData.filter(item => {
      const matchLevel = selectedLevel === 'All' || item.level === selectedLevel;
      const matchCategory = selectedCategory === 'All' || item.category === selectedCategory;
      return matchLevel && matchCategory;
    });
  }, [selectedLevel, selectedCategory]);

  return (
    <div className="grammar-page-container">
      {/* Title Header */}
      <div className="page-header" style={{ marginBottom: '20px' }}>
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span>📝</span>
          <span>Grammar — N5 & N4 Patterns</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
          20 grammar patterns with examples and audio
        </p>
      </div>

      {/* Filter Panels (Matches Screenshot 2) */}
      <div className="glass-card" style={{ padding: '20px', marginBottom: '25px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {/* Levels row */}
        <div className="filter-group-wrapper">
          <span className="filter-label">Filter by Level</span>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {(['All', 'N5', 'N4'] as const).map(lvl => (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl)}
                className={`level-filter-btn ${selectedLevel === lvl ? 'active' : ''}`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Categories row */}
        <div className="filter-group-wrapper">
          <span className="filter-label">Filter by Category</span>
          <div className="category-tabs-container">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`category-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '15px', color: 'var(--text-muted)', fontSize: '14px', fontWeight: '500' }}>
        {filteredGrammar.length} patterns shown
      </div>

      {/* Grammar Cards list */}
      {filteredGrammar.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {filteredGrammar.map((item) => {
            const isExpanded = expandedIds.includes(item.id);
            return (
              <div 
                key={item.id} 
                className="glass-card" 
                style={{ 
                  padding: '20px', 
                  borderRadius: '12px',
                  borderLeft: isExpanded ? '4px solid #ef4444' : '1px solid var(--border-color)',
                  transition: 'all 0.3s'
                }}
              >
                {/* Header click bar */}
                <div 
                  onClick={() => handleToggle(item.id)}
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    cursor: 'pointer',
                    gap: '15px'
                  }}
                >
                  <div className="grammar-header-content">
                    <div className="grammar-pattern-row">
                      <span className="grammar-pattern-badge">
                        {item.pattern}
                      </span>
                      <span className="grammar-meta-badge">
                        {item.level} · {item.category}
                      </span>
                    </div>
                    <span className="grammar-meaning-text">
                      {item.meaning}
                    </span>
                  </div>

                  <button 
                    style={{ 
                      background: 'none', 
                      border: 'none', 
                      color: '#ef4444', 
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      padding: '4px',
                      flexShrink: 0
                    }}
                  >
                    {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                </div>

                {/* Expanded Sections */}
                {isExpanded && (
                  <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {/* Explanation */}
                    <div>
                      <h4 style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', color: 'var(--text-primary)', marginBottom: '8px' }}>
                        <span>📖</span> Explanation
                      </h4>
                      <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                        {item.explanation}
                      </p>
                    </div>

                    {/* Examples */}
                    <div>
                      <h4 style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', color: 'var(--text-primary)', marginBottom: '10px' }}>
                        <span>💬</span> Examples
                      </h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {item.examples.map((ex, idx) => {
                          const isSpeaking = currentlySpeaking === ex.japanese;
                          return (
                            <div 
                              key={idx}
                              className="grammar-example-item"
                            >
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                  <span className="grammar-example-jp">
                                    {ex.japanese}
                                  </span>
                                  <button
                                    onClick={(e) => handleSpeak(e, ex.japanese)}
                                    style={{
                                      width: '28px',
                                      height: '28px',
                                      borderRadius: '50%',
                                      border: 'none',
                                      background: 'rgba(239, 68, 68, 0.15)',
                                      color: '#ef4444',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      cursor: 'pointer',
                                      transition: 'all 0.2s'
                                    }}
                                    title="Speak Sentence"
                                  >
                                    <Volume2 size={13} className={isSpeaking ? 'animate-bounce' : ''} />
                                  </button>
                                </div>
                                <span className="grammar-example-romaji">
                                  {ex.romaji}
                                </span>
                                <span className="grammar-example-en">
                                  {ex.english}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Study Tip */}
                    <div className="grammar-study-tip">
                      <span style={{ fontSize: '16px', marginTop: '-2px' }}>💡</span>
                      <div>
                        <strong style={{ fontSize: '13px', color: 'var(--color-amber)', display: 'block', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          Study Tip
                        </strong>
                        <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                          {item.studyTip}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
          <BookOpen size={48} style={{ opacity: 0.3, marginBottom: '15px' }} />
          <h3>No grammar patterns found matching the filters.</h3>
        </div>
      )}
    </div>
  );
}
