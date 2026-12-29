load("config.js");
function run(input, page) {
    var offset = page ? parseInt(page) : 0;
    var q = { limit: String(LIMIT), offset: String(offset), language: String(lang()), fields: listFields() };
    var parts = String(input).split("|");
    q.filter = parts[0] || "hot";
    if (parts[1]) q.category = parts[1];
    var response = get(BASE_URL + "/api/v3/stories", q);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var json = response.json();
    var stories = json.stories || [];
    var next = offset + LIMIT < (json.total || 0) ? String(offset + LIMIT) : "";
    return Response.success(toItems(stories), next);
}
function execute(a, b) {
    try {
        return run(a, b);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
