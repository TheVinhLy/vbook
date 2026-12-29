load("config.js");
function execute(url) {
    var response = get(url);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = Html.parse(response.json().data);
    var data = [];
    doc.select("a[href*='/chuong-']").forEach(function (a) {
        data.push({ name: a.text(), url: clean(a.attr("href")), host: BASE_URL });
    });
    return Response.success(data);
}
