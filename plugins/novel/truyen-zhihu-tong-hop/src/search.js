load("config.js");
load("list.js");
function run(key, page) {
    if (!page) page = "1";
    var u = BASE_URL + "/" + (page === "1" ? "" : "page/" + page + "/") + "?s=" + encodeURIComponent(key);
    var response = get(u);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = parseList(doc);
    return Response.success(data, data.length > 0 && hasNext(doc, page) ? String(parseInt(page) + 1) : "");
}
function execute(a, b) {
    try {
        return run(a, b);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
