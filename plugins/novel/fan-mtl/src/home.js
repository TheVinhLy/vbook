function execute() {
    return Response.success([
        { title: "Recent Novels", input: "/list/all/all-newstime-0.html", script: "gen.js" },
        { title: "Most Popular", input: "/list/all/all-onclick-0.html", script: "gen.js" },
        { title: "Recently Updated", input: "/list/all/all-lastdotime-0.html", script: "gen.js" }
    ]);
}
