load("gen.js");
function execute(key, page) {
    if (!page) page = "1";
    var response = fetch(BASE_URL + "/tim-kiem", { queries: { search: key, page: page } });
    if (!response.ok) return null;
    var doc = response.html();
    var data = parseList(doc);
    return Response.success(data, data.length ? String(parseInt(page) + 1) : "");
}
