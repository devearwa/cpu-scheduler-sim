//  Results table and averages: displayResults(results, averages)

function displayResults(results, averages) {

    // نجيب مكان النتائج من الصفحة
    let section = document.getElementById("results-section");

    // لو ما فيه نتائج نكتب رسالة ونوقف
    if (results.length === 0) {
        section.innerHTML = "<h2>Results</h2><p>No results yet.</p>";
        return;
    }

    // نشوف هل الخوارزمية Priority (عشان نعرض عمود الأولوية)
    let hasPriority = false;
    if (results[0].priority !== undefined) {
        hasPriority = true;
    }

    // نبدأ نكتب الجدول: العنوان ورأس الجدول
    let html = "<h2>Results</h2>";
    html += "<table>";
    html += "<tr><th>PID</th><th>AT</th><th>BT</th>";

    if (hasPriority) {
        html += "<th>Priority</th>";
    }

    html += "<th>Start</th><th>CT</th><th>TAT</th><th>WT</th></tr>";

    // نكتب صف لكل عملية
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

    // نكتب صف المتوسطات 
    let span = 4;
    if (hasPriority) {
        span = 5;
    }

    html += "<tr>";
    html += "<td colspan='" + span + "'>Average</td>";
    html += "<td>" + averages.ct.toFixed(2) + "</td>";
    html += "<td>" + averages.tat.toFixed(2) + "</td>";
    html += "<td>" + averages.wt.toFixed(2) + "</td>";
    html += "</tr>";

    html += "</table>";

    // نعرض الجدول في الصفحة
    section.innerHTML = html;
}