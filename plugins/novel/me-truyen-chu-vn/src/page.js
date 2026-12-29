load("config.js");
function execute(url) {
    var response = get(BASE_URL + clean(url));
    if (!response.ok) return Response.error("HTTP " + response.status);
    var html = response.html().html();
    var m = /var rid = '(\d+)'/.exec(html);
    if (!m) return Response.error("Không tìm thấy mã truyện");
    var cnt = /Số chương\s*:?\s*(?:<[^>]+>\s*)*(\d+)/.exec(html);
    var pages = 1;
    var all = html.match(/page\(\d+,(\d+)\)/g);
    if (all) {
        for (var i = 0; i < all.length; i++) {
            var n = parseInt(/,(\d+)\)/.exec(all[i])[1]);
            if (n > pages) pages = n;
        }
    }
    if (!all && cnt) pages = Math.ceil(parseInt(cnt[1]) / 100);
    var data = [];
    for (var j = 1; j <= pages; j++) data.push(BASE_URL + "/get/listchap/" + m[1] + "?page=" + j);
    return Response.success(data);
}
