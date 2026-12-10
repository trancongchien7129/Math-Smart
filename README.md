# Math Smart

Website học Toán 10 dạng static, viết bằng HTML, CSS và JavaScript thuần; không cần bước build hay cài package.

## Cấu trúc

- `math-smart/index.html`: trang tổng quan; `login.html` và `register.html`: tài khoản.
- `math-smart/pages/`: các trang học tập, luyện tập, thành tích và công cụ.
- `math-smart/css/`, `math-smart/js/`: giao diện, design tokens và logic từng phân hệ.
- `math-smart/data/`: dữ liệu bài học (`lessons.js`) và câu hỏi (`questions.js`).
- `math-smart/assets/`: icon; `math-smart/database/`: schema và RPC Supabase.

## Chạy

Trong VS Code, dùng Live Server trên `math-smart/index.html` (hoặc phục vụ thư mục `math-smart/` bằng một static server), rồi mở URL local được cung cấp. Trên Vercel, đặt `math-smart/` làm thư mục gốc. Đăng ký/đăng nhập Supabase cần URL và anon key trong `math-smart/js/supabase.js`; không đưa secret vào frontend.

## Đồng bộ tiến độ học tập

Chạy nội dung trong `math-smart/database/user_learning_progress.sql` một lần trên Supabase SQL Editor. Bảng này lưu tiến độ bài học, level và kết quả quiz riêng cho từng tài khoản, với quyền truy cập giới hạn bằng RLS. Khi đăng nhập, tiến độ trên Supabase được ưu tiên; khách vẫn lưu tiến độ bài học trên thiết bị.

Streak được ghi vào `user_gamification` khi tài khoản đăng nhập mở bài học, bắt đầu quiz, ôn lỗi hoặc mở công cụ trong phòng thí nghiệm; mỗi ngày chỉ tăng một lần theo giờ Việt Nam. Với Supabase đã cài đặt trước đó, chạy `math-smart/database/user_streak.sql` trong SQL Editor để bật RPC streak theo ngày Việt Nam. Dữ liệu streak trên Supabase là nguồn chính; streak không đăng nhập không được lưu cục bộ.

## Thêm bài học hoặc câu hỏi

1. Thêm bài vào đúng chương trong `math-smart/data/lessons.js`, với ID duy nhất và `practiceTopic`.
2. Chỉ biên soạn câu hỏi bổ sung khi được yêu cầu; bám sát mục tiêu và kiến thức của bài. Câu hỏi trắc nghiệm có 4 lựa chọn, đúng/sai có 2 lựa chọn, còn điền đáp án dùng `type: "fill-blank"` cùng `correctAnswer`.
3. Với bộ 50 câu bổ sung cho một topic, giữ phân bố 15 dễ, 20 trung bình, 15 khó; gắn `chapterId` và `topic` đúng với bài học.
4. Mở `pages/hoc-toan.html`, chạy `MS_validateData()` trong Console và xử lý các lỗi được báo trước khi hoàn tất.
