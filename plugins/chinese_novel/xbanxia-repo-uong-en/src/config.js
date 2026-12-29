var BASE_URL = "https://www.xbanxia.cc";
var UA = "Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36";
function get(url, queries) {
    var opt = { method: "GET", headers: { "User-Agent": UA } };
    if (queries) opt.queries = queries;
    return fetch(url, opt);
}
function clean(u) {
    return u.replace(/^https?:\/\/(?:www\.)?x?banxia\.cc/, "");
}
function abs(u) {
    if (!u) return "";
    return u.indexOf("http") === 0 ? u : BASE_URL + u;
}
