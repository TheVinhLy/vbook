load("config.js");
function execute(url) {
    var id = storyId(url);
    var response = get(BASE_URL + "/api/v3/stories/" + id, { fields: "id,title,user(name),cover,description,completed,tags,numParts" });
    if (!response.ok) return Response.error("HTTP " + response.status);
    var s = response.json();
    var genres = (s.tags || []).slice(0, 8).map(function (t) {
        return { title: t, input: "", script: "gen.js" };
    });
    return Response.success({
        name: s.title,
        cover: s.cover || "",
        host: BASE_URL,
        author: s.user ? s.user.name : "",
        description: String(s.description || "").replace(/\n/g, "<br>"),
        detail: "Số chương: " + (s.numParts || 0),
        ongoing: !s.completed,
        genres: []
    });
}
