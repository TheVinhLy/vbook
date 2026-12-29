function parseList(doc) {
    var data = [];
    doc.select(".list_a").forEach(function (r) {
        var a = r.select(".main a").first();
        if (!a) return;
        var img = r.select(".img img").first();
        var au = r.select("span a").first();
        data.push({
            name: a.text().trim(),
            link: clean(a.attr("href")),
            cover: img ? abs(img.attr("src")) : "",
            description: au ? au.text().trim() : "",
            host: BASE_URL
        });
    });
    return data;
}
function nextHref(doc) {
    var href = "";
    doc.select("a").forEach(function (a) {
        if (a.text().indexOf("下一页") >= 0) href = a.attr("href");
    });
    return href;
}
