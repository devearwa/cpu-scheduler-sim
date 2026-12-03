//  Results table and averages: displayResults(results, averages)

function displayResults(results, averages) {

    // Get the results section from the page
    let section = document.getElementById("results-section");

    // If there are no results, show a message and stop
    if (results.length === 0) {
        section.innerHTML = "<h2>Results</h2><p>No results yet.</p>";
        return;
    }

    // Check if the algorithm is Priority (to show the Priority column)
    let hasPriority = false;
    if (results[0].priority !== undefined) {
        hasPriority = true;
    }

    // Average boxes at the top of the page
    let summary = "<div class='summary'>";
    summary += "<div class='summary-card'><span>Average Waiting Time</span><strong>" + averages.wt.toFixed(2) + " ms</strong></div>";
    summary += "<div class='summary-card'><span>Average Turnaround Time</span><strong>" + averages.tat.toFixed(2) + " ms</strong></div>";
    summary += "<div class='summary-card'><span>Average Completion Time</span><strong>" + averages.ct.toFixed(2) + " ms</strong></div>";
    summary += "</div>";

    document.getElementById("summary-section").innerHTML = summary;

    // Details table below
    let html = "<h2>Process Details</h2>";

    // Write the table
    html += "<div class='table-wrap'>";
    html += "<table>";
    html += "<tr><th>PID</th><th>AT</th><th>BT</th>";

    if (hasPriority) {
        html += "<th>Priority</th>";
    }

    html += "<th>Start</th><th>CT</th><th>TAT</th><th>WT</th></tr>";

    // Write one row for each process
    for (let i = 0; i < results.length; i++) {
        let r = results[i];

        html += "<tr>";
        html += "<td>" + r.pid + "</td>";
        html += "<td>" + r.at + "</td>";
        html += "<td>" + r.bt + "</td>";

        if (hasPriority) {
            html += "<td>" + r.priority + "</td>";
        }

        html += "<td>" + r.startTime + "</td>";
        html += "<td>" + r.ct + "</td>";
        html += "<td>" + r.tat + "</td>";
        html += "<td>" + r.wt + "</td>";
        html += "</tr>";
    }

    // Write the average row
    let span = 4;
    if (hasPriority) {
        span = 5;
    }

    html += "<tr class='avg-row'>";
    html += "<td colspan='" + span + "'>Average</td>";
    html += "<td>" + averages.ct.toFixed(2) + "</td>";
    html += "<td>" + averages.tat.toFixed(2) + "</td>";
    html += "<td>" + averages.wt.toFixed(2) + "</td>";
    html += "</tr>";

    html += "</table>";
    html += "</div>";

    // Show the table on the page
    section.innerHTML = html;
}