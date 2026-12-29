load("config.js");
load("list.js");
function run(key, page) {
    var response;
    var sid = "";
    var p = 0;
    if (page && String(page).indexOf("_") > 0) {
        var parts = String(page).split("_");
        sid = parts[0];
        p = parseInt(parts[1]);
        response = get(BASE_URL + "/e/search/result/index.php", { page: String(p), searchid: sid });
    } else {
        response = fetch(BASE_URL + "/e/search/index.php", {
            method: "POST",
            headers: { "User-Agent": UA, "Content-Type": "application/x-www-form-urlencoded" },
            body: "show=title&tempid=1&tbname=news&keyboard=" + encodeURIComponent(key)
        });
    }
    if (!response.ok) return Response.error("HTTP " + response.status);
    var html = response.text();
    var doc = response.html();
    var data = parseList(doc);
    var m = html.match(/searchid=(\d+)/);
    if (m) sid = m[1];
    var next = "";
    if (data.length >= 20 && sid) {
        var np = "page=" + (p + 1) + "&amp;searchid=" + sid;
        if (html.indexOf(np) >= 0 || html.indexOf("page=" + (p + 1) + "&searchid=" + sid) >= 0) next = sid + "_" + (p + 1);
    }
    return Response.success(data, next);
}
function execute(a, b) {
    try {
        return run(a, b);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
