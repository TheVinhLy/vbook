load("config.js");
function execute(url) {
    var base = clean(url).replace(/\/[^\/]*\.html$/, "/");
    var response = get(BASE_URL + base + "xiaoshuo.html");
    if (!response.ok) return Response.error("HTTP " + response.status);
    var data = [];
    response.html().select("li a").forEach(function (a) {
        var h = a.attr("href");
        if (!h || !/^\d+\.html$/.test(h)) return;
        data.push({ name: a.text().trim(), url: base + h, host: BASE_URL });
    });
    return Response.success(data);
}
