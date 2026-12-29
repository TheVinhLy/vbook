load("config.js");
function execute() {
    return Response.success([
        { title: "最新上传", input: "/txt/", script: "gen.js" },
        { title: "穿越", input: "/txt/chuanyue/", script: "gen.js" },
        { title: "重生", input: "/txt/chongshengxiaoshuo/", script: "gen.js" },
        { title: "玄幻", input: "/txt/xuanhuan/", script: "gen.js" },
        { title: "都市", input: "/txt/dushi/", script: "gen.js" }
    ]);
}
