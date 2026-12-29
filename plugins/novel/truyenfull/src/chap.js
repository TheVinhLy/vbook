load("config.js");
var AD_RE = /shopee|lazada|shp\.ee|spf\.shopee|tiktok\.com|traveloka|accesstrade|được đăng tải duy nhất|mở ứng dụng|click vào (?:liên kết|link)|quảng cáo/i;
function cleanAds(c) {
    c.select("script, style, ins, iframe, a, .ads, .adsbygoogle, .ads-chapter-top, [class*=ads-], [class*=qc], [class*=aff], [id*=aff], [class*=banner]").remove();
    c.select("p").forEach(function (e) {
        var tx = e.text();
        if (tx.length < 300 && AD_RE.test(tx)) e.remove();
    });
    return c;
}
function execute(url) {
    var u = url.indexOf("http") === 0 ? url : BASE_URL + url;
    var response = get(u);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var c = cleanAds(response.html().select("#chapter-c"));
    return Response.success(c.html());
}
