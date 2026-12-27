load("config.js");
var AD_RE = /shopee|lazada|shp\.ee|spf\.shopee|tiktok\.com|traveloka|accesstrade|được đăng tải duy nhất|mở ứng dụng|click vào (?:liên kết|link)|quảng cáo/i;
function cleanAds(c) {
    c.select("script, style, ins, iframe, a, .ads, .adsbygoogle, [class*=qc], [class*=aff], [id*=aff], [class*=banner], .bastorypush").remove();
    c.select("p, div").forEach(function (e) {
        if (AD_RE.test(e.text())) e.remove();
    });
    return c;
}
function execute(url) {
    var response = get(url);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var html = response.text();
    // Chữ bị che bằng <span class="hash"></span> + CSS .hash:before { content: "từ" }. Ghép lại.
    var map = {};
    var re = /\.([A-Za-z0-9_-]+):before\s*\{\s*content:\s*"([^"]*)";?\s*\}/g;
    var m;
    while ((m = re.exec(html)) !== null) map[m[1]] = m[2];
    var doc = Html.parse(html);
    var c = doc.select("#chapter-content-render");
    c.select("span").forEach(function (sp) {
        var cls = (sp.attr("class") || "").split(" ")[0];
        if (map[cls] !== undefined) sp.html(map[cls]);
    });
    c.select(".my-4, .d-flex").remove();
    cleanAds(c);
    return Response.success(c.html());
}
