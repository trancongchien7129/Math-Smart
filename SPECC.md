# MATH SMART – WEBSITE HỌC TOÁN 10 GAMIFIED

**Phiên bản:** 2.0  
**Loại dự án:** Website học tập tương tác  
**Đối tượng:** Học sinh lớp 10  
**Sách giáo khoa:** Kết nối tri thức với cuộc sống  
**Chương triển khai:** Nhiều chương (danh sách sẽ cập nhật sau khi nhận tài liệu)  
**Thời gian dự kiến:** 6 ngày  
**Ngôn ngữ giao diện:** Tiếng Việt

---

# 0. VAI TRÒ VÀ MỤC TIÊU DỰ ÁN

## 0.1. Tổng quan

Math Smart là website học Toán 10 theo mô hình Gamified Learning (học tập kết hợp trò chơi hóa).

Website giúp học sinh:
- Học lý thuyết, công thức và ví dụ.
- Luyện tập theo hành trình 5 cấp độ.
- Tích lũy XP và nâng cấp Level.
- Nhận huy hiệu thành tích.
- Theo dõi tiến độ và năng lực học tập.
- Phát hiện, ghi nhớ và khắc phục lỗi sai.
- Khám phá Toán học qua mô phỏng tương tác.

Mục tiêu thiết kế là tạo ra trải nghiệm học tập có tính tương tác, tiến triển và động lực, thay vì một website chỉ chứa nội dung sách giáo khoa.

## 0.2. Phạm vi triển khai

Xây dựng bản demo hoàn chỉnh cho **nhiều chương Toán 10** (danh sách chương cụ thể sẽ được cung cấp sau).

Hệ thống được thiết kế để hỗ trợ đa chương từ đầu, không chỉ 1 chương.

## 0.3. Các phân hệ

| Phân hệ | Trạng thái |
|---|---|
| Trang chủ Dashboard | Phát triển |
| Đăng ký / Đăng nhập | Phát triển |
| Học Toán 10 (đa chương) | Phát triển |
| Hành trình 5 cấp độ (mỗi chương) | Phát triển |
| Làm bài tập | Phát triển |
| Sổ tay lỗi sai | Phát triển |
| Bản đồ năng lực | Phát triển |
| XP và Level | Phát triển |
| Thành tích và huy hiệu | Phát triển |
| Phòng thí nghiệm Toán | Phát triển |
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
| Backend | Supabase |
| Authentication | Supabase Auth |
| Database | Supabase PostgreSQL |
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
- Gọi Supabase để truy vấn dữ liệu.

Supabase:
- Quản lý tài khoản.
- Xác thực người dùng.
- Lưu hồ sơ.
- Lưu tiến độ học tập.
- Lưu XP và thành tích.
- Lưu lịch sử luyện tập.
- Lưu sổ tay lỗi sai.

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
│   ├── hanh-trinh.html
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
│   ├── hanh-trinh.js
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

---

# 2. THIẾT KẾ GIAO DIỆN

## 2.1. Định hướng

Phong cách: Modern Gamified Education Dashboard.

Giao diện lấy cảm hứng từ các nền tảng học tập trò chơi hóa hiện đại nhưng phải có thiết kế nhận diện riêng.

Không sao chép nguyên mẫu giao diện, logo hoặc hình ảnh của sản phẩm khác.

## 2.2. Màu sắc

Ưu tiên Dark Mode.

Các biến CSS:

```css
:root {
    --bg-main: #0B1020;
    --bg-card: #151D32;
    --bg-secondary: #1C2740;

    --primary: #6366F1;
    --secondary: #8B5CF6;
    --accent: #F59E0B;

    --success: #22C55E;
    --danger: #EF4444;

    --text-primary: #F8FAFC;
    --text-secondary: #94A3B8;

    --border: #29344D;
}
```

Đây là bảng màu khởi đầu, có thể điều chỉnh khi hoàn thiện thiết kế.

## 2.3. Thành phần giao diện

- Sidebar điều hướng.
- Header chứa hồ sơ học sinh.
- Card thống kê.
- Progress Bar.
- XP Bar.
- Achievement Badge.
- Learning Path.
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

**Learning Path**
- Hành trình 5 cấp độ **từng chương**.
- Các trạng thái đã hoàn thành, đang mở và đang khóa.

Không sử dụng animation quá nhiều gây ảnh hưởng hiệu suất.

---

# 3. SUPABASE DATABASE

## 3.1. Nguyên tắc

Supabase là nơi lưu trữ dữ liệu học sinh.

Không sử dụng localStorage làm nơi lưu trữ chính cho dữ liệu học tập đã đăng nhập.

Dữ liệu bài học và câu hỏi tĩnh vẫn được lưu trong các file JavaScript.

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
- Người chưa đăng nhập không được truy cập các trang học tập cá nhân.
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

## 5.3. Learning Path

Thẻ chọn chương học (danh sách các chương Toán 10).

Mỗi thẻ chương hiển thị:
- Tên chương.
- Tiến độ total (số cấp độ đã mở / 5 cấp độ).
- Nút "Tiếp tục học" hoặc "Bắt đầu học".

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
window.MS_LESSONS = {
  "chapter_01": [
    {
      id: "lesson_01",
      title: "Tên bài học",
      summary: "Tóm tắt kiến thức",
      formulas: [],
      examples: [],
      practiceTopic: "topic_01"
    }
  ],
  "chapter_02": [
    // bài học chương 2
  ]
  // thêm chương khác
};
```

Hoặc dạng mảng phẳng với trường `chapterId`:

```js
window.MS_LESSONS = [
  {
    id: "lesson_01",
    chapterId: "chapter_01",
    title: "Tên bài học",
    summary: "Tóm tắt kiến thức",
    formulas: [],
    examples: [],
    practiceTopic: "topic_01"
  }
];
```

**Cách lưu trữ sẽ thống nhất khi nhận tài liệu chương cụ thể.**

Tạo 3–4 bài học cho mỗi chương ban đầu.

Nội dung phải phù hợp chương trình Toán 10 Kết nối tri thức.

Không tự ý khẳng định tên bài hoặc nội dung chưa được xác minh theo sách giáo khoa.

---

# 7. PHÂN HỆ LUYỆN TẬP (ĐA CHƯƠNG)

## 7.1. Hành trình 5 cấp độ

File: pages/hanh-trinh.html.

Mỗi chương có hành trình 5 cấp độ riêng biệt:

| Cấp | Tên | Mục tiêu |
|---|---|---|
| 1 | Foundation | Nắm chắc kiến thức cơ bản |
| 2 | Understanding | Hiểu bản chất và vận dụng |
| 3 | Application | Giải quyết bài toán tổng hợp |
| 4 | Advanced | Thử thách nâng cao |
| 5 | Real World | Vận dụng Toán vào thực tiễn |

Giao diện thể hiện như một bản đồ hành trình **từng chương**.

Mỗi cấp có:
- Tên cấp độ.
- Mô tả.
- Trạng thái.
- Điểm cao nhất.
- Nút bắt đầu.

## 7.2. Quy tắc mở khóa (áp dụng từng chương)

- Cấp 1 luôn mở.
- Đạt ít nhất 70% câu đúng thì mở cấp tiếp theo.
- Không khóa lại cấp đã mở.
- Được phép làm lại cấp đã mở.

## 7.3. Cấu trúc câu hỏi

File: data/questions.js.

Mỗi chương có bộ câu hỏi riêng. Tổng số câu mỗi chương: 20 câu (mỗi cấp 4 câu).

Mỗi câu có 4 đáp án.
Không xáo thứ tự đáp án.
Xáo thứ tự câu hỏi.

Mẫu:

```js
{
  id: "q001",
  chapterId: "chapter_01",
  level: 1,
  topic: "topic_01",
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
2. Lấy câu hỏi phù hợp theo chương và cấp độ.
3. Hiển thị từng câu.
4. Chọn đáp án.
5. Hiển thị đúng/sai.
6. Hiển thị lời giải.
7. Ghi nhận lỗi sai.
8. Hoàn thành bài.
9. Lưu lịch sử vào Supabase.
10. Cập nhật tiến độ và XP thông qua backend.

## 7.5. Màn hình kết quả

Hiển thị:
- Số câu đúng.
- Tổng số câu.
- Tỷ lệ chính xác.
- XP nhận được.
- Cấp độ tiếp theo nếu được mở.
- Nút làm lại.
- Nút về hành trình.
- Nút xem sổ tay lỗi sai.

---

# 8. GAMIFICATION SYSTEM

## 8.1. XP

XP là điểm kinh nghiệm.

Mỗi hoạt động học tập có thể mang lại XP.

XP được cộng khi hoàn thành hoạt động hợp lệ, không cộng chỉ vì tải lại trang.

Không cho phép cộng XP nhiều lần cho cùng một lần hoàn thành.

Công thức thưởng XP cần được cấu hình tập trung trong gamification.js và được xác thực phía backend.

## 8.2. Level

Level thể hiện quá trình tích lũy kinh nghiệm.

Hiển thị:
- Level hiện tại.
- Tổng XP.
- XP cần để lên Level tiếp theo.
- Thanh tiến độ.

Không phân tán công thức tính Level ở nhiều file.

## 8.3. Streak

Ghi nhận số ngày học liên tục.

Quy tắc:
- Một ngày chỉ được tính một lần.
- Ngày học mới nối tiếp ngày trước thì tăng streak.
- Bỏ lỡ một ngày thì streak hiện tại được đặt lại.
- Lưu lịch sử ngày hoạt động qua user_stats.

## 8.4. Achievement

Tạo một số huy hiệu ban đầu:

- First Step: Hoàn thành lần luyện tập đầu tiên.
- Perfect Score: Đạt điểm tuyệt đối.
- Consistency: Duy trì chuỗi học tập.
- Explorer: Hoàn thành một số bài học.
- Master: Chinh phục cấp độ cao nhất.

Điều kiện và phần thưởng phải được cấu hình rõ ràng.

Không tự động trao huy hiệu chỉ bằng JavaScript phía client.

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

## 11.1. Mô phỏng đồ thị hàm số bậc hai (Chương VI)

Sử dụng hàm:

f(x) = ax² + bx + c

Ba thanh trượt:
- a.
- b.
- c.

Giới hạn ban đầu: từ -5 đến 5, bước 0,1.

Giá trị mặc định:
- a = 1.
- b = 0.
- c = 0.

Hiển thị:
- Đồ thị parabol.
- Trục tọa độ.
- Lưới tọa độ.
- Đỉnh parabol.
- Trục đối xứng.
- Giao điểm với trục tung.
- Giao điểm với trục hoành khi tồn tại.

Khi thay đổi tham số, đồ thị phải cập nhật ngay lập tức.

Xử lý:
- a = 0.
- Hàm số bậc nhất.
- Hàm hằng.
- Không có nghiệm thực.
- Có nghiệm kép.
- Có hai nghiệm phân biệt.

Hiển thị công thức và kết quả tính toán bên dưới.

Có nút Đặt lại.

## 11.2. Mô phỏng khác (các chương khác)

Sẽ bổ sung mô phỏng tương ứng với từng chương (ví dụ: hàm số bậc 3, lượng giác, tổ hợp xác suất, v.v.) khi nhận tài liệu.

## 11.3. Gợi ý khám phá

Ví dụ (cho parabol):
- Khi thay đổi hệ số a, đồ thị thay đổi như thế nào?
- Khi nào parabol quay lên và khi nào quay xuống?
- Hệ số b và c ảnh hưởng thế nào đến vị trí đồ thị?
- Khi nào đồ thị cắt trục hoành?

Chỉ triển khai mô phỏng thứ hai trở đi nếu hoàn thành toàn bộ chức năng chính.

---

# 12. YÊU CẦU CHẤT LƯỢNG VÀ BẢO MẬT

## 12.1. Chất lượng

- Không có lỗi JavaScript trên Console.
- Không có lỗi truy vấn Supabase.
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

# 13. QUY TRÌNH LÀM VIỆC CỦA KILO CODE

Kilo Code là AI Coding Agent trực tiếp viết và chỉnh sửa code.

ChatGPT đóng vai trò Lead Developer:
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

- Tạo cấu trúc thư mục.
- Tạo trang chủ.
- Xây dựng CSS nền tảng (Dark Mode).
- Xây dựng Sidebar và Header.
- Thiết kế Dashboard (đa chương).
- Khởi tạo GitHub.
- Triển khai phiên bản đầu tiên lên Vercel.

Hoàn thành khi:
- Website hoạt động.
- Điều hướng hoạt động.
- Responsive cơ bản.
- Không có lỗi Console.

## Ngày 2 – Supabase và Authentication (TẠM HOÃN - Sẽ hoàn thành sau)

- Tạo dự án Supabase.
- Tạo schema.sql.
- Tạo 8 bảng.
- Thiết lập khóa ngoại.
- Bật RLS.
- Viết các chính sách bảo mật.
- Kết nối Supabase Client.
- Làm trang đăng ký.
- Làm trang đăng nhập.
- Kiểm tra phiên đăng nhập.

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
> 4. Trigger `on_auth_user_created` tạo profiles + user_gamification
> 5. RPC functions: `complete_practice`, `get_user_dashboard`, `check_and_award_badges`, `get_user_mistakes`, `update_user_streak`
> 6. Thay thế localStorage gamification logic bằng RPC calls
> 7. Test RLS policies, verify no cross-user data access
> 8. Deploy Vercel & test full flow

## Ngày 3 – Nội dung học tập (đa chương)

- Tạo lessons.js (cấu trúc đa chương).
- Tạo questions.js (cấu trúc đa chương).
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

## Ngày 4 – Luyện tập và Gamification

- Xây dựng Learning Path (chọn chương → 5 cấp độ).
- Xây dựng 5 cấp độ từng chương.
- Xây dựng trang làm bài (nhận chapterId, level).
- Xây dựng hệ thống chấm điểm.
- Lưu lịch sử.
- Xây dựng sổ tay lỗi sai.
- Thiết lập XP.
- Thiết lập Level.
- Thiết lập Streak.
- Thiết lập Achievement.
- Kết nối database.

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
- Xây dựng mô phỏng parabol (Chương VI).
- Kiểm tra các trường hợp đặc biệt.

Hoàn thành khi:
- Bản đồ cập nhật theo dữ liệu thật.
- Mô phỏng thay đổi theo thanh trượt.
- Kết quả toán học chính xác.

## Ngày 6 – Kiểm thử và hoàn thiện

- Kiểm tra toàn bộ website.
- Kiểm tra database.
- Kiểm tra RLS.
- Kiểm tra đăng nhập.
- Kiểm tra XP và Level.
- Kiểm tra responsive.
- Sửa lỗi.
- Chuẩn bị dữ liệu trình diễn.
- Kiểm tra website trên điện thoại.

Chỉ sửa lỗi trong ngày cuối, không mở rộng tính năng.

---

# 15. TIÊU CHÍ NGHIỆM THU

Website chỉ được xem là hoàn thành khi đáp ứng:

- [ ] Website chạy trên Vercel.
- [ ] HTML, CSS, JavaScript thuần.
- [ ] ~~Đăng ký và đăng nhập Supabase hoạt động.~~ **(Tạm hoãn - Sẽ làm sau)**
- [ ] Database có đủ 8 bảng.
- [ ] RLS hoạt động.
- [ ] Hồ sơ học sinh được lưu.
- [ ] Nội dung Toán 10 hiển thị chính xác (đa chương).
- [ ] Có 5 cấp độ luyện tập **từng chương**.
- [ ] Có XP và Level.
- [ ] Có Streak.
- [ ] Có Achievement.
- [ ] Có lịch sử luyện tập.
- [ ] Có sổ tay lỗi sai.
- [ ] Có bản đồ năng lực (tổng thể + theo chương).
- [ ] Có mô phỏng hàm số bậc hai (Chương VI).
- [ ] Responsive.
- [ ] Không có lỗi Console nghiêm trọng.

---

# 16. NHIỆM VỤ ĐẦU TIÊN CHO KILO CODE

**TASK 001 – PROJECT INITIALIZATION**

Đọc toàn bộ SPECC.

Chưa được triển khai toàn bộ website.

Nhiệm vụ đầu tiên:
1. Kiểm tra workspace hiện tại.
2. Kiểm tra các file và thư mục đang tồn tại.
3. Đối chiếu với kiến trúc mới.
4. Báo cáo những gì đã có và những gì còn thiếu.
5. Đề xuất cấu trúc thư mục cần tạo.
6. Chưa xóa hoặc ghi đè bất kỳ file nào.
7. Chưa cài đặt thư viện.
8. Chưa tạo database.
9. Chưa bắt đầu viết giao diện.

Sau khi báo cáo, dừng lại và chờ người dùng xác nhận.

**Nguyên tắc cuối cùng:** Thực hiện đúng thứ tự, mỗi lần một nhiệm vụ nhỏ. Không tự suy diễn yêu cầu chưa được xác nhận. Chất lượng và tính đúng đắn quan trọng hơn tốc độ hoàn thành.

---

# 17. CÔNG VIỆC TẠM HOÃN (DEFERRED WORK)

Ngày cập nhật: 05/12/2026

## Supabase Backend & Authentication
**Lý do:** Ưu tiên hoàn thiện Frontend trước, Backend sẽ tích hợp sau khi có môi trường Supabase production.

### Đã chuẩn bị sẵn:
- `database/schema.sql` - Schema 8 tables + RLS policies + triggers
- `database/rpc_functions.sql` - RPC functions: `complete_practice`, `get_user_dashboard`, `check_and_award_badges`, `get_user_mistakes`, `update_user_streak`, `get_chapter_lessons`, `get_chapter_level_questions`, `get_leaderboard`
- `js/supabase.js` - Client config (cần điền anon key thật tại line 14)
- `js/auth.js` - Auth UI logic (signup/login/logout/reset password, OAuth Google/GitHub)
- Frontend pages: `login.html`, `register.html` - Hoàn thiện UI

### Cần làm khi tích hợp:
1. **Deploy Supabase**: Tạo project, chạy `schema.sql` + `rpc_functions.sql` trong SQL Editor
2. **Cấu hình Auth**: Enable email/password, OAuth providers (Google, GitHub), cấu hình redirect URLs
3. **Anon key**: Cập nhật `js/supabase.js:14` với key từ Supabase Dashboard
4. **Trigger verification**: Test `on_auth_user_created` tạo `profiles` + `user_gamification` tự động
5. **RPC integration**: Thay thế localStorage calls trong:
   - `js/quiz.js` → `complete_practice()`
   - `js/mistakes.js` → `getMistakes()`, `fixMistake()`
   - `js/dashboard.js` → `getUserDashboard()`
   - `js/thanh-tich.js` → `getLeaderboard()`, `getUserBadges()`
   - `js/hanh-trinh.js` → `getUserLevelProgress()`
   - `js/hoc-toan.html` → `getChapterLessons()`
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