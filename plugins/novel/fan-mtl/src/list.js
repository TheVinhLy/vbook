function parseList(doc) {
    var data = [];
    doc.select("li.novel-item").forEach(function (r) {
        var a = r.select("a[href*='/novel/']").first();
        if (!a) return;
        var img = r.select("img").first();
        var t = r.select("h4.novel-title").first();
        data.push({
            name: t ? t.text().trim() : (a.attr("title") || a.text()),
            link: clean(a.attr("href")),
            cover: img ? abs(img.attr("data-src") || img.attr("src")) : "",
            description: "",
            host: BASE_URL
        });
    });
    return data;
}
