function parseList(doc) {
    var data = [];
    var seen = {};
    doc.select(".card").forEach(function (e) {
        var a = e.select(".card-body a[href$='.html']").first();
        if (!a) return;
        var link = a.attr("href");
        if (seen[link]) return;
        seen[link] = 1;
        var img = e.select("img").first();
        data.push({
            name: e.select(".story-item-title").text(),
            link: link,
            cover: img ? (img.attr("data-src") || img.attr("src")) : "",
            description: e.select(".is-full").first() ? "FULL" : "",
            host: BASE_URL
        });
    });
    return data;
}
