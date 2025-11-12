import { FiUser, FiMail, FiEdit } from 'react-icons/fi';
import './About.css';

function About() {
  return (
    <div className="page about-page">
      <h1 className="page-title">About Serenify</h1>
      
      <div className="about-content card">
        <div className="about-icon">🌿</div>
        <h2>Your Personal Wellness Companion</h2>
        <p>
          Serenify is designed to help you cultivate mindfulness and emotional awareness 
          through simple daily practices. Track your moods, journal your thoughts, and 
          start each day with positive affirmations.
        </p>
        <p>
          Mental health is a journey, not a destination. We're here to support you 
          every step of the way with tools that are simple, beautiful, and effective.
        </p>
      </div>

      <div className="profile-card card">
        <div className="profile-header">
          <div className="profile-avatar">
            <FiUser size={40} />
          </div>
          <button className="edit-btn">
            <FiEdit />
          </button>
        </div>
        
        <h3>Welcome Back!</h3>
        <div className="profile-info">
          <div className="info-item">
            <FiUser />
            <span>Guest User</span>
          </div>
          <div className="info-item">
            <FiMail />
            <span>user@serenify.app</span>
          </div>
        </div>
        
        <div className="profile-stats">
          <div className="stat">
            <div className="stat-number">7</div>
            <div className="stat-label">Days Active</div>
          </div>
          <div className="stat">
            <div className="stat-number">12</div>
            <div className="stat-label">Journal Entries</div>
          </div>
          <div className="stat">
            <div className="stat-number">5</div>
            <div className="stat-label">Favorites</div>
          </div>
        </div>
      </div>

      <div className="features-list">
        <h2>Features</h2>
        <div className="feature-items">
          <div className="feature-item">
            <span className="feature-emoji">📊</span>
            <div>
              <h4>Mood Tracking</h4>
              <p>Monitor your emotional patterns over time</p>
            </div>
          </div>
          <div className="feature-item">
            <span className="feature-emoji">📝</span>
            <div>
              <h4>Private Journaling</h4>
              <p>Express yourself in a safe space</p>
            </div>
          </div>
          <div className="feature-item">
            <span className="feature-emoji">✨</span>
            <div>
              <h4>Daily Affirmations</h4>
              <p>Start your day with positivity</p>
            </div>
          </div>
          <div className="feature-item">
            <span className="feature-emoji">🌙</span>
            <div>
              <h4>Dark Mode</h4>
              <p>Easy on the eyes, day or night</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
