load("config.js");
load("list.js");
function execute(key, page) {
    var response = get(BASE_URL + "/tim-kiem/", { tukhoa: key });
    if (!response.ok) return Response.error("HTTP " + response.status);
    return Response.success(parseList(response.html()));
}
