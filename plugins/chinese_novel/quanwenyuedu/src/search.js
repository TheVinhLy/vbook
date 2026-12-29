load("config.js");
load("list.js");
function run(key) {
    var response = get(BASE_URL + "/index.php", { c: "xs", a: "search", keywords: key });
    if (!response.ok) return Response.error("HTTP " + response.status);
    return Response.success(parseList(response.html()), "");
}
function execute(key, page) {
    try {
        return run(key);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
