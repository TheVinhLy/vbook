load("config.js");
function execute(url) {
    var id = bookId(url);
    if (!id) return Response.error("URL không hợp lệ");
    var data = [];
    var total = 1;
    for (var p = 1; p <= total && p <= 300; p++) {
        var response = fetch("https://qq.idejian.com/api/qq/catalog/" + id + "?page=" + p, { method: "GET", headers: { "User-Agent": UA } });
        if (!response.ok) { if (data.length) break; return Response.error("HTTP " + response.status); }
        var j = response.json();
        if (!j || !j.body || !j.body.chapterList) { if (data.length) break; return Response.error("Không có mục lục"); }
        if (j.body.pageInfo && j.body.pageInfo.totalPage) total = j.body.pageInfo.totalPage;
        j.body.chapterList.forEach(function (c) {
            data.push({ name: c.name, url: "/book/" + id + "/" + c.id + ".html", host: BASE_URL });
        });
    }
    return Response.success(data);
}
