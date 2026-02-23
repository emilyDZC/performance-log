const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'performances.db');
const db = new sqlite3.Database(dbPath);

// Initialize database
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS performances (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      orchestra TEXT NOT NULL,
      venue TEXT NOT NULL,
      music TEXT NOT NULL,
      conductor TEXT NOT NULL,
      soloist TEXT,
      notes TEXT,
      date TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

// Get all performances
const getAllPerformances = () => {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM performances ORDER BY date DESC', (err, rows) => {
      if (err) reject(err);
      else {
        // Parse music JSON for each performance
        const performances = rows.map(row => ({
          ...row,
          music: JSON.parse(row.music)
        }));
        resolve(performances);
      }
    });
  });
};

// Get single performance
const getPerformanceById = (id) => {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM performances WHERE id = ?', [id], (err, row) => {
      if (err) reject(err);
      else if (row) {
        resolve({
          ...row,
          music: JSON.parse(row.music)
        });
      } else {
        resolve(null);
      }
    });
  });
};

// Create performance
const createPerformance = (performance) => {
  return new Promise((resolve, reject) => {
    const { orchestra, venue, music, conductor, soloist, notes, date } = performance;
    const musicJson = JSON.stringify(music);
    
    db.run(
      `INSERT INTO performances (orchestra, venue, music, conductor, soloist, notes, date) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [orchestra, venue, musicJson, conductor, soloist || null, notes || null, date],
      function(err) {
        if (err) reject(err);
        else resolve({ id: this.lastID });
      }
    );
  });
};

// Update performance
const updatePerformance = (id, performance) => {
  return new Promise((resolve, reject) => {
    const { orchestra, venue, music, conductor, soloist, notes, date } = performance;
    const musicJson = JSON.stringify(music);
    
    db.run(
      `UPDATE performances 
       SET orchestra = ?, venue = ?, music = ?, conductor = ?, soloist = ?, notes = ?, date = ?
       WHERE id = ?`,
      [orchestra, venue, musicJson, conductor, soloist || null, notes || null, date, id],
      function(err) {
        if (err) reject(err);
        else resolve({ changes: this.changes });
      }
    );
  });
};

// Delete performance
const deletePerformance = (id) => {
  return new Promise((resolve, reject) => {
    db.run('DELETE FROM performances WHERE id = ?', [id], function(err) {
      if (err) reject(err);
      else resolve({ changes: this.changes });
    });
  });
};

module.exports = {
  getAllPerformances,
  getPerformanceById,
  createPerformance,
  updatePerformance,
  deletePerformance
};