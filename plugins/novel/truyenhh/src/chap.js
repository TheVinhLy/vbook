load("config.js");
var AD_RE = /shopee|lazada|shp\.ee|spf\.shopee|tiktok\.com|traveloka|accesstrade|được đăng tải duy nhất|mở ứng dụng|click vào (?:liên kết|link)|quảng cáo/i;
function cleanAds(c) {
    c.select("script, style, ins, iframe, a, .ads, .adsbygoogle, [class*=qc], [class*=aff], [id*=aff], [class*=banner], .bastorypush").remove();
    c.select("p").forEach(function (e) {
        var tx = e.text();
        if (tx.length < 300 && AD_RE.test(tx)) e.remove();
    });
    return c;
}
function execute(url) {
    var response = get(url);
    if (response.status === 429) return Response.error("truyenhh.com đang giới hạn tốc độ (HTTP 429), thử lại sau ít phút");
    if (!response.ok) return Response.error("HTTP " + response.status);
    var c = cleanAds(response.html().select(".chuong-content"));
    return Response.success(c.html());
}
