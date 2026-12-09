# Math Smart - Day 3 Content Progress

## Giai đoạn 1 - Preparation

**Trạng thái:** Kiến trúc dữ liệu tĩnh đã chuyển sang LocalStorage; Giai đoạn 1 chưa thể đánh dấu PASS hoàn toàn do bộ câu hỏi mới nhập vẫn cần được duyệt và kiểm thử làm bài.

### File đã kiểm tra

- SPECC.md
- math-smart/data/lessons.js
- math-smart/data/questions.js
- math-smart/js/learning.js
- math-smart/pages/hoc-toan.html
- math-smart/js/database.js
- Các script tải dữ liệu liên quan

### Cấu trúc dữ liệu chính mới

- lessons.js khai báo đầy đủ `window.MS_CHAPTERS` và `window.MS_LESSONS`.
- lessons.js có đúng 5 chương theo SPECC; hiện đã nhập 14 bài học vào năm chương.
- questions.js khai báo `window.MS_QUESTIONS` cho 5 chương; hiện có 40 câu cho chapter_01, 40 câu nháp cho chapter_03, 100 câu nháp cho chapter_04 và 60 câu nháp cho chapter_05.
- Nội dung chương, bài học và câu hỏi được lưu tự động trong LocalStorage với tiền tố `mathsmart:v1:content:`.
- `lessons.js` cung cấp hàm `saveChapters`, `saveLessons`, `reload`.
- `questions.js` cung cấp hàm `saveQuestions`, `reload`.
- Bộ câu hỏi mới được soạn theo nội dung bài học do người dùng cung cấp; chưa dùng dữ liệu mẫu cũ.
- lessons.js cung cấp `window.MS_ChaptersUtils` và `window.MS_LessonsUtils`.
- questions.js cung cấp `window.MS_QuestionsUtils`.
- learning.js cung cấp `MS_validateData()` cùng API `getChapters`, `getLessons`, `getQuestions`.

### Bản sao dữ liệu mẫu cũ

- math-smart/data/lessons.legacy.txt
- math-smart/data/questions.legacy.txt

Hai bản sao chỉ là tài liệu tham khảo và không được các trang tải tự động.

### Sửa cấu trúc đã thực hiện

1. Đã thay 5 tên chương không khớp bằng đúng danh mục 5 chương trong SPECC.
2. Đã thêm `window.MS_CHAPTERS` và `MS_ChaptersUtils`.
3. Đã thêm `MS_validateData()` trong learning.js.
4. Đã bổ sung `getChapters`, `getLessons`, `getQuestions` vào `MS_Learning`.
5. Đã bổ sung fallback đúng tên utility trong database.js.
6. Đã thêm lessons.js và questions.js vào hoc-toan.html.
7. Đã đồng bộ lessons.js/questions.js cho dashboard, hành trình, làm bài, bản đồ năng lực và sổ tay lỗi sai.
8. Đã đổi nút luyện tập trong modal bài học sang `lam-bai.html?chapterId=...&topic=...`.
9. Đã đổi empty state của chương chưa có dữ liệu thành "Sắp có nội dung".
10. Đã loại truy vấn chương/bài học/câu hỏi khỏi database.js.
11. Đã loại luồng tải câu hỏi luyện tập qua Supabase; trang làm bài lấy câu hỏi từ MS_QuestionsUtils/LocalStorage.
12. Đã loại các hàm nội dung khỏi Supabase export.
13. Supabase vẫn được giữ cho authentication và dữ liệu người dùng.

### Trạng thái từng chương

| Chapter | Dữ liệu hiện có | Trạng thái SPECC |
|---|---|---|
| chapter_01 | 2 bài; 40 câu nháp (20 câu/topic cho c01_t01 và c01_t02) | Đã có 4 câu mỗi cấp/topic; chờ kiểm thử làm bài |
| chapter_02 | 2 bài: c02_l03, c02_l04 | Bài học đã nhập; chờ câu hỏi |
| chapter_03 | 2 bài: c03_l05, c03_l06; 40 câu nháp cho c03_t05 và c03_t06 | Đã nhập bài học và câu hỏi; chờ duyệt/kiểm thử |
| chapter_04 | 5 bài: c04_l07–c04_l11; 100 câu nháp cho c04_t07–c04_t11 | Đã nhập bài học và câu hỏi; chờ duyệt/kiểm thử |
| chapter_05 | 3 bài: c05_l12–c05_l14; 60 câu nháp cho c05_t12–c05_t14 | Đã nhập bài học và câu hỏi; chờ duyệt/kiểm thử |

### Danh sách bài học đã nhập

- **chapter_01 — Mệnh đề**
  - ID: `c01_l01`
  - Topic: `c01_t01`
  - Trạng thái: đã tích hợp
  - Kiểm tra dữ liệu: PASS
- **chapter_01 — Tập hợp và các phép toán trên tập hợp**
  - ID: `c01_l02`
  - Topic: `c01_t02`
  - Trạng thái: đã tích hợp
  - Kiểm tra dữ liệu: PASS
- **chapter_02 — Bất phương trình bậc nhất hai ẩn**
  - ID: `c02_l03`
  - Topic: `c02_t03`
  - Trạng thái: đã tích hợp
  - Kiểm tra dữ liệu: PASS
- **chapter_02 — Hệ bất phương trình bậc nhất hai ẩn**
  - ID: `c02_l04`
  - Topic: `c02_t04`
  - Trạng thái: đã tích hợp
  - Kiểm tra dữ liệu: PASS
- **chapter_03 — Giá trị lượng giác của một góc từ 0 tới 180 độ**
  - ID: `c03_l05`
  - Topic: `c03_t05`
  - Trạng thái: đã tích hợp
  - Kiểm tra dữ liệu: PASS
- **chapter_03 — Hệ thức lượng trong tam giác**
  - ID: `c03_l06`
  - Topic: `c03_t06`
  - Trạng thái: đã tích hợp
  - Kiểm tra dữ liệu: PASS
- **chapter_04 — Các khái niệm mở đầu**
  - ID: `c04_l07`
  - Topic: `c04_t07`
  - Trạng thái: đã tích hợp
  - Kiểm tra dữ liệu: PASS
- **chapter_04 — Tổng và hiệu của hai vectơ**
  - ID: `c04_l08`
  - Topic: `c04_t08`
  - Trạng thái: đã tích hợp
  - Kiểm tra dữ liệu: PASS
- **chapter_04 — Tích của một vectơ với một số**
  - ID: `c04_l09`
  - Topic: `c04_t09`
  - Trạng thái: đã tích hợp
  - Kiểm tra dữ liệu: PASS
- **chapter_04 — Vectơ trong mặt phẳng tọa độ**
  - ID: `c04_l10`
  - Topic: `c04_t10`
  - Trạng thái: đã tích hợp
  - Kiểm tra dữ liệu: PASS
- **chapter_04 — Tích vô hướng của hai vectơ**
  - ID: `c04_l11`
  - Topic: `c04_t11`
  - Trạng thái: đã tích hợp
  - Kiểm tra dữ liệu: PASS
- **chapter_05 — Số gần đúng và sai số**
  - ID: `c05_l12`
  - Topic: `c05_t12`
  - Trạng thái: đã tích hợp
  - Kiểm tra dữ liệu: PASS
- **chapter_05 — Các số đặc trưng đo xu thế trung tâm**
  - ID: `c05_l13`
  - Topic: `c05_t13`
  - Trạng thái: đã tích hợp
  - Kiểm tra dữ liệu: PASS
- **chapter_05 — Các số đặc trưng đo độ phân tán**
  - ID: `c05_l14`
  - Topic: `c05_t14`
  - Trạng thái: đã tích hợp
  - Kiểm tra dữ liệu: PASS

### Topic và câu hỏi

- `chapter_01` có 40 câu hỏi nháp: 20 câu cho `c01_t01` và 20 câu cho `c01_t02`; mỗi topic có 4 câu ở từng cấp độ 1–5.
- Câu hỏi được soạn theo nội dung nguồn do chủ dự án cung cấp; cần kiểm thử làm bài và duyệt nội dung trước khi xem là chính thức.
- `chapter_03` có 20 câu nháp cho mỗi topic `c03_t05` và `c03_t06`, mỗi topic gồm 4 câu ở từng cấp độ 1–5; cần duyệt nội dung và kiểm thử làm bài.
- `chapter_04` có 20 câu nháp cho mỗi topic `c04_t07`–`c04_t11`, mỗi topic gồm 4 câu ở từng cấp độ 1–5; cần duyệt nội dung và kiểm thử làm bài.
- `chapter_05` có 20 câu nháp cho mỗi topic `c05_t12`–`c05_t14`, gồm 4 câu ở từng cấp độ 1–5; cần duyệt nội dung và kiểm thử làm bài.
- Hiện có 240 câu nháp cho 12 topic; `chapter_02` chưa có câu hỏi.
- Không ghi nhận dữ liệu mẫu cũ làm dữ liệu chính thức.

### Kết quả kiểm thử Giai đoạn 1

- Đã kiểm tra SPECC và các file dữ liệu/giao diện liên quan.
- Đã xác nhận 5 tên chương chính xác trong lessons.js.
- Đã xác nhận `window.MS_CHAPTERS`, `MS_ChaptersUtils`, `window.MS_LESSONS`, `MS_LessonsUtils` đã tồn tại.
- Đã xác nhận `window.MS_QUESTIONS`, `MS_QuestionsUtils` đã tồn tại.
- Đã xác nhận `MS_validateData()` và API `getChapters/getLessons/getQuestions` đã được thêm.
- Đã xác nhận hoc-toan.html tải lessons.js và questions.js.
- Đã xác nhận hai bản sao dữ liệu cũ được lưu trong thư mục data.
- Đã kiểm tra thực tế bằng Playwright trên file://:
  - trang Học tập hiển thị đúng 5 chương.
  - empty state hiển thị “Sắp có nội dung”.
  - `MS_validateData()` trả về `{ valid: true, errors: [] }` khi dữ liệu chưa nhập.
  - sau khi tải lại trang, LocalStorage vẫn giữ đúng 3 khóa nội dung.
  - trang Làm bài hiển thị đúng chương I–V thay vì “undefined”.
- Đã kiểm tra static: không còn truy vấn `.from('chapters')`, `.from('lessons')` hoặc `.from('questions')` trong database.js.
- Đã xác nhận các export Supabase tải nội dung chương/bài/câu hỏi đã được loại bỏ.
- Đã tích hợp dữ liệu bài học nguồn `Giá trị lượng giác của một góc từ 0 tới 180 độ` cho chapter_03.
- `MS_validateData()` sau khi nhập bài `c03_l05`: PASS, `{ valid: true, errors: [] }`.
- Đã thêm 20 câu hỏi nháp cho `c03_t05` vào questions.js.
- `MS_validateData()` sau khi nhập câu hỏi `c03_q001`–`c03_q020`: PASS, `{ valid: true, errors: [] }`.
- Đã xác nhận `c03_t05` có 4 câu ở mỗi cấp độ 1–5 và mọi câu có đúng 4 lựa chọn cùng chỉ số đáp án hợp lệ.
- Đã tích hợp dữ liệu bài học nguồn `Hệ thức lượng trong tam giác` cho chapter_03 với ID `c03_l06`.
- `MS_validateData()` sau khi nhập bài `c03_l06`: PASS, `{ valid: true, errors: [] }`.
- Đã thêm 20 câu hỏi nháp `c03_q021`–`c03_q040` cho topic `c03_t06`.
- `MS_validateData()` sau khi nhập câu hỏi `c03_t06`: PASS, `{ valid: true, errors: [] }`; có 4 câu mỗi cấp độ 1–5.
- Đã tích hợp dữ liệu bài học nguồn `Các khái niệm mở đầu` cho chapter_04 với ID `c04_l07`.
- `MS_validateData()` sau khi nhập bài `c04_l07`: PASS, `{ valid: true, errors: [] }`.
- Đã thêm 20 câu hỏi nháp `c04_q001`–`c04_q020` cho topic `c04_t07`.
- `MS_validateData()` sau khi nhập câu hỏi `c04_t07`: PASS, `{ valid: true, errors: [] }`; có 4 câu mỗi cấp độ 1–5.
- Đã tích hợp dữ liệu bài học nguồn `Tổng và hiệu của hai vectơ` cho chapter_04 với ID `c04_l08`.
- `MS_validateData()` sau khi nhập bài `c04_l08`: PASS, `{ valid: true, errors: [] }`.
- Đã thêm 20 câu hỏi nháp `c04_q021`–`c04_q040` cho topic `c04_t08`.
- `MS_validateData()` sau khi nhập câu hỏi `c04_t08`: PASS, `{ valid: true, errors: [] }`; có 4 câu mỗi cấp độ 1–5.
- Đã tích hợp dữ liệu bài học nguồn `Tích của một vectơ với một số` cho chapter_04 với ID `c04_l09`.
- `MS_validateData()` sau khi nhập bài `c04_l09`: PASS, `{ valid: true, errors: [] }`.
- Đã thêm 20 câu hỏi nháp `c04_q041`–`c04_q060` cho topic `c04_t09`.
- `MS_validateData()` sau khi nhập câu hỏi `c04_t09`: PASS, `{ valid: true, errors: [] }`; có 4 câu mỗi cấp độ 1–5.
- Đã tích hợp dữ liệu bài học nguồn `Vectơ trong mặt phẳng tọa độ` cho chapter_04 với ID `c04_l10`.
- `MS_validateData()` sau khi nhập bài `c04_l10`: PASS, `{ valid: true, errors: [] }`.
- Đã thêm 20 câu hỏi nháp `c04_q061`–`c04_q080` cho topic `c04_t10`.
- `MS_validateData()` sau khi nhập câu hỏi `c04_t10`: PASS, `{ valid: true, errors: [] }`; có 4 câu mỗi cấp độ 1–5.
- Đã tích hợp dữ liệu bài học nguồn `Tích vô hướng của hai vectơ` cho chapter_04 với ID `c04_l11`.
- `MS_validateData()` sau khi nhập bài `c04_l11`: PASS, `{ valid: true, errors: [] }`.
- Đã thêm 20 câu hỏi nháp `c04_q081`–`c04_q100` cho topic `c04_t11`.
- `MS_validateData()` sau khi nhập câu hỏi `c04_t11`: PASS, `{ valid: true, errors: [] }`; có 4 câu mỗi cấp độ 1–5.
- Đã tích hợp dữ liệu bài học nguồn `Số gần đúng và sai số` cho chapter_05 với ID `c05_l12`.
- `MS_validateData()` sau khi nhập bài `c05_l12`: PASS, `{ valid: true, errors: [] }`.
- Đã thêm 20 câu hỏi nháp `c05_q101`–`c05_q120` cho topic `c05_t12`.
- `MS_validateData()` sau khi nhập câu hỏi `c05_t12`: PASS, `{ valid: true, errors: [] }`; có 4 câu mỗi cấp độ 1–5.
- Đã tích hợp dữ liệu bài học nguồn `Các số đặc trưng đo xu thế trung tâm` cho chapter_05 với ID `c05_l13`.
- `MS_validateData()` sau khi nhập bài `c05_l13`: PASS, `{ valid: true, errors: [] }`.
- Đã thêm 20 câu hỏi nháp `c05_q121`–`c05_q140` cho topic `c05_t13`.
- `MS_validateData()` sau khi nhập câu hỏi `c05_t13`: PASS, `{ valid: true, errors: [] }`; có 4 câu mỗi cấp độ 1–5.
- Đã tích hợp dữ liệu bài học nguồn `Các số đặc trưng đo độ phân tán` cho chapter_05 với ID `c05_l14`.
- `MS_validateData()` sau khi nhập bài `c05_l14`: PASS, `{ valid: true, errors: [] }`.
- Đã thêm 20 câu hỏi nháp `c05_q141`–`c05_q160` cho topic `c05_t14`.
- `MS_validateData()` sau khi nhập câu hỏi `c05_t14`: PASS, `{ valid: true, errors: [] }`; có 4 câu mỗi cấp độ 1–5.
- Đã tích hợp dữ liệu bài học nguồn `Mệnh đề` cho chapter_01.
- Đã tích hợp dữ liệu bài học nguồn `Tập hợp và các phép toán trên tập hợp` cho chapter_01.
- Đã tích hợp dữ liệu bài học nguồn `Bất phương trình bậc nhất hai ẩn` cho chapter_02.
- Đã tích hợp dữ liệu bài học nguồn `Hệ bất phương trình bậc nhất hai ẩn` cho chapter_02.
- `MS_validateData()` sau khi nhập bài `c02_l04`: PASS, `{ valid: true, errors: [] }`.
- `MS_validateData()` sau khi nhập bài `c01_l01`: PASS, `{ valid: true, errors: [] }`.
- `MS_validateData()` sau khi nhập bài `c01_l02`: PASS, `{ valid: true, errors: [] }`.
- `MS_validateData()` sau khi nhập bài `c02_l03`: PASS, `{ valid: true, errors: [] }`.
- Nội dung KaTeX trong kiến thức trọng tâm và ví dụ đã được đặt trong `$...$` để auto-render; công thức chính render trực tiếp bằng `katex.render()`.
- Kiểm tra Playwright trang Học tập:
  - bài `c02_l04` hiển thị trong Chapter II;
  - modal c02_l04 hiển thị tiêu đề đúng, 2 công thức chính KaTeX và tổng 15 phần tử `.katex`;
  - nút luyện tập tạo đúng URL `lam-bai.html?chapterId=chapter_02&topic=c02_t04`;
  - bài `c02_l03` hiển thị trong Chapter II;
  - modal bài c02_l03 hiển thị đúng tiêu đề và 5 công thức KaTeX;
  - tổng số `.katex` trong modal c02_l03: 46;
  - nút luyện tập tạo đúng URL `lam-bai.html?chapterId=chapter_02&topic=c02_t03`;
  - hiển thị bài `Mệnh đề`;
  - hiển thị bài `Tập hợp và các phép toán trên tập hợp`;
  - mở modal chi tiết hiển thị mục tiêu, kiến thức trọng tâm, mô tả, công thức, ví dụ;
  - 5 công thức KaTeX đã render thành `.katex`;
  - bài `c01_l02` có tổng cộng 19 phần tử `.katex` trong modal, bao gồm công thức chính, kiến thức trọng tâm và ví dụ;
  - nút luyện tập tạo đúng URL `lam-bai.html?chapterId=chapter_01&topic=c01_t01`;
  - nút luyện tập của bài 2 tạo đúng URL `lam-bai.html?chapterId=chapter_01&topic=c01_t02`;
  - khóa LocalStorage `mathsmart:v1:content:lessons` chứa bài `c01_l01`.
- Chưa kiểm tra trộn đáp án và nộp bài bằng dữ liệu chính thức.

### Tiêu chí chuyển sang Giai đoạn 2

- [x] Dữ liệu mẫu không được dùng làm dữ liệu chính thức.
- [x] Dữ liệu mẫu cũ được giữ dưới dạng bản sao tham khảo.
- [x] Khung dữ liệu 5 chương đã khớp SPECC.
- [x] `window.MS_CHAPTERS` đã tồn tại.
- [x] `MS_ChaptersUtils` đã tồn tại.
- [x] `MS_validateData()` đã tồn tại.
- [x] Lesson/question schema và utility đã được chuẩn hóa.
- [x] hoc-toan.html tải lessons.js và questions.js.
- [x] Nội dung chương/bài/câu hỏi được lưu trong LocalStorage.
- [x] Lượt lấy câu hỏi luyện tập không phụ thuộc Supabase.
- [x] Supabase chỉ còn dành cho authentication và dữ liệu người dùng.
- [x] Không dùng dữ liệu mẫu cũ; câu hỏi mới được soạn theo nội dung bài người dùng cung cấp.
- [ ] Các bộ câu hỏi `c03_t05`, `c03_t06`, `c04_t07`–`c04_t11`, `c05_t12`–`c05_t14` chưa được duyệt và kiểm thử làm bài end-to-end.
- [ ] Chưa thể đánh dấu hoàn thành Giai đoạn 1 theo tiêu chí nghiệm thu đầy đủ.

### Bước tiếp theo

Giai đoạn 2 đã tích hợp mười bốn bài: `c01_l01`, `c01_l02`, `c02_l03`, `c02_l04`, `c03_l05`, `c03_l06`, `c04_l07`, `c04_l08`, `c04_l09`, `c04_l10`, `c04_l11`, `c05_l12`, `c05_l13` và `c05_l14`; đã có câu hỏi nháp cho `c03_t05`, `c03_t06`, `c04_t07`–`c04_t11` và `c05_t12`–`c05_t14`.
Chờ duyệt/kiểm thử câu hỏi và ngân hàng câu hỏi tiếp theo. Không tự nhập dữ liệu khác.
