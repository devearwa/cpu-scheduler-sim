 // Scheduling algorithms and simulation steps

 // FCFS

function runFCFS(processes) {

    // Copy the processes so the original list is not changed
    const sortedProcesses = [];

    for (const process of processes) {
        sortedProcesses.push(process);
    }

    // Sort the processes by Arrival Time
    sortedProcesses.sort(function (a, b) {
        return a.at - b.at;
    });

    // Prepare the current time and the result lists
    let currentTime = 0;

    const results = [];
    const timeline = [];

    // Run the processes in order
    for (const process of sortedProcesses) {

        // Find the start time of the process
        let startTime = currentTime;

        if (process.at > currentTime) {
            startTime = process.at;
        }

        // Record IDLE if the CPU is waiting
        if (startTime > currentTime) {
            timeline.push({
                pid: "IDLE",
                start: currentTime,
                end: startTime
            });
        }

        // Calculate the process times
        const completionTime = startTime + process.bt;
        const turnaroundTime = completionTime - process.at;
        const waitingTime = turnaroundTime - process.bt;

        // Save the process results
        results.push({
            pid: process.pid,
            at: process.at,
            bt: process.bt,
            startTime: startTime,
            ct: completionTime,
            tat: turnaroundTime,
            wt: waitingTime
        });

        // Record the running period of the process
        timeline.push({
            pid: process.pid,
            start: startTime,
            end: completionTime
        });

        // Update the time after the process finishes
        currentTime = completionTime;
    }

    // Add up the values to calculate the averages
    let totalCT = 0;
    let totalTAT = 0;
    let totalWT = 0;

    for (const result of results) {
        totalCT = totalCT + result.ct;
        totalTAT = totalTAT + result.tat;
        totalWT = totalWT + result.wt;
    }

    // Calculate the averages once after the loop ends
    let averageCT = 0;
    let averageTAT = 0;
    let averageWT = 0;

    if (results.length > 0) {
        averageCT = totalCT / results.length;
        averageTAT = totalTAT / results.length;
        averageWT = totalWT / results.length;
    }

    const averages = {
        ct: averageCT,
        tat: averageTAT,
        wt: averageWT
    };

    // Connect FCFS to the simulation steps
    const simulationSteps = createSimulationSteps(
        processes,
        timeline,
        results,
        "FCFS"
    );

    // Return the data to the other parts of the project
    return {
        timeline: timeline,
        simulationSteps: simulationSteps,
        results: results,
        averages: averages
    };
}


// PRIORITY

function runPriority(processes) {

    // Copy the processes so we can remove them after they run
    const remainingProcesses = [];

    for (const process of processes) {
        remainingProcesses.push(process);
    }

    let currentTime = 0;

    const results = [];
    const timeline = [];

    // Continue until all processes are finished
    while (remainingProcesses.length > 0) {

        // Build the list of processes that have arrived
        const availableProcesses = [];

        for (const process of remainingProcesses) {
            if (process.at <= currentTime) {
                availableProcesses.push(process);
            }
        }

        // Record IDLE if no process is ready
        if (availableProcesses.length === 0) {

            // Find the nearest arrival time
            let nextArrival = remainingProcesses[0].at;

            for (const process of remainingProcesses) {
                if (process.at < nextArrival) {
                    nextArrival = process.at;
                }
            }

            timeline.push({
                pid: "IDLE",
                start: currentTime,
                end: nextArrival
            });

            currentTime = nextArrival;
        }

        else {

            // Choose the process with the highest priority
            // A smaller number means a higher priority
            let selectedProcess = availableProcesses[0];

            for (const process of availableProcesses) {

                if (process.priority < selectedProcess.priority) {
                    selectedProcess = process;
                }

                // If priorities are equal, choose the earliest arrival
                else if (process.priority === selectedProcess.priority) {

                    if (process.at < selectedProcess.at) {
                        selectedProcess = process;
                    }
                }
            }

            // Calculate the process times
            const startTime = currentTime;
            const completionTime = startTime + selectedProcess.bt;
            const turnaroundTime = completionTime - selectedProcess.at;
            const waitingTime = turnaroundTime - selectedProcess.bt;

            // Save the process results
            results.push({
                pid: selectedProcess.pid,
                at: selectedProcess.at,
                bt: selectedProcess.bt,
                priority: selectedProcess.priority,
                startTime: startTime,
                ct: completionTime,
                tat: turnaroundTime,
                wt: waitingTime
            });

            // Record the running period of the process
            timeline.push({
                pid: selectedProcess.pid,
                start: startTime,
                end: completionTime
            });

            // Update the time after the process finishes
            currentTime = completionTime;

            // Remove the process after it finishes
            let completedIndex = -1;

            for (let i = 0; i < remainingProcesses.length; i++) {

                if (remainingProcesses[i].pid === selectedProcess.pid) {
                    completedIndex = i;
                    break;
                }
            }

            if (completedIndex !== -1) {
                remainingProcesses.splice(completedIndex, 1);
            }
        }
    }

    // Add up the values to calculate the averages
    let totalCT = 0;
    let totalTAT = 0;
    let totalWT = 0;

    for (const result of results) {
        totalCT = totalCT + result.ct;
        totalTAT = totalTAT + result.tat;
        totalWT = totalWT + result.wt;
    }

    // Calculate the averages once after the loop ends
    let averageCT = 0;
    let averageTAT = 0;
    let averageWT = 0;

    if (results.length > 0) {
        averageCT = totalCT / results.length;
        averageTAT = totalTAT / results.length;
        averageWT = totalWT / results.length;
    }

    const averages = {
        ct: averageCT,
        tat: averageTAT,
        wt: averageWT
    };

    // Connect Priority to the simulation steps
    const simulationSteps = createSimulationSteps(
        processes,
        timeline,
        results,
        "Priority"
    );

    // Return the data to the other parts of the project
    return {
        timeline: timeline,
        simulationSteps: simulationSteps,
        results: results,
        averages: averages
    };
}


// SIMULATION STEPS

function createSimulationSteps(processes, timeline, results, algorithm) {

    // Prepare the steps list and the remaining times
    const simulationSteps = [];
    const remaining = {};

    // Give each process its burst time as the starting value
    for (const process of processes) {
        remaining[process.pid] = process.bt;
    }

    // Find the last time in the simulation
    let totalTime = 0;

    if (timeline.length > 0) {
        totalTime = timeline[timeline.length - 1].end;
    }

    // Record the CPU state at every time unit
    for (let time = 0; time <= totalTime; time++) {

        // Find the period that contains the current time
        let currentInterval = null;

        for (const interval of timeline) {

            if (time >= interval.start && time < interval.end) {
                currentInterval = interval;
                break;
            }
        }

        // Find the current process or IDLE
        let running = "IDLE";

        if (currentInterval !== null) {
            running = currentInterval.pid;
        }

        // Find the processes that have finished
        const completed = [];

        for (const result of results) {

            if (result.ct <= time) {
                completed.push(result.pid);
            }
        }

        // Find the processes that have arrived and are waiting
        const readyProcesses = [];

        for (const process of processes) {

            let isCompleted = false;

            // Check whether the process has finished
            for (const pid of completed) {

                if (pid === process.pid) {
                    isCompleted = true;
                }
            }

            // Add the process to the Ready Queue if it is waiting
            if (
                process.at <= time &&
                isCompleted === false &&
                process.pid !== running
            ) {
                readyProcesses.push(process);
            }
        }

        // Sort the Ready Queue according to the algorithm
        if (algorithm === "FCFS") {

            readyProcesses.sort(function (a, b) {
                return a.at - b.at;
            });
        }

        else {

            readyProcesses.sort(function (a, b) {

                if (a.priority !== b.priority) {
                    return a.priority - b.priority;
                }

                return a.at - b.at;
            });
        }

        // Prepare the process names in the Ready Queue
        const readyQueue = [];

        for (const process of readyProcesses) {
            readyQueue.push(process.pid);
        }

        // Copy the remaining times to save the state of this step
        const remainingCopy = {};

        for (const pid in remaining) {
            remainingCopy[pid] = remaining[pid];
        }

        // Copy the list of completed processes
        const completedCopy = [];

        for (const pid of completed) {
            completedCopy.push(pid);
        }

        // Save the simulation state at the current time
        simulationSteps.push({
            time: time,
            running: running,
            readyQueue: readyQueue,
            remaining: remainingCopy,
            completed: completedCopy
        });

        // Decrease the remaining time of the running process
        if (running !== "IDLE") {
            remaining[running] = remaining[running] - 1;
        }
    }

    // Return all the simulation steps
    return simulationSteps;
}
