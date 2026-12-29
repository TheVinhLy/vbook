function parseList(doc) {
    var data = [];
    var seen = {};
    doc.select(".item, .bookbox").forEach(function (r) {
        var a = r.select("h3 a").first();
        if (!a) return;
        var link = clean(a.attr("href"));
        if (seen[link]) return;
        seen[link] = 1;
        var img = r.select("img").first();
        var author = "";
        r.select(".itemtxt p a, li").forEach(function (x) {
            var t = x.text().trim();
            if (t.indexOf("作者") === 0) author = t.replace(/^作者[：:]?/, "").trim();
        });
        var m = link.match(/^\/(\d+)\//);
        data.push({
            name: a.text().trim(),
            link: link,
            cover: img ? abs(img.attr("src")) : (m ? BASE_URL + "/files/article/image/" + Math.floor(parseInt(m[1]) / 1000) + "/" + m[1] + "/" + m[1] + "s.jpg" : ""),
            description: author,
            host: BASE_URL
        });
    });
    return data;
}
function hasNext(doc) {
    var found = false;
    doc.select(".page a").forEach(function (a) {
        if (a.text().indexOf("下一页") >= 0 && a.attr("href").length > 1) found = true;
    });
    return found;
}
