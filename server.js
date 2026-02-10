
/**
 * EXAMPLE BACKEND CODE (FOR REFERENCE)
 * This shows how you would implement the Node/Express backend
 * requested in the prompt.
 */
const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;
const DB_FILE = path.join(__dirname, 'messages.json');

// Middleware
app.use(cors());
app.use(express.json());

// Ensure the JSON DB file exists
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify([], null, 2));
}

// API Endpoints
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ 
      success: false, 
      message: 'Required fields are missing.' 
    });
  }

  const newMessage = {
    id: Date.now(),
    name,
    email,
    subject,
    message,
    timestamp: new Date().toISOString(),
  };

  try {
    const data = fs.readFileSync(DB_FILE, 'utf8');
    const messages = JSON.parse(data);
    messages.push(newMessage);
    fs.writeFileSync(DB_FILE, JSON.stringify(messages, null, 2));

    console.log(`New message received from: ${name}`);
    
    res.status(200).json({ 
      success: true, 
      message: 'Your message has been stored successfully!' 
    });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error while saving message.' 
    });
  }
});

app.get('/api/messages', (req, res) => {
  try {
    const data = fs.readFileSync(DB_FILE, 'utf8');
    res.json(JSON.parse(data));
  } catch (error) {
    res.status(500).json({ error: 'Failed to read messages.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
