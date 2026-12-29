load("config.js");
function execute(url) {
    var m = String(url).match(/(?:txt|read)\/(\d+)/);
    if (!m) return Response.error("URL không hợp lệ");
    var id = m[1];
    var response = get(BASE_URL + "/read/" + id + "/");
    if (!response.ok) return Response.error("HTTP " + response.status);
    var data = [];
    response.html().select("ul.chapter-list a").forEach(function (a) {
        var h = a.attr("href");
        if (!h || h.indexOf("/read/" + id + "/") !== 0 || !/\d+\.html$/.test(h)) return;
        data.push({ name: a.text().trim(), url: h, host: BASE_URL });
    });
    return Response.success(data);
}
