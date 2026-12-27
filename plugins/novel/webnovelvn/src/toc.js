load("config.js");
function execute(url) {
    var response = get(url);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = [];
    doc.select("#chapterList a.chapter-item__link").forEach(function (a) {
        var t = a.attr("title") || "";
        var idx = a.select(".chapter-item__index").text();
        var name = "Chương " + idx + ": " + a.select(".chapter-item__title").text().trim();
        data.push({ name: name, url: a.attr("href"), host: BASE_URL });
    });
    return Response.success(data);
}
