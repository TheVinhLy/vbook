function execute() {
    var g = [["Sủng", "ngon-tinh-sung"], ["Ngược", "ngon-tinh-nguoc"], ["Nữ tôn", "nu-ton"], ["Cung đấu", "cung-dau"],
        ["Bách Hợp", "bach-hop"], ["Đam mỹ", "dam-my"], ["Điền văn", "dien-van"], ["Dị thế", "di-the"],
        ["Xuyên không", "xuyen-khong"], ["Trùng sinh", "trung-sinh"], ["Đồng nhân", "dong-nhan"],
        ["Huyền huyễn", "huyen-huyen"], ["Cổ đại", "co-dai"], ["Hiện đại", "hien-dai"], ["Khác", "khac"]];
    return Response.success(g.map(function (x) {
        return { title: x[0], input: "/" + x[1], script: "gen.js" };
    }));
}
