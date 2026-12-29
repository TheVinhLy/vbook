load("config.js");
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var box = doc.select("#nr1").first();
    if (!box) return Response.error("Không tìm thấy nội dung");
    box.select("script, div, nav, span, iframe").remove();
    var html = box.html().replace(/^\s*<div[^>]*>/i, "").replace(/<\/div>\s*$/i, "");
    html = html.replace(/(<br\s*\/?>\s*){2,}/gi, "<br>").replace(/^(\s|<br\s*\/?>)+/i, "").replace(/(\s|<br\s*\/?>)+$/i, "");
    return Response.success(html);
}
