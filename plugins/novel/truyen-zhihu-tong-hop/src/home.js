function execute() {
    return Response.success([
        { title: "Mới cập nhật", input: "/moi-cap-nhat/", script: "gen.js" },
        { title: "Truyện mới", input: "/truyen-moi/", script: "gen.js" },
        { title: "Truyện đề cử", input: "/truyen-de-cu/", script: "gen.js" },
        { title: "Hoàn thành", input: "/hoan-thanh/", script: "gen.js" }
    ]);
}
