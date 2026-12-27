function execute(url) {
    var response = fetch(url);
    if (!response.ok) return null;
    var c = response.html().select(".chuong-content");
    c.select("script, style, ins, iframe, .ads").remove();
    return Response.success(c.html());
}
