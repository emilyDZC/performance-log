const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes

// Get all performances
app.get('/api/performances', async (req, res) => {
  try {
    const performances = await db.getAllPerformances();
    res.json(performances);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single performance
app.get('/api/performances/:id', async (req, res) => {
  try {
    const performance = await db.getPerformanceById(req.params.id);
    if (performance) {
      res.json(performance);
    } else {
      res.status(404).json({ error: 'Performance not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create performance
app.post('/api/performances', async (req, res) => {
  try {
    const result = await db.createPerformance(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update performance
app.put('/api/performances/:id', async (req, res) => {
  try {
    const result = await db.updatePerformance(req.params.id, req.body);
    if (result.changes > 0) {
      res.json({ message: 'Performance updated successfully' });
    } else {
      res.status(404).json({ error: 'Performance not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete performance
app.delete('/api/performances/:id', async (req, res) => {
  try {
    const result = await db.deletePerformance(req.params.id);
    if (result.changes > 0) {
      res.json({ message: 'Performance deleted successfully' });
    } else {
      res.status(404).json({ error: 'Performance not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});