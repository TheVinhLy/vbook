load("config.js");
load("list.js");
function run(url, page) {
    if (!page) page = "1";
    var u = BASE_URL + clean(url);
    u += (u.indexOf("?") >= 0 ? "&" : "?") + "page=" + page;
    var response = get(u);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var data = parseList(response.html());
    return Response.success(data, data.length >= 20 ? String(parseInt(page) + 1) : "");
}
function execute(a, b) {
    try {
        return run(a, b);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
