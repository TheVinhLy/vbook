function parseList(doc) {
    var data = [];
    doc.select(".truyen-list .item").forEach(function (r) {
        var a = r.select("h3 a").first();
        if (!a) return;
        var img = r.select("img").first();
        var cv = img ? img.attr("src") : "";
        if (cv && cv.indexOf("http") !== 0) cv = BASE_URL + cv;
        data.push({
            name: a.text(),
            link: clean(a.attr("href")),
            cover: cv,
            description: r.select("p.line a").first() ? r.select("p.line a").first().text() : "",
            host: BASE_URL
        });
    });
    return data;
}
