load("config.js");
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var item = doc.select("div.item").first();
    var spans = item.select(".itemtxt p span");
    var status = spans.size() > 0 ? spans.get(0).text() : "";
    var genres = [];
    var author = "";
    item.select(".itemtxt p a").forEach(function (a) {
        var t = a.text();
        if (t.indexOf("作者") === 0) author = t.replace(/^作者[：:]?/, "").trim();
    });
    var desc = "";
    doc.select("div.des").forEach(function (d) {
        if (!desc && d.text().trim().length > 0) desc = d.html();
    });
    var img = item.select("img").first();
    return Response.success({
        name: item.select("h1 a").first().text().trim(),
        cover: img ? abs(img.attr("src")) : "",
        host: BASE_URL,
        author: author,
        description: desc,
        detail: item.select("h1 i").text() + " " + status + (spans.size() > 1 ? " " + spans.get(1).text() : ""),
        ongoing: status.indexOf("完结") < 0 && status.indexOf("完本") < 0,
        genres: genres
    });
}
