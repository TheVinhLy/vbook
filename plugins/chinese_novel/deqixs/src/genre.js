function execute() {
    var g = ["玄幻小说", "都市小说", "仙侠小说", "历史小说", "科幻小说", "诸天无限", "悬疑小说", "体育小说", "游戏小说", "综合其他"];
    return Response.success(g.map(function (t, i) {
        return { title: t, input: "/sort/" + (i + 1) + "/1.html", script: "gen.js" };
    }));
}
