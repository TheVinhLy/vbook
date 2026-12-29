load("config.js");
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var genres = [];
    doc.select(".categories a[href^='/list/']").forEach(function (a) {
        var m = a.attr("href").match(/^\/list\/([^\/]+)\//);
        if (m) genres.push({ title: a.text().trim(), input: "/list/" + m[1] + "/all-newstime-0.html", script: "gen.js" });
    });
    var img = doc.select(".fixed-img img").first();
    var stats = doc.select(".header-stats").text().replace(/\s+/g, " ").trim();
    return Response.success({
        name: doc.select("h1").first().text().trim(),
        cover: img ? abs(img.attr("data-src") || img.attr("src")) : "",
        host: BASE_URL,
        author: doc.select("[itemprop=author], .author").first().text().replace(/^\s*Author:?/, "").trim(),
        description: doc.select(".summary .content").html(),
        detail: stats,
        ongoing: stats.indexOf("Completed") < 0,
        genres: genres
    });
}
