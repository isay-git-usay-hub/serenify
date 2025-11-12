import { useState } from 'react';
import { FiHeart, FiRefreshCw } from 'react-icons/fi';
import './Affirmations.css';

const affirmations = [
  "You are worthy of love and respect.",
  "Every day is a fresh start.",
  "You have the power to create change.",
  "Your feelings are valid.",
  "You are stronger than you think.",
  "It's okay to take things one step at a time.",
  "You deserve peace and happiness.",
  "Your journey is unique and valuable.",
  "You are doing better than you realize.",
  "Self-care is not selfish.",
  "Progress, not perfection.",
  "You are enough, just as you are.",
  "Your mental health matters.",
  "It's okay to ask for help.",
  "You are capable of amazing things.",
  "Trust the process of your growth.",
  "You are not alone in this journey.",
  "Your story is still being written.",
  "Small steps lead to big changes.",
  "You have survived 100% of your worst days.",
];

const categories = {
  all: affirmations,
  motivation: [
    "You have the power to create change.",
    "You are stronger than you think.",
    "You are capable of amazing things.",
    "Progress, not perfection.",
    "Small steps lead to big changes.",
  ],
  selfLove: [
    "You are worthy of love and respect.",
    "You are enough, just as you are.",
    "Self-care is not selfish.",
    "Your feelings are valid.",
  ],
  growth: [
    "Every day is a fresh start.",
    "Your journey is unique and valuable.",
    "Trust the process of your growth.",
    "Your story is still being written.",
  ],
};

function Affirmations() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [favorites, setFavorites] = useState([]);
  const [category, setCategory] = useState('all');
  const [currentList, setCurrentList] = useState(affirmations);

  const getNewAffirmation = () => {
    const newIndex = Math.floor(Math.random() * currentList.length);
    setCurrentIndex(newIndex);
  };

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    setCurrentList(categories[cat]);
    setCurrentIndex(0);
  };

  const toggleFavorite = () => {
    const current = currentList[currentIndex];
    if (favorites.includes(current)) {
      setFavorites(favorites.filter(f => f !== current));
    } else {
      setFavorites([...favorites, current]);
    }
  };

  const isFavorite = favorites.includes(currentList[currentIndex]);

  return (
    <div className="page affirmations-page">
      <h1 className="page-title">Daily Affirmations</h1>
      
      <div className="category-selector">
        <button 
          className={`category-btn ${category === 'all' ? 'active' : ''}`}
          onClick={() => handleCategoryChange('all')}
        >
          All
        </button>
        <button 
          className={`category-btn ${category === 'motivation' ? 'active' : ''}`}
          onClick={() => handleCategoryChange('motivation')}
        >
          💪 Motivation
        </button>
        <button 
          className={`category-btn ${category === 'selfLove' ? 'active' : ''}`}
          onClick={() => handleCategoryChange('selfLove')}
        >
          💖 Self-Love
        </button>
        <button 
          className={`category-btn ${category === 'growth' ? 'active' : ''}`}
          onClick={() => handleCategoryChange('growth')}
        >
          🌱 Growth
        </button>
      </div>

      <div className="affirmation-display card">
        <div className="affirmation-text">
          "{currentList[currentIndex]}"
        </div>

        <div className="affirmation-actions">
          <button
            className="btn btn-primary"
            onClick={getNewAffirmation}
          >
            <FiRefreshCw /> New Affirmation
          </button>
          
          <button
            className={`favorite-btn ${isFavorite ? 'active' : ''}`}
            onClick={toggleFavorite}
          >
            <FiHeart fill={isFavorite ? '#ff6b9d' : 'none'} />
          </button>
        </div>
      </div>

      {favorites.length > 0 && (
        <div className="favorites-section">
          <h2>Your Favorites</h2>
          <div className="favorites-grid">
            {favorites.map((fav, index) => (
              <div key={index} className="favorite-card card">
                <FiHeart className="fav-icon" fill="#ff6b9d" />
                <p>"{fav}"</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Affirmations;
