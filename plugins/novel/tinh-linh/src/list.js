function parseList(doc) {
    var data = [];
    doc.select(".media").forEach(function (r) {
        var a = r.select(".media-heading a").first();
        if (!a) return;
        var img = r.select(".story-thumb img").first();
        data.push({
            name: a.text(),
            link: clean(a.attr("href")),
            cover: img ? img.attr("src") : "",
            description: r.select(".story-stage").text(),
            host: BASE_URL
        });
    });
    return data;
}
function hasNext(doc, page) {
    var next = String(parseInt(page) + 1);
    var found = false;
    doc.select("ul.pagination li a").forEach(function (a) {
        if (a.attr("href").indexOf("page=" + next + "&") >= 0 || a.attr("href").indexOf("page=" + next) >= 0 && /page=\d+$/.test(a.attr("href"))) found = true;
    });
    return found;
}
