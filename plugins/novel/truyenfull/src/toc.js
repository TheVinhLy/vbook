load("config.js");
function execute(url) {
    var response = get(url.replace(/#.*$/, ""));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = [];
    doc.select("#list-chapter ul.list-chapter li a").forEach(function (a) {
        var t = a.attr("title") || a.text();
        var i = t.lastIndexOf(" - ");
        data.push({ name: i >= 0 ? t.substring(i + 3) : t, url: clean(a.attr("href")), host: BASE_URL });
    });
    return Response.success(data);
}
