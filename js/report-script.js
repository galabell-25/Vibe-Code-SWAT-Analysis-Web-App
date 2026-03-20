/**
 * Report Script
 * Handles communication with backend API, report generation, and display
 */

let swotData = null;

/**
 * Initialize the report page
 * Load SWOT data from localStorage and trigger report generation
 */
function initializeReport() {
  // Retrieve SWOT data from localStorage
  const storedData = localStorage.getItem('swotData');
  
  if (!storedData) {
    showError('No SWOT data found. Please complete the SWOT analysis first.');
    return;
  }

  try {
    swotData = JSON.parse(storedData);
    validateAndGenerate();
  } catch (e) {
    showError('Error loading SWOT data. Please start over.');
  }
}

/**
 * Validate SWOT data and trigger report generation
 */
function validateAndGenerate() {
  // Basic validation
  if (!swotData.problemTitle || !swotData.problemDescription ||
      !swotData.strengths || swotData.strengths.length === 0 ||
      !swotData.weaknesses || swotData.weaknesses.length === 0 ||
      !swotData.opportunities || swotData.opportunities.length === 0 ||
      !swotData.threats || swotData.threats.length === 0) {
    showError('Incomplete SWOT data. Please complete all fields.');
    return;
  }

  generateReport();
}

/**
 * Call backend API to generate report
 */
async function generateReport() {
  showLoading();

  try {
    // Send request to backend API
    const response = await fetch('http://localhost:3000/api/generate-report', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(swotData)
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      showError(data.message || 'Failed to generate report. Please try again.');
      return;
    }

    // Display the generated report
    displayReport(data.report);
  } catch (error) {
    console.error('Error calling API:', error);
    showError('Unable to connect to the server. Please check that the backend is running on port 3000.');
  }
}

/**
 * Display the report in the UI
 */
function displayReport(report) {
  // Problem Summary
  document.getElementById('problem-summary').textContent = report.problemSummary;

  // SWOT Snapshot
  document.getElementById('swot-snapshot').textContent = report.swotSnapshot;

  // Key Insights
  const insightsList = document.getElementById('key-insights');
  insightsList.innerHTML = '';
  report.keyInsights.forEach(insight => {
    const li = document.createElement('li');
    li.textContent = insight;
    insightsList.appendChild(li);
  });

  // Action Plan - Immediate
  displayActionList('immediate-actions', report.actionPlan.immediate);

  // Action Plan - Short-Term
  displayActionList('short-term-actions', report.actionPlan.shortTerm);

  // Action Plan - Long-Term
  displayActionList('long-term-actions', report.actionPlan.longTerm);

  // Priority Recommendation
  document.getElementById('priority-title').textContent = report.priorityRecommendation.title;
  document.getElementById('priority-description').textContent = report.priorityRecommendation.description;

  // Risks to Watch
  const risksList = document.getElementById('risks-list');
  risksList.innerHTML = '';
  report.risksToWatch.forEach(risk => {
    const li = document.createElement('li');
    li.textContent = risk;
    risksList.appendChild(li);
  });

  // Closing Note
  document.getElementById('closing-note').textContent = report.closingNote;

  // Show report, hide loading
  hideLoading();
  showReport();
}

/**
 * Display a list of action items
 */
function displayActionList(elementId, actions) {
  const container = document.getElementById(elementId);
  container.innerHTML = '';

  actions.forEach(action => {
    const actionDiv = document.createElement('div');
    actionDiv.className = 'action-item';
    
    actionDiv.innerHTML = `
      <h4>${action.title}</h4>
      <p>${action.description}</p>
      <div class="why-it-matters">
        <strong>Why it matters:</strong> ${action.whyItMatters}
      </div>
    `;
    
    container.appendChild(actionDiv);
  });
}

/**
 * Show loading state
 */
function showLoading() {
  document.getElementById('loading').classList.remove('hidden');
  document.getElementById('error').classList.add('hidden');
  document.getElementById('report-display').classList.add('hidden');
}

/**
 * Hide loading state
 */
function hideLoading() {
  document.getElementById('loading').classList.add('hidden');
}

/**
 * Show report display
 */
function showReport() {
  document.getElementById('report-display').classList.remove('hidden');
  document.getElementById('error').classList.add('hidden');
}

/**
 * Show error message
 */
function showError(message) {
  document.getElementById('error-text').textContent = message;
  document.getElementById('error').classList.remove('hidden');
  document.getElementById('loading').classList.add('hidden');
  document.getElementById('report-display').classList.add('hidden');
}

/**
 * Event listeners
 */
document.getElementById('retry-btn').addEventListener('click', () => {
  generateReport();
});

document.getElementById('edit-btn-error').addEventListener('click', () => {
  window.location.href = 'swot-input.html';
});

document.getElementById('edit-btn').addEventListener('click', () => {
  window.location.href = 'swot-input.html';
});

document.getElementById('edit-btn-footer').addEventListener('click', () => {
  window.location.href = 'swot-input.html';
});

document.getElementById('regenerate-btn').addEventListener('click', () => {
  generateReport();
});

document.getElementById('regenerate-btn-footer').addEventListener('click', () => {
  generateReport();
});

// Initialize when page loads
window.addEventListener('DOMContentLoaded', initializeReport);
