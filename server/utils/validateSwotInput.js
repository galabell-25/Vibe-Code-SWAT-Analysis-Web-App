/**
 * Validates SWOT input data from the frontend
 * Ensures all required fields are present and properly formatted
 */

function validateSwotInput(data) {
  const errors = [];

  // Check required string fields
  if (!data.problemTitle || data.problemTitle.trim() === '') {
    errors.push('Problem Title is required');
  }

  if (!data.problemDescription || data.problemDescription.trim() === '') {
    errors.push('Problem Description is required');
  }

  // Check arrays have at least one item
  if (!Array.isArray(data.strengths) || data.strengths.length === 0) {
    errors.push('At least one Strength is required');
  }

  if (!Array.isArray(data.weaknesses) || data.weaknesses.length === 0) {
    errors.push('At least one Weakness is required');
  }

  if (!Array.isArray(data.opportunities) || data.opportunities.length === 0) {
    errors.push('At least one Opportunity is required');
  }

  if (!Array.isArray(data.threats) || data.threats.length === 0) {
    errors.push('At least one Threat is required');
  }

  // Filter out empty strings from arrays
  const filterEmptyStrings = (arr) => arr.filter(item => item && item.trim() !== '');

  if (errors.length > 0) {
    return {
      valid: false,
      errors
    };
  }

  // Return cleaned data
  return {
    valid: true,
    data: {
      problemTitle: data.problemTitle.trim(),
      problemDescription: data.problemDescription.trim(),
      organizationType: data.organizationType || 'Not specified',
      desiredOutcome: data.desiredOutcome || 'Not specified',
      strengths: filterEmptyStrings(data.strengths),
      weaknesses: filterEmptyStrings(data.weaknesses),
      opportunities: filterEmptyStrings(data.opportunities),
      threats: filterEmptyStrings(data.threats)
    }
  };
}

module.exports = { validateSwotInput };
