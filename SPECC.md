# MATH SMART – Website học Toán 12 thông minh (bản demo)

> **Dành cho AI agent:** đọc toàn bộ file này trước khi viết code. Làm đúng theo từng ngày, mỗi lần một việc nhỏ. Không tự thêm tính năng ngoài file này. Khi có điểm chưa rõ, hãy hỏi tôi.

---

## 0. Tổng quan

**Math Smart** là website giúp học sinh lớp 12 học Toán theo năng lực: học bài, luyện tập có hành trình 5 cấp độ, tự phát hiện và sửa lỗi sai, xem bản đồ năng lực của mình, và thử nghiệm Toán bằng mô phỏng tương tác.

- **Sản phẩm nộp:** một website chạy được trên mạng (GitHub Pages), dùng tốt trên điện thoại.
- **Phạm vi:** bản demo cho **1 chương Toán 12** (sách Kết nối tri thức). Chương demo: **[ĐIỀN TÊN CHƯƠNG]**
- **Thời gian:** 6 ngày.
- **Người dùng:** học sinh lớp 12. Giao diện hoàn toàn bằng **tiếng Việt**.

### 0.1 Các phân hệ

| # | Phân hệ | Trạng thái | Trang |
|---|---------|-----------|-------|
| 1 | Học Toán 12 | **Làm** | `pages/hoc-toan.html` |
| 2 | Luyện tập thông minh | **Làm (cốt lõi)** | `pages/hanh-trinh.html`, `lam-bai.html`, `so-tay-loi.html` |
| 3 | Bản đồ năng lực | **Làm** | `pages/ban-do-nang-luc.html` |
| 4 | Phòng thí nghiệm Toán | **Làm** | `pages/phong-thi-nghiem.html` |
| 5 | Math Community | Chỉ hiện thẻ "Sắp ra mắt" | không có trang |

### 0.2 Ngoài phạm vi (KHÔNG làm)
Gia sư AI, dự án STEM, góc giáo viên, diễn đàn hỏi đáp thật, gọi API AI, thanh toán, đa ngôn ngữ.

---

## 1. Công nghệ và quy ước

- **HTML, CSS, JavaScript thuần.** Không framework, không bước build, không npm.
- **KaTeX** để hiển thị công thức, nạp qua CDN (dùng bản 0.16.x, gồm `katex.min.css`, `katex.min.js`, `contrib/auto-render.min.js`). Công thức viết dạng LaTeX trong `$...$`. Sau khi chèn nội dung bằng JavaScript, phải gọi lại auto-render.
- **Dữ liệu nội dung** để trong file `.js` (không dùng `.json` + `fetch`), để mở file trực tiếp hoặc chạy trên GitHub Pages đều không lỗi. Ví dụ: `window.MS_QUESTIONS = [ ... ];`
- **Lưu dữ liệu học sinh** bằng `localStorage`. Mọi thao tác đọc/ghi phải bọc `try/catch` và trang vẫn chạy được khi localStorage không dùng được.
- **Đường dẫn tương đối** (không bắt đầu bằng `/`) để chạy đúng trên GitHub Pages.
- File lưu bằng mã **UTF-8**; mỗi trang có `<meta charset="utf-8">` và `<meta name="viewport" content="width=device-width, initial-scale=1">`, `<html lang="vi">`.
- Đặt tên file bằng chữ thường, không dấu, nối bằng dấu gạch ngang.

### 1.1 Cấu trúc thư mục

```
math-smart/
├─ index.html
├─ pages/
│  ├─ hoc-toan.html
│  ├─ hanh-trinh.html
│  ├─ lam-bai.html
│  ├─ so-tay-loi.html
│  ├─ ban-do-nang-luc.html
│  └─ phong-thi-nghiem.html
├─ css/style.css
├─ js/
│  ├─ app.js          (thanh điều hướng, hàm dùng chung, KaTeX)
│  ├─ storage.js      (đọc/ghi localStorage)
│  ├─ quiz.js         (logic làm bài, chấm điểm)
│  └─ lab.js          (mô phỏng phòng thí nghiệm)
└─ data/
   ├─ lessons.js      (bài học)
   └─ questions.js    (câu hỏi)
```

---

## 2. Thiết kế chung

- **Mobile-first:** viết CSS cho màn hình nhỏ trước, mở rộng bằng `@media (min-width: 768px)`.
- **Màu (khai báo bằng biến CSS trong `:root`):** chính `#2563EB`, nhấn `#F59E0B`, đúng `#16A34A`, sai `#DC2626`, nền `#F8FAFC`, chữ `#0F172A`, chữ phụ `#475569`.
- **Chữ:** font hệ thống hỗ trợ tiếng Việt (`"Segoe UI", Roboto, Arial, sans-serif`), cỡ chữ nội dung tối thiểu 16px.
- **Nút:** cao tối thiểu 44px, dễ bấm bằng ngón tay, có trạng thái `:hover`, `:focus` rõ ràng.
- **Thanh điều hướng (mọi trang):** logo/tên "Math Smart", liên kết tới Trang chủ, Học Toán, Luyện tập, Bản đồ năng lực, Phòng thí nghiệm. Trên điện thoại thu gọn thành nút menu.
- **Chân trang (mọi trang):** dòng "Math Smart – bản demo dự án học tập" và nút nhỏ **Xóa dữ liệu học tập** (hỏi xác nhận bằng `confirm()` trước khi xóa).
- Thẻ "Sắp ra mắt": làm mờ, có nhãn rõ, không bấm được.
- **Không sao chép giao diện, tên hay hình ảnh của sản phẩm khác.**

---

## 3. Dữ liệu

### 3.1 Câu hỏi: `data/questions.js`
Tổng **20 câu**, mỗi cấp độ (1–5) **4 câu**.

```js
window.MS_QUESTIONS = [
  {
    id: "q001",
    level: 1,                       // 1 đến 5
    topic: "Tính đơn điệu của hàm số",
    question: "Cho hàm số $y = x^3 - 3x$. Hàm số đồng biến trên khoảng nào?",
    options: ["$(-1;1)$", "$(1;+\\infty)$", "$(-\\infty;1)$", "$(-1;+\\infty)$"],
    answer: 1,                      // chỉ số đáp án đúng (bắt đầu từ 0)
    explanation: "Ta có $y' = 3x^2 - 3 > 0$ khi $x < -1$ hoặc $x > 1$.",
    commonMistake: "Nhầm dấu của $y'$ hoặc quên xét điều kiện $y' > 0$."
  }
  // ... (ví dụ minh họa định dạng; nội dung thật do nhóm soạn)
];
```

### 3.2 Bài học: `data/lessons.js`
**3–4 bài** cho chương demo.

```js
window.MS_LESSONS = [
  {
    id: "b1",
    title: "[Tên bài]",
    summary: "Tóm tắt ngắn bằng lời của nhóm.",
    formulas: ["$...$"],
    examples: [{ question: "...", solution: "..." }],
    practiceTopic: "[trùng với một giá trị topic trong questions.js]"
  }
];
```

Quy tắc: mỗi `practiceTopic` phải khớp với ít nhất một `topic` trong câu hỏi; nội dung tự biên soạn, không chép nguyên văn sách giáo khoa.

### 3.3 Dữ liệu học sinh trong localStorage (`js/storage.js`)

| Khóa | Cấu trúc |
|------|----------|
| `ms_name` | chuỗi, tên học sinh (không bắt buộc) |
| `ms_attempts` | `[{ id, date, level, total, correct, answers: [{ qid, chosen, ok }] }]` |
| `ms_mistakes` | `[{ qid, chosen, topic, time, fixed }]` |
| `ms_progress` | `{ unlockedLevel: 1 }` |

`storage.js` cung cấp các hàm: `getAttempts()`, `addAttempt(a)`, `getMistakes()`, `addMistake(m)`, `markFixed(qid)`, `getProgress()`, `setUnlockedLevel(n)`, `clearAll()`, `loadDemoData()`.

---

## 4. Trang chủ (`index.html`)

1. **Phần đầu:** tên "Math Smart", một câu mô tả, lời chào "Xin chào, [tên]" (nếu chưa có tên thì có ô nhập tên và nút Lưu).
2. **Lưới 5 thẻ phân hệ** (theo bảng 0.1). Mỗi thẻ có biểu tượng (emoji hoặc CSS), tên, mô tả một dòng:
   - Học Toán 12: bài học, công thức, ví dụ của chương.
   - Luyện tập thông minh: hành trình 5 cấp độ, sổ tay lỗi sai.
   - Bản đồ năng lực: điểm mạnh, điểm yếu theo chuyên đề.
   - Phòng thí nghiệm Toán: mô phỏng tương tác.
   - Math Community: "Sắp ra mắt".
3. **Khối tiến độ nhanh:** cấp độ đang mở, số câu sai chưa khắc phục, nút **Tiếp tục luyện tập**.
4. Responsive: 1 cột trên điện thoại, 2–3 cột trên màn hình rộng.

---

## 5. Phân hệ 1 – Học Toán 12 (`pages/hoc-toan.html`)

- Hiển thị danh sách bài học (từ `MS_LESSONS`) dạng thẻ.
- Bấm một thẻ: hiển thị nội dung bài trên cùng trang (dùng `#id` trên địa chỉ, ví dụ `hoc-toan.html#b1`), gồm:
  1. Tiêu đề, tóm tắt.
  2. Khung **Công thức cần nhớ**.
  3. Các **ví dụ**; lời giải ẩn, bấm **Xem lời giải** mới hiện.
  4. Nút **Luyện tập bài này** dẫn tới `lam-bai.html?topic=<practiceTopic>`.
- Có nút "Bài trước / Bài sau" và "Quay lại danh sách".
- Công thức hiển thị bằng KaTeX.

---

## 6. Phân hệ 2 – Luyện tập thông minh

### 6.1 Hành trình (`pages/hanh-trinh.html`)

5 cấp độ:
1. Nắm chắc kiến thức cơ bản
2. Hiểu bản chất và vận dụng
3. Giải quyết bài toán tổng hợp
4. Thử thách nâng cao
5. Vận dụng Toán học vào thực tiễn

- Hiển thị dạng đường đi 5 chặng. Trạng thái mỗi chặng: **đã vượt qua** (dấu tích, hiện điểm cao nhất), **đang mở** (nút Bắt đầu), **đang khóa** (biểu tượng ổ khóa, không bấm được).
- Quy tắc mở khóa: **đúng từ 70% số câu** của cấp hiện tại thì mở cấp kế tiếp (4 câu thì cần đúng ít nhất 3). Cấp 1 luôn mở.
- Có thể làm lại bất kỳ cấp đã mở; không bao giờ khóa lại cấp đã mở.
- **Nhật ký tiến bộ** (cùng trang, phía dưới):
  - Danh sách các lần làm bài, mới nhất ở trên: ngày giờ, cấp độ, số câu đúng/tổng.
  - Biểu đồ cột đơn giản (vẽ bằng CSS) cho tối đa 10 lần gần nhất, cột cao theo % đúng.
  - Dòng nhận xét: so sánh lần gần nhất với lần trước ("Tăng 25% so với lần trước", "Giữ nguyên", "Giảm ...").
  - Khi chưa có dữ liệu: hiện lời mời "Hãy bắt đầu cấp độ 1".

### 6.2 Làm bài (`pages/lam-bai.html`)

Địa chỉ nhận tham số: `?level=N` (làm theo cấp độ) hoặc `?topic=...` (làm theo chuyên đề, dùng khi bấm từ bài học hoặc sổ tay).

Luồng làm bài:
1. Lấy câu hỏi theo tham số, **xáo thứ tự câu** (không xáo thứ tự đáp án).
2. Hiển thị từng câu một: thanh tiến độ "Câu x/y", nội dung câu, 4 đáp án A–D dạng nút lớn.
3. Khi chọn đáp án: khóa các nút, tô **xanh** đáp án đúng, tô **đỏ** đáp án đã chọn nếu sai, hiện **lời giải** và, nếu sai, hiện thêm **lỗi thường gặp**. Hiện nút **Câu tiếp theo**.
4. Nếu sai: ghi vào `ms_mistakes` (nếu câu đó đã có thì cập nhật đáp án đã chọn và đặt `fixed = false`).
5. Hết câu: màn hình **kết quả** gồm số câu đúng/tổng, % đúng, thông báo vượt qua hay chưa, nếu vượt qua cấp hiện tại thì mở cấp kế (cập nhật `ms_progress`), và lưu một bản ghi vào `ms_attempts`.
6. Nút ở màn hình kết quả: **Làm lại**, **Về hành trình**, **Xem sổ tay lỗi sai** (chỉ hiện khi có câu sai).
7. Nếu không có câu hỏi phù hợp tham số: hiện thông báo rõ ràng và nút quay lại.

### 6.3 Sổ tay lỗi sai (`pages/so-tay-loi.html`)

- Liệt kê câu đã làm sai, **nhóm theo chuyên đề**. Mỗi câu hiển thị nội dung, đáp án đã chọn, đáp án đúng, lời giải, lỗi thường gặp.
- Bộ lọc: **Chưa khắc phục / Đã khắc phục / Tất cả** (mặc định: chưa khắc phục).
- Nút **Làm lại** ở mỗi câu: làm lại ngay tại chỗ; chọn đúng thì gọi `markFixed(qid)` và đánh dấu "Đã khắc phục".
- Nếu một chuyên đề có từ 2 câu sai chưa khắc phục trở lên: hiện gợi ý **"Nên ôn lại: [tên bài]"** kèm liên kết tới bài học có `practiceTopic` tương ứng.
- Khi trống: hiện thông báo "Chưa có lỗi sai nào. Hãy luyện tập thêm!".

---

## 7. Phân hệ 3 – Bản đồ năng lực (`pages/ban-do-nang-luc.html`)

- Tính từ tất cả `ms_attempts`: với mỗi **chuyên đề (topic)**, % = số câu đúng / số lượt trả lời.
- Hiển thị mỗi chuyên đề một **thanh tiến độ** (vẽ bằng CSS) kèm %. Màu: dưới 50% đỏ, 50–79% vàng, từ 80% xanh. Chuyên đề chưa luyện hiện "Chưa luyện".
- Phía trên: **mức thành thạo tổng thể** (% đúng toàn bộ) và số lần luyện tập.
- Nổi bật **chuyên đề yếu nhất**, có hai nút: **Ôn bài** (tới bài học) và **Luyện chuyên đề này** (`lam-bai.html?topic=...`).
- Nút **Nạp dữ liệu demo** (gọi `loadDemoData()`): tạo vài lần làm bài mẫu để bản đồ có số liệu khi trình bày. Có ghi chú "Dữ liệu mẫu" khi đang dùng.
- Khi chưa có dữ liệu: hiện lời mời bắt đầu luyện tập.

---

## 8. Phân hệ 4 – Phòng thí nghiệm Toán (`pages/phong-thi-nghiem.html`)

Vẽ bằng `<canvas>` hoặc SVG thuần JavaScript (`js/lab.js`). Không thêm thư viện nếu chưa hỏi tôi.

### 8.1 Mô phỏng 1 (bắt buộc): Đồ thị hàm số bậc ba và đạo hàm
*(Nếu chương demo không phải về hàm số, tôi sẽ báo để đổi mô phỏng phù hợp.)*
- Hàm số $f(x) = ax^3 + bx^2 + cx + d$ với 4 thanh trượt `a, b, c, d` (khoảng từ -5 đến 5, bước 0,1; mặc định a=1, b=0, c=-3, d=0).
- Vẽ đồ thị $f(x)$ (màu xanh) và $f'(x)$ (màu cam) trên cùng hệ trục, có lưới và nhãn trục; đồ thị cập nhật ngay khi kéo thanh trượt.
- Đánh dấu các **điểm cực trị** (nghiệm của $f'(x)=0$ mà $f'$ đổi dấu).
- Dưới đồ thị hiển thị bằng chữ: công thức $f'(x)$, các **khoảng đồng biến**, **khoảng nghịch biến**, và các điểm cực trị (tọa độ làm tròn 2 chữ số).
- Xử lý các trường hợp: $a = 0$ (hàm bậc hai hoặc bậc nhất), $f'$ vô nghiệm hoặc nghiệm kép (không có cực trị), hàm hằng.
- Nút **Đặt lại** đưa các thanh trượt về mặc định.
- Khung **Gợi ý khám phá** với 2–3 câu hỏi, ví dụ: "Em thấy gì ở đồ thị $f$ khi $f'$ nằm phía trên trục hoành?", "Điều kiện nào của $a, b, c$ làm hàm số luôn đồng biến?".

### 8.2 Mô phỏng 2 (chỉ làm nếu còn thời gian)
Một mô phỏng nhỏ khác gắn với chương demo. Không bắt buộc.

---

## 9. Yêu cầu chất lượng

- Không có lỗi trong console trình duyệt trên mọi trang.
- Mọi liên kết nội bộ hoạt động, kể cả khi chạy trên GitHub Pages (đường dẫn tương đối).
- Xem tốt ở chiều rộng 360px (điện thoại) đến 1280px (máy tính); không có thanh cuộn ngang.
- Công thức KaTeX hiển thị đúng sau mỗi lần nội dung được chèn bằng JavaScript.
- Trang vẫn chạy khi localStorage trống.
- Văn bản tiếng Việt hiển thị đúng dấu.
- Nội dung không chép nguyên văn sách giáo khoa; không dùng ảnh của bên thứ ba khi chưa được phép.

---

## 10. Quy tắc làm việc cho AI agent

- Người làm có kiến thức lập trình cơ bản: viết code **đơn giản, dễ đọc**, có chú thích tiếng Việt ngắn, hàm ngắn và đặt tên rõ nghĩa.
- Mỗi lần chỉ làm **một việc nhỏ**. Làm xong thì liệt kê file đã tạo/sửa và hướng dẫn tôi cách chạy thử.
- Nên chạy thử bằng tiện ích **Live Server** của VS Code (hoặc mở trực tiếp file `index.html`).
- Hỏi trước khi cài thêm thư viện, đổi cấu trúc thư mục hoặc xóa file.
- Không đặt mật khẩu hay khóa bí mật trong code.
- Không tự thêm tính năng ngoài file này; muốn đề xuất thêm, hãy hỏi tôi.
- Khi sửa lỗi, nêu nguyên nhân bằng một hai câu rồi mới sửa.

---

## 11. Kế hoạch từng ngày và tiêu chí hoàn thành

### Ngày 1 – Khung trang chủ và đưa lên mạng
- [ ] Tạo cấu trúc thư mục (mục 1.1); các trang con là trang tạm "Đang xây dựng" có thanh điều hướng.
- [ ] `css/style.css` với biến màu, bố cục chung, thanh điều hướng, chân trang.
- [ ] `index.html` đủ 4 khối ở mục 4 (lời chào và nhập tên, lưới 5 thẻ, khối tiến độ nhanh).
- [ ] `js/app.js` (menu điều hướng) và `js/storage.js` (khung hàm).
- [ ] Đưa lên GitHub, bật GitHub Pages, có link truy cập được.
- **Hoàn thành khi:** mở link trên điện thoại thấy trang chủ đẹp; 4 thẻ đầu bấm được; thẻ "Math Community" mờ và không bấm được.
- **Song song (nhóm tự làm):** bắt đầu soạn bài học và câu hỏi.

### Ngày 2 – Phân hệ 1 và dữ liệu câu hỏi
- [ ] Nhập `data/lessons.js` (3–4 bài) và `data/questions.js` (20 câu).
- [ ] Nhúng KaTeX và hàm render công thức dùng chung trong `app.js`.
- [ ] Hoàn thiện `hoc-toan.html` theo mục 5.
- **Hoàn thành khi:** mọi bài học hiển thị đúng công thức; nút "Luyện tập bài này" dẫn tới trang làm bài (có thể còn trống).

### Ngày 3 – Phân hệ 2: luyện tập
- [ ] `hanh-trinh.html` (đường đi 5 chặng, mở khóa, nhật ký tiến bộ).
- [ ] `lam-bai.html` và `js/quiz.js` theo mục 6.2.
- [ ] `so-tay-loi.html` theo mục 6.3.
- **Hoàn thành khi:** làm hết cấp 1 với ≥3/4 câu đúng thì cấp 2 mở khóa; câu sai xuất hiện trong sổ tay; làm lại đúng thì được đánh dấu đã khắc phục; tải lại trang không mất dữ liệu.

### Ngày 4 – Phân hệ 3: bản đồ năng lực
- [ ] `ban-do-nang-luc.html` theo mục 7, gồm nút **Nạp dữ liệu demo**.
- [ ] Nối liên kết "Ôn bài" và "Luyện chuyên đề này".
- [ ] Cập nhật khối tiến độ nhanh ở trang chủ bằng dữ liệu thật.
- **Hoàn thành khi:** sau khi làm bài, bản đồ cập nhật đúng % theo chuyên đề; chuyên đề yếu nhất được nổi bật.
- **Tùy chọn (chỉ khi đã xong mọi mục trên):** đăng nhập và database (Supabase hoặc Firebase).

### Ngày 5 – Phân hệ 4: phòng thí nghiệm và thử nghiệm
- [ ] `phong-thi-nghiem.html` và `js/lab.js` theo mục 8.1.
- [ ] Kiểm tra toàn bộ theo mục 9, sửa lỗi hiển thị trên điện thoại.
- [ ] Nhờ 3–5 bạn dùng thử, ghi lại điểm khó dùng và sửa.
- **Hoàn thành khi:** kéo thanh trượt thì đồ thị và kết luận đồng biến/nghịch biến cập nhật đúng; không còn lỗi console.

### Ngày 6 – Hoàn thiện
- [ ] **Chỉ sửa lỗi**, không thêm tính năng mới.
- [ ] Kiểm tra lại đáp án và lời giải với giáo viên.
- [ ] Chuẩn bị dữ liệu demo (nạp dữ liệu mẫu), tập trình bày theo thứ tự: trang chủ → học bài → luyện tập → sổ tay lỗi → bản đồ năng lực → phòng thí nghiệm.
- [ ] Kiểm tra link công khai lần cuối trên điện thoại.

---

## 12. Việc nhóm phải tự làm (agent không làm thay)

1. Điền tên chương ở mục 0 và mô phỏng phù hợp ở mục 8.
2. Soạn 3–4 bài học và 20 câu hỏi (kèm lời giải, lỗi thường gặp) theo định dạng mục 3.
3. Kiểm tra tính đúng đắn của mọi đáp án và lời giải (nhờ giáo viên xem).
4. Duyệt từng thay đổi của agent trước khi chấp nhận.
5. Tự thử website trên điện thoại thật.
