/**
 * Math Smart - data/lessons.js
 * Danh muc chuong va du lieu bai hoc theo SPECC.
 * Du lieu chi duoc nhap sau khi chu du an cung cap tai lieu nguon.
 */

const DEFAULT_MS_CHAPTERS = [
  {
    id: "chapter_01",
    order: 1,
    number: 1,
    numeral: "I",
    title: "Mệnh đề và tập hợp",
    shortTitle: "Chương I",
    description: "Làm quen với mệnh đề toán học, các loại mệnh đề (phủ định, kéo theo, tương đương) và các phép toán trên tập hợp.",
    volume: "Tập 1",
    published: true
  },
  {
    id: "chapter_02",
    order: 2,
    number: 2,
    numeral: "II",
    title: "Bất phương trình và hệ bất phương trình bậc nhất hai ẩn",
    shortTitle: "Chương II",
    description: "Biểu diễn miền nghiệm trên mặt phẳng tọa độ và ứng dụng tìm giá trị lớn nhất, nhỏ nhất.",
    volume: "Tập 1",
    published: true
  },
  {
    id: "chapter_03",
    order: 3,
    number: 3,
    numeral: "III",
    title: "Hệ thức lượng trong tam giác",
    shortTitle: "Chương III",
    description: "Giá trị lượng giác của góc từ 0° đến 180°, định lí côsin, định lí sin và công thức tính diện tích.",
    volume: "Tập 1",
    published: true
  },
  {
    id: "chapter_04",
    order: 4,
    number: 4,
    numeral: "IV",
    title: "Vectơ",
    shortTitle: "Chương IV",
    description: "Khái niệm vectơ, các phép toán vectơ, tọa độ của vectơ, tích vô hướng và ứng dụng.",
    volume: "Tập 1",
    published: true
  },
  {
    id: "chapter_05",
    order: 5,
    number: 5,
    numeral: "V",
    title: "Các số đặc trưng của mẫu số liệu không ghép nhóm",
    shortTitle: "Chương V",
    description: "Số gần đúng, sai số; các số đo xu thế trung tâm và các số đo độ phân tán.",
    volume: "Tập 1",
    published: true
  }
];

const DEFAULT_MS_LESSONS = {
  chapter_01: [
    {
      id: "c01_l01",
      chapterId: "chapter_01",
      order: 1,
      title: "Mệnh đề",
      objectives: [
        "Nhận biết được mệnh đề và mệnh đề chứa biến.",
        "Hiểu và xác định được tính đúng sai của mệnh đề phủ định, mệnh đề kéo theo, mệnh đề đảo và mệnh đề tương đương.",
        "Sử dụng chính xác các ký hiệu toán học về định lượng như kí hiệu với mọi và tồn tại."
      ],
      keyPoints: [
        "Mệnh đề là một khẳng định có tính đúng hoặc sai, không thể vừa đúng vừa sai.",
        "Những câu nghi vấn, câu cảm thán, câu cầu khiến không phải là mệnh đề.",
        "Mệnh đề chứa biến là câu chưa khẳng định được tính đúng sai nhưng trở thành mệnh đề khi thay biến bằng giá trị cụ thể.",
        "Mệnh đề kéo theo $P \\implies Q$ chỉ sai khi P đúng và Q sai.",
        "Mệnh đề tương đương $P \\iff Q$ đúng khi cả hai chiều suy ra đều đúng."
      ],
      formulas: [
        "P \\implies Q",
        "Q \\implies P",
        "P \\iff Q",
        "\\forall x \\in X, P(x)",
        "\\exists x \\in X, P(x)"
      ],
      explanation: "Chương trình Toán 10 mở đầu với khái niệm nền tảng về logic toán học, giúp học sinh rèn luyện tư duy lập luận chính xác thông qua hệ thống mệnh đề, các phép toán mệnh đề và các mệnh đề chứa định lượng.",
      examples: [
        {
          question: "Trong các câu sau, câu nào là mệnh đề? a) \"Hà Nội là thủ đô của Việt Nam\". b) \"Bạn có chăm học không?\". c) \"Số 15 chia hết cho 2\".",
          solution: "Câu a là mệnh đề đúng. Câu c là mệnh đề sai. Câu b là câu nghi vấn nên không phải là mệnh đề."
        },
        {
          question: "Lập mệnh đề phủ định của mệnh đề $P$: \"Số 2024 chia hết cho 4\".",
          solution: "Mệnh đề phủ định là $\\overline{P}$: \"Số 2024 không chia hết cho 4\"."
        }
      ],
      practiceTopic: "c01_t01",
      difficulty: "easy",
      xpReward: 20,
      estimatedTime: 25
    },
    {
      id: "c01_l02",
      chapterId: "chapter_01",
      order: 2,
      title: "Tập hợp và các phép toán trên tập hợp",
      objectives: [
        "Hiểu các khái niệm cơ bản về tập hợp, tập hợp con, tập hợp bằng nhau.",
        "Nắm vững các phép toán trên tập hợp: giao, hợp, hiệu và phần bù.",
        "Biết cách sử dụng biểu đồ Ven để biểu diễn các tập hợp và các phép toán trên tập hợp."
      ],
      keyPoints: [
        "Tập hợp được xác định bằng cách liệt kê các phần tử hoặc chỉ ra tính chất đặc trưng cho các phần tử của nó.",
        "Tập hợp A là tập con của tập hợp B ($A \\subset B$) nếu mọi phần tử của A đều là phần tử của B.",
        "Giao của hai tập hợp A và B ($A \\cap B$) gồm các phần tử thuộc cả A và B.",
        "Hợp của hai tập hợp A và B ($A \\cup B$) gồm các phần tử thuộc A hoặc thuộc B.",
        "Hiệu của hai tập hợp A và B ($A \\setminus B$) gồm các phần tử thuộc A nhưng không thuộc B."
      ],
      formulas: [
        "A \\subset B \\iff (\\forall x \\in A \\implies x \\in B)",
        "A \\cap B = \\{x \\mid x \\in A \\text{ và } x \\in B\\}",
        "A \\cup B = \\{x \\mid x \\in A \\text{ hoặc } x \\in B\\}",
        "A \\setminus B = \\{x \\mid x \\in A \\text{ và } x \\notin B\\}",
        "C_S T = S \\setminus T \\quad (\\text{với } T \\subset S)"
      ],
      explanation: "Bài học cung cấp các kiến thức nền tảng về lý thuyết tập hợp, bao gồm các quan hệ giữa các tập hợp và các phép toán tập hợp cơ bản, là công cụ quan trọng để diễn đạt các mệnh đề toán học và giải quyết các bài toán liên quan.",
      examples: [
        {
          question: "Cho hai tập hợp $A = \\{1; 2; 3; 4\\}$ và $B = \\{3; 4; 5; 6\\}$. Hãy tìm $A \\cap B$, $A \\cup B$ và $A \\setminus B$.",
          solution: "$A \\cap B = \\{3; 4\\}$; $A \\cup B = \\{1; 2; 3; 4; 5; 6\\}$; $A \\setminus B = \\{1; 2\\}$."
        },
        {
          question: "Cho tập hợp $A = \\{x \\in \\mathbb{R} \\mid -3 < x \\le 2\\}$. Hãy viết tập hợp A dưới dạng kí hiệu khoảng, đoạn, nửa khoảng.",
          solution: "Tập hợp A được viết dưới dạng nửa khoảng là $(-3; 2]$."
        }
      ],
      practiceTopic: "c01_t02",
      difficulty: "medium",
      xpReward: 40,
      estimatedTime: 25
    }
  ],
  chapter_02: [
    {
      id: "c02_l03",
      chapterId: "chapter_02",
      order: 3,
      title: "Bất phương trình bậc nhất hai ẩn",
      objectives: [
        "Nhận biết được bất phương trình bậc nhất hai ẩn và nghiệm của bất phương trình bậc nhất hai ẩn.",
        "Biết cách biểu diễn miền nghiệm của bất phương trình bậc nhất hai ẩn trên mặt phẳng tọa độ Oxy.",
        "Vận dụng bất phương trình bậc nhất hai ẩn để giải quyết một số bài toán thực tiễn."
      ],
      keyPoints: [
        "Bất phương trình bậc nhất hai ẩn x, y có dạng tổng quát là $ax + by \\le c$ (hoặc $ax + by \\ge c$, $ax + by < c$, $ax + by > c$), trong đó a, b, c là những số thực đã cho, a và b không đồng thời bằng 0.",
        "Cặp số $(x_0; y_0)$ được gọi là một nghiệm của bất phương trình bậc nhất hai ẩn $ax + by \\le c$ nếu bất đẳng thức $ax_0 + by_0 \\le c$ đúng.",
        "Bất phương trình bậc nhất hai ẩn luôn có vô số nghiệm.",
        "Trong mặt phẳng tọa độ Oxy, tập hợp các điểm có tọa độ là nghiệm của bất phương trình $ax + by \\le c$ được gọi là miền nghiệm của bất phương trình đó.",
        "Để biểu diễn miền nghiệm của bất phương trình $ax + by \\le c$: Vẽ đường thẳng $d: ax + by = c$, lấy điểm $M_0(x_0; y_0)$ không thuộc d, tính $ax_0 + by_0$ và so sánh với c để xác định nửa mặt phẳng chứa miền nghiệm (kể cả bờ d nếu có dấu '=' hoặc không kể bờ d nếu không có dấu '=')."
      ],
      formulas: [
        "ax + by \\le c",
        "ax + by \\ge c",
        "ax + by < c",
        "ax + by > c",
        "d: ax + by = c"
      ],
      explanation: "Bài học giới thiệu khái niệm bất phương trình bậc nhất hai ẩn, cách kiểm tra nghiệm của bất phương trình và phương pháp xác định, biểu diễn miền nghiệm của bất phương trình trên mặt phẳng tọa độ Oxy bằng đường thẳng bờ và điểm thử.",
      examples: [
        {
          question: "Trong các bất phương trình sau, bất phương trình nào là bất phương trình bậc nhất hai ẩn? a) $2x + 5y < 7$; b) $2x^2 + y > 8$; c) $4x - 5 < 3y$; d) $4x + 5y - 6t < 3$.",
          solution: "a) $2x + 5y < 7$ có dạng $ax + by < c$ với $a = 2$, $b = 5$, $c = 7$ nên là bất phương trình bậc nhất hai ẩn. b) $2x^2 + y > 8$ là bất phương trình bậc hai nên không phải. c) $4x - 5 < 3y$ tương đương $4x - 3y < 5$ có dạng $ax + by < c$ với $a = 4$, $b = -3$, $c = 5$ nên là bất phương trình bậc nhất hai ẩn. d) $4x + 5y - 6t < 3$ có 3 ẩn x, y, t nên không phải."
        },
        {
          question: "Cho bất phương trình $x + y < 20$. Trong các cặp số $(x; y) = (2; 5)$, $(4; 8)$, $(11; 12)$, cặp số nào là nghiệm của bất phương trình đã cho?",
          solution: "Thay $(2; 5)$ vào bất phương trình: $2 + 5 = 7 < 20$ (đúng). Thay $(4; 8)$: $4 + 8 = 12 < 20$ (đúng). Thay $(11; 12)$: $11 + 12 = 23 < 20$ (sai). Vậy các cặp số $(2; 5)$ và $(4; 8)$ là nghiệm của bất phương trình đã cho."
        }
      ],
      practiceTopic: "c02_t03",
      difficulty: "medium",
      xpReward: 40,
      estimatedTime: 25
    },
    {
      id: "c02_l04",
      chapterId: "chapter_02",
      order: 4,
      title: "Hệ bất phương trình bậc nhất hai ẩn",
      objectives: [
        "Nhận biết được hệ bất phương trình bậc nhất hai ẩn và nghiệm của hệ bất phương trình đó.",
        "Biểu diễn được miền nghiệm của hệ bất phương trình bậc nhất hai ẩn trên mặt phẳng tọa độ.",
        "Vận dụng được hệ bất phương trình bậc nhất hai ẩn để giải quyết một số bài toán thực tiễn (như bài toán quy hoạch tuyến tính)."
      ],
      keyPoints: [
        "Hệ bất phương trình bậc nhất hai ẩn gồm hai hay nhiều bất phương trình bậc nhất hai ẩn x, y.",
        "Cặp số $(x_0; y_0)$ được gọi là một nghiệm của hệ bất phương trình bậc nhất hai ẩn nếu nó đồng thời là nghiệm của mọi bất phương trình trong hệ đó.",
        "Miền nghiệm của hệ bất phương trình bậc nhất hai ẩn là phần giao các miền nghiệm của các bất phương trình trong hệ trên mặt phẳng tọa độ Oxy.",
        "Để biểu diễn miền nghiệm của hệ bất phương trình bậc nhất hai ẩn, ta xác định miền nghiệm của từng bất phương trình trên cùng một mặt phẳng tọa độ và gạch bỏ các phần không thuộc miền nghiệm đó; phần không bị gạch là miền nghiệm của hệ."
      ],
      formulas: [
        "\\left\\{\\begin{matrix} a_1x + b_1y \\le c_1 \\\\ a_2x + b_2y \\le c_2 \\end{matrix}\\right.",
        "F(x; y) = ax + by"
      ],
      explanation: "Bài học mở rộng khái niệm từ bất phương trình đơn lẻ sang hệ bất phương trình bậc nhất hai ẩn, hướng dẫn cách xác định miền nghiệm chung thông qua giao các nửa mặt phẳng và ứng dụng tìm giá trị lớn nhất, nhỏ nhất của biểu thức bậc nhất trên miền đa giác.",
      examples: [
        {
          question: "Kiểm tra xem cặp số $(1; 2)$ có phải là nghiệm của hệ bất phương trình $\\left\\{\\begin{matrix} x + y \\le 3 \\\\ 2x - y > 0 \\end{matrix}\\right.$ hay không?",
          solution: "Thay $x = 1$ và $y = 2$ vào bất phương trình thứ nhất: $1 + 2 = 3 \\le 3$ (đúng). Thay vào bất phương trình thứ hai: $2(1) - 2 = 0 > 0$ (sai). Do cặp số $(1; 2)$ không thỏa mãn bất phương trình thứ hai nên nó không phải là nghiệm của hệ đã cho."
        },
        {
          question: "Biểu diễn miền nghiệm của hệ bất phương trình $\\left\\{\\begin{matrix} x \\ge 0 \\\\ y \\ge 0 \\\\ x + y \\le 100 \\end{matrix}\\right.$.",
          solution: "Miền nghiệm là tam giác $OAB$ với $O(0; 0)$, $A(100; 0)$ và $B(0; 100)$ trên mặt phẳng tọa độ Oxy (bao gồm cả các cạnh của tam giác)."
        }
      ],
      practiceTopic: "c02_t04",
      difficulty: "hard",
      xpReward: 60,
      estimatedTime: 25
    }
  ],
  chapter_03: [
    {
      id: "c03_l05",
      chapterId: "chapter_03",
      order: 5,
      title: "Giá trị lượng giác của một góc từ 0 tới 180 độ",
      objectives: [
        "Nhận biết được định nghĩa giá trị lượng giác của một góc từ 0° đến 180° thông qua nửa đường tròn đơn vị.",
        "Hiểu và vận dụng được mối quan hệ giữa các giá trị lượng giác của hai góc bù nhau.",
        "Ghi nhớ bảng giá trị lượng giác của các góc đặc biệt và biết cách sử dụng máy tính cầm tay để tính giá trị lượng giác hoặc tìm góc."
      ],
      keyPoints: [
        "Với mỗi góc $\\alpha$ ($0^\\circ \\le \\alpha \\le 180^\\circ$), có duy nhất điểm $M(x_0; y_0)$ trên nửa đường tròn đơn vị sao cho $\\widehat{xOM} = \\alpha$. Khi đó: $\\sin\\alpha = y_0$, $\\cos\\alpha = x_0$, $\\tan\\alpha = \\frac{y_0}{x_0}$ ($\\alpha \\ne 90^\\circ$), $\\cot\\alpha = \\frac{x_0}{y_0}$ ($0^\\circ < \\alpha < 180^\\circ$).",
        "Mối quan hệ giữa hai góc bù nhau ($\\alpha$ và $180^\\circ - \\alpha$): $\\sin(180^\\circ - \\alpha) = \\sin\\alpha$; $\\cos(180^\\circ - \\alpha) = -\\cos\\alpha$; $\\tan(180^\\circ - \\alpha) = -\\tan\\alpha$ ($\\alpha \\ne 90^\\circ$); $\\cot(180^\\circ - \\alpha) = -\\cot\\alpha$ ($0^\\circ < \\alpha < 180^\\circ$).",
        "Các hệ thức lượng giác cơ bản: $\\sin^2\\alpha + \\cos^2\\alpha = 1$; $1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}$ ($\\alpha \\ne 90^\\circ$); $1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha}$ ($0^\\circ < \\alpha < 180^\\circ$); $\\tan\\alpha \\cdot \\cot\\alpha = 1$ ($0^\\circ < \\alpha < 180^\\circ$, $\\alpha \\ne 90^\\circ$)."
      ],
      formulas: [
        "\\sin\\alpha = y_0",
        "\\cos\\alpha = x_0",
        "\\tan\\alpha = \\frac{y_0}{x_0} = \\frac{\\sin\\alpha}{\\cos\\alpha} \\quad (\\alpha \\ne 90^\\circ)",
        "\\cot\\alpha = \\frac{x_0}{y_0} = \\frac{\\cos\\alpha}{\\sin\\alpha} \\quad (0^\\circ < \\alpha < 180^\\circ)",
        "\\sin(180^\\circ - \\alpha) = \\sin\\alpha",
        "\\cos(180^\\circ - \\alpha) = -\\cos\\alpha",
        "\\tan(180^\\circ - \\alpha) = -\\tan\\alpha \\quad (\\alpha \\ne 90^\\circ)",
        "\\cot(180^\\circ - \\alpha) = -\\cot\\alpha \\quad (0^\\circ < \\alpha < 180^\\circ)"
      ],
      explanation: "Bài học mở rộng khái niệm tỉ số lượng giác từ góc nhọn sang góc bất kì từ 0° đến 180° dựa trên tọa độ điểm biểu diễn trên nửa đường tròn đơn vị, đồng thời thiết lập quy tắc đối dấu đối với hai góc bù nhau và bảng giá trị lượng giác của các góc đặc biệt.",
      examples: [
        {
          question: "Tìm các giá trị lượng giác của góc $135^\\circ$.",
          solution: "Vì góc $135^\\circ$ và góc $45^\\circ$ là hai góc bù nhau ($135^\\circ = 180^\\circ - 45^\\circ$) nên ta có: $\\sin 135^\\circ = \\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$; $\\cos 135^\\circ = -\\cos 45^\\circ = -\\frac{\\sqrt{2}}{2}$; $\\tan 135^\\circ = -\\tan 45^\\circ = -1$; $\\cot 135^\\circ = -\\cot 45^\\circ = -1$."
        },
        {
          question: "Tính giá trị của biểu thức $A = \\sin 30^\\circ \\cdot \\cos 120^\\circ + \\cos 60^\\circ \\cdot \\sin 150^\\circ$.",
          solution: "Ta có $\\sin 30^\\circ = \\frac{1}{2}$, $\\cos 120^\\circ = -\\frac{1}{2}$, $\\cos 60^\\circ = \\frac{1}{2}$, $\\sin 150^\\circ = \\frac{1}{2}$. Thay vào biểu thức: $A = \\frac{1}{2} \\cdot \\left(-\\frac{1}{2}\\right) + \\frac{1}{2} \\cdot \\frac{1}{2} = -\\frac{1}{4} + \\frac{1}{4} = 0$."
        }
      ],
      practiceTopic: "c03_t05",
      difficulty: "medium",
      xpReward: 40,
      estimatedTime: 25
    },
    {
      id: "c03_l06",
      chapterId: "chapter_03",
      order: 6,
      title: "Hệ thức lượng trong tam giác",
      objectives: [
        "Hiểu và vận dụng được định lí côsin và định lí sin trong tam giác.",
        "Nắm vững các công thức tính diện tích tam giác và biết cách lựa chọn công thức phù hợp với giả thiết bài toán.",
        "Vận dụng các hệ thức lượng trong tam giác để giải tam giác và giải quyết một số bài toán thực tiễn."
      ],
      keyPoints: [
        "Định lí Côsin: Trong tam giác ABC với $BC=a$, $AC=b$, $AB=c$, ta có $a^2=b^2+c^2-2bc\\cos A$; $b^2=c^2+a^2-2ca\\cos B$; $c^2=a^2+b^2-2ab\\cos C$.",
        "Hệ quả định lí Côsin: $\\cos A=\\frac{b^2+c^2-a^2}{2bc}$; $\\cos B=\\frac{c^2+a^2-b^2}{2ca}$; $\\cos C=\\frac{a^2+b^2-c^2}{2ab}$.",
        "Định lí Sin: Trong tam giác ABC với bán kính đường tròn ngoại tiếp $R$, ta có $\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}=2R$.",
        "Các công thức tính diện tích tam giác $S$ (với nửa chu vi $p=\\frac{a+b+c}{2}$ và bán kính đường tròn nội tiếp $r$): $S=\\frac{1}{2}bc\\sin A=\\frac{1}{2}ca\\sin B=\\frac{1}{2}ab\\sin C$; $S=\\frac{abc}{4R}$; $S=pr$; $S=\\sqrt{p(p-a)(p-b)(p-c)}$ (công thức Heron)."
      ],
      formulas: [
        "a^2 = b^2 + c^2 - 2bc\\cos A",
        "b^2 = c^2 + a^2 - 2ca\\cos B",
        "c^2 = a^2 + b^2 - 2ab\\cos C",
        "\\cos A = \\frac{b^2 + c^2 - a^2}{2bc}",
        "\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R",
        "S = \\frac{1}{2}bc\\sin A = \\frac{1}{2}ca\\sin B = \\frac{1}{2}ab\\sin C",
        "S = \\frac{abc}{4R}",
        "S = pr",
        "S = \\sqrt{p(p-a)(p-b)(p-c)}"
      ],
      explanation: "Bài học hệ thống hóa các định lí cơ bản liên hệ giữa cạnh và góc trong một tam giác bất kì bao gồm định lí côsin, định lí sin và các công thức tính diện tích tam giác, từ đó giúp giải tam giác và ứng dụng vào đo đạc trong thực tế.",
      examples: [
        {
          question: "Cho tam giác ABC có góc $A=60^\\circ$, $AB=2$ cm và $AC=3$ cm. Tính độ dài cạnh $BC$.",
          solution: "Áp dụng định lí Côsin: $BC^2=AB^2+AC^2-2\\cdot AB\\cdot AC\\cdot\\cos A=2^2+3^2-2\\cdot2\\cdot3\\cdot\\cos60^\\circ=4+9-6=7$. Vậy $BC=\\sqrt{7}$ cm."
        },
        {
          question: "Tính diện tích tam giác ABC và bán kính đường tròn nội tiếp, ngoại tiếp tam giác ABC, biết các cạnh $a=4$ cm, $b=5$ cm, $c=3$ cm.",
          solution: "Nửa chu vi tam giác là $p=\\frac{4+5+3}{2}=6$ cm. Áp dụng công thức Heron: $S=\\sqrt{6(6-4)(6-5)(6-3)}=\\sqrt{36}=6$ cm$^2$. Bán kính đường tròn ngoại tiếp $R=\\frac{abc}{4S}=\\frac{4\\cdot5\\cdot3}{4\\cdot6}=2,5$ cm. Bán kính đường tròn nội tiếp $r=\\frac{S}{p}=\\frac{6}{6}=1$ cm."
        }
      ],
      practiceTopic: "c03_t06",
      difficulty: "hard",
      xpReward: 60,
      estimatedTime: 25
    }
  ],
  chapter_04: [
    {
      id: "c04_l07",
      chapterId: "chapter_04",
      order: 7,
      title: "Các khái niệm mở đầu",
      objectives: [
        "Nhận biết được khái niệm vectơ, độ dài vectơ và vectơ-không.",
        "Hiểu và xác định được giá của vectơ, hai vectơ cùng phương, cùng hướng, ngược hướng và hai vectơ bằng nhau.",
        "Vận dụng được các khái niệm mở đầu về vectơ để giải quyết một số bài toán hình học và thực tiễn."
      ],
      keyPoints: [
        "Vectơ là một đoạn thẳng có hướng (đã chỉ rõ điểm đầu và điểm cuối). Độ dài của vectơ là khoảng cách giữa điểm đầu và điểm cuối của vectơ đó.",
        "Giá của vectơ là đường thẳng đi qua điểm đầu và điểm cuối của vectơ đó.",
        "Hai vectơ được gọi là cùng phương nếu giá của chúng song song hoặc trùng nhau. Hai vectơ cùng phương thì chỉ có thể cùng hướng hoặc ngược hướng.",
        "Hai vectơ được gọi là bằng nhau nếu chúng có cùng độ dài và cùng hướng.",
        "Vectơ-không là vectơ có điểm đầu và điểm cuối trùng nhau, có độ dài bằng 0, cùng phương và cùng hướng với mọi vectơ."
      ],
      formulas: [
        "|\\vec{AB}| = AB",
        "\\vec{AA} = \\vec{BB} = \\vec{0}",
        "|\\vec{0}| = 0",
        "\\vec{a} = \\vec{b} \\iff \\left\\{\\begin{matrix} |\\vec{a}| = |\\vec{b}| \\\\ \\vec{a} \\text{ và } \\vec{b} \\text{ cùng hướng} \\end{matrix}\\right."
      ],
      explanation: "Bài học mở đầu chương Vectơ bằng cách giới thiệu định nghĩa vectơ như một đoạn thẳng có hướng, cách xác định độ dài, giá của vectơ cùng các mối quan hệ cơ bản như cùng phương, cùng hướng, bằng nhau và khái niệm vectơ-không.",
      examples: [
        {
          question: "Cho tam giác đều ABC có cạnh bằng $a$. Tính độ dài của vectơ $\\vec{AB}$ và chỉ ra các vectơ khác vectơ-không có điểm đầu, điểm cuối là các đỉnh của tam giác ABC.",
          solution: "Độ dài của vectơ $\\vec{AB}$ là $|\\vec{AB}|=AB=a$. Các vectơ khác vectơ-không có điểm đầu và điểm cuối là các đỉnh của tam giác ABC gồm 6 vectơ: $\\vec{AB}$, $\\vec{BA}$, $\\vec{BC}$, $\\vec{CB}$, $\\vec{CA}$, $\\vec{AC}$."
        },
        {
          question: "Cho hình bình hành ABCD. Hãy chỉ ra các cặp vectơ bằng nhau có điểm đầu và điểm cuối là các đỉnh của hình bình hành.",
          solution: "Vì ABCD là hình bình hành nên AB=CD, AB song song CD và AD=BC, AD song song BC. Xét về hướng và độ dài, ta có các cặp vectơ bằng nhau là: $\\vec{AB}=\\vec{DC}$; $\\vec{BA}=\\vec{CD}$; $\\vec{AD}=\\vec{BC}$; $\\vec{DA}=\\vec{CB}$."
        }
      ],
      practiceTopic: "c04_t07",
      difficulty: "easy",
      xpReward: 20,
      estimatedTime: 25
    },
    {
      id: "c04_l08",
      chapterId: "chapter_04",
      order: 8,
      title: "Tổng và hiệu của hai vectơ",
      objectives: [
        "Nhận biết được định nghĩa tổng của hai vectơ, vectơ đối và hiệu của hai vectơ.",
        "Hiểu và vận dụng được quy tắc ba điểm, quy tắc hình bình hành, quy tắc hiệu và các tính chất của phép cộng vectơ.",
        "Biết cách diễn đạt tính chất trung điểm của đoạn thẳng và trọng tâm của tam giác bằng biểu thức vectơ."
      ],
      keyPoints: [
        "Quy tắc ba điểm: Với ba điểm bất kì A, B, C, ta có $\\vec{AB}+\\vec{BC}=\\vec{AC}$.",
        "Quy tắc hình bình hành: Nếu ABCD là hình bình hành thì $\\vec{AB}+\\vec{AD}=\\vec{AC}$.",
        "Tính chất của phép cộng vectơ: Giao hoán ($\\vec{a}+\\vec{b}=\\vec{b}+\\vec{a}$), kết hợp ($(\\vec{a}+\\vec{b})+\\vec{c}=\\vec{a}+(\\vec{b}+\\vec{c})$) và tính chất của vectơ-không ($\\vec{a}+\\vec{0}=\\vec{0}+\\vec{a}=\\vec{a}$).",
        "Vectơ đối của vectơ $\\vec{a}$ (kí hiệu $-\\vec{a}$) là vectơ có cùng độ dài và ngược hướng với $\\vec{a}$. Hai vectơ đối nhau khi và chỉ khi tổng của chúng bằng $\\vec{0}$.",
        "Hiệu của hai vectơ $\\vec{a}$ và $\\vec{b}$ là vectơ $\\vec{a}+(-\\vec{b})$, kí hiệu $\\vec{a}-\\vec{b}$. Quy tắc hiệu: Với ba điểm bất kì O, A, B, ta có $\\vec{OB}-\\vec{OA}=\\vec{AB}$."
      ],
      formulas: [
        "\\vec{AB} + \\vec{BC} = \\vec{AC}",
        "\\vec{AB} + \\vec{AD} = \\vec{AC} \\quad (\\text{với } ABCD \\text{ là hình bình hành})",
        "\\vec{a} + (-\\vec{a}) = \\vec{0}",
        "\\vec{a} - \\vec{b} = \\vec{a} + (-\\vec{b})",
        "\\vec{OB} - \\vec{OA} = \\vec{AB}",
        "\\vec{IA} + \\vec{IB} = \\vec{0} \\quad (\\text{với } I \\text{ là trung điểm } AB)",
        "\\vec{GA} + \\vec{GB} + \\vec{GC} = \\vec{0} \\quad (\\text{với } G \\text{ là trọng tâm } \\triangle ABC)"
      ],
      explanation: "Bài học xây dựng hai phép toán cơ bản trên vectơ là phép cộng và phép trừ thông qua quy tắc ba điểm, quy tắc hình bình hành và khái niệm vectơ đối, đồng thời cung cấp các hệ thức vectơ đặc trưng cho trung điểm đoạn thẳng và trọng tâm tam giác.",
      examples: [
        {
          question: "Cho bốn điểm bất kì A, B, C, D. Chứng minh rằng $\\vec{AB}+\\vec{CD}=\\vec{AD}+\\vec{CB}$.",
          solution: "Áp dụng quy tắc ba điểm, ta có: $\\vec{AB}+\\vec{CD}=(\\vec{AD}+\\vec{DB})+(\\vec{CB}+\\vec{BD})=\\vec{AD}+\\vec{CB}+(\\vec{DB}+\\vec{BD})=\\vec{AD}+\\vec{CB}+\\vec{0}=\\vec{AD}+\\vec{CB}$."
        },
        {
          question: "Cho hình bình hành ABCD có tâm O. Chứng minh rằng $\\vec{OA}+\\vec{OB}+\\vec{OC}+\\vec{OD}=\\vec{0}$.",
          solution: "Vì O là tâm hình bình hành ABCD nên O là trung điểm của hai đường chéo AC và BD. Do đó $\\vec{OA}+\\vec{OC}=\\vec{0}$ và $\\vec{OB}+\\vec{OD}=\\vec{0}$. Cộng vế theo vế hai đẳng thức trên, ta được $\\vec{OA}+\\vec{OB}+\\vec{OC}+\\vec{OD}=\\vec{0}$."
        }
      ],
      practiceTopic: "c04_t08",
      difficulty: "medium",
      xpReward: 40,
      estimatedTime: 25
    },
    {
      id: "c04_l09",
      chapterId: "chapter_04",
      order: 9,
      title: "Tích của một vectơ với một số",
      objectives: [
        "Nhận biết được định nghĩa tích của một vectơ với một số thực và quy ước liên quan đến vectơ-không.",
        "Hiểu và vận dụng được các tính chất của phép nhân vectơ với một số.",
        "Vận dụng được điều kiện để hai vectơ cùng phương, ba điểm thẳng hàng và cách biểu thị một vectơ theo hai vectơ không cùng phương."
      ],
      keyPoints: [
        "Cho số thực $k\\ne0$ và vectơ $\\vec{a}\\ne\\vec{0}$. Tích của vectơ $\\vec{a}$ với số thực k là một vectơ, kí hiệu $k\\vec{a}$, cùng hướng với $\\vec{a}$ nếu $k>0$, ngược hướng với $\\vec{a}$ nếu $k<0$ và có độ dài bằng $|k|\\cdot|\\vec{a}|$.",
        "Quy ước: $0\\vec{a}=\\vec{0}$ và $k\\vec{0}=\\vec{0}$.",
        "Tính chất: Với hai vectơ $\\vec{a},\\vec{b}$ và hai số thực $k,t$, ta có: $k(t\\vec{a})=(kt)\\vec{a}$; $(k+t)\\vec{a}=k\\vec{a}+t\\vec{a}$; $k(\\vec{a}+\\vec{b})=k\\vec{a}+k\\vec{b}$; $k(\\vec{a}-\\vec{b})=k\\vec{a}-k\\vec{b}$; $1\\vec{a}=\\vec{a}$; $(-1)\\vec{a}=-\\vec{a}$.",
        "Hai vectơ $\\vec{a}$ và $\\vec{b}$ ($\\vec{b}\\ne\\vec{0}$) cùng phương khi và chỉ khi có số thực k để $\\vec{a}=k\\vec{b}$.",
        "Cho hai vectơ không cùng phương $\\vec{a}$ và $\\vec{b}$. Khi đó mọi vectơ $\\vec{u}$ đều biểu thị được một cách duy nhất dưới dạng $\\vec{u}=x\\vec{a}+y\\vec{b}$ với x, y là hai số thực."
      ],
      formulas: [
        "|k\\vec{a}| = |k| \\cdot |\\vec{a}|",
        "0\\vec{a} = \\vec{0}, \\quad k\\vec{0} = \\vec{0}",
        "k(t\\vec{a}) = (kt)\\vec{a}",
        "(k + t)\\vec{a} = k\\vec{a} + t\\vec{a}",
        "k(\\vec{a} + \\vec{b}) = k\\vec{a} + k\\vec{b}",
        "\\vec{MA} + \\vec{MB} = 2\\vec{MI} \\quad (\\text{với } I \\text{ là trung điểm } AB)",
        "\\vec{OA} + \\vec{OB} + \\vec{OC} = 3\\vec{OG} \\quad (\\text{với } G \\text{ là trọng tâm } \\triangle ABC)"
      ],
      explanation: "Bài học giới thiệu phép nhân một vectơ với một số thực, các tính chất phân phối và kết hợp tương tự phép nhân đại số, đồng thời cung cấp công cụ để chứng minh ba điểm thẳng hàng và phân tích một vectơ qua hai vectơ không cùng phương.",
      examples: [
        {
          question: "Cho tam giác ABC có trọng tâm G và trung điểm M của BC. Hãy biểu thị vectơ $\\vec{AG}$ theo vectơ $\\vec{AM}$.",
          solution: "Theo tính chất trọng tâm của tam giác ABC, điểm G nằm trên đoạn thẳng AM và $AG=\\frac{2}{3}AM$. Vì hai vectơ $\\vec{AG}$ và $\\vec{AM}$ cùng hướng nên $\\vec{AG}=\\frac{2}{3}\\vec{AM}$."
        },
        {
          question: "Cho đoạn thẳng AB có trung điểm I và điểm M tùy ý. Chứng minh rằng $\\vec{MA}+\\vec{MB}=2\\vec{MI}$.",
          solution: "Ta có $\\vec{MA}+\\vec{MB}=(\\vec{MI}+\\vec{IA})+(\\vec{MI}+\\vec{IB})=2\\vec{MI}+(\\vec{IA}+\\vec{IB})$. Vì I là trung điểm của AB nên $\\vec{IA}+\\vec{IB}=\\vec{0}$. Do đó $\\vec{MA}+\\vec{MB}=2\\vec{MI}$."
        }
      ],
      practiceTopic: "c04_t09",
      difficulty: "hard",
      xpReward: 60,
      estimatedTime: 25
    },
    {
      id: "c04_l10",
      chapterId: "chapter_04",
      order: 10,
      title: "Vectơ trong mặt phẳng tọa độ",
      objectives: [
        "Nhận biết được tọa độ của vectơ và tọa độ của điểm trong mặt phẳng tọa độ Oxy.",
        "Biết thể hiện các phép toán vectơ, hai vectơ bằng nhau và hai vectơ cùng phương theo tọa độ.",
        "Vận dụng được kiến thức về tọa độ vectơ để tìm tọa độ trung điểm đoạn thẳng, trọng tâm tam giác và giải quyết các bài toán thực tiễn."
      ],
      keyPoints: [
        "Hệ trục tọa độ Oxy gồm hai trục Ox, Oy vuông góc với nhau tại gốc O với hai vectơ đơn vị tương ứng là $\\vec{i}$ và $\\vec{j}$.",
        "Tọa độ của vectơ: Với mỗi vectơ $\\vec{u}$ trên mặt phẳng Oxy, có duy nhất cặp số $(x_0;y_0)$ sao cho $\\vec{u}=x_0\\vec{i}+y_0\\vec{j}$. Ta viết $\\vec{u}=(x_0;y_0)$ hay $\\vec{u}(x_0;y_0)$.",
        "Tọa độ của điểm: Điểm M có tọa độ $(x;y)$ khi và chỉ khi $\\vec{OM}=(x;y)$. Khi đó độ dài vectơ $\\vec{OM}$ là $|\\vec{OM}|=\\sqrt{x^2+y^2}$.",
        "Biểu thức tọa độ các phép toán vectơ: Cho $\\vec{u}=(x;y)$ và $\\vec{v}=(x';y')$, ta có $\\vec{u}+\\vec{v}=(x+x';y+y')$; $\\vec{u}-\\vec{v}=(x-x';y-y')$; $k\\vec{u}=(kx;ky)$ ($k\\in\\mathbb{R}$).",
        "Hai vectơ $\\vec{v}(x';y')$ và $\\vec{u}(x;y)\\ne\\vec{0}$ cùng phương khi và chỉ khi tồn tại số thực k sao cho $x'=kx$ và $y'=ky$.",
        "Với hai điểm $M(x;y)$ và $N(x';y')$, ta có $\\vec{MN}=(x'-x;y'-y)$ và khoảng cách $MN=|\\vec{MN}|=\\sqrt{(x'-x)^2+(y'-y)^2}$."
      ],
      formulas: [
        "\\vec{u} = x_0\\vec{i} + y_0\\vec{j} \\iff \\vec{u} = (x_0; y_0)",
        "\\vec{u}(x; y) = \\vec{v}(x'; y') \\iff \\left\\{\\begin{matrix} x = x' \\\\ y = y' \\end{matrix}\\right.",
        "\\vec{u} + \\vec{v} = (x + x'; y + y')",
        "\\vec{u} - \\vec{v} = (x - x'; y - y')",
        "k\\vec{u} = (kx; ky)",
        "\\vec{MN} = (x_N - x_M; y_N - y_M)",
        "|\\vec{u}| = \\sqrt{x^2 + y^2}",
        "MN = \\sqrt{(x_N - x_M)^2 + (y_N - y_M)^2}"
      ],
      explanation: "Bài học đưa hệ trục tọa độ Oxy vào mặt phẳng hình học, giúp chuyển đổi các khái niệm và phép toán vectơ trừu tượng sang các phép tính đại số trên cặp số tọa độ của điểm và vectơ.",
      examples: [
        {
          question: "Trong mặt phẳng tọa độ Oxy, cho điểm $A(1;2)$ và $B(-2;3)$. Tìm tọa độ của vectơ $\\vec{AB}$ và tính độ dài đoạn thẳng AB.",
          solution: "Ta có tọa độ vectơ $\\vec{AB}=(-2-1;3-2)=(-3;1)$. Độ dài đoạn thẳng $AB=|\\vec{AB}|=\\sqrt{(-3)^2+1^2}=\\sqrt{10}$."
        },
        {
          question: "Cho hai vectơ $\\vec{u}=(2;-1)$ và $\\vec{v}=(-3;4)$. Tìm tọa độ của vectơ $\\vec{w}=2\\vec{u}-\\vec{v}$.",
          solution: "Ta có $2\\vec{u}=(4;-2)$. Suy ra $\\vec{w}=2\\vec{u}-\\vec{v}=(4-(-3);-2-4)=(7;-6)$."
        }
      ],
      practiceTopic: "c04_t10",
      difficulty: "hard",
      xpReward: 60,
      estimatedTime: 25
    },
    {
      id: "c04_l11",
      chapterId: "chapter_04",
      order: 11,
      title: "Tích vô hướng của hai vectơ",
      objectives: [
        "Nhận biết được định nghĩa góc giữa hai vectơ và tích vô hướng của hai vectơ.",
        "Hiểu và vận dụng được biểu thức tọa độ và các tính chất của tích vô hướng.",
        "Vận dụng được tích vô hướng để tính góc giữa hai vectơ, chứng minh hai vectơ vuông góc và giải quyết một số bài toán hình học, vật lí."
      ],
      keyPoints: [
        "Cho hai vectơ $\\vec{u}$ và $\\vec{v}$ khác $\\vec{0}$. Từ điểm A tùy ý vẽ $\\vec{AB}=\\vec{u}$ và $\\vec{AC}=\\vec{v}$, khi đó số đo góc BAC được gọi là góc giữa hai vectơ $\\vec{u}$ và $\\vec{v}$, kí hiệu $(\\vec{u},\\vec{v})$ với $0^\\circ\\le(\\vec{u},\\vec{v})\\le180^\\circ$.",
        "Tích vô hướng của hai vectơ khác vectơ-không $\\vec{u}$ và $\\vec{v}$ là một số, kí hiệu $\\vec{u}\\cdot\\vec{v}$, được xác định bởi công thức $\\vec{u}\\cdot\\vec{v}=|\\vec{u}|\\cdot|\\vec{v}|\\cdot\\cos(\\vec{u},\\vec{v})$. Nếu ít nhất một trong hai vectơ bằng $\\vec{0}$ thì $\\vec{u}\\cdot\\vec{v}=0$.",
        "Hai vectơ $\\vec{u}$ và $\\vec{v}$ vuông góc với nhau ($\\vec{u}\\perp\\vec{v}$) khi và chỉ khi $\\vec{u}\\cdot\\vec{v}=0$.",
        "Bình phương vô hướng của vectơ $\\vec{u}$ bằng bình phương độ dài của vectơ đó: $\\vec{u}^2=|\\vec{u}|^2$.",
        "Trong mặt phẳng tọa độ Oxy, tích vô hướng của hai vectơ $\\vec{u}=(x;y)$ và $\\vec{v}=(x';y')$ được tính theo công thức $\\vec{u}\\cdot\\vec{v}=xx'+yy'$."
      ],
      formulas: [
        "\\vec{u} \\cdot \\vec{v} = |\\vec{u}| \\cdot |\\vec{v}| \\cdot \\cos(\\vec{u}, \\vec{v})",
        "\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0",
        "\\vec{u}^2 = |\\vec{u}|^2",
        "\\vec{u} \\cdot \\vec{v} = xx' + yy' \\quad (\\text{với } \\vec{u} = (x; y), \\vec{v} = (x'; y'))",
        "\\vec{u} \\perp \\vec{v} \\iff xx' + yy' = 0",
        "\\cos(\\vec{u}, \\vec{v}) = \\frac{\\vec{u} \\cdot \\vec{v}}{|\\vec{u}| \\cdot |\\vec{v}|} = \\frac{xx' + yy'}{\\sqrt{x^2 + y^2} \\cdot \\sqrt{x'^2 + y'^2}}"
      ],
      explanation: "Bài học trình bày khái niệm góc giữa hai vectơ và phép nhân vô hướng cho kết quả là một số thực, kết hợp giữa công thức hình học qua độ dài - góc và biểu thức tọa độ để giải quyết các bài toán về độ dài, góc và tính vuông góc.",
      examples: [
        {
          question: "Cho tam giác đều ABC có cạnh bằng 2 và đường cao AH. Tính các tích vô hướng $\\vec{AB}\\cdot\\vec{AC}$ và $\\vec{AH}\\cdot\\vec{BC}$.",
          solution: "Vì tam giác ABC đều nên $(\\vec{AB},\\vec{AC})=\\widehat{BAC}=60^\\circ$, suy ra $\\vec{AB}\\cdot\\vec{AC}=|\\vec{AB}|\\cdot|\\vec{AC}|\\cdot\\cos60^\\circ=2\\cdot2\\cdot\\frac{1}{2}=2$. Vì AH là đường cao nên $AH\\perp BC$, suy ra $(\\vec{AH},\\vec{BC})=90^\\circ$ và $\\vec{AH}\\cdot\\vec{BC}=|\\vec{AH}|\\cdot|\\vec{BC}|\\cdot\\cos90^\\circ=0$."
        },
        {
          question: "Trong mặt phẳng tọa độ Oxy, cho hai vectơ $\\vec{u}=(0;-5)$ và $\\vec{v}=(\\sqrt{3};1)$. Tính tích vô hướng $\\vec{u}\\cdot\\vec{v}$ và góc giữa hai vectơ đó.",
          solution: "Tích vô hướng $\\vec{u}\\cdot\\vec{v}=0\\cdot\\sqrt{3}+(-5)\\cdot1=-5$. Ta có $|\\vec{u}|=\\sqrt{0^2+(-5)^2}=5$ và $|\\vec{v}|=\\sqrt{(\\sqrt{3})^2+1^2}=2$. Suy ra $\\cos(\\vec{u},\\vec{v})=\\frac{-5}{5\\cdot2}=-\\frac{1}{2}$, do đó góc giữa hai vectơ $\\vec{u}$ và $\\vec{v}$ bằng $120^\\circ$."
        }
      ],
      practiceTopic: "c04_t11",
      difficulty: "hard",
      xpReward: 60,
      estimatedTime: 25
    }
  ],
  chapter_05: [
    {
      id: "c05_l12",
      chapterId: "chapter_05",
      order: 12,
      title: "Số gần đúng và sai số",
      objectives: [
        "Nhận biết được khái niệm số gần đúng, sai số tuyệt đối, độ chính xác của một số gần đúng và sai số tương đối.",
        "Biết cách xác định số quy tròn của một số gần đúng với độ chính xác cho trước.",
        "Vận dụng được kiến thức về số gần đúng và sai số để đánh giá độ chính xác của các phép đo đạc và tính toán trong thực tiễn."
      ],
      keyPoints: [
        "Trong nhiều trường hợp, ta không biết hoặc khó biết số đúng (kí hiệu $\\overline{a}$) mà chỉ tìm được giá trị khác xấp xỉ nó, gọi là số gần đúng (kí hiệu $a$).",
        "Sai số tuyệt đối của số gần đúng $a$ là $\\Delta_a=|\\overline{a}-a|$.",
        "Nếu $\\Delta_a\\le d$ thì $a-d\\le\\overline{a}\\le a+d$, ta nói $a$ là số gần đúng của $\\overline{a}$ với độ chính xác $d$ và quy ước viết gọn là $\\overline{a}=a\\pm d$.",
        "Sai số tương đối của số gần đúng $a$ là tỉ số giữa sai số tuyệt đối và $|a|$, kí hiệu $\\delta_a=\\frac{\\Delta_a}{|a|}$. Nếu $\\overline{a}=a\\pm d$ thì $\\delta_a\\le\\frac{d}{|a|}$; tỉ số này càng nhỏ thì chất lượng của phép đo đạc hay tính toán càng cao.",
        "Quy tắc làm tròn số gần đúng $a$ với độ chính xác $d$: Tìm hàng của chữ số khác 0 đầu tiên bên trái của $d$, rồi quy tròn số $a$ đến hàng gấp 10 lần hàng đó."
      ],
      formulas: [
        "\\Delta_a = |\\overline{a} - a|",
        "\\overline{a} = a \\pm d \\iff a - d \\le \\overline{a} \\le a + d",
        "\\delta_a = \\frac{\\Delta_a}{|a|}",
        "\\delta_a \\le \\frac{d}{|a|}"
      ],
      explanation: "Bài học mở đầu chương Các số đặc trưng của mẫu số liệu không ghép nhóm bằng việc phân biệt số đúng và số gần đúng, thiết lập công thức tính sai số tuyệt đối, sai số tương đối và quy tắc quy tròn số gần đúng theo độ chính xác cho trước.",
      examples: [
        {
          question: "Cho số đúng $\\overline{a}=\\frac{1}{3}$ và số gần đúng $a=0,33$. Hãy ước lượng sai số tuyệt đối và sai số tương đối của $a$.",
          solution: "Ta có $\\Delta_a=\\left|\\frac{1}{3}-0,33\\right|=\\frac{1}{300}\\approx0,00333$. Sai số tương đối là $\\delta_a=\\frac{\\Delta_a}{|a|}=\\frac{1}{300\\cdot0,33}=\\frac{1}{99}\\approx1,01\\%$."
        },
        {
          question: "Hãy viết số quy tròn của số gần đúng $a=15,318$ biết $\\overline{a}=15,318\\pm0,05$.",
          solution: "Độ chính xác $d=0,05$ có chữ số khác 0 đầu tiên bên trái nằm ở hàng phần trăm. Do đó ta quy tròn số $a=15,318$ đến hàng phần mười, được số quy tròn là $15,3$."
        }
      ],
      practiceTopic: "c05_t12",
      difficulty: "easy",
      xpReward: 20,
      estimatedTime: 25
    },
    {
      id: "c05_l13",
      chapterId: "chapter_05",
      order: 13,
      title: "Các số đặc trưng đo xu thế trung tâm",
      objectives: [
        "Tính được các số đặc trưng đo xu thế trung tâm của mẫu số liệu không ghép nhóm: số trung bình, trung vị, tứ phân vị, mốt.",
        "Giải thích được ý nghĩa và vai trò của các số đặc trưng đo xu thế trung tâm trong thực tiễn.",
        "Lựa chọn được số đặc trưng đo xu thế trung tâm phù hợp để đại diện cho mẫu số liệu trong từng tình huống cụ thể."
      ],
      keyPoints: [
        "Số trung bình cộng của mẫu số liệu $x_1,x_2,\\ldots,x_n$ là $\\overline{x}=\\frac{x_1+x_2+\\cdots+x_n}{n}$. Nếu mẫu cho dưới dạng bảng tần số thì $\\overline{x}=\\frac{m_1x_1+m_2x_2+\\cdots+m_kx_k}{n}$ với $n=m_1+m_2+\\cdots+m_k$.",
        "Trung vị $M_e$ là giá trị ở vị trí chính giữa của mẫu số liệu đã sắp xếp theo thứ tự không giảm: nếu cỡ mẫu $n=2k-1$ thì $M_e=X_k$; nếu $n=2k$ thì $M_e=\\frac{1}{2}(X_k+X_{k+1})$. Trung vị không bị ảnh hưởng bởi các giá trị bất thường.",
        "Tứ phân vị gồm ba giá trị $Q_1,Q_2,Q_3$ chia mẫu số liệu đã sắp xếp theo thứ tự từ nhỏ đến lớn thành bốn phần, mỗi phần đều chứa 25% giá trị ($Q_2$ là trung vị của mẫu, $Q_1$ là trung vị của nửa số liệu bên trái $Q_2$, $Q_3$ là trung vị của nửa số liệu bên phải $Q_2$).",
        "Mốt $M_o$ của mẫu số liệu là giá trị xuất hiện với tần số lớn nhất. Một mẫu số liệu có thể có một hoặc nhiều mốt."
      ],
      formulas: [
        "\\overline{x} = \\frac{x_1 + x_2 + ... + x_n}{n}",
        "\\overline{x} = \\frac{m_1x_1 + m_2x_2 + ... + m_kx_k}{n}",
        "M_e = X_k \\quad (\\text{với } n = 2k - 1)",
        "M_e = \\frac{1}{2}(X_k + X_{k+1}) \\quad (\\text{với } n = 2k)"
      ],
      explanation: "Bài học giới thiệu bốn số đặc trưng đo xu thế trung tâm của mẫu số liệu không ghép nhóm gồm số trung bình cộng, trung vị, tứ phân vị và mốt. Mỗi đại lượng phản ánh vị trí trung tâm và sự phân bố của dữ liệu theo cách riêng, giúp lựa chọn đại diện hợp lý ngay cả khi mẫu xuất hiện các giá trị bất thường.",
      examples: [
        {
          question: "Tìm số trung bình, trung vị và mốt của mẫu số liệu sau: 2; 3; 4; 3; 5; 3; 8.",
          solution: "Số trung bình là $\\overline{x}=\\frac{2+3+4+3+5+3+8}{7}=4$. Sắp xếp mẫu theo thứ tự không giảm: 2; 3; 3; 3; 4; 5; 8. Cỡ mẫu $n=7$ nên trung vị là số chính giữa $M_e=3$. Giá trị 3 xuất hiện 3 lần (nhiều nhất) nên mốt là $M_o=3$."
        },
        {
          question: "Tìm tứ phân vị của mẫu số liệu: 10; 13; 15; 2; 10; 19; 2; 5; 7.",
          solution: "Sắp xếp mẫu theo thứ tự không giảm: 2; 2; 5; 7; 10; 10; 13; 15; 19. Cỡ mẫu $n=9$ nên trung vị $Q_2=10$. Nửa số liệu bên trái $Q_2$ là 2; 2; 5; 7 có trung vị $Q_1=\\frac{2+5}{2}=3,5$. Nửa số liệu bên phải $Q_2$ là 10; 13; 15; 19 có trung vị $Q_3=\\frac{13+15}{2}=14$."
        }
      ],
      practiceTopic: "c05_t13",
      difficulty: "medium",
      xpReward: 40,
      estimatedTime: 25
    },
    {
      id: "c05_l14",
      chapterId: "chapter_05",
      order: 14,
      title: "Các số đặc trưng đo độ phân tán",
      objectives: [
        "Tính được các số đặc trưng đo độ phân tán của mẫu số liệu không ghép nhóm: khoảng biến thiên, khoảng tứ phân vị, phương sai, độ lệch chuẩn.",
        "Giải thích được ý nghĩa và vai trò của các số đặc trưng đo độ phân tán trong thực tiễn.",
        "Chỉ ra được những kết luận nhờ ý nghĩa của các số đặc trưng đo độ phân tán và nhận biết được giá trị bất thường bằng biểu đồ hộp."
      ],
      keyPoints: [
        "Khoảng biến thiên (hay biên độ) là hiệu giữa giá trị lớn nhất và giá trị nhỏ nhất của mẫu số liệu: $R=x_{\\max}-x_{\\min}$. Khoảng biến thiên dễ tính nhưng bỏ qua thông tin của các giá trị khác và bị ảnh hưởng bởi giá trị bất thường.",
        "Khoảng tứ phân vị (hay độ trải giữa) là hiệu giữa tứ phân vị thứ ba và tứ phân vị thứ nhất: $\\Delta_Q=Q_3-Q_1$. Khoảng tứ phân vị đo độ phân tán của 50% số liệu chính giữa và không bị ảnh hưởng bởi các giá trị bất thường.",
        "Phương sai $s^2$ là trung bình cộng của bình phương độ lệch từ mỗi giá trị trong mẫu đến số trung bình $\\overline{x}$; độ lệch chuẩn $s$ là căn bậc hai số học của phương sai ($s=\\sqrt{s^2}$) và có cùng đơn vị với số liệu ban đầu.",
        "Nếu phương sai và độ lệch chuẩn càng lớn thì các giá trị của mẫu số liệu càng phân tán (càng không đồng đều) quanh số trung bình.",
        "Trong biểu đồ hộp, một giá trị được xem là giá trị bất thường (ngoại lệ) nếu nó lớn hơn $Q_3+1,5\\Delta_Q$ hoặc nhỏ hơn $Q_1-1,5\\Delta_Q$."
      ],
      formulas: [
        "R = x_{\\max} - x_{\\min}",
        "\\Delta_Q = Q_3 - Q_1",
        "s^2 = \\frac{(x_1 - \\overline{x})^2 + (x_2 - \\overline{x})^2 + ... + (x_n - \\overline{x})^2}{n}",
        "s^2 = \\frac{m_1(x_1 - \\overline{x})^2 + m_2(x_2 - \\overline{x})^2 + ... + m_k(x_k - \\overline{x})^2}{n}",
        "s = \\sqrt{s^2}"
      ],
      explanation: "Bài học giới thiệu các số đặc trưng dùng để đo lường mức độ phân tán hay đồng đều của mẫu số liệu không ghép nhóm bao gồm khoảng biến thiên, khoảng tứ phân vị, phương sai và độ lệch chuẩn, đồng thời hướng dẫn cách phát hiện số liệu bất thường thông qua biểu đồ hộp.",
      examples: [
        {
          question: "Tìm khoảng biến thiên và khoảng tứ phân vị của mẫu số liệu: 10; 13; 15; 2; 10; 19; 2; 5; 7.",
          solution: "Sắp xếp mẫu số liệu theo thứ tự không giảm: 2; 2; 5; 7; 10; 10; 13; 15; 19. Giá trị nhỏ nhất là 2, giá trị lớn nhất là 19 nên khoảng biến thiên $R=19-2=17$. Ta có $Q_1=3,5$ và $Q_3=14$ nên khoảng tứ phân vị $\\Delta_Q=Q_3-Q_1=14-3,5=10,5$."
        },
        {
          question: "Tính phương sai và độ lệch chuẩn của mẫu số liệu: 2; 3; 4; 5; 6.",
          solution: "Số trung bình của mẫu số liệu là $\\overline{x}=\\frac{2+3+4+5+6}{5}=4$. Phương sai của mẫu là $s^2=\\frac{(2-4)^2+(3-4)^2+(4-4)^2+(5-4)^2+(6-4)^2}{5}=\\frac{4+1+0+1+4}{5}=2$. Độ lệch chuẩn là $s=\\sqrt{2}\\approx1,41$."
        }
      ],
      practiceTopic: "c05_t14",
      difficulty: "hard",
      xpReward: 60,
      estimatedTime: 25
    }
  ]
};

function readLocalContent(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.warn(`[ContentStorage] Không thể đọc ${key}; dùng dữ liệu mặc định.`, error);
    return fallback;
  }
}

function writeLocalContent(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`[ContentStorage] Không thể lưu ${key}.`, error);
    return false;
  }
}

// File du lieu la nguon chinh thuc; LocalStorage duoc dong bo nhu ban mirror.
window.MS_CHAPTERS = DEFAULT_MS_CHAPTERS;
window.MS_LESSONS = DEFAULT_MS_LESSONS;

writeLocalContent('mathsmart:v1:content:chapters', window.MS_CHAPTERS);
writeLocalContent('mathsmart:v1:content:lessons', window.MS_LESSONS);

window.MS_ChaptersUtils = {
  getAll: () => window.MS_CHAPTERS.slice(),
  getPublished: () => window.MS_CHAPTERS.filter(chapter => chapter.published !== false),
  getById: (chapterId) => window.MS_CHAPTERS.find(chapter => chapter.id === chapterId) || null
};

window.MS_LessonsUtils = {
  getByChapter: (chapterId) => window.MS_LESSONS[chapterId] || [],
  getLesson: (lessonId) => {
    for (const chapterId of Object.keys(window.MS_LESSONS)) {
      const lesson = window.MS_LESSONS[chapterId].find(item => item.id === lessonId);
      if (lesson) return lesson;
    }
    return null;
  },
  getAll: () => Object.values(window.MS_LESSONS).flat(),
  getPracticeTopic: (lessonId) => window.MS_LessonsUtils.getLesson(lessonId)?.practiceTopic || "",
  getTotalLessons: () => window.MS_LessonsUtils.getAll().length,
  getTotalXP: () => window.MS_LessonsUtils.getAll().reduce((sum, lesson) => sum + (lesson.xpReward || 0), 0),
  saveChapters: (chapters) => {
    window.MS_CHAPTERS = chapters;
    return writeLocalContent('mathsmart:v1:content:chapters', chapters);
  },
  saveLessons: (lessons) => {
    window.MS_LESSONS = lessons;
    return writeLocalContent('mathsmart:v1:content:lessons', lessons);
  },
  reload: () => {
    window.MS_CHAPTERS = readLocalContent('mathsmart:v1:content:chapters', DEFAULT_MS_CHAPTERS);
    window.MS_LESSONS = readLocalContent('mathsmart:v1:content:lessons', DEFAULT_MS_LESSONS);
  }
};
