load("config.js");
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var cover = "";
    var m = /url\(['"]?([^'")]+)['"]?\)/.exec(doc.select(".series-cover .img-in-ratio").attr("style"));
    if (m) cover = m[1];
    var genres = [];
    doc.select(".series-gernes a").forEach(function (a) {
        var h = a.attr("href");
        if (h) genres.push({ title: a.text(), input: clean(h) + "?sapxep=capnhat", script: "gen.js" });
    });
    var author = "";
    doc.select(".info-item").forEach(function (i) {
        if (i.text().indexOf("Tác giả") >= 0) author = i.select(".info-value").text();
    });
    var info = doc.select(".series-information").text();
    return Response.success({
        name: doc.select(".series-name").first().text(),
        cover: cover,
        host: BASE_URL,
        author: author,
        description: doc.select(".summary-content").html(),
        detail: info,
        ongoing: info.indexOf("Hoàn thành") < 0,
        genres: genres
    });
}
