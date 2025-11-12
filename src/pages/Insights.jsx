import { useState } from 'react';
import { FiTrendingUp, FiCalendar, FiSmile, FiTarget } from 'react-icons/fi';
import './Insights.css';

function Insights() {
  const [timeRange, setTimeRange] = useState('week');

  const moodData = {
    week: { happy: 4, calm: 2, neutral: 1, sad: 0, anxious: 0 },
    month: { happy: 15, calm: 8, neutral: 4, sad: 2, anxious: 1 },
  };

  const currentData = moodData[timeRange];
  const total = Object.values(currentData).reduce((a, b) => a + b, 0);
  const dominant = Object.entries(currentData).sort((a, b) => b[1] - a[1])[0];

  const streakDays = 7;
  const totalEntries = 23;
  const avgMoodScore = 4.2;

  return (
    <div className="page insights-page">
      <h1 className="page-title">Your Insights</h1>

      <div className="time-selector">
        <button 
          className={`time-btn ${timeRange === 'week' ? 'active' : ''}`}
          onClick={() => setTimeRange('week')}
        >
          This Week
        </button>
        <button 
          className={`time-btn ${timeRange === 'month' ? 'active' : ''}`}
          onClick={() => setTimeRange('month')}
        >
          This Month
        </button>
      </div>

      <div className="insights-grid">
        <div className="insight-card card">
          <div className="insight-icon">
            <FiTrendingUp />
          </div>
          <div className="insight-content">
            <div className="insight-value">{streakDays} days</div>
            <div className="insight-label">Current Streak</div>
          </div>
        </div>

        <div className="insight-card card">
          <div className="insight-icon">
            <FiCalendar />
          </div>
          <div className="insight-content">
            <div className="insight-value">{totalEntries}</div>
            <div className="insight-label">Total Entries</div>
          </div>
        </div>

        <div className="insight-card card">
          <div className="insight-icon">
            <FiSmile />
          </div>
          <div className="insight-content">
            <div className="insight-value">{avgMoodScore}/5</div>
            <div className="insight-label">Avg Mood Score</div>
          </div>
        </div>

        <div className="insight-card card">
          <div className="insight-icon">
            <FiTarget />
          </div>
          <div className="insight-content">
            <div className="insight-value">{dominant[0]}</div>
            <div className="insight-label">Most Common Mood</div>
          </div>
        </div>
      </div>

      <div className="mood-breakdown card">
        <h2>Mood Breakdown</h2>
        <div className="mood-bars">
          {Object.entries(currentData).map(([mood, count]) => {
            const percentage = total > 0 ? (count / total) * 100 : 0;
            return (
              <div key={mood} className="mood-bar-item">
                <div className="mood-bar-header">
                  <span className="mood-bar-label">{mood}</span>
                  <span className="mood-bar-count">{count} times</span>
                </div>
                <div className="mood-bar-track">
                  <div 
                    className={`mood-bar-fill mood-${mood.toLowerCase()}`}
                    style={{ width: `${percentage}%` }}
                  >
                    <span className="mood-bar-percentage">{Math.round(percentage)}%</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="insights-summary card">
        <h2>Summary</h2>
        <div className="summary-content">
          <p className="summary-text">
            🎉 Great job! You've been consistent with tracking your mood for <strong>{streakDays} days</strong> in a row.
          </p>
          <p className="summary-text">
            📊 Your most common mood this {timeRange} has been <strong>{dominant[0]}</strong>, 
            appearing {dominant[1]} times.
          </p>
          <p className="summary-text">
            💪 Keep up the great work! Regular check-ins help you understand your emotional patterns better.
          </p>
        </div>
      </div>

      <div className="tips-section card">
        <h2>Tips for Better Mental Health</h2>
        <div className="tips-grid">
          <div className="tip-item">
            <span className="tip-number">1</span>
            <p>Practice gratitude daily - write down 3 things you're thankful for</p>
          </div>
          <div className="tip-item">
            <span className="tip-number">2</span>
            <p>Get 7-9 hours of quality sleep each night</p>
          </div>
          <div className="tip-item">
            <span className="tip-number">3</span>
            <p>Exercise for at least 30 minutes, 3-4 times per week</p>
          </div>
          <div className="tip-item">
            <span className="tip-number">4</span>
            <p>Connect with friends and family regularly</p>
          </div>
          <div className="tip-item">
            <span className="tip-number">5</span>
            <p>Take breaks from social media and screens</p>
          </div>
          <div className="tip-item">
            <span className="tip-number">6</span>
            <p>Practice mindfulness or meditation for 10 minutes daily</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Insights;
