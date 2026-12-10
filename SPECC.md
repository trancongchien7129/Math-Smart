# MATH SMART – WEBSITE HỌC TOÁN 10 GAMIFIED

**Phiên bản:** 2.3  
**Ngày:** 07/12/2026  
**Loại dự án:** Website học tập tương tác  
**Đối tượng:** Học sinh lớp 10  
**Sách giáo khoa:** Kết nối tri thức với cuộc sống  
**Chương triển khai:** 5 chương Toán 10 Tập 1 (Chương I–V)  
**Thời gian dự kiến:** 6 ngày  
**Ngôn ngữ giao diện:** Tiếng Việt

---

# 0. VAI TRÒ VÀ MỤC TIÊU DỰ ÁN

## 0.1. Tổng quan

Math Smart là website học Toán 10 theo mô hình Gamified Learning (học tập kết hợp trò chơi hóa).

Website giúp học sinh:
- Học lý thuyết, công thức và ví dụ.
- Tích lũy XP và nâng cấp Level.
- Nhận huy hiệu thành tích.
- Theo dõi tiến độ và năng lực học tập.
- Phát hiện, ghi nhớ và khắc phục lỗi sai.
- Khám phá Toán học qua mô phỏng tương tác.

Mục tiêu thiết kế là tạo ra trải nghiệm học tập có tính tương tác, tiến triển và động lực, thay vì một website chỉ chứa nội dung sách giáo khoa.

## 0.2. Phạm vi triển khai

Xây dựng bản demo hoàn chỉnh cho **5 chương Toán 10 Tập 1** (Chương I–V, chi tiết ở mục 6.0). Các chương Tập 2 (từ Chương VI) chưa nằm trong phạm vi demo.

Hệ thống được thiết kế để hỗ trợ đa chương từ đầu, không chỉ 1 chương.

## 0.3. Các phân hệ

| Phân hệ | Trạng thái |
|---|---|
| Trang chủ Dashboard | Phát triển |
| Đăng ký / Đăng nhập | Phát triển |
| Học Toán 10 (đa chương) | Phát triển |
| Làm bài tập | Phát triển |
| Sổ tay lỗi sai | Phát triển |
| Bản đồ năng lực | Phát triển |
| XP và Level | Phát triển |
| Thành tích và huy hiệu | Phát triển |
| Phòng thí nghiệm Toán | Phát triển |
| Cài đặt | Phát triển |
| Math Community | Chỉ hiện Sắp ra mắt |

## 0.4. Ngoài phạm vi

Không triển khai:
- Gia sư AI.
- Gọi API AI.
- Thanh toán.
- Mạng xã hội hoặc diễn đàn thực tế.
- Góc giáo viên.
- Hệ thống quản lý nhiều trường học.
- Ứng dụng điện thoại riêng.

---

# 1. CÔNG NGHỆ VÀ KIẾN TRÚC

## 1.1. Công nghệ bắt buộc

| Thành phần | Công nghệ |
|---|---|
| HTML | HTML5 |
| CSS | CSS3 |
| JavaScript | Vanilla JavaScript ES6+ |
| Nội dung tĩnh | File JS trong thư mục `data/` |
| Lưu trữ nội dung runtime | LocalStorage |
| Dữ liệu người dùng | LocalStorage; Supabase (khi đăng nhập) |
| Backend người dùng | Supabase |
| Authentication | Supabase Auth |
| Database người dùng | Supabase PostgreSQL |
| Database Security | Row Level Security |
| Hosting | Vercel |
| Công thức Toán | KaTeX |
| Biểu đồ và mô phỏng | Canvas / SVG thuần |

**QUY ĐỊNH QUAN TRỌNG:**

- Chỉ sử dụng HTML, CSS và JavaScript thuần.
- Không sử dụng React, Next.js, Vue, Angular.
- Không sử dụng TypeScript.
- Không sử dụng Tailwind CSS hoặc Bootstrap.
- Không sử dụng npm, Node.js hoặc quy trình build.
- Supabase JavaScript Client được phép sử dụng qua CDN.
- Không tự xây dựng backend server riêng.
- Không tự thêm thư viện bên ngoài khi chưa hỏi người dùng.

Website được triển khai dưới dạng static website trên Vercel.

## 1.2. Kiến trúc hệ thống

Frontend:
- Hiển thị giao diện.
- Điều hướng giữa các trang.
- Xử lý tương tác.
- Hiển thị bài học và câu hỏi.
- Tải chương, bài học và câu hỏi từ `data/lessons.js`, `data/questions.js` và LocalStorage.
- Không gọi Supabase để truy vấn nội dung chương, bài học hoặc câu hỏi.

Supabase:
- Quản lý tài khoản.
- Xác thực người dùng.
- Lưu hồ sơ.
- Lưu tiến độ học tập.
- Lưu XP và thành tích.
- Lưu lịch sử luyện tập.
- Lưu sổ tay lỗi sai.
- Không lưu hoặc cung cấp dữ liệu bài học/câu hỏi tĩnh.

Vercel:
- Hosting.
- Phân phối website.
- Kết nối với GitHub để triển khai tự động.

## 1.3. Cấu trúc thư mục

```text
math-smart/
│
├── pages/
│   ├── ban-do-nang-luc.html
│   ├── cai-dat.html
│   ├── hoc-toan.html
│   ├── index.html
│   ├── lam-bai.html
│   ├── login.html
│   ├── phong-thi-nghiem.html
│   ├── register.html
│   ├── so-tay-loi.html
│   └── thanh-tich.html
│
├── css/
│   ├── auth.css
│   ├── components.css
│   └── design-system.css
│
├── js/
│   ├── app.js
│   ├── auth.js
│   ├── ban-do-nang-luc.js
│   ├── cai-dat.js
│   ├── dashboard.js
│   ├── database.js
│   ├── gamification.js
│   ├── lab.js
│   ├── learning.js
│   ├── mistakes.js
│   ├── navigation.js
│   ├── progress.js
│   ├── quiz.js
│   ├── storage.js
│   ├── supabase.js
│   └── thanh-tich.js
│
├── data/
│   ├── lessons.js
│   └── questions.js
│
├── assets/
│   ├── icons/
│   └── images/
│
├── database/
│   ├── rpc_functions.sql
│   └── schema.sql
│
└── README.md
```

Không tạo tất cả file ngay từ đầu. Chỉ tạo file khi nhiệm vụ tương ứng bắt đầu.

`pages/cai-dat.html` và `js/cai-dat.js`: đổi tên hiển thị; nút "Xóa dữ liệu học tập trên máy này" có hộp thoại xác nhận. Theme Sáng/Tối/Hệ thống được lưu trong LocalStorage.

## 1.4. Quy ước lập trình

- UTF-8.
- `lang="vi"`.
- Responsive từ 360px đến 1280px.
- Sử dụng đường dẫn tương đối.
- Tên file viết thường, không dấu.
- JavaScript chia thành các module chức năng bằng ES Modules.
- Không viết toàn bộ logic vào một file.
- Hàm ngắn, tên biến rõ ràng.
- Có chú thích tiếng Việt tại những phần logic quan trọng.

## 1.5. Chế độ lưu trữ

- **Dữ liệu nội dung:** chương, bài học, câu hỏi, đáp án, lời giải và topic được lưu trong các file JS thuộc thư mục `data/` và có thể lưu/cập nhật LocalStorage bằng khóa tiền tố `mathsmart:v1:content:`.
- **Dữ liệu cá nhân:** tiến độ bài học, kết quả luyện tập, lịch sử, XP, streak, thành tích và sổ tay lỗi sai được lưu LocalStorage.
- **Theme và tùy chọn giao diện:** lưu LocalStorage.
- Giai đoạn 1: ứng dụng chạy chế độ khách, hồ sơ mặc định "Học sinh".
- Giai đoạn 2: Supabase Auth dành cho tài khoản người dùng; dữ liệu cá nhân đồng bộ với Supabase khi người dùng đăng nhập.
- Các module không đọc/ghi LocalStorage riêng lẻ tùy ý cho dữ liệu học tập; `js/storage.js` là lớp trung gian người dùng. Các khóa nội dung tĩnh sử dụng utility trong `data/lessons.js` và `data/questions.js`.
- Khóa người dùng có tiền tố "mathsmart:v1:"; khóa nội dung có tiền tố "mathsmart:v1:content:".
- Hàm tối thiểu: getProgress/saveProgress, getAttempts/saveAttempt, getMistakes/saveMistake/markMistakeFixed, getStats/saveStats (XP, level, streak, huy hiệu), resetAll.
- Giới hạn: dữ liệu LocalStorage nằm ở trình duyệt và không chống gian lận. Xác thực XP/RPC (mục 3.4, 3.5, 8, 12.2) áp dụng cho dữ liệu người dùng sau khi đăng nhập.
- Không cộng XP khi lưu thất bại; không mất dữ liệu khi tải lại trang.

---

# 2. THIẾT KẾ GIAO DIỆN

## 2.1. Định hướng

Phong cách: Modern Gamified Education Dashboard.

Giao diện lấy cảm hứng từ các nền tảng học tập trò chơi hóa hiện đại nhưng phải có thiết kế nhận diện riêng.

Không sao chép nguyên mẫu giao diện, logo hoặc hình ảnh của sản phẩm khác.

## 2.2. Màu sắc

Ưu tiên Light Mode (mặc định). Dark Mode là tùy chọn; người học có thể chọn Sáng, Tối hoặc tự động theo hệ thống.

Các biến CSS (light mode, đề xuất):

```css
:root {
    --bg-main: #F5F7FB;
    --bg-card: #FFFFFF;
    --bg-secondary: #EEF2FF;

    --primary: #4F46E5;
    --secondary: #7C3AED;
    --accent: #F59E0B;

    --success: #16A34A;
    --danger: #DC2626;

    --text-primary: #0F172A;
    --text-secondary: #475569;

    --border: #E2E8F0;
}
```

Quy tắc:
- Mọi màu phải dùng biến CSS, không viết màu cứng trong HTML/CSS/JS.
- Chữ thường đạt tương phản tối thiểu 4.5:1.
- Màu --accent chỉ dùng làm nền hoặc biểu tượng, không dùng làm màu chữ trên nền trắng.
- Bóng đổ nhẹ, viền mảnh.
- Theme tối sử dụng thuộc tính [data-theme="dark"]; theme hệ thống tự cập nhật theo cài đặt giao diện của thiết bị.

Đây là bảng màu khởi đầu (đề xuất), có thể điều chỉnh.

## 2.3. Thành phần giao diện

- Sidebar điều hướng.
- Header chứa hồ sơ học sinh.
- Card thống kê.
- Progress Bar.
- XP Bar.
- Achievement Badge.
- Question Card.
- Modal thông báo.
- Toast Notification.

## 2.4. Gamification UI

Các thành phần phải được thể hiện rõ ràng:

**XP**
- Tổng điểm kinh nghiệm.
- XP nhận được sau mỗi lần luyện tập.

**Level**
- Cấp độ tài khoản.
- Thanh tiến độ đến Level tiếp theo.

**Streak**
- Số ngày học liên tục.
- Chuỗi ngày học dài nhất.

**Achievement**
- Huy hiệu đã đạt.
- Huy hiệu chưa mở khóa.

Không sử dụng animation quá nhiều gây ảnh hưởng hiệu suất.

---

# 3. SUPABASE DATABASE

## 3.1. Nguyên tắc

Supabase là nơi lưu trữ dữ liệu tài khoản và dữ liệu cá nhân của người học.

LocalStorage lưu dữ liệu nội dung và dữ liệu người dùng ở Giai đoạn 1. Khi đăng nhập, Supabase là nơi đồng bộ dữ liệu người dùng.

Dữ liệu bài học và câu hỏi tĩnh được lưu trong các file JavaScript/LocalStorage, không tải qua bảng Supabase `chapters`, `lessons` hoặc `questions`.

## 3.2. Các bảng database

Tạo 8 bảng chính.

### Bảng 1: profiles

Hồ sơ người dùng.

| Cột | Kiểu | Ý nghĩa |
|---|---|---|
| id | UUID | Khóa chính, liên kết auth.users |
| display_name | TEXT | Tên hiển thị |
| avatar_url | TEXT | Ảnh đại diện |
| created_at | TIMESTAMPTZ | Ngày tạo |
| updated_at | TIMESTAMPTZ | Ngày cập nhật |

Email và mật khẩu do Supabase Auth quản lý.

### Bảng 2: learning_progress

Tiến độ học tập.

| Cột | Kiểu | Ý nghĩa |
|---|---|---|
| id | UUID | Khóa chính |
| user_id | UUID | Người sở hữu |
| course_id | TEXT | Mã khóa học |
| chapter_id | TEXT | Mã chương |
| unlocked_level | INTEGER | Cấp độ đã mở |
| completed_lessons | JSONB | Bài học hoàn thành |
| updated_at | TIMESTAMPTZ | Ngày cập nhật |

### Bảng 3: user_stats

Thông tin game hóa.

| Cột | Kiểu | Ý nghĩa |
|---|---|---|
| user_id | UUID | Người sở hữu |
| total_xp | INTEGER | Tổng XP |
| current_level | INTEGER | Level |
| current_streak | INTEGER | Chuỗi ngày học |
| longest_streak | INTEGER | Chuỗi dài nhất |
| last_active_date | DATE | Ngày hoạt động gần nhất |

### Bảng 4: achievements

Danh mục huy hiệu.

| Cột | Kiểu | Ý nghĩa |
|---|---|---|
| id | UUID | Khóa chính |
| code | TEXT | Mã huy hiệu |
| name | TEXT | Tên |
| description | TEXT | Mô tả |
| icon | TEXT | Biểu tượng |
| xp_reward | INTEGER | XP thưởng |
| requirement | JSONB | Điều kiện |

### Bảng 5: user_achievements

Huy hiệu của người dùng.

| Cột | Kiểu | Ý nghĩa |
|---|---|---|
| id | UUID | Khóa chính |
| user_id | UUID | Người sở hữu |
| achievement_id | UUID | Mã huy hiệu |
| earned_at | TIMESTAMPTZ | Thời điểm đạt |

Không cho phép nhận trùng cùng một huy hiệu.

### Bảng 6: quiz_attempts

Lịch sử làm bài.

| Cột | Kiểu | Ý nghĩa |
|---|---|---|
| id | UUID | Khóa chính |
| user_id | UUID | Người làm |
| chapter_id | TEXT | Mã chương |
| level | INTEGER | Cấp độ |
| topic | TEXT | Chuyên đề |
| total_questions | INTEGER | Tổng số câu |
| correct_answers | INTEGER | Số câu đúng |
| earned_xp | INTEGER | XP nhận được |
| completed_at | TIMESTAMPTZ | Thời điểm |

### Bảng 7: quiz_attempt_answers

Chi tiết câu trả lời.

| Cột | Kiểu | Ý nghĩa |
|---|---|---|
| id | UUID | Khóa chính |
| attempt_id | UUID | Lần làm bài |
| question_id | TEXT | Mã câu hỏi |
| selected_answer | INTEGER | Đáp án chọn |
| is_correct | BOOLEAN | Đúng hay sai |

### Bảng 8: mistakes

Sổ tay lỗi sai.

| Cột | Kiểu | Ý nghĩa |
|---|---|---|
| id | UUID | Khóa chính |
| user_id | UUID | Người sở hữu |
| question_id | TEXT | Mã câu hỏi |
| chapter_id | TEXT | Mã chương |
| selected_answer | INTEGER | Đáp án sai |
| is_fixed | BOOLEAN | Đã khắc phục |
| first_wrong_at | TIMESTAMPTZ | Lần đầu sai |
| fixed_at | TIMESTAMPTZ | Ngày khắc phục |

## 3.3. Quan hệ

- profiles liên kết auth.users.
- learning_progress liên kết profiles.
- user_stats liên kết profiles.
- quiz_attempts liên kết profiles.
- quiz_attempt_answers liên kết quiz_attempts.
- mistakes liên kết profiles.
- user_achievements liên kết profiles và achievements.

Thiết lập khóa ngoại, UNIQUE và INDEX phù hợp.

Mỗi người dùng chỉ có một bản ghi user_stats.

learning_progress cần ràng buộc duy nhất theo user_id, course_id và chapter_id.

## 3.4. Row Level Security

Bắt buộc bật RLS cho tất cả bảng.

Quy tắc:
- Người dùng chỉ xem hồ sơ của mình.
- Người dùng chỉ sửa hồ sơ của mình.
- Người dùng chỉ xem tiến độ của mình.
- Người dùng không được tự ý cập nhật tổng XP.
- Người dùng không được tự ý thay đổi Level.
- Người dùng chỉ xem lịch sử của mình.
- Người dùng chỉ xem và quản lý sổ tay lỗi sai của mình.
- Danh mục achievements cho phép đọc công khai.
- user_achievements chỉ cho phép người dùng xem thành tích của mình.

Sử dụng `auth.uid()` trong các chính sách RLS.

## 3.5. RPC và cập nhật dữ liệu

Không cho frontend tự ý gửi giá trị XP để cập nhật trực tiếp vào user_stats.

Sử dụng PostgreSQL Function (RPC) cho những thao tác cần kiểm soát:
- Hoàn thành bài luyện tập.
- Ghi nhận kết quả.
- Cập nhật XP.
- Mở khóa cấp độ.
- Cập nhật streak.
- Trao huy hiệu.

Không tin tưởng điểm số hoặc kết quả do client tự gửi.

Lưu ý: nếu đáp án đúng chỉ nằm trong file JavaScript công khai thì người dùng có thể xem được. Không được tuyên bố hệ thống chống gian lận tuyệt đối. Nếu cần bảo vệ đáp án, phải bổ sung kho đáp án phía backend trước khi triển khai cơ chế chấm điểm có tính bảo mật cao.

---

# 4. ĐĂNG KÝ VÀ ĐĂNG NHẬP

## 4.1. Đăng ký

Trang register.html.

Các trường:
- Email.
- Mật khẩu.
- Xác nhận mật khẩu.
- Tên hiển thị.

Sử dụng Supabase Auth để tạo tài khoản.

Sau khi đăng ký:
1. Tạo tài khoản Supabase Auth.
2. Xử lý xác nhận email theo cấu hình Supabase.
3. Tạo hồ sơ profiles.
4. Khởi tạo user_stats.
5. Chuyển tới trang đăng nhập hoặc Dashboard tùy trạng thái xác thực.

Việc tạo các bản ghi ban đầu cần được thiết kế bằng trigger hoặc quy trình backend có thể xử lý an toàn.

## 4.2. Đăng nhập

Trang login.html.

Hỗ trợ:
- Đăng nhập bằng email.
- Đăng nhập bằng mật khẩu.
- Đăng xuất.
- Khôi phục mật khẩu.

## 4.3. Quản lý phiên

- Kiểm tra trạng thái đăng nhập khi mở trang.
- Người chưa đăng nhập không được truy cập các trang học tập cá nhân. (Áp dụng ở Giai đoạn 2. Ở Giai đoạn 1, ứng dụng chạy chế độ khách theo mục 1.5, không yêu cầu đăng nhập.)
- Khi đăng xuất phải kết thúc phiên Supabase.
- Không lưu mật khẩu vào localStorage.
- Không đưa service_role key vào frontend.

Chỉ sử dụng Supabase publishable key hoặc anon key phù hợp với cấu hình dự án và kết hợp RLS.

---

# 5. TRANG CHỦ DASHBOARD

File: index.html.

## 5.1. Header

- Logo Math Smart.
- Lời chào học sinh.
- Avatar.
- Tên hiển thị.
- Thông tin XP và Level.

## 5.2. Khối thống kê

Hiển thị:
- Tổng XP.
- Level hiện tại.
- Streak.
- Số bài đã hoàn thành.
- Số huy hiệu đã nhận.

## 5.3. Danh sách chương

Dashboard hiển thị thẻ chương với tên, mô tả, số bài học, tiến độ hoàn thành và nút mở bài học.

## 5.4. Các phân hệ

Tạo các thẻ:
1. Học Toán.
2. Luyện tập.
3. Bản đồ năng lực.
4. Sổ tay lỗi sai.
5. Phòng thí nghiệm.
6. Thành tích.

Math Community chỉ hiện Sắp ra mắt.

## 5.5. Tiến độ gần đây

Hiển thị:
- Các lần luyện tập gần nhất.
- Điểm số.
- Phần trăm chính xác.
- Chương + chuyên đề vừa học.

---

# 6. PHÂN HỆ HỌC TOÁN 10 (ĐA CHƯƠNG)

File: pages/hoc-toan.html.

## 6.0. Danh mục chương

Bản demo gồm 5 chương của Toán 10 Tập 1 (do chủ dự án cung cấp):

| chapterId | Số chương (sách) | Tên chương | Các bài | Các topic |
|---|---|---|---|---|
| chapter_01 | I | Mệnh đề và tập hợp | [CHỜ TÀI LIỆU] | [CHỜ TÀI LIỆU] |
| chapter_02 | II | Bất phương trình và hệ bất phương trình bậc nhất hai ẩn | [CHỜ TÀI LIỆU] | [CHỜ TÀI LIỆU] |
| chapter_03 | III | Hệ thức lượng trong tam giác | [CHỜ TÀI LIỆU] | [CHỜ TÀI LIỆU] |
| chapter_04 | IV | Vectơ | [CHỜ TÀI LIỆU] | [CHỜ TÀI LIỆU] |
| chapter_05 | V | Các số đặc trưng của mẫu số liệu không ghép nhóm | [CHỜ TÀI LIỆU] | [CHỜ TÀI LIỆU] |

Mô tả ngắn từng chương (dùng cho thẻ chương ở Dashboard và trang Học Toán):
- Chương I: làm quen với mệnh đề toán học, các loại mệnh đề (phủ định, kéo theo, tương đương) và các phép toán trên tập hợp.
- Chương II: biểu diễn miền nghiệm trên mặt phẳng tọa độ và ứng dụng tìm giá trị lớn nhất, nhỏ nhất.
- Chương III: giá trị lượng giác của góc từ 0° đến 180°, định lí côsin, định lí sin và công thức tính diện tích.
- Chương IV: khái niệm vectơ, các phép toán vectơ, tọa độ của vectơ, tích vô hướng và ứng dụng.
- Chương V: số gần đúng, sai số; các số đo xu thế trung tâm và các số đo độ phân tán.

Tên bài và topic của từng chương chỉ được điền khi chủ dự án cung cấp tài liệu. Không tự bịa tên bài.

Quy ước ID:
- chapterId theo số chương trong sách: chapter_01 ... chapter_05 (ví dụ chapter_03 là Chương III).
- lessonId: c03_l01. topic: c03_t01. questionId: c03_q001 (duy nhất toàn dự án).

Cấu trúc lessons.js: OBJECT THEO CHƯƠNG (không dùng mảng phẳng). Mỗi bài gồm: id, title, objectives (mảng), keyPoints (mảng), formulas (mảng chuỗi KaTeX), explanation, examples (mảng {question, solution}), practiceTopic. Danh sách chương nằm trong window.MS_CHAPTERS cùng file lessons.js.

Ghi chú KaTeX: trong chuỗi JS viết dấu gạch chéo ngược kép (ví dụ "\\frac{a}{b}"); gọi KaTeX SAU khi render xong.

Ràng buộc: practiceTopic của bài học phải trùng topic của câu hỏi trong questions.js; nút "Luyện tập bài này" điều hướng tới lam-bai.html?chapterId=...&topic=...

Mỗi topic luyện tập có 20 câu (mỗi cấp 4 câu). Tổng số câu của chương bằng 20 nhân với số `practiceTopic` có bài học. Ví dụ chương 1 hiện có hai topic nên có 40 câu, 8 câu mỗi cấp và 4 câu mỗi cấp cho từng topic. Chương chưa có tài liệu hiển thị "Sắp có nội dung" ở giao diện, không tạo dữ liệu giả.

Ngưỡng mở khóa: "đạt ít nhất 70%" được tính trong phạm vi một topic và cấp độ; số câu đúng tối thiểu được tính theo 70% số câu hiện có, không giả định mỗi cấp luôn có đúng 4 câu.

### Nguồn nội dung và quy tắc chuyển đổi

- Nội dung bài học và câu hỏi thường do chủ dự án cung cấp (văn bản hoặc ảnh từ sách). Khi chủ dự án yêu cầu rõ ràng, có thể biên soạn câu hỏi bổ sung dựa trên mục tiêu và kiến thức bài học hiện có; cần ghi nhận là nội dung cần duyệt.
- Công thức chuyển sang KaTeX.
- Trường mà nguồn không có thì để chuỗi rỗng và ghi chú "// TODO(nguồn): ..." thay vì tự điền.
- Câu hỏi thiếu cấp độ hoặc đáp án đúng thì dừng và hỏi chủ dự án, không tự đoán.
- `window.MS_validateData()` (trong `js/learning.js`) dùng trong Console để kiểm tra ID trùng, topic hợp lệ, tối thiểu 20 câu mỗi topic, ít nhất 4 câu mỗi level, cấu trúc lựa chọn theo loại câu hỏi, đáp án hợp lệ và level 1–5.

## 6.1. Cấu trúc

Trang hiển thị danh sách chương → chọn chương → danh sách bài học của chương đó.

## 6.2. Cấu trúc bài học

Mỗi bài học gồm:
1. Mục tiêu bài học.
2. Kiến thức trọng tâm.
3. Công thức cần nhớ.
4. Giải thích bản chất.
5. Ví dụ minh họa.
6. Lời giải chi tiết.
7. Bài luyện tập liên quan.

Sử dụng KaTeX để hiển thị công thức.

## 6.3. Cấu trúc dữ liệu

File: data/lessons.js.

```js
window.MS_CHAPTERS = [
  { id: "chapter_01", order: 1, numeral: "I", title: "Mệnh đề và tập hợp",
    description: "Mô tả ngắn", volume: "Tập 1" }
  // ... chapter_02 đến chapter_05
];

window.MS_LESSONS = {
  "chapter_01": [
    {
      id: "c01_l01",
      title: "Tên bài học",
      objectives: [],
      keyPoints: [],
      formulas: [],          // chuỗi KaTeX, ví dụ "\\frac{a}{b}"
      explanation: "",
      examples: [],          // [{ question: "", solution: "" }]
      practiceTopic: "c01_t01"
    }
  ],
  "chapter_02": [],
  "chapter_03": [],
  "chapter_04": [],
  "chapter_05": []
};
```

Cách lưu trữ đã thống nhất: object theo chương (không dùng mảng phẳng).

Tạo 3–4 bài học cho mỗi chương khi có tài liệu.

Nội dung phải phù hợp chương trình Toán 10 Kết nối tri thức.

Không tự ý khẳng định tên bài hoặc nội dung chưa được xác minh theo sách giáo khoa.

---

# 7. PHÂN HỆ LUYỆN TẬP (ĐA CHƯƠNG)

## 7.1. Luyện tập theo chương

Dự án không có trang hành trình, bản đồ 5 cấp độ hoặc hệ thống mở khóa cấp độ.

Trang Làm bài cho phép chọn:
- Chương.
- Bài học/topic.
- Chế độ luyện tập, thi thử hoặc ôn tập sai.
- Số câu tối đa.

Câu hỏi được tải trực tiếp từ dữ liệu nội bộ theo chương và topic đã chọn.

## 7.3. Cấu trúc câu hỏi

File: data/questions.js.

Ngân hàng gốc dùng 20 câu/topic; có thể bổ sung thêm khi được yêu cầu. Mỗi câu phải mang `topic` đúng để bài luyện tập chỉ lấy đúng ngân hàng của bài đó. Bộ 50 câu bổ sung hiện có cho mỗi bài gồm 15 câu dễ, 20 trung bình và 15 khó; level 1–2 là dễ, level 3 là trung bình, level 4–5 là khó.

Loại câu hỏi được hỗ trợ:
- Trắc nghiệm: 4 lựa chọn, `answer` là chỉ số 0–3.
- Đúng/sai: 2 lựa chọn `["Đúng", "Sai"]`, `answer` là chỉ số 0–1.
- Điền đáp án: `type: "fill-blank"`, `options: []`, `answer` và `correctAnswer` là chuỗi đáp án.
Không xáo thứ tự đáp án.
Xáo thứ tự câu hỏi.

Mẫu:

```js
{
  id: "c01_q001",
  chapterId: "chapter_01",
  level: 1,
  topic: "c01_t01",
  question: "Nội dung câu hỏi",
  options: ["A", "B", "C", "D"],
  answer: 0,
  explanation: "Lời giải",
  commonMistake: "Lỗi thường gặp"
}
```

## 7.4. Làm bài

File: pages/lam-bai.html.

Luồng:
1. Nhận tham số chapterId, level hoặc topic.
2. Lấy câu hỏi phù hợp theo chương và cấp độ từ `MS_QUESTIONS`/LocalStorage.
3. Hiển thị từng câu.
4. Chọn đáp án.
5. Hiển thị đúng/sai.
6. Hiển thị lời giải.
7. Ghi nhận lỗi sai.
8. Hoàn thành bài.
9. Giai đoạn 1: lưu qua storage.js; Giai đoạn 2: lưu vào Supabase và cập nhật XP qua RPC.

## 7.5. Màn hình kết quả

Hiển thị:
- Số câu đúng.
- Tổng số câu.
- Tỷ lệ chính xác.
- XP nhận được.
- Nút làm lại.
- Nút xem sổ tay lỗi sai.

---

# 8. GAMIFICATION SYSTEM

## 8.1. XP

XP là điểm kinh nghiệm.

Mỗi hoạt động học tập có thể mang lại XP.

XP được cộng khi hoàn thành hoạt động hợp lệ, không cộng chỉ vì tải lại trang.

Không cho phép cộng XP nhiều lần cho cùng một lần hoàn thành.

Công thức thưởng XP cần được cấu hình tập trung trong gamification.js và được xác thực phía backend.

XP (đề xuất, cấu hình trong gamification.js): +10 XP mỗi câu đúng; +20 XP khi vượt cấp lần đầu; +20 XP khi đạt 4/4 lần đầu ở cấp đó. Làm lại cấp đã mở: chỉ cộng 10 XP cho mỗi câu đúng vượt quá điểm cao nhất trước đó; không cộng thưởng vượt cấp hay 4/4 lần hai.

## 8.2. Level

Level thể hiện quá trình tích lũy kinh nghiệm.

Hiển thị:
- Level hiện tại.
- Tổng XP.
- XP cần để lên Level tiếp theo.
- Thanh tiến độ.

Không phân tán công thức tính Level ở nhiều file.

Level: XP để đi từ Level n lên Level n+1 là 100 × n (Level 1 bắt đầu từ 0 XP).

## 8.3. Streak

Ghi nhận số ngày học liên tục.

Quy tắc:
- Một ngày chỉ được tính một lần.
- Ngày học mới nối tiếp ngày trước thì tăng streak.
- Bỏ lỡ một ngày thì streak hiện tại được đặt lại.
- Lưu lịch sử ngày hoạt động qua user_stats.

Streak: một ngày được tính khi hoàn thành ít nhất 1 lượt làm bài; múi giờ Asia/Ho_Chi_Minh.

## 8.4. Achievement

Tạo một số huy hiệu ban đầu:

- First Step: Hoàn thành lần luyện tập đầu tiên.
- Perfect Score: Đạt điểm tuyệt đối.
- Consistency: Duy trì chuỗi học tập.
- Explorer: Hoàn thành một số bài học.
- Master: Chinh phục cấp độ cao nhất.

Điều kiện và phần thưởng phải được cấu hình rõ ràng.

Không tự động trao huy hiệu chỉ bằng JavaScript phía client.

Huy hiệu (mỗi huy hiệu nhận một lần): First Step – lượt luyện tập đầu tiên (+20 XP); Perfect Score – 4/4 ở bất kỳ cấp nào (+30 XP); Consistency – streak từ 3 ngày (+30 XP); Explorer – hoàn thành tối thiểu 5 bài học (+30 XP); Master – hoàn thành Cấp 5 của bất kỳ chương nào (+50 XP).

---

# 9. SỔ TAY LỖI SAI

File: pages/so-tay-loi.html.

Chức năng:
- Liệt kê câu hỏi đã làm sai.
- Nhóm theo chuyên đề.
- Hiển thị đáp án đã chọn.
- Hiển thị đáp án đúng.
- Hiển thị lời giải.
- Hiển thị lỗi thường gặp.

Bộ lọc:
- Chưa khắc phục.
- Đã khắc phục.
- Tất cả.

Khi học sinh làm lại và chọn đúng:
- Cập nhật is_fixed.
- Ghi nhận fixed_at.
- Cập nhật giao diện.

Nếu một chuyên đề có ít nhất 2 lỗi chưa khắc phục thì hiển thị gợi ý ôn tập.

---

# 10. BẢN ĐỒ NĂNG LỰC

File: pages/ban-do-nang-luc.html.

Tính toán dựa trên quiz_attempt_answers và quiz_attempts.

Hiển thị theo 2 chế độ:
1. **Tổng thể** (tất cả chương).
2. **Theo chương** (chọn chương để xem chi tiết).

Mỗi chuyên đề có:
- Số lượt trả lời.
- Số câu đúng.
- Tỷ lệ chính xác.
- Trạng thái luyện tập.

Phân loại:
- Dưới 50%: Cần cải thiện.
- 50–79%: Đang tiến bộ.
- Từ 80%: Thành thạo.

Hiển thị:
- Mức thành thạo tổng thể.
- Biểu đồ tiến độ.
- Chuyên đề mạnh nhất.
- Chuyên đề yếu nhất.
- Gợi ý ôn tập.

Không tính sai lệch khi người dùng chưa có dữ liệu.

---

# 11. PHÒNG THÍ NGHIỆM TOÁN

File: pages/phong-thi-nghiem.html.

Sử dụng Canvas hoặc SVG thuần JavaScript.

## 11.1. Mô phỏng miền nghiệm bất phương trình bậc nhất hai ẩn (Chương II)

Sử dụng bất phương trình:

ax + by ≤ c

Ba thanh trượt:
- a.
- b.
- c.

Giới hạn ban đầu: từ -5 đến 5, bước 0,1.

Giá trị mặc định:
- a = 1.
- b = 1.
- c = 2.

Bộ chọn dấu bất đẳng thức: ≤, <, ≥, >. Mặc định ≤.

Cửa sổ tọa độ hiển thị: từ -10 đến 10 trên cả hai trục (đề xuất).

Hiển thị:
- Trục tọa độ.
- Lưới tọa độ.
- Đường thẳng biên ax + by = c (nét liền với ≤ hoặc ≥, nét đứt với < hoặc >).
- Miền nghiệm (nửa mặt phẳng) được tô màu theo dấu đã chọn.
- Giao điểm của đường thẳng với trục tung và trục hoành khi tồn tại.
- Điểm kiểm tra O(0; 0) và kết luận O có thuộc miền nghiệm hay không.

Khi thay đổi tham số hoặc dấu, hình phải cập nhật ngay lập tức.

Xử lý:
- a = 0 (đường thẳng nằm ngang).
- b = 0 (đường thẳng đứng).
- a = 0 và b = 0 (bất đẳng thức dạng 0 ≤ c: miền nghiệm là cả mặt phẳng hoặc rỗng; hiển thị thông báo rõ ràng).
- Đường thẳng đi qua gốc tọa độ (c = 0): không dùng O làm điểm kiểm tra, chọn điểm kiểm tra khác và nêu rõ.
- Đường thẳng nằm ngoài cửa sổ tọa độ.

Hiển thị công thức và kết quả tính toán bên dưới.

Có nút Đặt lại.

Ghi chú: mô phỏng đồ thị hàm số bậc hai (parabol, Chương VI Tập 2) để dành cho giai đoạn mở rộng khi bổ sung Tập 2.

## 11.2. Mô phỏng khác (các chương khác)

Sẽ bổ sung mô phỏng tương ứng với từng chương (ví dụ: định lí côsin/sin trong tam giác – Chương III, phép toán vectơ – Chương IV, v.v.) khi nhận tài liệu.

## 11.3. Gợi ý khám phá

Ví dụ (cho miền nghiệm):
- Khi thay đổi hệ số a hoặc b, đường thẳng biên thay đổi như thế nào?
- Khi nào đường thẳng biên nằm ngang hoặc thẳng đứng?
- Đổi dấu từ ≤ sang ≥ thì miền nghiệm thay đổi ra sao?
- Khi nào điểm O(0; 0) thuộc miền nghiệm?

Chỉ triển khai mô phỏng thứ hai trở đi nếu hoàn thành toàn bộ chức năng chính.

---

# 12. YÊU CẦU CHẤT LƯỢNG VÀ BẢO MẬT

## 12.1. Chất lượng

- Không có lỗi JavaScript trên Console.
- Không có truy vấn Supabase nào phục vụ tải chương, bài học hoặc câu hỏi.
- Không có lỗi truy vấn Supabase đối với dữ liệu người dùng (khi tính năng Giai đoạn 2 được kích hoạt).
- Không có liên kết hỏng.
- Hiển thị tốt trên điện thoại và máy tính.
- Không có thanh cuộn ngang ngoài ý muốn.
- KaTeX hoạt động sau khi render nội dung động.
- Xử lý tốt trạng thái loading, empty và error.
- Không để dữ liệu học tập biến mất khi tải lại trang.

## 12.2. Bảo mật

- Không để service_role key trong frontend.
- Không lưu mật khẩu dạng văn bản.
- Bật RLS.
- Kiểm tra quyền sở hữu dữ liệu.
- Không cho client tự cập nhật XP.
- Không tin tưởng điểm số do client gửi.
- Kiểm tra dữ liệu đầu vào.
- Không hiển thị thông tin riêng tư của tài khoản khác.

## 12.3. Khả năng phục hồi

Nếu Supabase mất kết nối:
- Hiển thị thông báo lỗi.
- Không giả vờ đã lưu dữ liệu.
- Không cộng XP khi chưa xác nhận giao dịch thành công.
- Cho phép người dùng thử lại thao tác phù hợp.

---

# 13. QUY TRÌNH LÀM VIỆC CỦA COPILOT AGENT

Copilot Agent là AI Coding Agent trực tiếp viết và chỉnh sửa code.

Claude đóng vai trò Lead Developer:
- Thiết kế kiến trúc.
- Viết nhiệm vụ.
- Kiểm tra logic.
- Đánh giá code.
- Hướng dẫn sửa lỗi.
- Duyệt từng giai đoạn.

## Quy tắc bắt buộc

1. Đọc toàn bộ tài liệu trước khi code.
2. Không tự ý thay đổi công nghệ.
3. Không tự thêm framework.
4. Không tự thêm thư viện.
5. Không tự mở rộng phạm vi.
6. Mỗi lần chỉ thực hiện một nhiệm vụ nhỏ.
7. Không xóa file khi chưa được cho phép.
8. Không tự tạo dữ liệu học tập giả để thay thế dữ liệu thật.
9. Không đưa khóa bí mật vào frontend.
10. Sau mỗi nhiệm vụ phải báo cáo.

## Mẫu báo cáo sau mỗi nhiệm vụ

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

Nếu phát hiện lỗi:
- Giải thích nguyên nhân.
- Chỉ ra file liên quan.
- Đề xuất cách sửa.
- Chờ phê duyệt nếu cần thay đổi kiến trúc.

---

# 14. KẾ HOẠCH TRIỂN KHAI 6 NGÀY

## Ngày 1 – Khởi tạo dự án

- Tạo cấu trúc thư mục. (đã xong)
- Tạo trang chủ. (đã xong)
- Xây dựng CSS nền tảng (Light Mode). (đã xong)
- Xây dựng Sidebar và Header. (đã xong)
- Thiết kế Dashboard (đa chương). (đã xong)
- Khởi tạo GitHub. (đã xong)
- Triển khai phiên bản đầu tiên lên Vercel. (cần kiểm tra)

Hoàn thành khi:
- Website hoạt động.
- Điều hướng hoạt động.
- Responsive cơ bản.
- Không có lỗi Console.

## Ngày 2 – Supabase và Authentication (TẠM HOÃN - Sẽ hoàn thành sau)

- Tạo dự án Supabase. (cần kiểm tra)
- Tạo schema.sql. (đã xong)
- Tạo 8 bảng. (cần kiểm tra)
- Thiết lập khóa ngoại. (đã xong)
- Bật RLS. (đã xong)
- Viết các chính sách bảo mật. (đã xong)
- Kết nối Supabase Client. (cần kiểm tra)
- Làm trang đăng ký. (đã xong)
- Làm trang đăng nhập. (đã xong)
- Kiểm tra phiên đăng nhập. (cần kiểm tra)

Hoàn thành khi:
- Đăng ký được.
- Đăng nhập được.
- Đăng xuất được.
- Dữ liệu hồ sơ được tạo.
- Không thể truy cập dữ liệu người dùng khác.

> **GHI CHÚ (05/12/2026):** Tính năng Supabase/Auth được TẠM HOÃN. Frontend UI (login.html, register.html) đã hoàn thiện. Cần làm sau:
> 1. Deploy Supabase project & chạy `database/schema.sql` + `database/rpc_functions.sql`
> 2. Cập nhật `js/supabase.js:14` với anon key thật
> 3. Kết nối `js/auth.js` với Supabase Auth (signup/login/logout/reset password)
> 4. Trigger `on_auth_user_created` tạo profiles + user_gamification (Tên bảng trong SPEC là user_stats; schema.sql đang dùng user_gamification — cần thống nhất khi triển khai Giai đoạn 2.)
> 5. RPC functions: `complete_practice`, `get_user_dashboard`, `check_and_award_badges`, `get_user_mistakes`, `update_user_streak`
> 6. Đồng bộ gamification và dữ liệu người dùng với Supabase RPC khi đã đăng nhập; dữ liệu nội dung vẫn lấy từ LocalStorage/file dữ liệu
> 7. Test RLS policies, verify no cross-user data access
> 8. Deploy Vercel & test full flow

## Ngày 3 – Nội dung học tập (đa chương)

- Tạo lessons.js (MS_CHAPTERS và MS_LESSONS, 5 chương Tập 1).
- Tạo questions.js (cấu trúc đa chương).
- Tạo hàm kiểm tra dữ liệu MS_validateData() trong js/learning.js.
- Nhập nội dung do chủ dự án cung cấp (agent chỉ chuyển định dạng, theo mục 6.0).
- Tích hợp KaTeX.
- Hoàn thiện trang Học Toán (chọn chương → bài học).
- Hiển thị công thức.
- Hiển thị ví dụ và lời giải.
- Kết nối bài học với luyện tập.

Hoàn thành khi:
- Bài học hiển thị đúng.
- Công thức không bị lỗi.
- Điều hướng tới bài luyện tập hoạt động.
- Chuyển chương được.
- Chương chưa có tài liệu hiển thị "Sắp có nội dung".
- MS_validateData() không báo lỗi trên dữ liệu đã nhập.

## Ngày 4 – Luyện tập và Gamification

- Xây dựng trang làm bài (nhận chapterId, level).
- Xây dựng hệ thống chấm điểm.
- Lưu lịch sử.
- Xây dựng sổ tay lỗi sai.
- Thiết lập XP.
- Thiết lập Level.
- Thiết lập Streak.
- Thiết lập Achievement.
- Lưu dữ liệu bằng storage.js (Giai đoạn 1).

Hoàn thành khi:
- Làm bài được.
- Dữ liệu được lưu.
- XP không bị cộng trùng.
- Cấp độ mở khóa đúng.
- Lỗi sai được ghi nhận.

## Ngày 5 – Bản đồ năng lực và phòng thí nghiệm

- Xây dựng bản đồ năng lực (tổng thể + theo chương).
- Tính tỷ lệ chính xác.
- Hiển thị chuyên đề mạnh/yếu.
- Xây dựng mô phỏng miền nghiệm bất phương trình bậc nhất hai ẩn (Chương II).
- Kiểm tra các trường hợp đặc biệt.

Hoàn thành khi:
- Bản đồ cập nhật theo dữ liệu thật.
- Mô phỏng thay đổi theo thanh trượt.
- Kết quả toán học chính xác.

## Ngày 6 – Kiểm thử và hoàn thiện

- Kiểm tra toàn bộ website.
- Kiểm tra database, RLS, đăng nhập: thuộc Giai đoạn 2 (hoãn).
- Kiểm tra XP và Level.
- Kiểm tra responsive.
- Sửa lỗi.
- Chuẩn bị dữ liệu trình diễn (dữ liệu MẪU phục vụ demo, gắn nhãn rõ ràng, không thay thế dữ liệu thật).
- Kiểm tra website trên điện thoại.

Chỉ sửa lỗi trong ngày cuối, không mở rộng tính năng.

---

# 15. TIÊU CHÍ NGHIỆM THU

Website chỉ được xem là hoàn thành khi đáp ứng:

**Giai đoạn 1 – bắt buộc cho bản demo**

- [ ] Website chạy trên Vercel.
- [ ] HTML, CSS, JavaScript thuần.
- [ ] Nội dung Toán 10 hiển thị chính xác (đa chương).
- [ ] Có XP và Level.
- [ ] Có Streak.
- [ ] Có Achievement.
- [ ] Có lịch sử luyện tập (qua storage.js).
- [ ] Có sổ tay lỗi sai.
- [ ] Có bản đồ năng lực (tổng thể + theo chương).
- [ ] Có mô phỏng miền nghiệm bất phương trình bậc nhất hai ẩn (Chương II).
- [ ] Dữ liệu nội dung tải từ file JS/LocalStorage, không qua Supabase.
- [ ] Tiến độ, lịch sử và gamification cá nhân lưu và tải lại ổn định bằng LocalStorage.
- [ ] Theme và tùy chọn giao diện lưu bằng LocalStorage.
- [ ] Responsive.
- [ ] Không có lỗi Console nghiêm trọng.

**Giai đoạn 2 – tài khoản người dùng, hoãn**

- [ ] Supabase Auth đăng ký/đăng nhập.
- [ ] Database đủ 8 bảng.
- [ ] RLS hoạt động.
- [ ] Hồ sơ học sinh lưu trên server.

---

# 16. NHIỆM VỤ ĐẦU TIÊN CHO COPILOT AGENT

**TASK 003 – Ngày 3: Nội dung học tập**

Điều kiện bắt đầu: mục 6.0 đã có danh sách 5 chương Tập 1. Nội dung bài học và câu hỏi do chủ dự án cung cấp sau; agent chỉ dựng khung và chuyển định dạng, không tự viết nội dung.
Phạm vi: tạo data/lessons.js (MS_CHAPTERS, MS_LESSONS) và data/questions.js theo mục 6.3 và 7.3; lưu/cập nhật dữ liệu nội dung bằng LocalStorage với tiền tố `mathsmart:v1:content:`; thêm getChapters/getLessons/getQuestions và MS_validateData() trong js/learning.js; tích hợp KaTeX; hoàn thiện pages/hoc-toan.html (chọn chương → bài học, công thức, ví dụ, lời giải; chương rỗng hiện "Sắp có nội dung"); nút "Luyện tập bài này" điều hướng tới lam-bai.html?chapterId=...&topic=...
Không làm: giao diện luyện tập, XP, database. Sau khi xong, báo cáo theo mẫu mục 13 rồi DỪNG.

**Nguyên tắc cuối cùng:** Thực hiện đúng thứ tự, mỗi lần một nhiệm vụ nhỏ. Không tự suy diễn yêu cầu chưa được xác nhận. Chất lượng và tính đúng đắn quan trọng hơn tốc độ hoàn thành.

---

# LỊCH SỬ THAY ĐỔI

- Phiên bản 2.3 (07/12/2026): Cập nhật kiến trúc lưu trữ: chương, bài học, câu hỏi và nội dung luyện tập lưu trong file dữ liệu JS/LocalStorage; Supabase chỉ giữ authentication và dữ liệu người dùng, không truy vấn dữ liệu nội dung tĩnh.
- Phiên bản 2.2 (06/12/2026): Phạm vi demo chuyển thành 5 chương Toán 10 Tập 1 (mục 0.2, 6.0); điền danh mục chương và mô tả; quy ước ID theo chương (c03_l01...); thêm quy tắc nguồn nội dung và MS_validateData(); chuyển mô phỏng Phòng thí nghiệm từ parabol (Chương VI) sang miền nghiệm bất phương trình bậc nhất hai ẩn (Chương II) ở mục 11, 14, 15; cập nhật Ngày 3 và TASK 003; thêm chú thích Giai đoạn 2 cho mục 3.1, 4.3, 12.1.
- Phiên bản 2.1 (06/12/2026): Khôi phục và phân tách mục 1.4/1.5; đối chiếu trạng thái Ngày 1/2; đổi hạng mục Ngày 4/6 sang lưu trữ Giai đoạn 1 và hoãn Giai đoạn 2; chia tiêu chí nghiệm thu thành Giai đoạn 1/Giai đoạn 2; bổ sung phân hệ và mô tả trang cài đặt; thống nhất tên Copilot Agent; bổ sung ghi chú chênh lệch bảng user_stats/user_gamification; dọn chuỗi lỗi cũ trong tài liệu.

---

# 17. CÔNG VIỆC TẠM HOÃN (DEFERRED WORK)

Ngày cập nhật: 10/12/2026

## Supabase Backend & Authentication
**Lý do:** Ưu tiên hoàn thiện Frontend trước, Backend sẽ tích hợp sau khi có môi trường Supabase production.

### Đã chuẩn bị sẵn:
- `database/schema.sql` - Schema 8 tables + RLS policies + triggers
- `database/rpc_functions.sql` - RPC functions dành cho dữ liệu người dùng: `complete_practice`, `get_user_dashboard`, `check_and_award_badges`, `get_user_mistakes`, `update_user_streak`
- `js/supabase.js` - Client config (cần điền anon key thật tại line 14)
- `js/auth.js` - Auth UI logic (signup/login/logout/reset password)
- Frontend pages: `login.html`, `register.html` - Hoàn thiện UI
- Trang `login.html`: tạm ẩn nút Google; phương thức tiếp tục với tư cách khách hiển thị một cột và toàn chiều rộng. Giữ luồng OAuth để bật lại sau khi hoàn tất cấu hình.

### Cần làm khi tích hợp:
1. **Deploy Supabase**: Tạo project, chạy `schema.sql` + `rpc_functions.sql` trong SQL Editor
2. **Cấu hình Auth**: Enable email/password. Khi bật lại nút Google, enable Google provider và tạo OAuth client; cấu hình client ID/secret trong Supabase, dùng `https://szhmogdzphmtztaoufup.supabase.co/auth/v1/callback` làm callback URL trong Google Cloud, rồi thêm URL trang `login.html` của môi trường local và production vào Supabase Auth → URL Configuration → Redirect URLs.
3. **Anon key**: Cập nhật `js/supabase.js:14` với key từ Supabase Dashboard
4. **Trigger verification**: Test `on_auth_user_created` tạo `profiles` + `user_gamification` tự động (Tên bảng trong SPEC là user_stats; schema.sql đang dùng user_gamification — cần thống nhất khi triển khai Giai đoạn 2.)
5. **RPC integration**: Thay thế localStorage calls trong:
   - `js/quiz.js` → `complete_practice()`
   - `js/mistakes.js` → `getMistakes()`, `fixMistake()`
   - `js/dashboard.js` → `getUserDashboard()`
   - `js/thanh-tich.js` → `getUserBadges()`
   - Giữ `js/learning.js`, `quiz.js` tải nội dung từ file dữ liệu/LocalStorage; chỉ đồng bộ tiến độ người dùng qua RPC.
6. **RLS testing**: Verify không truy cập được dữ liệu user khác
7. **Vercel deploy**: Connect GitHub, set environment variables
8. **E2E test**: Signup → Login → Learn → Practice → Dashboard updates

### Ưu tiên sau khi deploy:
- [ ] Supabase project setup & schema deploy
- [ ] Auth flow end-to-end
- [ ] Gamification RPC integration
- [ ] Mistake notebook sync
- [ ] Leaderboard real data
- [ ] Vercel deployment