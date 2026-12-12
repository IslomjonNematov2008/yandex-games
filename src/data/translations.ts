import { GameCategory, LanguageCode } from '../types/game';

interface TranslationDict {
  nav: {
    home: string;
    library: string;
    favorites: string;
    leaderboard: string;
    profile: string;
    settings: string;
  };
  home: {
    heroEyebrow: string;
    heroTitle: string;
    heroDesc: string;
    playFeatured: string;
    browseAll: string;
    trendingCategories: string;
    recentlyPlayed: string;
    popularGames: string;
    recommendedGames: string;
    featuredGames: string;
    viewAll: string;
    playsLabel: string;
  };
  library: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    sortPopular: string;
    sortRating: string;
    sortAlpha: string;
    noResults: string;
    resetFilters: string;
    gamesCount: string;
  };
  player: {
    backToLibrary: string;
    restart: string;
    fullscreen: string;
    exitFullscreen: string;
    favorite: string;
    favorited: string;
    soundOn: string;
    soundOff: string;
    personalBest: string;
    aboutGame: string;
    controls: string;
    relatedGames: string;
    iframeMode: string;
    builtInMode: string;
    iframeHint: string;
    loadUrl: string;
  };
  favorites: {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDesc: string;
    exploreGames: string;
    remove: string;
  };
  leaderboard: {
    title: string;
    subtitle: string;
    allGames: string;
    sortByPoints: string;
    sortByRecent: string;
    rank: string;
    player: string;
    game: string;
    score: string;
    you: string;
  };
  profile: {
    title: string;
    subtitle: string;
    usernameLabel: string;
    chooseAvatar: string;
    saveProfile: string;
    savedMessage: string;
    statsPlayed: string;
    statsFavorites: string;
    statsBestScore: string;
    playedGames: string;
    favoriteGames: string;
    noPlayedYet: string;
    noFavoritesYet: string;
  };
  settings: {
    title: string;
    subtitle: string;
    appearance: string;
    themeDesc: string;
    darkTheme: string;
    lightTheme: string;
    audio: string;
    soundLabel: string;
    soundDesc: string;
    volumeLabel: string;
    testSound: string;
    language: string;
    languageDesc: string;
    resetZone: string;
    resetDesc: string;
    resetButton: string;
    confirmReset: string;
    cancel: string;
    resetDone: string;
  };
  common: {
    playNow: string;
    plays: string;
  };
  categories: Record<GameCategory, string>;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDict> = {
  en: {
    nav: {
      home: 'Home',
      library: 'Library',
      favorites: 'Favorites',
      leaderboard: 'Leaderboard',
      profile: 'Profile',
      settings: 'Settings',
    },
    home: {
      heroEyebrow: 'Instant Browser Arcade',
      heroTitle: 'Play Curated Mini-Games Without Waiting',
      heroDesc:
        'Jump straight into arcade classics, strategic duels, racing sprints, and brain puzzles — zero downloads, instant restarts, and local high-score tracking.',
      playFeatured: 'Play Neon Snake',
      browseAll: 'Explore Library',
      trendingCategories: 'Trending Categories',
      recentlyPlayed: 'Recently Played',
      popularGames: 'Popular Games',
      recommendedGames: 'Recommended For You',
      featuredGames: 'Featured Picks',
      viewAll: 'View All',
      playsLabel: 'plays',
    },
    library: {
      title: 'Game Library',
      subtitle: 'Browse every playable title across action, puzzles, racing, sports, and strategy.',
      searchPlaceholder: 'Search games by title or genre...',
      allCategories: 'All',
      sortPopular: 'Most Popular',
      sortRating: 'Highest Rated',
      sortAlpha: 'Alphabetical',
      noResults: 'No games matched your current filter.',
      resetFilters: 'Clear Filters',
      gamesCount: 'games',
    },
    player: {
      backToLibrary: 'Back to Library',
      restart: 'Restart',
      fullscreen: 'Fullscreen',
      exitFullscreen: 'Exit Fullscreen',
      favorite: 'Save',
      favorited: 'Saved',
      soundOn: 'Sound On',
      soundOff: 'Muted',
      personalBest: 'Personal Best',
      aboutGame: 'About This Game',
      controls: 'Controls',
      relatedGames: 'Related Games',
      iframeMode: 'HTML5 Embed Frame',
      builtInMode: 'Built-in Game',
      iframeHint: 'Load a permitted HTML5 game URL inside a sandboxed iframe:',
      loadUrl: 'Load Frame',
    },
    favorites: {
      title: 'Saved Favorites',
      subtitle: 'Quick access to the games you bookmarked locally in this browser.',
      emptyTitle: 'No favorite games yet',
      emptyDesc: 'Tap the heart button on any game card or inside the player to save it here.',
      exploreGames: 'Browse Games',
      remove: 'Remove',
    },
    leaderboard: {
      title: 'Leaderboard',
      subtitle: 'Local arena rankings combining community benchmarks with your best scores.',
      allGames: 'All Games',
      sortByPoints: 'Highest Points',
      sortByRecent: 'Most Recent',
      rank: 'Rank',
      player: 'Player',
      game: 'Game',
      score: 'Points',
      you: 'You',
    },
    profile: {
      title: 'Player Profile',
      subtitle: 'Customize your local handle, select an avatar, and track your game history.',
      usernameLabel: 'Display Name',
      chooseAvatar: 'Select Avatar',
      saveProfile: 'Save Profile',
      savedMessage: 'Profile updated locally.',
      statsPlayed: 'Games Played',
      statsFavorites: 'Favorites',
      statsBestScore: 'Top Score',
      playedGames: 'Played Games',
      favoriteGames: 'Favorite Games',
      noPlayedYet: 'Launch any game to record your play history.',
      noFavoritesYet: 'Save games to see your favorites here.',
    },
    settings: {
      title: 'Settings',
      subtitle: 'Adjust visual theme, sound synthesizer preferences, language, and local storage.',
      appearance: 'Appearance',
      themeDesc: 'Switch between dark arena mode and crisp daylight mode.',
      darkTheme: 'Dark Mode',
      lightTheme: 'Light Mode',
      audio: 'Audio Feedback',
      soundLabel: 'Game Sound Effects',
      soundDesc: 'Synthesized moves, captures, and victory chimes.',
      volumeLabel: 'Master Volume',
      testSound: 'Test Sound',
      language: 'Language',
      languageDesc: 'Choose your preferred interface language.',
      resetZone: 'Local Data',
      resetDesc: 'Clear saved profile, favorites, play history, and scores from this browser.',
      resetButton: 'Reset Local Settings',
      confirmReset: 'Confirm Reset',
      cancel: 'Cancel',
      resetDone: 'All local data has been reset to defaults.',
    },
    common: {
      playNow: 'Play',
      plays: 'plays',
    },
    categories: {
      Action: 'Action',
      Adventure: 'Adventure',
      Racing: 'Racing',
      Puzzle: 'Puzzle',
      Strategy: 'Strategy',
      Sports: 'Sports',
      Arcade: 'Arcade',
      Multiplayer: 'Multiplayer',
    },
  },
  uz: {
    nav: {
      home: 'Bosh sahifa',
      library: 'Kutubxona',
      favorites: 'Sevimlilar',
      leaderboard: 'Reyting',
      profile: 'Profil',
      settings: 'Sozlamalar',
    },
    home: {
      heroEyebrow: 'Tezkor Brauzer Arkadasi',
      heroTitle: 'Kutmasdan Eng Sara Mini-O‘yinlarni O‘ynang',
      heroDesc:
        'Arkada klassikasi, mantiqiy boshqotirmalar, poyga va strategik bellashuvlarga darhol qo‘shiling — yuklab olishsiz va mahalliy rekordlar bilan.',
      playFeatured: 'Neon Snake O‘ynash',
      browseAll: 'Kutubxonani Ko‘rish',
      trendingCategories: 'Ommabop Yo‘nalishlar',
      recentlyPlayed: 'Yaqinda O‘ynalganlar',
      popularGames: 'Mashhur O‘yinlar',
      recommendedGames: 'Siz Uchun Tavsiyalar',
      featuredGames: 'Tanlangan O‘yinlar',
      viewAll: 'Barchasi',
      playsLabel: 'o‘yin',
    },
    library: {
      title: 'O‘yinlar Kutubxonasi',
      subtitle: 'Ekshn, boshqotirma, poyga, sport va strategiya janrlaridagi barcha o‘yinlar.',
      searchPlaceholder: 'O‘yin nomi yoki janri bo‘yicha qidirish...',
      allCategories: 'Barchasi',
      sortPopular: 'Eng Mashhur',
      sortRating: 'Yuqori Reyting',
      sortAlpha: 'Alifbo Tartibida',
      noResults: 'Sizning so‘rovingiz bo‘yicha o‘yin topilmadi.',
      resetFilters: 'Filterni Tozalash',
      gamesCount: 'ta o‘yin',
    },
    player: {
      backToLibrary: 'Kutubxonaga qaytish',
      restart: 'Qayta boshlash',
      fullscreen: 'To‘liq ekran',
      exitFullscreen: 'Ekrandan chiqish',
      favorite: 'Saqlash',
      favorited: 'Saqlandi',
      soundOn: 'Ovoz yoqilgan',
      soundOff: 'Ovozsiz',
      personalBest: 'Shaxsiy Rekord',
      aboutGame: 'O‘yin Haqida',
      controls: 'Boshqaruv',
      relatedGames: 'O‘xshash O‘yinlar',
      iframeMode: 'HTML5 Iframe Rejimi',
      builtInMode: 'Ichki O‘yin',
      iframeHint: 'Ruxsat etilgan HTML5 o‘yin havolasini sandboxed iframe orqali oching:',
      loadUrl: 'Ochish',
    },
    favorites: {
      title: 'Sevimli O‘yinlar',
      subtitle: 'Brauzeringizda mahalliy saqlangan sevimli o‘yinlaringiz.',
      emptyTitle: 'Hozircha sevimlilar yo‘q',
      emptyDesc: 'Istalgan o‘yin kartasidagi yurakcha tugmasini bosib bu yerga saqlang.',
      exploreGames: 'O‘yinlarni Ko‘rish',
      remove: 'O‘chirish',
    },
    leaderboard: {
      title: 'Reyting Jadvali',
      subtitle: 'Mahalliy arena rekordlari va sizning eng yaxshi natijalaringiz.',
      allGames: 'Barcha O‘yinlar',
      sortByPoints: 'Eng Ko‘p Ball',
      sortByRecent: 'Eng So‘nggi',
      rank: 'O‘rin',
      player: 'O‘yinchi',
      game: 'O‘yin',
      score: 'Ball',
      you: 'Siz',
    },
    profile: {
      title: 'O‘yinchi Profili',
      subtitle: 'Foydalanuvchi nomini tanlang, avatar belgilang va natijalaringizni kuzating.',
      usernameLabel: 'Foydalanuvchi Nomi',
      chooseAvatar: 'Avatar Tanlash',
      saveProfile: 'Profilni Saqlash',
      savedMessage: 'Profil mahalliy xotiraga saqlandi.',
      statsPlayed: 'O‘ynalgan O‘yinlar',
      statsFavorites: 'Sevimlilar',
      statsBestScore: 'Eng Yuqori Ball',
      playedGames: 'O‘ynalgan O‘yinlar',
      favoriteGames: 'Sevimli O‘yinlar',
      noPlayedYet: 'Tarixni ko‘rish uchun biror o‘yinni boshlang.',
      noFavoritesYet: 'Sevimlilar ro‘yxati bo‘sh.',
    },
    settings: {
      title: 'Sozlamalar',
      subtitle: 'Mavzu, ovoz effektlari, til va mahalliy ma’lumotlarni boshqaring.',
      appearance: 'Tashqi Ko‘rinish',
      themeDesc: 'Qorong‘i arena yoki yorug‘ kunduzgi mavzuni tanlang.',
      darkTheme: 'Qorong‘i Mavzu',
      lightTheme: 'Yorug‘ Mavzu',
      audio: 'Ovoz Effektlari',
      soundLabel: 'O‘yin Ovozlarini Yoqish',
      soundDesc: 'Harakatlar, ballar va g‘alaba signallari.',
      volumeLabel: 'Ovoz Balandligi',
      testSound: 'Ovozni Sinash',
      language: 'Til',
      languageDesc: 'Interfeys tilini tanlang.',
      resetZone: 'Mahalliy Ma’lumotlar',
      resetDesc: 'Profil, sevimlilar, tarix va barcha ballarni brauzerdan o‘chirish.',
      resetButton: 'Sozlamalarni Tiklash',
      confirmReset: 'Tasdiqlash',
      cancel: 'Bekor qilish',
      resetDone: 'Barcha mahalliy ma’lumotlar boshlang‘ich holatga qaytarildi.',
    },
    common: {
      playNow: 'O‘ynash',
      plays: 'marta',
    },
    categories: {
      Action: 'Ekshn',
      Adventure: 'Sarguzasht',
      Racing: 'Poyga',
      Puzzle: 'Boshqotirma',
      Strategy: 'Strategiya',
      Sports: 'Sport',
      Arcade: 'Arkada',
      Multiplayer: 'Ko‘p o‘yinchili',
    },
  },
  ru: {
    nav: {
      home: 'Главная',
      library: 'Каталог',
      favorites: 'Избранное',
      leaderboard: 'Лидеры',
      profile: 'Профиль',
      settings: 'Настройки',
    },
    home: {
      heroEyebrow: 'Мгновенный Игровой Портал',
      heroTitle: 'Играйте в Лучшие Мини-Игры Без Ожидания',
      heroDesc:
        'Аркадная классика, стратегические дуэли, гонки и головоломки прямо в браузере — без загрузок, с мгновенным рестартом и таблицей рекордов.',
      playFeatured: 'Играть в Neon Snake',
      browseAll: 'Открыть Каталог',
      trendingCategories: 'Популярные Категории',
      recentlyPlayed: 'Недавние Игры',
      popularGames: 'Популярные Игры',
      recommendedGames: 'Рекомендуем Вам',
      featuredGames: 'Выбор Редакции',
      viewAll: 'Смотреть все',
      playsLabel: 'запусков',
    },
    library: {
      title: 'Библиотека Игр',
      subtitle: 'Все доступные игры: экшн, головоломки, гонки, спорт и стратегии.',
      searchPlaceholder: 'Поиск по названию или жанру...',
      allCategories: 'Все',
      sortPopular: 'По популярности',
      sortRating: 'По рейтингу',
      sortAlpha: 'По алфавиту',
      noResults: 'По вашему запросу игры не найдены.',
      resetFilters: 'Сбросить фильтры',
      gamesCount: 'игр',
    },
    player: {
      backToLibrary: 'Назад в каталог',
      restart: 'Рестарт',
      fullscreen: 'На весь экран',
      exitFullscreen: 'Выйти из полного экрана',
      favorite: 'В избранное',
      favorited: 'В избранном',
      soundOn: 'Звук вкл',
      soundOff: 'Без звука',
      personalBest: 'Личный Рекорд',
      aboutGame: 'Об Игре',
      controls: 'Управление',
      relatedGames: 'Похожие Игры',
      iframeMode: 'HTML5 Iframe Плеер',
      builtInMode: 'Встроенная Игра',
      iframeHint: 'Запустите разрешённую HTML5-игру по ссылке в безопасном iframe:',
      loadUrl: 'Загрузить',
    },
    favorites: {
      title: 'Избранные Игры',
      subtitle: 'Быстрый доступ к играм, сохранённым локально в вашем браузере.',
      emptyTitle: 'Список избранного пуст',
      emptyDesc: 'Нажмите на значок сердца на карточке игры или в плеере, чтобы добавить её сюда.',
      exploreGames: 'Перейти в каталог',
      remove: 'Удалить',
    },
    leaderboard: {
      title: 'Таблица Лидеров',
      subtitle: 'Локальный рейтинг арены с вашими лучшими результатами.',
      allGames: 'Все Игры',
      sortByPoints: 'По очкам',
      sortByRecent: 'Недавние',
      rank: 'Место',
      player: 'Игрок',
      game: 'Игра',
      score: 'Очки',
      you: 'Вы',
    },
    profile: {
      title: 'Профиль Игрока',
      subtitle: 'Выберите никнейм, аватар и отслеживайте историю ваших игр.',
      usernameLabel: 'Имя игрока',
      chooseAvatar: 'Выбрать аватар',
      saveProfile: 'Сохранить профиль',
      savedMessage: 'Профиль сохранён локально.',
      statsPlayed: 'Сыграно игр',
      statsFavorites: 'Избранное',
      statsBestScore: 'Лучший счёт',
      playedGames: 'История игр',
      favoriteGames: 'Избранные игры',
      noPlayedYet: 'Запустите любую игру, чтобы увидеть историю.',
      noFavoritesYet: 'Добавьте игры в избранное.',
    },
    settings: {
      title: 'Настройки',
      subtitle: 'Управляйте темой оформления, звуком, языком и локальными данными.',
      appearance: 'Оформление',
      themeDesc: 'Переключайтесь между тёмной ареной и светлой темой.',
      darkTheme: 'Тёмная тема',
      lightTheme: 'Светлая тема',
      audio: 'Звук',
      soundLabel: 'Игровые звуковые эффекты',
      soundDesc: 'Синтезированные сигналы ходов, очков и побед.',
      volumeLabel: 'Громкость',
      testSound: 'Проверить звук',
      language: 'Язык',
      languageDesc: 'Выберите язык интерфейса.',
      resetZone: 'Локальные данные',
      resetDesc: 'Удалить сохранённый профиль, избранное, историю и рекорды.',
      resetButton: 'Сбросить настройки',
      confirmReset: 'Подтвердить сброс',
      cancel: 'Отмена',
      resetDone: 'Все локальные данные сброшены.',
    },
    common: {
      playNow: 'Играть',
      plays: 'игр',
    },
    categories: {
      Action: 'Экшн',
      Adventure: 'Приключения',
      Racing: 'Гонки',
      Puzzle: 'Головоломки',
      Strategy: 'Стратегии',
      Sports: 'Спорт',
      Arcade: 'Аркады',
      Multiplayer: 'Мультиплеер',
    },
  },
};
