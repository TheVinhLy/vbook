load("config.js");
load("list.js");
function run(key) {
    var response = get(BASE_URL + "/i/sor.aspx", { key: key });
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
