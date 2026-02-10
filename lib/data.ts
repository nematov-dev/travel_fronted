export interface Place {
  id: string
  name: Record<string, string>
  description: Record<string, string>
  longDescription: Record<string, string>
  image: string
  gallery: string[]
  rating: number
  reviewCount: number
  coordinates: { x: number; y: number }
  category: string
  categories: string[]
  highlights: string[]
}

export interface Review {
  id: string
  userId: string
  userName: string
  userAvatar: string
  placeId: string
  rating: number
  text: string
  date: string
}

export interface TravelMoment {
  id: string
  userId: string
  userName: string
  userAvatar: string
  image: string
  caption: string
  location: string
  likes: number
  comments: Comment[]
  liked: boolean
  date: string
}

export interface Comment {
  id: string
  userId: string
  userName: string
  userAvatar: string
  text: string
  date: string
}

export interface ChatMessage {
  id: string
  userId: string
  userName: string
  userAvatar: string
  text: string
  timestamp: string
}

export interface UserProfile {
  id: string
  name: string
  email: string
  avatar: string
  bio: string
  location: string
  joinDate: string
  momentsCount: number
  badges: Badge[]
  moments: TravelMoment[]
}

export interface Badge {
  id: string
  name: string
  icon: string
  description: string
  earned: boolean
  progress: number
  total: number
}

export const places: Place[] = [
  {
    id: "samarkand",
    name: { en: "Samarkand", uz: "Samarqand", ru: "Самарканд" },
    description: {
      en: "The jewel of the Silk Road, home to the magnificent Registan Square and ancient trading routes.",
      uz: "Ipak yo'lining gavhari, ulug'vor Registon maydoni va qadimiy savdo yo'llari joylashgan.",
      ru: "Жемчужина Шёлкового пути, дом величественной площади Регистан и древних торговых путей.",
    },
    longDescription: {
      en: "Samarkand is one of the oldest inhabited cities in Central Asia. Prospering from its location on the Silk Road between China and the Mediterranean, at times it was one of the greatest cities of Central Asia. The Registan Square is framed by three stunning madrasahs adorned with intricate tilework in shades of turquoise, gold, and cobalt blue. Founded in the 7th century BC, the city has been a cradle of culture at the crossroads of world civilizations.",
      uz: "Samarqand Markaziy Osiyodagi eng qadimiy aholi yashagan shaharlardan biri. Xitoy va O'rta er dengizi orasidagi Ipak yo'lidagi joylashuvi tufayli gullab-yashnagan.",
      ru: "Самарканд - один из старейших обитаемых городов Центральной Азии. Процветая благодаря своему расположению на Шёлковом пути.",
    },
    image: "/images/hero-samarkand.jpg",
    gallery: ["/images/hero-samarkand.jpg", "/images/bukhara.jpg", "/images/khiva.jpg"],
    rating: 4.9,
    reviewCount: 2847,
    coordinates: { x: 55, y: 48 },
    category: "Historic City",
    highlights: ["Registan Square", "Shah-i-Zinda", "Bibi-Khanym Mosque", "Gur-e-Amir"],
  },
  {
    id: "bukhara",
    name: { en: "Bukhara", uz: "Buxoro", ru: "Бухара" },
    description: {
      en: "A living museum of medieval Islamic architecture with over 140 protected monuments.",
      uz: "140 dan ortiq himoyalangan yodgorlik bilan o'rta asrlar islom me'morchiligining tirik muzeyi.",
      ru: "Живой музей средневековой исламской архитектуры с более чем 140 охраняемыми памятниками.",
    },
    longDescription: {
      en: "Bukhara is a UNESCO World Heritage site and one of the most complete examples of a medieval city in Central Asia. With over 140 architectural monuments, it's a veritable open-air museum of medieval architecture. The city was one of the main centers of Persian civilization and has been one of the main centers of Islamic theology and culture.",
      uz: "Buxoro UNESCO Jahon merosi ro'yxatiga kiritilgan va Markaziy Osiyodagi o'rta asrlar shahrining eng to'liq namunalaridan biri.",
      ru: "Бухара - объект Всемирного наследия ЮНЕСКО и один из наиболее полных примеров средневекового города в Центральной Азии.",
    },
    image: "/images/bukhara.jpg",
    gallery: ["/images/bukhara.jpg", "/images/hero-samarkand.jpg", "/images/khiva.jpg"],
    rating: 4.8,
    reviewCount: 1923,
    coordinates: { x: 40, y: 42 },
    category: "UNESCO Heritage",
    highlights: ["Kalon Minaret", "Ark Fortress", "Lyab-i-Hauz", "Bolo Haouz Mosque"],
  },
  {
    id: "khiva",
    name: { en: "Khiva", uz: "Xiva", ru: "Хива" },
    description: {
      en: "Step into a fairy tale at this perfectly preserved ancient walled city in the Kyzylkum Desert.",
      uz: "Qizilqum cho'lidagi mukammal saqlanib qolgan qadimiy devor bilan o'ralgan shaharda ertak dunyosiga qadaming.",
      ru: "Шагните в сказку этого прекрасно сохранившегося древнего города-крепости в пустыне Кызылкум.",
    },
    longDescription: {
      en: "Khiva's inner fortress, the Ichan-Kala, is a UNESCO World Heritage Site and one of the most perfectly preserved ancient cities in the world. Walking through its gates is like stepping back in time to the era of the Silk Road. The city features stunning minarets, madrasahs, and palaces adorned with intricate tile work.",
      uz: "Xivaning ichki qal'asi Ichan-Qal'a UNESCO Jahon merosi ob'ekti va dunyodagi eng mukammal saqlanib qolgan qadimiy shaharlardan biri.",
      ru: "Внутренняя крепость Хивы, Ичан-Кала, является объектом Всемирного наследия ЮНЕСКО.",
    },
    image: "/images/khiva.jpg",
    gallery: ["/images/khiva.jpg", "/images/bukhara.jpg", "/images/hero-samarkand.jpg"],
    rating: 4.7,
    reviewCount: 1456,
    coordinates: { x: 22, y: 35 },
    category: "Walled City",
    highlights: ["Ichan-Kala", "Kalta Minor", "Tosh-Hovli Palace", "Islam Khodja Minaret"],
  },
  {
    id: "tashkent",
    name: { en: "Tashkent", uz: "Toshkent", ru: "Ташкент" },
    description: {
      en: "The vibrant capital blending Soviet-era grandeur with modern Central Asian cosmopolitan energy.",
      uz: "Sovet davrining ulug'vorligi bilan zamonaviy Markaziy Osiyo kosmopolitik energiyasini uyg'unlashtirgan jonli poytaxt.",
      ru: "Яркая столица, сочетающая советское величие с современной центральноазиатской космополитической энергией.",
    },
    longDescription: {
      en: "Tashkent is the capital and largest city of Uzbekistan. It is a modern metropolis that blends the architectural grandeur of the Soviet era with the ancient traditions of Central Asia. Home to beautiful mosques, bustling bazaars like Chorsu, and a world-class metro system with ornately decorated stations.",
      uz: "Toshkent O'zbekistonning poytaxti va eng katta shahri.",
      ru: "Ташкент - столица и крупнейший город Узбекистана.",
    },
    image: "/images/tashkent.jpg",
    gallery: ["/images/tashkent.jpg", "/images/hero-samarkand.jpg", "/images/bukhara.jpg"],
    rating: 4.5,
    reviewCount: 3210,
    coordinates: { x: 65, y: 28 },
    category: "Capital City",
    highlights: ["Chorsu Bazaar", "Amir Timur Square", "Minor Mosque", "Tashkent Metro"],
  },
  {
    id: "shahrisabz",
    name: { en: "Shahrisabz", uz: "Shahrisabz", ru: "Шахрисабз" },
    description: {
      en: "Birthplace of Amir Timur, featuring the dramatic ruins of his grand Ak-Saray Palace.",
      uz: "Amir Temurning tug'ilgan joyi, uning ulkan Oq saroy saroyining hayratlanarli xarobalari.",
      ru: "Родина Амира Тимура, с впечатляющими руинами его грандиозного дворца Ак-Сарай.",
    },
    longDescription: {
      en: "Shahrisabz, the birthplace of the great conqueror Amir Timur (Tamerlane), is a UNESCO World Heritage Site located south of Samarkand. The city's centerpiece is the remains of the spectacular Ak-Saray Palace, whose massive entrance arch still hints at the palace's former grandeur.",
      uz: "Shahrisabz, buyuk istilogar Amir Temurning tug'ilgan joyi.",
      ru: "Шахрисабз, родина великого завоевателя Амира Тимура.",
    },
    image: "/images/shahrisabz.jpg",
    gallery: ["/images/shahrisabz.jpg", "/images/hero-samarkand.jpg", "/images/bukhara.jpg"],
    rating: 4.6,
    reviewCount: 876,
    coordinates: { x: 58, y: 58 },
    category: "Historic Site",
    highlights: ["Ak-Saray Palace", "Dorut Tilavat", "Kok Gumbaz Mosque", "Timur's Statue"],
  },
  {
    id: "fergana",
    name: { en: "Fergana Valley", uz: "Farg'ona vodiysi", ru: "Ферганская долина" },
    description: {
      en: "A lush, fertile valley famous for its silk production, ceramics, and traditional craftsmanship.",
      uz: "Ipak ishlab chiqarish, kulolchilik va an'anaviy hunarmandchiligi bilan mashhur yashil, hosildor vodiy.",
      ru: "Плодородная долина, знаменитая производством шёлка, керамикой и традиционными ремёслами.",
    },
    longDescription: {
      en: "The Fergana Valley is one of the most densely populated and fertile regions in Central Asia. Known for centuries as a center of silk production and traditional craftsmanship, the valley offers visitors a unique glimpse into Uzbekistan's artisanal heritage. The region is dotted with workshops producing exquisite ikat fabrics, ceramics, and woodwork.",
      uz: "Farg'ona vodiysi Markaziy Osiyodagi eng zich aholi yashaydigan va hosildor mintaqalardan biri.",
      ru: "Ферганская долина - один из самых густонаселённых и плодородных регионов Центральной Азии.",
    },
    image: "/images/fergana.jpg",
    gallery: ["/images/fergana.jpg", "/images/hero-samarkand.jpg", "/images/khiva.jpg"],
    rating: 4.4,
    reviewCount: 645,
    coordinates: { x: 78, y: 32 },
    category: "Natural Region",
    highlights: ["Silk Workshops", "Rishtan Ceramics", "Margilan Bazaar", "Kuva Archaeological Site"],
  },
]

export const sampleReviews: Review[] = [
  {
    id: "r1",
    userId: "u1",
    userName: "Sarah Johnson",
    userAvatar: "",
    placeId: "samarkand",
    rating: 5,
    text: "Absolutely breathtaking! The Registan Square at sunset is something you'll never forget. The tilework is even more stunning in person.",
    date: "2025-12-15",
  },
  {
    id: "r2",
    userId: "u2",
    userName: "Marco Rossi",
    userAvatar: "",
    placeId: "samarkand",
    rating: 5,
    text: "One of the most impressive historical sites I've ever visited. The scale and beauty of the architecture is unmatched.",
    date: "2025-11-20",
  },
  {
    id: "r3",
    userId: "u3",
    userName: "Yuki Tanaka",
    userAvatar: "",
    placeId: "samarkand",
    rating: 4,
    text: "Incredible history and beautiful restoration work. Would recommend visiting early morning to avoid crowds.",
    date: "2025-10-08",
  },
  {
    id: "r4",
    userId: "u4",
    userName: "Elena Petrova",
    userAvatar: "",
    placeId: "bukhara",
    rating: 5,
    text: "Walking through Bukhara is like traveling back in time. The Lyab-i-Hauz area is perfect for evening tea.",
    date: "2025-12-01",
  },
  {
    id: "r5",
    userId: "u5",
    userName: "James Wilson",
    userAvatar: "",
    placeId: "khiva",
    rating: 5,
    text: "The most complete medieval city I've ever seen. Every corner has something amazing to discover.",
    date: "2025-11-15",
  },
]

export const sampleMoments: TravelMoment[] = [
  {
    id: "m1",
    userId: "u1",
    userName: "Sarah Johnson",
    userAvatar: "",
    image: "/images/hero-samarkand.jpg",
    caption: "Golden hour at Registan Square. No filter needed when the tilework catches the light like this.",
    location: "Samarkand, Uzbekistan",
    likes: 234,
    comments: [
      {
        id: "c1",
        userId: "u2",
        userName: "Marco Rossi",
        userAvatar: "",
        text: "Stunning shot! What camera did you use?",
        date: "2025-12-16",
      },
      {
        id: "c2",
        userId: "u3",
        userName: "Yuki Tanaka",
        userAvatar: "",
        text: "The colors are incredible! Adding this to my bucket list.",
        date: "2025-12-16",
      },
    ],
    liked: false,
    date: "2025-12-15",
  },
  {
    id: "m2",
    userId: "u2",
    userName: "Marco Rossi",
    userAvatar: "",
    image: "/images/bukhara.jpg",
    caption: "Lost in the ancient streets of Bukhara. Every corner tells a thousand-year-old story.",
    location: "Bukhara, Uzbekistan",
    likes: 189,
    comments: [
      {
        id: "c3",
        userId: "u1",
        userName: "Sarah Johnson",
        userAvatar: "",
        text: "Bukhara is magical! Did you visit the Ark?",
        date: "2025-11-21",
      },
    ],
    liked: true,
    date: "2025-11-20",
  },
  {
    id: "m3",
    userId: "u3",
    userName: "Yuki Tanaka",
    userAvatar: "",
    image: "/images/khiva.jpg",
    caption: "Ichan-Kala at dawn, before the crowds arrive. Pure magic.",
    location: "Khiva, Uzbekistan",
    likes: 312,
    comments: [],
    liked: false,
    date: "2025-10-10",
  },
  {
    id: "m4",
    userId: "u4",
    userName: "Elena Petrova",
    userAvatar: "",
    image: "/images/tashkent.jpg",
    caption: "Modern meets ancient in the heart of Tashkent. This city never ceases to amaze me.",
    location: "Tashkent, Uzbekistan",
    likes: 156,
    comments: [],
    liked: false,
    date: "2025-12-05",
  },
]

export const sampleChatMessages: ChatMessage[] = [
  {
    id: "ch1",
    userId: "u1",
    userName: "Sarah Johnson",
    userAvatar: "",
    text: "Has anyone taken the Afrosiyob train from Tashkent to Samarkand? How was the experience?",
    timestamp: "2025-12-20T10:30:00Z",
  },
  {
    id: "ch2",
    userId: "u2",
    userName: "Marco Rossi",
    userAvatar: "",
    text: "Yes! It's amazing. Only 2 hours and the seats are very comfortable. Book in advance though, it fills up fast.",
    timestamp: "2025-12-20T10:32:00Z",
  },
  {
    id: "ch3",
    userId: "u4",
    userName: "Elena Petrova",
    userAvatar: "",
    text: "Pro tip: visit Samarkand's Siab Bazaar for the best non bread you'll ever taste. Fresh out of the tandoor!",
    timestamp: "2025-12-20T10:35:00Z",
  },
  {
    id: "ch4",
    userId: "u3",
    userName: "Yuki Tanaka",
    userAvatar: "",
    text: "Anyone knows if the Khiva night tour is still running? I heard they light up the whole Ichan-Kala.",
    timestamp: "2025-12-20T10:38:00Z",
  },
  {
    id: "ch5",
    userId: "u5",
    userName: "James Wilson",
    userAvatar: "",
    text: "The weather in December is quite cold. Make sure to bring warm layers if you're visiting now!",
    timestamp: "2025-12-20T10:40:00Z",
  },
]

export const sampleBadges: Badge[] = [
  {
    id: "b1",
    name: "Silk Road Master",
    icon: "route",
    description: "Visit all 6 major Silk Road cities in Uzbekistan",
    earned: true,
    progress: 6,
    total: 6,
  },
  {
    id: "b2",
    name: "Ancient Explorer",
    icon: "compass",
    description: "Explore 10 UNESCO World Heritage sites",
    earned: false,
    progress: 7,
    total: 10,
  },
  {
    id: "b3",
    name: "Cultural Diver",
    icon: "palette",
    description: "Attend 5 traditional cultural events",
    earned: false,
    progress: 3,
    total: 5,
  },
  {
    id: "b4",
    name: "Photo Pro",
    icon: "camera",
    description: "Share 20 travel moments",
    earned: true,
    progress: 20,
    total: 20,
  },
  {
    id: "b5",
    name: "Community Helper",
    icon: "users",
    description: "Help 50 travelers with tips and advice",
    earned: false,
    progress: 32,
    total: 50,
  },
]

export const sampleUser: UserProfile = {
  id: "u1",
  name: "Sarah Johnson",
  email: "sarah@example.com",
  avatar: "",
  bio: "Travel photographer and Silk Road enthusiast. Documenting the beauty of Central Asia one city at a time.",
  location: "London, UK",
  joinDate: "2024-03-15",
  momentsCount: 24,
  badges: sampleBadges,
  moments: sampleMoments.filter((m) => m.userId === "u1"),
}
