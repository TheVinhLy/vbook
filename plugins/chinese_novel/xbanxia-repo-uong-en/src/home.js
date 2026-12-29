load("config.js");
function execute() {
    return Response.success([
        { title: "Nam tần hot", input: "/list/2_1.html", script: "gen.js" },
        { title: "Xuyên không trọng sinh", input: "/list/5_1.html", script: "gen.js" },
        { title: "Ngôn tình hiện đại", input: "/list/3_1.html", script: "gen.js" },
        { title: "Ngôn tình cổ trang", input: "/list/4_1.html", script: "gen.js" },
        { title: "Huyền huyễn ngôn tình", input: "/list/11_1.html", script: "gen.js" }
    ]);
}
