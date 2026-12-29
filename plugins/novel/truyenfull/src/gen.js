load("config.js");
load("list.js");
function run(url, page) {
    if (!page) page = "1";
    var path = clean(url);
    if (path.slice(-1) !== "/") path += "/";
    var u = BASE_URL + path + (page === "1" ? "" : "trang-" + page + "/");
    var response = get(u);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    return Response.success(parseList(doc), hasNext(doc) ? String(parseInt(page) + 1) : "");
}
function execute(a, b) {
    try {
        return run(a, b);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
