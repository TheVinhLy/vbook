load("config.js");
function execute() {
    return Response.success([
        { title: "Đang hot", input: "hot", script: "gen.js" },
        { title: "Mới cập nhật", input: "new", script: "gen.js" },
        { title: "Lãng mạn", input: "hot|4", script: "gen.js" },
        { title: "Fanfiction", input: "hot|6", script: "gen.js" },
        { title: "Huyền huyễn", input: "hot|3", script: "gen.js" }
    ]);
}
