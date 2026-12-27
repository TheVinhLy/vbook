load("config.js");
load("list.js");
function run(url, page) {
    if (!page) page = "1";
    var path = url.replace(BASE_URL, "");
    var q = "";
    var qi = path.indexOf("?");
    if (qi >= 0) { q = path.substring(qi); path = path.substring(0, qi); }
    path = path.replace(/\/+$/, "") + "/";
    var u = BASE_URL + path + (page === "1" ? "" : "page/" + page + "/") + q;
    var response = get(u);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var next = doc.select("a.page-numbers.next, a.page-numbers[href*='/page/" + (parseInt(page) + 1) + "/']").first();
    return Response.success(parseList(doc), next ? String(parseInt(page) + 1) : "");
}

function execute(a, b) {
    try {
        return run(a, b);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
