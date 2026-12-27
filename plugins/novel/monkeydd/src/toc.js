load("config.js");
function execute(url) {
    var response = fetch(url);
    if (!response.ok) return null;
    var data = [];
    response.html().select(".list-chapters .episode-title a").forEach(function (a) {
        data.push({ name: a.text().trim(), url: a.attr("href"), host: BASE_URL });
    });
    data.reverse();
    return Response.success(data);
}
