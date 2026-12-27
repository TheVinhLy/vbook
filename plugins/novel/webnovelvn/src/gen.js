load("config.js");
function parseList(doc) {
    var data = [];
    doc.select("a.catx-card").forEach(function (a) {
        var img = a.select("img").first();
        var cover = img ? (img.attr("data-src") || img.attr("src")) : "";
        if (!cover) cover = a.select("meta[itemprop=image]").attr("content");
        var author = a.select("[data-att=author]").first();
        data.push({
            name: a.attr("title") || a.select(".catx-card__title").text(),
            link: a.attr("href"),
            cover: cover,
            description: author ? author.text() : "",
            host: BASE_URL
        });
    });
    return data;
}
function execute(url, page) {
    if (!page) page = "1";
    var path = url.replace(BASE_URL, "").replace(/\/+$/, "");
    var u = BASE_URL + path + "/" + (page === "1" ? "" : page + "/");
    var response = fetch(u);
    if (!response.ok) return null;
    var doc = response.html();
    var data = parseList(doc);
    var hasNext = doc.select(".chapters-pagination a[data-page=" + (parseInt(page) + 1) + "]").first();
    return Response.success(data, hasNext ? String(parseInt(page) + 1) : "");
}
