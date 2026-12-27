function execute(url) {
    var response = fetch(url);
    if (!response.ok) return null;
    var doc = response.html();
    var c = doc.select(".reading");
    c.select("script, style, ins, iframe, .ads, a").remove();
    return Response.success(c.html());
}
