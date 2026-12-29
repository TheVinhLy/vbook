load("config.js");
function execute(url) {
    var u = String(url);
    if (u.indexOf("http") !== 0) u = BASE_URL + u;
    var response = get(u);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    doc.select("script, style").remove();
    var html = doc.select("body").html();
    html = html.replace(/^\s*<body[^>]*>/i, "").replace(/<\/body>\s*$/i, "");
    html = html.replace(/<p[^>]*>\s*(<br\s*\/?>)?\s*<\/p>/gi, "").replace(/\sdata-p-id="[^"]*"/g, "").trim();
    if (!html) return Response.error("Chương trống");
    return Response.success(html);
}
