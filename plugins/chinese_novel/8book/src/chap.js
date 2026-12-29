load("config.js");
var AD_RE = /8book|無限小說|請收藏|手機用戶/i;
function varNum(js, name) {
    var m = js.match(new RegExp("var " + name + "=(\\d+);"));
    return m ? parseInt(m[1]) : NaN;
}
function execute(url) {
    var u = clean(url);
    var m = u.match(/\/read\/(\d+)\/\?(\d+)/);
    if (!m) return Response.error("Link chương không hợp lệ");
    var bid = m[1];
    var cid = m[2];
    var response = get(BASE_URL + "/read/" + bid + "/?" + cid);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var html = response.text();
    var cat = html.match(/<meta name="catid" content="(\d+)"/);
    if (!cat) return Response.error("Không đọc được chương");
    // The reader page fetches the text from /txt/<cat>/<book>/<chapter><5 digits>.html.
    // The 5 digits come out of a long key string that is the last item of the chapter-id list in the page script.
    var keys = html.match(/"(\d+(?:,\d+){20,},\d{50,})"/);
    var sub = html.match(/\.substr\((\w+) \* (\w+) % (\w+), (\w+)\)/);
    if (!keys || !sub) return Response.error("Không đọc được khóa chương");
    var list = keys[1].split(",");
    var key = list[list.length - 1];
    var mul = varNum(html, sub[2]);
    var mod = varNum(html, sub[3]);
    var len = varNum(html, sub[4]);
    if (isNaN(mul)) mul = 3;
    if (isNaN(mod)) mod = 100;
    if (isNaN(len)) len = 5;
    var suffix = key.substr((parseInt(cid) * mul) % mod, len);
    var r = get(BASE_URL + "/txt/" + cat[1] + "/" + bid + "/" + cid + suffix + ".html");
    if (!r.ok) return Response.error("HTTP " + r.status);
    var text = r.text();
    if (text.indexOf("<title>404") >= 0) return Response.error("Không tìm thấy nội dung chương");
    var lines = text.replace(/(?:<br\s*\/?>\s*){2,}/g, "<br>").split(/<br\s*\/?>/);
    var out = "";
    for (var i = 0; i < lines.length; i++) {
        var t = lines[i].replace(/&nbsp;/g, " ").replace(/<[^>]+>/g, "").replace(/^[\s\u3000]+|[\s\u3000]+$/g, "");
        if (!t) continue;
        if (t.length < 40 && AD_RE.test(t)) continue;
        out += "<p>" + t + "</p>";
    }
    if (!out) return Response.error("Chương trống");
    return Response.success(out);
}
