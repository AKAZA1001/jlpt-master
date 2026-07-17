import { useState } from 'react';
import { X, Volume2 } from 'lucide-react';
import type { KanjiItem } from '../../data/jlptData';
import DrawingCanvas from '../ui/DrawingCanvas';
import { speak } from '../../utils/speech';

interface KanjiDetailModalProps {
  item: KanjiItem | null;
  onClose: () => void;
}

export default function KanjiDetailModal({ item, onClose }: KanjiDetailModalProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (!item) return null;

  const handleSpeak = () => {
    speak(
      item.example,
      () => setIsPlaying(true),
      () => setIsPlaying(false)
    );
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close Modal">
          <X size={20} />
        </button>

        <div className="kanji-details-layout">
          {/* Left Panel: Information */}
          <div className="kanji-meta-section">
            <div className="kanji-giant-display">
              <span className="kanji-giant-char">{item.kanji}</span>
              <span className="kanji-giant-meaning">{item.meaning}</span>
            </div>

            <div className="divider" />

            <div className="kanji-readings-box">
              <div className="reading-row">
                <span className="reading-label">Onyomi (Chinese Reading)</span>
                <span className="reading-text" style={{ color: 'var(--color-purple)' }}>
                  {item.onyomi || 'N/A'}
                </span>
              </div>
              
              <div className="reading-row">
                <span className="reading-label">Kunyomi (Japanese Reading)</span>
                <span className="reading-text" style={{ color: 'var(--color-teal)' }}>
                  {item.kunyomi || 'N/A'}
                </span>
              </div>
            </div>

            <div className="divider" />

            <div className="kanji-example-box" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span className="reading-label">Example Compound Vocabulary</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '22px', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                  {item.example}
                </span>
                <span style={{ fontSize: '15px', color: 'var(--text-light)', fontStyle: 'italic' }}>
                  ({item.romaji})
                </span>
                <button 
                  className={`speech-btn ${isPlaying ? 'playing' : ''}`}
                  onClick={handleSpeak}
                  style={{ width: '30px', height: '30px' }}
                >
                  <Volume2 size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel: Drawing practice */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <DrawingCanvas traceCharacter={item.kanji} />
          </div>
        </div>
      </div>
    </div>
  );
}
