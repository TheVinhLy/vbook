load("config.js");
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var c = response.html().select("#content").first();
    if (!c) return Response.error("Không đọc được chương");
    c.select("script, style, iframe, a, #ad").remove();
    c.select("p").forEach(function (p) {
        if (/quanben\.io|全本小说网/.test(p.text()) && p.text().length < 60) p.remove();
    });
    return Response.success(c.html());
}
