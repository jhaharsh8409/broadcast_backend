const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 3000;
const CHANNELS_FILE = path.join(__dirname, 'channels.json');

// Middleware
app.use(cors());
app.use(express.json());

// GET /api/channels - Returns all channels
app.get('/api/channels', async (req, res) => {
  try {
    const data = await fs.readFile(CHANNELS_FILE, 'utf8');
    const channels = JSON.parse(data);
    res.json(channels);
  } catch (error) {
    console.error('Error reading channels:', error);
    res.status(500).json({ error: 'Failed to read channels data' });
  }
});

// POST /api/channels/update - Updates channels data
app.post('/api/channels/update', async (req, res) => {
  try {
    const newChannels = req.body;
    
    // Validate that it's an array
    if (!Array.isArray(newChannels)) {
      return res.status(400).json({ error: 'Request body must be an array' });
    }
    
    // Write to file
    await fs.writeFile(CHANNELS_FILE, JSON.stringify(newChannels, null, 2), 'utf8');
    res.json({ message: 'Channels updated successfully', count: newChannels.length });
  } catch (error) {
    console.error('Error updating channels:', error);
    res.status(500).json({ error: 'Failed to update channels data' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Broadcast Backend API running on http://localhost:${PORT}`);
  console.log(`GET /api/channels - Fetch all channels`);
  console.log(`POST /api/channels/update - Update channels`);
});


