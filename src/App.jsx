import { useState } from 'react';
import { GAME_EVENTS } from './events';

const MAX_HP = 100;
const MAX_STAT = 100;
const MIN_STAT = 0;

// Helper to calculate color based on value
const getGaugeColor = (value, type) => {
  if (type === 'hp') {
    if (value > 50) return 'var(--success)';
    if (value > 20) return 'var(--warning)';
    return 'var(--danger)';
  } else {
    // All other stats: high is good, low is bad
    if (value > 60) return 'var(--success)';
    if (value > 30) return 'var(--warning)';
    return 'var(--danger)';
  }
};

const Gauge = ({ label, value, type }) => (
  <div className="parameter-card">
    <div className="parameter-header">
      <span>{label}</span>
      <span>{value}/100</span>
    </div>
    <div className="gauge-container">
      <div 
        className="gauge-fill" 
        style={{ 
          width: `${Math.max(0, Math.min(100, value))}%`,
          backgroundColor: getGaugeColor(value, type)
        }}
      />
    </div>
  </div>
);

const Avatar = ({ hp, gameState }) => {
  let imgSrc = '/happy.png';
  if (gameState === 'gameover') {
    imgSrc = '/burnout.png';
  } else if (hp > 70) {
    imgSrc = '/happy.png';
  } else if (hp > 30) {
    imgSrc = '/tired.png';
  } else {
    imgSrc = '/sad.png';
  }

  return (
    <div className="avatar-container">
      <img src={imgSrc} alt="avatar" className="avatar-img" />
    </div>
  );
};

function App() {
  const [gameState, setGameState] = useState('start'); // start, playing, result, gameover, clear
  const [day, setDay] = useState(1);
  const [hp, setHp] = useState(100);
  const [userSatisfaction, setUserSatisfaction] = useState(80);
  const [staffSatisfaction, setStaffSatisfaction] = useState(80);
  const [documentRate, setDocumentRate] = useState(80);
  
  const [eventsQueue, setEventsQueue] = useState([]);
  const [currentEvent, setCurrentEvent] = useState(null);
  const [lastChoice, setLastChoice] = useState(null);
  const [gameOveReason, setGameOverReason] = useState('');

  // Initialize game
  const startGame = () => {
    // Shuffle events
    const shuffled = [...GAME_EVENTS].sort(() => 0.5 - Math.random());
    setEventsQueue(shuffled);
    setCurrentEvent(shuffled[0]);
    setDay(1);
    setHp(100);
    setUserSatisfaction(80);
    setStaffSatisfaction(80);
    setDocumentRate(80);
    setGameState('playing');
  };

  const checkGameOver = (newHp, newSat, newStaffSat, newDoc) => {
    if (newHp <= 0) return '過労により限界を迎えました（バーンアウト）。長期間の静養が必要です...';
    if (newSat <= 0) return '利用者や家族からのクレームが殺到し、事業所が運営停止になりました...';
    if (newStaffSat <= 0) return '職員の不満が爆発して全員一斉に退職し、人員配置基準を満たせず事業所が閉鎖されました...';
    if (newDoc <= 0) return '実地指導（監査）で重大な違反が発覚し、指定取り消しとなりました...';
    return null;
  };

  const handleChoice = (choice) => {
    const { effects } = choice;
    
    // Apply effects
    const newHp = Math.max(MIN_STAT, Math.min(MAX_HP, hp + effects.hp));
    const newSat = Math.max(MIN_STAT, Math.min(MAX_STAT, userSatisfaction + effects.userSatisfaction));
    const newStaffSat = Math.max(MIN_STAT, Math.min(MAX_STAT, staffSatisfaction + effects.staffSatisfaction));
    const newDoc = Math.max(MIN_STAT, Math.min(MAX_STAT, documentRate + effects.documentRate));

    setHp(newHp);
    setUserSatisfaction(newSat);
    setStaffSatisfaction(newStaffSat);
    setDocumentRate(newDoc);
    
    setLastChoice(choice);

    const reason = checkGameOver(newHp, newSat, newStaffSat, newDoc);
    if (reason) {
      setGameOverReason(reason);
      setGameState('gameover');
    } else {
      setGameState('result');
    }
  };

  const nextDay = () => {
    if (day >= 10) {
      setGameState('clear');
    } else {
      setDay(d => d + 1);
      setCurrentEvent(eventsQueue[day]);
      setGameState('playing');
    }
  };

  return (
    <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      
      {/* Header and Stats - always visible during gameplay and result */}
      {['playing', 'result'].includes(gameState) && (
        <>
          <div className="header">
            <h1 style={{ fontSize: '1.25rem', fontWeight: 700 }}>サビ管シミュレーター</h1>
            <div className="day-badge">Day {day}/10</div>
          </div>
          
          <div className="dashboard-layout">
            <div className="avatar-section">
              <Avatar hp={hp} gameState={gameState} />
            </div>
            <div className="gauges-section">
              <Gauge label="あなたのHP" value={hp} type="hp" />
              <Gauge label="利用者満足度" value={userSatisfaction} type="satisfaction" />
              <Gauge label="職員満足度" value={staffSatisfaction} type="staffSatisfaction" />
              <Gauge label="書類整備率" value={documentRate} type="doc" />
            </div>
          </div>
        </>
      )}

      {/* Screens */}
      {gameState === 'start' && (
        <div className="animate-fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <Avatar hp={100} gameState="start" />
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>サビ管<br/>シミュレーター</h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: 1.6 }}>
            あなたは新任のサービス管理責任者。<br/>
            次々と降りかかる難題に対し、<br/>
            事業所が潰れないように判断を下してください。<br/>
            <br/>
            ※正解はありません。あちらを立てればこちらが立ちません。
          </p>
          <button className="btn btn-primary" onClick={startGame}>着任する（ゲーム開始）</button>
        </div>
      )}

      {gameState === 'playing' && currentEvent && (
        <div className="animate-fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto', paddingBottom: '1rem' }}>
          <h2 className="title-text">{currentEvent.title}</h2>
          <p className="description-text">{currentEvent.description}</p>
          
          <div className="choices-container">
            {currentEvent.choices.map((choice, idx) => (
              <button 
                key={idx} 
                className="btn" 
                onClick={() => handleChoice(choice)}
              >
                {choice.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {gameState === 'result' && lastChoice && (
        <div className="animate-fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h2 className="title-text">結果</h2>
          <p className="description-text" style={{ marginBottom: '1.5rem' }}>{lastChoice.resultText}</p>
          
          <div style={{ marginBottom: '2rem', padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '12px' }}>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>パラメータ変化</h3>
            <ul style={{ listStyle: 'none', fontSize: '0.875rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {lastChoice.effects.hp !== 0 && <li>HP: {lastChoice.effects.hp > 0 ? '+' : ''}{lastChoice.effects.hp}</li>}
              {lastChoice.effects.userSatisfaction !== 0 && <li>利用者満足度: {lastChoice.effects.userSatisfaction > 0 ? '+' : ''}{lastChoice.effects.userSatisfaction}</li>}
              {lastChoice.effects.staffSatisfaction !== 0 && <li>職員満足度: {lastChoice.effects.staffSatisfaction > 0 ? '+' : ''}{lastChoice.effects.staffSatisfaction}</li>}
              {lastChoice.effects.documentRate !== 0 && <li>書類整備率: {lastChoice.effects.documentRate > 0 ? '+' : ''}{lastChoice.effects.documentRate}</li>}
            </ul>
          </div>

          <button className="btn btn-primary" onClick={nextDay}>翌日へ</button>
        </div>
      )}

      {gameState === 'gameover' && (
        <div className="animate-fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ marginBottom: '1rem' }}>
            <Avatar hp={0} gameState="gameover" />
          </div>
          <h1 style={{ fontSize: '2.5rem', color: 'var(--danger)', marginBottom: '1rem', fontWeight: 800 }}>GAME OVER</h1>
          <p style={{ fontSize: '1.125rem', marginBottom: '2rem', lineHeight: 1.6 }}>{gameOveReason}</p>
          <div style={{ width: '100%' }}>
            <button className="btn btn-primary" onClick={startGame}>最初からやり直す</button>
          </div>
        </div>
      )}

      {gameState === 'clear' && (
        <div className="animate-fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ marginBottom: '1rem' }}>
            <Avatar hp={hp} gameState="clear" />
          </div>
          <h1 style={{ fontSize: '2.5rem', color: 'var(--success)', marginBottom: '1rem', fontWeight: 800 }}>10日間生存！</h1>
          <p style={{ fontSize: '1.125rem', marginBottom: '1rem', lineHeight: 1.6 }}>
            あなたは無事に10日間の激務を乗り切りました！<br/>
            事業所は今日もなんとか回っています。
          </p>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.875rem' }}>
            （最終ステータス）<br/>
            HP: {hp} | 利用者満足度: {userSatisfaction} | 職員満足度: {staffSatisfaction} | 書類: {documentRate}
          </p>
          <div style={{ width: '100%' }}>
            <button className="btn btn-primary" onClick={startGame}>もう一度着任する</button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
