load("config.js");
var AD_RE = /sudugu|suduguu|速读谷|手机用户请|请收藏本站/i;
function execute(url) {
    var u = clean(url);
    var m = u.match(/^(\/\d+\/\d+)(?:-\d+)?\.html$/);
    if (!m) return Response.error("Link chương không hợp lệ");
    var out = "";
    // A chapter is split into sub pages <id>.html, <id>-2.html ... ; the last one links to the next chapter instead of "下一页".
    for (var p = 1; p <= 30; p++) {
        var response = get(BASE_URL + m[1] + (p > 1 ? "-" + p : "") + ".html");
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
        c.select("p").forEach(function (e) {
            var tx = e.text();
            if (tx.length < 60 && AD_RE.test(tx)) e.remove();
        });
        out += c.html();
        var more = false;
        doc.select("a").forEach(function (a) {
            if (a.text().trim() === "下一页") more = true;
        });
        if (!more) break;
    }
    return Response.success(out);
}
