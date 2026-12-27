load("config.js");
load("list.js");
function run(url, page) {
    if (!page) page = "1";
    var path = url.replace(BASE_URL, "");
    var sep = path.indexOf("?") >= 0 ? "&" : "?";
    var response = get(BASE_URL + path + sep + "page=" + page);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = parseList(doc);
    var next = doc.select(".pagination a[href$='page=" + (parseInt(page) + 1) + "']").first();
    return Response.success(data, next ? String(parseInt(page) + 1) : "");
}

function execute(a, b) {
    try {
        return run(a, b);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
