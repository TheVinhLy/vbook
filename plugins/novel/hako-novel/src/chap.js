load("config.js");
var B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function b64bytes(s) {
    s = s.replace(/[^A-Za-z0-9+\/]/g, "");
    var out = [];
    var buf = 0, bits = 0;
    for (var i = 0; i < s.length; i++) {
        buf = (buf << 6) | B64.indexOf(s.charAt(i));
        bits += 6;
        if (bits >= 8) {
            bits -= 8;
            out.push((buf >> bits) & 255);
            buf = buf & ((1 << bits) - 1);
        }
    }
    return out;
}
function utf8(b) {
    var s = "";
    for (var i = 0; i < b.length; ) {
        var c = b[i++];
        if (c < 128) s += String.fromCharCode(c);
        else if (c < 224) s += String.fromCharCode(((c & 31) << 6) | (b[i++] & 63));
        else if (c < 240) {
            s += String.fromCharCode(((c & 15) << 12) | ((b[i++] & 63) << 6) | (b[i++] & 63));
        } else {
            var cp = ((c & 7) << 18) | ((b[i++] & 63) << 12) | ((b[i++] & 63) << 6) | (b[i++] & 63);
            cp -= 65536;
            s += String.fromCharCode(55296 + (cp >> 10), 56320 + (cp & 1023));
        }
    }
    return s;
}
function decode(part, key) {
    var b = b64bytes(part);
    for (var i = 0; i < b.length; i++) b[i] = b[i] ^ key.charCodeAt(i % key.length);
    return utf8(b);
}
function execute(url) {
    var u = url.indexOf("http") === 0 ? url : BASE_URL + url;
    var response = get(u);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var box = doc.select("#chapter-content").first();
    if (!box) return Response.error("Không đọc được chương");
    var prot = doc.select("#chapter-c-protected").first();
    var html = "";
    if (prot) {
        var key = prot.attr("data-k");
        var arr = JSON.parse(prot.attr("data-c"));
        arr.sort(function (a, b) { return parseInt(a.substring(0, 4), 10) - parseInt(b.substring(0, 4), 10); });
        for (var i = 0; i < arr.length; i++) html += decode(arr[i].substring(4), key);
        prot.remove();
    }
    box.select("p[style*=none], script, style, iframe, ins, .ads").remove();
    html = box.html() + html;
    html = html.replace(/\[note(\d+)\]/gi, "");
    return Response.success(html);
}
