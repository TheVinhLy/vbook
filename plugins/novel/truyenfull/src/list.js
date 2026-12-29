function parseList(doc) {
    var data = [];
    doc.select(".list-truyen .row").forEach(function (r) {
        var a = r.select(".truyen-title a").first();
        if (!a) return;
        var img = r.select("img").first();
        data.push({
            name: a.text(),
            link: clean(a.attr("href")),
            cover: img ? img.attr("src") : "",
            description: r.select(".author").text() + " - " + r.select(".text-info a").text(),
            host: BASE_URL
        });
    });
    return data;
}
function hasNext(doc) {
    return doc.select("ul.pagination li.active + li a").first() ? true : false;
}
