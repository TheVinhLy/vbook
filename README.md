# vbook

Kho plugin cho ứng dụng vBook, gộp từ nhiều repo cộng đồng và đã loại các plugin trùng nguồn hoặc có trang đã chết.

## Cách thêm vào vBook

Trong vBook vào Cài đặt > Extension > Thêm repo, rồi dán một trong hai link:

| Loại | Link |
|---|---|
| Nội dung thường | `https://raw.githubusercontent.com/TheVinhLy/vbook/main/plugin.json` |
| Nội dung 18+ | `https://raw.githubusercontent.com/TheVinhLy/vbook/main/plugin18.json` |

`repository.json` liệt kê cả hai file trên.

## Cấu trúc

- `plugin.json`, `plugin18.json`: danh sách plugin cho từng loại.
- `plugins/<type>/<tên>/`: `plugin.zip` và `icon.png` của từng plugin (type: novel, comic, chinese_novel, ...).
- `18/<type>/<tên>/`: như trên, cho plugin 18+.
- Bốn plugin viết mới (vivutruyen, webnovelvn, truyenhh, monkeydd) còn kèm mã nguồn `plugin.json` và `src/` trong cùng thư mục.

## Nguồn gốc

Gộp từ: duongden/vbook, Darkrai9x/vbook-extensions, seyah24/vbook-exts, Moleys/vbook-ext, khoa301020/vbook-ext, BanQuyY/Vbook, SoulGodEve9x9/Vbook-ext, B3x0m/vbook-ext, TamChau/vbook-extensions, hajljnopera/vbook-ext, dat-bi/ext-vbook. Bản quyền thuộc tác giả từng plugin.
