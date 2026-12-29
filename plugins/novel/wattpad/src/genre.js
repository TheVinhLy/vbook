load("config.js");
function execute() {
    var g = [["Lãng mạn", 4], ["Khoa học viễn tưởng", 5], ["Huyền huyễn", 3], ["Hài hước", 7], ["Siêu nhiên", 12], ["Bí ẩn / Giật gân", 8], ["Kinh dị", 9], ["Phiêu lưu", 11], ["Lịch sử", 23], ["Tuổi teen", 1], ["Fanfiction", 6], ["Thơ", 2], ["Truyện ngắn", 17], ["Tổng hợp", 21], ["ChickLit", 24], ["Hành động", 14], ["Ma cà rồng", 18], ["Người sói", 22], ["Tâm linh", 13], ["Phi hư cấu", 16], ["Kinh điển", 10], ["Ngẫu nhiên", 19]];
    var out = [{ title: "Hot nhất", input: "hot", script: "gen.js" }, { title: "Mới nhất", input: "new", script: "gen.js" }];
    g.forEach(function (x) {
        out.push({ title: x[0], input: "hot|" + x[1], script: "gen.js" });
    });
    return Response.success(out);
}
