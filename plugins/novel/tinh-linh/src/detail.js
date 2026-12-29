load("config.js");
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var d = doc.select(".story-detail").first();
    if (!d) return Response.error("Không đọc được trang truyện");
    var genres = [];
    d.select(".media-body a.text-custom").forEach(function (a) {
        var h = a.attr("href");
        if (h.indexOf("/tac-gia/") < 0) genres.push({ title: a.text(), input: clean(h), script: "gen.js" });
    });
    var txt = d.select(".media-body").text();
    return Response.success({
        name: d.select("h1").first().text(),
        cover: d.select(".story-thumb img").first().attr("src"),
        host: BASE_URL,
        author: d.select("a[href*='/tac-gia/']").first() ? d.select("a[href*='/tac-gia/']").first().text() : "",
        description: txt,
        detail: txt,
        ongoing: d.select(".story-stage").text().indexOf("Hoàn thành") < 0,
        genres: genres
    });
}
