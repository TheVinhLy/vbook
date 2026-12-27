load("config.js");
function execute(url) {
    url = url.replace(/\/+$/, "") + "/";
    var response = get(url);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var max = 1;
    doc.select(".chapters-pagination a[data-page]").forEach(function (a) {
        var n = parseInt(a.attr("data-page"));
        if (n > max) max = n;
    });
    var list = [];
    for (var i = 1; i <= max; i++) list.push(i === 1 ? url : url + i + "/");
    return Response.success(list);
}
