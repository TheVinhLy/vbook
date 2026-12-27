load("config.js");
load("list.js");
function execute(key, page) {
    if (!page) page = "1";
    var response = get(BASE_URL + "/tim-kiem", { search: key, page: page });
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = parseList(doc);
    return Response.success(data, data.length ? String(parseInt(page) + 1) : "");
}
