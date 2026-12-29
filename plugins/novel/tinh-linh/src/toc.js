load("config.js");
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = [];
    var seen = {};
    doc.select(".tab-pane").forEach(function (p) {
        if (p.attr("id") === "tab-b1") return;
        p.select("a[href*='/chuong-']").forEach(function (a) {
            var h = clean(a.attr("href"));
            if (seen[h]) return;
            seen[h] = 1;
            data.push({ name: a.text(), url: h, host: BASE_URL });
        });
    });
    if (data.length === 0) {
        doc.select("a[href*='/chuong-']").forEach(function (a) {
            var h = clean(a.attr("href"));
            if (seen[h]) return;
            seen[h] = 1;
            data.push({ name: a.text(), url: h, host: BASE_URL });
        });
    }
    return Response.success(data);
}
