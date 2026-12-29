load("config.js");
load("list.js");
function run(key, page) {
    if (!page) page = "1";
    var response = get(BASE_URL + "/modules/article/search.php", { searchkey: key, searchtype: "articlename", page: page });
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = parseList(doc);
    return Response.success(data, data.length > 0 && hasNext(doc) ? String(parseInt(page) + 1) : "");
}
function execute(a, b) {
    try {
        return run(a, b);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
