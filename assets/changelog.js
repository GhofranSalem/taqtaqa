// طقطقة: رقم الإصدار وسجل التحديثات، من مكان واحد.
//
// إدخال واحد لكل يوم فيه تحديثات، وآخر اليوم بنجمع فيه كل اللي اتعمل. اليوم اللي ما اتعملش فيه حاجة ما لوش إدخال.
//   لو اليوم فيه ميزة جديدة: زوّد الرقم اللي في النص وصفّر الأخير   0.3.1 ← 0.4.0  (وحط big: true)
//   لو كله تصليحات وتحسينات: زوّد الرقم الأخير                      0.3.0 ← 0.3.1
//   لو اتعمل حاجة تانية في نفس اليوم، بتتضاف لإدخال اليوم ده، ولو كانت ميزة والإدخال صغير يبقى كبير.
//   الرقم الأول هيفضل 0 طول ما الموقع تجريبي، ويبقى 1.0.0 لما يخلص.
//
// السجل للمستخدمين: اكتب بس الحاجات اللي يحسّوا بيها (ميزة جديدة، أو حاجة اتغيرت قدامهم).
// أي حاجة أمان تتكتب «تحديثات أمنية»، وأي تصليح أو تنضيف في الواجهة أو الكود يتكتب «تحسينات في واجهة الموقع»،
// من غير تفاصيل تقنية، ومرة واحدة بس في اليوم.
//
// الفوتر في الصفحة الرئيسية بياخد الرقم من أول إدخال، وصفحة changelog.html بتعرض القايمة كلها.
(function () {
  "use strict";
  var BETA = true;
  var CHANGES = [
    { v: "0.8.0", d: "2026-12-01", big: true, items: [
      ["أيقونة جديدة لطقطقة: حرف الطاء والنقطة على زرار سويتش آند كاب البرتقاني", "A new Taqtaqa icon: the letter Ta and the dot on the orange Switch & Cap key"],
      ["ثيم «سويتش آند كاب» بألوان اللوجو، غامق وفاتح، وبقى الثيم الأساسي لأي حد بيدخل الموقع أول مرة. ولو كنت مختار ثيم قبل كده، بيفضل زي ما هو", "A Switch & Cap theme in the logo colors, dark and light, now the default for anyone visiting for the first time. If you already picked a theme, it stays the same"],
      ["قسم «أمثال سعودية» اتشال، واللي كان بيكتب فيه بيتنقل للأمثال المصرية", "The Saudi proverbs section was removed, and anyone who used it moves to Egyptian proverbs"],
      ["تحسينات في واجهة الموقع", "Interface improvements"]
    ]},
    { v: "0.7.0", d: "2026-11-30", big: true, items: [
      ["سرعتك في كل كلمة: في النتيجة تقدر توقف أو تدوس على أي كلمة تعرف كتبتها بسرعة قد إيه، والكلمات البطيئة بيبقى تحتها خط، وزرار التمرين بقى بيجمعلك الكلمات الغلط والبطيئة مع بعض", "Your speed on every word: on the results screen, hover or tap any word to see how fast you typed it, slow words are underlined, and the practice button now gathers your missed and slow words together"],
      ["رقم «الثبات» في النتيجة: بيقولك سرعتك كانت منتظمة قد إيه من أول الاختبار لآخره", "A new consistency number on the results screen shows how steady your speed was from start to finish"],
      ["صوت للكتابة: اختار من الإعدادات بين طقطقة وهادي وآلة كاتبة، والغلط ليه صوت مختلف", "Typing sounds: choose Click, Soft or Typewriter in Settings, with a different sound for mistakes"],
      ["الأيام اللي اتمرنت فيها ورا بعض بقت باينة فوق جنب الهدف اليومي، وبنقولك لما تزيد يوم", "Your practice streak now shows at the top next to the daily goal, and we let you know each time it grows"],
      ["الإعدادات والأقسام اترتبت بشكل أوضح: النصوص العربي مع بعض، وبعدها مكس وكلمات عشوائية، وبعدها الإنجليزي و«نص من عندك». و«كلمات» بقى اسمه «كلمات عشوائية» عشان ما يتلخبطش مع «عدد كلمات»", "Settings and sections are laid out more clearly: the Arabic texts together, then Mix and Random words, then English and Your text. Words is now Random words so it isn't confused with the Words mode"]
    ]},
    { v: "0.6.2", d: "2026-11-14", items: [
      ["حفظ إعداداتك في حسابك بقى مضمون أكتر: اللي تغيّره على جهاز بيوصل للجهاز التاني حتى لو قفلت التاب على طول، ومدة الاختبار وعدد الكلمات بقوا بيتحفظوا كمان", "Saving your settings to your account is more reliable: changes reach your other devices even if you close the tab right away, and test duration and word count are saved too"],
      ["طقطقة كبرنامج على الويندوز رجع لها الشريط اللي فوق، فتقدر تمسك الشباك وتحركه", "The installed Taqtaqa app on Windows has its title bar back, so you can grab and move the window"],
      ["تحسينات في واجهة الموقع", "Interface improvements"]
    ]},
    { v: "0.6.1", d: "2026-11-08", items: [
      ["طقطقة بقت رسميًا من سويتش آند كاب (Switch & Cap)، واللوجو بتاعها فوق تحت اسم الموقع وتحت في آخر الصفحة", "Taqtaqa is now officially by Switch & Cap, with its logo under the site name and at the bottom of the page"],
      ["تحديثات أمنية", "Security updates"]
    ]},
    { v: "0.6.0", d: "2026-11-04", big: true, items: [
      ["إعداداتك بتتحفظ في حسابك: الثيم والخط وحجم النص والتشكيل ومؤشر آخر مرة والكيبورد والإيدين والهدف اليومي بيبقوا زي ما هما على أي جهاز تدخل منه", "Your settings now follow your account: theme, font, text size, diacritics, the pace caret, keyboard, hands and daily goal stay the same on any device you sign in from"],
      ["الاختصارات اللي تحت بقت بتتقفل وتتفتح بدوسة، والصفحة بتفتكر اختيارك", "The shortcuts at the bottom now collapse and expand with a click, and the page remembers your choice"]
    ]},
    { v: "0.5.0", d: "2026-11-03", big: true, items: [
      ["زرار «غلطة؟» تحت أي نص: لو لقيت غلطة إملائية أو مصدر غلط، بلّغنا في ثانية والنص بيوصلنا معاه", "A Report button under every text: spot a typo or a wrong source and tell us in a second, with the text attached"],
      ["شريط صغير فوق بالأخبار والتحديثات المهمة، وتقدر تقفله", "A small bar at the top for news and important updates, which you can dismiss"],
      ["تحديثات أمنية", "Security updates"],
      ["تحسينات في واجهة الموقع", "Interface improvements"]
    ]},
    { v: "0.4.0", d: "2026-11-01", big: true, items: [
      ["«نص من عندك»: اتمرن على أي نص من عندك. الصقه أو ارفع ملف .txt، وكل فقرة بتبقى نص لوحدها", "Your text: practice on any text you like. Paste it or upload a .txt file, and each paragraph becomes its own text"]
    ]},
    { v: "0.3.1", d: "2026-10-31", items: [
      ["قسم «كلام مصري» اتجدد: نصايح ومعلومات مفيدة بالمصري، في الأمان على النت، والفلوس، والصحة، والمذاكرة، والكتابة على الكيبورد", "The Egyptian Arabic section is renewed: useful tips and facts on online safety, money, health, studying and typing"],
      ["كل قسم بقى فيه نصوص قصيرة ومتوسطة وطويلة وطويلة جدًا: معاني الأمثال وحكاياتها، وحكايات كليلة ودمنة، وقصايد أطول، وآيات أطول، ونكت جحا القصيرة", "Every section now has short, medium, long and extra-long texts: proverb meanings and stories, Kalila and Dimna tales, longer poems and verses, and short Goha jokes"],
      ["رسمة جديدة للإيدين على الكيبورد: صوابع وكف ورسغ بخط واحد زي الرسم بالقلم، والصباع اللي عليه الدور بيتلوّن ويميل ناحية الزرار", "New hands drawing on the keyboard: fingers, palm and wrist in one pen-like outline, and the finger whose turn it is lights up and leans toward the key"],
      ["شلنا علامات التنصيص اللي مش موجودة على الكيبورد من النصوص", "Removed quotation marks that are not on the keyboard from the texts"],
      ["الموبايل: النص ما بقاش بيطلع لفوق ويستخبّى ورا شريط الساعة لما الكيبورد يفتح", "Mobile: the text no longer jumps up behind the status bar when the keyboard opens"],
      ["قسم الأفلام اتظبط: حوارات حقيقية مشهورة بدل قصص الأفلام، زي حوارات الكيف ومرافعة ضد الحكومة", "Films section reworked: real famous dialogues instead of film summaries, like El Keif dialogues and the Against the Government courtroom speech"],
      ["الهدف اليومي: الضغط على دايرة الهدف فوق بيفتح الإعدادات عليه على طول، واختيارات أكتر لحد ساعة", "Daily goal: clicking the goal ring at the top opens its settings directly, with more options up to an hour"],
      ["صفحة الخصوصية اتحدثت: جروب تليجرام وعدّاد الزيارات", "Privacy page updated: the Telegram group and the visit counter"],
      ["تحديثات أمنية", "Security updates"],
      ["تحسينات في واجهة الموقع", "Interface improvements"]
    ]},
    { v: "0.3.0", d: "2026-10-30", big: true, items: [
      ["الترتيب الأسبوعي: بتتنافس مع ناس في نفس مستواك في ٥ دوريات (ريشة، قلم، كاتب، خطّاط، طقطاق)، بالسرعة أو بالتحسّن أو بالدقايق. الانضمام اختياري وباسم تختاره", "Weekly leaderboard: compete with people at your level in five leagues, by speed, improvement or minutes. Joining is optional, under a name you choose"],
      ["إيدين على الكيبورد بتوريك تحط صوابعك فين، والصباع اللي عليه الدور بيتحرك للزرار", "Hands on the keyboard show where your fingers rest and move the right finger to each key"],
      ["«تاريخي»: العربي والإنجليزي كل واحد لوحده، وكارت لكل قسم، والحروف اللي بتغلط فيها، وخريطة الأيام، وأحسن أرقامك", "History: Arabic and English kept apart, a card per section, your weak keys, a calendar of active days and your personal bests"],
      ["هدف يومي بالدقايق", "A daily goal in minutes"],
      ["تنبيه لو الكيبورد على اللغة الغلط، والنص بيبدأ من الأول لما تحوّل", "A heads-up when your keyboard is on the wrong language; the text restarts once you switch"],
      ["الاختصارات بتتعرض على حسب جهازك (ويندوز أو ماك)", "Shortcuts are shown for your device (Windows or Mac)"],
      ["أول ما تبدأ تكتب، الصفحة بتتظبط على النص والكيبورد", "When you start typing, the page scrolls to the text and keyboard"],
      ["أول ما تدخل الموقع بيسألك عربي ولا إنجليزي، والشرح بيظهر باللغة اللي اخترتها", "On your first visit the site asks Arabic or English, and the tour shows in that language"],
      ["مجتمع طقطقة على تليجرام: t.me/taqtaqaclub", "Taqtaqa community on Telegram: t.me/taqtaqaclub"],
      ["رقم الإصدار في آخر الصفحة، وصفحة «سجل التحديثات» دي", "Version number at the bottom of the page, and this changelog page"],
      ["تنبيه بتسجيل الدخول عشان نتايجك تتحفظ", "A reminder to sign in so your results are saved"],
      ["تحديثات أمنية", "Security updates"],
      ["تحسينات في واجهة الموقع", "Interface improvements"]
    ]},
    { v: "0.2.0", d: "2026-10-29", big: true, items: [
      ["نسخة إنجليزي كاملة من الموقع، وقسم اقتباسات إنجليزي", "A full English version of the site, and an English quotes section"],
      ["قسم «قرآن»: ٨٠ آية من مصحف تنزيل", "Quran section: 80 verses from the Tanzil text"],
      ["زرار «شارك نتيجتك» بيعمل صورة للنتيجة", "Share your result as an image"],
      ["اتمرن على الكلمات اللي غلطت فيها", "Practice the words you got wrong"],
      ["قسم الاختصارات، وEsc بيوقّف الاختبار مؤقتًا، وTab ما بيغيرش النص وانت بتكتب", "Shortcuts section, Esc pauses the test, and Tab no longer changes the text while you type"],
      ["التشكيل بقى على كل النصوص", "Diacritics on every text"],
      ["هيدر ولوجو جداد، وثيمات أريح للعين", "New header and logo, and easier-on-the-eyes themes"]
    ]},
    { v: "0.1.0", d: "2026-10-28", big: true, items: [
      ["أول نسخة من طقطقة: اختبار كتابة بالعربي على أمثال مصرية وسعودية، وأفلام، وحواديت، وشعر", "First version of Taqtaqa: an Arabic typing test on Egyptian and Saudi proverbs, film lines, folk tales and poetry"],
      ["كيبورد على الشاشة، وخط ثمانية، وثيمات، وتشكيل", "On-screen keyboard, the Thmanyah font, themes and diacritics"],
      ["حسابات بـ Google: تاريخك وأحسن أرقامك على أي جهاز", "Google accounts: your history and bests on any device"],
      ["المفضلة، و«آخر مرة» بمؤشر بيمشي بسرعتك القديمة", "Favorites, and a ghost caret at your last speed"],
      ["فورم «ابعتلنا رسالة»", "A contact form"],
      ["الموقع بيشتغل من غير نت ويتنزّل كتطبيق", "Works offline and installs as an app"]
    ]}
  ];

  var en = document.documentElement.lang === "en";
  var ver = CHANGES[0].v;
  var label = BETA ? (en ? "Beta " : "تجريبي ") + ver : (en ? "Version " : "إصدار ") + ver;
  window.TQ_VERSION = ver;

  // الفوتر
  var el = document.getElementById("ver");
  if (el) { el.textContent = label; el.title = en ? "Changelog" : "سجل التحديثات"; }

  // صفحة سجل التحديثات
  var list = document.getElementById("cl");
  if (!list) return;
  var NUM = "٠١٢٣٤٥٦٧٨٩";
  var arNum = function (s) { return en ? s : String(s).replace(/\d/g, function (c) { return NUM[c]; }); };
  var fmt = function (d) {
    try {
      return new Date(d + "T12:00:00Z").toLocaleDateString(en ? "en-GB" : "ar-EG", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
    } catch (e) { return arNum(d); }
  };
  var cur = document.getElementById("cur");
  if (cur) cur.textContent = label;
  CHANGES.forEach(function (c) {
    var sec = document.createElement("section");
    var h = document.createElement("h2");
    var v = document.createElement("bdi");
    v.textContent = c.v;
    h.appendChild(v);
    if (c.big) {
      var tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = en ? "major" : "تحديث كبير";
      h.appendChild(tag);
    }
    var date = document.createElement("p");
    date.className = "date";
    date.textContent = fmt(c.d);
    var ul = document.createElement("ul");
    c.items.forEach(function (it) {
      var li = document.createElement("li");
      li.textContent = it[en ? 1 : 0];
      ul.appendChild(li);
    });
    sec.appendChild(h); sec.appendChild(date); sec.appendChild(ul);
    list.appendChild(sec);
  });
})();
