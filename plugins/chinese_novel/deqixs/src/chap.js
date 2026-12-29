load("config.js");
var AD_RE = /更新不易|速读谷|deqix|请收藏|最新章节/i;
function execute(url) {
    var u = clean(url);
    var m = u.match(/\/books\/(\d+)\/(\d+)\.html/);
    if (!m) return Response.error("Link chương không hợp lệ");
    var page = BASE_URL + u;
    var xhr = { "X-Requested-With": "XMLHttpRequest", "Referer": page };
    // The reader page loads text through ajax2.php, which needs a one-time token from chapter.js.php.
    var tk = get(BASE_URL + "/scripts/chapter.js.php", { aid: m[1], cid: m[2], referrer: page }, xhr);
    if (!tk.ok) return Response.error("HTTP " + tk.status);
    var js = tk.text();
    var token = js.match(/chapterToken = '([^']*)'/);
    var ts = js.match(/timestamp = (\d+)/);
    var nonce = js.match(/nonce = '([^']*)'/);
    if (!token || !ts || !nonce) return Response.error("Không lấy được token chương");
    var r = get(BASE_URL + "/modules/article/ajax2.php", { aid: m[1], cid: m[2], token: token[1], timestamp: ts[1], nonce: nonce[1] }, xhr);
    if (!r.ok) return Response.error("HTTP " + r.status);
    var o = r.json();
    if (!o || o.status !== 1 || !o.data || !o.data.content) return Response.error((o && o.message) || "Không đọc được chương");
    var html = o.data.content.replace(/(?:<br\s*\/?>\s*){2,}/g, "<br>");
    var lines = html.split(/<br\s*\/?>/);
    var out = "";
    for (var i = 0; i < lines.length; i++) {
        var t = lines[i].replace(/&nbsp;/g, " ").replace(/<[^>]+>/g, "").trim();
        if (!t) continue;
        if (t.length < 80 && AD_RE.test(t)) continue;
        out += "<p>" + t + "</p>";
    }
    return Response.success(out);
}
