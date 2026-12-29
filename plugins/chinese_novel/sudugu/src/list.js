function parseList(doc) {
    var data = [];
    doc.select("div.item").forEach(function (r) {
        var a = r.select("h3 a").first();
        if (!a) return;
        var img = r.select("img").first();
        var author = "";
        r.select(".itemtxt p a").forEach(function (x) {
            var t = x.text();
            if (t.indexOf("作者") === 0) author = t.replace(/^作者[：:]?/, "").trim();
        });
        data.push({
            name: a.text().trim(),
            link: clean(a.attr("href")),
            cover: img ? abs(img.attr("src")) : "",
            description: author,
            host: BASE_URL
        });
    });
    return data;
}
function hasNext(doc) {
    var found = false;
    doc.select(".page a").forEach(function (a) {
        if (a.text().indexOf("下一页") >= 0) found = true;
    });
    return found;
}
