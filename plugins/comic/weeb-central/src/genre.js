load("config.js");
function execute() {
    var tags = ["Action", "Adventure", "Comedy", "Drama", "Fantasy", "Harem", "Horror", "Isekai", "Martial Arts", "Mystery", "Psychological", "Romance", "School Life", "Sci-fi", "Seinen", "Shoujo", "Shounen", "Slice of Life", "Supernatural", "Tragedy"];
    var out = [
        { title: "Manga", input: "sort=Popularity&included_type=Manga", script: "gen.js" },
        { title: "Manhwa", input: "sort=Popularity&included_type=Manhwa", script: "gen.js" },
        { title: "Manhua", input: "sort=Popularity&included_type=Manhua", script: "gen.js" }
    ];
    tags.forEach(function (t) {
        out.push({ title: t, input: "sort=Popularity&included_tag=" + encodeURIComponent(t), script: "gen.js" });
    });
    return Response.success(out);
}
