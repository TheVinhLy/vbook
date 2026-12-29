function parseList(doc) {
    var data = [];
    doc.select("div.list2").forEach(function (r) {
        var a = r.select("h3 a").first();
        if (!a) return;
        var img = r.select("img").first();
        data.push({
            name: a.text().trim(),
            link: clean(a.attr("href")),
            cover: img ? abs(img.attr("src")) : "",
            description: r.select("[itemprop=author]").text().trim(),
            host: BASE_URL
        });
    });
    return data;
}
function hasNext(doc) {
    var found = false;
    doc.select("a").forEach(function (a) {
        if (a.text().trim() === "下一页") found = true;
    });
    return found;
}
