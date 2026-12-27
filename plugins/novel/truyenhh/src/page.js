load("config.js");
function execute(url) {
    url = url.replace(/\/+$/, "") + "/";
    var doc = fetch(url).html();
    var info = doc.select(".chuong-nav .cn-info").first();
    var total = 1;
    if (info) {
        var m = info.text().match(/\/\s*(\d+)/);
        if (m) total = parseInt(m[1]);
    }
    var list = [];
    for (var i = 1; i <= total; i++) list.push(url + "?tc=" + i);
    return Response.success(list);
}
