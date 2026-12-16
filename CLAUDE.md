# Kẻ Săn Sao: ghi chú bàn giao cho Claude Code

Game săn quái 3D góc nhìn thứ ba, chạy trên trình duyệt (điện thoại nằm ngang và máy tính), cài được như PWA. Toàn bộ game nằm trong `index.html`.

## Cấu trúc thư mục

- `index.html`: toàn bộ giao diện, CSS và mã game (một thẻ `<script>` duy nhất, bọc trong IIFE).
- `three.min.js`: three.js r128, bản global `THREE` (không dùng ES module).
- `manifest.webmanifest`, `sw.js`, `icons/`: phần PWA.
- `tests/regression.js`: bài kiểm tra tự động bằng Playwright (xem cuối file).

Đưa lên GitHub Pages: đẩy tất cả lên thư mục gốc của repo. Mỗi lần đổi `three.min.js` hoặc icon thì tăng số trong `const C='kss-vN'` ở `sw.js`. Đổi `index.html` thì không cần (trang được tải theo kiểu ưu tiên mạng).

## Các khối chính trong `index.html` (theo thứ tự)

1. **Địa hình**: `POI` (toạ độ các địa điểm), `rawH`/`H` (hàm độ cao), lưới `gh` và `Y(x,z)` (độ cao dùng lúc chạy), `biomeAt`.
2. **Cảnh vật**: cây (ba cỡ, mảng `TREES`, `BIGT` là đại thụ có va chạm), cỏ, dương xỉ, dây leo, bóng cây.
3. **Bầu trời**: vòm trời đổi màu, mây, hành tinh, quầng mặt trời, hai dãy núi xa, đom đóm, mưa/tuyết/bão cát.
4. **Mô hình**: lớp `BP` (dựng lưới có xương từ các ống nối khớp), `buildHunter`, `buildSoldier`, `buildBug`. Bảng `CARRY`, `AP`, `atkPose` là tư thế cầm và đòn đánh của thợ săn.
5. **Dữ liệu**: `DEF` (mọi loài quái, boss, lính), `WM` (vũ khí cận chiến), `WR` (tầm xa), `PK` (bảng sinh quái theo vùng và ngày/đêm), `WIND`/`CDN` (thời gian ra đòn và hồi chiêu của boss).
6. **Trạng thái**: `P` (người chơi), `S` (tiến trình, được lưu), `env`/`W` (môi trường, thời tiết).
7. **Lớp `Ent`**: AI của mọi sinh vật. Các trạng thái: `idle, chase, wind, act, rec, tired, flee, toTree, climb, perch`.
8. **Vật thể thế giới**: tàu, hòm đồ, câu đố đền đá và xác tàu, hang boss, bến thuyền, khúc gỗ.
9. **Lưu game**: `localStorage`, khoá `kss_save_v1`.
10. **Giao diện và điều khiển**: bảng `act`, cần ảo, nút bấm, `HELP`, `openShip`, `openLog`.
11. **Vòng lặp**: `updEnv`, `updP`, `updWorld`, `updCam`, `updHud`, `update`, `draw`.

## Việc hay làm

- **Thêm loài quái**: thêm một mục vào `DEF` (trường `b` là tham số dựng hình cho `buildBug`), rồi thêm tên vào bảng `PK`. Cờ hành vi có sẵn: `ranged, needle, gun, suicide, latch, ambush, stealth, fly, chill, climb, aqua, brood, boom`. Boss lớn dùng `apex:1`, đầu lĩnh dùng `mini:1` kèm `at:[x,z]`, cả hai cần `atk:[...]` và `stagT`.
- **Thêm vũ khí**: thêm vào `WM` hoặc `WR`, thêm biểu tượng vào `WI`, thêm tư thế vào `CARRY`/`AP` nếu là cận chiến, thêm lưới vào `buildHunter`.
- **Thêm địa điểm**: thêm vào `POI` (địa hình tự san phẳng quanh đó), dựng vật thể trong khối vật thể thế giới, thêm lời kể vào `LORE`.

## Quy ước

- Nhân vật là thiết kế riêng của game. Không dựng theo nhân vật có bản quyền.
- Chữ trong game là tiếng Việt. Nút bấm chỉ có biểu tượng, phần giải thích nằm trong "Bảng nút bấm".
- Thiết kế cho điện thoại trước: giữ số sinh vật cùng lúc thấp (8 ban ngày, 12 ban đêm), không dùng bóng đổ thật, không dùng hậu kỳ.
- Bản lưu cũ phải vẫn nạp được: thêm trường mới vào `S`/`P` thì đặt giá trị mặc định.

## Kiểm tra

Trang có móc kiểm tra: đặt `window.__TEST=1` trước khi tải thì vòng lặp không tự chạy, và `window.G` cho phép điều khiển từ ngoài (`G.start('new')`, `G.update(dt)`, `G.draw()`, `G.spawn(k,x,z)`, `G.hurt(...)`, `G.P`, `G.S()`, `G.ents()`, `G.act`, `G.setCam`, `G.POI`).

Chạy `node tests/regression.js` (cần Playwright và Chrome; sửa đường dẫn ở đầu file cho đúng máy). Bài này đánh thử mọi boss với đủ vũ khí, đi đêm ở bốn vùng, cho nhân vật ngã rồi hồi sinh, mở menu tàu, và báo lỗi JavaScript nếu có. Kết quả mong đợi: `ERRS 0`.

## Việc còn dang dở

- Nhân vật là hình dựng bằng code, dự kiến thay bằng model từ Tripo/Meshy (thợ săn gắn xương qua Mixamo).
- Chưa có va chạm với cây thường và đá, chỉ đại thụ có.
- Độ khó chưa được cân chỉnh qua người chơi thật.
- Chưa thử trên điện thoại thật.
