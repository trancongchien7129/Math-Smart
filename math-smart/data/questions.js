/**
 * Math Smart - data/questions.js
 * Bo cau hoi theo tung chuong theo SPECC.
 * Du lieu chi duoc nhap sau khi chu du an cung cap tai lieu nguon.
 */

const DEFAULT_MS_QUESTIONS = {
  chapter_01: [
    {
      id: "c01_q001",
      chapterId: "chapter_01",
      level: 1,
      topic: "c01_t01",
      question: "Câu nào sau đây là một mệnh đề?",
      options: ["Hãy mở sách Toán trang 10.", "x + 1 = 5.", "Số 21 chia hết cho 3.", "Hôm nay trời đẹp quá!"],
      answer: 2,
      explanation: "Đây là câu khẳng định có thể xác định tính đúng sai; câu này đúng.",
      commonMistake: "Nhầm câu chứa biến chưa xác định với một mệnh đề."
    },
    {
      id: "c01_q002",
      chapterId: "chapter_01",
      level: 1,
      topic: "c01_t01",
      question: "Khi chưa biết giá trị của x, câu “x + 2 = 7” được gọi là gì?",
      options: ["Mệnh đề đúng", "Mệnh đề sai", "Mệnh đề chứa biến", "Câu hỏi"],
      answer: 2,
      explanation: "Tính đúng sai của câu phụ thuộc vào giá trị của x nên đây là mệnh đề chứa biến.",
      commonMistake: "Cho rằng mọi câu khẳng định có dạng toán học đều đã là mệnh đề."
    },
    {
      id: "c01_q003",
      chapterId: "chapter_01",
      level: 1,
      topic: "c01_t01",
      question: "Mệnh đề “5² = 25” có giá trị chân lý nào?",
      options: ["Đúng", "Sai", "Không xác định", "Không phải mệnh đề"],
      answer: 0,
      explanation: "Ta có 5² = 25 nên mệnh đề đã cho là đúng.",
      commonMistake: "Nhầm bình phương của 5 với 5 nhân 2."
    },
    {
      id: "c01_q004",
      chapterId: "chapter_01",
      level: 1,
      topic: "c01_t01",
      question: "Câu “Bạn đã làm bài tập chưa?” thuộc loại nào?",
      options: ["Mệnh đề đúng", "Mệnh đề sai", "Không phải mệnh đề", "Mệnh đề chứa biến"],
      answer: 2,
      explanation: "Đây là câu nghi vấn, không khẳng định một điều có thể xác định đúng hoặc sai.",
      commonMistake: "Cho rằng câu nào viết thành câu hoàn chỉnh cũng là mệnh đề."
    },
    {
      id: "c01_q005",
      chapterId: "chapter_01",
      level: 2,
      topic: "c01_t01",
      question: "Phủ định của mệnh đề “17 là số nguyên tố” là gì?",
      options: ["17 là hợp số.", "17 không phải là số nguyên tố.", "17 là số nguyên tố.", "17 không phải là số tự nhiên."],
      answer: 1,
      explanation: "Phủ định phải khẳng định rằng 17 không phải là số nguyên tố.",
      commonMistake: "Thay mệnh đề ban đầu bằng một khẳng định khác nhưng không phải phủ định trực tiếp."
    },
    {
      id: "c01_q006",
      chapterId: "chapter_01",
      level: 2,
      topic: "c01_t01",
      question: "Phủ định của mệnh đề “20 chia hết cho 4” là gì?",
      options: ["20 chia hết cho 5.", "20 không chia hết cho 4.", "20 không chia hết cho 5.", "20 là số lẻ."],
      answer: 1,
      explanation: "Phủ định của “20 chia hết cho 4” là “20 không chia hết cho 4”.",
      commonMistake: "Đưa ra một mệnh đề khác về 20 thay vì phủ định mệnh đề đã cho."
    },
    {
      id: "c01_q007",
      chapterId: "chapter_01",
      level: 2,
      topic: "c01_t01",
      question: "Cho P(n): “n² = 9”. Mệnh đề P(-3) có giá trị chân lý nào?",
      options: ["Đúng", "Sai", "Không xác định", "Không phải mệnh đề"],
      answer: 0,
      explanation: "Thay n = -3, ta có (-3)² = 9 nên P(-3) đúng.",
      commonMistake: "Tính (-3)² thành -9."
    },
    {
      id: "c01_q008",
      chapterId: "chapter_01",
      level: 2,
      topic: "c01_t01",
      question: "Khi n chưa được xác định, câu “n > 0” là gì?",
      options: ["Mệnh đề đúng", "Mệnh đề sai", "Mệnh đề chứa biến", "Mệnh đề tương đương"],
      answer: 2,
      explanation: "Chưa biết n nên chưa thể khẳng định câu này đúng hay sai.",
      commonMistake: "Tự ngầm chọn một giá trị cho biến khi đề chưa cho."
    },
    {
      id: "c01_q009",
      chapterId: "chapter_01",
      level: 3,
      topic: "c01_t01",
      question: "Xét mệnh đề: “Nếu 10 chia hết cho 5 thì 10 chia hết cho 2”. Mệnh đề này đúng hay sai?",
      options: ["Đúng", "Sai", "Không xác định", "Không phải mệnh đề kéo theo"],
      answer: 0,
      explanation: "Mệnh đề P và Q đều đúng, do đó mệnh đề kéo theo P ⇒ Q đúng.",
      commonMistake: "Đánh giá mệnh đề kéo theo chỉ dựa vào việc nó bắt đầu bằng từ “nếu”."
    },
    {
      id: "c01_q010",
      chapterId: "chapter_01",
      level: 3,
      topic: "c01_t01",
      question: "Mệnh đề “Nếu 14 là bội của 7 thì 14 là bội của 5” có giá trị chân lý nào?",
      options: ["Đúng", "Sai", "Vừa đúng vừa sai", "Không xác định"],
      answer: 1,
      explanation: "14 là bội của 7 nhưng không là bội của 5. Đây là trường hợp P đúng, Q sai nên P ⇒ Q sai.",
      commonMistake: "Cho rằng mệnh đề kéo theo đúng chỉ vì giả thiết đúng."
    },
    {
      id: "c01_q011",
      chapterId: "chapter_01",
      level: 3,
      topic: "c01_t01",
      question: "Mệnh đề đảo của “Nếu một số nguyên chia hết cho 8 thì số đó là số chẵn” là gì?",
      options: [
        "Nếu một số nguyên là số lẻ thì số đó chia hết cho 8.",
        "Nếu một số nguyên là số chẵn thì số đó chia hết cho 8.",
        "Nếu một số nguyên không chia hết cho 8 thì số đó là số lẻ.",
        "Một số nguyên chia hết cho 8 khi và chỉ khi số đó là số lẻ."
      ],
      answer: 1,
      explanation: "Mệnh đề đảo đổi vị trí giả thiết và kết luận: Q ⇒ P.",
      commonMistake: "Phủ định giả thiết hoặc kết luận thay vì đổi vị trí chúng."
    },
    {
      id: "c01_q012",
      chapterId: "chapter_01",
      level: 3,
      topic: "c01_t01",
      question: "Mệnh đề kéo theo P ⇒ Q sai trong trường hợp nào?",
      options: ["P đúng, Q đúng", "P sai, Q đúng", "P sai, Q sai", "P đúng, Q sai"],
      answer: 3,
      explanation: "Mệnh đề kéo theo chỉ sai khi P đúng và Q sai.",
      commonMistake: "Nhớ nhầm rằng P sai thì P ⇒ Q luôn sai."
    },
    {
      id: "c01_q013",
      chapterId: "chapter_01",
      level: 4,
      topic: "c01_t01",
      question: "Với n là số nguyên, mệnh đề “n chia hết cho 6 khi và chỉ khi n chia hết cho 2 và 3” có đúng không?",
      options: ["Đúng", "Sai", "Chỉ đúng khi n dương", "Không xác định"],
      answer: 0,
      explanation: "Một số nguyên chia hết cho 6 đúng khi và chỉ khi nó đồng thời chia hết cho 2 và 3.",
      commonMistake: "Chỉ kiểm tra một chiều kéo theo mà quên kiểm tra chiều ngược lại."
    },
    {
      id: "c01_q014",
      chapterId: "chapter_01",
      level: 4,
      topic: "c01_t01",
      question: "Phủ định của mệnh đề “$\\forall x\\in\\mathbb{R},\\ x^2\\ge 0$” là gì?",
      options: [
        "$\\forall x\\in\\mathbb{R},\\ x^2<0$",
        "$\\exists x\\in\\mathbb{R},\\ x^2<0$",
        "$\\exists x\\in\\mathbb{R},\\ x^2\\ge 0$",
        "$\\forall x\\in\\mathbb{R},\\ x^2\\le 0$"
      ],
      answer: 1,
      explanation: "Phủ định của mệnh đề “với mọi x, P(x)” là “tồn tại x sao cho không P(x)”.",
      commonMistake: "Giữ nguyên lượng từ ∀ khi lập mệnh đề phủ định."
    },
    {
      id: "c01_q015",
      chapterId: "chapter_01",
      level: 4,
      topic: "c01_t01",
      question: "Phủ định của “$\\exists n\\in\\mathbb{Z},\\ 2n+1=0$” là gì?",
      options: [
        "$\\exists n\\in\\mathbb{Z},\\ 2n+1\\ne 0$",
        "$\\forall n\\in\\mathbb{Z},\\ 2n+1=0$",
        "$\\forall n\\in\\mathbb{Z},\\ 2n+1\\ne 0$",
        "$\\exists n\\in\\mathbb{Z},\\ 2n+1>0$"
      ],
      answer: 2,
      explanation: "Phủ định của “tồn tại n sao cho P(n)” là “với mọi n, không P(n)”.",
      commonMistake: "Đổi lượng từ ∃ thành ∀ nhưng không phủ định mệnh đề bên trong."
    },
    {
      id: "c01_q016",
      chapterId: "chapter_01",
      level: 4,
      topic: "c01_t01",
      question: "Mệnh đề “$\\exists x\\in\\mathbb{R},\\ x^2+1=0$” đúng hay sai?",
      options: ["Đúng", "Sai", "Đúng với mọi x", "Không xác định"],
      answer: 1,
      explanation: "Với mọi số thực x, x² ≥ 0 nên x² + 1 ≥ 1; không thể bằng 0.",
      commonMistake: "Quên rằng bình phương của số thực luôn không âm."
    },
    {
      id: "c01_q017",
      chapterId: "chapter_01",
      level: 5,
      topic: "c01_t01",
      question: "Gọi P: “11 là số chẵn”, Q: “11 là số nguyên tố”. Mệnh đề P ⇒ Q có giá trị chân lý nào?",
      options: ["Đúng", "Sai", "Không xác định", "Không phải mệnh đề"],
      answer: 0,
      explanation: "P sai và Q đúng. Mệnh đề kéo theo chỉ sai khi P đúng và Q sai, nên P ⇒ Q đúng.",
      commonMistake: "Cho rằng mệnh đề kéo theo có giả thiết sai thì luôn sai."
    },
    {
      id: "c01_q018",
      chapterId: "chapter_01",
      level: 5,
      topic: "c01_t01",
      question: "Phủ định của “$\\forall x\\in\\mathbb{R},\\ x^2>4$” là gì?",
      options: [
        "$\\forall x\\in\\mathbb{R},\\ x^2\\le 4$",
        "$\\exists x\\in\\mathbb{R},\\ x^2\\le 4$",
        "$\\exists x\\in\\mathbb{R},\\ x^2>4$",
        "$\\forall x\\in\\mathbb{R},\\ x^2<4$"
      ],
      answer: 1,
      explanation: "Đổi ∀ thành ∃ và phủ định x² > 4 thành x² ≤ 4.",
      commonMistake: "Phủ định dấu > thành < thay vì ≤."
    },
    {
      id: "c01_q019",
      chapterId: "chapter_01",
      level: 5,
      topic: "c01_t01",
      question: "Với n là số nguyên, P: “n chia hết cho 4” và Q: “n là số chẵn”. Mệnh đề P ⇔ Q đúng hay sai?",
      options: ["Đúng vì P ⇒ Q đúng", "Sai vì Q ⇒ P không đúng", "Đúng vì Q ⇒ P đúng", "Không xác định"],
      answer: 1,
      explanation: "P ⇒ Q đúng nhưng Q ⇒ P sai, chẳng hạn n = 2. Vì vậy P và Q không tương đương.",
      commonMistake: "Kết luận P ⇔ Q đúng chỉ vì một trong hai chiều kéo theo đúng."
    },
    {
      id: "c01_q020",
      chapterId: "chapter_01",
      level: 5,
      topic: "c01_t01",
      question: "Với n là số nguyên, mệnh đề “n là số lẻ khi và chỉ khi n² là số lẻ” có đúng không?",
      options: [
        "Đúng",
        "Sai vì có số lẻ bình phương thành số chẵn",
        "Sai vì có số chẵn bình phương thành số lẻ",
        "Không xác định"
      ],
      answer: 0,
      explanation: "Nếu n lẻ thì n² lẻ; nếu n² lẻ thì n không thể chẵn, nên n lẻ. Cả hai chiều đều đúng.",
      commonMistake: "Chỉ kiểm tra một chiều của mệnh đề tương đương."
    },
    {
      id: "c01_q021",
      chapterId: "chapter_01",
      level: 1,
      topic: "c01_t02",
      question: "Cho A = {1, 3, 5, 7}. Ký hiệu nào cho biết 5 là phần tử của A?",
      options: ["5 ∈ A", "5 ∉ A", "A ∈ 5", "{5} ∉ A"],
      answer: 0,
      explanation: "Ký hiệu ∈ có nghĩa là “là phần tử của”, nên 5 ∈ A.",
      commonMistake: "Nhầm ký hiệu thuộc ∈ với ký hiệu tập con ⊂."
    },
    {
      id: "c01_q022",
      chapterId: "chapter_01",
      level: 1,
      topic: "c01_t02",
      question: "Biết $\\mathbb{N} = \\{0,1,2,\\ldots\\}$. Tập hợp các số tự nhiên chia hết cho 4 và nhỏ hơn 10 là gì?",
      options: ["{4, 8}", "{0, 4, 8}", "{0, 4, 8, 12}", "{1, 4, 8}"],
      answer: 1,
      explanation: "Các số tự nhiên chia hết cho 4 và nhỏ hơn 10 là 0, 4, 8.",
      commonMistake: "Bỏ sót số 0 hoặc lấy cả số không nhỏ hơn 10."
    },
    {
      id: "c01_q023",
      chapterId: "chapter_01",
      level: 1,
      topic: "c01_t02",
      question: "Tập hợp không chứa phần tử nào được gọi là gì?",
      options: ["Tập hợp con", "Tập hợp số thực", "Tập rỗng", "Tập hợp vô hạn"],
      answer: 2,
      explanation: "Tập hợp không có phần tử được gọi là tập rỗng, ký hiệu ∅.",
      commonMistake: "Nhầm tập rỗng với tập hợp có một phần tử là tập rỗng."
    },
    {
      id: "c01_q024",
      chapterId: "chapter_01",
      level: 1,
      topic: "c01_t02",
      question: "Cho X = {2, 4} và Y = {1, 2, 3, 4, 5}. Khẳng định nào đúng?",
      options: ["X ⊂ Y", "Y ⊂ X", "X = Y", "X ∩ Y = ∅"],
      answer: 0,
      explanation: "Mọi phần tử của X đều thuộc Y nên X là tập con của Y.",
      commonMistake: "Cho rằng tập con phải có cùng số phần tử với tập chứa nó."
    },
    {
      id: "c01_q025",
      chapterId: "chapter_01",
      level: 2,
      topic: "c01_t02",
      question: "Tập hợp S = {a, e, i, o, u} có bao nhiêu phần tử?",
      options: ["3", "4", "5", "6"],
      answer: 2,
      explanation: "S có năm phần tử khác nhau nên n(S) = 5.",
      commonMistake: "Đếm số ký hiệu hoặc dấu ngoặc thay vì đếm các phần tử."
    },
    {
      id: "c01_q026",
      chapterId: "chapter_01",
      level: 2,
      topic: "c01_t02",
      question: "Mối quan hệ nào giữa các tập hợp số là đúng?",
      options: [
        "$\\mathbb{Z} \\subset \\mathbb{N} \\subset \\mathbb{Q} \\subset \\mathbb{R}$",
        "$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$",
        "$\\mathbb{N} \\subset \\mathbb{Q} \\subset \\mathbb{Z} \\subset \\mathbb{R}$",
        "$\\mathbb{R} \\subset \\mathbb{Q} \\subset \\mathbb{Z} \\subset \\mathbb{N}$"
      ],
      answer: 1,
      explanation: "Mọi số tự nhiên là số nguyên, mọi số nguyên là số hữu tỉ, và mọi số hữu tỉ là số thực.",
      commonMistake: "Đảo chiều quan hệ bao hàm giữa các tập hợp số."
    },
    {
      id: "c01_q027",
      chapterId: "chapter_01",
      level: 2,
      topic: "c01_t02",
      question: "Số $-\\sqrt{2}$ thuộc tập hợp số nào sau đây?",
      options: ["$\\mathbb{N}$", "$\\mathbb{Z}$", "$\\mathbb{Q}$", "$\\mathbb{R}$"],
      answer: 3,
      explanation: "$-\\sqrt{2}$ là số vô tỉ, do đó là số thực nhưng không là số hữu tỉ.",
      commonMistake: "Cho rằng mọi số thực đều là số hữu tỉ."
    },
    {
      id: "c01_q028",
      chapterId: "chapter_01",
      level: 2,
      topic: "c01_t02",
      question: "Tập hợp các số thực x thỏa mãn $2 \\le x < 6$ được viết bằng khoảng nào?",
      options: ["$(2;6)$", "$[2;6]$", "$[2;6)$", "$(2;6]$"],
      answer: 2,
      explanation: "Đầu mút 2 được lấy nên dùng ngoặc vuông; 6 không được lấy nên dùng ngoặc tròn.",
      commonMistake: "Dùng ngoặc vuông cho đầu mút không được lấy."
    },
    {
      id: "c01_q029",
      chapterId: "chapter_01",
      level: 3,
      topic: "c01_t02",
      question: "Cho A = {1, 2, 5, 8} và B = {2, 3, 5, 7}. Tập hợp $A \\cap B$ là gì?",
      options: ["{1, 3, 7, 8}", "{2, 5}", "{1, 2, 3, 5, 7, 8}", "∅"],
      answer: 1,
      explanation: "Giao gồm các phần tử thuộc đồng thời A và B: 2 và 5.",
      commonMistake: "Lấy các phần tử thuộc một trong hai tập thay vì cả hai."
    },
    {
      id: "c01_q030",
      chapterId: "chapter_01",
      level: 3,
      topic: "c01_t02",
      question: "Cho A = {0, 2, 4} và B = {2, 3, 4}. Tập hợp $A \\cup B$ là gì?",
      options: ["{2, 4}", "{0, 2, 3, 4}", "{0, 3}", "{0, 2, 2, 3, 4, 4}"],
      answer: 1,
      explanation: "Hợp gồm mọi phần tử thuộc A hoặc B, mỗi phần tử chỉ liệt kê một lần.",
      commonMistake: "Lặp lại phần tử chung khi viết hợp."
    },
    {
      id: "c01_q031",
      chapterId: "chapter_01",
      level: 3,
      topic: "c01_t02",
      question: "Cho A = {1, 2, 3, 5} và B = {2, 4, 5}. Tập hợp $A \\setminus B$ là gì?",
      options: ["{2, 5}", "{1, 3}", "{1, 3, 4}", "{4}"],
      answer: 1,
      explanation: "$A \\setminus B$ gồm phần tử thuộc A nhưng không thuộc B, tức là 1 và 3.",
      commonMistake: "Đảo thứ tự hai tập khi tính hiệu."
    },
    {
      id: "c01_q032",
      chapterId: "chapter_01",
      level: 3,
      topic: "c01_t02",
      question: "Tính $[1;5) \\cap (3;7]$.",
      options: ["$[1;7]$", "$(3;5)$", "$[3;5]$", "$(1;7)$"],
      answer: 1,
      explanation: "Các số chung lớn hơn 3 và nhỏ hơn 5 tạo thành khoảng (3;5).",
      commonMistake: "Lấy 3 hoặc 5 dù chúng không đồng thời thuộc cả hai khoảng."
    },
    {
      id: "c01_q033",
      chapterId: "chapter_01",
      level: 4,
      topic: "c01_t02",
      question: "Biết $\\mathbb{N} = \\{0,1,2,\\ldots\\}$. Tập $A = \\{n \\in \\mathbb{N} \\mid n \\text{ chia hết cho } 3,\\ n < 13\\}$ có bao nhiêu phần tử?",
      options: ["4", "5", "6", "7"],
      answer: 1,
      explanation: "Các phần tử là 0, 3, 6, 9, 12 nên A có 5 phần tử.",
      commonMistake: "Bỏ sót 0 khi liệt kê số tự nhiên hoặc tính cả 15."
    },
    {
      id: "c01_q034",
      chapterId: "chapter_01",
      level: 4,
      topic: "c01_t02",
      question: "Cho T = {-1, 2} và S = {-1, 0, 2, 4}. Khẳng định nào đúng?",
      options: ["T ⊂ S", "S ⊂ T", "T = S", "T ∩ S = ∅"],
      answer: 0,
      explanation: "Cả -1 và 2 đều thuộc S nên T là tập con của S.",
      commonMistake: "Nhầm quan hệ tập con với quan hệ hai tập bằng nhau."
    },
    {
      id: "c01_q035",
      chapterId: "chapter_01",
      level: 4,
      topic: "c01_t02",
      question: "Cho U = {1, 2, 3, 4, 5, 6, 7, 8} và A = {2, 4, 6, 8}. Phần bù của A trong U là gì?",
      options: ["{2, 4, 6, 8}", "{1, 3, 5, 7}", "{1, 2, 3, 4}", "∅"],
      answer: 1,
      explanation: "Phần bù gồm các phần tử thuộc U nhưng không thuộc A.",
      commonMistake: "Lấy phần tử của A thay vì các phần tử ngoài A nhưng còn trong U."
    },
    {
      id: "c01_q036",
      chapterId: "chapter_01",
      level: 4,
      topic: "c01_t02",
      question: "Tính $(-\\infty;2] \\cup (1;+\\infty)$.",
      options: ["$(1;2]$", "$(-\\infty;+\\infty)$", "$(-\\infty;2]$", "$(1;+\\infty)$"],
      answer: 1,
      explanation: "Hai khoảng chồng lên nhau và bao phủ mọi số thực nên hợp là $\\mathbb{R}$.",
      commonMistake: "Chỉ lấy phần giao nhau thay vì hợp của hai khoảng."
    },
    {
      id: "c01_q037",
      chapterId: "chapter_01",
      level: 5,
      topic: "c01_t02",
      question: "Cho A = {1, 2, 3, 6} và B = {2, 4, 6}. Tập hợp $(A \\cup B) \\setminus (A \\cap B)$ là gì?",
      options: ["{2, 6}", "{1, 3, 4}", "{1, 2, 3, 4, 6}", "{1, 3}"],
      answer: 1,
      explanation: "$A \\cup B = \\{1,2,3,4,6\\}$ và $A \\cap B = \\{2,6\\}$, nên hiệu là {1, 3, 4}.",
      commonMistake: "Tính hiệu trước khi xác định chính xác hợp và giao."
    },
    {
      id: "c01_q038",
      chapterId: "chapter_01",
      level: 5,
      topic: "c01_t02",
      question: "Cho A = $[-2;4)$ và B = $(1;6]$. Tập hợp $A \\setminus B$ là gì?",
      options: ["$[-2;1]$", "$[-2;1)$", "$(1;4)$", "$[-2;4)$"],
      answer: 0,
      explanation: "Các phần tử của A không thuộc B là các số từ -2 đến 1, kể cả hai đầu mút.",
      commonMistake: "Loại 1 dù 1 không thuộc B."
    },
    {
      id: "c01_q039",
      chapterId: "chapter_01",
      level: 5,
      topic: "c01_t02",
      question: "Trong $\\mathbb{R}$, phần bù của $[-1;3)$ là tập hợp nào?",
      options: ["$(-\\infty;-1] \\cup [3;+\\infty)$", "$(-\\infty;-1) \\cup [3;+\\infty)$", "$(-\\infty;-1) \\cup (3;+\\infty)$", "$[-1;3)$"],
      answer: 1,
      explanation: "-1 thuộc khoảng đã cho nên không thuộc phần bù; 3 không thuộc khoảng đã cho nên thuộc phần bù.",
      commonMistake: "Đảo nhầm dấu ngoặc tại hai đầu mút khi lấy phần bù."
    },
    {
      id: "c01_q040",
      chapterId: "chapter_01",
      level: 5,
      topic: "c01_t02",
      question: "Cho A = {1, 2, 3, 4, 5}, B = {2, 4, 6} và C = {1, 4, 6}. Tập hợp $(A \\cap B) \\cup C$ là gì?",
      options: ["{2, 4}", "{1, 2, 4, 6}", "{1, 2, 3, 4, 5, 6}", "{4, 6}"],
      answer: 1,
      explanation: "$A \\cap B = \\{2,4\\}$; hợp với C thu được {1, 2, 4, 6}.",
      commonMistake: "Tính hợp trước giao mà không tuân theo ngoặc."
    }
  ],
  chapter_02: [],
  chapter_03: [],
  chapter_04: [],
  chapter_05: []
};

function readLocalQuestions() {
  try {
    const raw = localStorage.getItem('mathsmart:v1:content:questions');
    return raw ? JSON.parse(raw) : DEFAULT_MS_QUESTIONS;
  } catch (error) {
    console.warn('[ContentStorage] Không thể đọc câu hỏi; dùng dữ liệu mặc định.', error);
    return DEFAULT_MS_QUESTIONS;
  }
}

function writeLocalQuestions(questions) {
  try {
    localStorage.setItem('mathsmart:v1:content:questions', JSON.stringify(questions));
    return true;
  } catch (error) {
    console.error('[ContentStorage] Không thể lưu câu hỏi.', error);
    return false;
  }
}

// File du lieu la nguon chinh thuc; LocalStorage duoc dong bo nhu ban mirror.
window.MS_QUESTIONS = DEFAULT_MS_QUESTIONS;
writeLocalQuestions(window.MS_QUESTIONS);

window.MS_QuestionsUtils = {
  getAll: () => Object.values(window.MS_QUESTIONS).flat(),
  getByChapter: (chapterId) => window.MS_QUESTIONS[chapterId] || [],
  getByChapterAndLevel: (chapterId, level) =>
    window.MS_QuestionsUtils.getByChapter(chapterId).filter(question => question.level === level),
  getRandomByChapterAndLevel: (chapterId, level, count = 4) => {
    const questions = window.MS_QuestionsUtils.getByChapterAndLevel(chapterId, level);
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  },
  getQuestionById: (questionId) =>
    window.MS_QuestionsUtils.getAll().find(question => question.id === questionId) || null,
  getTotalQuestions: () => window.MS_QuestionsUtils.getAll().length,
  getQuestionsByLevel: (level) =>
    window.MS_QuestionsUtils.getAll().filter(question => question.level === level),
  saveQuestions: (questions) => {
    window.MS_QUESTIONS = questions;
    return writeLocalQuestions(questions);
  },
  reload: () => {
    window.MS_QUESTIONS = readLocalQuestions();
  }
};
