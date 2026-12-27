load("config.js");
function execute(url) {
    var response = fetch(url);
    if (!response.ok) return null;
    var data = [];
    response.html().select(".chuong-row a").forEach(function (a) {
        data.push({ name: a.text().trim(), url: a.attr("href"), host: BASE_URL });
    });
    return Response.success(data);
}
