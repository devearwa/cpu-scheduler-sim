//  Status panel: current time, running process, Ready Queue, Remaining Time

// Describe what changed in this step compared with the previous one
function describeStep(step, previous) {

    const events = [];

    // State of the previous step (empty before the first step)
    const prevRunning = previous ? previous.running : null;
    const prevDone = previous ? previous.completed : [];
    const prevKnown = previous
        ? previous.readyQueue.concat(previous.completed, [previous.running])
        : [];

    // Processes that finished
    for (const pid of step.completed) {
        if (!prevDone.includes(pid)) {
            events.push(pid + " finished");
        }
    }

    // Processes that arrived
    const nowKnown = step.readyQueue.concat(step.completed, [step.running]);
    for (const pid of nowKnown) {
        if (pid !== "IDLE" && !prevKnown.includes(pid)) {
            events.push(pid + " arrived");
        }
    }

    // CPU change
    if (step.running !== prevRunning) {
        if (step.running === "IDLE") {
            events.push("the CPU is idle");
        }
        else {
            events.push(step.running + " starts running");
        }
    }

    if (events.length === 0) {
        if (step.running === "IDLE") {
            return "the CPU is still idle";
        }
        return step.running + " keeps running";
    }

    return events.join(", ");
}

// Task 4: Display the current simulation status

function displayCurrentStep(step) {

    // Get the status section from HTML
    const statusSection = document.getElementById("status-section");

    // Make sure the section and step exist
    if (!statusSection || !step) {
        return;
    }

    // Get current simulation information
    const currentTime = step.time;
    const runningProcess = step.running;
    const readyQueue = step.readyQueue || [];
    const remainingTimes = step.remaining || {};
    const completedProcesses = step.completed || [];

    // The previous step is used to describe what changed
    const previousStep = currentStepIndex > 0 ? simulationSteps[currentStepIndex - 1] : null;
    const message = describeStep(step, previousStep);

    // Show "Finished" when all processes are done
    let runningText = runningProcess;
    if (runningProcess === "IDLE" && completedProcesses.length === Object.keys(remainingTimes).length) {
        runningText = "Finished";
    }

    // Display current time and running process
    let html = `
        <h2>Simulation Status</h2>

        <div class="step-banner">
            <strong>At ${currentTime} ms:</strong> ${message}
        </div>

        <div class="status-grid">

            <div class="status-card">
                <h3>Current Time</h3>
                <p>${currentTime} ms</p>
            </div>

            <div class="status-card">
                <h3>Running Process</h3>
                <p>${runningText}</p>
            </div>

            <div class="status-card">
                <h3>Ready Queue</h3>
                <p>
                    ${readyQueue.length > 0
                        ? readyQueue.map(pid => `<span class="chip">${pid}</span>`).join(" ")
                        : "Empty"}
                </p>
            </div>

            <div class="status-card wide">
                <h3>Remaining Time</h3>
                <div class="table-wrap">
                <table>
                    <tr>
                        <th>Process</th>
                        <th>Remaining Time</th>
                        <th>Status</th>
                    </tr>
    `;

    // Display remaining time for every process
    for (const pid in remainingTimes) {

        let processStatus = "Not Arrived";

        if (completedProcesses.includes(pid)) {
            processStatus = "Completed";
        }
        else if (runningProcess === pid) {
            processStatus = "Running";
        }
        else if (readyQueue.includes(pid)) {
            processStatus = "Ready";
        }

        html += `
                    <tr class="row-${processStatus.replace(" ", "-").toLowerCase()}">
                        <td>${pid}</td>
                        <td>${remainingTimes[pid]}</td>
                        <td>${processStatus}</td>
                    </tr>
        `;
    }

    html += `
                </table>
                </div>
            </div>

            <div class="status-card wide">
                <h3>Completed Processes</h3>
                <p>
                    ${completedProcesses.length > 0
                        ? completedProcesses.map(pid => `<span class="chip done">${pid}</span>`).join(" ")
                        : "None yet"}
                </p>
            </div>

        </div>
    `;

    // Update the status section
    statusSection.innerHTML = html;

    // Show the step number
    document.getElementById("step-info").textContent =
        "Step " + (currentStepIndex + 1) + " of " + simulationSteps.length;

    // Update the Gantt chart to match the current time
    updateGantt(currentTime);

    // Update which buttons are enabled
    updateControlButtons();
}
