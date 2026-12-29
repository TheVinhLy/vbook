load("config.js");
function execute() {
    var g = [["奇幻玄幻", 1], ["武侠仙侠", 2], ["都市官场", 3], ["历史军事", 4], ["言情穿越", 5], ["灵异悬疑", 6], ["游戏竞技", 7], ["青春耽美", 8], ["科幻同人", 9], ["经典畅销", 10]];
    return Response.success(g.map(function (x) {
        return { title: x[0], input: "/c/" + x[1] + ".html", script: "gen.js" };
    }));
}
