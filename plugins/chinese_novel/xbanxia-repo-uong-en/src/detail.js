load("config.js");
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var box = doc.select(".book-describe").first();
    if (!box) return Response.error("Không tìm thấy truyện");
    var name = box.select("h1").first().text().trim();
    var author = "", status = "", type = "";
    box.select("p").forEach(function (p) {
        var t = p.text();
        if (t.indexOf("作者") === 0) author = t.replace(/^作者[︰:：]?/, "").trim();
        else if (t.indexOf("狀態") === 0) status = t;
        else if (t.indexOf("類型") === 0) type = t.replace(/^類型[︰:：]?/, "").trim();
    });
    var img = doc.select(".book-img img").first();
    var cover = img ? img.attr("data-original") : "";
    if (cover && cover.indexOf("nocover") >= 0) cover = "";
    var desc = doc.select(".describe-html p").first();
    var d = desc ? desc.html() : "";
    var genres = [];
    if (type) genres.push({ title: type, input: "", script: "gen.js" });
    return Response.success({
        name: name,
        cover: abs(cover),
        host: BASE_URL,
        author: author,
        description: d,
        detail: "Tác giả: " + author + "<br>" + status,
        ongoing: status.indexOf("完") < 0,
        genres: []
    });
}
