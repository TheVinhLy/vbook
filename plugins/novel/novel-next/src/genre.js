function execute() {
    var g = [["Webnovel", "Webnovel"], ["Fantasy", "Fantasy"], ["Systemflow", "Systemflow"], ["Action", "Action"], ["Romance", "Romance"], ["Adventure", "Adventure"], ["Comedy", "Comedy"], ["Harem", "Harem"], ["Urban", "Urban"], ["Slice of Life", "Slice+of+Life"], ["Official Circles", "Official+Circles"], ["Science fiction", "Science+fiction"], ["Drama", "Drama"], ["Mystery", "Mystery"], ["Supernatural", "Supernatural"], ["Reincarnation", "Reincarnation"], ["Game", "Game"], ["Martial Arts", "Martial+Arts"], ["Xianxia", "Xianxia"], ["Wuxia", "Wuxia"], ["Xuanhuan", "Xuanhuan"], ["Historical", "Historical"], ["Horror", "Horror"], ["Josei", "Josei"], ["Psychological", "Psychological"], ["School Life", "School+Life"], ["Sports", "Sports"], ["Tragedy", "Tragedy"]];
    return Response.success(g.map(function (x) {
        return { title: x[0], input: "/genre/" + x[1] + "/", script: "gen.js" };
    }));
}
