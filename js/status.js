//  Status panel: current time, running process, Ready Queue, Remaining Time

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

    // Show "Finished" when all processes are done
    let runningText = runningProcess;
    if (runningProcess === "IDLE" && completedProcesses.length === Object.keys(remainingTimes).length) {
        runningText = "Finished (all processes completed)";
    }

    // Display current time and running process
    let html = `
        <h2>Simulation Status</h2>

        <div class="status-card">
            <h3>Current Time</h3>
            <p>${currentTime} ms</p>
        </div>

        <div class="status-card">
            <h3>Currently Running Process</h3>
            <p>${runningText}</p>
        </div>

        <div class="status-card">
            <h3>Ready Queue</h3>
            <p>
                ${readyQueue.length > 0
                    ? readyQueue.join(" → ")
                    : "No processes waiting"}
            </p>
        </div>

        <div class="status-card">
            <h3>Remaining Time</h3>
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
            <tr>
                <td>${pid}</td>
                <td>${remainingTimes[pid]}</td>
                <td>${processStatus}</td>
            </tr>
        `;
    }

    html += `
            </table>
        </div>

        <div class="status-card">
            <h3>Completed Processes</h3>
            <p>
                ${completedProcesses.length > 0
                    ? completedProcesses.join(", ")
                    : "No completed processes yet"}
            </p>
        </div>
    `;

    // Update the status section
    statusSection.innerHTML = html;

    // Update the Gantt chart to match the current time
    updateGantt(currentTime);
}
