load("config.js");
function execute() {
    var g = [["耽美同人", 1], ["男頻熱文", 2], ["現代情感", 3], ["古裝迷情", 4], ["穿越重生", 5], ["其他言情", 6], ["臺灣言情", 7], ["網游科幻", 8], ["恐怖推理", 9], ["仙俠言情", 10], ["玄幻言情", 11], ["BG同人", 12]];
    return Response.success(g.map(function (x) {
        return { title: x[0], input: "/list/" + x[1] + "_1.html", script: "gen.js" };
    }));
}
