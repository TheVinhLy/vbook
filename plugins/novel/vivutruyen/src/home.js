function execute() {
    return Response.success([
        { title: "Mới cập nhật", input: "/moi-cap-nhat/", script: "gen.js" },
        { title: "Mới nhất", input: "/moi-nhat/", script: "gen.js" },
        { title: "Xem nhiều", input: "/xem-nhieu/", script: "gen.js" },
        { title: "Đề cử", input: "/de-cu/", script: "gen.js" }
    ]);
}
