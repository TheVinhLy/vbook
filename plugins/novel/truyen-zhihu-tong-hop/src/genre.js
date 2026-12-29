function execute() {
    var g = [["Hiện đại", "hien-dai"], ["Cổ Đại", "co-dai"], ["Trọng Sinh", "trong-sinh"], ["Ngôn Tình", "ngon-tinh"], ["Showbiz", "showbiz"], ["Thanh Xuân Vườn Trường", "thanh-xuan-vuon-truong"], ["Hư Cấu Kỳ Ảo", "hu-cau-ky-ao"], ["Dị Năng", "di-nang"], ["Ngọt", "ngot"], ["Trinh thám", "trinh-tham"], ["Tổng Tài", "tong-tai"], ["Action", "action"], ["Báo thù", "bao-thu"], ["Bình Luận Cốt Truyện", "binh-luan-cot-truyen"], ["Chữa Lành", "chua-lanh"], ["Truyện khác", "truyen-khac"]];
    return Response.success(g.map(function (x) {
        return { title: x[0], input: "/the-loai/" + x[1] + "/", script: "gen.js" };
    }));
}
