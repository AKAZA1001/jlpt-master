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
      <div className="glass-card" style={{ padding: '16px', marginBottom: '25px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {/* Levels row */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {(['All', 'N5', 'N4'] as const).map(lvl => (
            <button
              key={lvl}
              onClick={() => setSelectedLevel(lvl)}
              style={{
                padding: '6px 16px',
                borderRadius: '6px',
                fontSize: '13px',
                fontWeight: '700',
                cursor: 'pointer',
                border: selectedLevel === lvl ? 'none' : '1px solid var(--border-color)',
                backgroundColor: selectedLevel === lvl ? '#ef4444' : 'transparent',
                color: selectedLevel === lvl ? '#ffffff' : 'var(--text-muted)',
                transition: 'all 0.2s'
              }}
            >
              {lvl}
            </button>
          ))}
        </div>

        {/* Categories row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '5px 12px',
                borderRadius: '15px',
                fontSize: '12px',
                fontWeight: '600',
                cursor: 'pointer',
                border: 'none',
                backgroundColor: selectedCategory === cat ? '#ef4444' : 'rgba(255, 255, 255, 0.05)',
                color: selectedCategory === cat ? '#ffffff' : 'var(--text-light)',
                transition: 'all 0.2s'
              }}
            >
              {cat}
            </button>
          ))}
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
                    cursor: 'pointer' 
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '15px' }}>
                    <span 
                      style={{ 
                        color: '#f43f5e', 
                        fontSize: '20px', 
                        fontWeight: '800', 
                        backgroundColor: 'rgba(244, 63, 94, 0.08)',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        border: '1px solid rgba(244, 63, 94, 0.15)'
                      }}
                    >
                      {item.pattern}
                    </span>
                    <span style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)' }}>
                      {item.meaning}
                    </span>
                    <span style={{ fontSize: '13px', color: 'var(--text-light)', fontWeight: '600' }}>
                      {item.category} · {item.level}
                    </span>
                  </div>

                  <button 
                    style={{ 
                      background: 'none', 
                      border: 'none', 
                      color: '#ef4444', 
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center' 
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
                              style={{
                                background: 'rgba(0, 0, 0, 0.18)',
                                border: '1px solid var(--border-color)',
                                padding: '16px',
                                borderRadius: '8px',
                                position: 'relative',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                              }}
                            >
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                  <span style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text-primary)' }}>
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
                                <span style={{ fontSize: '13px', color: '#f43f5e', fontWeight: '700' }}>
                                  {ex.romaji}
                                </span>
                                <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                                  {ex.english}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Study Tip */}
                    <div 
                      style={{ 
                        background: 'rgba(217, 119, 6, 0.06)',
                        borderLeft: '4px solid var(--color-amber)',
                        padding: '14px 16px',
                        borderRadius: '8px',
                        display: 'flex',
                        gap: '10px',
                        alignItems: 'flex-start'
                      }}
                    >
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
