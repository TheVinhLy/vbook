load("config.js");
function execute(url) {
    var response = get(BASE_URL + clean(url).replace(/\?.*$/, ""));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var w = doc.select(".story-info-wrapper").first();
    var genres = [];
    if (w) {
        w.select("a[href*='/the-loai/']").forEach(function (a) {
            genres.push({ title: a.text(), input: clean(a.attr("href")), script: "gen.js" });
        });
    }
    var img = doc.select(".story-info-wrapper img").first();
    var meta = doc.select(".story-detail-meta").text();
    var status = w ? w.text() : "";
    return Response.success({
        name: doc.select(".story-detail-title").first().text(),
        cover: img ? (img.attr("data-src") || img.attr("src")) : "",
        host: BASE_URL,
        author: "",
        description: doc.select(".story-description-text").html(),
        detail: meta,
        ongoing: status.indexOf("Hoàn thành") < 0 && status.indexOf("Full") < 0,
        genres: genres
    });
}
