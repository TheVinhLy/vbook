load("config.js");
function execute() {
    var response = get(BASE_URL + "/fenlei/");
    if (!response.ok) return Response.error("HTTP " + response.status);
    var data = [];
    var seen = {};
    response.html().select("a[href]").forEach(function (a) {
        var h = a.attr("href");
        var t = a.text().trim();
        if (!/^\/[a-z]+\/$/.test(h) || !/\(\d+部\)$/.test(t) || seen[h]) return;
        seen[h] = 1;
        data.push({ title: t.replace(/\(\d+部\)$/, ""), input: h, script: "gen.js" });
    });
    return Response.success(data);
}
