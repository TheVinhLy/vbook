load("config.js");
function meta(doc, name) {
    return doc.select("meta[property='" + name + "']").attr("content");
}
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var item = doc.select("div.item").first();
    var spans = item.select(".itemtxt p span");
    var status = spans.size() > 0 ? spans.get(0).text() : meta(doc, "og:novel:status");
    var author = meta(doc, "og:novel:author");
    if (!author) {
        item.select(".itemtxt p").forEach(function (p) {
            var t = p.text().trim();
            if (t.indexOf("作者") === 0) author = t.replace(/^作者[：:]?/, "").trim();
        });
    }
    var desc = "";
    doc.select("div.des").forEach(function (d) {
        var t = d.text().trim();
        if (!desc && t.length > 20) desc = d.html();
    });
    var img = item.select("img").first();
    return Response.success({
        name: doc.select("h1").first().text().replace(/最新章节$/, "").trim(),
        cover: img ? abs(img.attr("src")) : abs(meta(doc, "og:image")),
        host: BASE_URL,
        author: author,
        description: desc,
        detail: item.select(".itemtxt p").first().text().replace(/\s+/g, " ").trim(),
        ongoing: status.indexOf("完") < 0,
        genres: []
    });
}
