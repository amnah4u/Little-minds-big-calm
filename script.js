/* Little Minds, Big Calm — عقول صغيرة، هدوء كبير
   Bilingual (Arabic RTL / English LTR) emotional-support companion for children.
   No external dependencies: works offline by opening index.html. */

"use strict";

/* ---------------- Translations ---------------- */
const I18N = {
  ar: {
    safetyBanner: "مساحة آمنة للأطفال: لا يقدم التطبيق أي تشخيصات طبية، ويوفر دعماً عاطفياً لطيفاً مع التوجيه الدائم للبالغين الموثوقين.",
    subtitle: "رفيقك الذكي للهدوء ومشاعر الأطفال",
    calmStars: "نجوم الهدوء",
    needGrownUp: "🆘 أحتاج مساعدة كبير",
    navFeel: "كيف أشعر الآن؟",
    navBreathing: "التنفس السحري",
    navGame: "لعبة 5-4-3-2-1",
    navJar: "جرة الهدوء",
    navBuddy: "صديق الهدوء",
    navParents: "للآباء والمعلمين",
    navAbout: "عن المشروع",
    feelTitle: "أهلاً بك يا بطل! كيف يشعر قلبك اليوم؟",
    feelLead: "اختر الشعور الأقرب لك، وسأساعدك بطرق لطيفة وممتعة لتشعر بتحسن.",
    breathingTitle: "التنفس السحري مع الفقاعة",
    breathingLead: "تابع الفقاعة: خذ نفساً وهي تكبر، وأخرجه وهي تصغر.",
    start: "ابدأ",
    stop: "توقف",
    soundOn: "🔊 الصوت: يعمل",
    soundOff: "🔇 الصوت: صامت",
    ready: "جاهز؟",
    breatheIn: "خذ نفساً…",
    hold: "احتفظ بالنفس…",
    breatheOut: "أخرج النفس ببطء…",
    gameTitle: "لعبة الحواس الخمس 5-4-3-2-1",
    gameLead: "اضغط الدوائر وأنت تلاحظ ما حولك، خطوة بخطوة، حتى تعود إلى اللحظة الحالية.",
    resetGame: "إعادة اللعبة",
    gameDone: "أحسنت يا بطل! أكملت اللعبة وحصلت على نجمة هدوء ⭐",
    jarTitle: "جرة الهدوء السحرية",
    jarLead: "اسحب عبارة مطمئنة من الجرة، واستمع إليها، واحفظ المفضلة لديك.",
    drawNote: "اسحب عبارة",
    listen: "🔊 استمع",
    saveFavorite: "💛 احفظ في المفضلة",
    favoritesTitle: "عباراتي المفضلة",
    jarPlaceholder: "اضغط «اسحب عبارة» لتبدأ ✨",
    buddyTitle: "صديق الهدوء — سحابة",
    buddyLead: "دعم لطيف ومناسب لعمرك، وليس نصيحة طبية. اكتب شعورك وسأرافقك.",
    chatPlaceholder: "اكتب شعورك هنا…",
    send: "إرسال",
    parentsTitle: "ركن الآباء والمعلمين",
    parentsLead: "خطوات بسيطة للتهدئة المشتركة مع طفلك:",
    logTitle: "سجل مشاعر الجلسة",
    clearLog: "مسح السجل",
    logEmpty: "لا توجد مشاعر مسجلة بعد في هذه الجلسة.",
    parentsSafety: "ملاحظة أمان: هذه أداة تعليمية لتنظيم المشاعر والتهدئة الذاتية، ولا تحل محل النصيحة الطبية أو النفسية المتخصصة عند الحاجة.",
    aboutTitle: "عن المشروع",
    aboutLead: "عقول صغيرة، هدوء كبير: دعم عاطفي ذكي للمتعلمين الصغار.",
    footer: "© 2026 صُنع بحب لدعم هدوء الأطفال وذكائهم العاطفي.",
    helpTitle: "أنت لست وحدك أبداً!",
    helpText: "إذا كان شعورك كبيراً أو مخيفاً، تحدث إلى شخص بالغ تثق به:",
    helpClose: "حسناً، شكراً لك",
    helpList: ["ماما أو بابا", "المعلمة / المعلم", "المرشدة الطلابية"],
    emotionSafety: "هذه الأنشطة للدعم العاطفي والهدوء، وليست تشخيصاً طبياً. إذا استمرت المشاعر الصعبة، أخبر شخصاً بالغاً تثق به.",
    parentSteps: [
      "انزل إلى مستوى نظر طفلك وتحدث بصوت هادئ ودافئ.",
      "سمّوا الشعور معاً: «يبدو أنك قلق، هل هذا صحيح؟»",
      "تنفسوا معاً باستخدام «التنفس السحري» قبل حل المشكلة.",
      "كل المشاعر مقبولة، ونحرص أن تبقى التصرفات آمنة دون إصدار أحكام."
    ],
    aboutCards: [
      { emoji: "💡", title: "توصيات تهدئة ذكية", text: "إرشادات تهدئة تناسب الشعور الذي يختاره الطفل، دون أي تشخيص طبي." },
      { emoji: "🤝", title: "تشجيع دعم البالغين", text: "توجيه دائم نحو البالغين الموثوقين عندما تكون المشاعر كبيرة أو مخيفة." },
      { emoji: "🌈", title: "تفاعلي وميسّر للجميع", text: "تجربة ثنائية اللغة مع قراءة صوتية ونجوم هدوء، مصممة للحظات التوتر." }
    ],
    gameGroups: [
      { count: 5, label: "👀 خمسة أشياء أراها" },
      { count: 4, label: "✋ أربعة أشياء ألمسها" },
      { count: 3, label: "👂 ثلاثة أصوات أسمعها" },
      { count: 2, label: "👃 رائحتان أشمّهما" },
      { count: 1, label: "💛 شيء واحد أحبه في نفسي" }
    ]
  },
  en: {
    safetyBanner: "A safe space for children: this app offers no medical diagnoses, only gentle emotional support and constant encouragement to talk to trusted adults.",
    subtitle: "Your gentle emotional support companion",
    calmStars: "Calm Stars",
    needGrownUp: "🆘 Need a Grown-Up",
    navFeel: "How I Feel",
    navBreathing: "Magic Breathing",
    navGame: "5-4-3-2-1 Game",
    navJar: "Jar of Calm",
    navBuddy: "Calm Buddy",
    navParents: "Parents & Teachers",
    navAbout: "About",
    feelTitle: "Hello, superstar! How is your heart feeling today?",
    feelLead: "Pick the feeling closest to yours, and I will help with gentle, fun ways to feel better.",
    breathingTitle: "Magic Bubble Breathing",
    breathingLead: "Follow the bubble: breathe in as it grows, and out as it shrinks.",
    start: "Start",
    stop: "Stop",
    soundOn: "🔊 Sound: ON",
    soundOff: "🔇 Sound: OFF",
    ready: "Ready?",
    breatheIn: "Breathe in…",
    hold: "Hold…",
    breatheOut: "Breathe out slowly…",
    gameTitle: "5-4-3-2-1 Senses Game",
    gameLead: "Tap the circles as you notice things around you, step by step, back to the present moment.",
    resetGame: "Reset Game",
    gameDone: "Well done, superstar! You finished the game and earned a Calm Star ⭐",
    jarTitle: "Magic Jar of Calm",
    jarLead: "Draw a reassuring note from the jar, listen to it, and save your favorites.",
    drawNote: "Draw a Note",
    listen: "🔊 Listen",
    saveFavorite: "💛 Save Favorite",
    favoritesTitle: "My Favorite Notes",
    jarPlaceholder: "Press “Draw a Note” to begin ✨",
    buddyTitle: "Calm Buddy — Sunny",
    buddyLead: "Gentle, age-appropriate support — not medical advice. Tell me how you feel.",
    chatPlaceholder: "Write your feeling here…",
    send: "Send",
    parentsTitle: "Parents & Teachers Corner",
    parentsLead: "Simple co-regulation steps to calm together with your child:",
    logTitle: "Session Emotion Log",
    clearLog: "Clear Log",
    logEmpty: "No emotions logged yet in this session.",
    parentsSafety: "Safety note: this is an educational emotional-regulation and self-soothing tool. It does not replace professional medical or psychological advice when needed.",
    aboutTitle: "About the Project",
    aboutLead: "Little Minds, Big Calm: AI-driven emotional support for young learners.",
    footer: "© 2026 Made with care to support calm minds and big hearts.",
    helpTitle: "You are never alone!",
    helpText: "If a feeling is too big or scary, talk to a grown-up you trust:",
    helpClose: "Okay, thank you",
    helpList: ["Mom or Dad", "Teacher", "School Counselor"],
    emotionSafety: "These activities are for emotional support and calm, not medical diagnosis. If difficult feelings continue, tell a trusted adult.",
    parentSteps: [
      "Get down to your child's eye level and speak in a calm, warm voice.",
      "Name the feeling together: “It sounds like you feel worried, is that right?”",
      "Breathe together with Magic Breathing before problem-solving.",
      "All feelings are okay, while actions stay safe — avoid judgment."
    ],
    aboutCards: [
      { emoji: "💡", title: "Smart Calming Tips", text: "Calming guidance matched to the feeling the child chooses, never a medical diagnosis." },
      { emoji: "🤝", title: "Trusted Adult Guidance", text: "Constant encouragement to reach trusted adults when feelings are big or scary." },
      { emoji: "🌈", title: "Accessible & Engaging", text: "A bilingual experience with read-aloud and Calm Stars, designed for stressful moments." }
    ],
    gameGroups: [
      { count: 5, label: "👀 5 things I see" },
      { count: 4, label: "✋ 4 things I can touch" },
      { count: 3, label: "👂 3 sounds I hear" },
      { count: 2, label: "👃 2 scents I smell" },
      { count: 1, label: "💛 1 thing I love about myself" }
    ]
  }
};

/* ---------------- Emotions ---------------- */
const EMOTIONS = [
  { key: "happy", emoji: "😄", color: "#fff3b0",
    ar: { name: "سعيد", headline: "رائع! شارك ابتسامتك", text: "السعادة تكبر عندما نشاركها مع من نحب.",
      actions: ["ارسم شيئاً تحبه", "اشكر صديقاً", "احتفظ بهذه الذكرى السعيدة في قلبك"],
      shortcut: "jar", shortcutLabel: "اختر عبارة من جرة الهدوء" },
    en: { name: "Happy", headline: "Wonderful! Share your smile", text: "Happiness grows when we share it with people we love.",
      actions: ["Draw something you love", "Thank a friend", "Keep this happy memory in your heart"],
      shortcut: "jar", shortcutLabel: "Pick a note from the Jar of Calm" } },
  { key: "worried", emoji: "😟", color: "#e4e0ff",
    ar: { name: "قلق / خائف", headline: "القلق يصغر مع الهدوء", text: "الأنفاس العميقة ترسل إشارة أمان إلى جسمك.",
      actions: ["خذ ثلاثة أنفاس عميقة", "تحدث إلى شخص بالغ تثق به", "جرّب لعبة الحواس الخمس"],
      shortcut: "breathing", shortcutLabel: "جرّب التنفس السحري" },
    en: { name: "Worried", headline: "Worries shrink with calm", text: "Deep breaths send a safety signal to your body.",
      actions: ["Take 3 deep breaths", "Talk to a trusted grown-up", "Try the senses game"],
      shortcut: "breathing", shortcutLabel: "Try Magic Breathing" } },
  { key: "angry", emoji: "😠", color: "#ffd6dd",
    ar: { name: "غاضب", headline: "مشاعرك مفهومة", text: "الغضب مثل بركان صغير أو سحابة عابرة، وسيهدأ مع الوقت.",
      actions: ["اضغط يديك ثم أرخهما", "عدّ ببطء حتى خمسة", "اشرب ماءً بارداً"],
      shortcut: "breathing", shortcutLabel: "ابدأ التنفس" },
    en: { name: "Angry", headline: "Your feelings make sense", text: "Anger is like a passing cloud; it will settle with time.",
      actions: ["Squeeze and release your hands", "Count slowly to 5", "Drink some cool water"],
      shortcut: "breathing", shortcutLabel: "Start breathing" } },
  { key: "sad", emoji: "😢", color: "#cdeffd",
    ar: { name: "حزين", headline: "أنت محبوب ولست وحدك", text: "الحزن يحتاج وقتاً ولطفاً، ويمكنك طلب حضن دافئ.",
      actions: ["اختر عبارة مطمئنة", "استمع إلى أصوات هادئة", "اطلب حضناً من ماما أو المعلمة"],
      shortcut: "jar", shortcutLabel: "افتح جرة الهدوء" },
    en: { name: "Sad", headline: "You are loved and not alone", text: "Sadness needs time and kindness, and a warm hug can help.",
      actions: ["Pick a comforting note", "Listen to soft sounds", "Ask for a warm hug"],
      shortcut: "jar", shortcutLabel: "Open the Jar of Calm" } },
  { key: "tired", emoji: "😴", color: "#d9f3e3",
    ar: { name: "متعب", headline: "جسمك يطلب راحة لطيفة", text: "التمدد وإراحة العينين يساعدانك على استعادة نشاطك.",
      actions: ["أغمض عينيك دقيقة واحدة", "تمدّد مثل القطة", "اشرب بعض الماء"],
      shortcut: "breathing", shortcutLabel: "نفس مريح" },
    en: { name: "Tired", headline: "Your body wants gentle rest", text: "Stretching and resting your eyes help your energy return.",
      actions: ["Close your eyes for a minute", "Stretch like a cat", "Drink some water"],
      shortcut: "breathing", shortcutLabel: "Relaxing breath" } },
  { key: "overwhelmed", emoji: "🤯", color: "#dbe4ff",
    ar: { name: "مشتت", headline: "خطوة صغيرة واحدة في كل مرة", text: "ركّز على شيء واحد فقط، وستصبح الأمور أوضح.",
      actions: ["العب لعبة 5-4-3-2-1", "اختر مهمة صغيرة واحدة", "خذ وقفة هادئة قصيرة"],
      shortcut: "game", shortcutLabel: "العب لعبة الحواس" },
    en: { name: "Overwhelmed", headline: "One tiny step at a time", text: "Focus on just one thing, and things will feel clearer.",
      actions: ["Play the 5-4-3-2-1 game", "Pick one small task", "Take a quiet pause"],
      shortcut: "game", shortcutLabel: "Play the senses game" } }
];

/* ---------------- Breathing patterns ---------------- */
const PATTERNS = [
  { key: "balloon",
    ar: "تنفس البالون (4-2-4)", en: "Balloon Breath (4-2-4)",
    phases: [ { type: "in", seconds: 4 }, { type: "hold", seconds: 2 }, { type: "out", seconds: 4 } ] },
  { key: "box",
    ar: "تنفس المربع (4-4-4-4)", en: "Box Breath (4-4-4-4)",
    phases: [ { type: "in", seconds: 4 }, { type: "hold", seconds: 4 }, { type: "out", seconds: 4 }, { type: "hold", seconds: 4 } ] },
  { key: "quick",
    ar: "تهدئة سريعة (3-3)", en: "Quick Calm (3-3)",
    phases: [ { type: "in", seconds: 3 }, { type: "out", seconds: 3 } ] }
];

/* ---------------- Jar notes ---------------- */
const JAR_NOTES = {
  ar: [
    "مشاعرك مهمة، وطلب المساعدة حقّك دائماً.",
    "داخلي سماء واسعة من الهدوء.",
    "أنا شجاع وأستطيع تجاوز اللحظات الصعبة بهدوء.",
    "أنا محبوب ومميز كما أنا.",
    "خذ نفساً عميقاً وابدأ من جديد، خطوة بخطوة.",
    "كل شعور يمرّ، والهدوء يعود.",
    "أستطيع أن أطلب حضناً عندما أحتاج.",
    "قلبي قوي ولطيف في الوقت نفسه.",
    "اليوم أتعلم شيئاً جديداً عن مشاعري.",
    "أنا لست وحدي؛ هناك من يحبني ويساعدني."
  ],
  en: [
    "My feelings matter, and asking for help is always okay.",
    "Inside me is a big, calm sky.",
    "I am brave and can handle hard moments calmly.",
    "I am loved and special just as I am.",
    "Take a deep breath and start again, step by step.",
    "Every feeling passes, and calm returns.",
    "I can ask for a hug when I need one.",
    "My heart is strong and gentle at the same time.",
    "Today I am learning something new about my feelings.",
    "I am not alone; people love me and can help me."
  ]
};

/* ---------------- Calm Buddy ---------------- */
const QUICK_PROMPTS = {
  ar: [
    { label: "أنا متوتر قبل الاختبار", reply: "من الطبيعي أن تشعر بالتوتر قبل الاختبار، وأنا فخور بك لأنك تحاول. خذ ثلاثة أنفاس عميقة في «التنفس السحري»، وتذكّر أن قيمتك أكبر من أي درجة." },
    { label: "أنا غاضب ولا أعرف ماذا أفعل", reply: "أفهمك، الغضب شعور قوي. عدّ ببطء حتى خمسة، وانفخ كأنك تنفخ بالوناً، ثم أخبر شخصاً بالغاً تثق به بما تشعر." },
    { label: "أعطني حيلة تهدئة سريعة", reply: "جرّب هذه الحيلة: اضغط يديك بقوة لثوانٍ ثم أرخهما، وكرر ثلاث مرات. ثم اسحب عبارة من «جرة الهدوء»." }
  ],
  en: [
    { label: "I'm nervous before a test", reply: "Feeling nervous before a test is normal, and I'm proud of you for trying. Take 3 deep breaths in Magic Breathing, and remember you are worth more than any grade." },
    { label: "I'm angry and don't know what to do", reply: "I understand — anger is a strong feeling. Count slowly to 5, blow out like a balloon, then tell a trusted grown-up how you feel." },
    { label: "Give me a quick calm trick", reply: "Try this: squeeze your hands tightly for a few seconds, then release. Repeat 3 times, then draw a note from the Jar of Calm." }
  ]
};

const CHAT_RULES = [
  { words: ["حزين", "حزن", "ابكي", "أبكي", "sad", "cry"],
    ar: "أنا آسف أنك حزين، ومشاعرك مهمة. جرّب عبارة من «جرة الهدوء»، ولا تتردد في طلب حضن من شخص تحبه.",
    en: "I'm sorry you feel sad; your feelings matter. Try a note from the Jar of Calm, and don't hesitate to ask someone you love for a hug." },
  { words: ["غاضب", "غضب", "عصبي", "angry", "mad"],
    ar: "الغضب شعور طبيعي. عدّ حتى خمسة، وتنفس ببطء في «التنفس السحري»، ثم تحدث إلى شخص بالغ تثق به.",
    en: "Anger is a natural feeling. Count to 5, breathe slowly in Magic Breathing, then talk to a trusted grown-up." },
  { words: ["قلق", "خائف", "خايف", "توتر", "متوتر", "worried", "scared", "nervous", "anxious"],
    ar: "أنا معك، والقلق يصغر مع الأنفاس الهادئة. جرّب «تنفس البالون»، وتذكّر أن بإمكانك دائماً طلب مساعدة كبير.",
    en: "I'm with you, and worries shrink with calm breaths. Try Balloon Breath, and remember you can always ask a grown-up for help." },
  { words: ["اختبار", "امتحان", "مدرسة", "test", "exam", "school"],
    ar: "قبل الاختبار، خذ ثلاثة أنفاس عميقة وركّز على خطوة واحدة في كل مرة. أنت تستطيع!",
    en: "Before a test, take 3 deep breaths and focus on one step at a time. You can do it!" },
  { words: ["متعب", "تعبان", "نعسان", "tired", "sleepy"],
    ar: "جسمك يحتاج راحة. أغمض عينيك دقيقة، وتمدّد بلطف، واشرب بعض الماء.",
    en: "Your body needs rest. Close your eyes for a minute, stretch gently, and drink some water." },
  { words: ["سعيد", "فرحان", "مبسوط", "happy", "great"],
    ar: "يسعدني سماع ذلك! شارك ابتسامتك مع صديق، واحتفظ بهذه اللحظة الجميلة في قلبك.",
    en: "That makes me happy to hear! Share your smile with a friend and keep this lovely moment in your heart." }
];

const CHAT_FALLBACK = {
  ar: "شكراً لأنك شاركتني شعورك، أنت شجاع. جرّب «التنفس السحري» أو «جرة الهدوء»، وتحدث إلى شخص بالغ تثق به مثل ماما أو المعلمة.",
  en: "Thank you for sharing your feeling with me — you are brave. Try Magic Breathing or the Jar of Calm, and talk to a trusted grown-up like Mom or your teacher."
};

const CHAT_GREETING = {
  ar: "أهلاً! أنا سحابة، صديق الهدوء. كيف يشعر قلبك اليوم؟",
  en: "Hello! I'm Sunny, your Calm Buddy. How is your heart feeling today?"
};

/* ---------------- State ---------------- */
let lang = "ar";
let stars = 0;
let sessionLog = [];      // { emotionKey, time }
let favorites = [];
let currentNote = "";
let lastNoteIndex = -1;
let gameAwarded = false;
let soundOn = true;

const $ = (sel) => document.querySelector(sel);
const t = () => I18N[lang];

function addStar() {
  stars += 1;
  $("#starCount").textContent = String(stars);
}

/* Read text aloud in the current language (Text-to-Speech). */
function speak(text) {
  if (!("speechSynthesis" in window) || !text) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang === "ar" ? "ar-SA" : "en-US";
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
}

/* ---------------- Navigation ---------------- */
function showSection(name) {
  document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.section === name));
  const panel = $("#section-" + name);
  if (panel) panel.classList.add("active");
  if (name !== "breathing") stopBreathing();
}
document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => showSection(btn.dataset.section));
});

/* ---------------- Emotion check-in ---------------- */
function renderEmotions() {
  const grid = $("#emotionGrid");
  grid.innerHTML = "";
  EMOTIONS.forEach((emotion) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "emotion-card";
    btn.style.background = emotion.color;
    btn.innerHTML = '<span class="emoji" aria-hidden="true">' + emotion.emoji + "</span>" + emotion[lang].name;
    btn.addEventListener("click", () => selectEmotion(emotion));
    grid.appendChild(btn);
  });
}

function selectEmotion(emotion) {
  const data = emotion[lang];
  sessionLog.push({ emotionKey: emotion.key, time: new Date() });
  renderLog();

  const box = $("#emotionResult");
  box.hidden = false;
  box.innerHTML =
    "<h3>" + emotion.emoji + " " + data.headline + "</h3>" +
    "<p>" + data.text + "</p>" +
    "<ul>" + data.actions.map((a) => "<li>" + a + "</li>").join("") + "</ul>" +
    '<p class="safety-note">' + t().emotionSafety + "</p>" +
    '<div class="row">' +
    '<button type="button" class="btn btn-ghost" id="emotionListen">' + t().listen + "</button>" +
    '<button type="button" class="btn btn-primary" id="emotionShortcut">' + data.shortcutLabel + "</button>" +
    "</div>";
  $("#emotionListen").addEventListener("click", () =>
    speak(data.headline + ". " + data.text + " " + data.actions.join(". ")));
  $("#emotionShortcut").addEventListener("click", () => showSection(data.shortcut));
  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/* ---------------- Magic Breathing ---------------- */
let currentPattern = PATTERNS[0];
let breathingTimer = null;
let phaseIndex = 0;
let secondsLeft = 0;
let audioCtx = null;

function renderPatterns() {
  const row = $("#patternRow");
  row.innerHTML = "";
  PATTERNS.forEach((pattern) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pattern-btn" + (pattern === currentPattern ? " active" : "");
    btn.textContent = pattern[lang];
    btn.addEventListener("click", () => {
      currentPattern = pattern;
      stopBreathing();
      renderPatterns();
    });
    row.appendChild(btn);
  });
}

function softTone(freq) {
  if (!soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.6);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.6);
  } catch (e) { /* sound is optional */ }
}

function phaseLabel(type) {
  if (type === "in") return t().breatheIn;
  if (type === "out") return t().breatheOut;
  return t().hold;
}

function runPhase() {
  const phase = currentPattern.phases[phaseIndex % currentPattern.phases.length];
  secondsLeft = phase.seconds;
  const bubble = $("#bubble");
  bubble.style.transitionDuration = phase.seconds + "s";
  bubble.style.transform = phase.type === "in" ? "scale(1.25)"
    : phase.type === "out" ? "scale(0.75)" : bubble.style.transform;
  $("#breathPhase").textContent = phaseLabel(phase.type);
  $("#breathCount").textContent = String(secondsLeft);
  softTone(phase.type === "in" ? 520 : phase.type === "out" ? 360 : 440);

  breathingTimer = setInterval(() => {
    secondsLeft -= 1;
    if (secondsLeft > 0) {
      $("#breathCount").textContent = String(secondsLeft);
    } else {
      clearInterval(breathingTimer);
      phaseIndex += 1;
      runPhase();
    }
  }, 1000);
}

function startBreathing() {
  phaseIndex = 0;
  $("#breathToggle").textContent = t().stop;
  runPhase();
}

function stopBreathing() {
  if (breathingTimer) clearInterval(breathingTimer);
  breathingTimer = null;
  const bubble = $("#bubble");
  if (bubble) { bubble.style.transitionDuration = "0.6s"; bubble.style.transform = "scale(0.75)"; }
  const phaseEl = $("#breathPhase");
  const countEl = $("#breathCount");
  if (phaseEl) phaseEl.textContent = t().ready;
  if (countEl) countEl.textContent = "";
  const toggle = $("#breathToggle");
  if (toggle) toggle.textContent = t().start;
}

$("#breathToggle").addEventListener("click", () => {
  if (breathingTimer) stopBreathing(); else startBreathing();
});
$("#soundToggle").addEventListener("click", () => {
  soundOn = !soundOn;
  $("#soundToggle").textContent = soundOn ? t().soundOn : t().soundOff;
});

/* ---------------- 5-4-3-2-1 game ---------------- */
function renderGame() {
  const wrap = $("#gameGroups");
  wrap.innerHTML = "";
  t().gameGroups.forEach((group) => {
    const div = document.createElement("div");
    div.className = "game-group";
    const title = document.createElement("h3");
    title.textContent = group.label;
    div.appendChild(title);
    const circles = document.createElement("div");
    circles.className = "circles";
    for (let i = 1; i <= group.count; i += 1) {
      const c = document.createElement("button");
      c.type = "button";
      c.className = "circle";
      c.textContent = String(i);
      c.setAttribute("aria-label", group.label + " " + i);
      c.addEventListener("click", () => {
        c.classList.toggle("done");
        checkGame();
      });
      circles.appendChild(c);
    }
    div.appendChild(circles);
    wrap.appendChild(div);
  });
  $("#gameMessage").textContent = "";
  gameAwarded = false;
}

function checkGame() {
  const all = document.querySelectorAll(".circle");
  const done = document.querySelectorAll(".circle.done");
  if (all.length === 15 && done.length === 15 && !gameAwarded) {
    gameAwarded = true;
    $("#gameMessage").textContent = t().gameDone;
    addStar();
  }
}
$("#gameReset").addEventListener("click", renderGame);

/* ---------------- Jar of Calm ---------------- */
function drawNote() {
  const notes = JAR_NOTES[lang];
  let idx = Math.floor(Math.random() * notes.length);
  if (idx === lastNoteIndex) idx = (idx + 1) % notes.length;
  lastNoteIndex = idx;
  currentNote = notes[idx];
  $("#jarNote").textContent = "“" + currentNote + "”";
  addStar();
}
function renderFavorites() {
  const list = $("#favoritesList");
  list.innerHTML = "";
  favorites.forEach((note) => {
    const li = document.createElement("li");
    li.textContent = "💛 " + note;
    list.appendChild(li);
  });
}
$("#jarDraw").addEventListener("click", drawNote);
$("#jarListen").addEventListener("click", () => speak(currentNote));
$("#jarSave").addEventListener("click", () => {
  if (currentNote && !favorites.includes(currentNote)) {
    favorites.push(currentNote);
    renderFavorites();
  }
});

/* ---------------- Calm Buddy chat ---------------- */
function addMessage(text, who) {
  const log = $("#chatLog");
  const div = document.createElement("div");
  div.className = "msg " + who;
  div.textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

function buddyReply(input) {
  const lower = input.toLowerCase();
  for (const rule of CHAT_RULES) {
    if (rule.words.some((w) => lower.includes(w))) return rule[lang];
  }
  return CHAT_FALLBACK[lang];
}

function renderQuickPrompts() {
  const row = $("#quickPrompts");
  row.innerHTML = "";
  QUICK_PROMPTS[lang].forEach((prompt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-ghost";
    btn.textContent = prompt.label;
    btn.addEventListener("click", () => {
      addMessage(prompt.label, "child");
      setTimeout(() => addMessage(prompt.reply, "buddy"), 400);
    });
    row.appendChild(btn);
  });
}

$("#chatForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("#chatInput");
  const text = input.value.trim();
  if (!text) return;
  addMessage(text, "child");
  input.value = "";
  setTimeout(() => addMessage(buddyReply(text), "buddy"), 400);
});

/* ---------------- Parents & Teachers ---------------- */
function renderParents() {
  const steps = $("#parentSteps");
  steps.innerHTML = "";
  t().parentSteps.forEach((step) => {
    const li = document.createElement("li");
    li.textContent = step;
    steps.appendChild(li);
  });
  renderLog();
}

function renderLog() {
  const list = $("#sessionLog");
  if (!list) return;
  list.innerHTML = "";
  if (sessionLog.length === 0) {
    const li = document.createElement("li");
    li.textContent = t().logEmpty;
    list.appendChild(li);
    return;
  }
  sessionLog.forEach((entry) => {
    const emotion = EMOTIONS.find((e) => e.key === entry.emotionKey);
    const li = document.createElement("li");
    const time = entry.time.toLocaleTimeString(lang === "ar" ? "ar-SA" : "en-US",
      { hour: "2-digit", minute: "2-digit" });
    li.textContent = (emotion ? emotion.emoji + " " + emotion[lang].name : entry.emotionKey) + " — " + time;
    list.appendChild(li);
  });
}
$("#clearLog").addEventListener("click", () => {
  sessionLog = [];
  renderLog();
});

/* ---------------- About ---------------- */
function renderAbout() {
  const grid = $("#aboutGrid");
  grid.innerHTML = "";
  t().aboutCards.forEach((card) => {
    const div = document.createElement("div");
    div.className = "about-card";
    div.innerHTML = '<div class="emoji" aria-hidden="true">' + card.emoji + "</div>" +
      "<h3>" + card.title + "</h3><p>" + card.text + "</p>";
    grid.appendChild(div);
  });
}

/* ---------------- Help modal ---------------- */
function renderHelpList() {
  const list = $("#helpList");
  list.innerHTML = "";
  t().helpList.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}
$("#helpBtn").addEventListener("click", () => { $("#helpModal").hidden = false; });
$("#helpClose").addEventListener("click", () => { $("#helpModal").hidden = true; });
$("#helpModal").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.hidden = true;
});

/* ---------------- Language ---------------- */
function applyLanguage() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t()[key]) el.textContent = t()[key];
  });
  $("#langToggle").textContent = lang === "ar" ? "English" : "العربية";
  $("#chatInput").placeholder = t().chatPlaceholder;
  $("#soundToggle").textContent = soundOn ? t().soundOn : t().soundOff;
  if (!currentNote) $("#jarNote").textContent = t().jarPlaceholder;
  $("#emotionResult").hidden = true;
  renderEmotions();
  renderPatterns();
  renderGame();
  renderQuickPrompts();
  renderParents();
  renderAbout();
  renderHelpList();
  stopBreathing();
}

$("#langToggle").addEventListener("click", () => {
  lang = lang === "ar" ? "en" : "ar";
  currentNote = "";
  lastNoteIndex = -1;
  applyLanguage();
});

/* ---------------- Init ---------------- */
applyLanguage();
addMessage(CHAT_GREETING[lang], "buddy");
