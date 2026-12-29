load("config.js");
function execute(url) {
    var id = storyId(url);
    var response = get(BASE_URL + "/api/v3/stories/" + id, { fields: "parts(id,title)" });
    if (!response.ok) return Response.error("HTTP " + response.status);
    var parts = response.json().parts || [];
    var data = parts.map(function (p, i) {
        return { name: (p.title && p.title.trim()) || ("Chương " + (i + 1)), url: BASE_URL + "/apiv2/storytext?id=" + p.id, host: BASE_URL };
    });
    return Response.success(data);
}
