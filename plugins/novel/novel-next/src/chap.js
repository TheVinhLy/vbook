load("config.js");
var AD_RE = /shopee|lazada|tiktok\.com|accesstrade|click vào|quảng cáo|read (?:latest|more) chapters? (?:at|on)|novelnext\.me|please visit/i;
function execute(url) {
    var u = url.indexOf("http") === 0 ? url : BASE_URL + url;
    var response = get(u);
    if (!response.ok) {
        if (response.status === 429) return Response.error("Trang đang giới hạn tốc độ (HTTP 429), hãy đợi một lúc rồi thử lại");
        return Response.error("HTTP " + response.status);
    }
    var c = response.html().select("#chr-content").first();
    if (!c) return Response.error("Không đọc được chương");
    c.select("script, style, iframe, ins, a, .ads, .adsbygoogle, [class*=ads], [id*=ads], [class*=banner]").remove();
    c.select("p").forEach(function (e) {
        var tx = e.text();
        if (tx.length < 200 && AD_RE.test(tx)) e.remove();
    });
    return Response.success(c.html());
}
