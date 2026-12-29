function parseList(doc) {
    var data = [];
    doc.select("div.top").forEach(function (r) {
        var a = r.select("h3 a").first();
        if (!a) return;
        var img = r.select("img").first();
        var au = r.select("p span").first();
        data.push({
            name: a.text().trim(),
            link: clean(a.attr("href")),
            cover: img ? img.attr("src") : "",
            description: au ? au.text().trim() : "",
            host: BASE_URL
        });
    });
    return data;
}
function hasNext(doc) {
    var found = false;
    doc.select("a").forEach(function (a) {
        if (a.text().indexOf("下一页") >= 0) found = true;
    });
    return found;
}
