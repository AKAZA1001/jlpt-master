import { useState, useMemo, useEffect } from 'react';
import { BookMarked, Search, RefreshCw } from 'lucide-react';
import type { KanjiItem } from '../../data/jlptData';
import KanjiDetailModal from './KanjiDetailModal';

interface KanjiListProps {
  kanjiList: KanjiItem[];
}

const ITEMS_PER_PAGE = 40;

export default function KanjiList({ kanjiList }: KanjiListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [selectedKanji, setSelectedKanji] = useState<KanjiItem | null>(null);

  // Reset pagination on search
  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [searchQuery]);

  const filteredList = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return kanjiList;

    return kanjiList.filter(item => 
      item.kanji.toLowerCase().includes(query) ||
      item.meaning.toLowerCase().includes(query) ||
      item.onyomi.toLowerCase().includes(query) ||
      item.kunyomi.toLowerCase().includes(query) ||
      item.example.toLowerCase().includes(query)
    );
  }, [kanjiList, searchQuery]);

  const visibleItems = useMemo(() => {
    return filteredList.slice(0, visibleCount);
  }, [filteredList, visibleCount]);

  return (
    <div className="kanji-list-page">
      <div className="page-header">
        <h1>Kanji 漢字</h1>
        <p>Study Japanese N4 Kanji. Click on any character card to view its Onyomi/Kunyomi readings and practice writing it on the drawing board.</p>
      </div>

      {/* Search Bar */}
      <div className="search-filter-section">
        <div className="search-bar-wrapper">
          <Search className="search-icon-inside" size={20} />
          <input
            type="text"
            className="search-input"
            placeholder="Search by Kanji character, reading, meaning or example word..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="filter-row" style={{ justifyContent: 'flex-end' }}>
          <div className="results-count">
            Found {filteredList.length} Kanji characters
          </div>
        </div>
      </div>

      {/* Kanji Tile Grid */}
      {visibleItems.length > 0 ? (
        <>
          <div className="kanji-grid">
            {visibleItems.map((item, idx) => (
              <div 
                key={`${item.kanji}-${idx}`} 
                className="glass-card kanji-tile-card"
                onClick={() => setSelectedKanji(item)}
              >
                <div className="kanji-tile-character">{item.kanji}</div>
                <div className="kanji-tile-meaning">{item.meaning}</div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          {filteredList.length > visibleCount && (
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
              <button 
                className="btn btn-secondary"
                onClick={() => setVisibleCount(prev => prev + ITEMS_PER_PAGE)}
                style={{ minWidth: '180px', display: 'flex', gap: '10px' }}
              >
                <RefreshCw size={16} />
                <span>Load More</span>
              </button>
            </div>
          )}
        </>
      ) : (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
          <BookMarked size={48} style={{ opacity: 0.3, marginBottom: '15px' }} />
          <h3>No Kanji matched your search.</h3>
          <p style={{ fontSize: '14px', marginTop: '6px' }}>Try searching using different terms.</p>
        </div>
      )}

      {/* Kanji Detail Modal */}
      {selectedKanji && (
        <KanjiDetailModal 
          item={selectedKanji} 
          onClose={() => setSelectedKanji(null)} 
        />
      )}
    </div>
  );
}
