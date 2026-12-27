load("config.js");
function parseList(doc) {
    var data = [];
    doc.select(".truyen-col").forEach(function (e) {
        var a = e.select("h3 a").first();
        if (!a) return;
        var img = e.select("img").first();
        data.push({
            name: a.text(),
            link: a.attr("href"),
            cover: img ? (img.attr("data-src") || img.attr("src")) : "",
            description: e.select(".cover-chap").text(),
            host: BASE_URL
        });
    });
    return data;
}
function execute(url, page) {
    if (!page) page = "1";
    var path = url.replace(BASE_URL, "");
    var q = "";
    var qi = path.indexOf("?");
    if (qi >= 0) { q = path.substring(qi); path = path.substring(0, qi); }
    path = path.replace(/\/+$/, "") + "/";
    var u = BASE_URL + path + (page === "1" ? "" : "page/" + page + "/") + q;
    var response = get(u);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var next = doc.select("a.page-numbers.next, a.page-numbers[href*='/page/" + (parseInt(page) + 1) + "/']").first();
    return Response.success(parseList(doc), next ? String(parseInt(page) + 1) : "");
}
