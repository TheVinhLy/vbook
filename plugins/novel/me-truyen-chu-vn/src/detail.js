load("config.js");
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var info = doc.select(".book-info").first();
    var genres = [];
    var author = "";
    if (info) {
        info.select("a[href*='/the-loai/']").forEach(function (a) {
            genres.push({ title: a.text(), input: clean(a.attr("href")), script: "gen.js" });
        });
        var au = info.select("a[href*='/tac-gia/']").first();
        if (au) author = au.text();
    }
    var cover = doc.select("meta[property=og:image]").attr("content");
    var desc = doc.select(".intro").first() ? doc.select(".intro").first().html() : "";
    var txt = info ? info.text() : "";
    return Response.success({
        name: doc.select("h1").first().text(),
        cover: cover,
        host: BASE_URL,
        author: author,
        description: desc,
        detail: txt.substring(0, 160),
        ongoing: txt.indexOf("Hoàn thành") < 0 && txt.indexOf("Full") < 0,
        genres: genres
    });
}
