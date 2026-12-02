// رسم مخطط Gantt: displayGanttChart(timeline) و updateGantt(time)

// ألوان العمليات (كل عملية تاخذ لون ثابت)
const ganttColors = ["#4f7cac", "#6aa84f", "#c27ba0", "#e69138", "#8e7cc3", "#45818e", "#cc4125", "#bf9000"];

// نحفظ الـ timeline عشان نستخدمه في updateGantt
let ganttTimeline = [];

// نرسم المخطط كامل مرة وحدة بعد الضغط على Run
function displayGanttChart(timeline) {

    ganttTimeline = timeline;

    const section = document.getElementById("gantt-section");

    // نعطي كل عملية لون
    const colors = {};
    let colorIndex = 0;

    for (const block of timeline) {
        if (block.pid !== "IDLE" && colors[block.pid] === undefined) {
            colors[block.pid] = ganttColors[colorIndex % ganttColors.length];
            colorIndex++;
        }
    }

    let html = "<h2>Gantt Chart</h2>";
    html += "<div class='gantt-chart'>";

    // نرسم مربع لكل فترة في الـ timeline
    for (let i = 0; i < timeline.length; i++) {
        const block = timeline[i];
        const duration = block.end - block.start;

        // عرض المربع يتناسب مع مدة التنفيذ
        html += "<div class='gantt-block' style='flex:" + duration + "'>";

        if (block.pid === "IDLE") {
            html += "<div class='gantt-box gantt-idle' id='gantt-box-" + i + "'>IDLE</div>";
        }
        else {
            html += "<div class='gantt-box' id='gantt-box-" + i + "' style='background:" + colors[block.pid] + "'>" + block.pid + "</div>";
        }

        // وقت البداية تحت المربع
        html += "<span class='gantt-time'>" + block.start + "</span>";

        // وقت النهاية يظهر مع آخر مربع فقط
        if (i === timeline.length - 1) {
            html += "<span class='gantt-time gantt-end'>" + block.end + "</span>";
        }

        html += "</div>";
    }

    html += "</div>";
    section.innerHTML = html;

    // نلون المربعات حسب الوقت الحالي (بداية المحاكاة = 0)
    updateGantt(0);
}

// نحدث المخطط مع كل خطوة: المنتهي / الحالي / اللي لسا ما بدأ
function updateGantt(time) {

    let i = 0;

    while (document.getElementById("gantt-box-" + i) !== null) {

        const box = document.getElementById("gantt-box-" + i);
        const block = ganttTimeline[i];

        box.classList.remove("gantt-done", "gantt-current", "gantt-future");

        if (block.end <= time) {
            box.classList.add("gantt-done");
        }
        else if (block.start <= time) {
            box.classList.add("gantt-current");
        }
        else {
            box.classList.add("gantt-future");
        }

        i++;
    }
}
