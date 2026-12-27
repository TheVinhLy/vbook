function parseList(doc) {
    var data = [];
    doc.select(".truyen-col").forEach(function (e) {
        var a = e.select("h3 a").first();
        if (!a) return;
        var img = e.select("img").first();
        data.push({
            name: a.text(),
            link: a.attr("href"),
            cover: img ? (img.attr("data-src") || img.attr("src")) : "",
            description: e.select(".cover-chap").text(),
            host: BASE_URL
        });
    });
    return data;
}
function parseSearch(doc) {
    var data = [];
    doc.select(".sr-item").forEach(function (e) {
        var a = e.select(".sr-title a").first();
        if (!a) return;
        var img = e.select("img").first();
        data.push({
            name: a.text(),
            link: a.attr("href"),
            cover: img ? (img.attr("data-src") || img.attr("src")) : "",
            description: e.select(".sr-meta").text(),
            host: BASE_URL
        });
    });
    return data;
}
