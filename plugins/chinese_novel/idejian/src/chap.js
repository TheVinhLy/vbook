load("config.js");
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var out = "";
    doc.select(".read_c p.bodytext").forEach(function (p) {
        var t = p.text().trim();
        if (t) out += "<p>" + t + "</p>";
    });
    if (!out) return Response.error("Không tìm thấy nội dung hoặc chương cần trả phí");
    return Response.success(out);
}
