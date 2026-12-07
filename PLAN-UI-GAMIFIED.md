# PLAN GIAO DIỆN – MATH SMART (GAMIFY GỐC, HIỆN ĐẠI)

Áp dụng cho SPECC.md v2.3. Kế hoạch này chỉ thay đổi **giao diện** (CSS, SVG, markup). Không đổi logic, dữ liệu hay kiến trúc.

---

## A. QUY TẮC CHUNG CHO AGENT

1. Đọc SPECC.md mục 1, 2, 12, 13 và file này trước khi làm.
2. Mỗi lần chỉ làm **một task** (D0 → D9). Xong thì báo cáo theo mẫu mục 13 rồi **DỪNG**, chờ duyệt.
3. Chỉ HTML/CSS/JS thuần. Không framework, không thư viện icon, không CDN font. Không thêm thư viện khi chưa hỏi.
4. Mọi màu, cỡ chữ, bo góc, đổ bóng phải đi qua biến CSS trong `css/design-system.css`. Không viết màu cứng.
5. Không sửa `data/*`, `js/storage.js`, `js/gamification.js`, `js/quiz.js` (logic). Nếu cần gắn class hoặc markup mới, chỉ sửa phần render HTML và nói rõ trong báo cáo.
6. Trạng thái không được chỉ dựa vào màu: luôn kèm icon hoặc chữ.
7. Chữ thường đạt tương phản tối thiểu 4.5:1. Màu `--reward` và `--streak` chỉ làm nền hoặc icon, chữ trên chúng dùng `--text-primary`.
8. Mọi hoạt ảnh phải tắt trong `@media (prefers-reduced-motion: reduce)`.
9. Responsive 360–1280px, không có thanh cuộn ngang.
10. Không tạo dữ liệu học tập giả. Dữ liệu demo (nếu cần xem giao diện) phải gắn nhãn "MẪU".

## B. HƯỚNG THIẾT KẾ

- **Cảm giác:** game thật (nút nổi, bản đồ chặng, thưởng rõ ràng) nhưng bố cục thoáng, chữ rõ. Không neon, không pixel, không gradient tím–xanh.
- **Hành trình:** mỗi chương là một đường uốn khúc SVG có 5 trạm (hoàn thành / đang mở / khóa).
- **Nút chính:** có "đáy" dày 4px, lún 2px khi nhấn.
- **Level:** huy hiệu hình khiên. **Streak:** ngọn lửa SVG. **XP:** thanh tiến độ có vạch mốc.
- **Ngân sách chuyển động:** chỉ 5 khoảnh khắc (đúng/sai, +XP, qua cấp, lên Level, nhận huy hiệu). Mọi thứ khác đứng yên.

### Token đề xuất (thay `:root` ở D1)

```css
:root {
  --bg-main: #FBF7EF;
  --bg-card: #FFFFFF;
  --bg-secondary: #F1EBDD;
  --border: #E3DACA;

  --text-primary: #1B2A33;
  --text-secondary: #4A5A63;

  --primary: #0F766E;
  --primary-deep: #0B5A54;   /* đáy nút */
  --reward: #FFC233;         /* XP – chỉ nền/icon */
  --streak: #F2603C;         /* chỉ nền/icon */
  --success: #1E7A46;
  --danger: #C0392B;
  --locked: #CFC8B8;
}
```

Font: Be Vietnam Pro (nội dung), Baloo 2 hoặc Be Vietnam Pro đậm (tiêu đề). Số XP dùng `font-variant-numeric: tabular-nums`.

## C. LỊCH TRIỂN KHAI

| Nhóm | Task | Khi nào làm |
|---|---|---|
| Nền tảng | D0, D1, D2, D3 | Làm được ngay, song song Ngày 3 vì không phụ thuộc logic |
| Thành phần game | D4, D5, D6, D7 | Sau Ngày 4 (cần `gamification.js`, `quiz.js`, `hanh-trinh.js` chạy) |
| Hoàn thiện | D8, D9 | Ngày 5–6, không mở rộng tính năng |

Nếu thiếu thời gian, ưu tiên theo thứ tự: **D1 → D2 → D5 → D6 → D4 → D7**. Bỏ D3 mở rộng và D8 chi tiết trước.

---

## D. DANH SÁCH TASK

### D0 – Chốt quyết định (không code)
Hỏi chủ dự án và chờ xác nhận:
- Font: tự host file `.woff2` trong `assets/fonts/` (cần thêm thư mục này vào mục 1.3) hay dùng font hệ thống?
- Icon: tự vẽ SVG (sprite) có được chấp nhận không?
- Hallmark: cài như công cụ của người làm (ngoài repo, không thuộc build) và dùng `/hallmark audit` ở D9.

**Xong khi:** có câu trả lời cho 3 mục trên.

### D1 – Design tokens
- **File sửa:** `css/design-system.css`.
- **Làm:** thay `:root` bằng token mục B; thêm biến cho bo góc, đổ bóng, khoảng cách, cỡ chữ; giữ chỗ cho `[data-theme="dark"]` (chưa triển khai).
- **Không làm:** đổi layout hoặc component.
- **Xong khi:** `grep` không còn màu hex nào ngoài `design-system.css`; trang chủ đổi màu đúng, không lỗi Console. Báo cáo danh sách chỗ còn màu cứng (nếu có) và sửa.

### D2 – Typography và thành phần nền
- **File:** `css/design-system.css`, `css/components.css`, `assets/fonts/` (nếu D0 đồng ý).
- **Làm:** `@font-face` + `font-display: swap`; thang cỡ chữ; `.btn` (primary có đáy 4px, secondary, disabled); `.card`; vòng focus rõ cho bàn phím.
- **Xong khi:** nút lún khi nhấn, focus nhìn thấy được, dấu tiếng Việt hiển thị đúng, KaTeX không bị ảnh hưởng.

### D3 – Bộ icon SVG
- **File mới:** `assets/icons/sprite.svg`.
- **Làm:** tự vẽ khoảng 12 icon: ngọn lửa, khiên, sao/XP, khóa, dấu tích, dấu chéo, cúp, sách, bình thí nghiệm, biểu đồ, sổ tay, tia chớp. Dùng `currentColor`, có `<title>` hoặc `aria-label` khi icon mang nghĩa.
- **Xong khi:** mọi icon hiển thị đúng ở 16, 24, 48px.

### D4 – Thành phần game (Dashboard)
- **File:** `css/components.css`, `pages/index.html`, `js/dashboard.js` (chỉ phần render).
- **Làm:** XP bar có vạch mốc; huy hiệu Level hình khiên; Streak; thẻ thống kê; Achievement Badge (đã nhận / khóa); thẻ chương theo mục 5.3.
- **Xong khi:** hiển thị đúng với dữ liệu thật từ `storage.js` và với trạng thái trống (chưa có dữ liệu).

### D5 – Learning Path (hành trình)
- **File:** `pages/hanh-trinh.html`, `css/components.css`, `js/hanh-trinh.js` (chỉ phần render).
- **Làm:** bộ chọn chương; đường SVG uốn khúc 5 trạm; trạng thái hoàn thành / đang mở / khóa (kèm icon và chữ); mỗi trạm hiển thị tên cấp, điểm cao nhất, nút bắt đầu (mục 7.1). Thu gọn thành danh sách dọc ở màn hình hẹp.
- **Xong khi:** mở khóa đúng theo mục 7.2; 360px không cuộn ngang.

### D6 – Question Card và màn hình kết quả
- **File:** `pages/lam-bai.html`, `css/components.css`, `js/quiz.js` (chỉ markup/class).
- **Làm:** 4 ô đáp án lớn; trạng thái chọn / đúng / sai (icon + chữ + màu); khung lời giải và "lỗi thường gặp"; thanh tiến độ câu; màn hình kết quả theo mục 7.5.
- **Xong khi:** công thức KaTeX hiển thị đúng sau khi render; thao tác bằng bàn phím được.

### D7 – Chuyển động và phản hồi
- **File:** `css/components.css`, Toast/Modal trong `js/app.js` hoặc file tương ứng.
- **Làm:** 5 khoảnh khắc ở mục B, chỉ dùng CSS (`transform`, `opacity`), mỗi cái dưới 600ms; Toast "+XP"; Modal lên Level và qua cấp.
- **Xong khi:** bật `prefers-reduced-motion` thì không còn chuyển động; không giật trên điện thoại.

### D8 – Áp dụng cho các trang còn lại
- **Trang:** `hoc-toan`, `so-tay-loi`, `ban-do-nang-luc`, `thanh-tich`, `phong-thi-nghiem`, `cai-dat`, `login`, `register`.
- **Làm:** chỉ dùng token và component đã có; trạng thái trống và lỗi theo mục 12.1; Math Community hiện "Sắp ra mắt".
- **Xong khi:** mọi trang đồng nhất, không còn kiểu riêng lẻ.

### D9 – Kiểm tra và hoàn thiện
- Duyệt từng trang ở 360, 768, 1280px; không cuộn ngang.
- Đo lại tương phản các cặp màu chính.
- Duyệt bằng bàn phím và với `prefers-reduced-motion`.
- Không còn lỗi Console, không còn liên kết hỏng.
- Nếu đã cài Hallmark: chạy `/hallmark audit <đường dẫn trang>` (chỉ báo cáo, **không** dùng `redesign`) và sửa lỗi Floor; mục Reflex sửa hoặc ghi lý do bỏ qua.
- Chỉ sửa lỗi, không thêm tính năng.

---

## E. MẪU BÁO CÁO (theo mục 13)

```text
TASK COMPLETED

1. Công việc:
2. File đã tạo:
3. File đã sửa:
4. Những thay đổi:
5. Kết quả kiểm thử:
6. Lỗi còn tồn tại:
7. Hướng dẫn kiểm tra:
8. Nhiệm vụ tiếp theo:
```

## F. PROMPT MỞ ĐẦU ĐỂ DÁN CHO AGENT

```text
Đọc SPECC.md (mục 1, 2, 12, 13) và PLAN-UI-GAMIFIED.md.
Chỉ thực hiện TASK D0. Không viết code.
Hỏi tôi 3 câu xác nhận trong D0, báo cáo theo mẫu mục E rồi dừng.
```
