load("config.js");
function execute(url) {
    var response = get(url);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var data = [];
    response.html().select(".list-chapters .episode-title a").forEach(function (a) {
        data.push({ name: a.text().trim(), url: a.attr("href"), host: BASE_URL });
    });
    data.reverse();
    return Response.success(data);
}
