load("config.js");
load("list.js");
function run(url, page) {
    if (!page) page = "1";
    var n = parseInt(page);
    var u = BASE_URL + clean(url);
    if (/\/sort\/\d+\/\d+\.html$/.test(u)) u = u.replace(/\/\d+\.html$/, "/" + n + ".html");
    else u += (u.indexOf("?") >= 0 ? "&" : "?") + "page=" + n;
    var response = get(u);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = parseList(doc);
    return Response.success(data, data.length > 0 && hasNext(doc) ? String(n + 1) : "");
}
function execute(a, b) {
    try {
        return run(a, b);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
