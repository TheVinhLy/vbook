load("config.js");
var AD_RE = /deqixs|得奇|更新不易|请收藏|手机用户请/i;
function execute(url) {
    var u = clean(url);
    var m = u.match(/^(\/\d+\/\d+)(?:_\d+)?\.html$/);
    if (!m) return Response.error("Link chương không hợp lệ");
    var out = "";
    // A chapter is split into sub pages <id>.html, <id>_2.html ...; the last one links to "下一章" instead of "下一页".
    for (var p = 1; p <= 30; p++) {
        var pageUrl = BASE_URL + m[1] + (p > 1 ? "_" + p : "") + ".html";
        var response = get(pageUrl);
        if (!response.ok) response = get(pageUrl);
        if (!response.ok) {
            if (p === 1) return Response.error("HTTP " + response.status);
            break;
        }
        var doc = response.html();
        var c = doc.select(".con").first();
        if (!c) {
            if (p === 1) return Response.error("Không đọc được chương");
            break;
        }
        c.select("script, style, iframe, a").remove();
        var txt = c.html().replace(/(?:<br\s*\/?>\s*){2,}/g, "<br>");
        var lines = txt.split(/<br\s*\/?>/);
        for (var i = 0; i < lines.length; i++) {
            var t = lines[i].replace(/&nbsp;/g, " ").replace(/<[^>]+>/g, "").trim();
            if (!t) continue;
            if (t.length < 60 && AD_RE.test(t)) continue;
            out += "<p>" + t + "</p>";
        }
        var more = false;
        doc.select("a").forEach(function (a) {
            if (a.text().trim() === "下一页") more = true;
        });
        if (!more) break;
    }
    if (!out) return Response.error("Chương trống");
    return Response.success(out);
}
