load("config.js");
function execute() {
    var doc = fetch(BASE_URL + "/truyen/").html();
    var seen = {}, data = [];
    doc.select("a[href*='/the-loai/']").forEach(function (a) {
        var h = a.attr("href").replace(BASE_URL, "");
        if (!seen[h] && a.text().trim()) {
            seen[h] = 1;
            data.push({ title: a.text().trim(), input: h, script: "gen.js" });
        }
    });
    return Response.success(data);
}
