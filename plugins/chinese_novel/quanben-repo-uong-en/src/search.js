load("config.js");
load("list.js");
function run(key) {
    var response = get(BASE_URL + "/index.php", { c: "book", a: "search", keywords: key });
    if (!response.ok) return Response.error("HTTP " + response.status);
    return Response.success(parseList(response.html()), "");
}
function execute(a) {
    try {
        return run(a);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
