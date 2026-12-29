load("config.js");
function execute() {
    var response = get(BASE_URL + "/");
    if (!response.ok) return Response.error("HTTP " + response.status);
    var data = [];
    var seen = {};
    response.html().select("a[href^='/list/']").forEach(function (a) {
        var h = a.attr("href");
        var m = h.match(/^\/list\/([^\/]+)\/all-[a-z]+-0\.html$/);
        var t = a.text().trim();
        if (!m || m[1] === "all" || !t || seen[m[1]]) return;
        seen[m[1]] = 1;
        data.push({ title: t, input: "/list/" + m[1] + "/all-newstime-0.html", script: "gen.js" });
    });
    return Response.success(data);
}
