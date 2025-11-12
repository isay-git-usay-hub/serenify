import { Link } from 'react-router-dom';
import { useState } from 'react';
import { FiMenu, FiX, FiMoon, FiSun } from 'react-icons/fi';
import './Navbar.css';

function Navbar({ darkMode, setDarkMode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          Serenify 🌿
        </Link>
        
        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/mood" className="nav-link" onClick={() => setIsOpen(false)}>Mood</Link>
          <Link to="/journal" className="nav-link" onClick={() => setIsOpen(false)}>Journal</Link>
          <Link to="/affirmations" className="nav-link" onClick={() => setIsOpen(false)}>Affirmations</Link>
          <Link to="/breathing" className="nav-link" onClick={() => setIsOpen(false)}>Breathe</Link>
          <Link to="/insights" className="nav-link" onClick={() => setIsOpen(false)}>Insights</Link>
          <Link to="/about" className="nav-link" onClick={() => setIsOpen(false)}>About</Link>
        </div>

        <div className="nav-actions">
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>
          <button className="nav-toggle" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
