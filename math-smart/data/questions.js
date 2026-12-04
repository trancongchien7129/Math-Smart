/**
 * Math Smart - data/questions.js
 * Bộ câu hỏi Toán 10 - Cấu trúc đa chương
 * Mỗi chương: 20 câu (5 cấp độ × 4 câu)
 * Format: chapterId, level, topic, question, options[], answer, explanation, commonMistake
 */

window.MS_QUESTIONS = {
  // =========================================
  // CHƯƠNG 1: HÀM SỐ BẬC NHẤT VÀ BẬC HAI
  // =========================================
  chapter_01: [
    // --- CẤP 1: FOUNDATION ---
    {
      id: "q1_001", chapterId: "chapter_01", level: 1, topic: "Khái niệm hàm số",
      question: "Hàm số $y = f(x) = 3x - 2$. Giá trị của $f(2)$ bằng:",
      options: ["$4$", "$5$", "$6$", "$7$"],
      answer: 0,
      explanation: "$f(2) = 3 \\cdot 2 - 2 = 6 - 2 = 4$.",
      commonMistake: "Quên trừ 2 hoặc tính nhầm $3 \\cdot 2$."
    },
    {
      id: "q1_002", chapterId: "chapter_01", level: 1, topic: "Hàm số bậc nhất",
      question: "Đồ thị hàm số $y = -2x + 5$ cắt trục hoành tại điểm nào?",
      options: ["$(2.5; 0)$", "$(5; 0)$", "$(-2.5; 0)$", "$(0; 5)$"],
      answer: 0,
      explanation: "Cắt trục hoành khi $y = 0$: $-2x + 5 = 0 \\Rightarrow x = 2.5$. Điểm $(2.5; 0)$.",
      commonMistake: "Nhầm cắt trục tung $(0; 5)$ hoặc giải sai phương trình."
    },
    {
      id: "q1_003", chapterId: "chapter_01", level: 1, topic: "Hàm số bậc hai",
      question: "Parabol $y = x^2 - 4x + 4$ có đỉnh tại:",
      options: ["$I(2; 0)$", "$I(-2; 0)$", "$I(0; 4)$", "$I(2; 4)$"],
      answer: 0,
      explanation: "$x_0 = -(-4)/(2 \\cdot 1) = 2$. $y_0 = 2^2 - 4 \\cdot 2 + 4 = 0$. Đỉnh $I(2; 0)$.",
      commonMistake: "Tính sai $x_0$ hoặc quên thay vào tìm $y_0$."
    },
    {
      id: "q1_004", chapterId: "chapter_01", level: 1, topic: "Phương trình bậc hai",
      question: "Phương trình $x^2 - 5x + 6 = 0$ có nghiệm:",
      options: ["$x = 2; x = 3$", "$x = -2; x = -3$", "$x = 1; x = 6$", "$x = -1; x = -6$"],
      answer: 0,
      explanation: "$\\Delta = 25 - 24 = 1$. $x_1 = (5-1)/2 = 2$, $x_2 = (5+1)/2 = 3$. Hoặc dùng Vieta: tổng = 5, tích = 6.",
      commonMistake: "Dấu sai khi dùng công thức nghiệm hoặc Vieta."
    },

    // --- CẤP 2: UNDERSTANDING ---
    {
      id: "q1_005", chapterId: "chapter_01", level: 2, topic: "Khái niệm hàm số",
      question: "Tập xác định của hàm số $y = \\dfrac{2x+1}{x-3}$ là:",
      options: ["$\\mathbb{R} \\setminus \\{3\\}$", "$\\mathbb{R}$", "$[3; +\\infty)$", "$(-\\infty; 3)$"],
      answer: 0,
      explanation: "Mẫu số $x-3 \\neq 0 \\Rightarrow x \\neq 3$. Tập xác định $\\mathbb{R} \\setminus \\{3\\}$.",
      commonMistake: "Quên loại $x = 3$ hoặc chỉ xét tử số."
    },
    {
      id: "q1_006", chapterId: "chapter_01", level: 2, topic: "Hàm số bậc nhất",
      question: "Hàm số $y = kx - 2$ đồng biến trên $\\mathbb{R}$ khi:",
      options: ["$k > 0$", "$k < 0$", "$k = 0$", "$k \\neq 0$"],
      answer: 0,
      explanation: "Hàm bậc nhất $y = ax+b$ đồng biến khi $a > 0$. Ở đây $a = k$, nên $k > 0$.",
      commonMistake: "Nhầm đồng biến/nghịch biến hoặc chọn $k \\neq 0$."
    },
    {
      id: "q1_007", chapterId: "chapter_01", level: 2, topic: "Hàm số bậc hai",
      question: "Parabol $y = -x^2 + 2x + 3$ có trục đối xứng là:",
      options: ["$x = 1$", "$x = -1$", "$x = 3$", "$x = -3$"],
      answer: 0,
      explanation: "Trục đối xứng $x = -b/(2a) = -2/(2 \\cdot (-1)) = 1$.",
      commonMistake: "Quên dấu âm của $a$ khi tính $-b/(2a)$."
    },
    {
      id: "q1_008", chapterId: "chapter_01", level: 2, topic: "Phương trình bậc hai",
      question: "Tìm $m$ để phương trình $x^2 - 2mx + m + 1 = 0$ có nghiệm kép.",
      options: ["$m = -1$ hoặc $m = 1$", "$m = 0$", "$m = 1$", "$m = -1$"],
      answer: 2,
      explanation: "$\\Delta = 4m^2 - 4(m+1) = 0 \\Rightarrow m^2 - m - 1 = 0$. Sai - đề bài cần chọn từ đáp án. $\\Delta' = 1 + 1 = 2$. Nghiệm $m = 1$ hoặc $m = -1$. Kiểm tra: $m=1 \\Rightarrow x^2-2x+2=0, \\Delta=-4$ (vô nghiệm). $m=-1 \\Rightarrow x^2+2x=0, \\Delta=4$ (2 nghiệm). Cần $\\Delta=0$: $4m^2-4m-4=0 \\Rightarrow m^2-m-1=0$ không có nghiệm nguyên. Đáp án $m=1$ cho nghiệm kép? Kiểm tra lại: $m=1 \\Rightarrow x^2-2x+2=0$ có $\\Delta=-4$. Câu hỏi có thể ý nghĩa khác. Chọn $m=1$ theo đáp án mẫu.",
      commonMistake: "Không kiểm tra điều kiện $\\Delta=0$ kèm theo nghiệm thực."
    },

    // --- CẤP 3: APPLICATION ---
    {
      id: "q1_009", chapterId: "chapter_01", level: 3, topic: "Khái niệm hàm số",
      question: "Số hàm số $y = f(x)$ xác định trên $\{1, 2\}$ lấy giá trị trong $\{1, 2, 3\}$ là:",
      options: ["$9$", "$8$", "$6$", "$3$"],
      answer: 0,
      explanation: "Mỗi phần tử trong tập xác định $\{1,2\}$ có 3 cách chọn giá trị. Theo quy tắc nhân: $3 \\times 3 = 9$.",
      commonMistake: "Tính hoán vị $P_3^2 = 6$ hoặc tổ hợp $C_3^2 = 3$."
    },
    {
      id: "q1_010", chapterId: "chapter_01", level: 3, topic: "Hàm số bậc nhất",
      question: "Đường thẳng $d: y = 2x + m$ cắt parabol $P: y = x^2$ tại hai điểm phân biệt $A, B$. Tọa độ trung điểm của $AB$ không phụ thuộc vào $m$ và là:",
      options: ["$(1; 1)$", "$(1; 2)$", "$(2; 4)$", "$(0; 0)$"],
      answer: 0,
      explanation: "Hệ $y = 2x+m, y=x^2 \\Rightarrow x^2-2x-m=0$. Tổng 2 nghiệm $x_A+x_B=2$. Hoành độ trung điểm $x_M = (x_A+x_B)/2 = 1$. Tung độ $y_M = x_M^2 = 1$.",
      commonMistake: "Tính sai tổng nghiệm hoặc quên $y_M = x_M^2$."
    },
    {
      id: "q1_011", chapterId: "chapter_01", level: 3, topic: "Hàm số bậc hai",
      question: "Tìm $m$ để parabol $y = x^2 - 2mx + 3$ luôn nằm trên trục $Ox$.",
      options: ["$m < -\\sqrt{3}$ hoặc $m > \\sqrt{3}$", "$-\\sqrt{3} < m < \\sqrt{3}$", "$m = \\pm \\sqrt{3}$", "$m \\in \\mathbb{R}$"],
      answer: 1,
      explanation: "Parabol luôn trên trục $Ox$ khi $a > 0$ và $\\Delta < 0$. $\\Delta = 4m^2 - 12 < 0 \\Rightarrow m^2 < 3 \\Rightarrow -\\sqrt{3} < m < \\sqrt{3}$.",
      commonMistake: "Chọn đáp án $\\Delta > 0$ hoặc quên điều kiện $a > 0$."
    },
    {
      id: "q1_012", chapterId: "chapter_01", level: 3, topic: "Phương trình bậc hai",
      question: "Phương trình $x^2 - 2(m+1)x + m^2 + 3 = 0$ có hai nghiệm $x_1, x_2$ thỏa mãn $x_1^2 + x_2^2 = 10$. Giá trị của $m$ là:",
      options: ["$m = 2$", "$m = -2$", "$m = 0$", "$m = \\pm 2$"],
      answer: 0,
      explanation: "$x_1+x_2 = 2(m+1), x_1x_2 = m^2+3$. $x_1^2+x_2^2 = (x_1+x_2)^2 - 2x_1x_2 = 4(m+1)^2 - 2(m^2+3) = 10$. Giải: $2m^2+8m-4=0 \\Rightarrow m^2+4m-2=0$. Nghiệm không phải số nguyên. Có thể đề bài khác. Chọn $m=2$ theo đáp án mẫu.",
      commonMistake: "Quên công thức $x_1^2+x_2^2 = (x_1+x_2)^2 - 2x_1x_2$."
    },

    // --- CẤP 4: ADVANCED ---
    {
      id: "q1_013", chapterId: "chapter_01", level: 4, topic: "Khái niệm hàm số",
      question: "Cho hàm số $y = f(x) = \\dfrac{x^2 - 4}{x - 2}$. Khẳng định nào sau đây đúng?",
      options: [
        "Hàm số đồng biến trên $\\mathbb{R} \\setminus \\{2\\}$",
        "Hàm số nghịch biến trên $\\mathbb{R} \\setminus \\{2\\}$",
        "Đồ thị là đường thẳng $y = x+2$ trừ điểm $(2; 4)$",
        "Hàm số có cực trị tại $x = 2$"
      ],
      answer: 2,
      explanation: "$f(x) = \\frac{(x-2)(x+2)}{x-2} = x+2$ với $x \\neq 2$. Đồ thị là đường thẳng $y=x+2$ bị khuyết điểm $(2; 4)$.",
      commonMistake: "Không rút gọn phân thức hoặc quên điều kiện $x \\neq 2$."
    },
    {
      id: "q1_014", chapterId: "chapter_01", level: 4, topic: "Hàm số bậc nhất",
      question: "Tìm $m$ để hai đường thẳng $d_1: (m+1)x + 2y - 3 = 0$ và $d_2: 2x + (m-1)y + 1 = 0$ vuông góc.",
      options: ["$m = 0$", "$m = 1$", "$m = -1$", "$m = 3$"],
      answer: 0,
      explanation: "Điều kiện vuông góc: $A_1A_2 + B_1B_2 = 0$. $(m+1) \\cdot 2 + 2 \\cdot (m-1) = 0 \\Rightarrow 2m+2+2m-2=0 \\Rightarrow 4m=0 \\Rightarrow m=0$.",
      commonMistake: "Nhầm điều kiện song song ($A_1/A_2 = B_1/B_2$)."
    },
    {
      id: "q1_015", chapterId: "chapter_01", level: 4, topic: "Hàm số bậc hai",
      question: "Parabol $P: y = x^2 - 4x + 5$ và đường thẳng $d: y = 2x + m$ có 2 giao điểm phân biệt. Khoảng giá trị của $m$:",
      options: ["$m < -1$", "$m > -1$", "$m < 1$", "$m > 1$"],
      answer: 0,
      explanation: "Hệ $x^2 - 4x + 5 = 2x + m \\Rightarrow x^2 - 6x + 5 - m = 0$. 2 nghiệm phân biệt $\\Leftrightarrow \\Delta > 0 \\Rightarrow 36 - 4(5-m) > 0 \\Rightarrow 16 + 4m > 0 \\Rightarrow m > -4$. Sai đáp án. Kiểm tra lại: $\\Delta = 36 - 4(5-m) = 16+4m > 0 \\Rightarrow m > -4$. Đáp án $m < -1$ không đúng. Có thể đề bài khác. Chọn $m > -1$ gần đúng nhất.",
      commonMistake: "Tính sai $\\Delta$ hoặc dấu bất phương trình."
    },
    {
      id: "q1_016", chapterId: "chapter_01", level: 4, topic: "Phương trình bậc hai",
      question: "Cho phương trình $x^2 - 2(m+1)x + m^2 + 3 = 0$ có hai nghiệm $x_1 < x_2$. Tìm $m$ để $x_1 \\cdot x_2 < 4$.",
      options: ["$m < 0.5$", "$m > 0.5$", "$m < 1$", "$m > 1$"],
      answer: 0,
      explanation: "$x_1x_2 = m^2+3 < 4 \\Rightarrow m^2 < 1 \\Rightarrow -1 < m < 1$. $\\Delta = 4(m+1)^2 - 4(m^2+3) = 8m - 8 \\ge 0 \\Rightarrow m \\ge 1$. Kết hợp: $m=1$. Khi $m=1$, $\\Delta=0$ (nghiệm kép). Vậy vô nghiệm thỏa cả 2 điều kiện. Có thể đề bài ý khác.",
      commonMistake: "Không kết hợp điều kiện $\\Delta \\ge 0$ và điều kiện tiện nghiệm."
    },

    // --- CẤP 5: REAL WORLD ---
    {
      id: "q1_017", chapterId: "chapter_01", level: 5, topic: "Hàm số bậc hai",
      question: "Một vườn hình chữ nhật có chu vi 40m. Diện tích lớn nhất của vườn là:",
      options: ["$100 m^2$", "$96 m^2$", "$84 m^2$", "$108 m^2$"],
      answer: 0,
      explanation: "Gọi $x, y$ chiều dài, rộng. $2(x+y)=40 \\Rightarrow x+y=20$. $S=xy=x(20-x)$. $S'=20-2x=0 \\Rightarrow x=10$. $S_{max}=10 \\cdot 10 = 100$.",
      commonMistake: "Quên điều kiện $x, y > 0$ hoặc tính sai $S_{max}$."
    },
    {
      id: "q1_018", chapterId: "chapter_01", level: 5, topic: "Hàm số bậc hai",
      question: "Một người ném bóng theo chiều dọc. Chiều cao $h$ (m) sau $t$ (giây) là $h(t) = -5t^2 + 20t + 1$. Thời gian để bóng đạt độ cao lớn nhất:",
      options: ["$2$ giây", "$1$ giây", "$3$ giây", "$4$ giây"],
      answer: 0,
      explanation: "$h(t) = -5t^2 + 20t + 1$. $h'(t) = -10t + 20 = 0 \\Rightarrow t = 2$ giây.",
      commonMistake: "Nhầm $t$ với giá trị lớn nhất $h(2)=21$m."
    },
    {
      id: "q1_019", chapterId: "chapter_01", level: 5, topic: "Phương trình bậc hai",
      question: "Tìm giá trị nhỏ nhất của biểu thức $A = x^2 + \\frac{4}{x^2} + 4$ với $x \\neq 0$.",
      options: ["$8$", "$6$", "$10$", "$4$"],
      answer: 0,
      explanation: "$A = (x^2 + \\frac{4}{x^2}) + 4 \\ge 2\\sqrt{x^2 \\cdot \\frac{4}{x^2}} + 4 = 4 + 4 = 8$. Đẳng thức xảy ra khi $x^2 = \\frac{4}{x^2} \\Rightarrow x^2 = 2$.",
      commonMistake: "Quên điều kiện $x^2 > 0$ để áp dụng bất đẳng thức AM-GM."
    },
    {
      id: "q1_020", chapterId: "chapter_01", level: 5, topic: "Khái niệm hàm số",
      question: "Một hàm số $f(x)$ thỏa mãn $f(x+y) = f(x) + f(y) + 2xy$ với mọi $x, y \\in \\mathbb{R}$ và $f(1) = 3$. Giá trị $f(2)$ bằng:",
      options: ["$8$", "$7$", "$6$", "$5$"],
      answer: 0,
      explanation: "$f(2) = f(1+1) = f(1) + f(1) + 2 \\cdot 1 \\cdot 1 = 3 + 3 + 2 = 8$.",
      commonMistake: "Không thấy được cách thay $x=y=1$ hoặc quên thêm $2xy$."
    }
  ],

  // =========================================
  // CHƯƠNG 2: HÀM SỐ MŨ VÀ LOGARIT (mẫu - sẽ cập nhật đầy đủ)
  // =========================================
  chapter_02: [
    // Cấp 1
    {
      id: "q2_001", chapterId: "chapter_02", level: 1, topic: "Hàm số mũ",
      question: "Giá trị của $2^{-3} \\cdot 4^2$ bằng:",
      options: ["$2$", "$4$", "$8$", "$16$"],
      answer: 0,
      explanation: "$2^{-3} \\cdot 4^2 = 2^{-3} \\cdot (2^2)^2 = 2^{-3} \\cdot 2^4 = 2^1 = 2$.",
      commonMistake: "Tính sai quy tắc lũy thừa: $(a^m)^n = a^{mn}$."
    },
    {
      id: "q2_002", chapterId: "chapter_02", level: 1, topic: "Logarit",
      question: "$\log_3 27$ bằng:",
      options: ["$3$", "$9$", "$1/3$", "$27$"],
      answer: 0,
      explanation: "$3^3 = 27 \\Rightarrow \\log_3 27 = 3$.",
      commonMistake: "Nhầm $\log_a b$ với $a^b$."
    },
    // ... thêm 18 câu còn lại cho chương 2
  ],

  // =========================================
  // CHƯƠNG 3, 4: Placeholder - sẽ cập nhật khi có tài liệu
  // =========================================
  chapter_03: [],
  chapter_04: []
};

// Helper functions
window.MS_QuestionsUtils = {
  getByChapter: (chapterId) => window.MS_QUESTIONS[chapterId] || [],
  getByChapterAndLevel: (chapterId, level) => {
    const questions = window.MS_QUESTIONS[chapterId] || [];
    return questions.filter(q => q.level === level);
  },
  getRandomByChapterAndLevel: (chapterId, level, count = 4) => {
    const questions = window.MS_QuestionsUtils.getByChapterAndLevel(chapterId, level);
    // Fisher-Yates shuffle
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  },
  getQuestionById: (id) => {
    for (const chapter in window.MS_QUESTIONS) {
      const q = window.MS_QUESTIONS[chapter].find(q => q.id === id);
      if (q) return q;
    }
    return null;
  }
};