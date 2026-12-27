function parseList(doc) {
    var data = [];
    var seen = {};
    doc.select(".catx-card__wrapper").forEach(function (w) {
        var a = w.select("a[href]").first();
        if (!a) return;
        var link = a.attr("href");
        if (seen[link]) return;
        seen[link] = 1;
        var img = w.select("img").first();
        var cover = img ? (img.attr("data-src") || img.attr("src")) : "";
        var author = w.select("[data-att=author]").first();
        var title = w.select(".catx-card__title").first();
        data.push({
            name: title ? title.text() : (a.attr("title") || ""),
            link: link,
            cover: cover,
            description: author ? author.text() : "",
            host: BASE_URL
        });
    });
    return data;
}
