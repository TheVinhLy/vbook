function execute() {
    var g = [["仙俠武俠", 2], ["玄幻奇幻", 8], ["都市言情", 3], ["穿越重生", 4], ["魔法異界", 1], ["游戲競技", 6], ["懸疑靈異", 5], ["日輕小說", 9], ["動漫同人", 14], ["軍事紀實", 10], ["歷史名著", 11]];
    return Response.success(g.map(function (x) {
        return { title: x[0], input: "/booklists/" + x[1] + "/", script: "gen.js" };
    }));
}
