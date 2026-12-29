load("config.js");
load("list.js");
function run(key) {
    var response = get(BASE_URL + "/search/", { key: key });
    if (!response.ok) return Response.error("HTTP " + response.status);
    var data = parseList(response.html());
    return Response.success(data, "");
}
function execute(a) {
    try {
        return run(a);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
