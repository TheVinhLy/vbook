load("config.js");
function execute(url) {
    var u = clean(url);
    var slug = u.replace(/^\/novel\//, "").replace(/\.html.*$/, "");
    var response = get(BASE_URL + u);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var m = response.text().match(/([\d,]+)\s*<\/strong>\s*<small>Chapters/);
    var total = m ? parseInt(m[1].replace(/,/g, "")) : 100;
    var pages = Math.ceil(total / 100);
    if (pages < 1) pages = 1;
    var data = [];
    for (var i = 0; i < pages; i++) data.push("/e/extend/fy.php?page=" + i + "&wjm=" + slug);
    return Response.success(data);
}
