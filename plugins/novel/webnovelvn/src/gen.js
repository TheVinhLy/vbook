load("config.js");
load("list.js");
function run(url, page) {
    if (!page) page = "1";
    var path = url.replace(BASE_URL, "").replace(/\/+$/, "");
    var u = BASE_URL + path + "/" + (page === "1" ? "" : page + "/");
    var response = get(u);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = parseList(doc);
    var hasNext = doc.select(".chapters-pagination a[data-page=" + (parseInt(page) + 1) + "]").first();
    return Response.success(data, hasNext ? String(parseInt(page) + 1) : "");
}

function execute(a, b) {
    try {
        return run(a, b);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
