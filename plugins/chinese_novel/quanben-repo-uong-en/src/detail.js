load("config.js");
function meta(doc, name) {
    return doc.select("meta[property='" + name + "']").attr("content");
}
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var genres = [];
    doc.select(".breadcrumb a[href^='/c/']").forEach(function (a) {
        genres.push({ title: a.text().trim(), input: clean(a.attr("href")), script: "gen.js" });
    });
    var status = meta(doc, "og:novel:status");
    return Response.success({
        name: doc.select("h1").first().text().trim(),
        cover: abs(meta(doc, "og:image")),
        host: BASE_URL,
        author: meta(doc, "og:novel:author"),
        description: doc.select(".description").html(),
        detail: "类别: " + meta(doc, "og:novel:category") + "<br>状态: " + status,
        ongoing: status.indexOf("完结") < 0,
        genres: genres
    });
}
