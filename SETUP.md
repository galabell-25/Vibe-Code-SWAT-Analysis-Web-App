# SWOT Analysis Web App - Setup Guide

## Overview

This is a three-part SWOT Analysis educational web application:
- **Part 1**: Educational tutorial about SWOT analysis
- **Part 2**: Interactive SWOT input form
- **Part 3**: AI-powered SWOT report generator using Google Gemini API

## Project Structure

```
/
├── index.html              # Part 1: Educational Section
├── swot-input.html         # Part 2: Interactive Input
├── report.html             # Part 3: Report Display
├── css/
│   └── styles.css          # Shared styles
├── js/
│   ├── script.js           # Part 1 navigation
│   ├── input-script.js     # Part 2 form logic
│   └── report-script.js    # Part 3 API calls
└── server/                 # Node.js backend
    ├── app.js              # Main server file
    ├── package.json        # Dependencies
    ├── .env                # Environment variables
    ├── routes/
    │   └── report.js       # API endpoints
    ├── services/
    │   └── geminiService.js  # Gemini integration
    └── utils/
        ├── buildPrompt.js  # Prompt builder
        └── validateSwotInput.js  # Input validation
```

## Prerequisites

- Node.js (v14 or higher)
- Google Gemini API key (free tier available)
- npm or yarn

## Installation & Setup

### 1. Get a Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click "Create API Key"
3. Copy your API key

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Environment Variables

Edit `server/.env`:

```
GEMINI_API_KEY=your_actual_api_key_here
GEMINI_MODEL=gemini-2.0-flash
PORT=3000
```

Replace `your_actual_api_key_here` with your actual API key from Google AI Studio.

**Important**: Never commit the `.env` file to version control with a real API key.

### 4. Start the Backend Server

```bash
cd server
npm start
```

You should see:
```
SWOT Analysis Server running on http://localhost:3000
API endpoint: http://localhost:3000/api/generate-report
Using Gemini model: gemini-2.0-flash
```

### 5. Start the Frontend

In a separate terminal:

```bash
# From the root directory, serve static files
python3 -m http.server 8000
# or
npx http-server -p 8000 -c-1
```

Access the app at:
- Frontend: `http://localhost:8000`
- Backend API: `http://localhost:3000/api/generate-report`

## How It Works

### User Flow

1. User starts at **index.html** (Part 1 - Educational)
2. Clicks "Start My SWOT Analysis" → goes to **swot-input.html** (Part 2)
3. Fills in problem and SWOT data → clicks "Generate Report" → data saved to localStorage
4. Navigates to **report.html** (Part 3)
5. report.js retrieves SWOT data from localStorage
6. Sends data to backend API (`POST /api/generate-report`)
7. Backend validates data and calls Gemini API
8. Gemini generates structured JSON report
9. Frontend renders report with cards and sections

### Backend Data Flow

```
Frontend Browser
    ↓
POST /api/generate-report (JSON SWOT data)
    ↓
Backend: Validate input
    ↓
Backend: Build prompt
    ↓
Backend: Call Gemini API (API key kept secure)
    ↓
Gemini: Generate JSON report
    ↓
Backend: Parse & return JSON
    ↓
Frontend: Render report
```

## API Endpoint

**POST** `/api/generate-report`

### Request Body

```json
{
  "problemTitle": "string",
  "problemDescription": "string",
  "organizationType": "string",
  "desiredOutcome": "string",
  "strengths": ["string", "string"],
  "weaknesses": ["string", "string"],
  "opportunities": ["string", "string"],
  "threats": ["string", "string"]
}
```

### Response

```json
{
  "success": true,
  "report": {
    "problemSummary": "string",
    "swotSnapshot": "string",
    "keyInsights": ["string", "string", "string"],
    "actionPlan": {
      "immediate": [{...}],
      "shortTerm": [{...}],
      "longTerm": [{...}]
    },
    "priorityRecommendation": {
      "title": "string",
      "description": "string"
    },
    "risksToWatch": ["string"],
    "closingNote": "string"
  },
  "message": "Report generated successfully"
}
```

## Configuration

To change the Gemini model, edit `server/.env`:

```
GEMINI_MODEL=gemini-2.0-flash  # Change model name here
```

Available models:
- `gemini-2.0-flash` (recommended - fastest)
- `gemini-1.5-pro`
- `gemini-1.0-pro`

Check [Google Gemini Models](https://ai.google.dev/models) for current availability.

## Troubleshooting

### "Cannot connect to server"
- Ensure backend is running: `npm start` from `/server` directory
- Check backend is on port 3000
- Check CORS is enabled in app.js

### "API key error"
- Verify `.env` file has correct GEMINI_API_KEY
- API key should start with `AIza...`
- Restart backend after changing `.env`

### "Invalid JSON response"
- Check Gemini API is responding correctly
- Ensure GEMINI_MODEL is a valid model name
- Check network requests in browser DevTools

### "Validation failed"
- All SWOT fields must be filled (at least 1 item each)
- No empty strings in arrays
- Problem Title and Description are required

## Development Notes

### Modular Architecture

The backend is designed for easy provider swaps:

- **Gemini Service** (`services/geminiService.js`): Handles all API calls
- **Prompt Builder** (`utils/buildPrompt.js`): Constructs prompts
- **Validation** (`utils/validateSwotInput.js`): Validates input

To swap providers:
1. Replace the API call in `geminiService.js`
2. Keep the same return format
3. Update `.env` as needed

### Security

- **API Key Protection**: Stored only in backend environment variables
- **CORS Enabled**: Frontend can communicate with backend
- **Input Validation**: Backend validates all inputs twice
- **Error Handling**: Sensitive errors not exposed to client

### Future Enhancements

- Save reports to database
- User accounts & report history
- Export reports (PDF/Word)
- Different report formats
- Multilingual support
- More LLM providers (OpenAI, Anthropic)

## License

ISC

## Support

For issues with:
- **Frontend**: Check HTML/CSS/JS files
- **Backend**: Check console logs when running `npm start`
- **Gemini API**: Visit [Google AI Studio Help](https://support.google.com/ai-studio)
