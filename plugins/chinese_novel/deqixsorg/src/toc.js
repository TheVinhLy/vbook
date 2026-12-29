load("config.js");
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var data = [];
    response.html().select("#list a").forEach(function (a) {
        var h = clean(a.attr("href"));
        if (!/^\/\d+\/\d+\.html$/.test(h)) return;
        data.push({ name: a.text().trim(), url: h, host: BASE_URL });
    });
    return Response.success(data);
}
