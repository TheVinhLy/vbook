load("config.js");
function meta(doc, name) {
    return doc.select("meta[property='" + name + "']").attr("content");
}
function execute(url) {
    var m = clean(url).match(/\/(?:novelbooks|read)\/(\d+)/);
    if (!m) return Response.error("Link truyện không hợp lệ");
    var response = get(BASE_URL + "/novelbooks/" + m[1]);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var st = response.text().match(/狀態[:：]\s*([^<\s]+)/);
    var status = st ? st[1] : "";
    var genres = [];
    var catid = doc.select("meta[name=catid]").attr("content");
    var cat = meta(doc, "og:novel:category");
    if (catid && cat) genres.push({ title: cat, input: "/booklists/" + catid + "/", script: "gen.js" });
    return Response.success({
        name: meta(doc, "og:title"),
        cover: abs(meta(doc, "og:image")),
        host: BASE_URL,
        author: meta(doc, "og:novel:author"),
        description: meta(doc, "og:description").replace(/^\+*/, ""),
        detail: "類別: " + cat + "<br>狀態: " + status + "<br>更新: " + meta(doc, "og:novel:update_time"),
        ongoing: status.indexOf("完") < 0,
        genres: genres
    });
}
