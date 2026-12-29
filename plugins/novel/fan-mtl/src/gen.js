load("config.js");
load("list.js");
function run(url, page) {
    if (!page) page = "0";
    var n = parseInt(page);
    var u = BASE_URL + clean(url).replace(/-\d+\.html$/, "-" + n + ".html");
    var response = get(u);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var data = parseList(response.html());
    return Response.success(data, data.length >= 30 ? String(n + 1) : "");
}
function execute(a, b) {
    try {
        return run(a, b);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
