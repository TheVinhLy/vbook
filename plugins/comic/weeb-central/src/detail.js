load("config.js");
function execute(url) {
    var id = seriesId(url);
    var response = get(BASE_URL + "/series/" + id);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var h1 = doc.select("h1").first();
    var name = h1 ? h1.text().trim() : "";
    var info = {};
    doc.select("li").forEach(function (li) {
        var st = li.select("strong").first();
        if (!st) return;
        var k = st.text().replace(/[:：]\s*$/, "").trim();
        if (k && !info[k]) info[k] = li.text().replace(st.text(), "").trim();
    });
    var author = info["Author(s)"] || "";
    var status = info["Status"] || "";
    var desc = "";
    doc.select("li").forEach(function (li) {
        var st = li.select("strong").first();
        if (st && st.text().indexOf("Description") === 0) desc = li.select("p").first() ? li.select("p").first().html() : "";
    });
    var genres = [];
    doc.select("a[href*=included_tag]").forEach(function (a) {
        genres.push({ title: a.text().trim(), input: "sort=Popularity&included_tag=" + encodeURIComponent(a.text().trim()), script: "gen.js" });
    });
    return Response.success({
        name: name,
        cover: "https://temp.compsci88.com/cover/fallback/" + id + ".jpg",
        host: BASE_URL,
        author: author,
        description: desc,
        detail: "Status: " + status + "<br>Type: " + (info["Type"] || "") + "<br>Released: " + (info["Released"] || ""),
        ongoing: status.indexOf("Complete") < 0,
        genres: genres
    });
}
