/**
 * Report Routes
 * Handles API endpoints for SWOT report generation
 */

const express = require('express');
const router = express.Router();
const { generateSwotReport } = require('../services/geminiService');
const { validateSwotInput } = require('../utils/validateSwotInput');

/**
 * POST /api/generate-report
 * Generates a SWOT report based on user input
 * 
 * Request body:
 * {
 *   problemTitle: string
 *   problemDescription: string
 *   organizationType: string
 *   desiredOutcome: string
 *   strengths: string[]
 *   weaknesses: string[]
 *   opportunities: string[]
 *   threats: string[]
 * }
 */
router.post('/generate-report', async (req, res) => {
  try {
    // Validate input data
    const validation = validateSwotInput(req.body);
    
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        errors: validation.errors,
        message: 'Input validation failed'
      });
    }

    // Generate the report using Gemini
    const report = await generateSwotReport(validation.data);

    // Return the generated report
    res.status(200).json({
      success: true,
      report: report,
      message: 'Report generated successfully'
    });

  } catch (error) {
    console.error('Error in /api/generate-report:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to generate report. Please try again.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

module.exports = router;
