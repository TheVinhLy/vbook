load("config.js");
function execute(url) {
    var id = bookId(url);
    if (!id) return Response.error("URL không hợp lệ");
    var response = get(BASE_URL + "/book/" + id);
    if (!response.ok) return Response.error("HTTP " + response.status);
    var doc = response.html();
    var info = doc.select(".bookview").first();
    var title = doc.select("title").text().split("手机阅读")[0].trim();
    var cover = doc.select(".cover img").first();
    var au = doc.select(".author").first();
    var brief = doc.select(".brief_intro").first();
    var st = doc.select(".icon_tag").first();
    var ongoing = !(st && st.text().indexOf("完结") >= 0);
    var desc = brief ? brief.text().replace(/^内容简介[：:]?\s*/, "").trim() : "";
    var wc = doc.select(".font_num").first();
    return Response.success({
        name: title,
        cover: cover ? abs(cover.attr("src")) : "",
        host: BASE_URL,
        author: au ? au.text().trim() : "",
        description: desc,
        detail: wc ? wc.text().trim() : "",
        ongoing: ongoing,
        genres: []
    });
}
