/**
 * Math Smart - data/chapters.js
 * Danh sách chương Toán 10 - Kết nối tri thức với cuộc sống
 * Theo SPECC: 5 chương, 14 bài học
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
    color: 'from-blue-500 to-indigo-600',
    colorClass: 'chapter-blue',
    order: 1,
    isPublished: true,
    xpReward: 400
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
    isPublished: true,
    xpReward: 400
  },
  {
    id: 'chapter_03',
    number: 3,
    slug: 'luong-giac',
    title: 'Lượng giác',
    shortTitle: 'Lượng giác',
    description: 'Đơn vị đo góc (radian), công thức lượng giác cơ bản, phương trình lượng giác cơ bản.',
    icon: 'trigonometry',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2v20M2 12h20"/><path d="M12 12l5-5"/></svg>',
    lessonsCount: 2,
    topics: [
      'Góc & đo góc (radian), công thức lượng giác',
      'Phương trình lượng giác cơ bản'
    ],
    color: 'from-amber-500 to-orange-600',
    colorClass: 'chapter-amber',
    order: 3,
    isPublished: true,
    xpReward: 250
  },
  {
    id: 'chapter_04',
    number: 4,
    slug: 'to-hop-va-xac-suat',
    title: 'Tổ hợp và Xác suất',
    shortTitle: 'Tổ hợp & XS',
    description: 'Quy tắc đếm, hoán vị, tổ hợp, nhị thức Newton. Xác suất, biến ngẫu nhiên, phân phối xác suất.',
    icon: 'probability',
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/><path d="M21 13.5V21m-6-7.5H21m-6 0V12"/></svg>',
    lessonsCount: 2,
    topics: [
      'Quy tắc đếm, hoán vị, tổ hợp, nhị thức Newton',
      'Xác suất & biến ngẫu nhiên'
    ],
    color: 'from-rose-500 to-pink-600',
    colorClass: 'chapter-rose',
    order: 4,
    isPublished: true,
    xpReward: 250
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
    lessonsCount: 2,
    topics: [
      'Đường thẳng & đường tròn trong mặt phẳng',
      'Vectơ trong mặt phẳng & ứng dụng'
    ],
    color: 'from-cyan-500 to-blue-600',
    colorClass: 'chapter-cyan',
    order: 5,
    isPublished: true,
    xpReward: 250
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
  },
  getTotalLessons: () => window.MS_CHAPTERS.reduce((sum, c) => sum + c.lessonsCount, 0),
  getTotalXP: () => window.MS_CHAPTERS.reduce((sum, c) => sum + c.xpReward, 0)
};