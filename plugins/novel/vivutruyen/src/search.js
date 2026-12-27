load("config.js");
load("list.js");
function run(key, page) {
    if (!page) page = "1";
    var u = BASE_URL + "/" + (page === "1" ? "" : "page/" + page + "/") + "?s=" + encodeURIComponent(key);
    var response = get(u);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = parseList(doc);
    var next = doc.select("ul.pagination li.active + li a").first() ? String(parseInt(page) + 1) : "";
    return Response.success(data, next);
}

function execute(a, b) {
    try {
        return run(a, b);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
