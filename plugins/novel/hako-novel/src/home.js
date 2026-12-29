function execute() {
    return Response.success([
        { title: "Mới cập nhật", input: "/danh-sach?sapxep=capnhat", script: "gen.js" },
        { title: "Truyện dịch", input: "/danh-sach?truyendich=1&sapxep=capnhat", script: "gen.js" },
        { title: "Truyện sáng tác", input: "/danh-sach?sangtac=1&sapxep=capnhat", script: "gen.js" },
        { title: "Xem nhiều", input: "/danh-sach?sapxep=topthang", script: "gen.js" },
        { title: "Truyện mới", input: "/danh-sach?sapxep=moinhat", script: "gen.js" },
        { title: "Hoàn thành", input: "/danh-sach?sapxep=capnhat&tinhtrang=3", script: "gen.js" }
    ]);
}
