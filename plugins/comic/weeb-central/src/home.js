load("config.js");
function execute() {
    return Response.success([
        { title: "Popular", input: "sort=Popularity", script: "gen.js" },
        { title: "Latest Updates", input: "sort=Latest Updates", script: "gen.js" },
        { title: "Recently Added", input: "sort=Recently Added", script: "gen.js" },
        { title: "Best Match", input: "sort=Subscribers", script: "gen.js" }
    ]);
}
