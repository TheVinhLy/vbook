load("config.js");
function execute(url) {
    url = BASE_URL + clean(url).replace(/\/+$/, "") + "/";
    var response = get(url);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var max = 1;
    doc.select("#list-chapter ul.pagination li a").forEach(function (a) {
        var m = /trang-(\d+)/.exec(a.attr("href"));
        if (m && parseInt(m[1]) > max) max = parseInt(m[1]);
    });
    var data = [url];
    for (var i = 2; i <= max; i++) data.push(url + "trang-" + i + "/");
    return Response.success(data);
}
