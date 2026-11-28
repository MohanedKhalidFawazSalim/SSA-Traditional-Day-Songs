/* ================================================================
   اليوم التراثي السوداني — أغاني وأغاني (JavaScript)
   مشغل موسيقى كامل لـ 8 قوائم تشغيل (50 أغنية) بمسارات الملفات الأصلية
   ================================================================ */

const welcomeGreetings = [
  "حبابكم عشرة", "يا مرحب بيكم", "نورتونا", "مرحبتين حبابكم",
  "أهلين وسهلين", "الدار داركم", "شرفتونا", "انستنا", "حبابك مليون",
  "انست و شرفت", "شوب شوب", "ديهاني اتا", "لوتانينا", "كندي", "نابياوديا", "ماسكا فيونا"
];

/* قوائم التشغيل الثمانية بمسارات الملفات الأصلية دون أي تعديل */
const playlistsData = [
  {
    id: "01-mahmoud-abdel-aziz",
    number: "01",
    title: "محمود عبد العزيز - الأغنية الحديثة",
    shortTitle: "محمود عبد العزيز",
    description: "أعمال الفنان الراحل محمود عبد العزيز التي جددت وجدان الأغنية السودانية الحديثة بروح شبابية وعزف معاصر.",
    songs: [
      {
        id: "al-fat-zaman",
        title: "الفات زمان",
        artist: "محمود عبد العزيز",
        audio: "assets/audios/songs/محمود عبد العزيز _ الفات زمان _mahmoud abdel aziz [kaO5w6i3c-0].mp3"
      },
      {
        id: "zanouba",
        title: "زينوبة",
        artist: "محمود عبد العزيز",
        audio: "assets/audios/songs/محمود عبد العزيز _ زينوبة _ mahmoud abdel aziz, [qZeaPrEeFA4].mp3"
      },
      {
        id: "khawf-al-wajaa",
        title: "خوف الوجع",
        artist: "محمود عبد العزيز",
        audio: "assets/audios/songs/محمود عبد العزيز _ خوف الوجع _ mahmoud abdel aziz [RrhTKLmRlmU].mp3"
      }
    ]
  },
  {
    id: "02-kordofan-darfur-tradition",
    number: "02",
    title: "تراث كردفان ودارفور وغرب السودان",
    shortTitle: "كردفان ودارفور",
    description: "إيقاعات المردوم والجراري وأصوات البادية والجبل من كردفان ودارفور بأصوات رواد الغناء الغربي.",
    songs: [
      {
        id: "abdel-gadir-salim-lemoun-bara",
        title: "ليمون بارا",
        artist: "عبد القادر سالم",
        audio: "assets/audios/songs/ليمون بارا- عبد القادر سالم [1qf3V8CbpVQ].mp3"
      },
      {
        id: "abdel-gadir-salim-hiliya-ya-bassama",
        title: "حلية يا بسامة",
        artist: "عبد القادر سالم",
        audio: "assets/audios/songs/حلية يا بسامة.. عبد القار سالم [XfoXkH3toxw].mp3"
      },
      {
        id: "omar-ehsas-zooli-hoy",
        title: "زولي هووووي",
        artist: "عمر إحساس",
        audio: "assets/audios/songs/أغاني _ زولي هووووي مع الفنان عمر احساس [mp7ypHSoCM4].mp3"
      },
      {
        id: "omar-ehsas-darfur-hamra",
        title: "تراث دارفوري (حمره)",
        artist: "عمر إحساس",
        audio: "assets/audios/songs/عمر إحساس - تراث دارفوري -2-حمره [NYLX9MbWQt8].mp3"
      },
      {
        id: "abdel-rahman-abdallah-sit-al-fereeg",
        title: "ست الفريق",
        artist: "عبد الرحمن عبد الله",
        audio: "assets/audios/songs/عبد الرحمن عبد الله ست الفريق [IM2l1p4dE1Y] (1).mp3"
      },
      {
        id: "abdel-rahman-abdallah-shageesh",
        title: "شقيش",
        artist: "عبد الرحمن عبد الله",
        audio: "assets/audios/songs/عبد الرحمن عبد الله _ شقيش [F64dqeNSPIU].mp3"
      },
      {
        id: "khalil-ismail-jabal-marra",
        title: "جبل مرة",
        artist: "خليل إسماعيل",
        audio: "assets/audios/songs/خليل اسماعيل - جبل مرة - تسجيل تلفزيوني [KhSnDHV5FEk].mp3"
      },
      {
        id: "khalil-ismail-bisahrook-ya-helwa",
        title: "بسحروك يا حلوة",
        artist: "خليل إسماعيل",
        audio: "assets/audios/songs/بسحروك يا حلوة لو شافو الخدود تسجيل قديم - خليل اسماعيل [1xKfpdX1IrA].mp3"
      }
    ]
  },
  {
    id: "03-traditional-hamasa",
    number: "03",
    title: "أغاني الحماسة والتراث الشعبي",
    shortTitle: "الحماسة والتراث",
    description: "أشعار الفروسية والكرم والحماسة الشعبية على إيقاع العرضة والصفقة والربابة والطمبور.",
    songs: [
      {
        id: "khalafalla-hamad-ana-lehom-bagool",
        title: "أنا ليهم بقول كلام",
        artist: "خلف الله حمد",
        audio: "assets/audios/songs/خلف الله حمد انا ليهم بقول كلام [kilKakz_zU4].mp3"
      },
      {
        id: "khalafalla-hamad-sonan-al-baramka",
        title: "سنن البرامكة",
        artist: "خلف الله حمد",
        audio: "assets/audios/songs/خلف الله حمد -- سنن البرامكة [Ly_2dRTv4iY].mp3"
      },
      {
        id: "khalafalla-hamad-al-kandaka",
        title: "الكنداكة",
        artist: "خلف الله حمد",
        audio: "assets/audios/songs/خلف الله حمد - الكنداكه [fxJOtUv5hU4].mp3"
      },
      {
        id: "hamad-alrayah-ajaboni-al-laila-jo",
        title: "عجبوني الليلة جو",
        artist: "حمد الريح والمجموعة",
        audio: "assets/audios/songs/حمد الريح والمجموعة - عجبوني الليلة جو - اغاني واغاني 2010 [N9ZXMGaS_mQ].mp3"
      },
      {
        id: "al-bushra-gad-al-sayed-basaat-shendi",
        title: "باصات شندي قامن شايلات الشباب",
        artist: "البشرى جاد السيد",
        audio: "assets/audios/songs/باصات شندي قامن شايلات الشباب - البشرى جاد السيد [g63VrzwE4Fc].mp3"
      },
      {
        id: "al-bushra-gad-al-sayed-leeh-ya-wazza",
        title: "ليه يا وزة ما بتعومي",
        artist: "البشرى جاد السيد",
        audio: "assets/audios/songs/البشرى جاد السيد - ليه يا وزة ما بتعومي [s3SdOYNuXgg].mp3"
      }
    ]
  },
  {
    id: "04-national-patriotic",
    number: "04",
    title: "الأغاني الوطنية",
    shortTitle: "الأغاني الوطنية",
    description: "أناشيد الاستقلال والانتماء والاعتزاز بأرض السودان وتاريخه الممتد من العطبراوي إلى سيد خليفة والطيب عبد الله.",
    songs: [
      {
        id: "al-atbarawi-ana-soudani",
        title: "أنا سوداني",
        artist: "العطبراوي",
        audio: "assets/audios/songs/العطبراوي انا سوداني [NLf24CkpYt0].mp3"
      },
      {
        id: "al-atbarawi-lan-aheed",
        title: "لن أحيد (نحن الشعوب الكادحون)",
        artist: "العطبراوي",
        audio: "assets/audios/songs/العطبراوي ( لن احيد ) نحن الشعوب الكادحون [wKCpCPjA99Q].mp3"
      },
      {
        id: "sayed-khalifa-kanat-ayam-ya-watani",
        title: "كانت أيام يا وطني",
        artist: "سيد خليفة",
        audio: "assets/audios/songs/سيد خليفة كانت ايام يا وطنى زى الاحلام ياوطنى _ تغريد محمد [03ADeBNuBX8].mp3"
      },
      {
        id: "sayed-khalifa-marhabtain-baladna",
        title: "مرحبتين بلدنا حبابا",
        artist: "سيد خليفة",
        audio: "assets/audios/songs/مرحبتين بلدنا حبابا [G_Ce9f5w-rs].mp3"
      },
      {
        id: "sayed-khalifa-al-faris-al-jahjah",
        title: "الفارس الجحجاح",
        artist: "سيد خليفة",
        audio: "assets/audios/songs/الفنان _ سيد خليفة - الفارس الجحجاح (الاغنية التي غناها للرئيس جعفر نميري) [pj79T3GfMhY].mp3"
      },
      {
        id: "al-tayeb-abdallah-ard-al-habib",
        title: "أرض الحبيب",
        artist: "الطيب عبد الله",
        audio: "assets/audios/songs/الطيب عبدالله - أرض الحبيب Al-Tayeb Abdallah - Ard Alhabib [cf7oaAi6GbU].mp3"
      }
    ]
  },
  {
    id: "05-classic-golden-era",
    number: "05",
    title: "رواد العصر الذهبي",
    shortTitle: "رواد العصر الذهبي",
    description: "قمم الغناء السوداني الكلاسيكي من إذاعة أم درمان والمسارح الكبرى؛ محمد وردي، عثمان حسين، الكابلي، محمد الأمين ورفاقهم.",
    songs: [
      {
        id: "mohammed-wardi-ikajili-kamashka",
        title: "إيكايجلي كمشكا (بالنوبية)",
        artist: "محمد وردي",
        audio: "assets/audios/songs/ايكايجلي كمشكا - محمد وردي [SHdwM15Cjys].mp3"
      },
      {
        id: "osman-hussein-shajan",
        title: "شجن",
        artist: "عثمان حسين",
        audio: "assets/audios/songs/عثمان حسين شجن [pZbpGix6GHs].mp3"
      },
      {
        id: "osman-hussein-min-ajl-hubbi",
        title: "من أجل حبي",
        artist: "عثمان حسين",
        audio: "assets/audios/songs/عثمان حسين من أجل حبي جاي تترجاني أغفر ليك ذنبك ما كفاية الشفتو من نارك وحبك [pjhFeMloyc4].mp3"
      },
      {
        id: "mohammed-al-amin-wad-madani",
        title: "ود مدني",
        artist: "محمد الأمين",
        audio: "assets/audios/songs/ود مدني - محمد الأمين [e9uMVcc3CPs].mp3"
      },
      {
        id: "abdel-karim-al-kabli-gamar-dowerain",
        title: "قمر دورين",
        artist: "عبد الكريم الكابلي",
        audio: "assets/audios/songs/عبد الكريم الكابلي قمر دورين [78hS89imyWY].mp3"
      },
      {
        id: "abdel-karim-al-kabli-ay-sawten-zar",
        title: "أي صوت زار بالأمس خيالي",
        artist: "عبد الكريم الكابلي",
        audio: "assets/audios/songs/عبد الكريم الكابلي - أي صـوت زار بالأمـس خيالـي [4zBrvCzfHEQ].mp3"
      },
      {
        id: "salah-ibn-al-badiya-sal-min-shaariha",
        title: "سال من شعرها الذهب",
        artist: "صلاح بن البادية",
        audio: "assets/audios/songs/صلاح بن البادية - سال من شعرها الذهب [YSmM8V8Et6k].mp3"
      },
      {
        id: "salah-ibn-al-badiya-al-laila-sar",
        title: "الليلة سار يا عشايا",
        artist: "صلاح بن البادية",
        audio: "assets/audios/songs/الفنان صلاح بن البادية ــ الليلة سار يا عشايا عديلة ليك [DRYLfKnD3qk].mp3"
      },
      {
        id: "ahmed-al-jabri-min-taraf-al-habib",
        title: "من طرف الحبيب",
        artist: "أحمد الجابري",
        audio: "assets/audios/songs/أحمد الجابري - من طرف الحبيب (تسجيل آخر) [vqadi8fSFr0].mp3"
      },
      {
        id: "abu-araki-al-bakheit-saharna-al-lail",
        title: "سهرنا الليل",
        artist: "أبو عركي البخيت",
        audio: "assets/audios/songs/أبو عركي البخيت - سهرنا الليل - حفل الدوحة [yPk4C_EZQYc].mp3"
      },
      {
        id: "hamad-alrayah-al-wasiya",
        title: "الوصية",
        artist: "حمد الريح",
        audio: "assets/audios/songs/حمد الريح - الوصية [vW44XLF85kA].mp3"
      },
      {
        id: "abdel-rahim-arqi-afi-minnak",
        title: "عافي منك",
        artist: "عبد الرحيم أرقي",
        audio: "assets/audios/songs/عبدالرحيم ارقي عافي منك [0YXsNxHDbr8].mp3"
      },
      {
        id: "sidi-doushka-narbandi",
        title: "نربندي",
        artist: "سيدي دوشكا",
        audio: "assets/audios/songs/نربندي سيدي دوشكا [x1qACTnYNc4].mp3"
      }
    ]
  },
  {
    id: "06-female-pioneers",
    number: "06",
    title: "أصوات نسائية",
    shortTitle: "أصوات نسائية",
    description: "رائدات الغناء النسائي السوداني من عائشة الفلاتية وثلاثي البلابل وحنان النيل بأعذب الألحان الكلاسيكية.",
    songs: [
      {
        id: "aisha-al-falatiya-yigoo-aaydeen",
        title: "يجو عايدين",
        artist: "عائشة الفلاتية",
        audio: "assets/audios/songs/عائشة الفلاتية _ يجو عايدين _ اغاني سودانية [JUWpB5Pobp8].mp3"
      },
      {
        id: "aisha-al-falatiya-al-dar-ma-dari",
        title: "الدار الما داري",
        artist: "عائشة الفلاتية",
        audio: "assets/audios/songs/عائشة الفلاتية _ الدار الما داري [cKgAMcCHX4U].mp3"
      },
      {
        id: "aisha-al-falatiya-alhan-al-rabee",
        title: "ألحان الربيع",
        artist: "عائشة الفلاتية",
        audio: "assets/audios/songs/عائشة الفلاتية = ألحان الربيع [g-KlH06oVFc].mp3"
      },
      {
        id: "al-balabil-fe-al-teef-aw-fe-al-sahyan",
        title: "في الطيف أو في الصحيان",
        artist: "البلابل",
        audio: "assets/audios/songs/البلابل - في الطيف أو في الصحيان [hPuL9LArsqI].mp3"
      },
      {
        id: "hanan-al-nile-al-mirsal",
        title: "المرسال",
        artist: "حنان النيل",
        audio: "assets/audios/songs/الفنانة حنان النيل - المرسال [5P87yZU-PPQ].mp3"
      }
    ]
  },
  {
    id: "07-jazz-and-modern",
    number: "07",
    title: "الجاز والتجديد",
    shortTitle: "الجاز والتجديد",
    description: "حركة الجاز السوداني والتجديد الموسيقي بقيادة شرحبيل أحمد وسيد خليفة وعبد العزيز العميري بمزيج الساكسفون والجيتار الخماسي.",
    songs: [
      {
        id: "sharhabil-ahmed-law-taaraf-al-shawg",
        title: "لو تعرف الشوق",
        artist: "شرحبيل أحمد",
        audio: "assets/audios/songs/اغنية لو تعرف الشوق شرحبيل احمد 2004 [SNb0J33vdzk].mp3"
      },
      {
        id: "sharhabil-ahmed-al-bahja-fe-ainaik",
        title: "البهجة في عينيك",
        artist: "شرحبيل أحمد",
        audio: "assets/audios/songs/Sharhabil Ahmad البهجة في عينيك [tPiMkeFSQRY].mp3"
      },
      {
        id: "sayed-khalifa-al-mambo-al-soudani",
        title: "المامبو السوداني",
        artist: "سيد خليفة",
        audio: "assets/audios/songs/الفنان _ سيد خليفة _ المامبو السوداني Qoukaa [1PcE8blB8rM].mp3"
      },
      {
        id: "sayed-khalifa-aala-al-gamal-taghar",
        title: "أعلى الجمال تغار منا",
        artist: "سيد خليفة",
        audio: "assets/audios/songs/الفنان الراحل_ سيد خليفه _ أعلي الجمال تغار منا Qoukaa [EV8XWD9QjNA].mp3"
      },
      {
        id: "sayed-khalifa-awadaa-keef",
        title: "أودع كيف",
        artist: "سيد خليفة",
        audio: "assets/audios/songs/سيد خليفة اودع اودع كيف تغريد محمد [-rt6AkmS0u4].mp3"
      },
      {
        id: "abdel-aziz-el-omeiri-kan-badri-alaik",
        title: "كان بدري عليك",
        artist: "عبد العزيز العميري",
        audio: "assets/audios/songs/عبدالعزيز العميري - كان بدري عليك [6qxKOjnfm-I].mp3"
      },
      {
        id: "abdel-aziz-el-omeiri-law-aeesh-zool",
        title: "لو أعيش زول ليهو قيمة",
        artist: "عبد العزيز العميري",
        audio: "assets/audios/songs/عبد العزيز العميرى - لو اعيش زول ليهو قيمة [avSUO5vc8PQ].mp3"
      }
    ]
  },
  {
    id: "08-mdeeh-nabawei",
    number: "08",
    title: "المدائح النبوية",
    shortTitle: "المدائح النبوية",
    description: "المديح النبوي السوداني الأصيل بكلمات حاج الماحي وأداء خالد الصحافة على إيقاع الطار والنوبة الصوفية.",
    songs: [
      {
        id: "khalid-al-sahafa-marhaban-bil-mustafa",
        title: "مرحبا بالمصطفى",
        artist: "خالد الصحافة",
        audio: "assets/audios/songs/خالد الصحافة مرحبا بالمصطفى [sQQHy8uTFdE].mp3"
      },
      {
        id: "khalid-al-sahafa-samh-al-wusoof",
        title: "سمح الوصوف",
        artist: "خالد الصحافة",
        audio: "assets/audios/songs/سمح الوصوف خالد الصحافة كلمات والحان حاج الماحي [DcwJSkSfepg].mp3"
      }
    ]
  }
];

/* ربط كل أغنية بمعلومات قائمتها لسهولة العرض في وضع الكل والمفضلة */
const allTracks = [];
const tracksById = new Map();
const playlistsMap = new Map();

playlistsData.forEach((playlist) => {
  playlist.songs.forEach((song) => {
    song.playlistId = playlist.id;
    song.playlistNumber = playlist.number;
    song.playlistTitle = playlist.title;
    song.playlistShortTitle = playlist.shortTitle;
    allTracks.push(song);
    tracksById.set(song.id, song);
  });
  playlistsMap.set(playlist.id, playlist);
});

const FAVORITES_KEY = "sudanese-heritage-favorites-v1";
const THEME_KEY = "sudanese-heritage-theme-v4";

function loadFavorites() {
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((id) => typeof id === "string" && tracksById.has(id)));
    }
  } catch (error) {
    // Ignore storage errors
  }
  return new Set();
}

function saveFavorites(favSet) {
  try {
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(Array.from(favSet)));
  } catch (error) {
    // Ignore storage errors
  }
}

const appState = {
  currentScreen: "screen-welcome",
  scope: "playlist", // "playlist" | "all" | "favorites"
  currentPlaylistId: playlistsData[0].id,
  searchQuery: "",
  visibleTracks: playlistsData[0].songs.slice(),
  activeQueue: playlistsData[0].songs.slice(),
  currentTrackId: playlistsData[0].songs[0].id,
  isPlaying: false,
  isShuffle: false,
  repeatMode: "all", // "off" | "all" | "one"
  isSeeking: false,
  favorites: loadFavorites()
};

const getEl = (id) => document.getElementById(id);

const dom = {
  screens: document.querySelectorAll(".screen"),
  welcomeScreen: getEl("screen-welcome"),
  floatingGreetings: getEl("floating-greetings"),
  bubbleHub: getEl("bubble-hub"),
  bubbleCenter: getEl("bubble-center"),
  bubbleBranches: document.querySelectorAll(".bubble-branch"),
  hubConnectorsSvg: getEl("hub-connectors"),

  /* Player Screen Header & Scope Tabs */
  playerCategoryBadge: getEl("player-category-badge"),
  scopePlaylistBtn: getEl("scope-playlist"),
  scopeAllBtn: getEl("scope-all"),
  scopeFavoritesBtn: getEl("scope-favorites"),
  favoritesCount: getEl("favorites-count"),
  playlistSwitcher: getEl("playlist-switcher"),

  /* Now Playing Panel */
  playerDisc: getEl("player-disc"),
  playerDiscNum: getEl("player-disc-num"),
  playerPlaylistTag: getEl("player-playlist-tag"),
  playerSongTitle: getEl("player-song-title"),
  btnFavCurrent: getEl("btn-fav-current"),
  playerSongArtist: getEl("player-song-artist"),
  playerCurrentTime: getEl("player-current-time"),
  playerDuration: getEl("player-duration"),
  playerSeek: getEl("player-seek"),
  btnShuffle: getEl("btn-shuffle"),
  btnPrevTrack: getEl("btn-prev-track"),
  btnPlayPause: getEl("btn-play-pause"),
  btnNextTrack: getEl("btn-next-track"),
  btnRepeat: getEl("btn-repeat"),
  repeatOneBadge: getEl("repeat-one-badge"),
  iconPlay: getEl("icon-play"),
  iconPause: getEl("icon-pause"),
  btnMute: getEl("btn-mute"),
  iconVolOn: getEl("icon-vol-on"),
  iconVolOff: getEl("icon-vol-off"),
  playerVolume: getEl("player-volume"),
  playerAudioStatus: getEl("player-audio-status"),
  audioEl: getEl("audio-element"),

  /* Tracks List Panel */
  playlistHeading: getEl("playlist-heading"),
  playlistDescription: getEl("playlist-description"),
  playlistSubmeta: getEl("playlist-submeta"),
  btnPlayAll: getEl("btn-play-all"),
  btnShuffleAll: getEl("btn-shuffle-all"),
  trackSearch: getEl("track-search"),
  playlistTracklist: getEl("playlist-tracklist"),
  playlistEmpty: getEl("playlist-empty")
};

function formatSongCount(count) {
  if (count === 0) return "لا توجد أغنيات";
  if (count === 1) return "أغنية واحدة";
  if (count === 2) return "أغنيتان";
  if (count >= 3 && count <= 10) return `${count} أغنيات`;
  return `${count} أغنية`;
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function encodeAudioPath(path) {
  return path
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

function getCurrentPlaylist() {
  return playlistsMap.get(appState.currentPlaylistId) || playlistsData[0];
}

function getCurrentTrack() {
  return tracksById.get(appState.currentTrackId) || playlistsData[0].songs[0];
}

function stopAudioPlayback() {
  if (!dom.audioEl) return;
  dom.audioEl.pause();
  dom.audioEl.currentTime = 0;
  setPlayingUI(false);
}

function setPlayingUI(playing) {
  appState.isPlaying = playing;
  if (dom.iconPlay) dom.iconPlay.hidden = playing;
  if (dom.iconPause) dom.iconPause.hidden = !playing;
  if (dom.btnPlayPause) {
    dom.btnPlayPause.setAttribute("aria-label", playing ? "إيقاف مؤقت" : "تشغيل");
  }
  if (dom.playerDisc) {
    dom.playerDisc.classList.toggle("is-playing", playing);
  }
  updateActiveTrackRowUI();
}

function setStatusMessage(message) {
  if (!dom.playerAudioStatus) return;
  if (message) {
    dom.playerAudioStatus.textContent = message;
    dom.playerAudioStatus.hidden = false;
  } else {
    dom.playerAudioStatus.textContent = "";
    dom.playerAudioStatus.hidden = true;
  }
}

/* ================================================================
   التنقل بين الشاشات
   ================================================================ */
function navigateToScreen(targetId) {
  const targetScreen = getEl(targetId);
  if (!targetScreen || targetId === appState.currentScreen) return;

  if (appState.currentScreen === "screen-player" && targetId !== "screen-player") {
    stopAudioPlayback();
  }

  dom.screens.forEach((screen) => {
    const isTarget = screen.id === targetId;
    screen.classList.toggle("screen--active", isTarget);
    screen.setAttribute("aria-hidden", String(!isTarget));
  });

  appState.currentScreen = targetId;
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (targetId === "screen-music-hub") {
    requestAnimationFrame(() => setTimeout(drawHubConnectors, 100));
  }
}

/* ================================================================
   1. شاشة الترحيب
   ================================================================ */
function createFloatingGreetings() {
  if (!dom.floatingGreetings) return;
  dom.floatingGreetings.replaceChildren();

  const lanes = [6, 17, 29, 41, 54, 67, 79, 89, 23];
  const colorModifiers = ["", "floating-word--gold", "floating-word--terracotta"];

  welcomeGreetings.forEach((phrase, index) => {
    const wordEl = document.createElement("span");
    wordEl.className = `floating-word ${colorModifiers[index % colorModifiers.length]}`.trim();
    wordEl.textContent = phrase;
    wordEl.style.left = `${lanes[index % lanes.length]}%`;
    wordEl.style.fontSize = `clamp(1rem, ${1.15 + (index % 4) * 0.28}vw + .5rem, 2.2rem)`;
    wordEl.style.animationDuration = `${15 + (index % 5) * 3.2}s`;
    wordEl.style.animationDelay = `${-(index * 2.1)}s`;
    wordEl.style.setProperty("--word-opacity", (0.35 + (index % 3) * 0.16).toFixed(2));
    wordEl.style.setProperty("--drift-x", `${(index % 2 === 0 ? 1 : -1) * (10 + (index % 3) * 8)}px`);
    dom.floatingGreetings.appendChild(wordEl);
  });
}

function initWelcomeScreen() {
  createFloatingGreetings();
  const enterHub = () => {
    if (appState.currentScreen === "screen-welcome") {
      navigateToScreen("screen-music-hub");
    }
  };
  dom.welcomeScreen.addEventListener("click", enterHub);
  dom.welcomeScreen.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      enterHub();
    }
  });
}

function initNavigationButtons() {
  document.querySelectorAll("[data-target]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const targetId = trigger.getAttribute("data-target");
      if (targetId) navigateToScreen(targetId);
    });
  });
}

/* ================================================================
   2. شاشة الفئات الثمانية (Bubble Hub)
   ================================================================ */
function drawHubConnectors() {
  const svg = dom.hubConnectorsSvg;
  const hub = dom.bubbleHub;
  const center = dom.bubbleCenter;
  if (!svg || !hub || !center) return;

  const hubRect = hub.getBoundingClientRect();
  if (!hubRect.width || !hubRect.height) return;
  const centerRect = center.getBoundingClientRect();
  const cx = centerRect.left - hubRect.left + centerRect.width / 2;
  const cy = centerRect.top - hubRect.top + centerRect.height / 2;
  const svgNS = "http://www.w3.org/2000/svg";

  svg.setAttribute("viewBox", `0 0 ${hubRect.width} ${hubRect.height}`);
  svg.replaceChildren();

  dom.bubbleBranches.forEach((branch) => {
    const rect = branch.getBoundingClientRect();
    const bx = rect.left - hubRect.left + rect.width / 2;
    const by = rect.top - hubRect.top + rect.height / 2;
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", `M ${cx} ${cy} Q ${cx} ${(cy + by) / 2}, ${bx} ${by}`);
    path.setAttribute("class", "hub-line");
    svg.appendChild(path);

    const dot = document.createElementNS(svgNS, "circle");
    dot.setAttribute("cx", bx);
    dot.setAttribute("cy", by);
    dot.setAttribute("r", "4");
    dot.setAttribute("class", "hub-line-node");
    svg.appendChild(dot);
  });
}

function initCategoriesHub() {
  dom.bubbleBranches.forEach((branch) => {
    const playlistId = branch.getAttribute("data-playlist");
    const playlist = playlistsMap.get(playlistId);
    if (!playlist) return;

    const metaEl = branch.querySelector(".bubble-branch-meta");
    if (metaEl) {
      metaEl.textContent = formatSongCount(playlist.songs.length);
    }

    branch.addEventListener("click", () => {
      openPlaylist(playlist.id, false);
    });
  });
}

/* ================================================================
   3. مشغل الموسيقى وقوائم التشغيل الثمانية
   ================================================================ */
function buildPlaylistSwitcher() {
  if (!dom.playlistSwitcher) return;
  dom.playlistSwitcher.replaceChildren();

  playlistsData.forEach((pl) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "playlist-tab";
    tab.dataset.playlistId = pl.id;
    tab.innerHTML = `<span class="playlist-tab-num">${pl.number}</span><span>${pl.shortTitle}</span>`;
    tab.addEventListener("click", () => {
      openPlaylist(pl.id, false);
    });
    dom.playlistSwitcher.appendChild(tab);
  });
}

function updateScopeAndSwitcherUI() {
  const isPlaylistScope = appState.scope === "playlist";
  const isAllScope = appState.scope === "all";
  const isFavScope = appState.scope === "favorites";

  dom.scopePlaylistBtn.classList.toggle("is-active", isPlaylistScope);
  dom.scopePlaylistBtn.setAttribute("aria-selected", String(isPlaylistScope));

  dom.scopeAllBtn.classList.toggle("is-active", isAllScope);
  dom.scopeAllBtn.setAttribute("aria-selected", String(isAllScope));

  dom.scopeFavoritesBtn.classList.toggle("is-active", isFavScope);
  dom.scopeFavoritesBtn.setAttribute("aria-selected", String(isFavScope));

  if (dom.favoritesCount) {
    dom.favoritesCount.textContent = String(appState.favorites.size);
  }

  if (dom.playlistSwitcher) {
    dom.playlistSwitcher.querySelectorAll(".playlist-tab").forEach((tab) => {
      const active = isPlaylistScope && tab.dataset.playlistId === appState.currentPlaylistId;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-current", active ? "true" : "false");
    });
  }
}

function computeVisibleTracks() {
  let base;
  if (appState.scope === "all") {
    base = allTracks;
  } else if (appState.scope === "favorites") {
    base = allTracks.filter((track) => appState.favorites.has(track.id));
  } else {
    base = getCurrentPlaylist().songs;
  }

  const query = appState.searchQuery.trim().toLowerCase();
  if (!query) return base.slice();

  return base.filter((track) => {
    return (
      track.title.toLowerCase().includes(query) ||
      track.artist.toLowerCase().includes(query) ||
      track.playlistTitle.toLowerCase().includes(query)
    );
  });
}

function renderCollectionView() {
  updateScopeAndSwitcherUI();

  const playlist = getCurrentPlaylist();
  appState.visibleTracks = computeVisibleTracks();

  if (appState.scope === "playlist") {
    dom.playerCategoryBadge.textContent = playlist.shortTitle;
    dom.playlistHeading.textContent = playlist.title;
    dom.playlistDescription.textContent = playlist.description;
    dom.playlistSubmeta.textContent = `${formatSongCount(appState.visibleTracks.length)} · قائمة تشغيل ${playlist.number}`;
  } else if (appState.scope === "all") {
    dom.playerCategoryBadge.textContent = "كل الأغاني";
    dom.playlistHeading.textContent = "كامل أرشيف الأغاني السودانية";
    dom.playlistDescription.textContent = "جميع التسجيلات الخمسين المصنفة ضمن ثماني قوائم تشغيل في مكان واحد.";
    dom.playlistSubmeta.textContent = `${formatSongCount(appState.visibleTracks.length)} · 8 قوائم تشغيل`;
  } else {
    dom.playerCategoryBadge.textContent = "المفضلة";
    dom.playlistHeading.textContent = "الأغاني المفضلة";
    dom.playlistDescription.textContent = "الأغاني التي أضفتها إلى قائمتك المفضلة للوصول السريع والاستماع المتواصل.";
    dom.playlistSubmeta.textContent = formatSongCount(appState.visibleTracks.length);
  }

  renderTracklist(appState.visibleTracks);
}

function openPlaylist(playlistId, autoPlay = false) {
  const playlist = playlistsMap.get(playlistId);
  if (!playlist) return;

  appState.scope = "playlist";
  appState.currentPlaylistId = playlist.id;
  appState.searchQuery = "";
  if (dom.trackSearch) dom.trackSearch.value = "";
  appState.activeQueue = playlist.songs.slice();

  renderCollectionView();

  const currentTrack = getCurrentTrack();
  const shouldLoadFirst = autoPlay || !currentTrack || currentTrack.playlistId !== playlist.id || appState.currentScreen !== "screen-player";
  if (shouldLoadFirst && playlist.songs.length > 0) {
    loadTrack(playlist.songs[0], autoPlay);
  }

  if (appState.currentScreen !== "screen-player") {
    navigateToScreen("screen-player");
  }
}

function setScope(nextScope) {
  if (appState.scope === nextScope) return;
  appState.scope = nextScope;
  appState.searchQuery = "";
  if (dom.trackSearch) dom.trackSearch.value = "";
  renderCollectionView();
}

function createHeartSvg() {
  return `<svg viewBox="0 0 24 24" class="heart-svg" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>`;
}

function renderTracklist(tracks) {
  if (!dom.playlistTracklist) return;
  dom.playlistTracklist.replaceChildren();

  const isEmpty = tracks.length === 0;
  if (dom.playlistEmpty) {
    dom.playlistEmpty.hidden = !isEmpty;
    if (isEmpty) {
      dom.playlistEmpty.textContent =
        appState.scope === "favorites" && appState.favorites.size === 0
          ? "لم تضف أي أغنية إلى المفضلة بعد. اضغط على أيقونة القلب بجانب أي أغنية لحفظها هنا."
          : "لا توجد أغاني مطابقة لبحثك حالياً.";
    }
  }

  if (dom.btnPlayAll) dom.btnPlayAll.disabled = isEmpty;
  if (dom.btnShuffleAll) dom.btnShuffleAll.disabled = isEmpty;

  tracks.forEach((song, index) => {
    const li = document.createElement("li");
    li.className = "track-item";

    const rowBtn = document.createElement("button");
    rowBtn.type = "button";
    rowBtn.className = "track-row";
    rowBtn.dataset.trackId = song.id;
    rowBtn.dataset.index = String(index);

    const numText = String(index + 1).padStart(2, "0");
    const artistLine =
      appState.scope === "playlist"
        ? song.artist
        : `${song.artist} · ${song.playlistShortTitle}`;

    rowBtn.innerHTML = `
      <span class="track-row-right">
        <span class="track-index-box">${numText}</span>
        <span class="track-info">
          <span class="track-title"></span>
          <span class="track-artist"></span>
        </span>
      </span>
      <span class="track-action-label">تشغيل</span>
    `;

    rowBtn.querySelector(".track-title").textContent = song.title;
    rowBtn.querySelector(".track-artist").textContent = artistLine;

    rowBtn.addEventListener("click", () => {
      if (song.id === appState.currentTrackId && dom.audioEl.getAttribute("src")) {
        togglePlayPause();
      } else {
        appState.activeQueue = tracks.slice();
        loadTrack(song, true);
      }
    });

    const favBtn = document.createElement("button");
    favBtn.type = "button";
    const isFav = appState.favorites.has(song.id);
    favBtn.className = `btn-fav-icon${isFav ? " is-fav" : ""}`;
    favBtn.dataset.favId = song.id;
    favBtn.setAttribute("aria-pressed", String(isFav));
    favBtn.setAttribute("aria-label", isFav ? "إزالة من المفضلة" : "إضافة للمفضلة");
    favBtn.title = isFav ? "إزالة من المفضلة" : "إضافة للمفضلة";
    favBtn.innerHTML = createHeartSvg();

    favBtn.addEventListener("click", () => {
      toggleFavorite(song.id);
    });

    li.appendChild(rowBtn);
    li.appendChild(favBtn);
    dom.playlistTracklist.appendChild(li);
  });

  updateActiveTrackRowUI();
}

function updateActiveTrackRowUI() {
  if (!dom.playlistTracklist) return;
  dom.playlistTracklist.querySelectorAll(".track-row").forEach((row) => {
    const trackId = row.dataset.trackId;
    const idx = Number(row.dataset.index);
    const isCurrent = trackId === appState.currentTrackId;
    row.classList.toggle("is-active", isCurrent);

    const indexBox = row.querySelector(".track-index-box");
    const actionLabel = row.querySelector(".track-action-label");
    if (!indexBox || !actionLabel) return;

    if (isCurrent && appState.isPlaying) {
      indexBox.innerHTML = `<span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>`;
      actionLabel.textContent = "يُشغَّل الآن";
    } else {
      indexBox.textContent = String(idx + 1).padStart(2, "0");
      actionLabel.textContent = isCurrent ? "متوقف" : "تشغيل";
    }
  });
}

function updateFavoriteButtonsUI() {
  if (dom.favoritesCount) {
    dom.favoritesCount.textContent = String(appState.favorites.size);
  }

  const currentTrack = getCurrentTrack();
  if (dom.btnFavCurrent && currentTrack) {
    const isFav = appState.favorites.has(currentTrack.id);
    dom.btnFavCurrent.classList.toggle("is-fav", isFav);
    dom.btnFavCurrent.setAttribute("aria-pressed", String(isFav));
    dom.btnFavCurrent.setAttribute("aria-label", isFav ? "إزالة من المفضلة" : "إضافة للمفضلة");
  }

  if (dom.playlistTracklist) {
    dom.playlistTracklist.querySelectorAll("[data-fav-id]").forEach((btn) => {
      const isFav = appState.favorites.has(btn.dataset.favId);
      btn.classList.toggle("is-fav", isFav);
      btn.setAttribute("aria-pressed", String(isFav));
      btn.setAttribute("aria-label", isFav ? "إزالة من المفضلة" : "إضافة للمفضلة");
      btn.title = isFav ? "إزالة من المفضلة" : "إضافة للمفضلة";
    });
  }
}

function toggleFavorite(trackId) {
  if (!tracksById.has(trackId)) return;
  if (appState.favorites.has(trackId)) {
    appState.favorites.delete(trackId);
  } else {
    appState.favorites.add(trackId);
  }
  saveFavorites(appState.favorites);

  if (appState.scope === "favorites") {
    renderCollectionView();
  }
  updateFavoriteButtonsUI();
}

function loadTrack(song, autoPlay = false) {
  if (!song) return;

  appState.currentTrackId = song.id;
  dom.playerDiscNum.textContent = song.playlistNumber;
  dom.playerPlaylistTag.textContent = `قائمة ${song.playlistNumber} · ${song.playlistTitle}`;
  dom.playerSongTitle.textContent = song.title;
  dom.playerSongArtist.textContent = song.artist;
  dom.playerCurrentTime.textContent = "0:00";
  dom.playerDuration.textContent = "0:00";
  dom.playerSeek.value = "0";
  dom.playerSeek.max = "100";
  setStatusMessage("");
  updateFavoriteButtonsUI();

  dom.audioEl.pause();
  dom.audioEl.src = encodeAudioPath(song.audio);
  dom.audioEl.load();

  if (autoPlay) {
    playCurrentAudio();
  } else {
    setPlayingUI(false);
  }
}

function playCurrentAudio() {
  if (!dom.audioEl) return;
  setStatusMessage("");
  const playPromise = dom.audioEl.play();
  if (playPromise && typeof playPromise.then === "function") {
    playPromise
      .then(() => {
        setPlayingUI(true);
      })
      .catch(() => {
        setPlayingUI(false);
        const song = getCurrentTrack();
        if (song) {
          setStatusMessage(`تعذّر تشغيل الملف الصوتي، تأكد من وجوده في المسار: ${song.audio}`);
        }
      });
  }
}

function togglePlayPause() {
  if (!dom.audioEl) return;
  if (appState.isPlaying) {
    dom.audioEl.pause();
    setPlayingUI(false);
  } else {
    if (!dom.audioEl.getAttribute("src")) {
      loadTrack(getCurrentTrack(), true);
    } else {
      playCurrentAudio();
    }
  }
}

function getWorkingQueue() {
  if (appState.activeQueue.length > 0) return appState.activeQueue;
  if (appState.visibleTracks.length > 0) return appState.visibleTracks;
  return getCurrentPlaylist().songs;
}

function playNextTrack() {
  const queue = getWorkingQueue();
  const total = queue.length;
  if (total === 0) return;

  const currentIdx = queue.findIndex((t) => t.id === appState.currentTrackId);
  let nextIdx;

  if (appState.isShuffle && total > 1) {
    do {
      nextIdx = Math.floor(Math.random() * total);
    } while (nextIdx === currentIdx);
  } else {
    nextIdx = currentIdx < 0 ? 0 : (currentIdx + 1) % total;
  }

  loadTrack(queue[nextIdx], true);
}

function playPrevTrack() {
  const queue = getWorkingQueue();
  const total = queue.length;
  if (total === 0) return;

  if (dom.audioEl.currentTime > 3) {
    dom.audioEl.currentTime = 0;
    return;
  }

  const currentIdx = queue.findIndex((t) => t.id === appState.currentTrackId);
  const prevIdx = currentIdx <= 0 ? total - 1 : currentIdx - 1;
  loadTrack(queue[prevIdx], true);
}

function updateShuffleUI() {
  dom.btnShuffle.classList.toggle("is-active", appState.isShuffle);
  dom.btnShuffle.setAttribute("aria-pressed", String(appState.isShuffle));
}

function updateVolumeIcons() {
  const muted = dom.audioEl.muted || dom.audioEl.volume === 0;
  dom.iconVolOn.hidden = muted;
  dom.iconVolOff.hidden = !muted;
  dom.btnMute.setAttribute("aria-label", muted ? "إلغاء كتم الصوت" : "كتم الصوت");
}

function initMusicPlayer() {
  buildPlaylistSwitcher();

  /* Scope tabs */
  dom.scopePlaylistBtn.addEventListener("click", () => setScope("playlist"));
  dom.scopeAllBtn.addEventListener("click", () => setScope("all"));
  dom.scopeFavoritesBtn.addEventListener("click", () => setScope("favorites"));

  /* Search input */
  dom.trackSearch.addEventListener("input", () => {
    appState.searchQuery = dom.trackSearch.value;
    renderCollectionView();
  });

  /* Current track favorite button */
  dom.btnFavCurrent.addEventListener("click", () => {
    const current = getCurrentTrack();
    if (current) toggleFavorite(current.id);
  });

  /* Main playback controls */
  dom.btnPlayPause.addEventListener("click", togglePlayPause);
  dom.btnNextTrack.addEventListener("click", playNextTrack);
  dom.btnPrevTrack.addEventListener("click", playPrevTrack);

  dom.btnPlayAll.addEventListener("click", () => {
    if (appState.visibleTracks.length === 0) return;
    appState.activeQueue = appState.visibleTracks.slice();
    loadTrack(appState.activeQueue[0], true);
  });

  dom.btnShuffleAll.addEventListener("click", () => {
    if (appState.visibleTracks.length === 0) return;
    const shuffled = appState.visibleTracks.slice();
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    appState.isShuffle = true;
    updateShuffleUI();
    appState.activeQueue = shuffled;
    loadTrack(shuffled[0], true);
  });

  dom.btnShuffle.addEventListener("click", () => {
    appState.isShuffle = !appState.isShuffle;
    updateShuffleUI();
  });

  dom.btnRepeat.addEventListener("click", () => {
    if (appState.repeatMode === "off") appState.repeatMode = "all";
    else if (appState.repeatMode === "all") appState.repeatMode = "one";
    else appState.repeatMode = "off";

    const isActive = appState.repeatMode !== "off";
    dom.btnRepeat.classList.toggle("is-active", isActive);
    dom.btnRepeat.setAttribute("aria-pressed", String(isActive));
    dom.repeatOneBadge.hidden = appState.repeatMode !== "one";
    dom.btnRepeat.title =
      appState.repeatMode === "off"
        ? "التكرار مغلق"
        : appState.repeatMode === "all"
        ? "تكرار القائمة"
        : "تكرار الأغنية الحالية";
  });

  /* تفعيل حالة التكرار الافتراضية (تكرار القائمة) */
  dom.btnRepeat.classList.add("is-active");
  dom.btnRepeat.setAttribute("aria-pressed", "true");

  /* شريط التقديم والتأخير */
  dom.playerSeek.addEventListener("input", () => {
    appState.isSeeking = true;
    dom.playerCurrentTime.textContent = formatTime(Number(dom.playerSeek.value));
  });
  dom.playerSeek.addEventListener("change", () => {
    if (Number.isFinite(dom.audioEl.duration)) {
      dom.audioEl.currentTime = Number(dom.playerSeek.value);
    }
    appState.isSeeking = false;
  });

  /* مستوى الصوت وكتم الصوت */
  dom.audioEl.volume = Number(dom.playerVolume.value);
  dom.playerVolume.addEventListener("input", () => {
    const vol = Number(dom.playerVolume.value);
    dom.audioEl.volume = vol;
    dom.audioEl.muted = vol === 0;
    updateVolumeIcons();
  });

  dom.btnMute.addEventListener("click", () => {
    dom.audioEl.muted = !dom.audioEl.muted;
    updateVolumeIcons();
  });

  /* أحداث عنصر الصوت */
  dom.audioEl.addEventListener("loadedmetadata", () => {
    if (Number.isFinite(dom.audioEl.duration)) {
      dom.playerDuration.textContent = formatTime(dom.audioEl.duration);
      dom.playerSeek.max = String(dom.audioEl.duration);
    }
  });

  dom.audioEl.addEventListener("timeupdate", () => {
    if (appState.isSeeking) return;
    const current = dom.audioEl.currentTime;
    const dur = dom.audioEl.duration;
    dom.playerCurrentTime.textContent = formatTime(current);
    if (Number.isFinite(dur) && dur > 0) {
      dom.playerDuration.textContent = formatTime(dur);
      dom.playerSeek.max = String(dur);
      dom.playerSeek.value = String(current);
    }
  });

  dom.audioEl.addEventListener("ended", () => {
    if (appState.repeatMode === "one") {
      dom.audioEl.currentTime = 0;
      playCurrentAudio();
      return;
    }

    const queue = getWorkingQueue();
    const currentIdx = queue.findIndex((t) => t.id === appState.currentTrackId);
    const isLast = currentIdx >= queue.length - 1;

    if (!isLast || appState.repeatMode === "all" || appState.isShuffle) {
      playNextTrack();
    } else {
      setPlayingUI(false);
    }
  });

  dom.audioEl.addEventListener("error", () => {
    setPlayingUI(false);
    const song = getCurrentTrack();
    if (song) {
      setStatusMessage(`لم يتم العثور على الملف الصوتي: ${song.audio}`);
    }
  });

  /* تهيئة أولية لحالة القائمة الأولى والمفضلة */
  renderCollectionView();
  loadTrack(playlistsData[0].songs[0], false);
  updateFavoriteButtonsUI();
}

/* ================================================================
   اختصارات لوحة المفاتيح وتغيير حجم الشاشة
   ================================================================ */
function initKeyboardAndResize() {
  document.addEventListener("keydown", (event) => {
    const activeTag = document.activeElement ? document.activeElement.tagName : "";
    const isTypingOrSliding = activeTag === "INPUT" || activeTag === "TEXTAREA";

    if (appState.currentScreen === "screen-player") {
      if (event.key === "Escape") {
        navigateToScreen("screen-music-hub");
        return;
      }
      if (isTypingOrSliding) return;

      if (event.key === "ArrowLeft") playNextTrack();
      else if (event.key === "ArrowRight") playPrevTrack();
      else if (event.key === " " && activeTag !== "BUTTON") {
        event.preventDefault();
        togglePlayPause();
      }
    } else if (event.key === "Escape" && appState.currentScreen === "screen-music-hub") {
      navigateToScreen("screen-welcome");
    }
  });

  let resizeTimer;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      if (appState.currentScreen === "screen-music-hub") drawHubConnectors();
    }, 120);
  });
}

/* ================================================================
   زر تبديل وضع السودان (Theme Toggle)
   ================================================================ */
function initThemeToggle() {
  const toggle = getEl("theme-toggle");
  const label = getEl("theme-toggle-label");
  const icon = getEl("theme-toggle-icon");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  if (!toggle || !label || !icon) return;

  function applyTheme(theme, savePreference = true) {
    const useSudanMode = theme === "sudan";
    document.documentElement.dataset.theme = useSudanMode ? "sudan" : "light";

    toggle.setAttribute("aria-pressed", String(useSudanMode));
    toggle.setAttribute("aria-label", useSudanMode ? "العودة إلى الوضع الافتراضي" : "تفعيل وضع السودان");
    toggle.setAttribute("title", useSudanMode ? "العودة إلى الوضع الافتراضي" : "تفعيل وضع السودان");
    label.textContent = useSudanMode ? "الوضع الافتراضي" : "وضع السودان";
    icon.textContent = useSudanMode ? "☀" : "☾";

    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", useSudanMode ? "#F4F8F5" : "#FAF5ED");
    }

    if (savePreference) {
      try {
        window.localStorage.setItem(THEME_KEY, useSudanMode ? "sudan" : "default");
      } catch (error) {
        // The theme still works when browser storage is unavailable.
      }
    }
  }

  let savedTheme = "default";
  try {
    savedTheme = window.localStorage.getItem(THEME_KEY) || "default";
  } catch (error) {
    // Use the default heritage theme when browser storage is unavailable.
  }

  applyTheme(savedTheme === "sudan" ? "sudan" : "default", false);

  toggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.dataset.theme;
    applyTheme(currentTheme === "sudan" ? "light" : "sudan");
  });
}

function initApp() {
  initThemeToggle();
  initWelcomeScreen();
  initNavigationButtons();
  initCategoriesHub();
  initMusicPlayer();
  initKeyboardAndResize();
}

initApp();
