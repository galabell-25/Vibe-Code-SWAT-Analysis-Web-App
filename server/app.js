/**
 * SWOT Analysis Web App - Backend Server
 * 
 * This server provides:
 * - API endpoints for report generation
 * - Gemini API integration (securely on the backend)
 * - SWOT data validation
 * 
 * The frontend communicates with this server instead of calling Gemini directly,
 * ensuring the API key is never exposed to the browser.
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const reportRoutes = require('./routes/report');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from the parent directory (frontend files)
app.use(express.static(path.join(__dirname, '..')));

// API Routes
app.use('/api', reportRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Server is running' });
});

// Root route - serve index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`SWOT Analysis Server running on http://localhost:${PORT}`);
  console.log(`API endpoint: http://localhost:${PORT}/api/generate-report`);
  console.log(`Using Gemini model: ${process.env.GEMINI_MODEL || 'gemini-2.0-flash'}`);
});
