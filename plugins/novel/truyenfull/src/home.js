function execute() {
    return Response.success([
        { title: "Mới cập nhật", input: "/danh-sach/truyen-moi/", script: "gen.js" },
        { title: "Truyện Hot", input: "/danh-sach/truyen-hot/", script: "gen.js" },
        { title: "Truyện Full", input: "/danh-sach/truyen-full/", script: "gen.js" },
        { title: "Tiên Hiệp Hay", input: "/danh-sach/tien-hiep-hay/", script: "gen.js" },
        { title: "Kiếm Hiệp Hay", input: "/danh-sach/kiem-hiep-hay/", script: "gen.js" },
        { title: "Ngôn Tình Hay", input: "/danh-sach/ngon-tinh-hay/", script: "gen.js" },
        { title: "Đam Mỹ Hay", input: "/danh-sach/dam-my-hay/", script: "gen.js" }
    ]);
}
