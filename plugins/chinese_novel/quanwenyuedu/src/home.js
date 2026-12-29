load("config.js");
function execute() {
    return Response.success([
        { title: "奇幻玄幻", input: "/c/1.html", script: "gen.js" },
        { title: "武侠仙侠", input: "/c/2.html", script: "gen.js" },
        { title: "都市官场", input: "/c/3.html", script: "gen.js" },
        { title: "历史军事", input: "/c/4.html", script: "gen.js" },
        { title: "言情穿越", input: "/c/5.html", script: "gen.js" }
    ]);
}
