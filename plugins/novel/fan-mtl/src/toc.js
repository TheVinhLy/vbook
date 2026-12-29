load("config.js");
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) {
        if (response.status === 429) return Response.error("Trang đang giới hạn tốc độ (HTTP 429), hãy đợi một lúc rồi thử lại");
        return Response.error("HTTP " + response.status);
    }
    var data = [];
    response.html().select("ul.chapter-list li a").forEach(function (a) {
        var h = a.attr("href");
        if (!/_\d+\.html$/.test(h)) return;
        data.push({ name: a.select(".chapter-title").text().trim() || a.text().replace(/\s+/g, " ").trim(), url: clean(h), host: BASE_URL });
    });
    return Response.success(data);
}
