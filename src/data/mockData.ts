export const courses = [
  {
    id: 'c1',
    title: 'Sun\'iy intellekt asoslari',
    category: 'AI & Ma\'lumotlar',
    instructor: 'Dr. Aziz Karimov',
    level: 'Boshlang\'ich',
    duration: '8 soat 20 daq',
    lessons: 24,
    progress: 68,
    color: 'signal',
    image: 'https://picsum.photos/seed/nova-c1/600/400',
    rating: 4.9,
    students: 3210,
    description: 'Neyron tarmoqlar, mashinali o\'qitish va AI modellarining ishlash mantig\'ini noldan tushuntiruvchi kurs.',
    curriculum: [
      { id: 'l1', title: 'AI nima va u qanday ishlaydi', duration: '18:20', done: true },
      { id: 'l2', title: 'Mashinali o\'qitish turlari', duration: '22:10', done: true },
      { id: 'l3', title: 'Neyron tarmoqlar arxitekturasi', duration: '26:45', done: true },
      { id: 'l4', title: 'Transformer va Attention mexanizmi', duration: '31:05', done: false },
      { id: 'l5', title: 'Katta til modellari (LLM)', duration: '19:40', done: false },
      { id: 'l6', title: 'AI etikasi va kelajagi', duration: '15:30', done: false },
    ],
  },
  {
    id: 'c2',
    title: 'Zamonaviy Frontend: React va animatsiyalar',
    category: 'Dasturlash',
    instructor: 'Nilufar Rashidova',
    level: 'O\'rta',
    duration: '11 soat 5 daq',
    lessons: 32,
    progress: 34,
    color: 'ember',
    image: 'https://picsum.photos/seed/nova-c2/600/400',
    rating: 4.8,
    students: 5104,
    description: 'React, komponentlar arxitekturasi, GSAP animatsiyalari va zamonaviy UI amaliyotlari.',
    curriculum: [
      { id: 'l1', title: 'React asoslari va JSX', duration: '20:00', done: true },
      { id: 'l2', title: 'Hook\'lar bilan holat boshqaruvi', duration: '24:15', done: true },
      { id: 'l3', title: 'GSAP bilan scroll animatsiyalari', duration: '28:30', done: false },
      { id: 'l4', title: 'Component dizayn tizimi', duration: '25:50', done: false },
      { id: 'l5', title: 'Performance optimizatsiyasi', duration: '17:45', done: false },
    ],
  },
  {
    id: 'c3',
    title: 'Ma\'lumotlar tahlili va vizualizatsiya',
    category: 'Data Science',
    instructor: 'Jahongir Nurmatov',
    level: 'O\'rta',
    duration: '9 soat 40 daq',
    lessons: 21,
    progress: 12,
    color: 'teal',
    image: 'https://picsum.photos/seed/nova-c3/600/400',
    rating: 4.7,
    students: 2245,
    description: 'Python, Pandas va zamonaviy vizualizatsiya vositalari bilan ma\'lumotlarni tahlil qilishni o\'rganing.',
    curriculum: [
      { id: 'l1', title: 'Python va Pandas asoslari', duration: '22:00', done: true },
      { id: 'l2', title: 'Ma\'lumotlarni tozalash', duration: '19:20', done: false },
      { id: 'l3', title: 'Vizualizatsiya: Matplotlib va Seaborn', duration: '26:10', done: false },
      { id: 'l4', title: 'Amaliy loyiha: savdo tahlili', duration: '30:00', done: false },
    ],
  },
  {
    id: 'c4',
    title: 'UX/UI dizayn tamoyillari',
    category: 'Dizayn',
    instructor: 'Dilnoza Ergasheva',
    level: 'Boshlang\'ich',
    duration: '7 soat 15 daq',
    lessons: 18,
    progress: 0,
    color: 'signal',
    image: 'https://picsum.photos/seed/nova-c4/600/400',
    rating: 4.9,
    students: 4012,
    description: 'Foydalanuvchi tajribasi va interfeys dizaynining asosiy tamoyillarini amaliy misollar orqali o\'rganing.',
    curriculum: [
      { id: 'l1', title: 'Dizayn tafakkuri', duration: '16:40', done: false },
      { id: 'l2', title: 'Rang va tipografiya', duration: '21:15', done: false },
      { id: 'l3', title: 'Figma\'da prototip yaratish', duration: '24:50', done: false },
    ],
  },
]

export const quizzes = [
  {
    id: 'q1',
    courseId: 'c1',
    title: 'Neyron tarmoqlar — bilim tekshiruvi',
    questions: [
      {
        id: 'q1-1',
        text: 'Neyron tarmoqdagi "og\'irlik" (weight) nimani anglatadi?',
        options: [
          'Modelning fayl hajmini',
          'Kirish qiymatining ahamiyat darajasini',
          'Serverning ishlash tezligini',
          'Ma\'lumotlar bazasi hajmini',
        ],
        answer: 1,
      },
      {
        id: 'q1-2',
        text: 'Quyidagilardan qaysi biri aktivatsiya funksiyasi hisoblanadi?',
        options: ['ReLU', 'SQL', 'HTTP', 'JSON'],
        answer: 0,
      },
      {
        id: 'q1-3',
        text: 'Backpropagation nima uchun ishlatiladi?',
        options: [
          'Ma\'lumotlarni saqlash uchun',
          'Xatolikni orqaga tarqatib og\'irliklarni yangilash uchun',
          'Serverni qayta ishga tushirish uchun',
          'Rasmlarni siqish uchun',
        ],
        answer: 1,
      },
      {
        id: 'q1-4',
        text: 'Transformer arxitekturasining asosiy mexanizmi qanday ataladi?',
        options: ['Convolution', 'Attention', 'Pooling', 'Encryption'],
        answer: 1,
      },
    ],
  },
]

export const homeworks = [
  {
    id: 'h1',
    courseId: 'c1',
    title: 'Oddiy neyron tarmoq diagrammasini chizing',
    deadline: '2026-07-22',
    status: 'pending',
    description: 'Kirish, yashirin va chiqish qatlamlaridan iborat 3 qatlamli neyron tarmoq sxemasini chizib, har bir qatlam vazifasini tushuntiring.',
  },
  {
    id: 'h2',
    courseId: 'c2',
    title: 'GSAP bilan scroll animatsiya yarating',
    deadline: '2026-07-18',
    status: 'submitted',
    description: 'ScrollTrigger yordamida kamida 3 ta bosqichli reveal animatsiyasini amalga oshiring.',
  },
  {
    id: 'h3',
    courseId: 'c3',
    title: 'CSV faylni tahlil qilish',
    deadline: '2026-07-30',
    status: 'pending',
    description: 'Berilgan savdo ma\'lumotlari asosida oylik daromad grafigini tuzing.',
  },
  {
    id: 'h4',
    courseId: 'c1',
    title: 'AI etikasi bo\'yicha insho',
    deadline: '2026-07-10',
    status: 'graded',
    grade: 92,
    description: 'AI texnologiyalaridan foydalanishning axloqiy jihatlari haqida 500 so\'zlik insho yozing.',
  },
]

export const liveLessons = [
  {
    id: 'live1',
    title: 'AI modellarini fine-tune qilish amaliyoti',
    instructor: 'Dr. Aziz Karimov',
    date: '2026-07-17',
    time: '18:00',
    duration: '90 daq',
    status: 'upcoming',
    attendees: 214,
  },
  {
    id: 'live2',
    title: 'Frontend arxitektura: Savol-javob sessiyasi',
    instructor: 'Nilufar Rashidova',
    date: '2026-07-16',
    time: '20:00',
    duration: '60 daq',
    status: 'live',
    attendees: 89,
  },
  {
    id: 'live3',
    title: 'Data Science loyihalarini himoya qilish',
    instructor: 'Jahongir Nurmatov',
    date: '2026-07-20',
    time: '17:30',
    duration: '75 daq',
    status: 'upcoming',
    attendees: 156,
  },
]

export const certificates = [
  {
    id: 'cert1',
    courseTitle: 'Frontend Asoslari: HTML va CSS',
    issuedDate: '2026-05-14',
    grade: 'A',
    credentialId: 'NOVA-88213-AX',
  },
]

export const weeklyProgress = [
  { day: 'Dush', minutes: 42 },
  { day: 'Sesh', minutes: 65 },
  { day: 'Chor', minutes: 30 },
  { day: 'Pay', minutes: 78 },
  { day: 'Jum', minutes: 55 },
  { day: 'Shan', minutes: 90 },
  { day: 'Yak', minutes: 24 },
]

export const skillRadar = [
  { skill: 'AI asoslari', value: 78 },
  { skill: 'Frontend', value: 62 },
  { skill: 'Data Science', value: 35 },
  { skill: 'Dizayn', value: 20 },
  { skill: 'Algoritmlar', value: 55 },
]

export const adminStats = {
  totalStudents: 8624,
  activeToday: 1342,
  totalCourses: 46,
  completionRate: 71,
  revenue: 284500000,
  newSignupsWeek: 312,
}

export const enrollmentTrend = [
  { month: 'Fev', students: 4200 },
  { month: 'Mar', students: 4850 },
  { month: 'Apr', students: 5600 },
  { month: 'May', students: 6300 },
  { month: 'Iyun', students: 7400 },
  { month: 'Iyul', students: 8624 },
]

export const courseDistribution = [
  { name: 'AI & Data', value: 34 },
  { name: 'Dasturlash', value: 28 },
  { name: 'Dizayn', value: 20 },
  { name: 'Biznes', value: 18 },
]

export const studentsList = [
  { id: 's1', name: 'Madina Yusupova', email: 'madina@nova.uz', courses: 4, progress: 68, status: 'active' },
  { id: 's2', name: 'Otabek Tursunov', email: 'otabek@nova.uz', courses: 2, progress: 45, status: 'active' },
  { id: 's3', name: 'Kamola Rahimova', email: 'kamola@nova.uz', courses: 6, progress: 91, status: 'active' },
  { id: 's4', name: 'Diyorbek Xolmatov', email: 'diyor@nova.uz', courses: 1, progress: 12, status: 'inactive' },
  { id: 's5', name: 'Sevinch Qodirova', email: 'sevinch@nova.uz', courses: 3, progress: 77, status: 'active' },
  { id: 's6', name: 'Bekzod Yoldoshev', email: 'bekzod@nova.uz', courses: 5, progress: 54, status: 'active' },
]

export const aiTeacherSuggestions = [
  'Transformer arxitekturasini sodda tilda tushuntir',
  'Bu darsdan test savollarini tuzib ber',
  'Mavzu bo\'yicha qo\'shimcha manbalar tavsiya qil',
  'Men tushunmagan joyni qayta sodda qilib ayt',
]

export const aiChatSuggestions = [
  'Bugungi topshiriqlarimni ro\'yxatla',
  'Qaysi kursni keyin o\'rganishim kerak?',
  'O\'quv rejamni tuzishga yordam ber',
  'Sertifikat olish uchun nima qilishim kerak?',
]
