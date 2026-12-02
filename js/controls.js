// Control buttons: Next, Back, Auto-play, Reset

// Task 4: Create simulation control buttons

function createControlButtons() {

    // Get the controls section from HTML
    const controlsSection =
        document.getElementById("controls-section");

    if (!controlsSection) {
        return;
    }

    // Create the control buttons
    controlsSection.innerHTML = `
        <h2>Simulation Controls</h2>

        <div class="controls-container">

            <button type="button" id="run-btn">
                Run Simulation
            </button>

            <button type="button" id="back-btn">
                Back
            </button>

            <button type="button" id="next-btn">
                Next
            </button>

            <button type="button" id="auto-btn">
                Auto Play
            </button>

            <button type="button" id="reset-btn">
                Reset
            </button>

        </div>
    `;
}

// Create buttons when the page loads
createControlButtons();