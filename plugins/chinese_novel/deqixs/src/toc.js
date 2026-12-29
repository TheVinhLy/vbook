load("config.js");
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = [];
    // "#list-chapterAll" holds the full list oldest-first; the first <dl> block only shows the latest few.
    var box = doc.select("#list-chapterAll");
    var links = box.size() > 0 ? box.select("a") : doc.select("dl dd a");
    links.forEach(function (a) {
        var h = clean(a.attr("href"));
        if (!/\/books\/\d+\/\d+\.html$/.test(h)) return;
        data.push({ name: a.text().trim(), url: h, host: BASE_URL });
    });
    if (box.size() === 0) data.reverse();
    return Response.success(data);
}
