load("config.js");
var SC = "PXhw7UT1B0a9kQDKZsjIASmOezxYG4CHo5Jyfg2b8FLpEvRr3WtVnlqMidu6cN";
// Site's own obfuscation of the "callback" token (random padding around shifted chars).
function sign(s) {
    var out = "";
    for (var i = 0; i < s.length; i++) {
        var n = SC.indexOf(s.charAt(i));
        var c = n === -1 ? s.charAt(i) : SC.charAt((n + 3) % 62);
        out += SC.charAt(Math.floor(Math.random() * 62)) + c + SC.charAt(Math.floor(Math.random() * 62));
    }
    return out;
}
function collect(doc, out, seen) {
    doc.select("ul.list3 a").forEach(function (a) {
        var h = clean(a.attr("href"));
        if (!/\/\d+\.html$/.test(h) || seen[h]) return;
        seen[h] = 1;
        out.push({ name: a.text().trim(), url: h, host: BASE_URL });
    });
}
function execute(url) {
    var base = clean(url).replace(/\/(?:list\.html|\d+\.html)?$/, "").replace(/\/$/, "");
    var listUrl = BASE_URL + base + "/list.html";
    var response = get(listUrl);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var html = response.text();
    var data = [];
    var seen = {};
    collect(response.html(), data, seen);
    var cb = html.match(/var callback='([^']+)'/);
    var id = html.match(/load_more\('(\d+)'\)/);
    if (cb && id) {
        var r2 = get(BASE_URL + "/index.php", { c: "book", a: "list.jsonp", callback: cb[1], book_id: id[1], b: sign(cb[1]) }, listUrl);
        if (r2.ok) {
            var t = r2.text();
            var s = t.indexOf("(");
            var e = t.lastIndexOf(")");
            if (s > 0 && e > s) {
                var o = JSON.parse(t.substring(s + 1, e));
                collect(Html.parse(o.content), data, seen);
            }
        }
    }
    // The site's lists skip some chapter ids (e.g. 25-36) although the pages exist, so fill the gaps.
    var max = 0;
    data.forEach(function (d) {
        var n = parseInt(d.url.match(/(\d+)\.html$/)[1]);
        if (n > max) max = n;
    });
    for (var i = 1; i <= max; i++) {
        var u = base + "/" + i + ".html";
        if (!seen[u]) {
            seen[u] = 1;
            data.push({ name: "#" + i, url: u, host: BASE_URL });
        }
    }
    data.sort(function (a, b) {
        return parseInt(a.url.match(/(\d+)\.html$/)[1]) - parseInt(b.url.match(/(\d+)\.html$/)[1]);
    });
    return Response.success(data);
}
