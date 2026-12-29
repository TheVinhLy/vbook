load("config.js");
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = [];
    doc.select(".book-list li a").forEach(function (a) {
        var h = a.attr("href");
        if (!h) return;
        data.push({ name: a.text().trim(), url: clean(h), host: BASE_URL });
    });
    return Response.success(data);
}
