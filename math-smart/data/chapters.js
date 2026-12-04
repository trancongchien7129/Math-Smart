/**
 * Math Smart - data/chapters.js
 * Danh sách chương Toán 10 - Kết nối tri thức với cuộc sống
 * Cập nhật khi nhận tài liệu chi tiết
 */

window.MS_CHAPTERS = [
  {
    id: 'chapter_01',
    number: 1,
    slug: 'ham-so-bac-nhat-va-bac-hai',
    title: 'Hàm số bậc nhất và bậc hai',
    shortTitle: 'Hàm số bậc 1 & 2',
    description: 'Khái niệm hàm số, tập xác định, giá trị, đồ thị hàm số bậc nhất và bậc hai. Tính chất, phương trình, bất phương trình bậc hai.',
    icon: 'parabola',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2C8 2 5 5 5 9s3 7 7 7 7-3 7-7-3-7-7-7z"/><path d="M12 6v6l4 4"/></svg>',
    lessonsCount: 4,
    topics: [
      'Khái niệm hàm số',
      'Hàm số bậc nhất',
      'Hàm số bậc hai - đồ thị parabol',
      'Phương trình & bất phương trình bậc hai'
    ],
    color: 'from-indigo-500 to-purple-600',
    colorClass: 'chapter-indigo',
    order: 1,
    isPublished: true
  },
  {
    id: 'chapter_02',
    number: 2,
    slug: 'ham-so-mu-va-logarit',
    title: 'Hàm số mũ và logarit',
    shortTitle: 'Mũ & Logarit',
    description: 'Hàm số mũ, logarit, tính chất, đồ thị. Phương trình, bất phương trình mũ và logarit. Ứng dụng thực tiễn.',
    icon: 'exponential',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18h18"/><path d="M3 12h18"/><path d="M3 6h18"/><path d="M12 3v15"/></svg>',
    lessonsCount: 4,
    topics: [
      'Lũy thừa & hàm số mũ',
      'Logarit & tính chất',
      'Phương trình mũ & logarit',
      'Bất phương trình mũ & logarit'
    ],
    color: 'from-emerald-500 to-teal-600',
    colorClass: 'chapter-emerald',
    order: 2,
    isPublished: true
  },
  {
    id: 'chapter_03',
    number: 3,
    slug: 'luong-giac',
    title: 'Lượng giác',
    shortTitle: 'Lượng giác',
    description: 'Đơn vị đo góc, công thức lượng giác, phương trình lượng giác cơ bản, bất phương trình lượng giác.',
    icon: 'trigonometry',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2v20M2 12h20"/><path d="M12 12l5-5"/></svg>',
    lessonsCount: 4,
    topics: [
      'Góc & đo góc (radian)',
      'Công thức lượng giác cơ bản',
      'Phương trình lượng giác',
      'Bất phương trình lượng giác'
    ],
    color: 'from-amber-500 to-orange-600',
    colorClass: 'chapter-amber',
    order: 3,
    isPublished: true
  },
  {
    id: 'chapter_04',
    number: 4,
    slug: 'to-hop-va-xac-suat',
    title: 'Tổ hợp và Xác suất thống kê',
    shortTitle: 'Tổ hợp & XS',
    description: 'Quy tắc đếm, hoán vị, tổ hợp, nhị thức Newton. Xác suất, biến ngẫu nhiên, phân phối xác suất.',
    icon: 'probability',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/><path d="M21 13.5V21m-6-7.5H21m-6 0V12"/></svg>',
    lessonsCount: 4,
    topics: [
      'Quy tắc đếm & hoán vị',
      'Tổ hợp & nhị thức Newton',
      'Xác suất & biến ngẫu nhiên',
      'Phân phối xác suất & thống kê'
    ],
    color: 'from-rose-500 to-pink-600',
    colorClass: 'chapter-rose',
    order: 4,
    isPublished: true
  },
  {
    id: 'chapter_05',
    number: 5,
    slug: 'hinh-hoc-phang',
    title: 'Hình học phẳng',
    shortTitle: 'Hình học',
    description: 'Đường thẳng, đường tròn, vectơ trong mặt phẳng. Tính chất, vị trí tương đối, phương trình.',
    icon: 'geometry',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/><path d="M12 22V12M22 8.5L12 15.5M2 8.5l10 7"/></svg>',
    lessonsCount: 4,
    topics: [
      'Đường thẳng trong mặt phẳng',
      'Đường tròn & tiếp tuyến',
      'Vectơ & phép toán',
      'Ứng dụng vectơ trong hình học'
    ],
    color: 'from-cyan-500 to-blue-600',
    colorClass: 'chapter-cyan',
    order: 5,
    isPublished: false
  },
  {
    id: 'chapter_06',
    number: 6,
    slug: 'hinh-hoc-khong-gian',
    title: 'Hình học không gian',
    shortTitle: 'Hình học KG',
    description: 'Điểm, đường thẳng, mặt phẳng trong không gian. Thể tích, diện tích các hình khối. Vectơ trong không gian.',
    icon: 'geometry-3d',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
    lessonsCount: 4,
    topics: [
      'Vị trí tương đối (điểm, đường, mặt)',
      'Hình khối & thể tích',
      'Vectơ trong không gian',
      'Ứng dụng thực tiễn'
    ],
    color: 'from-violet-500 to-purple-600',
    colorClass: 'chapter-violet',
    order: 6,
    isPublished: false
  }
];

// Helper functions
window.MS_ChaptersUtils = {
  getAll: () => window.MS_CHAPTERS,
  getPublished: () => window.MS_CHAPTERS.filter(c => c.isPublished),
  getById: (id) => window.MS_CHAPTERS.find(c => c.id === id),
  getByNumber: (num) => window.MS_CHAPTERS.find(c => c.number === num),
  getNext: (currentId) => {
    const chapters = window.MS_ChaptersUtils.getPublished();
    const idx = chapters.findIndex(c => c.id === currentId);
    return chapters[idx + 1] || null;
  },
  getPrev: (currentId) => {
    const chapters = window.MS_ChaptersUtils.getPublished();
    const idx = chapters.findIndex(c => c.id === currentId);
    return chapters[idx - 1] || null;
  }
};