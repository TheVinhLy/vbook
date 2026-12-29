load("config.js");
function execute(url) {
    var u = String(url).replace(/^https?:\/\/[^\/]+/, "").replace(/\/images.*$/, "");
    var response = get(BASE_URL + u + "/images", { is_prev: "False", current_page: "1", reading_style: "long_strip" });
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var images = [];
    doc.select("img").forEach(function (e) {
        var src = e.attr("src");
        if (src && src.indexOf("http") === 0 && src.indexOf("/static/") < 0) images.push(src);
    });
    if (images.length === 0) return Response.error("Không tìm thấy ảnh trong chương");
    return Response.success(images);
}
