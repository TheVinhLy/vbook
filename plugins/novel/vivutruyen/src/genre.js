function execute() {
    var g = [
        ["Ngôn tình", "ngon-tinh"], ["Truyện teen", "truyen-teen"], ["Sủng", "sung"],
        ["Xuyên không", "xuyen-khong"], ["Ngược", "nguoc"], ["Hiện đại", "hien-dai"],
        ["Nữ cường", "nu-cuong"], ["Hệ thống", "he-thong"], ["Drama", "drama"],
        ["Cung đấu", "cung-dau"], ["Gia đấu", "gia-dau"], ["Cổ đại", "co-dai"],
        ["Trọng sinh", "trong-sinh"]
    ];
    return Response.success(g.map(function (x) {
        return { title: x[0], input: "/" + x[1] + "/", script: "gen.js" };
    }));
}
