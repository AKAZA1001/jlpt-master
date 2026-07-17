import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { hiraganaData, katakanaData } from '../../data/kanaData';
import { speak } from '../../utils/speech';

interface KanaLearnProps {
  type: 'hiragana' | 'katakana';
}

export default function KanaLearn({ type }: KanaLearnProps) {
  const [currentlySpeaking, setCurrentlySpeaking] = useState<string | null>(null);
  const data = type === 'hiragana' ? hiraganaData : katakanaData;

  const handleSpeak = (char: string) => {
    setCurrentlySpeaking(char);
    speak(
      char,
      () => setCurrentlySpeaking(char),
      () => setCurrentlySpeaking(null)
    );
  };

  return (
    <div className="kana-learn-page">
      <div className="page-header">
        <h1>{type === 'hiragana' ? 'Hiragana 平仮名' : 'Katakana 片仮名'}</h1>
        <p>
          {type === 'hiragana' 
            ? 'Master the basic Japanese phonetic script. Click on any character card to listen to its pronunciation.' 
            : 'Master the script used for foreign loan words and names. Click on any character card to hear its audio.'
          }
        </p>
      </div>

      <div className="kana-grid">
        {data.map((item) => {
          const isSpeaking = currentlySpeaking === item.kana;
          return (
            <div 
              key={item.kana} 
              className="kana-card"
              onClick={() => handleSpeak(item.kana)}
            >
              <span className="kana-char">{item.kana}</span>
              <span className="kana-romaji">{item.romaji}</span>
              
              <div 
                style={{ 
                  marginTop: '10px', 
                  color: isSpeaking ? 'var(--color-primary)' : 'var(--text-light)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center' 
                }}
              >
                <Volume2 size={16} className={isSpeaking ? 'animate-bounce' : ''} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
