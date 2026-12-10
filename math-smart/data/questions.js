/**
 * Math Smart - data/questions.js
 * Bo cau hoi theo tung chuong, bo sung theo noi dung bai hoc khi duoc yeu cau.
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
  chapter_03: [
    {
      id: "c03_q001",
      chapterId: "chapter_03",
      level: 1,
      topic: "c03_t05",
      question: "Điểm $M\\left(-\\frac{1}{2};\\frac{\\sqrt{3}}{2}\\right)$ biểu diễn góc $\\alpha$ trên nửa đường tròn đơn vị. Giá trị $\\sin\\alpha$ bằng bao nhiêu?",
      options: ["$\\frac{\\sqrt{3}}{2}$", "$-\\frac{\\sqrt{3}}{2}$", "$-\\frac{1}{2}$", "$\\frac{1}{2}$"],
      answer: 0,
      explanation: "Theo định nghĩa, $\\sin\\alpha$ bằng tung độ của điểm biểu diễn góc. Tung độ ở đây là $\\frac{\\sqrt{3}}{2}$.",
      commonMistake: "Lấy hoành độ làm giá trị sin thay vì lấy tung độ."
    },
    {
      id: "c03_q002",
      chapterId: "chapter_03",
      level: 1,
      topic: "c03_t05",
      question: "Giá trị của $\\cos 135^\\circ$ là bao nhiêu?",
      options: ["$\\frac{\\sqrt{2}}{2}$", "$-\\frac{\\sqrt{2}}{2}$", "$0$", "$1$"],
      answer: 1,
      explanation: "$135^\\circ=180^\\circ-45^\\circ$, nên $\\cos135^\\circ=-\\cos45^\\circ=-\\frac{\\sqrt{2}}{2}$.",
      commonMistake: "Quên rằng cos của hai góc bù nhau trái dấu."
    },
    {
      id: "c03_q003",
      chapterId: "chapter_03",
      level: 1,
      topic: "c03_t05",
      question: "Giá trị $\\tan 90^\\circ$ có xác định không?",
      options: ["Có, bằng $0$", "Có, bằng $1$", "Không xác định", "Có, bằng $\\sqrt{3}$"],
      answer: 2,
      explanation: "$\\tan\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}$ chỉ xác định khi $\\cos\\alpha\\ne0$. Mà $\\cos90^\\circ=0$.",
      commonMistake: "Cho rằng tan xác định tại mọi góc từ $0^\\circ$ đến $180^\\circ$."
    },
    {
      id: "c03_q004",
      chapterId: "chapter_03",
      level: 1,
      topic: "c03_t05",
      question: "Giá trị của $\\sin 150^\\circ$ bằng bao nhiêu?",
      options: ["$\\frac{\\sqrt{3}}{2}$", "$-\\frac{1}{2}$", "$\\frac{1}{2}$", "$1$"],
      answer: 2,
      explanation: "$150^\\circ=180^\\circ-30^\\circ$ nên $\\sin150^\\circ=\\sin30^\\circ=\\frac{1}{2}$.",
      commonMistake: "Đổi dấu sin khi chuyển sang góc bù."
    },
    {
      id: "c03_q005",
      chapterId: "chapter_03",
      level: 2,
      topic: "c03_t05",
      question: "Cho $\\alpha=60^\\circ$. Giá trị $\\cos(180^\\circ-\\alpha)$ là bao nhiêu?",
      options: ["$\\frac{1}{2}$", "$-\\frac{1}{2}$", "$\\frac{\\sqrt{3}}{2}$", "$-\\frac{\\sqrt{3}}{2}$"],
      answer: 1,
      explanation: "$\\cos(180^\\circ-\\alpha)=-\\cos\\alpha$, do đó $\\cos120^\\circ=-\\cos60^\\circ=-\\frac{1}{2}$.",
      commonMistake: "Dùng quy tắc giữ nguyên dấu của sin cho cos."
    },
    {
      id: "c03_q006",
      chapterId: "chapter_03",
      level: 2,
      topic: "c03_t05",
      question: "Giá trị của $\\tan 120^\\circ$ là bao nhiêu?",
      options: ["$\\sqrt{3}$", "$-\\sqrt{3}$", "$-\\frac{\\sqrt{3}}{3}$", "$\\frac{\\sqrt{3}}{3}$"],
      answer: 1,
      explanation: "$120^\\circ=180^\\circ-60^\\circ$, nên $\\tan120^\\circ=-\\tan60^\\circ=-\\sqrt{3}$.",
      commonMistake: "Quên đổi dấu tan khi lấy góc bù."
    },
    {
      id: "c03_q007",
      chapterId: "chapter_03",
      level: 2,
      topic: "c03_t05",
      question: "Giá trị của $\\cot 150^\\circ$ là bao nhiêu?",
      options: ["$-\\frac{\\sqrt{3}}{3}$", "$\\sqrt{3}$", "$-\\sqrt{3}$", "$\\frac{\\sqrt{3}}{3}$"],
      answer: 2,
      explanation: "$150^\\circ=180^\\circ-30^\\circ$, nên $\\cot150^\\circ=-\\cot30^\\circ=-\\sqrt{3}$.",
      commonMistake: "Nhầm $\\cot30^\\circ$ với $\\frac{\\sqrt{3}}{3}$ hoặc không đổi dấu."
    },
    {
      id: "c03_q008",
      chapterId: "chapter_03",
      level: 2,
      topic: "c03_t05",
      question: "Đẳng thức nào sau đây đúng với hai góc bù nhau $\\alpha$ và $180^\\circ-\\alpha$?",
      options: [
        "$\\sin(180^\\circ-\\alpha)=-\\sin\\alpha$",
        "$\\cos(180^\\circ-\\alpha)=\\cos\\alpha$",
        "$\\tan(180^\\circ-\\alpha)=\\tan\\alpha$",
        "$\\sin(180^\\circ-\\alpha)=\\sin\\alpha$"
      ],
      answer: 3,
      explanation: "Sin của hai góc bù nhau bằng nhau: $\\sin(180^\\circ-\\alpha)=\\sin\\alpha$.",
      commonMistake: "Nhầm quy tắc dấu của sin với quy tắc dấu của cos và tan."
    },
    {
      id: "c03_q009",
      chapterId: "chapter_03",
      level: 3,
      topic: "c03_t05",
      question: "Tính $\\sin120^\\circ+\\cos120^\\circ$.",
      options: [
        "$\\frac{\\sqrt{3}-1}{2}$",
        "$\\frac{\\sqrt{3}+1}{2}$",
        "$\\frac{1-\\sqrt{3}}{2}$",
        "$0$"
      ],
      answer: 0,
      explanation: "$\\sin120^\\circ=\\frac{\\sqrt{3}}{2}$ và $\\cos120^\\circ=-\\frac{1}{2}$, nên tổng bằng $\\frac{\\sqrt{3}-1}{2}$.",
      commonMistake: "Lấy cos 120° dương hoặc cộng sai dấu."
    },
    {
      id: "c03_q010",
      chapterId: "chapter_03",
      level: 3,
      topic: "c03_t05",
      question: "Biết $\\alpha$ là góc nhọn và $\\sin\\alpha=\\frac{3}{5}$. Giá trị $\\cos\\alpha$ bằng bao nhiêu?",
      options: ["$\\frac{3}{5}$", "$\\frac{4}{5}$", "$-\\frac{4}{5}$", "$\\frac{5}{4}$"],
      answer: 1,
      explanation: "$\\sin^2\\alpha+\\cos^2\\alpha=1$ nên $\\cos^2\\alpha=1-\\frac{9}{25}=\\frac{16}{25}$. Vì $\\alpha$ nhọn, $\\cos\\alpha>0$, do đó $\\cos\\alpha=\\frac{4}{5}$.",
      commonMistake: "Không dùng điều kiện góc nhọn để chọn dấu dương của cos."
    },
    {
      id: "c03_q011",
      chapterId: "chapter_03",
      level: 3,
      topic: "c03_t05",
      question: "Tính $\\tan135^\\circ\\cdot\\cot135^\\circ$.",
      options: ["$-1$", "$0$", "$1$", "Không xác định"],
      answer: 2,
      explanation: "$\\tan135^\\circ=-1$ và $\\cot135^\\circ=-1$, nên tích bằng $1$.",
      commonMistake: "Chỉ đổi dấu một trong hai giá trị lượng giác của góc 135°."
    },
    {
      id: "c03_q012",
      chapterId: "chapter_03",
      level: 3,
      topic: "c03_t05",
      question: "Tính $A=\\sin30^\\circ\\cdot\\cos120^\\circ+\\cos60^\\circ\\cdot\\sin150^\\circ$.",
      options: ["$-\\frac{1}{2}$", "$0$", "$\\frac{1}{4}$", "$\\frac{1}{2}$"],
      answer: 1,
      explanation: "Thay các giá trị lần lượt được $A=\\frac{1}{2}\\cdot(-\\frac{1}{2})+\\frac{1}{2}\\cdot\\frac{1}{2}=-\\frac{1}{4}+\\frac{1}{4}=0$.",
      commonMistake: "Bỏ qua dấu âm của $\\cos120^\\circ$."
    },
    {
      id: "c03_q013",
      chapterId: "chapter_03",
      level: 4,
      topic: "c03_t05",
      question: "Giá trị của $\\tan150^\\circ$ là bao nhiêu?",
      options: ["$\\frac{\\sqrt{3}}{3}$", "$-\\frac{\\sqrt{3}}{3}$", "$\\sqrt{3}$", "$-\\sqrt{3}$"],
      answer: 1,
      explanation: "$150^\\circ=180^\\circ-30^\\circ$, nên $\\tan150^\\circ=-\\tan30^\\circ=-\\frac{\\sqrt{3}}{3}$.",
      commonMistake: "Nhớ sai giá trị $\\tan30^\\circ$ hoặc bỏ dấu âm của góc bù."
    },
    {
      id: "c03_q014",
      chapterId: "chapter_03",
      level: 4,
      topic: "c03_t05",
      question: "Góc $\\alpha$ thuộc $[0^\\circ;180^\\circ]$ và $\\cos\\alpha=-\\frac{1}{2}$. Khi đó $\\alpha$ bằng bao nhiêu?",
      options: ["$60^\\circ$", "$120^\\circ$", "$135^\\circ$", "$150^\\circ$"],
      answer: 1,
      explanation: "Trong khoảng từ $0^\\circ$ đến $180^\\circ$, cos bằng $-\\frac{1}{2}$ tại góc $120^\\circ$.",
      commonMistake: "Chọn góc 60° mà không xét dấu âm của cos ở góc tù."
    },
    {
      id: "c03_q015",
      chapterId: "chapter_03",
      level: 4,
      topic: "c03_t05",
      question: "Cho $0^\\circ\\le\\alpha\\le180^\\circ$, $\\alpha\\ne90^\\circ$ và $\\tan\\alpha=\\sqrt{3}$. Góc $\\alpha$ là bao nhiêu?",
      options: ["$30^\\circ$", "$60^\\circ$", "$120^\\circ$", "$150^\\circ$"],
      answer: 1,
      explanation: "Trong khoảng đã cho, tan dương ở góc nhọn; $\\tan60^\\circ=\\sqrt{3}$ nên $\\alpha=60^\\circ$.",
      commonMistake: "Chọn góc tù dù tan của góc tù trong khoảng này âm."
    },
    {
      id: "c03_q016",
      chapterId: "chapter_03",
      level: 4,
      topic: "c03_t05",
      question: "Tính $\\sin^2 120^\\circ+\\cos^2 120^\\circ$.",
      options: ["$0$", "$\\frac{1}{2}$", "$1$", "$2$"],
      answer: 2,
      explanation: "Theo hệ thức cơ bản, $\\sin^2\\alpha+\\cos^2\\alpha=1$ với mọi góc; do đó biểu thức bằng $1$.",
      commonMistake: "Bình phương các giá trị rồi không cộng đủ hai số hạng."
    },
    {
      id: "c03_q017",
      chapterId: "chapter_03",
      level: 5,
      topic: "c03_t05",
      question: "Tính $1+\\tan^2 120^\\circ$.",
      options: ["$1$", "$2$", "$3$", "$4$"],
      answer: 3,
      explanation: "$\\tan120^\\circ=-\\sqrt{3}$, nên $1+\\tan^2 120^\\circ=1+3=4$.",
      commonMistake: "Bỏ dấu ngoặc trước khi bình phương hoặc cho rằng bình phương vẫn âm."
    },
    {
      id: "c03_q018",
      chapterId: "chapter_03",
      level: 5,
      topic: "c03_t05",
      question: "Cho $\\alpha$ là góc nhọn và $\\sin\\alpha=\\frac{3}{5}$. Tính $\\tan\\alpha+\\cot\\alpha$.",
      options: ["$\\frac{7}{12}$", "$\\frac{25}{12}$", "$\\frac{25}{7}$", "$1$"],
      answer: 1,
      explanation: "Vì $\\alpha$ nhọn nên $\\cos\\alpha=\\frac{4}{5}$. Suy ra $\\tan\\alpha=\\frac{3}{4}$ và $\\cot\\alpha=\\frac{4}{3}$, do đó tổng bằng $\\frac{25}{12}$.",
      commonMistake: "Đảo nhầm sin và cos khi tính tan hoặc cot."
    },
    {
      id: "c03_q019",
      chapterId: "chapter_03",
      level: 5,
      topic: "c03_t05",
      question: "Cho $90^\\circ<\\alpha<180^\\circ$ và $\\cos\\alpha=-\\frac{12}{13}$. Giá trị $\\tan\\alpha$ là bao nhiêu?",
      options: ["$-\\frac{5}{12}$", "$\\frac{5}{12}$", "$-\\frac{12}{5}$", "$\\frac{12}{5}$"],
      answer: 0,
      explanation: "Vì $\\alpha$ ở góc phần tư II nên sin dương. Từ $\\sin^2\\alpha=1-\\cos^2\\alpha=\\frac{25}{169}$ suy ra $\\sin\\alpha=\\frac{5}{13}$, vậy $\\tan\\alpha=\\frac{5/13}{-12/13}=-\\frac{5}{12}$.",
      commonMistake: "Chọn sin âm hoặc tan dương ở góc tù."
    },
    {
      id: "c03_q020",
      chapterId: "chapter_03",
      level: 5,
      topic: "c03_t05",
      question: "Cho $\\alpha$ là góc nhọn, $\\cos\\alpha=\\frac{3}{5}$ và $\\beta=180^\\circ-\\alpha$. Cặp $(\\sin\\beta;\\cos\\beta)$ bằng bao nhiêu?",
      options: [
        "$(\\frac{4}{5};-\\frac{3}{5})$",
        "$(-\\frac{4}{5};\\frac{3}{5})$",
        "$(\\frac{3}{5};-\\frac{4}{5})$",
        "$(-\\frac{3}{5};\\frac{4}{5})$"
      ],
      answer: 0,
      explanation: "Do $\\alpha$ nhọn, $\\sin\\alpha=\\frac{4}{5}$. Với hai góc bù nhau, $\\sin\\beta=\\sin\\alpha=\\frac{4}{5}$ và $\\cos\\beta=-\\cos\\alpha=-\\frac{3}{5}$.",
      commonMistake: "Đổi dấu cả sin và cos khi chuyển sang góc bù."
    },
    {
      id: "c03_q021",
      chapterId: "chapter_03",
      level: 1,
      topic: "c03_t06",
      question: "Trong tam giác ABC, cạnh $a=BC$ đối diện góc $A$. Đẳng thức nào là định lí Côsin cho cạnh $a$?",
      options: [
        "$a^2=b^2+c^2-2bc\\cos A$",
        "$a^2=b^2+c^2+2bc\\cos A$",
        "$a^2=b^2+c^2-2ab\\cos C$",
        "$a=b+c-2bc\\cos A$"
      ],
      answer: 0,
      explanation: "Định lí Côsin cho cạnh đối diện góc A là $a^2=b^2+c^2-2bc\\cos A$.",
      commonMistake: "Nhầm dấu trừ trong định lí Côsin thành dấu cộng."
    },
    {
      id: "c03_q022",
      chapterId: "chapter_03",
      level: 1,
      topic: "c03_t06",
      question: "Hệ quả định lí Côsin biểu diễn $\\cos B$ theo ba cạnh là công thức nào?",
      options: [
        "$\\cos B=\\frac{a^2+b^2-c^2}{2ab}$",
        "$\\cos B=\\frac{a^2+c^2-b^2}{2ab}$",
        "$\\cos B=\\frac{a^2+c^2-b^2}{2ac}$",
        "$\\cos B=\\frac{a^2+b^2+c^2}{2ac}$"
      ],
      answer: 2,
      explanation: "Vì cạnh b đối diện góc B, $\\cos B=\\frac{a^2+c^2-b^2}{2ac}$.",
      commonMistake: "Ghép sai cạnh đối diện với góc B khi áp dụng hệ quả định lí Côsin."
    },
    {
      id: "c03_q023",
      chapterId: "chapter_03",
      level: 1,
      topic: "c03_t06",
      question: "Diện tích tam giác ABC theo hai cạnh $b,c$ và góc xen giữa $A$ được tính bằng công thức nào?",
      options: ["$S=bc\\sin A$", "$S=\\frac{1}{2}bc\\sin A$", "$S=\\frac{1}{2}(b+c)\\sin A$", "$S=\\frac{bc}{2\\sin A}$"],
      answer: 1,
      explanation: "Diện tích theo hai cạnh kề và góc xen giữa là $S=\\frac{1}{2}bc\\sin A$.",
      commonMistake: "Quên hệ số $\\frac{1}{2}$ trong công thức diện tích."
    },
    {
      id: "c03_q024",
      chapterId: "chapter_03",
      level: 1,
      topic: "c03_t06",
      question: "Định lí Sin trong tam giác ABC có bán kính đường tròn ngoại tiếp $R$ là đẳng thức nào?",
      options: [
        "$\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}=R$",
        "$\\frac{a}{\\cos A}=\\frac{b}{\\cos B}=\\frac{c}{\\cos C}=2R$",
        "$\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}=2R$",
        "$a\\sin A=b\\sin B=c\\sin C=2R$"
      ],
      answer: 2,
      explanation: "Định lí Sin phát biểu $\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}=2R$.",
      commonMistake: "Quên hệ số 2 hoặc dùng cos thay cho sin."
    },
    {
      id: "c03_q025",
      chapterId: "chapter_03",
      level: 2,
      topic: "c03_t06",
      question: "Tam giác ABC có $b=5$, $c=7$ và $A=60^\\circ$. Theo định lí Côsin, $a^2$ bằng bao nhiêu?",
      options: ["$39$", "$74$", "$109$", "$4$"],
      answer: 0,
      explanation: "$a^2=b^2+c^2-2bc\\cos A=25+49-70\\cdot\\frac{1}{2}=39$.",
      commonMistake: "Thay nhầm hệ số $2bc$ hoặc quên giá trị $\\cos60^\\circ=\\frac{1}{2}$."
    },
    {
      id: "c03_q026",
      chapterId: "chapter_03",
      level: 2,
      topic: "c03_t06",
      question: "Trong tam giác ABC, $a=6$ và $A=30^\\circ$. Bán kính đường tròn ngoại tiếp $R$ bằng bao nhiêu?",
      options: ["$3$", "$6$", "$12$", "$\\frac{1}{2}$"],
      answer: 1,
      explanation: "Theo định lí Sin, $2R=\\frac{a}{\\sin A}=\\frac{6}{1/2}=12$, nên $R=6$.",
      commonMistake: "Tính được $2R=12$ nhưng quên chia đôi để tìm R."
    },
    {
      id: "c03_q027",
      chapterId: "chapter_03",
      level: 2,
      topic: "c03_t06",
      question: "Tam giác có ba cạnh $3$, $4$, $5$. Diện tích tam giác bằng bao nhiêu?",
      options: ["$5$", "$6$", "$10$", "$12$"],
      answer: 1,
      explanation: "Nửa chu vi là $p=6$. Theo công thức Heron, $S=\\sqrt{6(6-3)(6-4)(6-5)}=\\sqrt{36}=6$.",
      commonMistake: "Áp dụng công thức Heron với nửa chu vi không chính xác."
    },
    {
      id: "c03_q028",
      chapterId: "chapter_03",
      level: 2,
      topic: "c03_t06",
      question: "Hai cạnh của một tam giác là $8$ cm và $5$ cm, góc xen giữa bằng $30^\\circ$. Diện tích tam giác bằng bao nhiêu?",
      options: ["$10\\text{ cm}^2$", "$20\\text{ cm}^2$", "$40\\text{ cm}^2$", "$\\frac{5}{2}\\text{ cm}^2$"],
      answer: 0,
      explanation: "$S=\\frac{1}{2}\\cdot8\\cdot5\\cdot\\sin30^\\circ=20\\cdot\\frac{1}{2}=10\\text{ cm}^2$.",
      commonMistake: "Dùng sai góc xen giữa hoặc bỏ hệ số $\\frac{1}{2}$."
    },
    {
      id: "c03_q029",
      chapterId: "chapter_03",
      level: 3,
      topic: "c03_t06",
      question: "Trong tam giác ABC, $b=5$, $c=6$ và $A=120^\\circ$. Tính $a^2$.",
      options: ["$31$", "$61$", "$91$", "$-29$"],
      answer: 2,
      explanation: "$a^2=b^2+c^2-2bc\\cos A=25+36-60\\cdot(-\\frac{1}{2})=91$.",
      commonMistake: "Không xét dấu âm của $\\cos120^\\circ$ khi thay vào định lí Côsin."
    },
    {
      id: "c03_q030",
      chapterId: "chapter_03",
      level: 3,
      topic: "c03_t06",
      question: "Tam giác ABC có $a=10$, $b=6$, $c=8$. Góc $A$ bằng bao nhiêu?",
      options: ["$30^\\circ$", "$60^\\circ$", "$90^\\circ$", "$120^\\circ$"],
      answer: 2,
      explanation: "$\\cos A=\\frac{b^2+c^2-a^2}{2bc}=\\frac{36+64-100}{96}=0$, nên $A=90^\\circ$.",
      commonMistake: "Nhận ra cos A bằng 0 nhưng không kết luận góc A vuông."
    },
    {
      id: "c03_q031",
      chapterId: "chapter_03",
      level: 3,
      topic: "c03_t06",
      question: "Tam giác ABC có ba cạnh $3$, $4$, $5$. Bán kính đường tròn nội tiếp $r$ bằng bao nhiêu?",
      options: ["$1$", "$2$", "$3$", "$6$"],
      answer: 0,
      explanation: "Diện tích tam giác là $S=6$ và nửa chu vi $p=6$. Vì $S=pr$, suy ra $r=\\frac{S}{p}=1$.",
      commonMistake: "Dùng chu vi thay cho nửa chu vi trong công thức $S=pr$."
    },
    {
      id: "c03_q032",
      chapterId: "chapter_03",
      level: 3,
      topic: "c03_t06",
      question: "Tính diện tích tam giác có các cạnh $13$, $14$, $15$.",
      options: ["$72$", "$84$", "$96$", "$108$"],
      answer: 1,
      explanation: "Nửa chu vi là $p=21$. Theo Heron, $S=\\sqrt{21(21-13)(21-14)(21-15)}=\\sqrt{7056}=84$.",
      commonMistake: "Dùng chu vi thay cho nửa chu vi p trong công thức Heron."
    },
    {
      id: "c03_q033",
      chapterId: "chapter_03",
      level: 4,
      topic: "c03_t06",
      question: "Tam giác ABC có $a=7$, $b=5$, $c=8$. Giá trị $\\cos B$ là bao nhiêu?",
      options: ["$\\frac{11}{14}$", "$\\frac{11}{16}$", "$\\frac{3}{4}$", "$\\frac{7}{10}$"],
      answer: 0,
      explanation: "$\\cos B=\\frac{c^2+a^2-b^2}{2ca}=\\frac{64+49-25}{2\\cdot8\\cdot7}=\\frac{88}{112}=\\frac{11}{14}$.",
      commonMistake: "Thay sai cạnh đối diện góc B vào hệ quả định lí Côsin."
    },
    {
      id: "c03_q034",
      chapterId: "chapter_03",
      level: 4,
      topic: "c03_t06",
      question: "Tam giác ABC có $b=6$, $c=8$ và $A=60^\\circ$. Diện tích tam giác bằng bao nhiêu?",
      options: ["$12$", "$12\\sqrt{3}$", "$24$", "$24\\sqrt{3}$"],
      answer: 1,
      explanation: "$S=\\frac{1}{2}bc\\sin A=\\frac{1}{2}\\cdot6\\cdot8\\cdot\\frac{\\sqrt{3}}{2}=12\\sqrt{3}$.",
      commonMistake: "Nhầm sin 60° với cos 60° hoặc bỏ hệ số trong công thức diện tích."
    },
    {
      id: "c03_q035",
      chapterId: "chapter_03",
      level: 4,
      topic: "c03_t06",
      question: "Trong tam giác ABC, $a=8$, $A=30^\\circ$ và $B=45^\\circ$. Cạnh $b$ bằng bao nhiêu?",
      options: ["$4\\sqrt{2}$", "$8\\sqrt{2}$", "$8$", "$16\\sqrt{2}$"],
      answer: 1,
      explanation: "Theo định lí Sin, $\\frac{b}{\\sin45^\\circ}=\\frac{8}{\\sin30^\\circ}$, nên $b=8\\cdot\\frac{\\sqrt{2}/2}{1/2}=8\\sqrt{2}$.",
      commonMistake: "Đảo tỉ số sin của hai góc khi dùng định lí Sin."
    },
    {
      id: "c03_q036",
      chapterId: "chapter_03",
      level: 4,
      topic: "c03_t06",
      question: "Tam giác có ba cạnh $7$, $8$, $9$. Bán kính đường tròn nội tiếp $r$ bằng bao nhiêu?",
      options: ["$\\frac{\\sqrt{5}}{2}$", "$\\sqrt{5}$", "$2\\sqrt{5}$", "$5$"],
      answer: 1,
      explanation: "Nửa chu vi $p=12$. Theo Heron, $S=\\sqrt{12\\cdot5\\cdot4\\cdot3}=12\\sqrt{5}$. Vì $S=pr$, ta có $r=\\frac{S}{p}=\\sqrt{5}$.",
      commonMistake: "Tính đúng diện tích nhưng dùng chu vi thay cho nửa chu vi để tìm r."
    },
    {
      id: "c03_q037",
      chapterId: "chapter_03",
      level: 5,
      topic: "c03_t06",
      question: "Tam giác ABC có $a=5$, $b=7$, $c=8$. Giá trị $\\cos A$ bằng bao nhiêu?",
      options: ["$\\frac{11}{14}$", "$\\frac{11}{16}$", "$\\frac{1}{2}$", "$\\frac{3}{4}$"],
      answer: 0,
      explanation: "$\\cos A=\\frac{b^2+c^2-a^2}{2bc}=\\frac{49+64-25}{2\\cdot7\\cdot8}=\\frac{88}{112}=\\frac{11}{14}$.",
      commonMistake: "Đặt nhầm cạnh a đối diện góc A ở tử số trong hệ quả định lí Côsin."
    },
    {
      id: "c03_q038",
      chapterId: "chapter_03",
      level: 5,
      topic: "c03_t06",
      question: "Tam giác ABC có $b=8$, $c=10$ và $A=60^\\circ$. Diện tích tam giác bằng bao nhiêu?",
      options: ["$10\\sqrt{3}$", "$20\\sqrt{3}$", "$40\\sqrt{3}$", "$20$"],
      answer: 1,
      explanation: "$S=\\frac{1}{2}bc\\sin A=\\frac{1}{2}\\cdot8\\cdot10\\cdot\\frac{\\sqrt{3}}{2}=20\\sqrt{3}$.",
      commonMistake: "Quên một trong hai hệ số $\\frac{1}{2}$ đến từ công thức diện tích và $\\sin60^\\circ$."
    },
    {
      id: "c03_q039",
      chapterId: "chapter_03",
      level: 5,
      topic: "c03_t06",
      question: "Trong tam giác ABC, $a=10$, $A=30^\\circ$ và $B=45^\\circ$. Tính cạnh $b$.",
      options: ["$5\\sqrt{2}$", "$10\\sqrt{2}$", "$10$", "$20\\sqrt{2}$"],
      answer: 1,
      explanation: "Theo định lí Sin, $b=a\\frac{\\sin B}{\\sin A}=10\\cdot\\frac{\\sqrt{2}/2}{1/2}=10\\sqrt{2}$.",
      commonMistake: "Dùng nhầm góc đối diện cạnh khi lập tỉ số trong định lí Sin."
    },
    {
      id: "c03_q040",
      chapterId: "chapter_03",
      level: 5,
      topic: "c03_t06",
      question: "Tam giác ABC có ba cạnh $13$, $14$, $15$. Bán kính đường tròn ngoại tiếp $R$ bằng bao nhiêu?",
      options: ["$\\frac{65}{8}$", "$\\frac{65}{4}$", "$\\frac{455}{8}$", "$\\frac{7}{2}$"],
      answer: 0,
      explanation: "Theo Heron, $S=84$. Do $S=\\frac{abc}{4R}$ nên $R=\\frac{13\\cdot14\\cdot15}{4\\cdot84}=\\frac{65}{8}$.",
      commonMistake: "Đảo công thức diện tích theo bán kính ngoại tiếp hoặc rút gọn phân số sai."
    }
  ],
  chapter_04: [
    {
      id: "c04_q001",
      chapterId: "chapter_04",
      level: 1,
      topic: "c04_t07",
      question: "Vectơ được hiểu là gì?",
      options: [
        "Một đoạn thẳng đã chỉ rõ điểm đầu và điểm cuối",
        "Một đường thẳng không có điểm đầu, điểm cuối",
        "Một đoạn thẳng chỉ biết độ dài",
        "Khoảng cách giữa hai đường thẳng"
      ],
      answer: 0,
      explanation: "Vectơ là một đoạn thẳng có hướng, tức là đã chỉ rõ điểm đầu và điểm cuối.",
      commonMistake: "Chỉ xét đoạn thẳng và độ dài mà bỏ qua hướng của vectơ."
    },
    {
      id: "c04_q002",
      chapterId: "chapter_04",
      level: 1,
      topic: "c04_t07",
      question: "Nếu đoạn thẳng AB dài 5 cm thì độ dài vectơ $\\vec{AB}$ là bao nhiêu?",
      options: ["$0$ cm", "$5$ cm", "$10$ cm", "Không xác định"],
      answer: 1,
      explanation: "Độ dài vectơ bằng độ dài đoạn thẳng nối điểm đầu và điểm cuối, nên $|\\vec{AB}|=AB=5$ cm.",
      commonMistake: "Nhầm vectơ $\\vec{AB}$ với vectơ-không hoặc với hai lần độ dài AB."
    },
    {
      id: "c04_q003",
      chapterId: "chapter_04",
      level: 1,
      topic: "c04_t07",
      question: "Vectơ có điểm đầu và điểm cuối cùng là A được ký hiệu như thế nào?",
      options: ["$\\vec{AB}$", "$\\vec{0}$", "$\\vec{AA}$", "$|\\vec{A}|$"],
      answer: 2,
      explanation: "Vectơ có điểm đầu A và điểm cuối A được ký hiệu là $\\vec{AA}$, đây là một vectơ-không.",
      commonMistake: "Cho rằng vectơ-không không thể được ký hiệu bằng cách nêu điểm đầu và điểm cuối."
    },
    {
      id: "c04_q004",
      chapterId: "chapter_04",
      level: 1,
      topic: "c04_t07",
      question: "Giá của vectơ $\\vec{BC}$ là đường thẳng nào?",
      options: ["Đường thẳng đi qua B và song song với AC", "Đường thẳng BC", "Đường thẳng chỉ đi qua B", "Đường thẳng vuông góc với BC"],
      answer: 1,
      explanation: "Giá của vectơ là đường thẳng đi qua điểm đầu và điểm cuối, nên giá của $\\vec{BC}$ là đường thẳng BC.",
      commonMistake: "Nhầm giá của vectơ với một đường thẳng song song bất kỳ."
    },
    {
      id: "c04_q005",
      chapterId: "chapter_04",
      level: 2,
      topic: "c04_t07",
      question: "Hai vectơ được gọi là cùng phương khi nào?",
      options: [
        "Khi chúng có cùng độ dài",
        "Khi giá của chúng song song hoặc trùng nhau",
        "Khi chúng có cùng điểm đầu",
        "Khi chúng cùng hướng và khác độ dài"
      ],
      answer: 1,
      explanation: "Hai vectơ cùng phương khi giá của chúng song song hoặc trùng nhau.",
      commonMistake: "Đồng nhất hai vectơ cùng phương với hai vectơ bằng nhau."
    },
    {
      id: "c04_q006",
      chapterId: "chapter_04",
      level: 2,
      topic: "c04_t07",
      question: "Ba điểm A, B, C phân biệt thẳng hàng theo thứ tự A, B, C. Hai vectơ $\\vec{AB}$ và $\\vec{BC}$ có quan hệ hướng nào?",
      options: ["Cùng hướng", "Ngược hướng", "Vuông góc", "Không cùng phương"],
      answer: 0,
      explanation: "Vì B nằm giữa A và C nên cả $\\vec{AB}$ và $\\vec{BC}$ đều hướng từ trái sang phải theo đường thẳng đó.",
      commonMistake: "Nhầm việc có điểm đầu/cuối khác nhau với việc hai vectơ ngược hướng."
    },
    {
      id: "c04_q007",
      chapterId: "chapter_04",
      level: 2,
      topic: "c04_t07",
      question: "Độ dài của vectơ-không bằng bao nhiêu?",
      options: ["$-1$", "$0$", "$1$", "Không xác định"],
      answer: 1,
      explanation: "Vectơ-không có điểm đầu trùng điểm cuối nên độ dài bằng 0: $|\\vec{0}|=0$.",
      commonMistake: "Cho rằng mọi vectơ đều phải có độ dài dương."
    },
    {
      id: "c04_q008",
      chapterId: "chapter_04",
      level: 2,
      topic: "c04_t07",
      question: "Điều kiện nào xác định hai vectơ bằng nhau?",
      options: [
        "Cùng phương và cùng điểm đầu",
        "Cùng độ dài và cùng hướng",
        "Cùng độ dài và ngược hướng",
        "Cùng hướng, không cần xét độ dài"
      ],
      answer: 1,
      explanation: "Hai vectơ bằng nhau khi chúng có cùng độ dài và cùng hướng.",
      commonMistake: "Chỉ kiểm tra hướng hoặc chỉ kiểm tra độ dài mà thiếu điều kiện còn lại."
    },
    {
      id: "c04_q009",
      chapterId: "chapter_04",
      level: 3,
      topic: "c04_t07",
      question: "Cho hình bình hành ABCD. Cặp vectơ nào sau đây bằng nhau?",
      options: ["$\\vec{AB}=\\vec{CD}$", "$\\vec{AB}=\\vec{DC}$", "$\\vec{AB}=\\vec{BC}$", "$\\vec{AD}=\\vec{CD}$"],
      answer: 1,
      explanation: "Trong hình bình hành, AB song song và bằng DC, đồng thời hai vectơ $\\vec{AB}$ và $\\vec{DC}$ cùng hướng nên chúng bằng nhau.",
      commonMistake: "Dùng vectơ $\\vec{CD}$ thay cho $\\vec{DC}$, làm đảo ngược hướng."
    },
    {
      id: "c04_q010",
      chapterId: "chapter_04",
      level: 3,
      topic: "c04_t07",
      question: "Ba điểm A, B, C phân biệt thẳng hàng theo thứ tự A, B, C. Hai vectơ $\\vec{AB}$ và $\\vec{BC}$ có quan hệ phương, hướng nào?",
      options: ["Cùng hướng", "Ngược hướng", "Không cùng phương", "Vuông góc"],
      answer: 0,
      explanation: "Hai giá cùng nằm trên đường thẳng ABC và hai vectơ đều hướng theo chiều từ A đến C, nên chúng cùng hướng.",
      commonMistake: "Nhầm hai vectơ cùng phương với hai vectơ bắt buộc ngược hướng."
    },
    {
      id: "c04_q011",
      chapterId: "chapter_04",
      level: 3,
      topic: "c04_t07",
      question: "Bốn điểm A, B, C, D nằm theo thứ tự trên một đường thẳng và AB=CD. Cặp vectơ nào bằng nhau?",
      options: ["$\\vec{AB}=\\vec{DC}$", "$\\vec{AB}=\\vec{CD}$", "$\\vec{BA}=\\vec{CD}$", "$\\vec{AC}=\\vec{BD}$"],
      answer: 1,
      explanation: "Các vectơ $\\vec{AB}$ và $\\vec{CD}$ cùng hướng trên đường thẳng đã cho và có độ dài bằng nhau, nên $\\vec{AB}=\\vec{CD}$.",
      commonMistake: "Đảo hướng một trong hai vectơ dù chúng cùng hướng theo thứ tự điểm."
    },
    {
      id: "c04_q012",
      chapterId: "chapter_04",
      level: 3,
      topic: "c04_t07",
      question: "Tam giác ABC đều cạnh a. Độ dài vectơ $\\vec{CB}$ bằng bao nhiêu?",
      options: ["$0$", "$\\frac{a}{2}$", "$a$", "$2a$"],
      answer: 2,
      explanation: "Độ dài vectơ $\\vec{CB}$ bằng độ dài đoạn thẳng CB. Tam giác đều cạnh a nên $|\\vec{CB}|=CB=a$.",
      commonMistake: "Cho rằng đổi thứ tự điểm đầu, điểm cuối làm thay đổi độ dài vectơ."
    },
    {
      id: "c04_q013",
      chapterId: "chapter_04",
      level: 4,
      topic: "c04_t07",
      question: "Cho hình bình hành ABCD có AB=7 cm. Độ dài vectơ $\\vec{DC}$ bằng bao nhiêu?",
      options: ["$3.5$ cm", "$7$ cm", "$14$ cm", "Không xác định"],
      answer: 1,
      explanation: "Trong hình bình hành, hai cạnh đối AB và DC bằng nhau. Do đó $|\\vec{DC}|=DC=AB=7$ cm.",
      commonMistake: "Nhầm độ dài cạnh đối hoặc cho rằng hướng của vectơ làm thay đổi độ dài."
    },
    {
      id: "c04_q014",
      chapterId: "chapter_04",
      level: 4,
      topic: "c04_t07",
      question: "Cho hình bình hành ABCD. Đẳng thức vectơ nào đúng?",
      options: ["$\\vec{AD}=\\vec{BC}$", "$\\vec{AD}=\\vec{CB}$", "$\\vec{AB}=\\vec{CD}$", "$\\vec{DA}=\\vec{BC}$"],
      answer: 0,
      explanation: "Trong hình bình hành, AD song song, bằng và cùng hướng với BC, nên $\\vec{AD}=\\vec{BC}$.",
      commonMistake: "Chọn vectơ $\\vec{CB}$ thay vì $\\vec{BC}$, làm ngược hướng."
    },
    {
      id: "c04_q015",
      chapterId: "chapter_04",
      level: 4,
      topic: "c04_t07",
      question: "Hai vectơ $\\vec{u}$ và $\\vec{v}$ có cùng độ dài nhưng ngược hướng. Kết luận nào đúng?",
      options: [
        "Hai vectơ bằng nhau",
        "Hai vectơ cùng hướng",
        "Hai vectơ không bằng nhau",
        "Hai vectơ không cùng phương"
      ],
      answer: 2,
      explanation: "Hai vectơ bằng nhau phải cùng độ dài và cùng hướng. Ở đây chúng ngược hướng nên không bằng nhau.",
      commonMistake: "Chỉ dựa vào độ dài bằng nhau để kết luận hai vectơ bằng nhau."
    },
    {
      id: "c04_q016",
      chapterId: "chapter_04",
      level: 4,
      topic: "c04_t07",
      question: "Hai vectơ $\\vec{a}$ và $\\vec{b}$ cùng hướng, có độ dài lần lượt là 4 và 7. Chúng có bằng nhau không?",
      options: ["Có, vì cùng hướng", "Có, vì cùng phương", "Không, vì độ dài khác nhau", "Không, vì cùng hướng"],
      answer: 2,
      explanation: "Hai vectơ bằng nhau cần cùng hướng và cùng độ dài. Hai vectơ đã cho có độ dài khác nhau nên không bằng nhau.",
      commonMistake: "Cho rằng cùng hướng là điều kiện đủ để hai vectơ bằng nhau."
    },
    {
      id: "c04_q017",
      chapterId: "chapter_04",
      level: 5,
      topic: "c04_t07",
      question: "Cho hình bình hành ABCD có AB=8 cm. Khẳng định nào mô tả đúng vectơ $\\vec{AB}$ và $\\vec{DC}$?",
      options: [
        "Cùng độ dài, cùng hướng nên bằng nhau",
        "Cùng độ dài, ngược hướng nên bằng nhau",
        "Khác độ dài nhưng cùng hướng",
        "Cùng phương nhưng không thể xác định hướng"
      ],
      answer: 0,
      explanation: "Trong hình bình hành, AB=DC và các vectơ $\\vec{AB}$, $\\vec{DC}$ cùng hướng. Vì vậy chúng bằng nhau và đều có độ dài 8 cm.",
      commonMistake: "Nhầm $\\vec{DC}$ với $\\vec{CD}$ khi xác định hướng của cạnh đối."
    },
    {
      id: "c04_q018",
      chapterId: "chapter_04",
      level: 5,
      topic: "c04_t07",
      question: "Điểm D là trung điểm của đoạn BC. Hai vectơ nào chắc chắn bằng nhau?",
      options: ["$\\vec{BD}=\\vec{CD}$", "$\\vec{BD}=\\vec{DC}$", "$\\vec{DB}=\\vec{DC}$", "$\\vec{BC}=\\vec{DB}$"],
      answer: 1,
      explanation: "Vì D là trung điểm nên BD=DC. Hai vectơ $\\vec{BD}$ và $\\vec{DC}$ cùng nằm trên BC, cùng hướng từ B đến C và có độ dài bằng nhau.",
      commonMistake: "Không kiểm tra hướng của vectơ khi dùng tính chất hai đoạn thẳng bằng nhau."
    },
    {
      id: "c04_q019",
      chapterId: "chapter_04",
      level: 5,
      topic: "c04_t07",
      question: "Biết AB=CD và AB song song CD. Điều kiện bổ sung nào bảo đảm $\\vec{AB}=\\vec{CD}$?",
      options: ["$\\vec{AB}$ và $\\vec{CD}$ ngược hướng", "$\\vec{AB}$ và $\\vec{CD}$ cùng hướng", "A trùng C", "B trùng D"],
      answer: 1,
      explanation: "Hai vectơ bằng nhau khi cùng độ dài và cùng hướng. Đề bài đã cho hai đoạn có độ dài bằng nhau, nên cần thêm điều kiện hai vectơ cùng hướng.",
      commonMistake: "Cho rằng hai đoạn thẳng song song và bằng nhau luôn xác định hai vectơ cùng hướng."
    },
    {
      id: "c04_q020",
      chapterId: "chapter_04",
      level: 5,
      topic: "c04_t07",
      question: "Tam giác ABC có ba đỉnh phân biệt. Có bao nhiêu vectơ khác vectơ-không mà điểm đầu và điểm cuối đều là các đỉnh của tam giác?",
      options: ["3", "6", "9", "12"],
      answer: 1,
      explanation: "Chọn điểm đầu trong 3 đỉnh và điểm cuối là một trong 2 đỉnh còn lại, nên có $3\\cdot2=6$ vectơ khác vectơ-không.",
      commonMistake: "Chỉ đếm ba cạnh mà quên mỗi cạnh có hai hướng."
    },
    {
      id: "c04_q021",
      chapterId: "chapter_04",
      level: 1,
      topic: "c04_t08",
      question: "Quy tắc ba điểm viết cho ba điểm A, B, C là đẳng thức nào?",
      options: ["$\\vec{AB}+\\vec{BC}=\\vec{AC}$", "$\\vec{AB}+\\vec{AC}=\\vec{BC}$", "$\\vec{BA}+\\vec{BC}=\\vec{AC}$", "$\\vec{AB}-\\vec{BC}=\\vec{AC}$"],
      answer: 0,
      explanation: "Theo quy tắc ba điểm, đi từ A đến B rồi từ B đến C tương đương đi thẳng từ A đến C: $\\vec{AB}+\\vec{BC}=\\vec{AC}$.",
      commonMistake: "Đổi thứ tự vectơ hoặc nhầm phép cộng thành phép trừ."
    },
    {
      id: "c04_q022",
      chapterId: "chapter_04",
      level: 1,
      topic: "c04_t08",
      question: "Nếu ABCD là hình bình hành, quy tắc hình bình hành cho tổng $\\vec{AB}+\\vec{AD}$ là gì?",
      options: ["$\\vec{BD}$", "$\\vec{AC}$", "$\\vec{CA}$", "$\\vec{AB}-\\vec{AD}$"],
      answer: 1,
      explanation: "Trong hình bình hành ABCD, đường chéo AC là tổng của hai vectơ cạnh chung gốc: $\\vec{AB}+\\vec{AD}=\\vec{AC}$.",
      commonMistake: "Chọn đường chéo BD dù hai vectơ thành phần cùng xuất phát từ A."
    },
    {
      id: "c04_q023",
      chapterId: "chapter_04",
      level: 1,
      topic: "c04_t08",
      question: "Tổng của một vectơ và vectơ đối của nó bằng vectơ nào?",
      options: ["Chính vectơ đó", "$\\vec{0}$", "Vectơ có độ dài gấp đôi", "Không xác định"],
      answer: 1,
      explanation: "Một vectơ cộng với vectơ đối của nó bằng vectơ-không: $\\vec{a}+(-\\vec{a})=\\vec{0}$.",
      commonMistake: "Nhầm vectơ đối với vectơ bằng nó."
    },
    {
      id: "c04_q024",
      chapterId: "chapter_04",
      level: 1,
      topic: "c04_t08",
      question: "Hiệu của hai vectơ $\\vec{a}$ và $\\vec{b}$ được định nghĩa như thế nào?",
      options: [
        "$\\vec{a}-\\vec{b}=\\vec{a}+\\vec{b}$",
        "$\\vec{a}-\\vec{b}=\\vec{b}+(-\\vec{a})$",
        "$\\vec{a}-\\vec{b}=\\vec{a}+(-\\vec{b})$",
        "$\\vec{a}-\\vec{b}=(-\\vec{a})+(-\\vec{b})$"
      ],
      answer: 2,
      explanation: "Hiệu của hai vectơ được định nghĩa là tổng của vectơ thứ nhất với vectơ đối của vectơ thứ hai.",
      commonMistake: "Lấy vectơ đối của cả hai vectơ thay vì chỉ lấy vectơ đối của số bị trừ."
    },
    {
      id: "c04_q025",
      chapterId: "chapter_04",
      level: 2,
      topic: "c04_t08",
      question: "Cho ba điểm A, B, C. Vectơ $\\vec{AB}+\\vec{BC}$ bằng vectơ nào?",
      options: ["$\\vec{AC}$", "$\\vec{CA}$", "$\\vec{AB}$", "$\\vec{BC}$"],
      answer: 0,
      explanation: "Áp dụng quy tắc ba điểm, $\\vec{AB}+\\vec{BC}=\\vec{AC}$.",
      commonMistake: "Nhầm vectơ kết quả có điểm đầu B thay vì điểm đầu A."
    },
    {
      id: "c04_q026",
      chapterId: "chapter_04",
      level: 2,
      topic: "c04_t08",
      question: "Cho hình bình hành ABCD. Tổng $\\vec{AB}+\\vec{AD}$ bằng vectơ nào?",
      options: ["$\\vec{BD}$", "$\\vec{AC}$", "$\\vec{CA}$", "$\\vec{DC}$"],
      answer: 1,
      explanation: "Theo quy tắc hình bình hành, tổng hai vectơ cạnh cùng gốc A bằng vectơ đường chéo xuất phát từ A: $\\vec{AB}+\\vec{AD}=\\vec{AC}$.",
      commonMistake: "Đảo hướng đường chéo AC thành CA."
    },
    {
      id: "c04_q027",
      chapterId: "chapter_04",
      level: 2,
      topic: "c04_t08",
      question: "I là trung điểm của đoạn thẳng AB. Đẳng thức vectơ nào đúng?",
      options: ["$\\vec{IA}=\\vec{IB}$", "$\\vec{IA}+\\vec{IB}=\\vec{0}$", "$\\vec{AI}+\\vec{BI}=\\vec{AB}$", "$\\vec{AB}+\\vec{IA}=\\vec{0}$"],
      answer: 1,
      explanation: "Vì I là trung điểm AB, hai vectơ $\\vec{IA}$ và $\\vec{IB}$ đối nhau nên tổng của chúng bằng $\\vec{0}$.",
      commonMistake: "Cho rằng hai vectơ xuất phát từ trung điểm cùng hướng."
    },
    {
      id: "c04_q028",
      chapterId: "chapter_04",
      level: 2,
      topic: "c04_t08",
      question: "Tính chất giao hoán của phép cộng vectơ được viết như thế nào?",
      options: ["$\\vec{a}+\\vec{b}=\\vec{a}-\\vec{b}$", "$\\vec{a}+\\vec{b}=\\vec{b}+\\vec{a}$", "$(\\vec{a}+\\vec{b})+\\vec{c}=\\vec{a}+(\\vec{b}+\\vec{c})$", "$\\vec{a}+\\vec{0}=\\vec{0}$"],
      answer: 1,
      explanation: "Tính chất giao hoán cho biết có thể đổi thứ tự hai số hạng: $\\vec{a}+\\vec{b}=\\vec{b}+\\vec{a}$.",
      commonMistake: "Nhầm tính chất giao hoán với tính chất kết hợp."
    },
    {
      id: "c04_q029",
      chapterId: "chapter_04",
      level: 3,
      topic: "c04_t08",
      question: "Rút gọn biểu thức $\\vec{a}+(-\\vec{a})$.",
      options: ["$\\vec{a}$", "$-\\vec{a}$", "$\\vec{0}$", "$2\\vec{a}$"],
      answer: 2,
      explanation: "Một vectơ cộng với vectơ đối của nó bằng vectơ-không: $\\vec{a}+(-\\vec{a})=\\vec{0}$.",
      commonMistake: "Cộng độ dài các vectơ mà không xét chúng ngược hướng."
    },
    {
      id: "c04_q030",
      chapterId: "chapter_04",
      level: 3,
      topic: "c04_t08",
      question: "Biểu thức $\\vec{a}-\\vec{b}$ được viết thành tổng nào?",
      options: ["$\\vec{a}+\\vec{b}$", "$\\vec{b}+(-\\vec{a})$", "$\\vec{a}+(-\\vec{b})$", "$(-\\vec{a})+(-\\vec{b})$"],
      answer: 2,
      explanation: "Theo định nghĩa hiệu vectơ, $\\vec{a}-\\vec{b}=\\vec{a}+(-\\vec{b})$.",
      commonMistake: "Lấy vectơ đối của số bị trừ thứ nhất thay vì số trừ thứ hai."
    },
    {
      id: "c04_q031",
      chapterId: "chapter_04",
      level: 3,
      topic: "c04_t08",
      question: "Với ba điểm O, A, B, hiệu $\\vec{OB}-\\vec{OA}$ bằng vectơ nào?",
      options: ["$\\vec{AB}$", "$\\vec{BA}$", "$\\vec{OA}$", "$\\vec{OB}$"],
      answer: 0,
      explanation: "Theo quy tắc hiệu, với ba điểm O, A, B ta có $\\vec{OB}-\\vec{OA}=\\vec{AB}$.",
      commonMistake: "Đảo thứ tự A và B trong vectơ kết quả."
    },
    {
      id: "c04_q032",
      chapterId: "chapter_04",
      level: 3,
      topic: "c04_t08",
      question: "G là trọng tâm tam giác ABC. Tổng $\\vec{GA}+\\vec{GB}+\\vec{GC}$ bằng bao nhiêu?",
      options: ["$\\vec{GA}$", "$\\vec{0}$", "$3\\vec{GA}$", "$\\vec{AB}$"],
      answer: 1,
      explanation: "Đối với trọng tâm G của tam giác ABC, $\\vec{GA}+\\vec{GB}+\\vec{GC}=\\vec{0}$.",
      commonMistake: "Nhầm hệ thức vectơ của trọng tâm với tổng ba cạnh của tam giác."
    },
    {
      id: "c04_q033",
      chapterId: "chapter_04",
      level: 4,
      topic: "c04_t08",
      question: "Rút gọn tổng $\\vec{AB}+\\vec{BC}+\\vec{CD}$.",
      options: ["$\\vec{AD}$", "$\\vec{DA}$", "$\\vec{AC}$", "$\\vec{BD}$"],
      answer: 0,
      explanation: "Theo quy tắc ba điểm, $\\vec{AB}+\\vec{BC}=\\vec{AC}$, rồi $\\vec{AC}+\\vec{CD}=\\vec{AD}$.",
      commonMistake: "Không ghép các vectơ liên tiếp theo điểm cuối và điểm đầu."
    },
    {
      id: "c04_q034",
      chapterId: "chapter_04",
      level: 4,
      topic: "c04_t08",
      question: "ABCD là hình bình hành. Biểu thức nào bằng vectơ đường chéo $\\vec{AC}$?",
      options: ["$\\vec{AB}-\\vec{AD}$", "$\\vec{AB}+\\vec{AD}$", "$\\vec{BA}+\\vec{AD}$", "$\\vec{AB}+\\vec{DC}$"],
      answer: 1,
      explanation: "Theo quy tắc hình bình hành, $\\vec{AB}+\\vec{AD}=\\vec{AC}$.",
      commonMistake: "Dùng hiệu hai cạnh thay vì tổng hai vectơ cạnh cùng gốc."
    },
    {
      id: "c04_q035",
      chapterId: "chapter_04",
      level: 4,
      topic: "c04_t08",
      question: "I là trung điểm AB. Biểu thức nào bằng $\\vec{IB}$?",
      options: ["$\\vec{IA}$", "$-\\vec{IA}$", "$\\vec{AB}$", "$\\vec{0}$"],
      answer: 1,
      explanation: "Vì I là trung điểm AB, $\\vec{IA}$ và $\\vec{IB}$ đối nhau, nên $\\vec{IB}=-\\vec{IA}$.",
      commonMistake: "Cho rằng hai vectơ đối nhau có cùng dấu trong đẳng thức."
    },
    {
      id: "c04_q036",
      chapterId: "chapter_04",
      level: 4,
      topic: "c04_t08",
      question: "Rút gọn biểu thức $(\\vec{a}+\\vec{b})+\\vec{c}$ theo tính chất kết hợp.",
      options: ["$\\vec{a}+(\\vec{b}+\\vec{c})$", "$(\\vec{a}+\\vec{c})+\\vec{b}$", "$\\vec{a}-\\vec{b}+\\vec{c}$", "$\\vec{a}+\\vec{b}-\\vec{c}$"],
      answer: 0,
      explanation: "Theo tính chất kết hợp của phép cộng vectơ, $(\\vec{a}+\\vec{b})+\\vec{c}=\\vec{a}+(\\vec{b}+\\vec{c})$.",
      commonMistake: "Nhầm thay đổi cách đặt dấu ngoặc với đổi dấu một vectơ."
    },
    {
      id: "c04_q037",
      chapterId: "chapter_04",
      level: 5,
      topic: "c04_t08",
      question: "Cho bốn điểm bất kì A, B, C, D. Biểu thức nào bằng $\\vec{AB}+\\vec{CD}$?",
      options: ["$\\vec{AD}+\\vec{CB}$", "$\\vec{AD}-\\vec{CB}$", "$\\vec{AC}+\\vec{DB}$", "$\\vec{DA}+\\vec{BC}$"],
      answer: 0,
      explanation: "Ta có $\\vec{AB}=\\vec{AD}+\\vec{DB}$ và $\\vec{CD}=\\vec{CB}+\\vec{BD}$. Cộng hai đẳng thức và dùng $\\vec{DB}+\\vec{BD}=\\vec{0}$, được $\\vec{AB}+\\vec{CD}=\\vec{AD}+\\vec{CB}$.",
      commonMistake: "Không nhận ra hai vectơ $\\vec{DB}$ và $\\vec{BD}$ triệt tiêu nhau."
    },
    {
      id: "c04_q038",
      chapterId: "chapter_04",
      level: 5,
      topic: "c04_t08",
      question: "Rút gọn hiệu $\\vec{AB}-\\vec{AC}$.",
      options: ["$\\vec{BC}$", "$\\vec{CB}$", "$\\vec{AB}+\\vec{AC}$", "$\\vec{AC}-\\vec{AB}$"],
      answer: 1,
      explanation: "$\\vec{AB}-\\vec{AC}=\\vec{AB}+\\vec{CA}$. Theo quy tắc ba điểm, $\\vec{CA}+\\vec{AB}=\\vec{CB}$, nên hiệu đã cho bằng $\\vec{CB}$.",
      commonMistake: "Đảo vectơ kết quả thành $\\vec{BC}$."
    },
    {
      id: "c04_q039",
      chapterId: "chapter_04",
      level: 5,
      topic: "c04_t08",
      question: "G là trọng tâm tam giác ABC. Biểu thức nào bằng $\\vec{GA}+\\vec{GB}$?",
      options: ["$\\vec{GC}$", "$-\\vec{GC}$", "$\\vec{0}$", "$\\vec{AB}$"],
      answer: 1,
      explanation: "Từ $\\vec{GA}+\\vec{GB}+\\vec{GC}=\\vec{0}$, chuyển $\\vec{GC}$ sang vế phải được $\\vec{GA}+\\vec{GB}=-\\vec{GC}$.",
      commonMistake: "Quên đổi dấu vectơ khi chuyển vế."
    },
    {
      id: "c04_q040",
      chapterId: "chapter_04",
      level: 5,
      topic: "c04_t08",
      question: "Cho hình bình hành ABCD có tâm O. Tổng $\\vec{OA}+\\vec{OB}+\\vec{OC}+\\vec{OD}$ bằng vectơ nào?",
      options: ["$\\vec{AC}$", "$\\vec{BD}$", "$\\vec{0}$", "$2\\vec{OA}$"],
      answer: 2,
      explanation: "O là trung điểm AC và BD nên $\\vec{OA}+\\vec{OC}=\\vec{0}$ và $\\vec{OB}+\\vec{OD}=\\vec{0}$. Cộng hai hệ thức suy ra tổng bốn vectơ bằng $\\vec{0}$.",
      commonMistake: "Ghép sai các cặp vectơ đối nhau trên hai đường chéo."
    },
    {
      id: "c04_q041",
      chapterId: "chapter_04",
      level: 1,
      topic: "c04_t09",
      question: "Nếu $|\\vec{a}|=3$ thì độ dài vectơ $2\\vec{a}$ bằng bao nhiêu?",
      options: ["$2$", "$3$", "$5$", "$6$"],
      answer: 3,
      explanation: "$|2\\vec{a}|=|2|\\cdot|\\vec{a}|=2\\cdot3=6$.",
      commonMistake: "Cộng 2 với độ dài vectơ thay vì nhân hai độ dài."
    },
    {
      id: "c04_q042",
      chapterId: "chapter_04",
      level: 1,
      topic: "c04_t09",
      question: "Với $k=4$, vectơ $k\\vec{a}$ có hướng như thế nào so với $\\vec{a}$?",
      options: ["Cùng hướng", "Ngược hướng", "Vuông góc", "Không xác định"],
      answer: 0,
      explanation: "Khi $k>0$, vectơ $k\\vec{a}$ cùng hướng với $\\vec{a}$.",
      commonMistake: "Nhầm dấu dương của hệ số với hướng ngược."
    },
    {
      id: "c04_q043",
      chapterId: "chapter_04",
      level: 1,
      topic: "c04_t09",
      question: "Với $k=-2$ và $\\vec{a}\\ne\\vec{0}$, vectơ $k\\vec{a}$ có hướng nào so với $\\vec{a}$?",
      options: ["Cùng hướng", "Ngược hướng", "Vuông góc", "Bằng vectơ-không"],
      answer: 1,
      explanation: "Khi hệ số âm, tích vectơ với số có hướng ngược với vectơ ban đầu.",
      commonMistake: "Chỉ xét độ lớn của hệ số mà bỏ qua dấu âm."
    },
    {
      id: "c04_q044",
      chapterId: "chapter_04",
      level: 1,
      topic: "c04_t09",
      question: "Theo quy ước về tích của số với vectơ, $0\\vec{a}$ bằng vectơ nào?",
      options: ["$\\vec{a}$", "$-\\vec{a}$", "$\\vec{0}$", "$0$"],
      answer: 2,
      explanation: "Quy ước $0\\vec{a}=\\vec{0}$ với mọi vectơ $\\vec{a}$.",
      commonMistake: "Nhầm số 0 với vectơ-không hoặc giữ nguyên vectơ khi nhân với 0."
    },
    {
      id: "c04_q045",
      chapterId: "chapter_04",
      level: 2,
      topic: "c04_t09",
      question: "Tích $1\\vec{a}$ bằng vectơ nào?",
      options: ["$\\vec{0}$", "$\\vec{a}$", "$-\\vec{a}$", "$2\\vec{a}$"],
      answer: 1,
      explanation: "Nhân vectơ với 1 không làm thay đổi vectơ: $1\\vec{a}=\\vec{a}$.",
      commonMistake: "Cho rằng phép nhân với số luôn làm đổi độ dài hoặc hướng."
    },
    {
      id: "c04_q046",
      chapterId: "chapter_04",
      level: 2,
      topic: "c04_t09",
      question: "Tích $(-1)\\vec{a}$ bằng vectơ nào?",
      options: ["$\\vec{a}$", "$\\vec{0}$", "$-\\vec{a}$", "$2\\vec{a}$"],
      answer: 2,
      explanation: "Nhân vectơ với $-1$ tạo ra vectơ đối: $(-1)\\vec{a}=-\\vec{a}$.",
      commonMistake: "Nhầm vectơ đối với vectơ-không."
    },
    {
      id: "c04_q047",
      chapterId: "chapter_04",
      level: 2,
      topic: "c04_t09",
      question: "Với mọi số thực $k$, tích $k\\vec{0}$ bằng gì?",
      options: ["$k\\vec{a}$", "$\\vec{0}$", "$k$", "Chỉ bằng $\\vec{0}$ khi $k=0$"],
      answer: 1,
      explanation: "Theo quy ước, $k\\vec{0}=\\vec{0}$ với mọi số thực k.",
      commonMistake: "Cho rằng nhân vectơ-không với số khác 0 sẽ tạo ra vectơ khác không."
    },
    {
      id: "c04_q048",
      chapterId: "chapter_04",
      level: 2,
      topic: "c04_t09",
      question: "Áp dụng tính chất phân phối, $2(\\vec{a}+\\vec{b})$ bằng biểu thức nào?",
      options: ["$2\\vec{a}+2\\vec{b}$", "$2\\vec{a}+\\vec{b}$", "$\\vec{a}+2\\vec{b}$", "$2\\vec{a}+\\vec{b}+1$"],
      answer: 0,
      explanation: "Tính chất phân phối cho $k(\\vec{a}+\\vec{b})=k\\vec{a}+k\\vec{b}$, nên $2(\\vec{a}+\\vec{b})=2\\vec{a}+2\\vec{b}$.",
      commonMistake: "Chỉ nhân hệ số 2 với một trong hai vectơ."
    },
    {
      id: "c04_q049",
      chapterId: "chapter_04",
      level: 3,
      topic: "c04_t09",
      question: "Rút gọn $3(2\\vec{a})$.",
      options: ["$5\\vec{a}$", "$6\\vec{a}$", "$6+\\vec{a}$", "$\\vec{a}$"],
      answer: 1,
      explanation: "Theo tính chất $k(t\\vec{a})=(kt)\\vec{a}$, ta có $3(2\\vec{a})=(3\\cdot2)\\vec{a}=6\\vec{a}$.",
      commonMistake: "Cộng hai hệ số 3 và 2 thay vì nhân chúng."
    },
    {
      id: "c04_q050",
      chapterId: "chapter_04",
      level: 3,
      topic: "c04_t09",
      question: "Rút gọn $(2+3)\\vec{a}$.",
      options: ["$5\\vec{a}$", "$6\\vec{a}$", "$\\vec{a}$", "$5+\\vec{a}$"],
      answer: 0,
      explanation: "$(k+t)\\vec{a}=k\\vec{a}+t\\vec{a}$, nên $(2+3)\\vec{a}=5\\vec{a}$.",
      commonMistake: "Nhầm phép cộng các hệ số với phép nhân hệ số."
    },
    {
      id: "c04_q051",
      chapterId: "chapter_04",
      level: 3,
      topic: "c04_t09",
      question: "Khai triển $2(\\vec{a}-\\vec{b})$.",
      options: ["$2\\vec{a}-\\vec{b}$", "$2\\vec{a}-2\\vec{b}$", "$2\\vec{a}+2\\vec{b}$", "$\\vec{a}-2\\vec{b}$"],
      answer: 1,
      explanation: "Phép nhân phân phối với phép trừ: $k(\\vec{a}-\\vec{b})=k\\vec{a}-k\\vec{b}$.",
      commonMistake: "Không nhân hệ số 2 với vectơ thứ hai."
    },
    {
      id: "c04_q052",
      chapterId: "chapter_04",
      level: 3,
      topic: "c04_t09",
      question: "Cho $|\\vec{a}|=4$. Vectơ $-3\\vec{a}$ có độ dài và hướng thế nào so với $\\vec{a}$?",
      options: [
        "Độ dài 12, cùng hướng",
        "Độ dài 12, ngược hướng",
        "Độ dài 7, ngược hướng",
        "Độ dài 4, cùng hướng"
      ],
      answer: 1,
      explanation: "$|-3\\vec{a}|=|-3|\\cdot|\\vec{a}|=12$ và hệ số âm nên vectơ ngược hướng với $\\vec{a}$.",
      commonMistake: "Bỏ qua dấu âm khi xác định hướng hoặc không lấy giá trị tuyệt đối của hệ số."
    },
    {
      id: "c04_q053",
      chapterId: "chapter_04",
      level: 4,
      topic: "c04_t09",
      question: "Cho $\\vec{a}=2\\vec{b}$ với $\\vec{b}\\ne\\vec{0}$. Hai vectơ có quan hệ nào?",
      options: ["Ngược hướng và $|\\vec{a}|=2|\\vec{b}|$", "Cùng hướng và $|\\vec{a}|=2|\\vec{b}|$", "Cùng hướng và bằng nhau", "Không cùng phương"],
      answer: 1,
      explanation: "Hệ số 2 dương nên hai vectơ cùng hướng; đồng thời $|\\vec{a}|=|2\\vec{b}|=2|\\vec{b}|$.",
      commonMistake: "Nhầm hệ số dương với hướng ngược hoặc quên nhân độ dài với trị tuyệt đối của hệ số."
    },
    {
      id: "c04_q054",
      chapterId: "chapter_04",
      level: 4,
      topic: "c04_t09",
      question: "Cho $\\vec{a}=-3\\vec{b}$ với $\\vec{b}\\ne\\vec{0}$. Kết luận nào đúng?",
      options: [
        "Hai vectơ cùng hướng và $|\\vec{a}|=3|\\vec{b}|$",
        "Hai vectơ ngược hướng và $|\\vec{a}|=3|\\vec{b}|$",
        "Hai vectơ ngược hướng và $|\\vec{a}|=|\\vec{b}|$",
        "Hai vectơ cùng hướng và $|\\vec{a}|=\\frac{1}{3}|\\vec{b}|$"
      ],
      answer: 1,
      explanation: "Hệ số -3 âm nên hai vectơ ngược hướng; $|\\vec{a}|=|-3\\vec{b}|=3|\\vec{b}|$.",
      commonMistake: "Dùng hệ số -3 trực tiếp làm độ dài thay vì lấy trị tuyệt đối."
    },
    {
      id: "c04_q055",
      chapterId: "chapter_04",
      level: 4,
      topic: "c04_t09",
      question: "A, B, C là ba điểm phân biệt và $\\vec{AB}=2\\vec{AC}$. Kết luận nào chắc chắn đúng?",
      options: ["A, B, C thẳng hàng", "AB vuông góc AC", "AB=AC", "B trùng C"],
      answer: 0,
      explanation: "Hai vectơ $\\vec{AB}$ và $\\vec{AC}$ là các bội của nhau nên cùng phương. Vì chúng có chung điểm đầu A, ba điểm A, B, C thẳng hàng.",
      commonMistake: "Nhầm quan hệ cùng phương của hai vectơ với quan hệ vuông góc."
    },
    {
      id: "c04_q056",
      chapterId: "chapter_04",
      level: 4,
      topic: "c04_t09",
      question: "G là trọng tâm tam giác ABC. Đẳng thức nào đúng với một điểm O tùy ý?",
      options: [
        "$\\vec{OA}+\\vec{OB}+\\vec{OC}=\\vec{OG}$",
        "$\\vec{OA}+\\vec{OB}+\\vec{OC}=2\\vec{OG}$",
        "$\\vec{OA}+\\vec{OB}+\\vec{OC}=3\\vec{OG}$",
        "$\\vec{OA}+\\vec{OB}+\\vec{OC}=\\vec{0}$"
      ],
      answer: 2,
      explanation: "Theo hệ thức trọng tâm, $\\vec{OA}+\\vec{OB}+\\vec{OC}=3\\vec{OG}$.",
      commonMistake: "Nhầm hệ số 3 trong hệ thức trọng tâm với hệ số 2 trong công thức trung điểm."
    },
    {
      id: "c04_q057",
      chapterId: "chapter_04",
      level: 5,
      topic: "c04_t09",
      question: "Rút gọn $2(\\vec{a}+\\vec{b})-(\\vec{a}-\\vec{b})$.",
      options: ["$\\vec{a}+3\\vec{b}$", "$3\\vec{a}+\\vec{b}$", "$\\vec{a}+\\vec{b}$", "$3\\vec{a}-3\\vec{b}$"],
      answer: 0,
      explanation: "Khai triển được $2\\vec{a}+2\\vec{b}-\\vec{a}+\\vec{b}=\\vec{a}+3\\vec{b}$.",
      commonMistake: "Không đổi dấu các số hạng trong ngoặc bị trừ."
    },
    {
      id: "c04_q058",
      chapterId: "chapter_04",
      level: 5,
      topic: "c04_t09",
      question: "Trong tam giác ABC, G là trọng tâm và M là trung điểm BC. Biểu thị $\\vec{AG}$ theo $\\vec{AM}$.",
      options: ["$\\vec{AG}=\\frac{1}{3}\\vec{AM}$", "$\\vec{AG}=\\frac{2}{3}\\vec{AM}$", "$\\vec{AG}=2\\vec{AM}$", "$\\vec{AG}=\\vec{AM}$"],
      answer: 1,
      explanation: "Trọng tâm chia mỗi đường trung tuyến theo tỉ số 2:1 kể từ đỉnh, nên $\\vec{AG}=\\frac{2}{3}\\vec{AM}$.",
      commonMistake: "Dùng tỉ số 1:2 thay cho 2:1 khi tính từ đỉnh đến trọng tâm."
    },
    {
      id: "c04_q059",
      chapterId: "chapter_04",
      level: 5,
      topic: "c04_t09",
      question: "I là trung điểm AB, M là điểm tùy ý. Tổng $\\vec{MA}+\\vec{MB}$ bằng biểu thức nào?",
      options: ["$\\vec{MI}$", "$2\\vec{MI}$", "$2\\vec{IM}$", "$\\vec{AB}$"],
      answer: 1,
      explanation: "Theo hệ thức trung điểm, $\\vec{MA}+\\vec{MB}=2\\vec{MI}$.",
      commonMistake: "Đảo hướng vectơ kết quả từ $\\vec{MI}$ thành $\\vec{IM}$."
    },
    {
      id: "c04_q060",
      chapterId: "chapter_04",
      level: 5,
      topic: "c04_t09",
      question: "Điều kiện nào bảo đảm mọi vectơ $\\vec{u}$ được biểu thị duy nhất dưới dạng $\\vec{u}=x\\vec{a}+y\\vec{b}$?",
      options: [
        "$\\vec{a}$ và $\\vec{b}$ cùng hướng",
        "$\\vec{a}$ và $\\vec{b}$ cùng độ dài",
        "$\\vec{a}$ và $\\vec{b}$ không cùng phương",
        "$\\vec{a}=\\vec{b}$"
      ],
      answer: 2,
      explanation: "Hai vectơ không cùng phương tạo thành một cặp vectơ độc lập, nên mọi vectơ trong mặt phẳng biểu thị được duy nhất dưới dạng $x\\vec{a}+y\\vec{b}$.",
      commonMistake: "Cho rằng hai vectơ cùng phương vẫn có thể biểu thị duy nhất mọi vectơ trong mặt phẳng."
    },
    {
      id: "c04_q061",
      chapterId: "chapter_04",
      level: 1,
      topic: "c04_t10",
      question: "Trong hệ trục Oxy, vectơ đơn vị $\\vec{i}$ có tọa độ nào?",
      options: ["$(1;0)$", "$(0;1)$", "$(1;1)$", "$(0;0)$"],
      answer: 0,
      explanation: "$\\vec{i}$ là vectơ đơn vị theo trục Ox nên có tọa độ $(1;0)$.",
      commonMistake: "Đổi tọa độ của hai vectơ đơn vị $\\vec{i}$ và $\\vec{j}$."
    },
    {
      id: "c04_q062",
      chapterId: "chapter_04",
      level: 1,
      topic: "c04_t10",
      question: "Nếu $\\vec{u}=(x_0;y_0)$ thì cách biểu thị $\\vec{u}$ theo hai vectơ đơn vị là gì?",
      options: [
        "$\\vec{u}=x_0\\vec{i}+y_0\\vec{j}$",
        "$\\vec{u}=y_0\\vec{i}+x_0\\vec{j}$",
        "$\\vec{u}=x_0+y_0$",
        "$\\vec{u}=x_0\\vec{j}-y_0\\vec{i}$"
      ],
      answer: 0,
      explanation: "Tọa độ $(x_0;y_0)$ lần lượt là các hệ số của $\\vec{i}$ và $\\vec{j}$, do đó $\\vec{u}=x_0\\vec{i}+y_0\\vec{j}$.",
      commonMistake: "Đổi vị trí hoành độ và tung độ khi ghép với hai vectơ đơn vị."
    },
    {
      id: "c04_q063",
      chapterId: "chapter_04",
      level: 1,
      topic: "c04_t10",
      question: "Điểm $M(x;y)$ có vectơ $\\vec{OM}$ mang tọa độ nào?",
      options: ["$(y;x)$", "$(x;y)$", "$(x+y;0)$", "$(0;x+y)$"],
      answer: 1,
      explanation: "Theo định nghĩa tọa độ điểm, nếu M có tọa độ $(x;y)$ thì $\\vec{OM}=(x;y)$.",
      commonMistake: "Nhầm tọa độ của điểm với tọa độ của vectơ nối từ điểm đó về O."
    },
    {
      id: "c04_q064",
      chapterId: "chapter_04",
      level: 1,
      topic: "c04_t10",
      question: "Độ dài của vectơ $\\vec{u}=(3;4)$ bằng bao nhiêu?",
      options: ["$4$", "$5$", "$7$", "$25$"],
      answer: 1,
      explanation: "$|\\vec{u}|=\\sqrt{3^2+4^2}=\\sqrt{25}=5$.",
      commonMistake: "Cộng hai tọa độ hoặc bình phương tổng thay vì tính căn tổng bình phương."
    },
    {
      id: "c04_q065",
      chapterId: "chapter_04",
      level: 2,
      topic: "c04_t10",
      question: "Cho $\\vec{u}=(2;-1)$ và $\\vec{v}=(-3;4)$. Tọa độ $\\vec{u}+\\vec{v}$ là gì?",
      options: ["$(-1;3)$", "$(5;-5)$", "$(-6;-4)$", "$(1;3)$"],
      answer: 0,
      explanation: "Cộng các tọa độ tương ứng: $\\vec{u}+\\vec{v}=(2+(-3);-1+4)=(-1;3)$.",
      commonMistake: "Cộng chéo hoành độ với tung độ hoặc nhầm dấu âm."
    },
    {
      id: "c04_q066",
      chapterId: "chapter_04",
      level: 2,
      topic: "c04_t10",
      question: "Cho $\\vec{u}=(5;2)$ và $\\vec{v}=(1;-4)$. Tọa độ $\\vec{u}-\\vec{v}$ là gì?",
      options: ["$(4;6)$", "$(6;-2)$", "$(4;-6)$", "$(5;6)$"],
      answer: 0,
      explanation: "$\\vec{u}-\\vec{v}=(5-1;2-(-4))=(4;6)$.",
      commonMistake: "Quên rằng trừ số âm ở tọa độ thứ hai trở thành phép cộng."
    },
    {
      id: "c04_q067",
      chapterId: "chapter_04",
      level: 2,
      topic: "c04_t10",
      question: "Cho $\\vec{u}=(3;-1)$. Tọa độ $-2\\vec{u}$ là gì?",
      options: ["$(-6;2)$", "$(6;-2)$", "$(-1;3)$", "$(6;2)$"],
      answer: 0,
      explanation: "Nhân từng tọa độ với -2: $-2\\vec{u}=(-2\\cdot3;-2\\cdot(-1))=(-6;2)$.",
      commonMistake: "Chỉ nhân một tọa độ với hệ số hoặc bỏ dấu âm."
    },
    {
      id: "c04_q068",
      chapterId: "chapter_04",
      level: 2,
      topic: "c04_t10",
      question: "Hai vectơ $\\vec{u}=(x;y)$ và $\\vec{v}=(x';y')$ bằng nhau khi nào?",
      options: [
        "$x=x'$",
        "$y=y'$",
        "$x=x'$ và $y=y'$",
        "$x=-x'$ và $y=-y'$"
      ],
      answer: 2,
      explanation: "Hai vectơ bằng nhau khi và chỉ khi các tọa độ tương ứng bằng nhau: $x=x'$ và $y=y'$.",
      commonMistake: "Chỉ so sánh một trong hai tọa độ."
    },
    {
      id: "c04_q069",
      chapterId: "chapter_04",
      level: 3,
      topic: "c04_t10",
      question: "Trong mặt phẳng tọa độ, cho $A(1;2)$ và $B(-2;3)$. Tọa độ $\\vec{AB}$ là gì?",
      options: ["$(3;1)$", "$(-3;1)$", "$(1;-3)$", "$(-1;5)$"],
      answer: 1,
      explanation: "$\\vec{AB}=(x_B-x_A;y_B-y_A)=(-2-1;3-2)=(-3;1)$.",
      commonMistake: "Tính tọa độ vectơ theo điểm đầu trừ điểm cuối."
    },
    {
      id: "c04_q070",
      chapterId: "chapter_04",
      level: 3,
      topic: "c04_t10",
      question: "Khoảng cách giữa hai điểm $A(1;2)$ và $B(-2;3)$ bằng bao nhiêu?",
      options: ["$\\sqrt{8}$", "$\\sqrt{10}$", "$\\sqrt{13}$", "$5$"],
      answer: 1,
      explanation: "$AB=\\sqrt{(-2-1)^2+(3-2)^2}=\\sqrt{9+1}=\\sqrt{10}$.",
      commonMistake: "Quên bình phương độ chênh lệch một trong hai tọa độ."
    },
    {
      id: "c04_q071",
      chapterId: "chapter_04",
      level: 3,
      topic: "c04_t10",
      question: "Tọa độ trung điểm I của đoạn thẳng nối $A(2;-1)$ và $B(4;5)$ là gì?",
      options: ["$(3;2)$", "$(6;4)$", "$(1;3)$", "$(2;4)$"],
      answer: 0,
      explanation: "Tọa độ trung điểm là trung bình cộng từng tọa độ: $I(\\frac{2+4}{2};\\frac{-1+5}{2})=(3;2)$.",
      commonMistake: "Chỉ lấy trung bình một tọa độ hoặc không chia tổng cho 2."
    },
    {
      id: "c04_q072",
      chapterId: "chapter_04",
      level: 3,
      topic: "c04_t10",
      question: "Độ dài vectơ $\\vec{u}=(3;-4)$ bằng bao nhiêu?",
      options: ["$1$", "$5$", "$7$", "$25$"],
      answer: 1,
      explanation: "$|\\vec{u}|=\\sqrt{3^2+(-4)^2}=\\sqrt{25}=5$.",
      commonMistake: "Để tọa độ âm làm cho độ dài âm hoặc không bình phương tọa độ."
    },
    {
      id: "c04_q073",
      chapterId: "chapter_04",
      level: 4,
      topic: "c04_t10",
      question: "Cho $\\vec{u}=(2;-1)$, $\\vec{v}=(-3;4)$. Tọa độ vectơ $\\vec{w}=2\\vec{u}-\\vec{v}$ là gì?",
      options: ["$(1;2)$", "$(7;-6)$", "$(-7;6)$", "$(4;-2)$"],
      answer: 1,
      explanation: "$2\\vec{u}=(4;-2)$, nên $\\vec{w}=(4;-2)-(-3;4)=(7;-6)$.",
      commonMistake: "Trừ vectơ thứ hai mà không đổi dấu cả hai tọa độ của nó."
    },
    {
      id: "c04_q074",
      chapterId: "chapter_04",
      level: 4,
      topic: "c04_t10",
      question: "Hai vectơ $\\vec{u}=(3;2)$ và $\\vec{v}=(6;4)$ có quan hệ nào?",
      options: ["Cùng phương, cùng hướng", "Cùng phương, ngược hướng", "Vuông góc", "Không cùng phương"],
      answer: 0,
      explanation: "$\\vec{v}=2\\vec{u}$ với hệ số dương 2, nên hai vectơ cùng phương và cùng hướng.",
      commonMistake: "Không kiểm tra dấu của hệ số tỉ lệ khi xác định hướng."
    },
    {
      id: "c04_q075",
      chapterId: "chapter_04",
      level: 4,
      topic: "c04_t10",
      question: "Tìm số thực k để $\\vec{v}=k\\vec{u}$, biết $\\vec{u}=(2;-3)$ và $\\vec{v}=(-6;9)$.",
      options: ["$-3$", "$-2$", "$2$", "$3$"],
      answer: 0,
      explanation: "Từ $-6=2k$ suy ra $k=-3$; tọa độ thứ hai cũng thỏa $9=(-3)(-3)$.",
      commonMistake: "Tính hệ số tỉ lệ chỉ từ tọa độ thứ nhất rồi không kiểm tra tọa độ thứ hai."
    },
    {
      id: "c04_q076",
      chapterId: "chapter_04",
      level: 4,
      topic: "c04_t10",
      question: "Tọa độ trọng tâm G của tam giác có các đỉnh $A(0;0)$, $B(6;0)$, $C(0;3)$ là gì?",
      options: ["$(2;1)$", "$(3;1)$", "$(2;3)$", "$(6;3)$"],
      answer: 0,
      explanation: "Tọa độ trọng tâm là trung bình cộng tọa độ ba đỉnh: $G(\\frac{0+6+0}{3};\\frac{0+0+3}{3})=(2;1)$.",
      commonMistake: "Chia tổng tọa độ cho 2 như công thức trung điểm thay vì chia cho 3."
    },
    {
      id: "c04_q077",
      chapterId: "chapter_04",
      level: 5,
      topic: "c04_t10",
      question: "Tìm m để hai vectơ $\\vec{u}=(m;2)$ và $\\vec{v}=(3;6)$ cùng phương.",
      options: ["$-1$", "$0$", "$1$", "$2$"],
      answer: 2,
      explanation: "Từ $\\vec{v}=k\\vec{u}$, tọa độ thứ hai cho $6=2k$, nên $k=3$. Tọa độ thứ nhất cho $3=3m$, do đó $m=1$.",
      commonMistake: "Dùng sai hệ số tỉ lệ giữa các vectơ khi so sánh hai tọa độ."
    },
    {
      id: "c04_q078",
      chapterId: "chapter_04",
      level: 5,
      topic: "c04_t10",
      question: "Cho $A(1;4)$ và $\\vec{AB}=(3;-2)$. Tọa độ điểm B là gì?",
      options: ["$(4;2)$", "$(2;7)$", "$(4;6)$", "$(-2;6)$"],
      answer: 0,
      explanation: "$\\vec{AB}=(x_B-1;y_B-4)=(3;-2)$, suy ra $x_B=4$ và $y_B=2$.",
      commonMistake: "Trừ tọa độ vectơ khỏi điểm A thay vì cộng để tìm điểm cuối."
    },
    {
      id: "c04_q079",
      chapterId: "chapter_04",
      level: 5,
      topic: "c04_t10",
      question: "Cho $M(2;-1)$ và $N(-4;7)$. Cặp $(\\vec{MN};MN)$ nào đúng?",
      options: [
        "$((-6;8);10)$",
        "$((6;-8);10)$",
        "$((-6;8);14)$",
        "$((6;8);10)$"
      ],
      answer: 0,
      explanation: "$\\vec{MN}=(-4-2;7-(-1))=(-6;8)$ và $MN=\\sqrt{(-6)^2+8^2}=10$.",
      commonMistake: "Đảo hiệu tọa độ hoặc tính độ dài bằng tổng trị tuyệt đối."
    },
    {
      id: "c04_q080",
      chapterId: "chapter_04",
      level: 5,
      topic: "c04_t10",
      question: "Cho vectơ $\\vec{u}=(5;y)$ có độ dài bằng 13. Giá trị y có thể là những số nào?",
      options: ["$y=12$", "$y=-12$", "$y=12$ hoặc $y=-12$", "$y=8$ hoặc $y=-8$"],
      answer: 2,
      explanation: "$|\\vec{u}|=13$ nên $\\sqrt{5^2+y^2}=13$. Suy ra $y^2=144$, do đó $y=12$ hoặc $y=-12$.",
      commonMistake: "Chỉ lấy nghiệm dương khi giải phương trình bình phương."
    },
    {
      id: "c04_q081",
      chapterId: "chapter_04",
      level: 1,
      topic: "c04_t11",
      question: "Góc giữa một vectơ khác vectơ-không với chính nó bằng bao nhiêu?",
      options: ["$0^\\circ$", "$90^\\circ$", "$120^\\circ$", "$180^\\circ$"],
      answer: 0,
      explanation: "Một vectơ khác vectơ-không cùng hướng với chính nó, nên góc giữa hai vectơ đó bằng $0^\\circ$.",
      commonMistake: "Nhầm góc giữa hai vectơ bằng nhau với góc giữa hai vectơ đối nhau."
    },
    {
      id: "c04_q082",
      chapterId: "chapter_04",
      level: 1,
      topic: "c04_t11",
      question: "Công thức hình học tính tích vô hướng của hai vectơ khác vectơ-không là gì?",
      options: [
        "$\\vec{u}\\cdot\\vec{v}=|\\vec{u}|+|\\vec{v}|$",
        "$\\vec{u}\\cdot\\vec{v}=|\\vec{u}|\\cdot|\\vec{v}|\\cdot\\cos(\\vec{u},\\vec{v})$",
        "$\\vec{u}\\cdot\\vec{v}=|\\vec{u}|\\cdot|\\vec{v}|\\cdot\\sin(\\vec{u},\\vec{v})$",
        "$\\vec{u}\\cdot\\vec{v}=\\cos(\\vec{u},\\vec{v})$"
      ],
      answer: 1,
      explanation: "Tích vô hướng bằng tích độ dài hai vectơ nhân với cosin góc giữa chúng.",
      commonMistake: "Dùng sin thay cho cos trong công thức tích vô hướng."
    },
    {
      id: "c04_q083",
      chapterId: "chapter_04",
      level: 1,
      topic: "c04_t11",
      question: "Điều kiện nào tương đương với việc hai vectơ $\\vec{u}$ và $\\vec{v}$ vuông góc?",
      options: [
        "$\\vec{u}\\cdot\\vec{v}=1$",
        "$\\vec{u}\\cdot\\vec{v}=0$",
        "$|\\vec{u}|=|\\vec{v}|$",
        "$(\\vec{u},\\vec{v})=0$"
      ],
      answer: 1,
      explanation: "Hai vectơ vuông góc khi và chỉ khi tích vô hướng của chúng bằng 0.",
      commonMistake: "Nhầm tích vô hướng bằng 0 với góc giữa hai vectơ bằng 0 độ."
    },
    {
      id: "c04_q084",
      chapterId: "chapter_04",
      level: 1,
      topic: "c04_t11",
      question: "Tính tích vô hướng của $\\vec{u}=(1;2)$ và $\\vec{v}=(3;4)$.",
      options: ["$7$", "$10$", "$11$", "$14$"],
      answer: 2,
      explanation: "$\\vec{u}\\cdot\\vec{v}=1\\cdot3+2\\cdot4=11$.",
      commonMistake: "Cộng tọa độ tương ứng nhưng bỏ qua phép nhân trước khi cộng."
    },
    {
      id: "c04_q085",
      chapterId: "chapter_04",
      level: 2,
      topic: "c04_t11",
      question: "Cho $\\vec{u}=(3;4)$ và $\\vec{v}=(2;-1)$. Tích vô hướng $\\vec{u}\\cdot\\vec{v}$ bằng bao nhiêu?",
      options: ["$2$", "$6$", "$10$", "$14$"],
      answer: 0,
      explanation: "$\\vec{u}\\cdot\\vec{v}=3\\cdot2+4\\cdot(-1)=6-4=2$.",
      commonMistake: "Bỏ dấu âm của tọa độ thứ hai của vectơ $\\vec{v}$."
    },
    {
      id: "c04_q086",
      chapterId: "chapter_04",
      level: 2,
      topic: "c04_t11",
      question: "Cho $\\vec{u}=(0;-5)$ và $\\vec{v}=(\\sqrt{3};1)$. Tích vô hướng bằng bao nhiêu?",
      options: ["$-5$", "$-5\\sqrt{3}$", "$5$", "$0$"],
      answer: 0,
      explanation: "$\\vec{u}\\cdot\\vec{v}=0\\cdot\\sqrt{3}+(-5)\\cdot1=-5$.",
      commonMistake: "Nhân nhầm tọa độ khác vị trí hoặc bỏ dấu âm."
    },
    {
      id: "c04_q087",
      chapterId: "chapter_04",
      level: 2,
      topic: "c04_t11",
      question: "Nếu $\\vec{u}=\\vec{0}$ thì $\\vec{u}\\cdot\\vec{v}$ bằng bao nhiêu với mọi vectơ $\\vec{v}$?",
      options: ["$|\\vec{v}|$", "$1$", "$0$", "Không xác định"],
      answer: 2,
      explanation: "Nếu ít nhất một vectơ bằng vectơ-không thì tích vô hướng bằng 0.",
      commonMistake: "Áp dụng công thức có cosin cho vectơ-không dù góc khi đó không được định nghĩa."
    },
    {
      id: "c04_q088",
      chapterId: "chapter_04",
      level: 2,
      topic: "c04_t11",
      question: "Với $\\vec{u}=(3;4)$, bình phương vô hướng $\\vec{u}^2$ bằng bao nhiêu?",
      options: ["$7$", "$12$", "$25$", "$49$"],
      answer: 2,
      explanation: "$\\vec{u}^2=\\vec{u}\\cdot\\vec{u}=3^2+4^2=25=|\\vec{u}|^2$.",
      commonMistake: "Tính bình phương vô hướng bằng tổng hai tọa độ thay vì tổng bình phương."
    },
    {
      id: "c04_q089",
      chapterId: "chapter_04",
      level: 3,
      topic: "c04_t11",
      question: "Hai vectơ $\\vec{u}=(2;3)$ và $\\vec{v}=(3;-2)$ có vuông góc không?",
      options: ["Có, vì $\\vec{u}\\cdot\\vec{v}=0$", "Không, vì tích vô hướng bằng 6", "Có, vì hai vectơ cùng phương", "Không, vì hai vectơ khác nhau"],
      answer: 0,
      explanation: "$\\vec{u}\\cdot\\vec{v}=2\\cdot3+3\\cdot(-2)=6-6=0$, nên hai vectơ vuông góc.",
      commonMistake: "Chỉ tính một tích tọa độ mà không cộng cả hai tích."
    },
    {
      id: "c04_q090",
      chapterId: "chapter_04",
      level: 3,
      topic: "c04_t11",
      question: "Góc giữa hai vectơ $\\vec{u}=(1;0)$ và $\\vec{v}=(0;1)$ bằng bao nhiêu?",
      options: ["$0^\\circ$", "$45^\\circ$", "$90^\\circ$", "$180^\\circ$"],
      answer: 2,
      explanation: "$\\vec{u}\\cdot\\vec{v}=1\\cdot0+0\\cdot1=0$. Hai vectơ khác vectơ-không có tích vô hướng bằng 0 nên vuông góc, góc giữa chúng là $90^\\circ$.",
      commonMistake: "Nhầm tọa độ hai vectơ đơn vị thành cùng hướng."
    },
    {
      id: "c04_q091",
      chapterId: "chapter_04",
      level: 3,
      topic: "c04_t11",
      question: "Cosin góc giữa $\\vec{u}=(1;0)$ và $\\vec{v}=(1;1)$ bằng bao nhiêu?",
      options: ["$\\frac{1}{2}$", "$\\frac{\\sqrt{2}}{2}$", "$\\frac{\\sqrt{3}}{2}$", "$1$"],
      answer: 1,
      explanation: "$\\vec{u}\\cdot\\vec{v}=1$, $|\\vec{u}|=1$ và $|\\vec{v}|=\\sqrt{2}$. Do đó $\\cos(\\vec{u},\\vec{v})=\\frac{1}{\\sqrt{2}}=\\frac{\\sqrt{2}}{2}$.",
      commonMistake: "Quên chia tích vô hướng cho tích độ dài hai vectơ."
    },
    {
      id: "c04_q092",
      chapterId: "chapter_04",
      level: 3,
      topic: "c04_t11",
      question: "Hai vectơ có độ dài lần lượt là 4 và 5, góc giữa chúng bằng $60^\\circ$. Tích vô hướng của chúng bằng bao nhiêu?",
      options: ["$5$", "$10$", "$20$", "$20\\sqrt{3}$"],
      answer: 1,
      explanation: "$\\vec{u}\\cdot\\vec{v}=|\\vec{u}|\\cdot|\\vec{v}|\\cdot\\cos60^\\circ=4\\cdot5\\cdot\\frac{1}{2}=10$.",
      commonMistake: "Dùng nhầm sin 60 độ hoặc quên nhân với cos của góc."
    },
    {
      id: "c04_q093",
      chapterId: "chapter_04",
      level: 4,
      topic: "c04_t11",
      question: "Cho $\\vec{u}=(2;1)$ và $\\vec{v}=(1;2)$. Giá trị $\\vec{u}\\cdot\\vec{v}$ là bao nhiêu?",
      options: ["$2$", "$3$", "$4$", "$5$"],
      answer: 2,
      explanation: "$\\vec{u}\\cdot\\vec{v}=2\\cdot1+1\\cdot2=4$.",
      commonMistake: "Nhân tọa độ chéo hoặc cộng hai vectơ thay vì tính tích vô hướng."
    },
    {
      id: "c04_q094",
      chapterId: "chapter_04",
      level: 4,
      topic: "c04_t11",
      question: "Hai vectơ $\\vec{u}=(-3;4)$ và $\\vec{v}=(4;3)$ có quan hệ nào?",
      options: ["Vuông góc", "Cùng hướng", "Ngược hướng", "Không cùng phương và không vuông góc"],
      answer: 0,
      explanation: "$\\vec{u}\\cdot\\vec{v}=(-3)\\cdot4+4\\cdot3=-12+12=0$, nên hai vectơ vuông góc.",
      commonMistake: "Bỏ dấu âm của tọa độ thứ nhất của $\\vec{u}$."
    },
    {
      id: "c04_q095",
      chapterId: "chapter_04",
      level: 4,
      topic: "c04_t11",
      question: "Tìm x để hai vectơ $\\vec{u}=(2;1)$ và $\\vec{v}=(x;-4)$ vuông góc.",
      options: ["$-2$", "$0$", "$2$", "$4$"],
      answer: 2,
      explanation: "Điều kiện vuông góc là $\\vec{u}\\cdot\\vec{v}=0$, tức $2x+1\\cdot(-4)=0$. Suy ra $2x=4$ và $x=2$.",
      commonMistake: "Lập phương trình tích vô hướng nhưng bỏ qua tích của tọa độ thứ hai."
    },
    {
      id: "c04_q096",
      chapterId: "chapter_04",
      level: 4,
      topic: "c04_t11",
      question: "Góc giữa $\\vec{u}=(1;0)$ và $\\vec{v}=(-1;\\sqrt{3})$ bằng bao nhiêu?",
      options: ["$30^\\circ$", "$60^\\circ$", "$90^\\circ$", "$120^\\circ$"],
      answer: 3,
      explanation: "$\\vec{u}\\cdot\\vec{v}=-1$, $|\\vec{u}|=1$, $|\\vec{v}|=2$, nên cosin góc giữa chúng bằng $-\\frac{1}{2}$. Vì góc thuộc $[0^\\circ;180^\\circ]$, góc đó là $120^\\circ$.",
      commonMistake: "Chọn góc nhọn dù cosin góc giữa hai vectơ âm."
    },
    {
      id: "c04_q097",
      chapterId: "chapter_04",
      level: 5,
      topic: "c04_t11",
      question: "Cho $\\vec{u}=(\\sqrt{3};1)$ và $\\vec{v}=(1;\\sqrt{3})$. Góc giữa hai vectơ bằng bao nhiêu?",
      options: ["$0^\\circ$", "$30^\\circ$", "$60^\\circ$", "$90^\\circ$"],
      answer: 1,
      explanation: "$\\vec{u}\\cdot\\vec{v}=2\\sqrt{3}$ và $|\\vec{u}|=|\\vec{v}|=2$. Do đó cosin góc giữa chúng bằng $\\frac{2\\sqrt{3}}{4}=\\frac{\\sqrt{3}}{2}$, suy ra góc bằng $30^\\circ$.",
      commonMistake: "Tính sai độ dài vectơ có tọa độ chứa căn."
    },
    {
      id: "c04_q098",
      chapterId: "chapter_04",
      level: 5,
      topic: "c04_t11",
      question: "Hai vectơ khác vectơ-không có độ dài 6 và 4, tích vô hướng bằng -12. Góc giữa chúng bằng bao nhiêu?",
      options: ["$30^\\circ$", "$60^\\circ$", "$90^\\circ$", "$120^\\circ$"],
      answer: 3,
      explanation: "$\\cos(\\vec{u},\\vec{v})=\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}|\\cdot|\\vec{v}|}=\\frac{-12}{6\\cdot4}=-\\frac{1}{2}$, nên góc giữa hai vectơ là $120^\\circ$.",
      commonMistake: "Nhầm dấu âm của cosin với một góc nhọn."
    },
    {
      id: "c04_q099",
      chapterId: "chapter_04",
      level: 5,
      topic: "c04_t11",
      question: "Tìm x để hai vectơ $\\vec{u}=(x;2)$ và $\\vec{v}=(2;-3)$ vuông góc.",
      options: ["$-3$", "$-1$", "$2$", "$3$"],
      answer: 3,
      explanation: "Điều kiện vuông góc là $\\vec{u}\\cdot\\vec{v}=2x-6=0$, nên $x=3$.",
      commonMistake: "Đổi dấu tích của tọa độ thứ hai hoặc giải sai phương trình bậc nhất."
    },
    {
      id: "c04_q100",
      chapterId: "chapter_04",
      level: 5,
      topic: "c04_t11",
      question: "Cho $\\vec{u}=(0;-5)$ và $\\vec{v}=(\\sqrt{3};1)$. Góc giữa hai vectơ bằng bao nhiêu?",
      options: ["$30^\\circ$", "$60^\\circ$", "$90^\\circ$", "$120^\\circ$"],
      answer: 3,
      explanation: "$\\vec{u}\\cdot\\vec{v}=-5$, $|\\vec{u}|=5$ và $|\\vec{v}|=2$, nên $\\cos(\\vec{u},\\vec{v})=-\\frac{1}{2}$. Vì vậy góc giữa hai vectơ bằng $120^\\circ$.",
      commonMistake: "Không xét dấu của tích vô hướng khi chọn góc."
    }
  ],
  chapter_05: [
    {
      id: "c05_q101",
      chapterId: "chapter_05",
      level: 1,
      topic: "c05_t12",
      question: "Số gần đúng của một số đúng là gì?",
      options: [
        "Một giá trị xấp xỉ số đúng khi không biết hoặc khó biết chính xác số đó",
        "Luôn là số lớn hơn số đúng",
        "Luôn là số nguyên gần nhất với số đúng",
        "Một giá trị hoàn toàn không liên quan đến số đúng"
      ],
      answer: 0,
      explanation: "Số gần đúng là giá trị xấp xỉ số đúng, thường được dùng khi không biết hoặc khó xác định số đúng.",
      commonMistake: "Cho rằng số gần đúng phải luôn lớn hơn hoặc phải là số nguyên."
    },
    {
      id: "c05_q102",
      chapterId: "chapter_05",
      level: 1,
      topic: "c05_t12",
      question: "Công thức tính sai số tuyệt đối của số gần đúng $a$ là gì?",
      options: ["$\\Delta_a=\\overline{a}-a$", "$\\Delta_a=|\\overline{a}-a|$", "$\\Delta_a=\\frac{\\overline{a}}{a}$", "$\\Delta_a=|\\overline{a}+a|$"],
      answer: 1,
      explanation: "Sai số tuyệt đối là độ lớn của hiệu giữa số đúng và số gần đúng: $\\Delta_a=|\\overline{a}-a|$.",
      commonMistake: "Bỏ dấu giá trị tuyệt đối nên kết quả sai số có thể âm."
    },
    {
      id: "c05_q103",
      chapterId: "chapter_05",
      level: 1,
      topic: "c05_t12",
      question: "Nếu số gần đúng $a$ có độ chính xác $d$, số đúng $\\overline{a}$ nằm trong khoảng nào?",
      options: ["$a\\le\\overline{a}\\le a+d$", "$a-d\\le\\overline{a}\\le a+d$", "$a-d\\le\\overline{a}\\le a$", "$\\overline{a}=a+d$"],
      answer: 1,
      explanation: "Độ chính xác $d$ nghĩa là $|\\overline{a}-a|\\le d$, tương đương $a-d\\le\\overline{a}\\le a+d$.",
      commonMistake: "Chỉ cộng độ chính xác về một phía thay vì lập khoảng hai phía."
    },
    {
      id: "c05_q104",
      chapterId: "chapter_05",
      level: 1,
      topic: "c05_t12",
      question: "Sai số tương đối $\\delta_a$ được xác định bằng công thức nào?",
      options: ["$\\delta_a=\\Delta_a|a|$", "$\\delta_a=\\frac{|a|}{\\Delta_a}$", "$\\delta_a=\\frac{\\Delta_a}{|a|}$", "$\\delta_a=\\Delta_a+|a|$"],
      answer: 2,
      explanation: "Sai số tương đối bằng sai số tuyệt đối chia cho giá trị tuyệt đối của số gần đúng: $\\delta_a=\\frac{\\Delta_a}{|a|}$.",
      commonMistake: "Đảo tử số và mẫu số trong công thức sai số tương đối."
    },
    {
      id: "c05_q105",
      chapterId: "chapter_05",
      level: 2,
      topic: "c05_t12",
      question: "Số đúng là $5,2$ và số gần đúng là $5,1$. Sai số tuyệt đối bằng bao nhiêu?",
      options: ["$0,1$", "$0,2$", "$5,1$", "$10,3$"],
      answer: 0,
      explanation: "$\\Delta_a=|5,2-5,1|=0,1$.",
      commonMistake: "Cộng hai số thay vì lấy giá trị tuyệt đối của hiệu."
    },
    {
      id: "c05_q106",
      chapterId: "chapter_05",
      level: 2,
      topic: "c05_t12",
      question: "Một số gần đúng $a=12,4$ có độ chính xác $d=0,1$. Khoảng nào chứa số đúng?",
      options: ["$[12,4;12,5]$", "$[12,3;12,5]$", "$[12,1;12,4]$", "$[12,3;12,4]$"],
      answer: 1,
      explanation: "Số đúng thuộc đoạn $[a-d;a+d]=[12,4-0,1;12,4+0,1]=[12,3;12,5]$.",
      commonMistake: "Chỉ lấy một đầu mút hoặc chỉ xét sai số về một phía."
    },
    {
      id: "c05_q107",
      chapterId: "chapter_05",
      level: 2,
      topic: "c05_t12",
      question: "Nếu $a=4$ và độ chính xác $d=0,02$, sai số tương đối của $a$ không vượt quá bao nhiêu?",
      options: ["$0,5\\%$", "$2\\%$", "$5\\%$", "$50\\%$"],
      answer: 0,
      explanation: "$\\delta_a\\le\\frac{d}{|a|}=\\frac{0,02}{4}=0,005=0,5\\%$.",
      commonMistake: "Đổi $0,005$ thành $5\\%$ thay vì $0,5\\%$."
    },
    {
      id: "c05_q108",
      chapterId: "chapter_05",
      level: 2,
      topic: "c05_t12",
      question: "Quy tròn $8,267$ với độ chính xác $d=0,04$ theo quy tắc quy tròn số gần đúng.",
      options: ["$8$", "$8,2$", "$8,3$", "$8,27$"],
      answer: 2,
      explanation: "Chữ số khác 0 đầu tiên của $d=0,04$ ở hàng phần trăm, nên quy tròn đến hàng phần mười. Vì chữ số hàng phần trăm của $8,267$ là 6, ta được $8,3$.",
      commonMistake: "Quy tròn ngay đến hàng phần trăm thay vì hàng gấp 10 lần hàng phần trăm."
    },
    {
      id: "c05_q109",
      chapterId: "chapter_05",
      level: 3,
      topic: "c05_t12",
      question: "Số đúng là $\\frac{22}{7}$ và số gần đúng là $3,14$. Sai số tuyệt đối bằng bao nhiêu?",
      options: ["$\\frac{1}{350}$", "$\\frac{1}{300}$", "$\\frac{1}{7}$", "$\\frac{1}{50}$"],
      answer: 0,
      explanation: "$\\Delta_a=\\left|\\frac{22}{7}-3,14\\right|=\\left|\\frac{1100}{350}-\\frac{1099}{350}\\right|=\\frac{1}{350}$.",
      commonMistake: "Đổi $3,14$ sang phân số hoặc quy đồng mẫu số không chính xác."
    },
    {
      id: "c05_q110",
      chapterId: "chapter_05",
      level: 3,
      topic: "c05_t12",
      question: "Một phép đo cho kết quả $a=48,6$ với độ chính xác $d=0,05$. Số đúng nằm trong đoạn nào?",
      options: ["$[48,55;48,65]$", "$[48,5;48,7]$", "$[48,6;48,65]$", "$[48,45;48,6]$"],
      answer: 0,
      explanation: "$a-d=48,6-0,05=48,55$ và $a+d=48,6+0,05=48,65$.",
      commonMistake: "Cộng trừ sai độ chính xác hoặc đặt sai dấu phẩy thập phân."
    },
    {
      id: "c05_q111",
      chapterId: "chapter_05",
      level: 3,
      topic: "c05_t12",
      question: "Số gần đúng $a=25$ có độ chính xác $d=0,1$. Sai số tương đối không vượt quá bao nhiêu?",
      options: ["$0,04\\%$", "$0,4\\%$", "$4\\%$", "$2,5\\%$"],
      answer: 1,
      explanation: "$\\delta_a\\le\\frac{0,1}{25}=0,004=0,4\\%$.",
      commonMistake: "Đổi tỉ số thập phân sang phần trăm sai một bậc."
    },
    {
      id: "c05_q112",
      chapterId: "chapter_05",
      level: 3,
      topic: "c05_t12",
      question: "Quy tròn số $12,346$ với độ chính xác $d=0,005$ theo quy tắc quy tròn số gần đúng.",
      options: ["$12,3$", "$12,34$", "$12,35$", "$12,346$"],
      answer: 2,
      explanation: "Chữ số khác 0 đầu tiên của $d=0,005$ ở hàng phần nghìn, nên quy tròn đến hàng phần trăm. Hàng phần nghìn của $12,346$ là 6 nên kết quả là $12,35$.",
      commonMistake: "Nhầm hàng phần nghìn của độ chính xác với hàng cần làm tròn."
    },
    {
      id: "c05_q113",
      chapterId: "chapter_05",
      level: 4,
      topic: "c05_t12",
      question: "Phép đo nào có sai số tương đối nhỏ nhất?",
      options: ["$a=50$, $\\Delta_a=0,2$", "$a=5$, $\\Delta_a=0,05$", "$a=100$, $\\Delta_a=0,5$", "$a=20$, $\\Delta_a=0,1$"],
      answer: 0,
      explanation: "Các sai số tương đối lần lượt là $0,2/50=0,004$, $0,05/5=0,01$, $0,5/100=0,005$ và $0,1/20=0,005$. Nhỏ nhất là $0,004$, tương ứng phương án A.",
      commonMistake: "So sánh sai số tuyệt đối thay vì so sánh sai số tương đối."
    },
    {
      id: "c05_q114",
      chapterId: "chapter_05",
      level: 4,
      topic: "c05_t12",
      question: "Hai đại lượng được đo lần lượt là $3,25\\pm0,01$ và $1,8\\pm0,05$. Tổng hai số gần đúng và độ chính xác tối đa tương ứng là gì?",
      options: ["$5,05\\pm0,06$", "$5,05\\pm0,04$", "$5,05\\pm0,05$", "$5,05\\pm0,01$"],
      answer: 0,
      explanation: "Tổng các giá trị gần đúng là $3,25+1,8=5,05$. Sai số tuyệt đối của tổng không vượt quá tổng các độ chính xác: $0,01+0,05=0,06$.",
      commonMistake: "Cộng các giá trị gần đúng nhưng không cộng các giới hạn sai số."
    },
    {
      id: "c05_q115",
      chapterId: "chapter_05",
      level: 4,
      topic: "c05_t12",
      question: "Số gần đúng $a=-20$ có độ chính xác $d=0,2$. Sai số tương đối không vượt quá bao nhiêu?",
      options: ["$0,1\\%$", "$1\\%$", "$10\\%$", "$4\\%$"],
      answer: 1,
      explanation: "$\\delta_a\\le\\frac{d}{|a|}=\\frac{0,2}{20}=0,01=1\\%$.",
      commonMistake: "Dùng $a=-20$ thay cho $|a|=20$ trong mẫu số."
    },
    {
      id: "c05_q116",
      chapterId: "chapter_05",
      level: 4,
      topic: "c05_t12",
      question: "Quy tròn $0,08476$ với độ chính xác $d=0,0008$ theo quy tắc quy tròn số gần đúng.",
      options: ["$0,08$", "$0,084$", "$0,085$", "$0,0848$"],
      answer: 2,
      explanation: "Chữ số khác 0 đầu tiên của $d=0,0008$ ở hàng phần mười nghìn, nên quy tròn đến hàng phần nghìn. Chữ số kế tiếp của $0,08476$ là 7, vì vậy kết quả là $0,085$.",
      commonMistake: "Không xác định đúng hàng cần làm tròn từ chữ số khác 0 đầu tiên của độ chính xác."
    },
    {
      id: "c05_q117",
      chapterId: "chapter_05",
      level: 5,
      topic: "c05_t12",
      question: "Số đúng là $\\frac{7}{3}$ và số gần đúng là $2,33$. Sai số tuyệt đối bằng bao nhiêu?",
      options: ["$\\frac{1}{300}$", "$\\frac{1}{30}$", "$\\frac{1}{3}$", "$\\frac{1}{100}$"],
      answer: 0,
      explanation: "$\\Delta_a=\\left|\\frac{7}{3}-2,33\\right|=\\left|\\frac{700}{300}-\\frac{699}{300}\\right|=\\frac{1}{300}$.",
      commonMistake: "Lấy hiệu các tử số mà không quy đồng chính xác."
    },
    {
      id: "c05_q118",
      chapterId: "chapter_05",
      level: 5,
      topic: "c05_t12",
      question: "Một số gần đúng được viết $a=1200$ với độ chính xác $d=50$. Mệnh đề nào mô tả đúng số đúng $\\overline{a}$?",
      options: ["$1150\\le\\overline{a}\\le1250$", "$1200\\le\\overline{a}\\le1250$", "$1150\\le\\overline{a}\\le1200$", "$\\overline{a}=1250$"],
      answer: 0,
      explanation: "Từ $|\\overline{a}-1200|\\le50$, suy ra $1200-50\\le\\overline{a}\\le1200+50$, tức $1150\\le\\overline{a}\\le1250$.",
      commonMistake: "Diễn giải độ chính xác thành khoảng chỉ nằm về một phía của số gần đúng."
    },
    {
      id: "c05_q119",
      chapterId: "chapter_05",
      level: 5,
      topic: "c05_t12",
      question: "Số gần đúng $a=0,08$ có độ chính xác $d=0,0004$. Sai số tương đối của nó không vượt quá bao nhiêu?",
      options: ["$0,05\\%$", "$0,5\\%$", "$5\\%$", "$20\\%$"],
      answer: 1,
      explanation: "$\\delta_a\\le\\frac{0,0004}{0,08}=0,005=0,5\\%$.",
      commonMistake: "Đổi sai $0,005$ ra phần trăm."
    },
    {
      id: "c05_q120",
      chapterId: "chapter_05",
      level: 5,
      topic: "c05_t12",
      question: "Quy tròn $234,567$ với độ chính xác $d=0,03$ theo quy tắc quy tròn số gần đúng.",
      options: ["$234$", "$234,5$", "$234,6$", "$234,57$"],
      answer: 2,
      explanation: "Chữ số khác 0 đầu tiên của $d=0,03$ ở hàng phần trăm, nên quy tròn đến hàng phần mười. Hàng phần trăm của $234,567$ là 6 nên kết quả là $234,6$.",
      commonMistake: "Làm tròn số đến chính hàng phần trăm thay vì hàng phần mười."
    },
    {
      id: "c05_q121",
      chapterId: "chapter_05",
      level: 1,
      topic: "c05_t13",
      question: "Công thức tính số trung bình cộng của mẫu gồm $n$ giá trị $x_1,x_2,\\ldots,x_n$ là gì?",
      options: ["$\\overline{x}=x_1+x_2+\\cdots+x_n$", "$\\overline{x}=\\frac{x_1+x_2+\\cdots+x_n}{n}$", "$\\overline{x}=\\frac{n}{x_1+x_2+\\cdots+x_n}$", "$\\overline{x}=x_1x_2\\cdots x_n$"],
      answer: 1,
      explanation: "Số trung bình cộng bằng tổng các giá trị chia cho số lượng giá trị: $\\overline{x}=\\frac{x_1+x_2+\\cdots+x_n}{n}$.",
      commonMistake: "Tính tổng dữ liệu nhưng quên chia cho cỡ mẫu."
    },
    {
      id: "c05_q122",
      chapterId: "chapter_05",
      level: 1,
      topic: "c05_t13",
      question: "Trung vị của mẫu số liệu đã sắp xếp là giá trị nào?",
      options: ["Giá trị xuất hiện nhiều nhất", "Giá trị ở vị trí chính giữa", "Tổng các giá trị chia cho cỡ mẫu", "Giá trị lớn nhất"],
      answer: 1,
      explanation: "Trung vị là giá trị ở vị trí chính giữa của mẫu sau khi sắp xếp theo thứ tự không giảm.",
      commonMistake: "Nhầm trung vị với mốt hoặc số trung bình."
    },
    {
      id: "c05_q123",
      chapterId: "chapter_05",
      level: 1,
      topic: "c05_t13",
      question: "Mốt của mẫu số liệu là gì?",
      options: ["Giá trị nhỏ nhất", "Giá trị lớn nhất", "Giá trị xuất hiện với tần số lớn nhất", "Giá trị ở giữa mẫu đã sắp xếp"],
      answer: 2,
      explanation: "Mốt là giá trị có tần số xuất hiện lớn nhất trong mẫu số liệu.",
      commonMistake: "Nhầm giá trị xuất hiện nhiều nhất với giá trị chính giữa."
    },
    {
      id: "c05_q124",
      chapterId: "chapter_05",
      level: 1,
      topic: "c05_t13",
      question: "Trong ba tứ phân vị $Q_1,Q_2,Q_3$, giá trị nào chính là trung vị của toàn bộ mẫu?",
      options: ["$Q_1$", "$Q_2$", "$Q_3$", "Không có giá trị nào"],
      answer: 1,
      explanation: "$Q_2$ là trung vị của mẫu số liệu; $Q_1$ và $Q_3$ lần lượt là trung vị của hai nửa dữ liệu.",
      commonMistake: "Nhầm thứ tự hoặc vai trò của ba tứ phân vị."
    },
    {
      id: "c05_q125",
      chapterId: "chapter_05",
      level: 2,
      topic: "c05_t13",
      question: "Số trung bình cộng của mẫu $4; 6; 8; 10$ bằng bao nhiêu?",
      options: ["$6$", "$7$", "$8$", "$28$"],
      answer: 1,
      explanation: "$\\overline{x}=\\frac{4+6+8+10}{4}=\\frac{28}{4}=7$.",
      commonMistake: "Chia tổng cho một số khác với cỡ mẫu 4."
    },
    {
      id: "c05_q126",
      chapterId: "chapter_05",
      level: 2,
      topic: "c05_t13",
      question: "Một mẫu có giá trị 1 xuất hiện 2 lần và giá trị 3 xuất hiện 3 lần. Số trung bình cộng của mẫu là bao nhiêu?",
      options: ["$2$", "$2,2$", "$2,5$", "$11$"],
      answer: 1,
      explanation: "Cỡ mẫu là $2+3=5$. Số trung bình là $\\frac{2\\cdot1+3\\cdot3}{5}=\\frac{11}{5}=2,2$.",
      commonMistake: "Không nhân từng giá trị với tần số tương ứng."
    },
    {
      id: "c05_q127",
      chapterId: "chapter_05",
      level: 2,
      topic: "c05_t13",
      question: "Trung vị của mẫu đã sắp xếp $2; 4; 6; 8$ là bao nhiêu?",
      options: ["$4$", "$5$", "$6$", "$10$"],
      answer: 1,
      explanation: "Cỡ mẫu chẵn nên trung vị là trung bình của hai giá trị giữa: $M_e=\\frac{4+6}{2}=5$.",
      commonMistake: "Chọn một trong hai giá trị giữa thay vì lấy trung bình cộng."
    },
    {
      id: "c05_q128",
      chapterId: "chapter_05",
      level: 2,
      topic: "c05_t13",
      question: "Mốt của mẫu $1; 2; 2; 3; 4; 2; 5$ là giá trị nào?",
      options: ["$1$", "$2$", "$3$", "$5$"],
      answer: 1,
      explanation: "Giá trị 2 xuất hiện 3 lần, nhiều hơn các giá trị khác, nên mốt là 2.",
      commonMistake: "Chọn giá trị lớn nhất thay vì đếm tần số xuất hiện."
    },
    {
      id: "c05_q129",
      chapterId: "chapter_05",
      level: 3,
      topic: "c05_t13",
      question: "Tìm trung vị của mẫu số liệu $1; 3; 3; 7; 9$.",
      options: ["$3$", "$4$", "$4,6$", "$7$"],
      answer: 0,
      explanation: "Mẫu đã được sắp xếp và có 5 giá trị, nên giá trị chính giữa là giá trị thứ ba: $M_e=3$.",
      commonMistake: "Tính số trung bình thay vì chọn giá trị chính giữa."
    },
    {
      id: "c05_q130",
      chapterId: "chapter_05",
      level: 3,
      topic: "c05_t13",
      question: "Tìm $Q_1,Q_2,Q_3$ của mẫu đã sắp xếp $1; 2; 4; 6; 8; 9; 10$.",
      options: ["$Q_1=2, Q_2=6, Q_3=9$", "$Q_1=3, Q_2=6, Q_3=8,5$", "$Q_1=2, Q_2=4, Q_3=9$", "$Q_1=1,5, Q_2=6, Q_3=9,5$"],
      answer: 0,
      explanation: "$Q_2=6$. Nửa bên trái là $1;2;4$, có trung vị 2; nửa bên phải là $8;9;10$, có trung vị 9. Vậy $(Q_1,Q_2,Q_3)=(2,6,9)$.",
      commonMistake: "Không tách hai nửa số liệu quanh trung vị trước khi tìm $Q_1$ và $Q_3$."
    },
    {
      id: "c05_q131",
      chapterId: "chapter_05",
      level: 3,
      topic: "c05_t13",
      question: "Các mốt của mẫu $1; 1; 2; 2; 3$ là gì?",
      options: ["Chỉ có mốt 1", "Chỉ có mốt 2", "Hai mốt 1 và 2", "Không có mốt"],
      answer: 2,
      explanation: "Cả 1 và 2 đều xuất hiện hai lần, nhiều nhất trong mẫu, nên mẫu có hai mốt là 1 và 2.",
      commonMistake: "Cho rằng một mẫu số liệu chỉ có thể có đúng một mốt."
    },
    {
      id: "c05_q132",
      chapterId: "chapter_05",
      level: 3,
      topic: "c05_t13",
      question: "Bảng tần số có giá trị 2 với tần số 1, giá trị 4 với tần số 2 và giá trị 7 với tần số 1. Số trung bình cộng là bao nhiêu?",
      options: ["$4$", "$4,25$", "$4,5$", "$13$"],
      answer: 1,
      explanation: "Cỡ mẫu là $1+2+1=4$. Số trung bình là $\\frac{1\\cdot2+2\\cdot4+1\\cdot7}{4}=\\frac{17}{4}=4,25$.",
      commonMistake: "Tính trung bình các giá trị phân biệt mà không tính đến tần số."
    },
    {
      id: "c05_q133",
      chapterId: "chapter_05",
      level: 4,
      topic: "c05_t13",
      question: "Khi muốn chọn một đại diện ít bị ảnh hưởng bởi một mức lương rất cao bất thường trong mẫu, nên ưu tiên số đặc trưng nào?",
      options: ["Số trung bình", "Trung vị", "Giá trị lớn nhất", "Tổng các mức lương"],
      answer: 1,
      explanation: "Trung vị ít bị ảnh hưởng bởi các giá trị bất thường nên thường phù hợp hơn để đại diện cho dữ liệu có ngoại lệ lớn.",
      commonMistake: "Dùng số trung bình trong mọi tình huống mà không xét giá trị ngoại lệ."
    },
    {
      id: "c05_q134",
      chapterId: "chapter_05",
      level: 4,
      topic: "c05_t13",
      question: "Tìm các tứ phân vị của mẫu đã sắp xếp $2; 4; 5; 7; 8; 10; 12; 14$.",
      options: ["$Q_1=4,5; Q_2=7,5; Q_3=11$", "$Q_1=5; Q_2=8; Q_3=12$", "$Q_1=4; Q_2=7,5; Q_3=10$", "$Q_1=4,5; Q_2=8; Q_3=11$"],
      answer: 0,
      explanation: "$Q_2=\\frac{7+8}{2}=7,5$. Nửa dưới $2;4;5;7$ có trung vị $Q_1=\\frac{4+5}{2}=4,5$; nửa trên $8;10;12;14$ có trung vị $Q_3=\\frac{10+12}{2}=11$.",
      commonMistake: "Lấy giá trị đầu hoặc cuối mỗi nửa thay vì trung vị của nửa đó."
    },
    {
      id: "c05_q135",
      chapterId: "chapter_05",
      level: 4,
      topic: "c05_t13",
      question: "Mẫu gồm các giá trị $4; 6; x; 10$ có số trung bình cộng bằng 7. Tìm $x$.",
      options: ["$6$", "$7$", "$8$", "$15$"],
      answer: 2,
      explanation: "$\\frac{4+6+x+10}{4}=7$, nên $20+x=28$ và $x=8$.",
      commonMistake: "Tính tổng cần đạt nhưng quên trừ tổng các giá trị đã biết để tìm $x$."
    },
    {
      id: "c05_q136",
      chapterId: "chapter_05",
      level: 4,
      topic: "c05_t13",
      question: "Với mẫu $1; 2; 2; 3; 3; 3; 4; 4$, cặp số trung vị và mốt nào đúng?",
      options: ["$M_e=2,5$ và $M_o=3$", "$M_e=3$ và $M_o=3$", "$M_e=3$ và $M_o=4$", "$M_e=2,75$ và $M_o=3$"],
      answer: 1,
      explanation: "Mẫu có 8 giá trị nên $M_e=\\frac{3+3}{2}=3$. Giá trị 3 xuất hiện nhiều nhất (3 lần), nên $M_o=3$.",
      commonMistake: "Nhầm trung vị của mẫu chẵn với trung bình cộng của toàn bộ mẫu."
    },
    {
      id: "c05_q137",
      chapterId: "chapter_05",
      level: 5,
      topic: "c05_t13",
      question: "Nhóm A gồm 4 người có điểm trung bình 6; nhóm B gồm 6 người có điểm trung bình 8. Điểm trung bình chung của 10 người là bao nhiêu?",
      options: ["$7$", "$7,2$", "$7,5$", "$14$"],
      answer: 1,
      explanation: "Tổng điểm hai nhóm lần lượt là $4\\cdot6=24$ và $6\\cdot8=48$. Trung bình chung là $\\frac{24+48}{10}=7,2$.",
      commonMistake: "Lấy trung bình cộng của hai số trung bình mà không xét quy mô mỗi nhóm."
    },
    {
      id: "c05_q138",
      chapterId: "chapter_05",
      level: 5,
      topic: "c05_t13",
      question: "Tìm tứ phân vị của mẫu đã sắp xếp $1; 2; 3; 4; 5; 6; 7; 8; 100$.",
      options: ["$Q_1=2,5; Q_2=5; Q_3=7,5$", "$Q_1=3; Q_2=5; Q_3=8$", "$Q_1=2; Q_2=4,5; Q_3=7$", "$Q_1=1,5; Q_2=5; Q_3=54$"],
      answer: 0,
      explanation: "$Q_2=5$. Nửa dưới $1;2;3;4$ có trung vị $Q_1=2,5$; nửa trên $6;7;8;100$ có trung vị $Q_3=7,5$.",
      commonMistake: "Để giá trị ngoại lệ 100 làm ảnh hưởng đến trung vị của nửa trên."
    },
    {
      id: "c05_q139",
      chapterId: "chapter_05",
      level: 5,
      topic: "c05_t13",
      question: "Mẫu số liệu là $2; 3; 3; 4; 100$. Nếu cần chọn đại diện phản ánh vị trí điển hình mà ít bị giá trị ngoại lệ chi phối, nên chọn giá trị nào?",
      options: ["Số trung bình $22,4$", "Trung vị $3$", "Mốt $3$ và số trung bình $22,4$", "Giá trị lớn nhất $100$"],
      answer: 1,
      explanation: "Số 100 làm số trung bình tăng lên $22,4$, trong khi trung vị vẫn là 3 và ít bị ảnh hưởng bởi ngoại lệ. Vì yêu cầu chọn đại diện ít bị ngoại lệ chi phối, trung vị là lựa chọn phù hợp.",
      commonMistake: "Chọn số trung bình dù một giá trị ngoại lệ làm nó không còn đại diện tốt cho phần lớn mẫu."
    },
    {
      id: "c05_q140",
      chapterId: "chapter_05",
      level: 5,
      topic: "c05_t13",
      question: "Mẫu số liệu $1; 1; 1; 2; 2; 2; 3; 3$ có những mốt nào?",
      options: ["Chỉ có mốt 1", "Chỉ có mốt 2", "Hai mốt 1 và 2", "Ba mốt 1, 2 và 3"],
      answer: 2,
      explanation: "Cả 1 và 2 đều xuất hiện 3 lần, là tần số lớn nhất; 3 chỉ xuất hiện 2 lần. Vậy mẫu có hai mốt là 1 và 2.",
      commonMistake: "Bỏ qua trường hợp nhiều giá trị cùng có tần số lớn nhất."
    },
    {
      id: "c05_q141",
      chapterId: "chapter_05",
      level: 1,
      topic: "c05_t14",
      question: "Khoảng biến thiên $R$ của mẫu số liệu được tính như thế nào?",
      options: ["$R=x_{\\max}+x_{\\min}$", "$R=x_{\\max}-x_{\\min}$", "$R=\\frac{x_{\\max}+x_{\\min}}{2}$", "$R=x_{\\min}-x_{\\max}$"],
      answer: 1,
      explanation: "Khoảng biến thiên bằng giá trị lớn nhất trừ giá trị nhỏ nhất: $R=x_{\\max}-x_{\\min}$.",
      commonMistake: "Đảo thứ tự phép trừ hoặc cộng hai giá trị đầu mút."
    },
    {
      id: "c05_q142",
      chapterId: "chapter_05",
      level: 1,
      topic: "c05_t14",
      question: "Khoảng tứ phân vị $\\Delta_Q$ được xác định bằng công thức nào?",
      options: ["$Q_1-Q_3$", "$Q_1+Q_3$", "$Q_3-Q_1$", "$\\frac{Q_1+Q_3}{2}$"],
      answer: 2,
      explanation: "Khoảng tứ phân vị là hiệu giữa tứ phân vị thứ ba và thứ nhất: $\\Delta_Q=Q_3-Q_1$.",
      commonMistake: "Lấy hiệu theo chiều ngược lại hoặc nhầm với trung bình của hai tứ phân vị."
    },
    {
      id: "c05_q143",
      chapterId: "chapter_05",
      level: 1,
      topic: "c05_t14",
      question: "Phương sai của mẫu số liệu được tính dựa trên các độ lệch nào?",
      options: ["Các độ lệch so với số lớn nhất", "Bình phương độ lệch của mỗi giá trị so với số trung bình", "Giá trị tuyệt đối của độ lệch so với trung vị", "Tổng các giá trị của mẫu"],
      answer: 1,
      explanation: "Phương sai là trung bình cộng của bình phương các độ lệch $x_i-\\overline{x}$.",
      commonMistake: "Không bình phương độ lệch hoặc lấy độ lệch so với giá trị lớn nhất."
    },
    {
      id: "c05_q144",
      chapterId: "chapter_05",
      level: 1,
      topic: "c05_t14",
      question: "Độ lệch chuẩn $s$ liên hệ với phương sai $s^2$ như thế nào?",
      options: ["$s=(s^2)^2$", "$s=s^2$", "$s=\\sqrt{s^2}$", "$s=\\frac{1}{s^2}$"],
      answer: 2,
      explanation: "Độ lệch chuẩn là căn bậc hai số học của phương sai: $s=\\sqrt{s^2}$.",
      commonMistake: "Bình phương phương sai thay vì lấy căn bậc hai."
    },
    {
      id: "c05_q145",
      chapterId: "chapter_05",
      level: 2,
      topic: "c05_t14",
      question: "Khoảng biến thiên của mẫu $3; 5; 8; 10$ là bao nhiêu?",
      options: ["$5$", "$7$", "$8$", "$13$"],
      answer: 1,
      explanation: "$R=10-3=7$.",
      commonMistake: "Lấy giá trị lớn nhất trừ giá trị đứng kế cuối."
    },
    {
      id: "c05_q146",
      chapterId: "chapter_05",
      level: 2,
      topic: "c05_t14",
      question: "Nếu $Q_1=4$ và $Q_3=11$ thì khoảng tứ phân vị bằng bao nhiêu?",
      options: ["$7$", "$15$", "$4$", "$44$"],
      answer: 0,
      explanation: "$\\Delta_Q=Q_3-Q_1=11-4=7$.",
      commonMistake: "Cộng hai tứ phân vị thay vì lấy hiệu."
    },
    {
      id: "c05_q147",
      chapterId: "chapter_05",
      level: 2,
      topic: "c05_t14",
      question: "Một mẫu số liệu có phương sai $s^2=16$. Độ lệch chuẩn của mẫu là bao nhiêu?",
      options: ["$2$", "$4$", "$8$", "$16$"],
      answer: 1,
      explanation: "$s=\\sqrt{16}=4$.",
      commonMistake: "Đồng nhất độ lệch chuẩn với phương sai."
    },
    {
      id: "c05_q148",
      chapterId: "chapter_05",
      level: 2,
      topic: "c05_t14",
      question: "Hai mẫu có cùng số trung bình. Nếu mẫu A có phương sai lớn hơn mẫu B thì nhận xét nào đúng?",
      options: ["Các giá trị của A thường phân tán hơn quanh số trung bình", "Các giá trị của A đều bằng nhau", "A có cỡ mẫu lớn hơn B", "A có khoảng biến thiên bằng 0"],
      answer: 0,
      explanation: "Phương sai càng lớn thì dữ liệu càng phân tán, kém đồng đều hơn quanh số trung bình.",
      commonMistake: "Cho rằng phương sai chỉ cho biết vị trí trung tâm chứ không phản ánh độ phân tán."
    },
    {
      id: "c05_q149",
      chapterId: "chapter_05",
      level: 3,
      topic: "c05_t14",
      question: "Tính phương sai của mẫu $1; 2; 3$.",
      options: ["$\\frac{2}{3}$", "$1$", "$2$", "$3$"],
      answer: 0,
      explanation: "$\\overline{x}=2$, nên $s^2=\\frac{(1-2)^2+(2-2)^2+(3-2)^2}{3}=\\frac{2}{3}$.",
      commonMistake: "Chia tổng bình phương độ lệch cho 2 thay vì cỡ mẫu 3."
    },
    {
      id: "c05_q150",
      chapterId: "chapter_05",
      level: 3,
      topic: "c05_t14",
      question: "Khoảng biến thiên của mẫu $2; 4; 7; 9$ bằng bao nhiêu?",
      options: ["$5$", "$7$", "$9$", "$11$"],
      answer: 1,
      explanation: "Giá trị lớn nhất là 9, nhỏ nhất là 2, do đó $R=9-2=7$.",
      commonMistake: "Cộng giá trị lớn nhất và nhỏ nhất thay vì lấy hiệu."
    },
    {
      id: "c05_q151",
      chapterId: "chapter_05",
      level: 3,
      topic: "c05_t14",
      question: "Mẫu số liệu có $Q_1=5$ và $Q_3=13$. Khoảng tứ phân vị là bao nhiêu?",
      options: ["$8$", "$18$", "$5$", "$65$"],
      answer: 0,
      explanation: "$\\Delta_Q=Q_3-Q_1=13-5=8$.",
      commonMistake: "Nhầm khoảng tứ phân vị với tổng hai tứ phân vị."
    },
    {
      id: "c05_q152",
      chapterId: "chapter_05",
      level: 3,
      topic: "c05_t14",
      question: "Tính phương sai của mẫu $1; 3; 3; 5$.",
      options: ["$1$", "$2$", "$4$", "$8$"],
      answer: 1,
      explanation: "$\\overline{x}=3$, nên $s^2=\\frac{(1-3)^2+(3-3)^2+(3-3)^2+(5-3)^2}{4}=\\frac{8}{4}=2$.",
      commonMistake: "Chia tổng bình phương độ lệch cho số giá trị phân biệt thay vì cỡ mẫu."
    },
    {
      id: "c05_q153",
      chapterId: "chapter_05",
      level: 4,
      topic: "c05_t14",
      question: "Một mẫu có $Q_1=10$ và $Q_3=18$. Theo quy tắc biểu đồ hộp, giá trị nào chắc chắn là ngoại lệ?",
      options: ["$-1$", "$0$", "$20$", "$31$"],
      answer: 3,
      explanation: "$\\Delta_Q=18-10=8$. Ngưỡng dưới là $10-1,5\\cdot8=-2$, ngưỡng trên là $18+1,5\\cdot8=30$. Giá trị lớn hơn 30, tức 31, là ngoại lệ.",
      commonMistake: "Dùng khoảng biến thiên thay cho khoảng tứ phân vị để xác định ngưỡng."
    },
    {
      id: "c05_q154",
      chapterId: "chapter_05",
      level: 4,
      topic: "c05_t14",
      question: "Khi mẫu có một vài giá trị ngoại lệ rất xa phần lớn dữ liệu, số đo độ phân tán nào thường phù hợp hơn để mô tả 50% số liệu ở giữa?",
      options: ["Khoảng biến thiên", "Khoảng tứ phân vị", "Giá trị lớn nhất", "Phương sai"],
      answer: 1,
      explanation: "Khoảng tứ phân vị đo độ phân tán của 50% số liệu chính giữa và ít bị ảnh hưởng bởi các giá trị bất thường.",
      commonMistake: "Chọn khoảng biến thiên dù nó phụ thuộc trực tiếp vào hai giá trị cực trị."
    },
    {
      id: "c05_q155",
      chapterId: "chapter_05",
      level: 4,
      topic: "c05_t14",
      question: "Mẫu đã sắp xếp là $2; 2; 5; 7; 10; 10; 13; 15; 19$. Cặp khoảng biến thiên và khoảng tứ phân vị nào đúng?",
      options: ["$R=17, \\Delta_Q=10,5$", "$R=17, \\Delta_Q=14$", "$R=19, \\Delta_Q=10,5$", "$R=17, \\Delta_Q=7$"],
      answer: 0,
      explanation: "$R=19-2=17$. Trung vị là 10; hai nửa có trung vị lần lượt $Q_1=\\frac{2+5}{2}=3,5$ và $Q_3=\\frac{13+15}{2}=14$. Do đó $\\Delta_Q=14-3,5=10,5$.",
      commonMistake: "Nhầm giá trị trung vị của nửa dữ liệu với một đầu mút của khoảng tứ phân vị."
    },
    {
      id: "c05_q156",
      chapterId: "chapter_05",
      level: 4,
      topic: "c05_t14",
      question: "Mẫu A có phương sai 2, mẫu B có phương sai 8. Kết luận nào phù hợp?",
      options: ["Mẫu B phân tán hơn quanh số trung bình", "Mẫu A phân tán hơn quanh số trung bình", "Hai mẫu có độ phân tán bằng nhau", "Không thể so sánh mức độ phân tán"],
      answer: 0,
      explanation: "Phương sai của B lớn hơn nên các giá trị của B phân tán hơn quanh số trung bình.",
      commonMistake: "Cho rằng phương sai nhỏ hơn đồng nghĩa với dữ liệu phân tán hơn."
    },
    {
      id: "c05_q157",
      chapterId: "chapter_05",
      level: 5,
      topic: "c05_t14",
      question: "Tính phương sai và độ lệch chuẩn của mẫu $2; 2; 4; 4$.",
      options: ["$s^2=1, s=1$", "$s^2=2, s=\\sqrt{2}$", "$s^2=4, s=2$", "$s^2=1, s=\\sqrt{2}$"],
      answer: 0,
      explanation: "$\\overline{x}=3$. Tổng bình phương độ lệch là $1+1+1+1=4$, nên $s^2=4/4=1$ và $s=\\sqrt{1}=1$.",
      commonMistake: "Chia tổng bình phương độ lệch cho số giá trị phân biệt thay vì cỡ mẫu."
    },
    {
      id: "c05_q158",
      chapterId: "chapter_05",
      level: 5,
      topic: "c05_t14",
      question: "Với $Q_1=3$ và $Q_3=7$, giá trị nào là ngoại lệ theo quy tắc biểu đồ hộp?",
      options: ["$-3$", "$0$", "$13$", "$14$"],
      answer: 3,
      explanation: "$\\Delta_Q=7-3=4$. Ngưỡng dưới là $3-1,5\\cdot4=-3$, ngưỡng trên là $7+1,5\\cdot4=13$. Ngoại lệ phải nhỏ hơn $-3$ hoặc lớn hơn 13; trong các lựa chọn chỉ có 14 thỏa mãn.",
      commonMistake: "Đánh dấu cả giá trị đúng bằng ngưỡng là ngoại lệ, dù điều kiện yêu cầu nhỏ hơn hoặc lớn hơn."
    },
    {
      id: "c05_q159",
      chapterId: "chapter_05",
      level: 5,
      topic: "c05_t14",
      question: "Hai mẫu có cùng số trung bình. Mẫu A có độ lệch chuẩn 1,5 và mẫu B có độ lệch chuẩn 3. Mẫu nào đồng đều hơn?",
      options: ["Mẫu A, vì độ lệch chuẩn nhỏ hơn", "Mẫu B, vì độ lệch chuẩn lớn hơn", "Hai mẫu đồng đều như nhau", "Không thể kết luận từ độ lệch chuẩn"],
      answer: 0,
      explanation: "Độ lệch chuẩn nhỏ hơn cho thấy dữ liệu ít phân tán hơn quanh số trung bình, nên mẫu A đồng đều hơn.",
      commonMistake: "Diễn giải độ lệch chuẩn lớn là mức độ đồng đều cao hơn."
    },
    {
      id: "c05_q160",
      chapterId: "chapter_05",
      level: 5,
      topic: "c05_t14",
      question: "Mẫu gồm giá trị 1 xuất hiện 1 lần, giá trị 2 xuất hiện 2 lần và giá trị 4 xuất hiện 1 lần. Phương sai của mẫu là bao nhiêu?",
      options: ["$\\frac{15}{16}$", "$\\frac{19}{16}$", "$\\frac{5}{4}$", "$2$"],
      answer: 1,
      explanation: "Cỡ mẫu là 4 và số trung bình là $\\overline{x}=\\frac{1+2+2+4}{4}=\\frac{9}{4}$. Tổng bình phương độ lệch là $\\frac{25}{16}+2\\cdot\\frac{1}{16}+\\frac{49}{16}=\\frac{76}{16}=\\frac{19}{4}$. Vì vậy $s^2=\\frac{19/4}{4}=\\frac{19}{16}$.",
      commonMistake: "Không tính lặp lại giá trị có tần số 2 khi cộng bình phương độ lệch."
    }
  ]
};

function buildAdditionalMathQuestions() {
  const toSet = (values) => `{${values.join("; ")}}`;
  const median = (values) => {
    const sorted = [...values].sort((a, b) => a - b);
    const middle = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
  };
  const makeItem = (question, answer, wrongAnswers, explanation) => ({
    question,
    answer: String(answer),
    wrongAnswers: wrongAnswers.map(String),
    explanation
  });

  const generators = [
    {
      chapterId: "chapter_01", topic: "c01_t01", prefix: "c01_extra_t01",
      generate(seed, operation) {
        const n = [12, 15, 17, 18, 21, 22, 25, 27, 28, 33][seed];
        const divisor = [3, 5, 2, 4, 7][seed % 5];
        switch (operation) {
          case 0: {
            const answer = n % divisor === 0 ? "Đúng" : "Sai";
            return makeItem(`Mệnh đề “${n} chia hết cho ${divisor}” là đúng hay sai?`, answer, [answer === "Đúng" ? "Sai" : "Đúng", "Không xác định"], `Xét phép chia ${n} cho ${divisor}: mệnh đề đã cho là ${answer.toLowerCase()}.`);
          }
          case 1:
            return makeItem(`Phủ định của mệnh đề “${n} là số chẵn” là gì?`, `${n} không là số chẵn`, [`${n} là số chẵn`, `${n} là số âm`, `${n} bằng 0`], `Phủ định trực tiếp của “${n} là số chẵn” là “${n} không là số chẵn”.`);
          case 2: {
            const square = n * n;
            const answer = square > 500 ? "Đúng" : "Sai";
            return makeItem(`Với P(x): “x² > 500”, mệnh đề P(${n}) đúng hay sai?`, answer, [answer === "Đúng" ? "Sai" : "Đúng", "Không xác định"], `Thay x=${n}, ta được ${square} ${square > 500 ? ">" : "≤"} 500.`);
          }
          case 3: {
            const p = n % divisor === 0;
            const q = n % 2 === 0;
            const answer = !p || q ? "Đúng" : "Sai";
            return makeItem(`Mệnh đề “Nếu ${n} chia hết cho ${divisor} thì ${n} chia hết cho 2” đúng hay sai?`, answer, [answer === "Đúng" ? "Sai" : "Đúng", "Không xác định"], `Mệnh đề kéo theo chỉ sai khi giả thiết đúng và kết luận sai; ở đây P=${p ? "đúng" : "sai"}, Q=${q ? "đúng" : "sai"}.`);
          }
          default:
            return makeItem(`Phủ định của “Tồn tại số nguyên n sao cho n = ${n}” là gì?`, `Với mọi số nguyên n, n khác ${n}`, [`Tồn tại số nguyên n, n khác ${n}`, `Với mọi số nguyên n, n = ${n}`, `Không tồn tại số nguyên n`], `Phủ định của “tồn tại” là “với mọi”, đồng thời phủ định điều kiện n=${n}.`);
        }
      }
    },
    {
      chapterId: "chapter_01", topic: "c01_t02", prefix: "c01_extra_t02",
      generate(seed, operation) {
        const start = seed + 1;
        const a = [start, start + 1, start + 2];
        const b = [start + 2, start + 3, start + 4];
        const intersection = [start + 2];
        const union = [start, start + 1, start + 2, start + 3, start + 4];
        const difference = [start, start + 1];
        switch (operation) {
          case 0:
            return makeItem(`Cho A=${toSet(a)}, B=${toSet(b)}. Tìm A∩B.`, toSet(intersection), [toSet([start + 1, start + 2]), toSet([start + 2, start + 3]), toSet(union)], `Giao gồm các phần tử thuộc đồng thời A và B; ở đây chỉ có ${start + 2}.`);
          case 1:
            return makeItem(`Cho A=${toSet(a)}, B=${toSet(b)}. Tìm A∪B.`, toSet(union), [toSet([...a, start + 3]), toSet([...b, start + 1]), toSet([start, start + 2, start + 4])], `Hợp gồm mọi phần tử xuất hiện trong A hoặc B, không lặp phần tử.`);
          case 2:
            return makeItem(`Cho A=${toSet(a)}, B=${toSet(b)}. Tìm A\\B.`, toSet(difference), [toSet(intersection), toSet([start + 3, start + 4]), toSet(a)], `A\\B gồm phần tử thuộc A nhưng không thuộc B.`);
          case 3:
            return makeItem(`Cho A=${toSet(a)}, B=${toSet(b)}. Tìm B\\A.`, toSet([start + 3, start + 4]), [toSet(difference), toSet(intersection), toSet(b)], `B\\A gồm phần tử thuộc B nhưng không thuộc A.`);
          default:
            return makeItem(`Cho A=${toSet(a)}, B=${toSet(b)}. Số phần tử của A∪B là bao nhiêu?`, "5", ["4", "6", "3"], `A∪B có 3+3−1=5 phần tử vì hai tập có chung một phần tử.`);
        }
      }
    },
    {
      chapterId: "chapter_02", topic: "c02_t03", prefix: "c02_extra_t03",
      generate(seed, operation) {
        const a = seed + 1;
        const b = seed % 4 + 1;
        const c = 2 * a * b;
        const x = seed + 1;
        const y = seed % 3 + 1;
        switch (operation) {
          case 0: {
            const lhs = a * x + b * y;
            const answer = lhs <= c ? "Có" : "Không";
            return makeItem(`Điểm (${x}; ${y}) có thuộc miền nghiệm của ${a}x+${b}y≤${c} không?`, answer, [answer === "Có" ? "Không" : "Có", "Chỉ khi x=y"], `Thay tọa độ vào vế trái được ${lhs}; so sánh với ${c} cho kết luận ${answer.toLowerCase()}.`);
          }
          case 1:
            return makeItem(`Đường thẳng bờ của bất phương trình ${a}x+${b}y≤${c} có phương trình nào?`, `${a}x+${b}y=${c}`, [`${a}x+${b}y≤${c}`, `${a}x-${b}y=${c}`, `${a}x+${b}y=0`], `Đường thẳng bờ thu được khi thay dấu bất đẳng thức bằng dấu bằng.`);
          case 2:
            return makeItem(`Giao điểm của ${a}x+${b}y=${c} với trục Ox có hoành độ bao nhiêu?`, String(2 * b), [String(b), String(3 * b), String(c)], `Trên Ox có y=0, nên x=${c}/${a}=${2 * b}.`);
          case 3:
            return makeItem(`Giao điểm của ${a}x+${b}y=${c} với trục Oy có tung độ bao nhiêu?`, String(2 * a), [String(a), String(3 * a), String(c)], `Trên Oy có x=0, nên y=${c}/${b}=${2 * a}.`);
          default: {
            const originInside = 0 <= c;
            return makeItem(`Miền nghiệm của ${a}x+${b}y≤${c} có chứa gốc tọa độ O(0;0) không?`, originInside ? "Có" : "Không", [originInside ? "Không" : "Có", "Không thể kết luận"], `Thay (0;0) vào bất phương trình được 0≤${c}, là mệnh đề ${originInside ? "đúng" : "sai"}.`);
          }
        }
      }
    },
    {
      chapterId: "chapter_02", topic: "c02_t04", prefix: "c02_extra_t04",
      generate(seed, operation) {
        const n = seed + 3;
        const x = seed % (n + 1);
        const y = (seed * 2) % (n + 1);
        const feasible = x >= 0 && y >= 0 && x + y <= n;
        switch (operation) {
          case 0:
            return makeItem(`Hệ x≥0, y≥0, x+y≤${n} có nhận điểm (${x};${y}) làm nghiệm không?`, feasible ? "Có" : "Không", [feasible ? "Không" : "Có", "Chỉ khi x=y"], `Một nghiệm phải thỏa đồng thời cả ba bất phương trình; ở đây x+y=${x + y} và ${n} nên kết luận là ${feasible ? "có" : "không"}.`);
          case 1:
            return makeItem(`Miền nghiệm của x≥0, y≥0, x+y≤${n} có đỉnh nào trên trục Ox ngoài O?`, `(${n};0)`, [`(0;${n})`, `(${n};${n})`, `(0;0)`], `Trên Ox thì y=0; đường biên x+y=${n} cắt Ox tại (${n};0).`);
          case 2:
            return makeItem(`Giá trị lớn nhất của F=x+y trên miền x≥0, y≥0, x+y≤${n} là bao nhiêu?`, String(n), [String(n - 1), String(n + 1), String(2 * n)], `Từ điều kiện x+y≤${n}, suy ra F≤${n}; dấu bằng đạt được trên đoạn biên x+y=${n}.`);
          case 3:
            return makeItem(`Trong hệ x≥0, y≥0, x+y≤${n}, điểm (0;${n}) có phải là nghiệm không?`, "Có", ["Không", "Chỉ khi n=0", "Không xác định"], `Điểm này có tọa độ không âm và 0+${n}=${n}, nên thỏa cả ba điều kiện.`);
          default:
            return makeItem(`Giao điểm của hai đường thẳng x=0 và x+y=${n} là điểm nào?`, `(0;${n})`, [`(${n};0)`, `(0;0)`, `(${n};${n})`], `Thay x=0 vào x+y=${n} được y=${n}.`);
        }
      }
    },
    {
      chapterId: "chapter_03", topic: "c03_t05", prefix: "c03_extra_t05",
      generate(seed, operation) {
        const angles = [30, 45, 60, 120, 135, 150, 0, 90, 180, 15];
        const angle = angles[seed];
        const table = {
          0: { sin: "0", cos: "1", tan: "0" },
          30: { sin: "1/2", cos: "√3/2", tan: "√3/3" },
          45: { sin: "√2/2", cos: "√2/2", tan: "1" },
          60: { sin: "√3/2", cos: "1/2", tan: "√3" },
          90: { sin: "1", cos: "0", tan: "không xác định" },
          120: { sin: "√3/2", cos: "-1/2", tan: "-√3" },
          135: { sin: "√2/2", cos: "-√2/2", tan: "-1" },
          150: { sin: "1/2", cos: "-√3/2", tan: "-√3/3" },
          180: { sin: "0", cos: "-1", tan: "0" },
          15: { sin: "(√6−√2)/4", cos: "(√6+√2)/4", tan: "2−√3" }
        };
        switch (operation) {
          case 0: {
            const answer = table[angle].sin;
            return makeItem(`Tính sin(${angle}°).`, answer, ["0", "1/2", "√3/2", "-1"].filter(value => value !== answer).slice(0, 3), `Dựa vào bảng giá trị lượng giác các góc đặc biệt, sin(${angle}°)=${answer}.`);
          }
          case 1: {
            const answer = table[angle].cos;
            return makeItem(`Tính cos(${angle}°).`, answer, ["0", "1/2", "√3/2", "-1"].filter(value => value !== answer).slice(0, 3), `Dựa vào bảng giá trị lượng giác các góc đặc biệt, cos(${angle}°)=${answer}.`);
          }
          case 2: {
            const answer = table[angle].tan;
            return makeItem(`Tính tan(${angle}°).`, answer, ["0", "1", "√3", "không xác định"].filter(value => value !== answer).slice(0, 3), `tan(${angle}°)=sin(${angle}°)/cos(${angle}°); tại 90° giá trị này không xác định.`);
          }
          case 3: {
            const supplementary = 180 - angle;
            return makeItem(`Hai góc ${angle}° và ${supplementary}° bù nhau. Giá trị sin của chúng có quan hệ thế nào?`, "Bằng nhau", ["Đối nhau", "Tích bằng 1", "Không liên hệ"], `Với hai góc bù nhau, sin(180°−α)=sinα.`);
          }
          default: {
            return makeItem(`Giá trị sin²(${angle}°)+cos²(${angle}°) bằng bao nhiêu?`, "Bằng 1", ["Bằng 0", "Bằng -1", "Phụ thuộc góc"], `Theo hệ thức cơ bản sin²α+cos²α=1 với mọi α.`);
          }
        }
      }
    },
    {
      chapterId: "chapter_03", topic: "c03_t06", prefix: "c03_extra_t06",
      generate(seed, operation) {
        const a = seed + 3;
        const b = seed + 4;
        const c = Math.sqrt(a * a + b * b);
        const anglePairs = [[30, 60], [45, 45], [20, 70], [25, 65], [35, 55], [40, 50], [15, 75], [10, 80], [55, 35], [65, 25]];
        const [angleA, angleB] = anglePairs[seed];
        switch (operation) {
          case 0:
            return makeItem(`Tam giác vuông có hai cạnh góc vuông ${a} và ${b}. Cạnh huyền xấp xỉ bao nhiêu?`, c.toFixed(2), [(c + 1).toFixed(2), (c - 1).toFixed(2), String(a + b)], `Theo định lí Pythagore, cạnh huyền là √(${a}²+${b}²)≈${c.toFixed(2)}.`);
          case 1:
            return makeItem(`Tính diện tích tam giác vuông có hai cạnh góc vuông ${a} và ${b}.`, String(a * b / 2), [String(a * b), String(a + b), String((a + b) / 2)], `Diện tích bằng ${a}×${b}/2=${a * b / 2}.`);
          case 2:
            return makeItem(`Trong tam giác ABC, a=${a}, A=30°. Theo định lí sin, bán kính đường tròn ngoại tiếp R bằng bao nhiêu?`, String(a), [String(a / 2), String(2 * a), String(a * 2 / Math.sqrt(3))], `a/sin A=2R nên R=a/(2sin30°)=${a}.`);
          case 3:
            return makeItem(`Tam giác có hai góc ${angleA}° và ${angleB}°. Góc thứ ba bằng bao nhiêu?`, "90°", ["60°", "120°", "45°"], `Tổng ba góc trong tam giác bằng 180°; góc còn lại là 180°−${angleA}°−${angleB}°=90°.`);
          default:
            return makeItem(`Tam giác vuông có hai cạnh góc vuông ${a} và ${b}. Nửa chu vi của tam giác xấp xỉ bao nhiêu?`, ((a + b + c) / 2).toFixed(2), [((a + b + c + 2) / 2).toFixed(2), ((a + b - c) / 2).toFixed(2), String(a + b)], `Nửa chu vi p=(a+b+c)/2≈${((a + b + c) / 2).toFixed(2)}.`);
        }
      }
    },
    {
      chapterId: "chapter_04", topic: "c04_t07", prefix: "c04_extra_t07",
      generate(seed, operation) {
        const length = seed + 2;
        const point = String.fromCharCode(65 + seed);
        const nextPoint = String.fromCharCode(65 + ((seed + 1) % 26));
        switch (operation) {
          case 0:
            return makeItem(`Hai vectơ có cùng hướng và cùng độ dài ${length}. Kết luận nào đúng?`, "Hai vectơ bằng nhau", ["Hai vectơ đối nhau", "Hai vectơ vuông góc", "Một vectơ phải bằng vectơ-không"], `Hai vectơ bằng nhau khi chúng cùng hướng và cùng độ dài.`);
          case 1:
            return makeItem(`Vectơ ${point}${point}, có điểm đầu và điểm cuối cùng là ${point}, được gọi là gì?`, "Vectơ-không", ["Vectơ đơn vị", "Vectơ đối", "Vectơ cùng hướng"], `Vectơ có điểm đầu và điểm cuối trùng nhau có độ dài bằng 0, gọi là vectơ-không.`);
          case 2:
            return makeItem(`Độ dài của vectơ có điểm đầu A, điểm cuối B và AB=${length} là bao nhiêu?`, String(length), ["0", String(length + 1), String(length * 2)], `Độ dài vectơ AB bằng độ dài đoạn thẳng AB.`);
          case 3:
            return makeItem(`Cho u=(${length};0), v=(−${length};0). Hai vectơ u và v có hướng thế nào?`, "Ngược hướng", ["Cùng hướng", "Bằng nhau", "Vuông góc"], `Hai vectơ có độ dài bằng nhau nhưng các tọa độ trái dấu nên chúng ngược hướng.`);
          default:
            return makeItem(`Giá của vectơ ${point}${nextPoint} là đường nào?`, `Đường thẳng đi qua ${point} và ${nextPoint}`, ["Đường tròn tâm " + point, `Đoạn thẳng bất kỳ qua ${nextPoint}`, `Đường thẳng vuông góc ${point}${nextPoint}`], `Giá của vectơ là đường thẳng chứa đoạn thẳng có hướng biểu diễn vectơ đó.`);
        }
      }
    },
    {
      chapterId: "chapter_04", topic: "c04_t08", prefix: "c04_extra_t08",
      generate(seed, operation) {
        const u = [seed + 1, 2 - seed];
        const v = [3, seed - 1];
        const add = [u[0] + v[0], u[1] + v[1]];
        const sub = [u[0] - v[0], u[1] - v[1]];
        const fmt = (vector) => `(${vector[0]};${vector[1]})`;
        switch (operation) {
          case 0:
            return makeItem(`Cho u=${fmt(u)}, v=${fmt(v)}. Tọa độ u+v là gì?`, fmt(add), [fmt([add[0] + 1, add[1]]), fmt(sub), fmt([add[0], add[1] - 1])], `Cộng các tọa độ tương ứng: u+v=(${u[0]}+${v[0]};${u[1]}+${v[1]})=${fmt(add)}.`);
          case 1:
            return makeItem(`Cho u=${fmt(u)}, v=${fmt(v)}. Tọa độ u−v là gì?`, fmt(sub), [fmt(add), fmt([sub[0] + 1, sub[1]]), fmt([sub[0], sub[1] + 1])], `Trừ các tọa độ tương ứng: u−v=(${u[0]}−${v[0]};${u[1]}−${v[1]})=${fmt(sub)}.`);
          case 2:
            return makeItem(`Cho u=${fmt(u)}. Tọa độ vectơ đối −u là gì?`, fmt([-u[0], -u[1]]), [fmt(u), fmt([u[0], -u[1]]), fmt([-u[0], u[1]])], `Vectơ đối đổi dấu cả hai tọa độ.`);
          case 3:
            return makeItem(`Cho u=${fmt(u)}. Tọa độ 2u là gì?`, fmt([2 * u[0], 2 * u[1]]), [fmt([u[0] + 2, u[1] + 2]), fmt([-2 * u[0], -2 * u[1]]), fmt(u)], `Nhân từng tọa độ của u với 2.`);
          default:
            return makeItem(`Cho u=(${seed + 1};2). Tọa độ u+(−u) là gì?`, "(0;0)", [`(${seed + 1};2)`, "(0;4)", `(${-seed - 1};-2)`], `Vectơ đối của u là (−${seed + 1};−2); cộng hai vectơ được (0;0).`);
        }
      }
    },
    {
      chapterId: "chapter_04", topic: "c04_t09", prefix: "c04_extra_t09",
      generate(seed, operation) {
        const k = seed - 4;
        const length = seed + 2;
        switch (operation) {
          case 0:
            return makeItem(`Nếu |u|=${length}, độ dài của ${k}u bằng bao nhiêu?`, String(Math.abs(k) * length), [String(Math.abs(k) * length + 1), String(Math.abs(k) * length + 2), String(Math.abs(k) * length === 0 ? -1 : Math.abs(k) * length - 1)], `|ku|=|k||u|=${Math.abs(k)}×${length}=${Math.abs(k) * length}.`);
          case 1: {
            const direction = k > 0 ? "Cùng hướng" : k < 0 ? "Ngược hướng" : "Vectơ-không";
            return makeItem(`Với u khác vectơ-không, vectơ ${k}u có hướng nào so với u?`, direction, ["Cùng hướng", "Ngược hướng", "Vuông góc"].filter(value => value !== direction).slice(0, 3), `Dấu của hệ số k quyết định hướng; nếu k=0 thì tích là vectơ-không.`);
          }
          case 2:
            return makeItem(`Rút gọn ${k}(${seed + 1}u).`, `${k * (seed + 1)}u`, [`${k + seed + 1}u`, `${seed + 1 - k}u`, `${k}u`], `k(tu)=(kt)u, do đó hệ số là ${k}×${seed + 1}=${k * (seed + 1)}.`);
          case 3:
            return makeItem(`Khai triển ${k}(${seed + 1}u+v).`, `${k * (seed + 1)}u+${k}v`, [`${k}u+v`, `${seed + 1}u+${k}v`, `${k * (seed + 1)}u−${k}v`], `Phép nhân vectơ với số có tính phân phối: ${k}(${seed + 1}u+v)=${k * (seed + 1)}u+${k}v.`);
          default:
            return makeItem(`Với k=${seed + 1}, tích k·0u bằng vectơ nào?`, "Vectơ-không", ["u", "−u", "Không xác định"], `Vì 0u là vectơ-không nên k·0u vẫn là vectơ-không.`);
        }
      }
    },
    {
      chapterId: "chapter_04", topic: "c04_t10", prefix: "c04_extra_t10",
      generate(seed, operation) {
        const ax = seed;
        const ay = seed + 1;
        const bx = seed + 3;
        const by = seed - 3;
        const dx = bx - ax;
        const dy = by - ay;
        const fmt = (x, y) => `(${x};${y})`.replace(/\./g, ",");
        switch (operation) {
          case 0:
            return makeItem(`Cho A(${ax};${ay}), B(${bx};${by}). Tọa độ vectơ AB là gì?`, fmt(dx, dy), [fmt(bx + ax, by + ay), fmt(-dx, -dy), fmt(dx, -dy)], `AB=(xB−xA;yB−yA)=(${bx}−${ax};${by}−${ay})=${fmt(dx, dy)}.`);
          case 1:
            return makeItem(`Cho A(${ax};${ay}), B(${bx};${by}). Độ dài AB bằng bao nhiêu?`, "5", ["4", "6", "√13"], `AB=√((${dx})²+(${dy})²)=√(9+16)=5.`);
          case 2:
            return makeItem(`Trung điểm của A(${ax};${ay}) và B(${bx};${by}) có tọa độ nào?`, fmt((ax + bx) / 2, (ay + by) / 2), [fmt(ax + bx, ay + by), fmt((bx - ax) / 2, (by - ay) / 2), fmt((ax + bx) / 2, (by - ay) / 2)], `Trung điểm có tọa độ trung bình cộng các tọa độ tương ứng của hai đầu mút.`);
          case 3:
            return makeItem(`Cho u=(${ax};${ay}). Tọa độ 2u là gì?`, fmt(2 * ax, 2 * ay), [fmt(ax + 2, ay + 2), fmt(-2 * ax, -2 * ay), fmt(ax, ay)], `Nhân từng tọa độ của vectơ với 2.`);
          default:
            return makeItem(`Cho u=(${seed + 1};${seed + 2}). Độ dài của u xấp xỉ bao nhiêu?`, Math.sqrt((seed + 1) ** 2 + (seed + 2) ** 2).toFixed(2), [String(seed + 1), String(seed + 2), String(seed + 3)], `|u|=√((${seed + 1})²+(${seed + 2})²)≈${Math.sqrt((seed + 1) ** 2 + (seed + 2) ** 2).toFixed(2)}.`);
        }
      }
    },
    {
      chapterId: "chapter_04", topic: "c04_t11", prefix: "c04_extra_t11",
      generate(seed, operation) {
        const k = seed + 1;
        const u = [k, 1];
        const v = [1, -k];
        const dot = u[0] * v[0] + u[1] * v[1];
        switch (operation) {
          case 0:
            return makeItem(`Tính tích vô hướng của u=(${u[0]};${u[1]}) và v=(${v[0]};${v[1]}).`, String(dot), [String(dot + 1), String(dot - 1), String(k * 2)], `u·v=${u[0]}×${v[0]}+${u[1]}×${v[1]}=${dot}.`);
          case 1:
            return makeItem(`Hai vectơ u=(${u[0]};1), v=(1;−${k}) có vuông góc không?`, "Có", ["Không", "Chỉ khi k=1", "Không xác định"], `Tích vô hướng bằng ${u[0]}×1+1×(−${k})=0, nên hai vectơ vuông góc.`);
          case 2:
            return makeItem(`Nếu u·v=${-k}, góc giữa hai vectơ khác vectơ-không lớn hay nhỏ hơn 90°?`, "Lớn hơn 90°", ["Nhỏ hơn 90°", "Bằng 90°", "Bằng 0°"], `u·v=${-k}<0 nên cosθ<0 và góc θ lớn hơn 90°.`);
          case 3:
            return makeItem(`Cho u=(${k};0). Tích vô hướng u·u bằng bao nhiêu?`, String(k * k), [String(k + 1), String(2 * k + 2), String(-k * k)], `u·u=|u|²=${k}²=${k * k}.`);
          default:
            return makeItem(`Cho u=(${k};0), v=(0;${k}). Tính u·v.`, "0", [String(k), String(-k), String(k * k + 1)], `u·v=${k}×0+0×${k}=0; các vectơ vuông góc.`);
        }
      }
    },
    {
      chapterId: "chapter_05", topic: "c05_t12", prefix: "c05_extra_t12",
      generate(seed, operation) {
        const exact = 20 + seed * 5;
        const approximate = exact + 0.2;
        switch (operation) {
          case 0:
            return makeItem(`Số đúng là ${exact}, số gần đúng là ${approximate.toFixed(1)}. Sai số tuyệt đối bằng bao nhiêu?`, "0.2", ["0.1", "0.5", "1.2"], `Sai số tuyệt đối là |${exact}−${approximate.toFixed(1)}|=0,2.`);
          case 1:
            return makeItem(`Nếu số gần đúng ${exact} có độ chính xác 0,5 thì số đúng nằm trong khoảng nào?`, `[${exact - 0.5};${exact + 0.5}]`, [`[${exact - 1};${exact + 1}]`, `[${exact};${exact + 0.5}]`, `[${exact - 0.5};${exact}]`], `Từ a±d suy ra a−d≤số đúng≤a+d.`);
          case 2:
            return makeItem(`Số gần đúng ${exact} với độ chính xác 0,5 được viết gọn thế nào?`, `${exact}±0.5`, [`${exact}±1`, `${exact + 0.5}±${exact}`, `${exact}±0.05`], `Kí hiệu a±d biểu thị độ chính xác d của số gần đúng a.`);
          case 3:
            return makeItem(`Một phép đo có sai số tuyệt đối tối đa 0,2 trên giá trị gần đúng ${exact}. Sai số tương đối tối đa xấp xỉ bao nhiêu phần trăm?`, `${(0.2 / exact * 100).toFixed(2)}%`.replace(".", ","), [`${(0.2 * exact * 100).toFixed(2)}%`, `${(0.2 / (exact + 1) * 100).toFixed(2)}%`, "20%"], `Sai số tương đối tối đa không vượt quá 0,2/${exact}×100%=${(0.2 / exact * 100).toFixed(2)}%.`);
          default:
            return makeItem(`Làm tròn ${exact + 0.46} đến hàng đơn vị được số nào?`, String(exact), [String(exact + 1), String(exact - 1), (exact + 0.5).toFixed(1)], `Chữ số hàng phần mười là 4 nên làm tròn xuống ${exact}.`);
        }
      }
    },
    {
      chapterId: "chapter_05", topic: "c05_t13", prefix: "c05_extra_t13",
      generate(seed, operation) {
        const base = seed + 1;
        const data = [base, base + 2, base + 2, base + 4, base + 6];
        const mean = data.reduce((sum, value) => sum + value, 0) / data.length;
        const q1 = median(data.slice(0, 2));
        const q3 = median(data.slice(3));
        switch (operation) {
          case 0:
            return makeItem(`Tính số trung bình của mẫu ${toSet(data)}.`, mean.toFixed(1), [(mean + 1).toFixed(1), (mean - 1).toFixed(1), String(data[2])], `Tổng các giá trị là ${data.reduce((sum, value) => sum + value, 0)}; chia cho 5 được ${mean.toFixed(1)}.`);
          case 1:
            return makeItem(`Tìm trung vị của mẫu ${toSet(data)}.`, String(median(data)), [String(data[1]), String(data[3]), String(data[0])], `Mẫu đã sắp xếp có 5 giá trị nên trung vị là giá trị thứ ba.`);
          case 2:
            return makeItem(`Mốt của mẫu ${toSet(data)} là giá trị nào?`, String(base + 2), [String(base), String(base + 4), String(base + 6)], `${base + 2} xuất hiện hai lần; các giá trị còn lại chỉ xuất hiện một lần.`);
          case 3:
            return makeItem(`Tứ phân vị thứ nhất Q₁ của mẫu ${toSet(data)} là bao nhiêu?`, String(q1), [String(base), String(base + 2), String(q3)], `Nửa dưới là ${base} và ${base + 2}, có trung vị ${q1}.`);
          default:
            return makeItem(`Tứ phân vị thứ ba Q₃ của mẫu ${toSet(data)} là bao nhiêu?`, String(q3), [String(base + 4), String(base + 6), String(q1)], `Nửa trên là ${base + 4} và ${base + 6}, có trung vị ${q3}.`);
        }
      }
    },
    {
      chapterId: "chapter_05", topic: "c05_t14", prefix: "c05_extra_t14",
      generate(seed, operation) {
        const center = seed + 5;
        const data = [center - 2, center - 1, center, center + 1, center + 2];
        const mean = data.reduce((sum, value) => sum + value, 0) / data.length;
        const variance = data.reduce((sum, value) => sum + (value - mean) ** 2, 0) / data.length;
        switch (operation) {
          case 0:
            return makeItem(`Khoảng biến thiên của mẫu ${toSet(data)} bằng bao nhiêu?`, "4", ["3", "5", "2"], `R=xmax−xmin=${center + 2}−${center - 2}=4.`);
          case 1:
            return makeItem(`Phương sai của mẫu ${toSet(data)} bằng bao nhiêu?`, String(variance), [String(variance + 1), String(variance - 1), "4"], `Số trung bình là ${center}; trung bình các bình phương độ lệch là 2.`);
          case 2:
            return makeItem(`Độ lệch chuẩn của mẫu ${toSet(data)} bằng bao nhiêu?`, "√2", ["2", "4", "√5"], `Độ lệch chuẩn là căn bậc hai của phương sai: √2.`);
          case 3:
            return makeItem(`Khoảng tứ phân vị của mẫu ${toSet(data)} bằng bao nhiêu?`, "3", ["2", "4", "1"], `Q₁=${center - 1.5}, Q₃=${center + 1.5}; do đó ΔQ=Q₃−Q₁=3.`);
          default:
            return makeItem(`Với mẫu ${toSet(data)}, ngưỡng trên để nhận biết giá trị ngoại lệ theo quy tắc 1,5ΔQ là bao nhiêu?`, String(center + 6), [String(center + 4.5), String(center + 3), String(center + 7)], `Ngưỡng trên là Q₃+1,5ΔQ=${center + 1.5}+1,5×3=${center + 6}.`);
        }
      }
    }
  ];

  return generators.map(({ chapterId, topic, prefix, generate }) =>
    Array.from({ length: 50 }, (_, index) => {
      const seed = Math.floor(index / 5);
      const item = generate(seed, index % 5);
      const level = index < 15 ? (index % 2) + 1 : index < 35 ? 3 : 4 + (index % 2);
      const difficulty = index < 15 ? "easy" : index < 35 ? "medium" : "hard";
      const format = index % 5;

      if (format === 0) {
        const claimIsTrue = seed % 2 === 0;
        const claim = claimIsTrue ? item.answer : item.wrongAnswers[0];
        const answer = claimIsTrue ? 0 : 1;
        return {
          id: `${prefix}_${String(index + 1).padStart(3, "0")}`,
          chapterId, topic, level, difficulty, type: "true-false",
          question: `Kết quả của yêu cầu “${item.question}” là ${claim}. Nhận định này đúng hay sai?`,
          options: ["Đúng", "Sai"],
          answer,
          explanation: claimIsTrue ? item.explanation : `Kết quả nêu trong nhận định không đúng. ${item.explanation}`,
          commonMistake: "Đọc lướt kết quả được nêu mà không tự kiểm tra phép tính."
        };
      }

      if (format === 2) {
        return {
          id: `${prefix}_${String(index + 1).padStart(3, "0")}`,
          chapterId, topic, level, difficulty, type: "fill-blank",
          question: item.question,
          options: [],
          answer: item.answer,
          correctAnswer: item.answer,
          explanation: item.explanation,
          commonMistake: "Bỏ qua bước kiểm tra lại kết quả sau khi tính."
        };
      }

      const options = [item.answer, ...item.wrongAnswers]
        .filter((value, position, values) => values.indexOf(value) === position)
        .slice(0, 4);
      const fallbackOptions = ["Không đủ dữ kiện", "Không có đáp án nào đúng", "Không thể kết luận"];
      while (options.length < 4) {
        const fallback = fallbackOptions.find((value) => !options.includes(value));
        if (!fallback) break;
        options.push(fallback);
      }
      const correctIndex = seed % options.length;
      [options[0], options[correctIndex]] = [options[correctIndex], options[0]];
      return {
        id: `${prefix}_${String(index + 1).padStart(3, "0")}`,
        chapterId, topic, level, difficulty, type: "multiple-choice",
        question: item.question,
        options,
        answer: correctIndex,
        explanation: item.explanation,
        commonMistake: "Bỏ qua bước kiểm tra lại kết quả sau khi tính."
      };
    })
  ).flat();
}

buildAdditionalMathQuestions().forEach((question) => {
  DEFAULT_MS_QUESTIONS[question.chapterId].push(question);
});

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
