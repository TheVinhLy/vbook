load("config.js");
function execute(url) {
    url = url.replace(/\/+$/, "") + "/";
    var response = get(url);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var cover = doc.select("meta[property=og:image]").attr("content");
    var info = doc.select("ul.info-truyen");
    var author = "";
    info.select("li").forEach(function (li) {
        if (li.text().indexOf("Tác giả") >= 0) author = li.text().replace("Tác giả:", "").trim();
    });
    var genres = [];
    info.select("a[rel='category tag']").forEach(function (a) {
        genres.push({ title: a.text(), input: a.attr("href").replace(BASE_URL, ""), script: "gen.js" });
    });
    var ongoing = info.text().indexOf("Hoàn thành") < 0;
    return Response.success({
        name: doc.select("h1").first().text(),
        cover: cover,
        host: BASE_URL,
        author: author,
        description: doc.select(".noi-dung").html(),
        detail: info.text(),
        ongoing: ongoing,
        genres: genres
    });
}
