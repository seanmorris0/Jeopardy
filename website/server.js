const express = require('express');
const app = express();

app.use(express.static('public'));

app.get('/api/categories', async (req, res) => {
  try {
    const response = await fetch('http://flask:5000/categories?limit=100');
    const data = await response.json();
    
    if (data.status === 'success' && data.data) {
      const categories = data.data.map(item => item.category).sort();
      res.json({ categories });
    } else {
      res.json({ categories: [] });
    }
  } catch (error) {
    res.status(500).json({ 
      error: error.message,
      categories: []
    });
  }
});

app.get('/api/clues', async (req, res) => {
  try {
    const { limit = 1, category, difficulty } = req.query;

    // Build query string for Flask API
    let flaskUrl = `http://flask:5000/clues/random?limit=${limit}`;
    
    if (category) {
      flaskUrl += `&category=${encodeURIComponent(category)}`;
    }
    
    if (difficulty) {
      flaskUrl += `&difficulty=${encodeURIComponent(difficulty)}`;
    }

    const response = await fetch(flaskUrl);
    const data = await response.json();
    
    res.json(data);
  } catch (error) {
    res.status(500).json({ 
      status: 'failure',
      error: error.message 
    });
  }
});

// Keep old endpoint for backward compatibility
app.get('/api/clue', async (req, res) => {
  try {
    const response = await fetch('http://flask:5000/clues/random?limit=1');
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ 
      status: 'failure',
      error: error.message 
    });
  }
});

app.listen(3000, () => {
  console.log('Website running on port 3000');
});
