var BASE_URL = "https://www.deqixss.com";
var UA = "Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36";
function get(url, queries, headers) {
    var h = { "User-Agent": UA };
    if (headers) for (var k in headers) h[k] = headers[k];
    var opt = { method: "GET", headers: h };
    if (queries) opt.queries = queries;
    return fetch(url, opt);
}
function clean(u) {
    return u.replace(/^https?:\/\/(?:www\.)?(?:deqixss\.com|deqixs\.(?:cc|co|com))/, "");
}
function abs(u) {
    if (!u) return "";
    return u.indexOf("http") === 0 ? u : BASE_URL + u;
}
function coverOf(id) {
    return BASE_URL + "/files/article/image/" + Math.floor(parseInt(id) / 1000) + "/" + id + "/" + id + "s.jpg";
}
