let currentScreen = 1;
const totalScreens = 5;

function showScreen(screenNumber) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    // Show current screen
    document.getElementById(`screen${screenNumber}`).classList.add('active');

    // Update progress
    document.querySelectorAll('.step').forEach((step, index) => {
        if (index + 1 <= screenNumber) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });

    // Update buttons
    document.getElementById('back-btn').disabled = screenNumber === 1;
    if (screenNumber === totalScreens) {
        document.getElementById('next-btn').style.display = 'none';
    } else {
        document.getElementById('next-btn').style.display = 'inline-block';
    }
}

document.getElementById('next-btn').addEventListener('click', () => {
    if (currentScreen < totalScreens) {
        currentScreen++;
        showScreen(currentScreen);
    }
});

document.getElementById('back-btn').addEventListener('click', () => {
    if (currentScreen > 1) {
        currentScreen--;
        showScreen(currentScreen);
    }
});

document.getElementById('start-swot').addEventListener('click', () => {
    // Placeholder for linking to interactive tool
    alert('Starting SWOT Analysis... (This would link to the interactive tool)');
});

// Initialize
showScreen(currentScreen);