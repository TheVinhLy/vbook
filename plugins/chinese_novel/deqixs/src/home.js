function execute() {
    return Response.success([
        { title: "全部小说", input: "/sort/0/1.html", script: "gen.js" },
        { title: "全本小说", input: "/modules/article/toplist.php?order=allvisit&fullflag=1", script: "gen.js" },
        { title: "玄幻小说", input: "/sort/1/1.html", script: "gen.js" },
        { title: "都市小说", input: "/sort/2/1.html", script: "gen.js" },
        { title: "仙侠小说", input: "/sort/3/1.html", script: "gen.js" }
    ]);
}
