load("config.js");
load("list.js");
function run(key, page) {
    var response = get(BASE_URL + "/tim-kiem/", { tukhoa: key });
    if (!response.ok) return Response.error("HTTP " + response.status);
    return Response.success(parseList(response.html()));
}

function execute(a, b) {
    try {
        return run(a, b);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
