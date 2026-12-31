require('dotenv').config({ path: '.env.local', quiet: true });
require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();
app.use(express.json({ limit: '24kb' }));
app.post('/api/send-email', require('./api/send-email'));
app.use(express.static(path.join(__dirname, 'build')));
app.get(['/', '/contact', '/projects', '/about'], (req, res) =>
  res.sendFile(path.join(__dirname, 'build/index.html')));
app.listen(process.env.PORT || 3001, '127.0.0.1');
