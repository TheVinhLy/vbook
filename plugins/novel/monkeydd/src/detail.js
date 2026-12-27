load("config.js");
function execute(url) {
    var response = get(url);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var genres = [];
    doc.select("a.cate-item").forEach(function (a) {
        genres.push({ title: a.text(), input: a.attr("href").replace(BASE_URL, ""), script: "gen.js" });
    });
    var author = "";
    doc.select("dl.row dt").forEach(function (dt) {
        if (dt.text().indexOf("Tác giả") >= 0) author = dt.nextElementSibling().text();
    });
    var desc = doc.select(".story-description");
    desc.select("script, style").remove();
    return Response.success({
        name: doc.select("h2.card-title").text(),
        cover: doc.select("meta[property=og:image]").attr("content"),
        host: BASE_URL,
        author: author,
        description: desc.text(),
        ongoing: doc.select("dl.row").text().indexOf("Hoàn thành") < 0 && doc.select("dl.row").text().indexOf("Full") < 0,
        genres: genres
    });
}
