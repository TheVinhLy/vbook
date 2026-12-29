load("config.js");
load("list.js");
function run(key, page) {
    if (!page) page = "1";
    var n = parseInt(page);
    var response = get(BASE_URL + "/modules/article/search_t.php", { searchkey: key, page: String(n) });
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = parseList(doc);
    return Response.success(data, data.length > 0 && hasNext(doc) ? String(n + 1) : "");
}
function execute(key, page) {
    try {
        return run(key, page);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
