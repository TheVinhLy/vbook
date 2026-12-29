function execute() {
    return Response.success([
        { title: "玄幻", input: "/c/xuanhuan.html", script: "gen.js" },
        { title: "都市", input: "/c/dushi.html", script: "gen.js" },
        { title: "言情", input: "/c/yanqing.html", script: "gen.js" },
        { title: "穿越", input: "/c/chuanyue.html", script: "gen.js" },
        { title: "仙侠", input: "/c/xianxia.html", script: "gen.js" },
        { title: "历史", input: "/c/lishi.html", script: "gen.js" }
    ]);
}
