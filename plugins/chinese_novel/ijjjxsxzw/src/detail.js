load("config.js");
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var h1 = doc.select(".jie h1").first();
    if (!h1) return Response.error("Không tìm thấy truyện");
    var img = doc.select(".pic img").first();
    var author = "", type = "", status = "";
    doc.select(".jie span").forEach(function (s) {
        var t = s.text();
        if (t.indexOf("作者") === 0) author = t.replace(/^作者[：:]?\s*/, "");
        else if (t.indexOf("类别") === 0) type = t.replace(/^类别[：:]?\s*/, "");
        else if (t.indexOf("进度") === 0) status = t.replace(/^进度[：:]?\s*/, "");
    });
    var intro = doc.select(".intro").first();
    return Response.success({
        name: h1.text().trim(),
        cover: img ? abs(img.attr("src")) : "",
        host: BASE_URL,
        author: author,
        description: intro ? intro.text().trim() : "",
        detail: "Tác giả: " + author + "<br>Thể loại: " + type + "<br>Tình trạng: " + status,
        ongoing: status.indexOf("完") < 0,
        genres: []
    });
}
