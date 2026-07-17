import { useState, useMemo } from 'react';
import { Heart, Volume2 } from 'lucide-react';
import type { VocabularyItem } from '../../data/jlptData';
import { speak } from '../../utils/speech';

interface FavoritesListProps {
  vocabularyList: VocabularyItem[];
  favorites: string[];
  toggleFavorite: (japanese: string) => void;
}

export default function FavoritesList({
  vocabularyList,
  favorites,
  toggleFavorite,
}: FavoritesListProps) {
  const [currentlySpeaking, setCurrentlySpeaking] = useState<string | null>(null);

  const favoritedItems = useMemo(() => {
    return vocabularyList.filter(item => favorites.includes(item.japanese));
  }, [vocabularyList, favorites]);

  const handleSpeak = (text: string) => {
    setCurrentlySpeaking(text);
    speak(
      text,
      () => setCurrentlySpeaking(text),
      () => setCurrentlySpeaking(null)
    );
  };

  return (
    <div className="favorites-list-page">
      <div className="page-header">
        <h1>Favorites お気に入り</h1>
        <p>Your saved vocabulary list. Review pronunciation, test yourself, or remove items as you master them.</p>
      </div>

      {favoritedItems.length > 0 ? (
        <div className="cards-grid">
          {favoritedItems.map((item, idx) => {
            const isSpeaking = currentlySpeaking === item.japanese;
            return (
              <div key={`${item.japanese}-${idx}`} className="glass-card word-card-comp">
                <div className="word-card-top">
                  <div className="word-card-jp-box">
                    <span className="word-card-japanese">{item.japanese}</span>
                    <span className="word-card-hiragana">{item.hiragana}</span>
                    <span className="word-card-romaji">{item.romaji}</span>
                  </div>
                  
                  <span className="badge badge-rose" style={{ fontSize: '10px' }}>
                    Saved
                  </span>
                </div>

                <div className="word-card-english">{item.english}</div>

                <div className="divider" />

                <div className="word-card-example">
                  <p className="ex-jp">{item.example}</p>
                  <p className="ex-en">{item.translation}</p>
                </div>

                <div className="card-actions-row">
                  <button 
                    className={`speech-btn ${isSpeaking ? 'playing' : ''}`}
                    onClick={() => handleSpeak(item.japanese)}
                    title="Listen"
                  >
                    <Volume2 size={16} />
                  </button>
                  <button 
                    className="fav-btn active"
                    onClick={() => toggleFavorite(item.japanese)}
                    title="Remove from Favorites"
                  >
                    <Heart size={16} fill="currentColor" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--text-muted)' }}>
          <Heart size={48} style={{ opacity: 0.3, color: 'var(--color-rose)', marginBottom: '15px' }} />
          <h3>Your Favorites List is Empty</h3>
          <p style={{ fontSize: '14px', marginTop: '6px' }}>
            Go to the Vocabulary browser and click the ❤️ icon on any word card to save it here!
          </p>
        </div>
      )}
    </div>
  );
}
