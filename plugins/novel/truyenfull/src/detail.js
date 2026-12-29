load("config.js");
function execute(url) {
    url = BASE_URL + clean(url).replace(/\/+$/, "") + "/";
    var response = get(url);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var info = doc.select(".info");
    var genres = [];
    info.select("a[href*='/the-loai/']").forEach(function (a) {
        genres.push({ title: a.text(), input: clean(a.attr("href")), script: "gen.js" });
    });
    var txt = info.text();
    return Response.success({
        name: doc.select("h1").first().text(),
        cover: doc.select("meta[property=og:image]").attr("content"),
        host: BASE_URL,
        author: info.select("a[href*='/tac-gia/']").text(),
        description: doc.select(".desc-text").html(),
        detail: txt,
        ongoing: txt.indexOf("Trạng thái:Full") < 0 && txt.indexOf("Trạng thái: Full") < 0,
        genres: genres
    });
}
