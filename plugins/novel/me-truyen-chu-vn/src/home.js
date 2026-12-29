function execute() {
    return Response.success([
        { title: "Truyện Hot", input: "/danh-sach/truyen-hot", script: "gen.js" },
        { title: "Truyện Full", input: "/danh-sach/truyen-full", script: "gen.js" },
        { title: "Ngôn Tình Hay", input: "/danh-sach/truyen-ngon-tinh-hay", script: "gen.js" },
        { title: "Ngôn Tình Hoàn", input: "/danh-sach/truyen-ngon-tinh-hoan", script: "gen.js" },
        { title: "Đam Mỹ Hay", input: "/danh-sach/truyen-dam-my-hay", script: "gen.js" },
        { title: "Tiên Hiệp Hay", input: "/danh-sach/truyen-tien-hiep-hay", script: "gen.js" },
        { title: "Kiếm Hiệp Hay", input: "/danh-sach/truyen-kiem-hiep-hay", script: "gen.js" },
        { title: "Truyện Teen Hay", input: "/danh-sach/truyen-teen-hay", script: "gen.js" }
    ]);
}
