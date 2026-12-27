load("config.js");
load("list.js");
function run(key, page) {
    var response = get(BASE_URL + "/", { s: key });
    if (!response.ok) return Response.error("HTTP " + response.status);
    return Response.success(parseSearch(response.html()));
}

function execute(a, b) {
    try {
        return run(a, b);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
