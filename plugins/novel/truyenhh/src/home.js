function execute() {
    return Response.success([
        { title: "Mới cập nhật", input: "/truyen/", script: "gen.js" },
        { title: "Xem nhiều", input: "/truyen/?sort=xem", script: "gen.js" },
        { title: "Đánh giá cao", input: "/truyen/?sort=danhgia", script: "gen.js" },
        { title: "Nhiều chương", input: "/truyen/?sort=chuong", script: "gen.js" }
    ]);
}
