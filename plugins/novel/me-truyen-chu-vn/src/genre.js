function execute() {
    var g = [["Tiên Hiệp", "tien-hiep"], ["Kiếm Hiệp", "kiem-hiep"], ["Ngôn Tình", "ngon-tinh"], ["Đam Mỹ", "dam-my"], ["Bách Hợp", "bach-hop"], ["Quan Trường", "quan-truong"], ["Võng Du", "vong-du"], ["Khoa Huyễn", "khoa-huyen"], ["Hệ Thống", "he-thong"], ["Huyền Huyễn", "huyen-huyen"], ["Dị Giới", "di-gioi"], ["Dị Năng", "di-nang"], ["Quân Sự", "quan-su"], ["Lịch Sử", "lich-su"], ["Xuyên Không", "xuyen-khong"], ["Xuyên Nhanh", "xuyen-nhanh"], ["Trọng Sinh", "trong-sinh"], ["Trinh Thám", "trinh-tham"], ["Linh Dị", "linh-di"], ["Ngược", "nguoc"], ["Sủng", "sung"], ["Cung Đấu", "cung-dau"], ["Nữ Cường", "nu-cuong"], ["Gia Đấu", "gia-dau"], ["Đông Phương", "dong-phuong"], ["Đô Thị", "do-thi"], ["Điền Văn", "dien-van"], ["Mạt Thế", "mat-the"], ["Truyện Teen", "truyen-teen"], ["Nữ Phụ", "nu-phu"], ["Light Novel", "light-novel"]];
    return Response.success(g.map(function (x) {
        return { title: x[0], input: "/the-loai/" + x[1], script: "gen.js" };
    }));
}
