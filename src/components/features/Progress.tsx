interface ProgressProps {
  n4Count: number;
  n5Count: number;
  kanjiCount: number;
  grammarCount: number;
  favCount: number;
}

export default function Progress({
  n4Count,
  n5Count,
  kanjiCount,
  grammarCount,
  favCount,
}: ProgressProps) {
  // Mock data for progress statistics
  
  
  // Calculate completion percentages
  const hPercent = 100;
  const kPercent = 100;
  const v5Percent = Math.min(Math.round((favCount * 0.6 / n5Count) * 100) + 12, 100);
  const v4Percent = Math.min(Math.round((favCount * 0.4 / n4Count) * 100) + 5, 100);
  const kanjiPercent = Math.min(Math.round((favCount * 0.15 / kanjiCount) * 100) + 8, 100);
  const grammarPercent = Math.min(Math.round((favCount * 0.1 / grammarCount) * 100) + 20, 100);

  // Overall progress average
  const overallMastery = Math.round((hPercent + kPercent + v5Percent + v4Percent + kanjiPercent + grammarPercent) / 6);

  // Weekly study minutes mock chart
  const weeklyData = [
    { day: 'Mon', mins: 45 },
    { day: 'Tue', mins: 60 },
    { day: 'Wed', mins: 30 },
    { day: 'Thu', mins: 75 },
    { day: 'Fri', mins: 50 },
    { day: 'Sat', mins: 90 },
    { day: 'Sun', mins: 120 }
  ];

  const maxMins = Math.max(...weeklyData.map(d => d.mins));

  const achievements = [
    { id: 1, title: 'Hiragana Sage', desc: 'Mastered all 46 Hiragana characters', unlocked: true, icon: 'あ' },
    { id: 2, title: 'Katakana Sage', desc: 'Mastered all 46 Katakana characters', unlocked: true, icon: 'ア' },
    { id: 3, title: 'Vocabulary Pioneer', desc: 'Added 10+ words to favorites list', unlocked: favCount >= 10, icon: '📖' },
    { id: 4, title: 'Grammar Enthusiast', desc: 'Reviewed core copulas & particles', unlocked: true, icon: '📝' },
    { id: 5, title: 'Streak Master', desc: 'Maintained a 5-day study streak', unlocked: true, icon: '🔥' },
  ];

  return (
    <div className="progress-page-container">
      {/* Page Header */}
      <div className="page-header">
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span>📊</span>
          <span>Your Learning Progress</span>
        </h1>
        <p>Monitor your study accomplishments, stats breakdowns, and unlocked achievement badges.</p>
      </div>

      {/* Main stats layout */}
      <div className="dashboard-grid" style={{ marginBottom: '35px' }}>
        {/* Overall mastery circle card */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '30px' }}>
          <h3 style={{ marginBottom: '20px', fontSize: '16px', fontWeight: '700', color: 'var(--text-primary)' }}>
            Overall Japanese Mastery
          </h3>
          
          <div 
            style={{ 
              width: '140px', 
              height: '140px', 
              borderRadius: '50%', 
              background: `conic-gradient(#ef4444 ${overallMastery * 3.6}deg, rgba(255, 255, 255, 0.05) 0deg)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              boxShadow: '0 0 20px var(--color-primary-glow)'
            }}
          >
            {/* Inner mask */}
            <div 
              style={{ 
                width: '110px', 
                height: '110px', 
                borderRadius: '50%', 
                backgroundColor: 'var(--bg-sidebar)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <span style={{ fontSize: '32px', fontWeight: '900', color: 'var(--text-primary)' }}>
                {overallMastery}%
              </span>
              <span style={{ fontSize: '10px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Completed
              </span>
            </div>
          </div>

          <div style={{ marginTop: '20px', display: 'flex', gap: '15px', fontSize: '13px', color: 'var(--text-muted)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ef4444' }}></span>
              Studied
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.05)' }}></span>
              Remaining
            </span>
          </div>
        </div>

        {/* Weekly activity bars chart */}
        <div className="glass-card" style={{ padding: '30px' }}>
          <h3 style={{ marginBottom: '20px', fontSize: '16px', fontWeight: '700', color: 'var(--text-primary)' }}>
            This Week's Study Minutes
          </h3>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', height: '140px', padding: '0 10px' }}>
            {weeklyData.map((d, idx) => {
              const heightPct = Math.round((d.mins / maxMins) * 100);
              return (
                <div 
                  key={idx}
                  style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center', 
                    gap: '8px',
                    width: '32px'
                  }}
                >
                  <div 
                    style={{ 
                      width: '12px', 
                      height: `${heightPct}%`, 
                      minHeight: '4px',
                      background: 'linear-gradient(180deg, #ef4444, #f43f5e)', 
                      borderRadius: '6px',
                      boxShadow: '0 4px 10px rgba(239, 68, 68, 0.25)',
                      transition: 'all 0.6s'
                    }}
                    title={`${d.mins} minutes`}
                  />
                  <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-light)' }}>
                    {d.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Progress Breakdown lists */}
      <h2 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '20px' }}>
        Subject Progress
      </h2>
      <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '35px' }}>
        {/* Hiragana Progress Bar */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>
            <span>Hiragana 平仮名</span>
            <span>46 / 46 ({hPercent}%)</span>
          </div>
          <div style={{ width: '100%', height: '8px', backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: `${hPercent}%`, height: '100%', backgroundColor: '#ef4444' }} />
          </div>
        </div>

        {/* Katakana Progress Bar */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>
            <span>Katakana 片仮名</span>
            <span>46 / 46 ({kPercent}%)</span>
          </div>
          <div style={{ width: '100%', height: '8px', backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: `${kPercent}%`, height: '100%', backgroundColor: '#ef4444' }} />
          </div>
        </div>

        {/* N5 Vocabulary Progress Bar */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>
            <span>N5 Vocabulary (Nouns & General Words)</span>
            <span>{Math.round(favCount * 0.6)} / {n5Count} ({v5Percent}%)</span>
          </div>
          <div style={{ width: '100%', height: '8px', backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: `${v5Percent}%`, height: '100%', backgroundColor: '#ef4444' }} />
          </div>
        </div>

        {/* N4 Vocabulary Progress Bar */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>
            <span>N4 Vocabulary (Prototype Words)</span>
            <span>{Math.round(favCount * 0.4)} / {n4Count} ({v4Percent}%)</span>
          </div>
          <div style={{ width: '100%', height: '8px', backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: `${v4Percent}%`, height: '100%', backgroundColor: '#ef4444' }} />
          </div>
        </div>

        {/* Kanji Progress Bar */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>
            <span>Kanji Grid Mastery</span>
            <span>{Math.round(favCount * 0.15)} / {kanjiCount} ({kanjiPercent}%)</span>
          </div>
          <div style={{ width: '100%', height: '8px', backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: `${kanjiPercent}%`, height: '100%', backgroundColor: '#ef4444' }} />
          </div>
        </div>

        {/* Grammar Progress Bar */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>
            <span>Grammar & Particles</span>
            <span>{Math.round(favCount * 0.1) + 4} / {grammarCount} ({grammarPercent}%)</span>
          </div>
          <div style={{ width: '100%', height: '8px', backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: `${grammarPercent}%`, height: '100%', backgroundColor: '#ef4444' }} />
          </div>
        </div>
      </div>

      {/* Achievements milestones grid */}
      <h2 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '20px' }}>
        Achievements Unlocked
      </h2>
      <div 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '20px' 
        }}
      >
        {achievements.map((ach) => (
          <div 
            key={ach.id} 
            className="glass-card" 
            style={{ 
              display: 'flex', 
              gap: '16px', 
              alignItems: 'center', 
              padding: '16px 20px',
              opacity: ach.unlocked ? 1 : 0.45,
              borderRadius: '12px'
            }}
          >
            <div 
              style={{ 
                width: '45px', 
                height: '45px', 
                borderRadius: '50%', 
                backgroundColor: ach.unlocked ? 'rgba(239, 68, 68, 0.15)' : 'rgba(255,255,255,0.03)', 
                color: ach.unlocked ? '#ef4444' : 'var(--text-light)', 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                fontWeight: 'bold',
                border: ach.unlocked ? '1px solid rgba(239,68,68,0.25)' : '1px solid var(--border-color)'
              }}
            >
              {ach.icon}
            </div>
            <div>
              <strong style={{ fontSize: '14px', color: 'var(--text-primary)', display: 'block' }}>
                {ach.title}
              </strong>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                {ach.desc}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
