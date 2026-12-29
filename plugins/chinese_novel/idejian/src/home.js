function execute() {
    return Response.success([
        { title: "玄幻", input: "/category?categoryId=877&resourcesId=8", script: "gen.js" },
        { title: "都市", input: "/category?categoryId=865&resourcesId=8", script: "gen.js" },
        { title: "仙侠", input: "/category?categoryId=879&resourcesId=8", script: "gen.js" },
        { title: "现代言情", input: "/category?categoryId=870&resourcesId=8", script: "gen.js" },
        { title: "古代言情", input: "/category?categoryId=888&resourcesId=8", script: "gen.js" }
    ]);
}
