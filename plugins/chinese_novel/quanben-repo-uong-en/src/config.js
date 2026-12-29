var BASE_URL = "https://quanben.io";
var UA = "Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36";
function get(url, queries, referer) {
    var h = { "User-Agent": UA };
    if (referer) h["Referer"] = referer;
    var opt = { method: "GET", headers: h };
    if (queries) opt.queries = queries;
    return fetch(url, opt);
}
function clean(u) {
    return u.replace(/^https?:\/\/(?:www\.|big5\.)?quanben\.io/, "");
}
function abs(u) {
    if (!u) return "";
    if (u.indexOf("//") === 0) return "https:" + u;
    return u.indexOf("http") === 0 ? u : BASE_URL + u;
}
