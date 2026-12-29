function parseList(doc) {
    var data = [];
    doc.select("li.pop-book2").forEach(function (r) {
        var a = r.select("a").first();
        if (!a) return;
        var t = r.select("h2.pop-tit").first();
        var img = r.select("img").first();
        var cover = img ? img.attr("data-original") : "";
        if (cover && cover.indexOf("nocover") >= 0) cover = "";
        var au = r.select("span.pop-intro").first();
        data.push({
            name: t ? t.text().trim() : a.attr("title"),
            link: clean(a.attr("href")),
            cover: abs(cover),
            description: au ? au.text().trim() : "",
            host: BASE_URL
        });
    });
    return data;
}
function hasNext(doc) {
    return doc.select("#pagelink a.next").size() > 0;
}
