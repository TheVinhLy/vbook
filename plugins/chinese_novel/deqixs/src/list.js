function parseList(doc) {
    var data = [];
    doc.select(".bookinfo").forEach(function (r) {
        var a = r.select(".bookname a").first();
        if (!a) return;
        var m = a.attr("href").match(/\/books\/(\d+)/);
        var author = "";
        r.select(".author").forEach(function (x) {
            var t = x.text();
            if (t.indexOf("作者") === 0) author = t.replace(/^作者[：:]?/, "").trim();
        });
        data.push({
            name: a.text().trim(),
            link: clean(a.attr("href")),
            cover: m ? coverOf(m[1]) : "",
            description: author,
            host: BASE_URL
        });
    });
    return data;
}
function hasNext(doc) {
    return doc.select("a.next").size() > 0;
}
