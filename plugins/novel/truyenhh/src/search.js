load("config.js");
function execute(key, page) {
    var response = get(BASE_URL + "/", { s: key });
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = [];
    doc.select(".sr-info").forEach(function (e) {
        var a = e.select(".sr-title a").first();
        if (!a) return;
        var item = e.parent();
        var img = item.select("img").first();
        data.push({
            name: a.text(),
            link: a.attr("href"),
            cover: img ? (img.attr("data-src") || img.attr("src")) : "",
            description: e.select(".sr-meta").text(),
            host: BASE_URL
        });
    });
    return Response.success(data);
}
