 // Connects all modules and manages the simulation

console.log("CPU Scheduler Project is Running!");

// Variables used to control the simulation
let simulationSteps = [];
let currentStepIndex = 0;
let simulationResult = {};
let autoPlayTimer;
let autoPlaying = false;

// Run the selected scheduling algorithm
function runSimulation() {

    // Stop any previous auto-play
    stopAutoPlay();

    // Get process data and algorithm from the input module
    let processes = getProcesses();
    let selectedAlgorithm = getSelectedAlgorithm();
    const validation=validateProcesses(processes,selectedAlgorithm);
    const errorBox = document.getElementById("error-msg");

    if (!validation.valid){
        errorBox.innerHTML = validation.errors.join("<br>");
        errorBox.hidden = false;
        return;
    }

    errorBox.hidden = true;

    // Run the selected algorithm
    if (selectedAlgorithm === "FCFS") {
        simulationResult = runFCFS(processes);
    }
    else if (selectedAlgorithm === "Priority") {
        simulationResult = runPriority(processes);
    }

    // Save the simulation steps
    simulationSteps = simulationResult.simulationSteps;
    currentStepIndex = 0;

    // Display the Gantt Chart
    displayGanttChart(simulationResult.timeline);

    // Display the results
    displayResults(
        simulationResult.results,
        simulationResult.averages
    );

    // Display the first simulation step
    displayCurrentStep(simulationSteps[currentStepIndex]);

    // In Auto mode the simulation starts playing by itself
    if (!document.getElementById("step-mode").checked) {
        startAutoPlay();
    }
}

// Move to the next simulation step
function nextStep() {

    if (currentStepIndex < simulationSteps.length - 1) {
        currentStepIndex++;

        displayCurrentStep(simulationSteps[currentStepIndex]);
    }
}

// Move to the previous simulation step
function previousStep() {

    if (currentStepIndex > 0) {
        currentStepIndex--;

        displayCurrentStep(simulationSteps[currentStepIndex]);
    }
}

// Jump to a specific step (used when a Gantt cell is clicked)
function goToStep(index) {

    stopAutoPlay();

    if (index >= 0 && index < simulationSteps.length) {
        currentStepIndex = index;

        displayCurrentStep(simulationSteps[currentStepIndex]);
    }
}

// Start automatic simulation
function startAutoPlay() {

    // Stop any previous auto-play
    stopAutoPlay();

    // If the simulation already ended, start again from the beginning
    if (currentStepIndex >= simulationSteps.length - 1) {
        currentStepIndex = 0;
        displayCurrentStep(simulationSteps[currentStepIndex]);
    }

    autoPlaying = true;
    document.getElementById("auto-btn").textContent = "Pause";

    autoPlayTimer = setInterval(function () {

        if (currentStepIndex < simulationSteps.length - 1) {
            nextStep();
        }
        else {
            stopAutoPlay();
        }

    }, Number(document.getElementById("speed-select").value));
}

// Stop automatic simulation
function stopAutoPlay() {

    clearInterval(autoPlayTimer);
    autoPlaying = false;
    document.getElementById("auto-btn").textContent = "Auto Play";
}

// Auto Play button: play or pause
function toggleAutoPlay() {

    if (autoPlaying) {
        stopAutoPlay();
    }
    else {
        startAutoPlay();
    }
}

// Reset the simulation
function resetSimulation() {

    // Stop auto-play
    stopAutoPlay();

    // Return to the first step
    currentStepIndex = 0;

    if (simulationSteps.length > 0) {
        displayCurrentStep(simulationSteps[currentStepIndex]);
    }
}

// Connect the buttons to the simulation functions
document.getElementById("next-btn").addEventListener("click", nextStep);

document.getElementById("back-btn").addEventListener("click", previousStep);

document.getElementById("auto-btn").addEventListener("click", toggleAutoPlay);

// Switching the mode stops auto-play and updates the buttons
document.getElementById("step-mode").addEventListener("change", function () {
    stopAutoPlay();
    updateControlButtons();
});

document.getElementById("reset-btn").addEventListener("click", resetSimulation);

document.getElementById("run-btn").addEventListener("click", runSimulation);
