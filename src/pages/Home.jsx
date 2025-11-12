import { Link } from 'react-router-dom';
import { FiSmile, FiBook, FiHeart, FiWind, FiTrendingUp, FiUser } from 'react-icons/fi';
import './Home.css';

function Home() {
  return (
    <div className="page home-page">
      <div className="hero">
        <h1 className="hero-title">Your daily space for calm and reflection 🌿</h1>
        <p className="hero-subtitle">Take a moment to check in with yourself</p>
        
        <div className="hero-actions">
          <Link to="/mood">
            <button className="btn btn-primary">
              <FiSmile /> Log Mood
            </button>
          </Link>
          <Link to="/journal">
            <button className="btn btn-primary">
              <FiBook /> Write Journal
            </button>
          </Link>
          <Link to="/breathing">
            <button className="btn btn-primary">
              <FiWind /> Breathe
            </button>
          </Link>
        </div>
      </div>

      <div className="quick-stats card">
        <h2>Your Progress Today</h2>
        <div className="stats-grid">
          <div className="stat-box">
            <div className="stat-icon">🎯</div>
            <div className="stat-number">7</div>
            <div className="stat-text">Day Streak</div>
          </div>
          <div className="stat-box">
            <div className="stat-icon">📝</div>
            <div className="stat-number">23</div>
            <div className="stat-text">Total Entries</div>
          </div>
          <div className="stat-box">
            <div className="stat-icon">😊</div>
            <div className="stat-number">4.2</div>
            <div className="stat-text">Avg Mood</div>
          </div>
        </div>
      </div>

      <div className="features">
        <Link to="/mood" className="feature-link">
          <div className="feature-card">
            <div className="feature-icon">😊</div>
            <h3>Track Your Mood</h3>
            <p>Monitor your emotional journey with simple daily check-ins</p>
          </div>
        </Link>

        <Link to="/journal" className="feature-link">
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Journal Freely</h3>
            <p>Express your thoughts in a safe, private space</p>
          </div>
        </Link>

        <Link to="/affirmations" className="feature-link">
          <div className="feature-card">
            <div className="feature-icon">✨</div>
            <h3>Daily Affirmations</h3>
            <p>Start each day with positive, uplifting messages</p>
          </div>
        </Link>

        <Link to="/breathing" className="feature-link">
          <div className="feature-card">
            <div className="feature-icon">🌬️</div>
            <h3>Breathing Exercises</h3>
            <p>Calm your mind with guided breathing techniques</p>
          </div>
        </Link>

        <Link to="/insights" className="feature-link">
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>View Insights</h3>
            <p>Understand your patterns with detailed analytics</p>
          </div>
        </Link>

        <Link to="/about" className="feature-link">
          <div className="feature-card">
            <div className="feature-icon">👤</div>
            <h3>Your Profile</h3>
            <p>Manage your account and preferences</p>
          </div>
        </Link>
      </div>

      <div className="daily-quote card">
        <div className="quote-icon">💭</div>
        <p className="quote-text">"The greatest glory in living lies not in never falling, but in rising every time we fall."</p>
        <p className="quote-author">- Nelson Mandela</p>
      </div>
    </div>
  );
}

export default Home;
