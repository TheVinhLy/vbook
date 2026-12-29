var BASE_URL = "https://www.8book.com";
var UA = "Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36";
function get(url, queries) {
    var opt = { method: "GET", headers: { "User-Agent": UA } };
    if (queries) opt.queries = queries;
    var r = fetch(url, opt);
    if (!r.ok && r.status !== 404) r = fetch(url, opt);
    return r;
}
function clean(u) {
    return u.replace(/^(?:https?:)?\/\/[^\/]+/, "");
}
function abs(u) {
    if (!u) return "";
    if (u.indexOf("//") === 0) return "https:" + u;
    return u.indexOf("http") === 0 ? u : BASE_URL + u;
}
