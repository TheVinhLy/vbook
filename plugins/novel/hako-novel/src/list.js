function parseList(doc) {
    var data = [];
    doc.select(".thumb-item-flow").forEach(function (r) {
        var a = r.select(".series-title a").first();
        if (!a) return;
        var bg = r.select("[data-bg]").first();
        data.push({
            name: a.text(),
            link: clean(a.attr("href")),
            cover: bg ? bg.attr("data-bg") : "",
            description: r.select(".chapter-title").first() ? r.select(".chapter-title").first().text() : "",
            host: BASE_URL
        });
    });
    return data;
}
function hasNext(doc, page) {
    var next = "page=" + (parseInt(page) + 1);
    var found = false;
    doc.select(".pagination_wrap a").forEach(function (a) {
        var h = a.attr("href");
        if (h.slice(-next.length) === next) found = true;
    });
    return found;
}
