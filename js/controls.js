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
        <div class="controls-container">

            <button type="button" id="run-btn" class="run-btn">Run Simulation</button>

            <label class="mode-switch">
                <input type="checkbox" id="step-mode" checked>
                <span class="slider"></span>
                <span>Step-by-Step Mode</span>
            </label>

            <div class="speed-box">
                <label for="speed-select">Auto speed:</label>
                <select id="speed-select" disabled>
                    <option value="1500">Slow</option>
                    <option value="1000" selected>Normal</option>
                    <option value="400">Fast</option>
                </select>
            </div>

        </div>

        <div class="controls-container step-row">

            <button type="button" id="back-btn" disabled>&#9664; Back</button>
            <button type="button" id="next-btn" disabled>Next &#9654;</button>
            <button type="button" id="auto-btn" disabled>Auto Play</button>
            <button type="button" id="reset-btn" disabled>Reset</button>

            <span id="step-info">Fill the table above, then press Run Simulation.</span>

        </div>

        <p id="error-msg" hidden></p>
    `;
}

// Enable or disable the buttons depending on the mode and the current step
function updateControlButtons() {

    const stepMode = document.getElementById("step-mode").checked;
    const hasRun = simulationSteps.length > 0;
    const lastStep = simulationSteps.length - 1;

    // Step-by-Step mode: Back and Next work, Auto Play is locked
    document.getElementById("back-btn").disabled = !hasRun || !stepMode || currentStepIndex === 0;
    document.getElementById("next-btn").disabled = !hasRun || !stepMode || currentStepIndex === lastStep;

    // Auto mode: Auto Play works, Back and Next are locked
    document.getElementById("auto-btn").disabled = !hasRun || stepMode;
    document.getElementById("speed-select").disabled = stepMode;

    document.getElementById("reset-btn").disabled = !hasRun;
}

// Create buttons when the page loads
createControlButtons();