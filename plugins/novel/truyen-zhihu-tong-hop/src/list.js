function parseList(doc) {
    var data = [];
    doc.select(".category-grid-card-wrap").forEach(function (r) {
        var a = r.select("a.category-grid-card").first();
        if (!a) return;
        var img = r.select("img").first();
        var cv = img ? (img.attr("data-src") || img.attr("src")) : "";
        data.push({
            name: r.select(".category-grid-title").text(),
            link: clean(a.attr("href")),
            cover: cv,
            description: r.select(".category-grid-meta").text(),
            host: BASE_URL
        });
    });
    return data;
}
function hasNext(doc, page) {
    var next = "/page/" + (parseInt(page) + 1) + "/";
    var found = false;
    doc.select("a").forEach(function (a) {
        if (a.attr("href").indexOf(next) >= 0) found = true;
    });
    return found;
}
