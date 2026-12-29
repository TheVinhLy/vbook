var BASE_URL = "https://metruyenchu.com.vn";
var UA = "Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36";
function get(url, queries) {
    var opt = { method: "GET", headers: { "User-Agent": UA, "X-Requested-With": "XMLHttpRequest" } };
    if (queries) opt.queries = queries;
    return fetch(url, opt);
}
function clean(u) {
    return u.replace(/^https?:\/\/[^\/]+/, "");
}
