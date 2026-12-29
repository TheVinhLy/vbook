load("config.js");
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var genres = [];
    doc.select(".info a[href*='/genre/']").forEach(function (a) {
        genres.push({ title: a.text(), input: clean(a.attr("href")), script: "gen.js" });
    });
    var author = "";
    var status = "";
    doc.select("ul.info li").forEach(function (li) {
        var t = li.text();
        if (t.indexOf("Author") === 0) author = t.replace(/^Author:?/, "").trim();
        if (t.indexOf("Status") === 0) status = t;
    });
    return Response.success({
        name: doc.select("h3.title").first().text(),
        cover: doc.select("meta[property=og:image]").attr("content"),
        host: BASE_URL,
        author: author,
        description: doc.select(".desc-text").html(),
        detail: doc.select("ul.info").text(),
        ongoing: status.indexOf("Completed") < 0,
        genres: genres
    });
}
