function execute() {
    return Response.success([
        { title: "Mới cập nhật", input: "/tim-kiem?o=0", script: "gen.js" },
        { title: "Truyện hoàn thành", input: "/tim-kiem?st=1", script: "gen.js" },
        { title: "Truyện convert", input: "/tim-kiem?t=1", script: "gen.js" },
        { title: "Ngôn tình", input: "/tim-kiem?tags=1", script: "gen.js" },
        { title: "Nữ phụ", input: "/tim-kiem?tags=2", script: "gen.js" }
    ]);
}
