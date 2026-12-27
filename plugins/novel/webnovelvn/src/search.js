load("gen.js");
function execute(key, page) {
    var response = fetch(BASE_URL + "/tim-kiem/", { queries: { tukhoa: key } });
    if (!response.ok) return null;
    return Response.success(parseList(response.html()));
}
