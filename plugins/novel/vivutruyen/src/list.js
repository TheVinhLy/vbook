function parseList(doc) {
    var data = [];
    doc.select("a.uk-position-cover").forEach(function (a) {
        var box = a.parent();
        var title = box.select(".de-cu-title").first();
        var name = "";
        if (title) {
            var t = title.clone();
            t.select(".chap-title").remove();
            name = t.text();
        }
        var img = box.select("img").first();
        var cover = img ? (img.attr("data-src") || img.attr("src")) : "";
        var chap = box.select(".chap-text").first();
        data.push({
            name: name,
            link: a.attr("href"),
            cover: cover,
            description: chap ? chap.text() : "",
            host: BASE_URL
        });
    });
    return data;
}
