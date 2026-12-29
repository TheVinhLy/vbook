load("config.js");
load("list.js");
function run(key, page) {
    if (!page) page = "1";
    var response = get(BASE_URL + "/search", { q: key, page: page });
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
