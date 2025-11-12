import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './MoodTracker.css';

const moods = [
  { emoji: '😊', label: 'Happy', color: '#ffd89b' },
  { emoji: '😌', label: 'Calm', color: '#a8d8ea' },
  { emoji: '😐', label: 'Neutral', color: '#c9c9c9' },
  { emoji: '😔', label: 'Sad', color: '#b8b8ff' },
  { emoji: '😰', label: 'Anxious', color: '#ffb3ba' },
];

const dummyData = [
  { date: 'Mon', mood: 'Happy' },
  { date: 'Tue', mood: 'Calm' },
  { date: 'Wed', mood: 'Neutral' },
  { date: 'Thu', mood: 'Happy' },
  { date: 'Fri', mood: 'Calm' },
  { date: 'Sat', mood: 'Happy' },
  { date: 'Sun', mood: 'Anxious' },
];

function MoodTracker() {
  const [selectedMood, setSelectedMood] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [note, setNote] = useState('');

  const handleSaveMood = () => {
    if (selectedMood) {
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setSelectedMood(null);
        setNote('');
      }, 2000);
    }
  };

  return (
    <div className="page mood-page"
      style={{ background: selectedMood ? `linear-gradient(135deg, ${selectedMood.color}22, transparent)` : '' }}
    >
      <h1 className="page-title">How are you feeling today?</h1>
      
      <div className="mood-selector">
        {moods.map((mood) => (
          <div
            key={mood.label}
            className={`mood-option ${selectedMood?.label === mood.label ? 'selected' : ''}`}
            onClick={() => setSelectedMood(mood)}
          >
            <div className="mood-emoji">{mood.emoji}</div>
            <div className="mood-label">{mood.label}</div>
          </div>
        ))}
      </div>

      {selectedMood && (
        <div className="mood-note-section">
          <textarea
            className="mood-note"
            placeholder="Add a note about how you're feeling... (optional)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <button
            className="btn btn-primary save-btn"
            onClick={handleSaveMood}
          >
            Save Mood
          </button>
        </div>
      )}

      <AnimatePresence>
        {showSuccess && (
          <motion.div
            className="success-message"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            ✨ Mood saved successfully!
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mood-chart card">
        <h2>Your Week at a Glance</h2>
        <div className="chart">
          {dummyData.map((day) => (
            <div key={day.date} className="chart-bar">
              <div className="bar-emoji">
                {moods.find(m => m.label === day.mood)?.emoji}
              </div>
              <div className="bar-label">{day.date}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MoodTracker;
