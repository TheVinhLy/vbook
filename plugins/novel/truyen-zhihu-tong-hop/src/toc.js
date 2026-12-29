load("config.js");
function execute(url) {
    var response = get(url);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = [];
    doc.select(".chapter-grid a.chapter-item").forEach(function (a) {
        data.push({ name: a.select(".chapter-item-name").text(), url: clean(a.attr("href")), host: BASE_URL });
    });
    data.reverse();
    return Response.success(data);
}
