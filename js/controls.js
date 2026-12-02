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

            <div class="step-buttons">
                <button type="button" id="back-btn" disabled>&#9664; Back</button>
                <button type="button" id="next-btn" disabled>Next &#9654;</button>
                <button type="button" id="auto-btn" disabled>Auto Play</button>
                <button type="button" id="reset-btn" disabled>Reset</button>
            </div>

            <div class="speed-box">
                <label for="speed-select">Speed:</label>
                <select id="speed-select">
                    <option value="1500">Slow</option>
                    <option value="1000" selected>Normal</option>
                    <option value="400">Fast</option>
                </select>
            </div>

        </div>

        <p id="step-info">Fill the table above, then press Run Simulation.</p>
    `;
}

// Create buttons when the page loads
createControlButtons();