function execute() {
    return Response.success([
        { title: "Mới cập nhật", input: "/all/", script: "gen.js" },
        { title: "Mới đăng", input: "/truyen-moi-dang/", script: "gen.js" },
        { title: "Yêu thích nhất", input: "/truyen-duoc-yeu-thich-nhat/", script: "gen.js" },
        { title: "Truyện full", input: "/truyen-full/", script: "gen.js" }
    ]);
}
