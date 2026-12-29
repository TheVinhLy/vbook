function execute() {
    var g = [["Action", "action"], ["Adventure", "adventure"], ["Comedy", "comedy"], ["Drama", "drama"], ["Ecchi", "ecchi"], ["Fantasy", "fantasy"], ["Harem", "harem"], ["Isekai", "isekai"], ["Mystery", "mystery"], ["Romance", "romance"], ["School Life", "school-life"], ["Sci-fi", "sci-fi"], ["Slice of Life", "slice-of-life"], ["Supernatural", "supernatural"], ["Tragedy", "tragedy"], ["Psychological", "psychological"], ["Horror", "horror"], ["Martial Arts", "martial-arts"], ["Mecha", "mecha"], ["Historical", "historical"], ["Adapted to Anime", "adapted-to-anime"], ["Adapted Manga", "adapted-manga"], ["Magic", "magic"], ["Seinen", "seinen"], ["Shounen", "shounen"], ["Shoujo", "shoujo"], ["Josei", "josei"], ["Gender Bender", "gender-bender"], ["Sports", "sports"], ["Web Novel", "web-novel"]];
    return Response.success(g.map(function (x) {
        return { title: x[0], input: "/the-loai/" + x[1] + "?sapxep=capnhat", script: "gen.js" };
    }));
}
