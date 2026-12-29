load("config.js");
function execute(url) {
    var u = BASE_URL + clean(url).replace(/\/[^\/]*\.html$/, "/");
    var response = get(u);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var name = doc.select("h1").first().text().trim();
    var top = doc.select("div.top").first();
    var img = top.select("img").first();
    var author = "", type = "", status = "";
    top.select("p").forEach(function (p) {
        var t = p.text();
        if (t.indexOf("作者") === 0) author = t.replace(/^作者[:：]?\s*/, "");
        else if (t.indexOf("类别") === 0) type = t.replace(/^类别[:：]?\s*/, "");
        else if (t.indexOf("状态") === 0) status = t.replace(/^状态[:：]?\s*/, "");
    });
    var d = doc.select("div.description p").first();
    return Response.success({
        name: name,
        cover: img ? img.attr("src") : "",
        host: BASE_URL,
        author: author,
        description: d ? d.html() : "",
        detail: "Tác giả: " + author + "<br>Thể loại: " + type + "<br>Tình trạng: " + status,
        ongoing: status.indexOf("完") < 0,
        genres: []
    });
}
