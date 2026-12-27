function execute() {
    var g = [
        ["Tiên hiệp", "tien-hiep"], ["Ngôn tình", "ngon-tinh"], ["Kiếm hiệp", "kiem-hiep"],
        ["Xuyên không", "xuyen-khong"], ["Điền văn", "dien-van"], ["Đô thị", "do-thi"],
        ["Quan trường", "quan-truong"], ["Cổ đại", "co-dai"], ["Sách hay", "sach-hay"]
    ];
    return Response.success(g.map(function (x) {
        return { title: x[0], input: "/" + x[1] + "/", script: "gen.js" };
    }));
}
