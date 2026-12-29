load("config.js");
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var box = response.html().select("#content").first();
    if (!box) return Response.error("Không tìm thấy nội dung");
    box.select("script, a, span, div").remove();
    var html = box.html().replace(/^\s*<div[^>]*>/i, "").replace(/<\/div>\s*$/i, "").trim();
    return Response.success(html);
}
