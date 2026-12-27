load("config.js");
function execute(url) {
    url = url.replace(/\/+$/, "") + "/";
    var response = get(url);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = [];
    doc.select(".uk-switcher > li").first().select("a.chap-title").forEach(function (a) {
        data.push({ name: a.text(), url: a.attr("href"), host: BASE_URL });
    });
    data.reverse();
    return Response.success(data);
}
