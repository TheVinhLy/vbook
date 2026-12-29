load("gen.js");
function execute(key, page) {
    try {
        return run("/search/do?keyword=" + encodeURIComponent(key), page);
    } catch (e) {
        return Response.error("Lỗi script: " + e);
    }
}
