function execute(url) {
    var response = fetch(url);
    if (!response.ok) return null;
    var html = response.text();
    // Nội dung bị che bằng <span class="x-hash"></span> + CSS ::before { content: "từ" }. Ghép lại.
    var map = {};
    var re = /\.([A-Za-z0-9_-]+):before\s*\{\s*content:\s*"([^"]*)";?\s*\}/g;
    var m;
    while ((m = re.exec(html)) !== null) map[m[1]] = m[2];
    var doc = Html.parse(html);
    var c = doc.select("#chapter-content-render");
    c.select("span").forEach(function (sp) {
        var cls = (sp.attr("class") || "").split(" ")[0];
        if (map[cls] !== undefined) sp.html(map[cls]);
    });
    c.select("script, style, ins, iframe").remove();
    return Response.success(c.html());
}
