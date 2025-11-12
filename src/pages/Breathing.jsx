import { useState, useEffect } from 'react';
import './Breathing.css';

function Breathing() {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState('inhale');
  const [count, setCount] = useState(4);
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev === 1) {
          if (phase === 'inhale') {
            setPhase('hold');
            return 4;
          } else if (phase === 'hold') {
            setPhase('exhale');
            return 6;
          } else {
            setPhase('inhale');
            setCycles((c) => c + 1);
            return 4;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, phase]);

  const handleStart = () => {
    setIsActive(true);
    setPhase('inhale');
    setCount(4);
    setCycles(0);
  };

  const handleStop = () => {
    setIsActive(false);
    setPhase('inhale');
    setCount(4);
  };

  return (
    <div className="page breathing-page">
      <h1 className="page-title">Breathing Exercise</h1>
      
      <div className="breathing-container card">
        <div className={`breathing-circle ${isActive ? phase : ''}`}>
          <div className="breathing-inner">
            <div className="breathing-count">{count}</div>
            <div className="breathing-phase">
              {phase === 'inhale' && '🌬️ Breathe In'}
              {phase === 'hold' && '⏸️ Hold'}
              {phase === 'exhale' && '💨 Breathe Out'}
            </div>
          </div>
        </div>

        <div className="breathing-controls">
          {!isActive ? (
            <button className="btn btn-primary" onClick={handleStart}>
              Start Exercise
            </button>
          ) : (
            <button className="btn btn-secondary" onClick={handleStop}>
              Stop
            </button>
          )}
        </div>

        <div className="breathing-stats">
          <div className="stat-item">
            <div className="stat-value">{cycles}</div>
            <div className="stat-label">Cycles Completed</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{cycles * 14}s</div>
            <div className="stat-label">Time Practiced</div>
          </div>
        </div>
      </div>

      <div className="breathing-benefits card">
        <h2>Benefits of Breathing Exercises</h2>
        <div className="benefits-grid">
          <div className="benefit-item">
            <span className="benefit-icon">🧘</span>
            <p>Reduces stress and anxiety</p>
          </div>
          <div className="benefit-item">
            <span className="benefit-icon">💤</span>
            <p>Improves sleep quality</p>
          </div>
          <div className="benefit-item">
            <span className="benefit-icon">🧠</span>
            <p>Enhances focus and clarity</p>
          </div>
          <div className="benefit-item">
            <span className="benefit-icon">❤️</span>
            <p>Lowers blood pressure</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Breathing;
