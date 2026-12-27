function execute() {
    return Response.success([
        { title: "Truyện mới", input: "/truyen-moi.html", script: "gen.js" },
        { title: "Truyện hoàn thành", input: "/truyen-hoan-thanh.html", script: "gen.js" },
        { title: "Truyện sáng tác", input: "/truyen-sang-tac.html", script: "gen.js" },
        { title: "Truyện audio", input: "/truyen-audio.html", script: "gen.js" }
    ]);
}
