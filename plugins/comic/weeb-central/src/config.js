var BASE_URL = "https://weebcentral.com";
var UA = "Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36";
var LIMIT = 32;
function get(url, queries) {
    var opt = { method: "GET", headers: { "User-Agent": UA, "HX-Request": "true" } };
    if (queries) opt.queries = queries;
    return fetch(url, opt);
}
function seriesId(url) {
    var m = String(url).match(/series\/([A-Za-z0-9]+)/);
    return m ? m[1] : "";
}
function parseCards(doc) {
    var data = [];
    var seen = {};
    doc.select("section > a").forEach(function (a) {
        var href = a.attr("href");
        if (!href || href.indexOf("/series/") < 0 || seen[href]) return;
        seen[href] = 1;
        var img = a.select("img").first();
        var name = img ? img.attr("alt").replace(/ cover$/, "") : "";
        if (!name) return;
        data.push({
            name: name,
            link: href.indexOf("http") === 0 ? href : BASE_URL + href,
            cover: img ? img.attr("src") : "",
            description: "",
            host: BASE_URL
        });
    });
    return data;
}
function searchUrl(q, offset) {
    var queries = { limit: String(LIMIT), offset: String(offset), official: "Any", display_mode: "Full Display" };
    for (var k in q) queries[k] = q[k];
    return queries;
}
function hasMore(doc) {
    return doc.select("button[hx-get*=offset]").size() > 0;
}
