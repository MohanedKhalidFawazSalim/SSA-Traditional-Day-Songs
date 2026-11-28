/* ================================================================
   يوم التراث السوداني - أغاني وأغاني (JavaScript)
   ================================================================ */

const welcomeGreetings = [
  "حبابكم عشرة", "يا مرحب بيكم", "نورتونا", "مرحبتين حبابكم",
  "أهلين وسهلين", "الدار داركم", "شرفتونا", "انستنا", "حبابك مليون",
  "انست و شرفت", "شوب شوب", "ديهاني اتا", "لوتانينا", "كندي", "نابياوديا", "ماسكا فيونا"
];

const artistMeta = {
  alkashif: { title: "إبراهيم الكاشف", tag: "أبو الفن السوداني" },
  osman_hussein: { title: "عثمان حسين", tag: "المدرسة الرومانسية في الغناء" },
  wardi: { title: "محمد وردي", tag: "إمبراطور الغناء السوداني" },
  ahmed_almustafa: { title: "أحمد المصطفى", tag: "رائد الأغنية الحديثة" },
  sayed_khalifa: { title: "سيد خليفة", tag: "سفير الأغنية السودانية" },
  zidan_ibrahim: { title: "زيدان إبراهيم", tag: "العندليب الأسمر" },
  mohamed_alamin: { title: "محمد الأمين", tag: "الباشقاف والرباعية" },
  mustafa_sid_ahmed: { title: "مصطفى سيد أحمد", tag: "صوت الوجدان والوطن" },
  abdelaziz_dawoud: { title: "عبد العزيز محمد داوود", tag: "أبو داوود - صاحب الحنجرة الذهبية" },
  albalabil: { title: "فرقة البلابل", tag: "أشهر ثلاثي نسائي سوداني" },
  mahmoud_abdelaziz: { title: "محمود عبد العزيز", tag: "الحوت - محبوب الشباب" },
  igd_aljallad: { title: "فرقة عقد الجلاد", tag: "الغناء الجماعي والكورال الملتزم" }
};

const songsData = {
  alkashif: [
    {
      title: "أنا أفريقي أنا سوداني",
      text: "واحدة من أشهر الأغاني الوطنية التي تغنّت بالهوية السودانية والأفريقية.",
      lyrics: "أنا أفريقي أنا سوداني\nأغنية خالدة رسّخت الانتماء والاعتزاز بالهوية السودانية في الوجدان الشعبي.",
      image: "",
      audio: ""
    },
    {
      title: "حبيبي غاب",
      text: "من روائع البدايات الغنائية الحديثة التي قدّمها الكاشف بأسلوبه المتفرد.",
      lyrics: "أغنية عاطفية تجمع بين رقة اللحن وبساطة التعبير عن الشوق والانتظار.",
      image: "",
      audio: ""
    },
    {
      title: "الشاغلين فؤادي",
      text: "من كلاسيكيات الطرب السوداني التي ما زالت تُغنى في المحافل الفنية.",
      lyrics: "عمل يبرز قدرة إبراهيم الكاشف على الانتقال من غناء الحقيبة إلى الألحان الحديثة.",
      image: "",
      audio: ""
    },
    {
      title: "الرسائل",
      text: "أغنية طربية دافئة تحكي شوق المحبين وأمل التلاقي عبر المراسيل.",
      lyrics: "من المحطات البارزة في مسيرة إبراهيم الكاشف وتجربته اللحنية الرائدة.",
      image: "",
      audio: ""
    }
  ],

  osman_hussein: [
    {
      title: "شجن",
      text: "أغنية طويلة وعذبة كتبها الشاعر حسين بازرعة ولحّنها وغناها عثمان حسين.",
      lyrics: "تُعد «شجن» من قمم الغناء العاطفي السوداني لما تحمله من شجنٍ موسيقي وتصوير شعري بديع.",
      image: "",
      audio: ""
    },
    {
      title: "الدرب الأخضر",
      text: "من أشهر أعمال عثمان حسين التي اقترنت بالوجدان السوداني في حقبة التجديد.",
      lyrics: "تجمع الأغنية بين الإيقاع الهادئ والرومانسية الرصينة في الأداء.",
      image: "",
      audio: ""
    },
    {
      title: "كيف لا أعشق جمالك",
      text: "تحفة غنائية تغنّت بالجمال بأسلوب سلس ولحن شجي.",
      lyrics: "أحد أبرز النماذج التي صنعت لعثمان حسين مكانته كأحد أعمدة الرومانسية في السودان.",
      image: "",
      audio: ""
    },
    {
      title: "الفراش الحائر",
      text: "أغنية عاطفية رقيقة تشتهر بمطلعها وبناء جملتها اللحنية الهادئة.",
      lyrics: "تُظهر براعة عثمان حسين في توظيف الألحان الطويلة المتدرجة في الإحساس.",
      image: "",
      audio: ""
    }
  ],

  wardi: [
    {
      title: "الطير المهاجر",
      text: "قصيدة الشاعر صلاح أحمد إبراهيم التي حوّلها محمد وردي إلى أيقونة في الغناء والغربة.",
      lyrics: "غريب الدار عن وطني.. لحن ملحمي يحكي حنين السودانيين في كل مكان إلى أرض النيل.",
      image: "",
      audio: ""
    },
    {
      title: "وسط الدائرة",
      text: "أغنية وطنية ثورية من كلمات الشاعر هاشم صديق، ارتبطت بالحماس الشعبي.",
      lyrics: "عمل موسيقي ضخم قدّمه وردي بمصاحبة الأوركسترا ليصبح نشيداً حاضراً في كل زمان.",
      image: "",
      audio: ""
    },
    {
      title: "المرسال",
      text: "ثنائية رائعة جمعت الشاعر محجوب شريف بالفنان محمد وردي.",
      lyrics: "تتغنى بالبسطاء والأمل والرسائل الدافئة التي تجمع قلوب الناس.",
      image: "",
      audio: ""
    },
    {
      title: "الحزن القديم",
      text: "من كلمات الشاعر إسماعيل حسن، وإحدى أكثر أغنيات وردي عاطفةً وتأثيراً.",
      lyrics: "تحفة موسيقية تمزج بين الحنين الصادق والقوة الأدائية لصوت وردي.",
      image: "",
      audio: ""
    },
    {
      title: "لو بهمسة",
      text: "أغنية عاطفية شهيرة تعكس الجانب الرقيق والدافئ في ألحان محمد وردي.",
      lyrics: "من الأغنيات المحببة لدى مختلف الأجيال لخفة إيقاعها وعذوبة كلماتها.",
      image: "",
      audio: ""
    }
  ],

  ahmed_almustafa: [
    {
      title: "بناديها",
      text: "من روائع أحمد المصطفى التي جمعت بين رصانة الكلمة وجمال اللحن.",
      lyrics: "أغنية تُجسّد المدرسة الوقورة في الغناء السوداني الكلاسيكي.",
      image: "",
      audio: ""
    },
    {
      title: "ذكريات الأمس",
      text: "أغنية حنين تسترجع لحظات الصفاء والألفة بأسلوب طربي أصيل.",
      lyrics: "من الأعمال التي رسّخت مكانة أحمد المصطفى بين رواد الأغنية الحديثة.",
      image: "",
      audio: ""
    },
    {
      title: "في سكون الليل",
      text: "لحن هادئ يأخذ المستمع في رحلة تأمل مع صوت أحمد المصطفى الرخيم.",
      lyrics: "يمتاز العمل بالهدوء والطرب الصافي البعيد عن التكلف.",
      image: "",
      audio: ""
    },
    {
      title: "ما أحلى ساعات اللقاء",
      text: "واحدة من الأغاني المبهجة التي يحتفي فيها الفنان بلحظات الوصل والفرح.",
      lyrics: "نموذج جميل للأغنية العاطفية المشرقة في مكتبة إذاعة أم درمان.",
      image: "",
      audio: ""
    }
  ],

  sayed_khalifa: [
    {
      title: "أزيكم كيفنكم",
      text: "تحية سودانية دافئة حوّلها سيد خليفة إلى أغنية يتغنى بها الجميع.",
      lyrics: "أغنية تنبض بروح الترحاب والألفة السودانية وبلهجة محببة للجميع.",
      image: "",
      audio: ""
    },
    {
      title: "المامبو السوداني",
      text: "أغنية استعراضية مبهجة نقلت الإيقاع السوداني إلى العالم العربي وأفريقيا.",
      lyrics: "اشتهرت بإيقاعها الحيوي وروحها المرحة التي جعلت منها علامة فارقة في تاريخ الغناء.",
      image: "",
      audio: ""
    },
    {
      title: "يا وطني",
      text: "عمل وطني خالد تغنّى فيه سيد خليفة بحب السودان ووحدته.",
      lyrics: "من الأغاني الوطنية التي حظيت بحضور واسع في المناسبات والاحتفالات.",
      image: "",
      audio: ""
    },
    {
      title: "أودعك",
      text: "أغنية عاطفية مؤثرة تُظهر الجانب الشجي في صوت سيد خليفة.",
      lyrics: "تجمع بين سلاسة الكلمات والقدرة العالية على إيصال الإحساس.",
      image: "",
      audio: ""
    }
  ],

  zidan_ibrahim: [
    {
      title: "وسط الزهور",
      text: "من أكثر أغاني زيدان إبراهيم شهرةً ورقةً في تاريخ الغناء العاطفي.",
      lyrics: "تألّق فيها العندليب الأسمر بأدائه الحساس ولحنها المتدفق بالعذوبة.",
      image: "",
      audio: ""
    },
    {
      title: "في الليلة ديك",
      text: "أغنية تحكي لحظة لقاء لا تُنسى بأسلوب سردي شاعري جميل.",
      lyrics: "واحدة من الأغنيات التي يتفاعل معها الجمهور منذ النغمة الأولى.",
      image: "",
      audio: ""
    },
    {
      title: "كنوز محبة",
      text: "عمل غنائي بديع يعبّر عن الوفاء وتقدير المحبة الصادقة.",
      lyrics: "من الأغاني التي شكّلت بصمة زيدان إبراهيم الخاصة في قلوب محبيه.",
      image: "",
      audio: ""
    },
    {
      title: "أيامنا",
      text: "أغنية حنين إلى الذكريات الجميلة والأيام الخوالي.",
      lyrics: "تبرز خامة زيدان الصوتية الدافئة وقدرته على تطويع اللحن.",
      image: "",
      audio: ""
    }
  ],

  mohamed_alamin: [
    {
      title: "بتتعلم من الأيام",
      text: "من كلمات الشاعر فضل الله محمد، وألحان وغناء الموسيقار محمد الأمين.",
      lyrics: "تحكي عن التجربة الإنسانية والنضج العاطفي في قالب موسيقي بديع.",
      image: "",
      audio: ""
    },
    {
      title: "زاد الشجون",
      text: "أغنية طربية متكاملة البناء اللحني من روائع محمد الأمين.",
      lyrics: "تُظهر براعة محمد الأمين في التوزيع والتنقل بين المقامات والسلالم.",
      image: "",
      audio: ""
    },
    {
      title: "قلنا ما ممكن تسافر",
      text: "من أشهر الأغاني التي ارتبطت بوجدان المستمعين ومجالس السمر.",
      lyrics: "جمع فيها بين الحوار العاطفي اللطيف والإيقاع المتماسك.",
      image: "",
      audio: ""
    },
    {
      title: "أربعة سنين",
      text: "عمل غنائي يحكي قصة صبر وانتظار طويل بأسلوب راقٍ ومؤثر.",
      lyrics: "من المحطات المحورية في مسيرة الموسيقار محمد الأمين.",
      image: "",
      audio: ""
    }
  ],

  mustafa_sid_ahmed: [
    {
      title: "عم عبد الرحيم",
      text: "قصيدة الشاعر محمد الحسن سالم حمّيد التي غنّاها مصطفى سيد أحمد للناس البسطاء.",
      lyrics: "تروي سيرة الكادحين وتفاصيل الشارع السوداني بصدق إنساني عميق.",
      image: "",
      audio: ""
    },
    {
      title: "نورا",
      text: "واحدة من أشهر الثنائيات التي جمعت مصطفى سيد أحمد بالشاعر حمّيد.",
      lyrics: "أغنية مليئة بالرمزية والجمال الشعري واللحن الشجي المؤثر.",
      image: "",
      audio: ""
    },
    {
      title: "وضاحة",
      text: "من الأغنيات المحبوبة التي تحمل إشراقاً ودفئاً في التعبير.",
      lyrics: "تُظهر حساسية مصطفى سيد أحمد العالية في اختيار الكلمة الصادقة.",
      image: "",
      audio: ""
    },
    {
      title: "الحزن النبيل",
      text: "أغنية عميقة تعبّر عن الكبرياء والوفاء وسط قسوة الأيام.",
      lyrics: "أحد الأعمال التي جعلت من مصطفى سيد أحمد صوتاً استثنائياً في جيله.",
      image: "",
      audio: ""
    }
  ],

  abdelaziz_dawoud: [
    {
      title: "ضنين الوعد",
      text: "من أشهر أغنيات عبد العزيز محمد داوود التي تُظهر قوة صوته وتطريبه.",
      lyrics: "علامة بارزة في مكتبة الغناء السوداني الكلاسيكي.",
      image: "",
      audio: ""
    },
    {
      title: "أحلام العذارى",
      text: "أغنية طربية رائعة تمزج بين الفخامة الصوتية وعذوبة اللحن.",
      lyrics: "ما زالت واحدة من أكثر أغاني «أبو داوود» حضوراً وترديداً.",
      image: "",
      audio: ""
    },
    {
      title: "في رونق الصبح البديع",
      text: "وصف شعري بديع للطبيعة والجمال بصوت أبو داوود الرخيم.",
      lyrics: "تُبرز جماليات الغناء الصباحي المشرق في التراث السوداني.",
      image: "",
      audio: ""
    }
  ],

  albalabil: [
    {
      title: "سكة سفر",
      text: "أغنية ارتبطت بالوداع والأمل في لقاءٍ قريب بأصوات البلابل المتناغمة.",
      lyrics: "من أشهر أعمال ثلاثي الأخوات (آمال وهادية وحياة) في السبعينيات.",
      image: "",
      audio: ""
    },
    {
      title: "مشوار",
      text: "أغنية خفيفة الظل والإيقاع تحكي عن الألفة والمودة.",
      lyrics: "تجسيد رائع للتناغم الصوتي الذي اشتهرت به فرقة البلابل.",
      image: "",
      audio: ""
    },
    {
      title: "لون المنقة",
      text: "أغنية فولكلورية مبهجة مستوحاة من الطبيعة والجمال السوداني.",
      lyrics: "اشتهرت ببساطتها وإيقاعها الراقص المحبب في الأفراح.",
      image: "",
      audio: ""
    },
    {
      title: "حبيبي تعال",
      text: "من الأغاني العاطفية الجميلة التي قدّمتها الفرقة بانسجام صوتي لافت.",
      lyrics: "تؤكد بصمة البلابل الفريدة في الغناء الجماعي النسائي.",
      image: "",
      audio: ""
    }
  ],

  mahmoud_abdelaziz: [
    {
      title: "نور العين",
      text: "من أشهر أغنيات الفنان الراحل محمود عبد العزيز التي رددتها الأجيال.",
      lyrics: "تجمع بين الإيقاع الشبابي الحيوي والإحساس الصادق.",
      image: "",
      audio: ""
    },
    {
      title: "سيب عنادك",
      text: "أغنية جماهيرية حاضرة بقوة في حفلات «الحوت» وتسجيلاته.",
      lyrics: "تمتاز بخفة ظلها وقربها من لغة الناس اليومية.",
      image: "",
      audio: ""
    },
    {
      title: "لهيب الشوق",
      text: "أغنية عاطفية تُبرز المساحات الصوتية القوية لمحمود عبد العزيز.",
      lyrics: "من أكثر الأعمال التي رسّخت جماهيريته الواسعة في السودان.",
      image: "",
      audio: ""
    },
    {
      title: "جاي تفتش الماضي",
      text: "عمل عاطفي مؤثر يحكي عن العتاب بعد فوات الأوان.",
      lyrics: "من الأغاني الأيقونية التي يعشقها جمهور «الحوت» في كل مكان.",
      image: "",
      audio: ""
    }
  ],

  igd_aljallad: [
    {
      title: "مسدار أبو السرة",
      text: "قصيدة الشاعر محمد طه القدّال في أداء مسرحي وغنائي مبهر للفرقة.",
      lyrics: "تمزج بين الكلمة الشعبية الأصيلة والتوزيع الكورالي المتعدد الأصوات.",
      image: "",
      audio: ""
    },
    {
      title: "أمونة",
      text: "من أشهر أغاني عقد الجلاد التي جمعت بين التراث السوداني والروح المعاصرة.",
      lyrics: "تحتفي بالأم والأسرة والبساطة في لوحة موسيقية مؤثرة.",
      image: "",
      audio: ""
    },
    {
      title: "الطمبارة والغناي",
      text: "عمل يعكس روح الغناء الجماعي السوداني وتناغم الآلات الشعبية.",
      lyrics: "من الأغاني التي تُظهر هوية عقد الجلاد المميزة على المسرح.",
      image: "",
      audio: ""
    },
    {
      title: "حليوة",
      text: "أغنية عذبة بأداء كورالي دافئ تحتفي بالجمال والإنسان.",
      lyrics: "من المحطات المحببة في رصيد فرقة عقد الجلاد الغنائي.",
      image: "",
      audio: ""
    }
  ]
};

const appState = {
  currentScreen: "screen-welcome",
  currentArtist: "alkashif",
  currentSongIndex: 0,
  isDetailsRevealed: false,
  touchStartX: 0,
  touchEndX: 0
};

const getElement = (id) => document.getElementById(id);
const dom = {
  screens: document.querySelectorAll(".screen"),
  welcomeScreen: getElement("screen-welcome"),
  floatingGreetings: getElement("floating-greetings"),
  bubbleHub: getElement("bubble-hub"),
  bubbleCenter: getElement("bubble-center"),
  bubbleBranches: document.querySelectorAll(".bubble-branch"),
  hubConnectorsSvg: getElement("hub-connectors"),
  flashcardEl: getElement("flashcard-card"),
  flashcardCategoryBadge: getElement("flashcard-category-badge"),
  flashcardCategoryTitle: getElement("flashcard-category-title"),
  flashcardTag: getElement("flashcard-tag"),
  flashcardTitle: getElement("flashcard-title"),
  flashcardText: getElement("flashcard-text"),
  flashcardAudioContainer: getElement("flashcard-audio-container"),
  flashcardAudio: getElement("flashcard-audio"),
  btnRevealAnswer: getElement("btn-reveal-answer"),
  flashcardAnswerBox: getElement("flashcard-answer-box"),
  flashcardAnswerText: getElement("flashcard-answer-text"),
  flashcardImageContainer: getElement("flashcard-image-container"),
  flashcardImage: getElement("flashcard-image"),
  flashcardCounter: getElement("flashcard-counter"),
  flashcardDots: getElement("flashcard-dots"),
  btnPrevCard: getElement("btn-prev-card"),
  btnNextCard: getElement("btn-next-card"),
  btnPrevMobile: getElement("btn-prev-card-mobile"),
  btnNextMobile: getElement("btn-next-card-mobile")
};

function stopAudioPlayback() {
  if (!dom.flashcardAudio) return;
  dom.flashcardAudio.pause();
  dom.flashcardAudio.currentTime = 0;
}

function navigateToScreen(targetId) {
  const targetScreen = getElement(targetId);
  if (!targetScreen || targetId === appState.currentScreen) return;

  if (appState.currentScreen === "screen-flashcards") {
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
    wordEl.style.fontSize = `clamp(1rem, ${1.15 + (index % 4) * .28}vw + .5rem, 2.2rem)`;
    wordEl.style.animationDuration = `${15 + (index % 5) * 3.2}s`;
    wordEl.style.animationDelay = `${-(index * 2.1)}s`;
    wordEl.style.setProperty("--word-opacity", (0.35 + (index % 3) * .16).toFixed(2));
    wordEl.style.setProperty("--drift-x", `${(index % 2 === 0 ? 1 : -1) * (10 + (index % 3) * 8)}px`);
    dom.floatingGreetings.appendChild(wordEl);
  });
}

function initWelcomeScreen() {
  createFloatingGreetings();
  const enterHub = () => {
    if (appState.currentScreen === "screen-welcome") navigateToScreen("screen-music-hub");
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

function initArtistHub() {
  dom.bubbleBranches.forEach((branch) => {
    const artistKey = branch.getAttribute("data-artist");
    const songsCount = (songsData[artistKey] || []).length;
    const metaEl = branch.querySelector(".bubble-branch-meta");
    if (metaEl && songsCount) {
      metaEl.textContent = songsCount === 1 ? "أغنية واحدة" : `${songsCount} أغنيات`;
    }

    branch.addEventListener("click", () => {
      if (artistKey && songsData[artistKey]) openArtistSongs(artistKey);
    });
  });
}

function formatCounterNumber(number) {
  return String(number).padStart(2, "0");
}

function buildProgressDots() {
  const songs = songsData[appState.currentArtist] || [];
  dom.flashcardDots.replaceChildren();

  songs.forEach((song, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "flashcard-dot";
    dot.setAttribute("aria-label", `الانتقال إلى أغنية ${song.title}`);
    dot.addEventListener("click", () => {
      if (index === appState.currentSongIndex) return;
      const direction = index > appState.currentSongIndex ? "next" : "prev";
      appState.currentSongIndex = index;
      renderSongCard(direction);
    });
    dom.flashcardDots.appendChild(dot);
  });
}

function setDetailsVisibility(show) {
  appState.isDetailsRevealed = show;
  if (!dom.flashcardAnswerBox || !dom.btnRevealAnswer) return;

  dom.flashcardAnswerBox.hidden = !show;
  dom.flashcardAnswerBox.classList.toggle("is-visible", show);
  dom.btnRevealAnswer.setAttribute("aria-expanded", String(show));
  dom.btnRevealAnswer.querySelector("span").textContent = show ? "إخفاء التفاصيل" : "تفاصيل الأغنية";
}

function openArtistSongs(artistKey) {
  appState.currentArtist = artistKey;
  appState.currentSongIndex = 0;
  const meta = artistMeta[artistKey];
  dom.flashcardCategoryBadge.textContent = meta.title;
  dom.flashcardCategoryTitle.textContent = meta.title;
  dom.flashcardTag.textContent = meta.tag;
  buildProgressDots();
  renderSongCard();
  navigateToScreen("screen-flashcards");
}

function renderSongCard(direction = null) {
  const songs = songsData[appState.currentArtist] || [];
  const total = songs.length;
  const index = appState.currentSongIndex;
  const song = songs[index];
  if (!song) return;

  stopAudioPlayback();

  dom.flashcardEl.classList.remove("card-anim-next", "card-anim-prev");
  if (direction) {
    void dom.flashcardEl.offsetWidth;
    dom.flashcardEl.classList.add(direction === "next" ? "card-anim-next" : "card-anim-prev");
  }

  dom.flashcardTitle.textContent = song.title;
  dom.flashcardText.textContent = song.text;

  if (song.lyrics && song.lyrics.trim()) {
    dom.flashcardAnswerText.textContent = song.lyrics;
    dom.btnRevealAnswer.hidden = false;
    setDetailsVisibility(false);
  } else {
    dom.flashcardAnswerText.textContent = "";
    dom.btnRevealAnswer.hidden = true;
    setDetailsVisibility(false);
  }

  if (song.audio && song.audio.trim()) {
    dom.flashcardAudio.src = song.audio;
    dom.flashcardAudioContainer.hidden = false;
  } else {
    dom.flashcardAudio.removeAttribute("src");
    dom.flashcardAudio.load();
    dom.flashcardAudioContainer.hidden = true;
  }

  if (song.image && song.image.trim()) {
    dom.flashcardImage.src = song.image;
    dom.flashcardImage.alt = song.title;
    dom.flashcardImageContainer.classList.remove("is-empty");
  } else {
    dom.flashcardImage.removeAttribute("src");
    dom.flashcardImage.alt = "";
    dom.flashcardImageContainer.classList.add("is-empty");
  }

  dom.flashcardCounter.textContent = `${formatCounterNumber(index + 1)} / ${formatCounterNumber(total)}`;
  dom.flashcardDots.querySelectorAll(".flashcard-dot").forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === index);
  });

  const first = index === 0;
  const last = index === total - 1;
  dom.btnPrevCard.disabled = first;
  dom.btnPrevMobile.disabled = first;
  dom.btnNextCard.disabled = last;
  dom.btnNextMobile.disabled = last;
}

function goToNextSong() {
  const total = (songsData[appState.currentArtist] || []).length;
  if (appState.currentSongIndex < total - 1) {
    appState.currentSongIndex += 1;
    renderSongCard("next");
  }
}

function goToPrevSong() {
  if (appState.currentSongIndex > 0) {
    appState.currentSongIndex -= 1;
    renderSongCard("prev");
  }
}

function initSongControls() {
  dom.btnNextCard.addEventListener("click", goToNextSong);
  dom.btnPrevCard.addEventListener("click", goToPrevSong);
  dom.btnNextMobile.addEventListener("click", goToNextSong);
  dom.btnPrevMobile.addEventListener("click", goToPrevSong);

  if (dom.btnRevealAnswer) {
    dom.btnRevealAnswer.addEventListener("click", () => {
      setDetailsVisibility(!appState.isDetailsRevealed);
    });
  }

  if (dom.flashcardImage) {
    dom.flashcardImage.addEventListener("error", () => {
      dom.flashcardImageContainer.classList.add("is-empty");
    });
  }

  dom.flashcardEl.addEventListener("touchstart", (event) => {
    appState.touchStartX = event.changedTouches[0].screenX;
  }, { passive: true });

  dom.flashcardEl.addEventListener("touchend", (event) => {
    appState.touchEndX = event.changedTouches[0].screenX;
    const difference = appState.touchEndX - appState.touchStartX;
    if (Math.abs(difference) < 45) return;
    // في واجهة RTL: السحب لليمين يعرض الأغنية التالية.
    if (difference > 0) goToNextSong();
    else goToPrevSong();
  }, { passive: true });
}

function initKeyboardAndResize() {
  document.addEventListener("keydown", (event) => {
    if (appState.currentScreen === "screen-flashcards") {
      if (event.key === "ArrowLeft") goToNextSong();
      else if (event.key === "ArrowRight") goToPrevSong();
      else if (event.key === "Escape") navigateToScreen("screen-music-hub");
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

function initThemeToggle() {
  const toggle = getElement("theme-toggle");
  const label = getElement("theme-toggle-label");
  const icon = getElement("theme-toggle-icon");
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
        window.localStorage.setItem("sudanese-heritage-theme-v4", useSudanMode ? "sudan" : "default");
      } catch (error) {
        // The theme still works when browser storage is unavailable.
      }
    }
  }

  let savedTheme = "default";
  try {
    savedTheme = window.localStorage.getItem("sudanese-heritage-theme-v4") || "default";
  } catch (error) {
    // Use the light theme when browser storage is unavailable.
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
  initArtistHub();
  initSongControls();
  initKeyboardAndResize();
}

// السكربت محمّل باستخدام defer، لذلك عناصر الصفحة أصبحت قابلة للوصول هنا.
initApp();
