function execute() {
    var g = [["玄幻", "xuanhuan"], ["都市", "dushi"], ["言情", "yanqing"], ["穿越", "chuanyue"], ["青春", "qingchun"], ["仙侠", "xianxia"], ["灵异", "lingyi"], ["悬疑", "xuanyi"], ["历史", "lishi"], ["军事", "junshi"], ["游戏", "youxi"], ["竞技", "jingji"], ["科幻", "kehuan"], ["职场", "zhichang"], ["官场", "guanchang"], ["现言", "xianyan"], ["耽美", "danmei"], ["其它", "qita"]];
    return Response.success(g.map(function (x) {
        return { title: x[0], input: "/c/" + x[1] + ".html", script: "gen.js" };
    }));
}
