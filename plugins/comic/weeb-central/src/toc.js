load("config.js");
function execute(url) {
    var id = seriesId(url);
    var response = get(BASE_URL + "/series/" + id + "/full-chapter-list");
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var links = [];
    doc.select("a").forEach(function (a) {
        var h = a.attr("href");
        if (h && h.indexOf("/chapters/") === 0) links.push(a);
    });
    var data = [];
    for (var i = links.length - 1; i >= 0; i--) {
        var a = links[i];
        var t = "";
        a.select("span").forEach(function (s) {
            var x = s.text().trim();
            if (!t && /^(Chapter|Episode|Ch\.|Vol|Volume|Special|Extra|Oneshot|Prologue|Epilogue|\d)/i.test(x)) t = x;
        });
        if (!t) t = a.text().replace(/\s+/g, " ").replace(/Last Read.*$/, "").trim();
        t = t.replace(/\s*Last Read.*$/, "").replace(/\s+/g, " ").trim();
        data.push({ name: t, url: BASE_URL + a.attr("href"), host: BASE_URL });
    }
    return Response.success(data);
}
