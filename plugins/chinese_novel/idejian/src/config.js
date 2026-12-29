var BASE_URL = "https://staticm.idejian.com";
var UA = "Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36";
function get(url) {
    return fetch(url, { method: "GET", headers: { "User-Agent": UA } });
}
function clean(u) {
    return u.replace(/^https?:\/\/[^\/]+/, "");
}
function abs(u) {
    if (!u) return "";
    if (u.indexOf("//") === 0) return "https:" + u;
    return u.indexOf("http") === 0 ? u : BASE_URL + u;
}
function bookId(url) {
    var m = String(url).match(/book\/(\d+)/) || String(url).match(/bookId=(\d+)/);
    return m ? m[1] : "";
}
