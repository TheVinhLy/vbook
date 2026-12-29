function execute() {
    var g = [["都市", 865], ["玄幻", 877], ["校园", 878], ["仙侠", 879], ["奇幻", 880], ["历史", 881], ["军事", 882], ["科幻", 883], ["武侠", 884], ["游戏", 885], ["竞技", 886], ["灵异", 887], ["现代言情", 870], ["古代言情", 888], ["青春校园", 890], ["同人作品", 891], ["惊悚恐怖", 893], ["幻想言情", 889]];
    return Response.success(g.map(function (x) {
        return { title: x[0], input: "/category?categoryId=" + x[1] + "&resourcesId=8", script: "gen.js" };
    }));
}
