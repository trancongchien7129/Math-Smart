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
      xpReward: 125,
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
      xpReward: 125,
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
      xpReward: 125,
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
      xpReward: 125,
      estimatedTime: 25
    }
  ],
  chapter_03: [],
  chapter_04: [],
  chapter_05: []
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
