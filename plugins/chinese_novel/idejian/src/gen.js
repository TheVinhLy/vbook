load("config.js");
function run(url, page) {
    var n = parseInt(page || "1");
    var u = BASE_URL + clean(url);
    u += (u.indexOf("?") >= 0 ? "&" : "?") + "page=" + n;
    var response = get(u);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = [];
    doc.select("a.list_item").forEach(function (a) {
        var img = a.select("img").first();
        var nm = a.select(".book_name").first();
        var au = a.select(".book_author").first();
        data.push({
            name: nm ? nm.text().trim() : "",
            link: a.attr("href"),
            cover: img ? abs(img.attr("src")) : "",
            description: au ? au.text().trim() : "",
            host: BASE_URL
        });
    });
    var total = 0;
    var t = doc.select("[data-total]").first();
    if (t) total = parseInt(t.attr("data-total")) || 0;
    return Response.success(data, data.length > 0 && n < total ? String(n + 1) : "");
}
function execute(a, b) {
    try {
        return run(a, b);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
