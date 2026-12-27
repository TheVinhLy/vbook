load("config.js");
function execute(url) {
    url = url.replace(/\/+$/, "") + "/";
    var response = get(url);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var genres = [];
    doc.select(".truyen-detail-genre a").forEach(function (a) {
        genres.push({ title: a.text(), input: a.attr("href").replace(BASE_URL, ""), script: "gen.js" });
    });
    var img = doc.select("img.wp-post-image").first();
    return Response.success({
        name: doc.select(".truyen-detail-info h1").text(),
        cover: img ? img.attr("src") : doc.select("meta[property=og:image]").attr("content"),
        host: BASE_URL,
        author: doc.select("a[href*='/tac-gia/']").first() ? doc.select("a[href*='/tac-gia/']").first().text() : "",
        description: doc.select("#truyen-intro-body").html(),
        detail: doc.select(".truyen-detail-meta").text(),
        ongoing: doc.select("a[href*='/tinh-trang/']").first() ? doc.select("a[href*='/tinh-trang/']").first().text().indexOf("Đang") >= 0 : true,
        genres: genres
    });
}
