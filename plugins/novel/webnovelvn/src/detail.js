load("config.js");
function execute(url) {
    url = url.replace(/\/+$/, "") + "/";
    var response = get(url);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var genres = [];
    doc.select(".book-detail a[href*='webnovel.vn/']").forEach(function (a) {
        var h = a.attr("href");
        if (/webnovel\.vn\/(tien-hiep|ngon-tinh|kiem-hiep|xuyen-khong|dien-van|do-thi|quan-truong|co-dai|sach-hay)\/$/.test(h))
            genres.push({ title: a.text(), input: h.replace(BASE_URL, ""), script: "gen.js" });
    });
    return Response.success({
        name: doc.select("h1").first().text(),
        cover: doc.select("meta[property=og:image]").attr("content"),
        host: BASE_URL,
        author: doc.select(".book-detail__author a").text(),
        description: doc.select(".book-detail__summary").html(),
        ongoing: doc.select(".status__text").text().indexOf("Hoàn") < 0,
        genres: genres
    });
}
