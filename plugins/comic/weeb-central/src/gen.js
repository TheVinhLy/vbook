load("config.js");
function run(input, page) {
    var offset = page ? parseInt(page) : 0;
    var q = { sort: "Popularity", order: "Descending" };
    String(input).split("&").forEach(function (kv) {
        var p = kv.split("=");
        if (p[0]) q[p[0]] = decodeURIComponent((p[1] || "").replace(/\+/g, " "));
    });
    var response = get(BASE_URL + "/search/data", searchUrl(q, offset));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = parseCards(doc);
    return Response.success(data, data.length > 0 && hasMore(doc) ? String(offset + LIMIT) : "");
}
function execute(a, b) {
    try {
        return run(a, b);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
