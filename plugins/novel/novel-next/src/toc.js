load("config.js");
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = [];
    doc.select("ul.list-chapter a").forEach(function (a) {
        data.push({ name: a.text().trim(), url: clean(a.attr("href")), host: BASE_URL });
    });
    return Response.success(data);
}
