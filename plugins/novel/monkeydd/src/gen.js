load("config.js");
function parseList(doc) {
    var data = [];
    var seen = {};
    doc.select(".card").forEach(function (e) {
        var a = e.select(".card-body a[href$='.html']").first();
        if (!a) return;
        var link = a.attr("href");
        if (seen[link]) return;
        seen[link] = 1;
        var img = e.select("img").first();
        data.push({
            name: e.select(".story-item-title").text(),
            link: link,
            cover: img ? (img.attr("data-src") || img.attr("src")) : "",
            description: e.select(".is-full").first() ? "FULL" : "",
            host: BASE_URL
        });
    });
    return data;
}
function execute(url, page) {
    if (!page) page = "1";
    var path = url.replace(BASE_URL, "");
    var sep = path.indexOf("?") >= 0 ? "&" : "?";
    var response = fetch(BASE_URL + path + sep + "page=" + page);
    if (!response.ok) return null;
    var doc = response.html();
    var data = parseList(doc);
    var next = doc.select(".pagination a[href$='page=" + (parseInt(page) + 1) + "']").first();
    return Response.success(data, next ? String(parseInt(page) + 1) : "");
}
