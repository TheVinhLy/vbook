load("config.js");
function execute(url) {
    var m = clean(url).match(/\/(?:novelbooks|read)\/(\d+)/);
    if (!m) return Response.error("Link truyện không hợp lệ");
    var response = get(BASE_URL + "/novelbooks/" + m[1]);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var data = [];
    response.html().select("li.col-6 a").forEach(function (a) {
        var h = clean(a.attr("href"));
        var c = h.match(/\/read\/(\d+)\/\?(\d+)/);
        if (!c) return;
        data.push({ name: a.text().trim(), url: "/read/" + c[1] + "/?" + c[2], host: BASE_URL });
    });
    return Response.success(data);
}
