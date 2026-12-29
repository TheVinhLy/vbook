load("config.js");
var AD_RE = /shopee|lazada|shp\.ee|spf\.shopee|tiktok\.com|traveloka|accesstrade|được đăng tải duy nhất|mở ứng dụng|click vào (?:liên kết|link)|quảng cáo/i;
function execute(url) {
    var u = url.indexOf("http") === 0 ? url : BASE_URL + url;
    var response = get(u);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var c = response.html().select("#vungdoc .truyen").first();
    if (!c) return Response.error("Không đọc được chương");
    c.select("script, style, iframe, ins, a, .ads, [class*=qc], [class*=banner]").remove();
    var html = c.html();
    var lines = html.split(/<br\s*\/?>/i);
    var out = [];
    for (var i = 0; i < lines.length; i++) {
        var t = lines[i].replace(/<[^>]+>/g, "").trim();
        if (t.length < 300 && AD_RE.test(t)) continue;
        out.push(lines[i]);
    }
    return Response.success(out.join("<br>"));
}
