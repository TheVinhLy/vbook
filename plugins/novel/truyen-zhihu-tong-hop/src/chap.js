load("config.js");
var AD_RE = /shopee|lazada|shp\.ee|spf\.shopee|tiktok\.com|traveloka|accesstrade|được đăng tải duy nhất|mở ứng dụng|click vào (?:liên kết|link)|quảng cáo/i;
function execute(url) {
    var u = url.indexOf("http") === 0 ? url : BASE_URL + url;
    var response = get(u);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var c = response.html().select("div.reading").first();
    if (!c) return Response.error("Không đọc được chương");
    c.select("script, style, iframe, ins, a, .ads, .adsbygoogle, [class*=qc], [class*=banner]").remove();
    c.select("p").forEach(function (e) {
        var tx = e.text();
        if (tx.length < 300 && AD_RE.test(tx)) e.remove();
    });
    return Response.success(c.html());
}
