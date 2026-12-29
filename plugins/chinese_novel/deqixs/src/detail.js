load("config.js");
function meta(doc, name) {
    return doc.select("meta[property='" + name + "']").attr("content");
}
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var status = meta(doc, "og:novel:status");
    var cat = meta(doc, "og:novel:category");
    var genres = [];
    var mc = doc.select(".breadcrumb a[href*='/sort/']").first();
    if (mc) genres.push({ title: mc.text().trim(), input: clean(mc.attr("href")), script: "gen.js" });
    return Response.success({
        name: doc.select("h1.booktitle").text().trim() || meta(doc, "og:title"),
        cover: abs(meta(doc, "og:image")),
        host: BASE_URL,
        author: meta(doc, "og:novel:author"),
        description: meta(doc, "og:description") || doc.select(".bookintro").text(),
        detail: "类别: " + cat + "<br>状态: " + status + "<br>" + doc.select(".booktime").text(),
        ongoing: status.indexOf("完") < 0,
        genres: genres
    });
}
