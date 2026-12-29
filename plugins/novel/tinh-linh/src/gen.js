load("config.js");
load("list.js");
function run(url, page) {
    if (!page) page = "1";
    var u = BASE_URL + clean(url);
    if (u.indexOf("?") >= 0) u += "&page=" + page; else u += "?page=" + page;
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
