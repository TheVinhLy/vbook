load("config.js");
load("list.js");
function run(url, page) {
    if (!page) page = "1";
    var path = url.replace(BASE_URL, "");
    if (path.slice(-1) !== "/") path += "/";
    var u = BASE_URL + path + (page === "1" ? "" : "page/" + page + "/");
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
