/**
 * Math Smart - data/lessons.js
 * Bài học Toán 10 - 5 chương, 14 bài học (theo SPECC)
 * Format: window.MS_LESSONS = { chapterId: [lessons...] }
 * Mỗi lesson có: id, chapterId, order, title, summary, formulas[], examples[], practiceTopic, xpReward
 */

window.MS_LESSONS = {
  // =========================================
  // CHƯƠNG 1: HÀM SỐ BẬC NHẤT VÀ BẬC HAI (4 bài)
  // =========================================
  chapter_01: [
    {
      id: "ch1_lesson_01",
      chapterId: "chapter_01",
      order: 1,
      title: "Khái niệm hàm số",
      summary: "Hàm số là sự tương ứng giữa hai tập hợp. Mỗi phần tử của tập xác định tương ứng với duy nhất một phần tử của tập giá trị. Ký hiệu: y = f(x).",
      formulas: [
        "Tập xác định: D = {x | f(x) có nghĩa}",
        "Tập giá trị: R = {y | ∃x ∈ D: y = f(x)}",
        "Đồ thị hàm số: G = {(x, y) | x ∈ D, y = f(x)}"
      ],
      examples: [
        {
          question: "Cho hàm số y = f(x) = 2x + 3. Tìm f(1), f(-2), f(0).",
          solution: "f(1) = 2·1 + 3 = 5; f(-2) = 2·(-2) + 3 = -1; f(0) = 3."
        },
        {
          question: "Xác định tập xác định của hàm số y = √(x - 2).",
          solution: "Cần x - 2 ≥ 0 ⇔ x ≥ 2. Vậy D = [2; +∞)."
        }
      ],
      practiceTopic: "Khai niem ham so",
      xpReward: 100,
      estimatedTime: 15
    },
    {
      id: "ch1_lesson_02",
      chapterId: "chapter_01",
      order: 2,
      title: "Hàm số bậc nhất y = ax + b",
      summary: "Hàm số bậc nhất là hàm số có dạng y = ax + b với a ≠ 0. Đồ thị là đường thẳng. Tính đơn điệu: a > 0 thì đồng biến, a < 0 thì nghịch biến.",
      formulas: [
        "Dạng tổng quát: y = ax + b (a ≠ 0)",
        "Đi qua gốc tọa độ khi b = 0",
        "Giao trục tung tại (0; b), giao trục hoành tại (-b/a; 0)"
      ],
      examples: [
        {
          question: "Vẽ đồ thị hàm số y = -2x + 4. Xác định giao điểm với trục tọa độ.",
          solution: "Giao trục tung: x = 0 ⇒ y = 4 → (0; 4). Giao trục hoành: y = 0 ⇒ -2x + 4 = 0 ⇒ x = 2 → (2; 0). Vẽ đường thẳng qua 2 điểm này."
        },
        {
          question: "Tìm a, b để đồ thị hàm số y = ax + b đi qua A(1; 3) và B(2; 5).",
          solution: "Hệ: a + b = 3 và 2a + b = 5 ⇒ a = 2, b = 1. Hàm số: y = 2x + 1."
        }
      ],
      practiceTopic: "Ham so bac nhat",
      xpReward: 100,
      estimatedTime: 15
    },
    {
      id: "ch1_lesson_03",
      chapterId: "chapter_01",
      order: 3,
      title: "Hàm số bậc hai y = ax² + bx + c",
      summary: "Hàm số bậc hai có đồ thị là parabol. Đỉnh I(x₀; y₀) với x₀ = -b/(2a). Trục đối xứng x = x₀. a > 0: parabol quay lên, có cực tiểu; a < 0: parabol quay xuống, có cực đại.",
      formulas: [
        "Dạng chuẩn: y = a(x - x₀)² + y₀",
        "Đỉnh: I(-b/2a; -Δ/4a) với Δ = b² - 4ac",
        "Giao trục tung: (0; c)",
        "Giao trục hoành: Giải ax² + bx + c = 0"
      ],
      examples: [
        {
          question: "Tìm đỉnh, trục đối xứng của parabol y = 2x² - 4x + 1.",
          solution: "x₀ = -(-4)/(2·2) = 1. y₀ = 2·1² - 4·1 + 1 = -1. Đỉnh I(1; -1). Trục đối xứng: x = 1. a = 2 > 0 ⇒ parabol quay lên."
        },
        {
          question: "Xét số nghiệm của phương trình x² - 2x + m = 0 theo tham số m.",
          solution: "Δ = 4 - 4m = 4(1 - m). Δ > 0 ⇔ m < 1 (2 nghiệm); Δ = 0 ⇔ m = 1 (nghiệm kép); Δ < 0 ⇔ m > 1 (vô nghiệm)."
        }
      ],
      practiceTopic: "Ham so bac hai",
      xpReward: 100,
      estimatedTime: 20
    },
    {
      id: "ch1_lesson_04",
      chapterId: "chapter_01",
      order: 4,
      title: "Phương trình & bất phương trình bậc hai",
      summary: "Giải phương trình ax² + bx + c = 0 dùng công thức nghiệm. Giải bất phương trình ax² + bx + c > 0 (hoặc < 0) bằng dấu của a và Δ. Áp dụng vào bài toán thực tiễn.",
      formulas: [
        "Nghiệm: x = (-b ± √Δ) / 2a với Δ = b² - 4ac",
        "a·(ax² + bx + c) > 0 ⇔ ax² + bx + c cùng dấu với a",
        "Vieta: x₁ + x₂ = -b/a, x₁·x₂ = c/a"
      ],
      examples: [
        {
          question: "Giải bất phương trình: x² - 3x + 2 > 0.",
          solution: "Δ = 1 > 0, hai nghiệm x₁ = 1, x₂ = 2. a = 1 > 0 ⇒ bất phương trình > 0 khi x < 1 hoặc x > 2. NG: (-∞; 1) ∪ (2; +∞)."
        },
        {
          question: "Tìm m để phương trình (m+1)x² - 2(m-1)x + 3 = 0 có hai nghiệm phân biệt cùng dấu.",
          solution: "Δ' = (m-1)² - 3(m+1) > 0 và x₁·x₂ = 3/(m+1) > 0. Giải hệ tìm m."
        }
      ],
      practiceTopic: "Phuong trinh bat phuong trinh bac hai",
      xpReward: 100,
      estimatedTime: 20
    }
  ],

  // =========================================
  // CHƯƠNG 2: HÀM SỐ MŨ VÀ LOGARIT (4 bài)
  // =========================================
  chapter_02: [
    {
      id: "ch2_lesson_01",
      chapterId: "chapter_02",
      order: 1,
      title: "Lũy thừa và hàm số mũ",
      summary: "Lũy thừa với số mũ hữu tỉ, thực. Hàm số mũ y = a^x (a > 0, a ≠ 1). Tính chất: a^0 = 1, a^(x+y) = a^x·a^y, (a^x)^y = a^(xy). Đồ thị qua (0;1).",
      formulas: [
        "a^0 = 1; a^1 = a; a^(-x) = 1/a^x",
        "a^(x+y) = a^x·a^y; a^(x-y) = a^x/a^y",
        "(a^x)^y = a^(xy); (ab)^x = a^x·b^x",
        "Hàm số mũ: y = a^x (a > 0, a ≠ 1)"
      ],
      examples: [
        {
          question: "Đơn giản biểu thức: 2^(x+1) + 2^x.",
          solution: "2^x·2 + 2^x = 3·2^x."
        },
        {
          question: "Vẽ đồ thị hàm số y = 2^x và y = (1/2)^x.",
          solution: "y = 2^x: qua (0;1), (1;2), (-1;0.5), tăng. y = (1/2)^x: qua (0;1), (1;0.5), (-1;2), giảm."
        }
      ],
      practiceTopic: "Ham so mu",
      xpReward: 100,
      estimatedTime: 20
    },
    {
      id: "ch2_lesson_02",
      chapterId: "chapter_02",
      order: 2,
      title: "Logarit và tính chất",
      summary: "Logarit cơ số a của b: log_a(b) = x ⇔ a^x = b (a > 0, a ≠ 1, b > 0). Tính chất cơ bản: log_a(1) = 0, log_a(a) = 1, log_a(xy) = log_a(x) + log_a(y), log_a(x/y) = log_a(x) - log_a(y), log_a(x^p) = p·log_a(x).",
      formulas: [
        "Định nghĩa: log_a(b) = x ⇔ a^x = b",
        "log_a(1) = 0; log_a(a) = 1",
        "log_a(xy) = log_a(x) + log_a(y)",
        "log_a(x^p) = p·log_a(x)",
        "Đổi cơ số: log_a(b) = log_c(b) / log_c(a)"
      ],
      examples: [
        {
          question: "Tính: log_2(8) + log_3(9) - log_5(25).",
          solution: "log_2(8) = 3; log_3(9) = 2; log_5(25) = 2. Kết quả: 3 + 2 - 2 = 3."
        },
        {
          question: "Đơn giản: log_2(3x) - log_2(x+1) (x > 0).",
          solution: "log_2(3x/(x+1))."
        }
      ],
      practiceTopic: "Logarit",
      xpReward: 100,
      estimatedTime: 20
    },
    {
      id: "ch2_lesson_03",
      chapterId: "chapter_02",
      order: 3,
      title: "Phương trình mũ và logarit",
      summary: "Phương trình mũ: a^f(x) = a^g(x) ⇔ f(x) = g(x). Phương trình logarit: log_a(f(x)) = log_a(g(x)) ⇔ f(x) = g(x) > 0. Phương trình hỗn hợp: đưa về cùng cơ số hoặc ẩn số.",
      formulas: [
        "a^f(x) = a^g(x) ⇔ f(x) = g(x)",
        "log_a(f(x)) = log_a(g(x)) ⇔ f(x) = g(x) > 0",
        "a^f(x) = b ⇔ f(x) = log_a(b)",
        "log_a(f(x)) = b ⇔ f(x) = a^b (f(x) > 0)"
      ],
      examples: [
        {
          question: "Giải phương trình: 2^(x+1) = 8.",
          solution: "2^(x+1) = 2^3 ⇒ x+1 = 3 ⇒ x = 2."
        },
        {
          question: "Giải phương trình: log_2(x+1) + log_2(x-1) = 3.",
          solution: "ĐK: x > 1. log_2((x+1)(x-1)) = 3 ⇒ x² - 1 = 8 ⇒ x = 3 (x = -3 loại). NG: {3}."
        }
      ],
      practiceTopic: "Phuong trinh mu logarit",
      xpReward: 100,
      estimatedTime: 20
    },
    {
      id: "ch2_lesson_04",
      chapterId: "chapter_02",
      order: 4,
      title: "Bất phương trình mũ và logarit",
      summary: "Bất phương trình mũ: a^f(x) > a^g(x). Nếu a > 1: f(x) > g(x); nếu 0 < a < 1: f(x) < g(x). Bất phương trình logarit: log_a(f(x)) > log_a(g(x)) ⇔ f(x) > g(x) > 0 (a > 1); ngược lại (0 < a < 1).",
      formulas: [
        "a > 1: a^f(x) > a^g(x) ⇔ f(x) > g(x)",
        "0 < a < 1: a^f(x) > a^g(x) ⇔ f(x) < g(x)",
        "a > 1: log_a(f(x)) > log_a(g(x)) ⇔ f(x) > g(x) > 0",
        "0 < a < 1: log_a(f(x)) > log_a(g(x)) ⇔ 0 < f(x) < g(x)"
      ],
      examples: [
        {
          question: "Giải bất phương trình: 3^x > 9.",
          solution: "3^x > 3^2. Cơ số 3 > 1 ⇒ x > 2. NG: (2; +∞)."
        },
        {
          question: "Giải bất phương trình: log_2(x² - 3) > 1.",
          solution: "ĐK: x² - 3 > 0. log_2(x² - 3) > log_2(2) ⇒ x² - 3 > 2 ⇒ x² > 5 ⇒ x < -√5 hoặc x > √5. Kết hợp ĐK: x < -√5 hoặc x > √5."
        }
      ],
      practiceTopic: "Bat phuong trinh mu logarit",
      xpReward: 100,
      estimatedTime: 20
    }
  ],

  // =========================================
  // CHƯƠNG 3: LƯỢNG GIÁC (2 bài)
  // =========================================
  chapter_03: [
    {
      id: "ch3_lesson_01",
      chapterId: "chapter_03",
      order: 1,
      title: "Góc và đo góc (Radian), công thức lượng giác cơ bản",
      summary: "Góc định hướng, góc đo bằng radian. 1 rad = 180°/π. Quan hệ: độ = rad·180°/π. Góc đồng cuối. Cung lượng giác trên đường tròn đơn vị. Các công thức cơ bản: sin²α + cos²α = 1, tan α = sin α/cos α, công thức cộng, gấp đôi.",
      formulas: [
        "180° = π rad; 1° = π/180 rad; 1 rad = 180°/π",
        "Góc đồng cuối: α = β + k·2π (k ∈ ℤ)",
        "Tọa độ trên đường tròn đơn vị: (cos α, sin α)",
        "sin²α + cos²α = 1",
        "tan α · cot α = 1; 1 + tan²α = 1/cos²α; 1 + cot²α = 1/sin²α",
        "sin(α±β) = sin α cos β ± cos α sin β",
        "cos(α±β) = cos α cos β ∓ sin α sin β",
        "sin 2α = 2 sin α cos α; cos 2α = cos²α - sin²α"
      ],
      examples: [
        {
          question: "Đổi 120° sang radian.",
          solution: "120° = 120·π/180 = 2π/3 rad."
        },
        {
          question: "Tìm góc α đồng cuối với -π/3 và nằm trong [0; 2π).",
          solution: "α = -π/3 + 2π = 5π/3."
        },
        {
          question: "Chứng minh: sin 75° = (√6 + √2)/4.",
          solution: "sin 75° = sin(45°+30°) = sin 45° cos 30° + cos 45° sin 30° = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4."
        },
        {
          question: "Đơn giản: sin 50° cos 20° + cos 50° sin 20°.",
          solution: "sin(50°+20°) = sin 70°."
        }
      ],
      practiceTopic: "Goc radian va cong thuc",
      xpReward: 125,
      estimatedTime: 25
    },
    {
      id: "ch3_lesson_02",
      chapterId: "chapter_03",
      order: 2,
      title: "Phương trình lượng giác cơ bản",
      summary: "sin x = a, cos x = a, tan x = a, cot x = a. Điều kiện nghiệm: |a| ≤ 1 (sin, cos), a ∈ ℝ (tan, cot). Nghiệm tổng quát: x = (-1)^k·arcsin(a) + kπ, x = ±arccos(a) + k·2π, x = arctan(a) + kπ, x = arccot(a) + kπ.",
      formulas: [
        "sin x = a (|a| ≤ 1) ⇒ x = (-1)^k·arcsin(a) + kπ",
        "cos x = a (|a| ≤ 1) ⇒ x = ±arccos(a) + k·2π",
        "tan x = a ⇒ x = arctan(a) + kπ",
        "cot x = a ⇒ x = arccot(a) + kπ",
        "sin x = sin α ⇒ x = α + k·2π hoặc x = π - α + k·2π",
        "cos x = cos α ⇒ x = ±α + k·2π",
        "tan x = tan α ⇒ x = α + kπ"
      ],
      examples: [
        {
          question: "Giải: sin x = 1/2.",
          solution: "x = (-1)^k·π/6 + kπ, k ∈ ℤ."
        },
        {
          question: "Giải: cos x = -√2/2 trên [0; 2π).",
          solution: "x = 3π/4, 5π/4."
        },
        {
          question: "Giải: 2sin x + 1 = 0.",
          solution: "sin x = -1/2 ⇒ x = (-1)^(k+1)·π/6 + kπ, k ∈ ℤ."
        },
        {
          question: "Giải: tan x = √3 trên [0; π).",
          solution: "x = π/3."
        }
      ],
      practiceTopic: "Phuong trinh luong giac",
      xpReward: 125,
      estimatedTime: 25
    }
  ],

  // =========================================
  // CHƯƠNG 4: TỔ HỢP VÀ XÁC SUẤT (2 bài)
  // =========================================
  chapter_04: [
    {
      id: "ch4_lesson_01",
      chapterId: "chapter_04",
      order: 1,
      title: "Quy tắc đếm, hoán vị, tổ hợp, nhị thức Newton",
      summary: "Quy tắc cộng: n cách làm A, m cách làm B ⇒ n+m cách làm A hoặc B. Quy tắc nhân: n cách làm A, m cách làm B ⇒ n·m cách làm A và B. Hoán vị n phần tử: P_n = n!. Hoán vị lặp: n!/(p!q!r!...). Tổ hợp chập k của n: C_n^k = n!/(k!(n-k)!). Nhị thức Newton: (a+b)^n = Σ C_n^k·a^(n-k)·b^k.",
      formulas: [
        "Quy tắc cộng: n + m",
        "Quy tắc nhân: n × m",
        "Hoán vị: P_n = n! = n·(n-1)·...·1",
        "Hoán vị lặp: n!/(p!q!r!...)",
        "Tổ hợp: C_n^k = n!/(k!(n-k)!)",
        "C_n^0 = C_n^n = 1; C_n^k = C_n^(n-k)",
        "C_n^k + C_n^(k+1) = C_(n+1)^(k+1) (Tam giác Pascal)",
        "Nhị thức Newton: (a+b)^n = Σ_{k=0}^n C_n^k·a^(n-k)·b^k"
      ],
      examples: [
        {
          question: "Có bao nhiêu số tự nhiên 3 chữ số chẵn?",
          solution: "Chữ số hàng trăm: 9 cách (1-9). Hàng chục: 10 cách. Hàng đơn vị (chẵn): 5 cách (0,2,4,6,8). Theo quy tắc nhân: 9×10×5 = 450 số."
        },
        {
          question: "Số hoán vị của từ 'TOÁN' (không trùng chữ).",
          solution: "4! = 24."
        },
        {
          question: "Tìm hệ số của x^3 trong khai triển (2x - 1)^5.",
          solution: "Hệ số x^3 ứng với k=2: C_5^2·(2x)^3·(-1)^2 = 10·8x^3 = 80x^3. Hệ số = 80."
        },
        {
          question: "Tính C_10^3 + C_10^4.",
          solution: "C_10^3 + C_10^4 = C_11^4 = 330."
        }
      ],
      practiceTopic: "Quy tac dem hoan vi to hop",
      xpReward: 125,
      estimatedTime: 25
    },
    {
      id: "ch4_lesson_02",
      chapterId: "chapter_04",
      order: 2,
      title: "Xác suất và biến ngẫu nhiên",
      summary: "Xác suất sự kiện: P(A) = n(A)/n(Ω) (thử nghiệm đẳng khả năng). Biến ngẫu nhiên rời rạc X: tập giá trị {x_i} với xác suất {p_i}. Kì vọng E(X) = Σ x_i·p_i. Phương sai Var(X) = E(X²) - [E(X)]². Phân phối nhị thức: X ~ B(n; p).",
      formulas: [
        "Xác suất: P(A) = n(A)/n(Ω)",
        "P(A∪B) = P(A) + P(B) - P(A∩B)",
        "Biến ngẫu nhiên: X = (x_1, x_2, ..., x_n; p_1, p_2, ..., p_n)",
        "Kì vọng: E(X) = Σ x_i·p_i",
        "Phương sai: Var(X) = Σ (x_i - E(X))²·p_i = E(X²) - [E(X)]²",
        "Phân phối nhị thức: P(X=k) = C_n^k·p^k·(1-p)^(n-k)",
        "E(X) = n·p; Var(X) = n·p·(1-p)"
      ],
      examples: [
        {
          question: "Tung một xúc xắc cân đối. Tính E(X) và Var(X) với X là số chấm xuất hiện.",
          solution: "X = (1,2,3,4,5,6; 1/6,...,1/6). E(X) = (1+2+3+4+5+6)/6 = 3.5. E(X²) = (1+4+9+16+25+36)/6 = 91/6. Var(X) = 91/6 - (3.5)² = 35/12 ≈ 2.92."
        },
        {
          question: "Tung một đồng xu 10 lần. Xác suất xuất hiện đúng 5 lần mặt Ngửa?",
          solution: "X ~ B(10; 0.5). P(X=5) = C_10^5·(0.5)^5·(0.5)^5 = 252/1024 ≈ 0.246."
        },
        {
          question: "Một hộp có 5 bi đỏ, 3 bi xanh. Rút ngẫu nhiên 2 bi. Xác suất 2 bi cùng màu?",
          solution: "Tổng C_8^2 = 28. Cùng màu đỏ: C_5^2 = 10. Cùng màu xanh: C_3^2 = 3. P = (10+3)/28 = 13/28."
        }
      ],
      practiceTopic: "Xac suat bien ngau nhien",
      xpReward: 125,
      estimatedTime: 25
    }
  ],

  // =========================================
  // CHƯƠNG 5: HÌNH HỌC PHẲNG (2 bài)
  // =========================================
  chapter_05: [
    {
      id: "ch5_lesson_01",
      chapterId: "chapter_05",
      order: 1,
      title: "Đường thẳng & đường tròn trong mặt phẳng",
      summary: "Phương trình đường thẳng: ax + by + c = 0, y = kx + m. Vị trí tương đối: song song, vuông góc, cắt nhau. Khoảng cách điểm đến đường thẳng. Đường tròn: (x-a)² + (y-b)² = R². Tiếp tuyến, dây, cung. Vị trí đường thẳng và đường tròn.",
      formulas: [
        "Phương trình đường thẳng: ax + by + c = 0 (a²+b²≠0)",
        "Điểm cho trước: (x-x₀) = k(y-y₀) hoặc y-y₀ = k(x-x₀)",
        "Hai đường thẳng song song: A₁/A₂ = B₁/B₂ ≠ C₁/C₂",
        "Hai đường thẳng vuông góc: A₁A₂ + B₁B₂ = 0",
        "Khoảng cách điểm M(x₀;y₀) đến đường thẳng d: d(M,d) = |ax₀+by₀+c|/√(a²+b²)",
        "Đường tròn: (x-a)² + (y-b)² = R² (tâm I(a;b), bán kính R)",
        "Tiếp tuyến tại M₀(x₀;y₀): (x₀-a)(x-a) + (y₀-b)(y-b) = R²",
        "Vị trí đường thẳng và đường tròn: d(I,d) < R (cắt), = R (tiếp xúc), > R (không giao)"
      ],
      examples: [
        {
          question: "Viết phương trình đường thẳng đi qua A(1;2) và vuông góc với d: 2x - 3y + 1 = 0.",
          solution: "Đường thẳng vuông góc có phương trình: 3x + 2y + c = 0. Thay A: 3·1 + 2·2 + c = 0 ⇒ c = -7. Đáp án: 3x + 2y - 7 = 0."
        },
        {
          question: "Tìm tiếp tuyến của đường tròn (x-2)² + (y+1)² = 9 tại M(5; -1).",
          solution: "Tâm I(2; -1), R = 3. Tiếp tuyến: (5-2)(x-2) + (-1+1)(y+1) = 9 ⇒ 3(x-2) = 9 ⇒ x = 5."
        },
        {
          question: "Khoảng cách từ I(1;2) đến đường thẳng d: 3x - 4y + 5 = 0.",
          solution: "d = |3·1 - 4·2 + 5|/√(9+16) = |3-8+5|/5 = 0. I nằm trên d."
        }
      ],
      practiceTopic: "Duong thang duong tron",
      xpReward: 125,
      estimatedTime: 25
    },
    {
      id: "ch5_lesson_02",
      chapterId: "chapter_05",
      order: 2,
      title: "Vectơ trong mặt phẳng & ứng dụng",
      summary: "Khái niệm vectơ, độ dài, góc giữa hai vectơ. Phép cộng, trừ, nhân với số. Tọa độ vectơ. Điều kiện song song, vuông góc. Ứng dụng: chứng minh đường thẳng song song, tam giác đồng dạng, tính diện tích.",
      formulas: [
        "Vectơ: a = (x; y) hoặc \vec{AB} = (x_B-x_A; y_B-y_A)",
        "Độ dài: |a| = √(x²+y²)",
        "Góc giữa hai vectơ: cos α = (a·b)/(|a||b|)",
        "Cộng: a + b = (x₁+x₂; y₁+y₂)",
        "Nhân số: k·a = (kx; ky)",
        "Song song: a || b ⇔ x₁y₂ - x₂y₁ = 0",
        "Vuông góc: a ⟂ b ⇔ x₁x₂ + y₁y₂ = 0",
        "Diện tích tam giác: S = 1/2 |x₁y₂ - x₂y₁|"
      ],
      examples: [
        {
          question: "Cho A(1;2), B(4;6). Tìm vectơ \vec{AB} và độ dài.",
          solution: "\vec{AB} = (4-1; 6-2) = (3; 4). |\vec{AB}| = √(3²+4²) = 5."
        },
        {
          question: "Hai vectơ a = (2; 3) và b = (4; 6). Kiểm tra song song.",
          solution: "2·6 - 4·3 = 12 - 12 = 0 ⇒ a || b."
        },
        {
          question: "Tìm k để a = (k; 2) vuông góc với b = (3; -6).",
          solution: "a·b = 3k + 2·(-6) = 0 ⇒ 3k - 12 = 0 ⇒ k = 4."
        },
        {
          question: "Diện tích tam giác ABC với A(0;0), B(3;0), C(0;4).",
          solution: "\vec{AB} = (3;0), \vec{AC} = (0;4). S = 1/2|3·4 - 0·0| = 6."
        }
      ],
      practiceTopic: "Vector mat phang",
      xpReward: 125,
      estimatedTime: 25
    }
  ]
};

// Helper: Get lessons by chapter
window.MS_LessonsUtils = {
  getByChapter: (chapterId) => window.MS_LESSONS[chapterId] || [],
  getLesson: (lessonId) => {
    for (const chapter in window.MS_LESSONS) {
      const lesson = window.MS_LESSONS[chapter].find(l => l.id === lessonId);
      if (lesson) return lesson;
    }
    return null;
  },
  getAll: () => {
    const all = [];
    for (const chapter in window.MS_LESSONS) {
      all.push(...window.MS_LESSONS[chapter]);
    }
    return all;
  },
  getPracticeTopic: (lessonId) => {
    const lesson = window.MS_LessonsUtils.getLesson(lessonId);
    return lesson?.practiceTopic || '';
  },
  getTotalLessons: () => {
    let count = 0;
    for (const chapter in window.MS_LESSONS) {
      count += window.MS_LESSONS[chapter].length;
    }
    return count;
  },
  getTotalXP: () => {
    let total = 0;
    for (const chapter in window.MS_LESSONS) {
      total += window.MS_LESSONS[chapter].reduce((sum, l) => sum + (l.xpReward || 0), 0);
    }
    return total;
  }
};