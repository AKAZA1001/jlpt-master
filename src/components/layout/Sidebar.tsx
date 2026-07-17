import { 
  Sun, 
  Moon, 
  X
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  jlptLevel: 'N4' | 'N5' | 'All';
  setJlptLevel: (level: 'N4' | 'N5' | 'All') => void;
}

export default function Sidebar({
  currentTab,
  setCurrentTab,
  isMobileOpen,
  setIsMobileOpen,
  theme,
  toggleTheme,
  jlptLevel,
  setJlptLevel,
}: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', symbol: '🏠' },
    { id: 'hiragana', label: 'Hiragana', symbol: 'あ' },
    { id: 'katakana', label: 'Katakana', symbol: 'ア' },
    { id: 'vocabulary', label: 'Vocabulary', symbol: '📖' },
    { id: 'kanji', label: 'Kanji', symbol: '漢' },
    { id: 'grammar', label: 'Grammar', symbol: '📝' },
    { id: 'listening', label: 'Listening', symbol: '🎧' },
    { id: 'study', label: 'Flashcards', symbol: '🃏' },
    { id: 'quiz', label: 'Quiz', symbol: '✏️' },
    { id: 'progress', label: 'Progress', symbol: '📊' },
  ];

  const handleNavClick = (tabId: string) => {
    setCurrentTab(tabId);
    setIsMobileOpen(false);
  };

  return (
    <aside className={`sidebar ${isMobileOpen ? 'open' : ''}`}>
      <div className="sidebar-header" style={{ marginBottom: '10px' }}>
        <div className="sidebar-logo">
          <div className="logo-icon">
            <span style={{ fontSize: '18px', fontWeight: '900', color: 'white' }}>
              {jlptLevel === 'All' ? 'ALL' : jlptLevel}
            </span>
          </div>
          <span className="logo-text">Master Japanese</span>
        </div>
        
        {isMobileOpen && (
          <button 
            className="menu-toggle" 
            style={{ position: 'absolute', top: '35px', right: '20px', color: '#ffffff' }}
            onClick={() => setIsMobileOpen(false)}
          >
            <X size={24} />
          </button>
        )}
      </div>

      {/* Level Selector */}
      <div style={{ padding: '0 6px 15px', display: 'flex', flexDirection: 'column', gap: '6px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <span style={{ fontSize: '10px', fontWeight: 'bold', color: 'var(--sidebar-text)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Select Level
        </span>
        <div style={{ display: 'flex', background: 'rgba(0,0,0,0.25)', padding: '3px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
          {(['N5', 'N4', 'All'] as const).map(lvl => (
            <button
              key={lvl}
              onClick={() => setJlptLevel(lvl)}
              style={{
                flexGrow: 1,
                padding: '6px 4px',
                borderRadius: '6px',
                border: 'none',
                fontSize: '12px',
                fontWeight: '700',
                cursor: 'pointer',
                background: jlptLevel === lvl ? 'var(--color-primary)' : 'transparent',
                color: jlptLevel === lvl ? '#ffffff' : 'var(--sidebar-text)',
                boxShadow: jlptLevel === lvl ? '0 2px 8px var(--color-primary-glow)' : 'none',
                transition: 'all 0.2s',
              }}
              type="button"
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, marginTop: '20px', overflowY: 'auto' }}>
        <ul className="nav-menu">
          {menuItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  style={{ 
                    width: '100%', 
                    border: 'none', 
                    background: 'transparent', 
                    textAlign: 'left', 
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px'
                  }}
                >
                  <span style={{ fontSize: '18px', display: 'inline-flex', width: '24px', justifyContent: 'center' }}>
                    {item.symbol}
                  </span>
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <button className="theme-toggle-btn" onClick={toggleTheme}>
          {theme === 'light' ? (
            <>
              <Moon size={18} />
              <span>Dark Theme</span>
            </>
          ) : (
            <>
              <Sun size={18} />
              <span>Light Theme</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
