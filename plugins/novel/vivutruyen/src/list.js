function parseList(doc) {
    var data = [];
    var seen = {};
    doc.select(".uk-cover-container").forEach(function (box) {
        var a = box.select("a.uk-position-cover").first();
        if (!a) return;
        var link = a.attr("href");
        if (!link || seen[link]) return;
        seen[link] = 1;
        var title = box.select(".de-cu-title").first();
        var chap = box.select(".chap-text").first();
        var chapText = chap ? chap.text() : "";
        var name = title ? title.text() : "";
        if (chapText && name.indexOf(chapText) >= 0) name = name.replace(chapText, "");
        var img = box.select("img").first();
        var cover = img ? (img.attr("data-src") || img.attr("src")) : "";
        data.push({
            name: name.trim(),
            link: link,
            cover: cover,
            description: chapText,
            host: BASE_URL
        });
    });
    return data;
}
