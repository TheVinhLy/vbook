load("config.js");
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = [];
    var seen = {};
    doc.select(".volume-list").forEach(function (v) {
        var vt = v.select(".sect-title").first() ? v.select(".sect-title").first().text() : "";
        v.select("ul.list-chapters li").forEach(function (li) {
            var a = li.select("a").first();
            if (!a) return;
            var h = clean(a.attr("href"));
            if (seen[h]) return;
            seen[h] = 1;
            var n = li.select(".chapter-name").first() ? li.select(".chapter-name").first().text() : a.text();
            data.push({ name: n, url: h, host: BASE_URL });
        });
    });
    return Response.success(data);
}
