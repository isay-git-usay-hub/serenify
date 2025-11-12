import { useState } from 'react';
import { FiSave, FiDownload } from 'react-icons/fi';
import './Journal.css';

function Journal() {
  const [entry, setEntry] = useState('');
  const [saved, setSaved] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [entries, setEntries] = useState([
    { id: 1, date: 'Nov 10, 2025', content: 'Today was a good day. I felt productive and accomplished my goals.', mood: '😊' },
    { id: 2, date: 'Nov 9, 2025', content: 'Feeling grateful for the small moments of peace throughout the day.', mood: '😌' },
    { id: 3, date: 'Nov 8, 2025', content: 'Had some challenges today, but I handled them with patience.', mood: '😐' },
  ]);

  const filteredEntries = entries.filter(e => 
    e.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSave = () => {
    if (entry.trim()) {
      const newEntry = {
        id: Date.now(),
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        content: entry,
        mood: '😊'
      };
      setEntries([newEntry, ...entries]);
      setSaved(true);
      setTimeout(() => {
        setSaved(false);
        setEntry('');
      }, 2000);
    }
  };

  const handleExport = () => {
    const text = entries.map(e => `${e.date}\n${e.content}\n\n`).join('---\n\n');
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'serenify-journal.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page journal-page">
      <h1 className="page-title">Your Journal</h1>
      
      <div className="journal-editor card">
        <h2>What's on your mind?</h2>
        <textarea
          className="journal-textarea"
          placeholder="Write your thoughts here..."
          value={entry}
          onChange={(e) => setEntry(e.target.value)}
        />
        <button
          className="btn btn-primary"
          onClick={handleSave}
        >
          <FiSave /> {saved ? '✓ Saved!' : 'Save Entry'}
        </button>
      </div>

      <div className="past-entries">
        <div className="entries-header">
          <h2>Past Entries ({entries.length})</h2>
          <div className="entries-actions">
            <input
              type="text"
              className="search-input"
              placeholder="🔍 Search entries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="btn btn-secondary export-btn" onClick={handleExport}>
              <FiDownload /> Export
            </button>
          </div>
        </div>
        <div className="entries-grid">
          {filteredEntries.length > 0 ? (
            filteredEntries.map((item) => (
              <div key={item.id} className="entry-card card">
                <div className="entry-header">
                  <div className="entry-date">📅 {item.date}</div>
                  <div className="entry-mood">{item.mood}</div>
                </div>
                <p className="entry-content">{item.content}</p>
              </div>
            ))
          ) : (
            <div className="no-results">
              <p>No entries found matching "{searchTerm}"</p>
            </div>
          )}
        </div>
      </div>
      
      {saved && (
        <div className="save-notification">
          ✨ Entry saved successfully!
        </div>
      )}
    </div>
  );
}

export default Journal;
