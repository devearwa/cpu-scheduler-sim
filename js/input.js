function getSelectedAlgorithm() {
    const select = document.getElementById("algorithm-select");
    return select ? select.value : "FCFS";
}

function renderInputForm() {
    const section = document.getElementById("input-section");

    section.innerHTML = `
        <h2>Process Input</h2>

        <div class="form-row">
            <div class="form-field">
                <label>Algorithm</label>
                <select id="algorithm-select">
                    <option value="FCFS">FCFS</option>
                    <option value="Priority">Priority (Non-Preemptive)</option>
                </select>
            </div>

            <div class="form-field">
                <label>Number of Processes</label>
                <input type="number" id="process-count" min="1" value="3">
            </div>
        </div>

        <p id="priority-note"></p>

        <div class="table-wrap">
            <table>
                <thead id="processes-head"></thead>
                <tbody id="processes-tbody"></tbody>
            </table>
        </div>
    `;

    document.getElementById("algorithm-select")
        .addEventListener("change", renderProcessInputs);

    document.getElementById("process-count")
        .addEventListener("input", renderProcessInputs);

    renderProcessInputs();
}

function renderProcessInputs() {
    const count = Number(document.getElementById("process-count").value);
    const body = document.getElementById("processes-tbody");
    const head = document.getElementById("processes-head");
    const isPriority = getSelectedAlgorithm() === "Priority";

    body.innerHTML = "";

    // Priority convention
    document.getElementById("priority-note").textContent = isPriority
        ? "Priority (Non-Preemptive): a LOWER number means HIGHER priority (1 = highest)."
        : "FCFS: processes run in order of Arrival Time.";

    head.innerHTML = `
        <tr>
            <th>PID</th>
            <th>AT</th>
            <th>BT</th>
            ${isPriority ? "<th>Priority</th>" : ""}
        </tr>
    `;

    if (!Number.isInteger(count) || count <= 0) return;

    for (let i = 0; i < count; i++) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td><input class="proc-pid" value="P${i + 1}"></td>
            <td><input type="number" class="proc-at" min="0" value="0"></td>
            <td><input type="number" class="proc-bt" min="1" value="1"></td>
            ${isPriority ? '<td><input type="number" class="proc-priority" value="1"></td>' : ""}
        `;

        body.appendChild(row);
    }
}

function getProcesses() {
    const rows = document.querySelectorAll("#processes-tbody tr");
    const processes = [];

    rows.forEach((row, index) => {
        const pid = row.querySelector(".proc-pid").value.trim();
        const at = row.querySelector(".proc-at").value;
        const bt = row.querySelector(".proc-bt").value;
        const priority = row.querySelector(".proc-priority")?.value;

        processes.push({
            pid: pid || `P${index + 1}`,
            at: at === "" ? NaN : Number(at),
            bt: bt === "" ? NaN : Number(bt),
            priority: priority == null || priority === "" ? NaN : Number(priority)
        });
    });

    return processes;
}

function validateProcesses(processes, algorithm = getSelectedAlgorithm()) {
    const errors = [];

    if (processes.length === 0) {
        errors.push("Enter at least one process.");
    }

    // Process names must be unique
    const seen = [];
    processes.forEach((p) => {
        if (seen.includes(p.pid)) {
            errors.push(`${p.pid}: this PID is used more than once.`);
        }
        seen.push(p.pid);
    });

    processes.forEach((p, index) => {
        const name = p.pid || `P${index + 1}`;

        if (!Number.isInteger(p.at) || p.at < 0) {
            errors.push(`${name}: Arrival Time must be a whole number (0 or greater).`);
        }

        if (!Number.isInteger(p.bt) || p.bt <= 0) {
            errors.push(`${name}: Burst Time must be a whole number greater than 0.`);
        }

        if (algorithm === "Priority" && !Number.isInteger(p.priority)) {
            errors.push(`${name}: Priority must be a whole number.`);
        }
    });

    return {
        valid: errors.length === 0,
        errors
    };
}

renderInputForm();