load("config.js");
function execute(url) {
    var path = clean(url).replace(/\?.*$/, "").replace(/\/+$/, "") + "/";
    var response = get(BASE_URL + path);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var max = 1;
    response.html().select(".chapter-pagination a.page-link-custom").forEach(function (a) {
        var m = /ch_page=(\d+)/.exec(a.attr("href"));
        if (m && parseInt(m[1]) > max) max = parseInt(m[1]);
    });
    var data = [];
    for (var i = max; i >= 1; i--) data.push(BASE_URL + path + "?ch_page=" + i);
    return Response.success(data);
}
