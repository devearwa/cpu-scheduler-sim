// Gantt chart: one cell per time unit, filled step by step

// Colors for the processes (each process keeps its own color)
const ganttColors = ["#4f7cac", "#6aa84f", "#c27ba0", "#e69138", "#8e7cc3", "#45818e", "#cc4125", "#bf9000"];

// pid running at each time unit (index = time) and the color of each pid
let ganttUnits = [];
let ganttColorOf = {};

// Build the empty chart after pressing Run
function displayGanttChart(timeline) {

    const section = document.getElementById("gantt-section");

    // Give each process a color
    ganttColorOf = {};
    let colorIndex = 0;

    for (const block of timeline) {
        if (block.pid !== "IDLE" && ganttColorOf[block.pid] === undefined) {
            ganttColorOf[block.pid] = ganttColors[colorIndex % ganttColors.length];
            colorIndex++;
        }
    }

    // Turn the timeline into one entry per time unit
    ganttUnits = [];

    for (const block of timeline) {
        for (let t = block.start; t < block.end; t++) {
            ganttUnits.push(block.pid);
        }
    }

    let html = "<h2>Gantt Chart</h2>";
    html += "<p class='hint'>The chart fills as you move through the steps. Click any cell to jump to that time.</p>";
    html += "<div class='gantt-chart' id='gantt-chart'>";

    // One cell for each time unit with its start time below it
    for (let t = 0; t < ganttUnits.length; t++) {
        html += "<div class='gantt-cell' id='gantt-cell-" + t + "' onclick='goToStep(" + t + ")'>";
        html += "<div class='gantt-box'></div>";
        html += "<span class='gantt-time'>" + t + "</span>";
        html += "</div>";
    }

    // Final time at the end of the chart
    html += "<div class='gantt-cell gantt-final'><span class='gantt-time'>" + ganttUnits.length + "</span></div>";
    html += "</div>";

    section.innerHTML = html;

    // Start at time 0
    updateGantt(0);
}

// Update the chart for the current time: finished / running now / not yet
function updateGantt(time) {

    for (let t = 0; t < ganttUnits.length; t++) {

        const cell = document.getElementById("gantt-cell-" + t);
        const box = cell.firstChild;
        const pid = ganttUnits[t];

        cell.classList.remove("gantt-done", "gantt-current", "gantt-future");

        if (t > time) {
            // Not executed yet: empty cell
            cell.classList.add("gantt-future");
            box.textContent = "";
            box.style.background = "";
        }
        else {
            // Executed (or running now): show the process name and color
            cell.classList.add(t === time ? "gantt-current" : "gantt-done");
            box.textContent = pid;
            box.style.background = (pid === "IDLE") ? "#9aa5b1" : ganttColorOf[pid];
        }
    }

    // Keep the current cell in view (the last cell when the simulation ends)
    const visible = Math.min(time, ganttUnits.length - 1);
    document.getElementById("gantt-cell-" + visible)
        .scrollIntoView({ inline: "center", block: "nearest" });
}
