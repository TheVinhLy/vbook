function execute() {
    return Response.success([
        { title: "最新更新", input: "/booklists/update/", script: "gen.js" },
        { title: "新書入庫", input: "/booklists/newrelease/", script: "gen.js" },
        { title: "熱門排行", input: "/booklists/rank/", script: "gen.js" },
        { title: "全本小說", input: "/booklists/finish/", script: "gen.js" },
        { title: "小說大全", input: "/booklists/list/all_all_all/", script: "gen.js" }
    ]);
}
