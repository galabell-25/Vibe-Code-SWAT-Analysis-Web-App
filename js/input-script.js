let currentStep = 1;
const totalSteps = 5;

let swotData = {
    problemTitle: '',
    problemDescription: '',
    organizationType: '',
    desiredOutcome: '',
    strengths: [],
    weaknesses: [],
    opportunities: [],
    threats: []
};

function showStep(stepNumber) {
    // Hide all steps
    document.querySelectorAll('.screen').forEach(step => {
        step.classList.remove('active');
    });
    // Show current step
    document.getElementById(`step${stepNumber}`).classList.add('active');

    // Update progress
    document.querySelectorAll('.step').forEach((step, index) => {
        if (index + 1 <= stepNumber) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });

    // Update buttons
    document.getElementById('back-btn').disabled = stepNumber === 1;
    if (stepNumber === totalSteps) {
        document.getElementById('next-btn').style.display = 'none';
    } else {
        document.getElementById('next-btn').style.display = 'inline-block';
    }

    // Load data into form
    loadStepData(stepNumber);
}

function loadStepData(step) {
    if (step === 1) {
        document.getElementById('problemTitle').value = swotData.problemTitle;
        document.getElementById('problemDescription').value = swotData.problemDescription;
        document.getElementById('organizationType').value = swotData.organizationType;
        document.getElementById('desiredOutcome').value = swotData.desiredOutcome;
    } else if (step === 2) {
        renderList('strengths');
    } else if (step === 3) {
        renderList('weaknesses');
    } else if (step === 4) {
        renderList('opportunities');
    } else if (step === 5) {
        renderList('threats');
        updateReview();
    }
}

function saveStepData(step) {
    if (step === 1) {
        swotData.problemTitle = document.getElementById('problemTitle').value;
        swotData.problemDescription = document.getElementById('problemDescription').value;
        swotData.organizationType = document.getElementById('organizationType').value;
        swotData.desiredOutcome = document.getElementById('desiredOutcome').value;
    }
}

function renderList(type) {
    const list = document.getElementById(`${type}-list`);
    list.innerHTML = '';
    swotData[type].forEach((item, index) => {
        const li = document.createElement('li');
        const input = document.createElement('input');
        input.type = 'text';
        input.value = item;
        input.addEventListener('input', (e) => {
            swotData[type][index] = e.target.value;
        });
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.className = 'remove-btn';
        removeBtn.addEventListener('click', () => {
            swotData[type].splice(index, 1);
            renderList(type);
        });
        li.appendChild(input);
        li.appendChild(removeBtn);
        list.appendChild(li);
    });
}

function addItem(type) {
    swotData[type].push('');
    renderList(type);
}

function updateReview() {
    document.getElementById('review-title').textContent = swotData.problemTitle || 'Not provided';
    document.getElementById('review-description').textContent = swotData.problemDescription || 'Not provided';
    document.getElementById('review-type').textContent = swotData.organizationType || 'Not provided';
    document.getElementById('review-outcome').textContent = swotData.desiredOutcome || 'Not provided';

    ['strengths', 'weaknesses', 'opportunities', 'threats'].forEach(type => {
        const ul = document.getElementById(`review-${type}`);
        ul.innerHTML = '';
        swotData[type].forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            ul.appendChild(li);
        });
    });

    document.getElementById('review').classList.remove('hidden');
}

function validateStep(step) {
    if (step === 1) {
        return swotData.problemTitle.trim() && swotData.problemDescription.trim();
    } else if (step === 2) {
        return swotData.strengths.length > 0 && swotData.strengths.every(s => s.trim());
    } else if (step === 3) {
        return swotData.weaknesses.length > 0 && swotData.weaknesses.every(w => w.trim());
    } else if (step === 4) {
        return swotData.opportunities.length > 0 && swotData.opportunities.every(o => o.trim());
    } else if (step === 5) {
        return swotData.threats.length > 0 && swotData.threats.every(t => t.trim());
    }
    return true;
}

document.getElementById('next-btn').addEventListener('click', () => {
    saveStepData(currentStep);
    if (validateStep(currentStep)) {
        if (currentStep < totalSteps) {
            currentStep++;
            showStep(currentStep);
        }
    } else {
        alert('Please fill in all required fields.');
    }
});

document.getElementById('back-btn').addEventListener('click', () => {
    saveStepData(currentStep);
    if (currentStep > 1) {
        currentStep--;
        showStep(currentStep);
    }
});

document.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-btn')) {
        const type = e.target.dataset.type;
        addItem(type);
    }
});

document.getElementById('generate-report').addEventListener('click', () => {
    // Save SWOT data to localStorage
    localStorage.setItem('swotData', JSON.stringify(swotData));
    
    // Navigate to report page
    window.location.href = 'report.html';
});

// Initialize
showStep(currentStep);