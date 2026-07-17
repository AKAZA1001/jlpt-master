import { useState, useMemo } from 'react';
import { Search, Volume2, Heart, BookOpen } from 'lucide-react';
import type { VocabularyItem } from '../../data/jlptData';
import { speak } from '../../utils/speech';
import { getWordCategory } from '../../utils/category';

// Import N5 data to identify word levels dynamically
import { vocabularyN5 } from '../../data/n5Data';
import { parsedN5Nouns } from '../../data/parsedN5Nouns';

interface VocabularyListProps {
  vocabularyList: VocabularyItem[];
  favorites: string[];
  toggleFavorite: (japanese: string) => void;
}

const n5WordsSet = new Set([
  ...vocabularyN5.map(w => w.japanese.trim()),
  ...parsedN5Nouns.map(w => w.japanese.trim())
]);

export default function VocabularyList({
  vocabularyList,
  favorites,
  toggleFavorite,
}: VocabularyListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<'All' | 'N5' | 'N4'>('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showRomaji, setShowRomaji] = useState(true);
  const [currentlySpeaking, setCurrentlySpeaking] = useState<string | null>(null);

  const categories = [
    'All',
    'Greetings',
    'Numbers',
    'Time',
    'Family',
    'Food',
    'Verbs',
    'Emotions',
    'Adjectives',
    'Nouns'
  ];

  const handleSpeak = (e: React.MouseEvent, text: string) => {
    e.stopPropagation();
    setCurrentlySpeaking(text);
    speak(
      text,
      () => setCurrentlySpeaking(text),
      () => setCurrentlySpeaking(null)
    );
  };

  // Filter vocabulary
  const filteredVocabulary = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    
    return vocabularyList.filter(item => {
      const isN5 = n5WordsSet.has(item.japanese.trim());
      const itemLevel = isN5 ? 'N5' : 'N4';
      
      const matchLevel = selectedLevel === 'All' || itemLevel === selectedLevel;
      
      const category = getWordCategory(item);
      const matchCategory = selectedCategory === 'All' || category === selectedCategory;

      const matchSearch = !query ||
        item.japanese.toLowerCase().includes(query) ||
        item.hiragana.toLowerCase().includes(query) ||
        item.romaji.toLowerCase().includes(query) ||
        item.english.toLowerCase().includes(query);

      return matchLevel && matchCategory && matchSearch;
    });
  }, [vocabularyList, searchQuery, selectedLevel, selectedCategory]);

  return (
    <div className="vocab-page-container">
      {/* Search Input Bar (Matches Screenshot 3) */}
      <div className="search-bar-wrapper" style={{ marginBottom: '20px' }}>
        <Search className="search-icon-inside" size={20} />
        <input
          type="text"
          className="search-input"
          placeholder="Search words in Japanese, English, or Romaji..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Filter panel card (Matches Screenshot 3) */}
      <div className="glass-card" style={{ padding: '16px', marginBottom: '25px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {/* Levels row + Show Romaji Checkbox */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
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

          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)' }}>
            <input
              type="checkbox"
              checked={showRomaji}
              onChange={(e) => setShowRomaji(e.target.checked)}
              style={{
                accentColor: '#ef4444',
                width: '15px',
                height: '15px',
                cursor: 'pointer'
              }}
            />
            <span>Show Romaji</span>
          </label>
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
        Showing {filteredVocabulary.length} words
      </div>

      {/* Grid List of Vocabulary (Matches Screenshot 3) */}
      {filteredVocabulary.length > 0 ? (
        <div className="cards-grid">
          {filteredVocabulary.map((item) => {
            const isN5 = n5WordsSet.has(item.japanese.trim());
            const levelStr = isN5 ? 'N5' : 'N4';
            const categoryStr = getWordCategory(item);
            const isSpeaking = currentlySpeaking === item.japanese;
            const isFav = favorites.includes(item.japanese);

            return (
              <div 
                key={item.japanese} 
                className="glass-card" 
                style={{ 
                  padding: '20px', 
                  borderRadius: '12px', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '8px',
                  justifyContent: 'space-between',
                  minHeight: '170px'
                }}
              >
                {/* Top row: Word + Speaker Audio Button + Level Badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '20px', fontWeight: '800', color: 'var(--text-primary)' }}>
                      {item.japanese}
                    </span>
                    <button
                      onClick={(e) => handleSpeak(e, item.japanese)}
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
                      title="Speak Word"
                    >
                      <Volume2 size={13} className={isSpeaking ? 'animate-bounce' : ''} />
                    </button>
                  </div>

                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <button 
                      className={`fav-btn ${isFav ? 'active' : ''}`}
                      onClick={() => toggleFavorite(item.japanese)}
                      style={{ padding: '4px' }}
                    >
                      <Heart size={14} fill={isFav ? "currentColor" : "none"} />
                    </button>
                    <span 
                      style={{ 
                        fontSize: '11px', 
                        fontWeight: '700', 
                        padding: '2px 8px', 
                        borderRadius: '4px',
                        border: '1px solid #10b981',
                        color: '#10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.05)'
                      }}
                    >
                      {levelStr}
                    </span>
                  </div>
                </div>

                {/* Romaji (Red font color, toggled by checkbox) */}
                {showRomaji && (
                  <div style={{ fontSize: '13px', color: '#f43f5e', fontWeight: '700', marginTop: '2px' }}>
                    {item.romaji}
                  </div>
                )}

                {/* English meaning */}
                <div style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: '600', lineHeight: '1.4' }}>
                  {item.english}
                </div>

                {/* Divider */}
                <div style={{ borderBottom: '1px solid var(--border-color)', margin: '4px 0' }} />

                {/* Bottom row: Category badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span 
                    style={{ 
                      fontSize: '11px', 
                      fontWeight: '600', 
                      backgroundColor: 'rgba(255, 255, 255, 0.05)', 
                      color: 'var(--text-light)', 
                      padding: '3px 10px', 
                      borderRadius: '4px' 
                    }}
                  >
                    {categoryStr}
                  </span>
                  
                  {/* Small hiragana lookup reading */}
                  {item.japanese !== item.hiragana && (
                    <span style={{ fontSize: '12px', color: 'var(--text-light)' }}>
                      {item.hiragana}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
          <BookOpen size={48} style={{ opacity: 0.3, marginBottom: '15px' }} />
          <h3>No vocabulary matched your filters.</h3>
        </div>
      )}
    </div>
  );
}
