function parseList(doc) {
    var data = [];
    doc.select(".list-novel .row").forEach(function (r) {
        var a = r.select("h3.novel-title a").first();
        if (!a) return;
        var img = r.select("img").first();
        data.push({
            name: a.attr("title") || a.text(),
            link: clean(a.attr("href")),
            cover: img ? abs(img.attr("data-src") || img.attr("src")) : "",
            description: r.select(".author").text(),
            host: BASE_URL
        });
    });
    return data;
}
function hasNext(doc, page) {
    var next = "page=" + (parseInt(page) + 1);
    var found = false;
    doc.select("ul.pagination a").forEach(function (a) {
        var h = a.attr("href");
        if (h.slice(-next.length) === next) found = true;
    });
    return found;
}
