load("config.js");
load("list.js");
function run(key, page) {
    var response;
    if (page && String(page).indexOf("result-") >= 0) {
        response = get(BASE_URL + String(page));
    } else {
        response = fetch(BASE_URL + "/e/search/index.php", {
            method: "POST",
            headers: { "User-Agent": UA, "Content-Type": "application/x-www-form-urlencoded" },
            body: "keyboard=" + encodeURIComponent(key) + "&show=" + encodeURIComponent("writer,title") + "&Submit22=" + encodeURIComponent("搜索")
        });
    }
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var data = parseList(doc);
    var next = data.length > 0 ? nextHref(doc) : "";
    return Response.success(data, next);
}
function execute(key, page) {
    try {
        return run(key, page);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
