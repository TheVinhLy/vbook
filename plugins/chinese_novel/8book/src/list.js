function plain(s) {
    return s.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}
function parseList(doc) {
    var data = [];
    var seen = {};
    doc.select(".picsize").forEach(function (r) {
        var a = r.select("a").first();
        if (!a) return;
        var link = clean(a.attr("href"));
        if (seen[link]) return;
        seen[link] = 1;
        var img = r.select("img").first();
        data.push({
            name: plain(a.attr("title")),
            link: link,
            cover: img ? abs(img.attr("src")) : "",
            description: plain(r.select("eps").text()),
            host: BASE_URL
        });
    });
    parseCards(doc, data, seen);
    return data;
}
// Pages after the first use a card layout (same as the search results) instead of ".picsize" tiles.
function parseCards(doc, data, seen) {
    doc.select("div.col-12.p-2").forEach(function (r) {
        var links = r.select("a[href*='/novelbooks/']");
        if (links.size() === 0) return;
        var link = clean(links.get(0).attr("href"));
        if (seen[link]) return;
        seen[link] = 1;
        var img = r.select("img").first();
        var title = r.select("li.nowraphide").first();
        data.push({
            name: title ? title.text().replace(/\s+/g, " ").trim() : "",
            link: link,
            cover: img ? abs(img.attr("src")) : "",
            description: plain(r.select(".search_author").text() + " " + r.select(".more-right-eps").text()),
            host: BASE_URL
        });
    });
}
function hasNext(doc) {
    return doc.select("a .mdi-skip-next").size() > 0;
}
