/**
 * Builds a structured prompt for Gemini based on SWOT data
 * Returns a system instruction and user prompt separately for optimal results
 */

function buildPrompt(swotData) {
  const systemInstruction = `You are a strategic planning assistant helping generate beginner-friendly SWOT reports.

Your job is to analyze the user's problem and SWOT inputs and produce a clear, practical, and encouraging action report.

Requirements:
- write in plain language without jargon
- be specific and realistic
- do not invent facts beyond the user's inputs
- do not simply repeat the SWOT lists
- infer reasonable strategic connections between the problem and SWOT factors
- make the advice useful for a student, beginner, or non-expert audience
- return valid JSON only
- do not include markdown or code fences
- follow the required JSON schema exactly`;

  const userPrompt = `Generate a SWOT-based action report using the following input.

Problem Title: ${swotData.problemTitle}

Problem Description: ${swotData.problemDescription}

Organization Type: ${swotData.organizationType}

Desired Outcome: ${swotData.desiredOutcome}

Strengths:
${swotData.strengths.map(s => `- ${s}`).join('\n')}

Weaknesses:
${swotData.weaknesses.map(w => `- ${w}`).join('\n')}

Opportunities:
${swotData.opportunities.map(o => `- ${o}`).join('\n')}

Threats:
${swotData.threats.map(t => `- ${t}`).join('\n')}

Return a report with these requirements:
1. Write a short problemSummary (1-2 sentences).
2. Write a short swotSnapshot (2-3 sentences) that explains the strategic meaning of the SWOT without just repeating lists.
3. Generate exactly 3 keyInsights that show relationships between SWOT factors.
4. Generate:
   - 2 to 3 immediate actions
   - 2 to 3 short-term actions
   - 1 to 3 long-term actions
5. For every action step include:
   - title (short and clear)
   - description (1-2 sentences)
   - whyItMatters (1-2 sentences explaining impact)
   - basedOn (array of related SWOT items or problem details mentioned)
6. Identify the single highest-priority recommendation.
7. List 2 to 4 risksToWatch (realistic concerns for this situation).
8. End with a short encouraging closingNote (2-3 sentences).
9. Return ONLY valid JSON using this exact schema, no markdown or code fences:

{
  "problemSummary": "",
  "swotSnapshot": "",
  "keyInsights": ["", "", ""],
  "actionPlan": {
    "immediate": [
      {
        "title": "",
        "description": "",
        "whyItMatters": "",
        "basedOn": []
      }
    ],
    "shortTerm": [
      {
        "title": "",
        "description": "",
        "whyItMatters": "",
        "basedOn": []
      }
    ],
    "longTerm": [
      {
        "title": "",
        "description": "",
        "whyItMatters": "",
        "basedOn": []
      }
    ]
  },
  "priorityRecommendation": {
    "title": "",
    "description": ""
  },
  "risksToWatch": ["", ""],
  "closingNote": ""
}`;

  return { systemInstruction, userPrompt };
}

module.exports = { buildPrompt };
