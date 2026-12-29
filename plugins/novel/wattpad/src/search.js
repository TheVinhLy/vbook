load("config.js");
function run(key, page) {
    var offset = page ? parseInt(page) : 0;
    var response = get(BASE_URL + "/api/v3/stories", { query: key, limit: String(LIMIT), offset: String(offset), language: String(lang()), fields: listFields() });
    if (!response.ok) return Response.error("HTTP " + response.status);
    var json = response.json();
    var stories = json.stories || [];
    var next = offset + LIMIT < (json.total || 0) ? String(offset + LIMIT) : "";
    return Response.success(toItems(stories), next);
}
function execute(key, page) {
    try {
        return run(key, page);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
