load("config.js");
function run(key, page) {
    var offset = page ? parseInt(page) : 0;
    var response = get(BASE_URL + "/search/data", searchUrl({ text: key, sort: "Best Match", order: "Descending" }, offset));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = parseCards(doc);
    return Response.success(data, data.length > 0 && hasMore(doc) ? String(offset + LIMIT) : "");
}
function execute(key, page) {
    try {
        return run(key, page);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
