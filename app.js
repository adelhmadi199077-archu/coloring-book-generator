const alphabet = ["ا", "ب", "ت", "ث", "ج", "ح", "خ", "د", "ذ", "ر", "ز", "س", "ش", "ص", "ض", "ط", "ظ", "ع", "غ", "ف", "ق", "ك", "ل", "م", "ن", "هـ", "و", "ي"];
const locales = {
  ar: {
    dir: "rtl", brand: "وَرَق", brandMark: "و", top: "كتب تلوين تصنعها بنفسك",
    eyebrow: "مساحة صغيرة للإبداع", heading: "حوّل فكرتك إلى", headingAccent: "كتاب تلوين جميل",
    intro: "اختر موضوعًا وعمرًا مناسبًا، وشاهد صفحاتك تتكوّن أمامك. جاهز للطباعة أو الرفع إلى Canva.",
    step1: "الخطوة الأولى", builder: "خصّص كتابك", free: "مجاني", titleLabel: "عنوان الكتاب",
    themeLabel: "الموضوع", ageLabel: "العمر المناسب", countLabel: "عدد صفحات التلوين",
    paperLabel: "حجم الصفحة", cover: "أضف غلافًا للكتاب",
    coverDesc: "غلاف بعنوان كتابك، بالإضافة إلى صفحات التلوين", create: "أنشئ كتابي",
    print: "حفظ الكتاب PDF", privacy: "يعمل مباشرة في متصفحك؛ لا تسجيل دخول ولا مفتاح API.",
    step2: "الخطوة الثانية", preview: "معاينة كتابك", footer: "صمّم، اطبع، وأضف لمستك الخاصة.",
    footerSmall: "الرسومات زخارف متجهية أصلية وبسيطة، قابلة للتلوين.",
    themes: ["عالم الحيوانات", "الطبيعة والزهور", "الحروف العربية", "أشكال وأنماط"],
    ages: ["٣–٥ سنوات · أشكال بسيطة", "٦–٨ سنوات · تفاصيل متوسطة", "٩–١٢ سنة · تفاصيل أكثر"],
    papers: ["A4 · الأكثر شيوعًا", "Letter · أمريكي"], defaultTitle: "مغامرات الحيوانات",
    coverLabel: "الغلاف", coverTitle: "كتاب تلوين قابل للطباعة", tagline: "أعدّ هذا الكتاب للتلوين والاستمتاع", countUnit: "صفحات تلوين", languageLabel: "لغة الموقع",
    page: "صفحة", download: "تنزيل SVG ↓", ready: "صفحات جاهزة", coverAria: "ورق، الصفحة الرئيسية",
    animals: ["أسد", "قطة", "فيل", "زرافة", "دب", "أرنب", "سمكة", "سحابة مرحة", "سلحفاة", "ثعلب", "فراشة", "عصفور", "حصان", "دلفين", "قرد", "نحلة", "بطريق", "ضفدع", "غزال", "طائر"],
    nature: ["شجرة صغيرة", "زهرة", "شمس مشرقة", "غيوم لطيفة", "قمم الجبال", "نبتة", "فراشة الحديقة", "فطر الغابة", "ورقة شجر", "قوس قزح", "قمر ونجوم", "تفاحة"],
    shapes: ["دوائر مرحة", "نجمة", "قلب", "دوامات", "مربعات", "أقواس", "معينات", "زهرة هندسية"],
    letterName: "حرف"
  },
  en: {
    dir: "ltr", brand: "Waraq", brandMark: "W", top: "Coloring books, made by you",
    eyebrow: "A little space for creativity", heading: "Turn your idea into a", headingAccent: "beautiful coloring book",
    intro: "Choose a theme and age range, then watch your pages come together. Ready to print or upload to Canva.",
    step1: "STEP ONE", builder: "Customize your book", free: "Free", titleLabel: "Book title",
    themeLabel: "Theme", ageLabel: "Age range", countLabel: "Coloring pages",
    paperLabel: "Page size", cover: "Add a book cover",
    coverDesc: "A personalized cover plus your coloring pages", create: "Create my book",
    print: "Save book as PDF", privacy: "Runs in your browser; no account or API key needed.",
    step2: "STEP TWO", preview: "Preview your book", footer: "Design, print, and add your personal touch.",
    footerSmall: "Original, simple vector illustrations ready to color.",
    themes: ["Animal world", "Nature & flowers", "Letters", "Shapes & patterns"],
    ages: ["Ages 3–5 · Simple shapes", "Ages 6–8 · Some detail", "Ages 9–12 · More detail"],
    papers: ["A4 · Most common", "Letter · US"], defaultTitle: "Animal Adventures",
    coverLabel: "Cover", coverTitle: "Printable Coloring Book", tagline: "Made for coloring and fun", countUnit: "coloring pages", languageLabel: "Site language",
    page: "Page", download: "Download SVG ↓", ready: "pages ready", coverAria: "Waraq, home",
    animals: ["Lion", "Cat", "Elephant", "Giraffe", "Bear", "Rabbit", "Fish", "Happy cloud", "Turtle", "Fox", "Butterfly", "Bird", "Horse", "Dolphin", "Monkey", "Bee", "Penguin", "Frog", "Deer", "Bird"],
    nature: ["Little tree", "Flower", "Bright sun", "Friendly clouds", "Mountain peaks", "Plant", "Garden butterfly", "Forest mushroom", "Leaf", "Rainbow", "Moon & stars", "Apple"],
    shapes: ["Happy circles", "Star", "Heart", "Swirls", "Squares", "Arches", "Diamonds", "Geometric flower"],
    letterName: "Letter"
  },
  es: {
    dir: "ltr", brand: "Waraq", brandMark: "W", top: "Libros para colorear hechos por ti",
    eyebrow: "Un pequeño espacio para crear", heading: "Convierte tu idea en un", headingAccent: "bonito libro para colorear",
    intro: "Elige un tema y una edad, y mira cómo aparecen tus páginas. Listo para imprimir o subir a Canva.",
    step1: "PASO UNO", builder: "Personaliza tu libro", free: "Gratis", titleLabel: "Título del libro",
    themeLabel: "Tema", ageLabel: "Edad", countLabel: "Páginas para colorear",
    paperLabel: "Tamaño de página", cover: "Añadir una portada",
    coverDesc: "Una portada personalizada y tus páginas para colorear", create: "Crear mi libro",
    print: "Guardar como PDF", privacy: "Funciona en tu navegador; sin cuenta ni clave API.",
    step2: "PASO DOS", preview: "Vista previa", footer: "Diseña, imprime y añade tu toque personal.",
    footerSmall: "Ilustraciones vectoriales originales y sencillas para colorear.",
    themes: ["Mundo animal", "Naturaleza y flores", "Letras", "Formas y patrones"],
    ages: ["3–5 años · Formas sencillas", "6–8 años · Algunos detalles", "9–12 años · Más detalles"],
    papers: ["A4 · Más común", "Letter · EE. UU."], defaultTitle: "Aventuras animales",
    coverLabel: "Portada", coverTitle: "Libro para colorear imprimible", tagline: "Hecho para colorear y divertirse", countUnit: "páginas para colorear", languageLabel: "Idioma del sitio",
    page: "Página", download: "Descargar SVG ↓", ready: "páginas listas", coverAria: "Waraq, inicio",
    animals: ["León", "Gato", "Elefante", "Jirafa", "Oso", "Conejo", "Pez", "Nube alegre", "Tortuga", "Zorro", "Mariposa", "Pájaro", "Caballo", "Delfín", "Mono", "Abeja", "Pingüino", "Rana", "Ciervo", "Ave"],
    nature: ["Arbolito", "Flor", "Sol brillante", "Nubes amables", "Montañas", "Planta", "Mariposa", "Seta del bosque", "Hoja", "Arcoíris", "Luna y estrellas", "Manzana"],
    shapes: ["Círculos", "Estrella", "Corazón", "Espirales", "Cuadrados", "Arcos", "Rombos", "Flor geométrica"],
    letterName: "Letra"
  },
  fr: {
    dir: "ltr", brand: "Waraq", brandMark: "W", top: "Des livres à colorier, créés par vous",
    eyebrow: "Un petit espace créatif", heading: "Transformez votre idée en", headingAccent: "beau livre de coloriage",
    intro: "Choisissez un thème et un âge, puis regardez vos pages prendre forme. Prêt à imprimer ou à importer dans Canva.",
    step1: "ÉTAPE 1", builder: "Personnalisez votre livre", free: "Gratuit", titleLabel: "Titre du livre",
    themeLabel: "Thème", ageLabel: "Âge", countLabel: "Pages à colorier",
    paperLabel: "Format de page", cover: "Ajouter une couverture",
    coverDesc: "Une couverture personnalisée et vos pages à colorier", create: "Créer mon livre",
    print: "Enregistrer en PDF", privacy: "Dans votre navigateur, sans compte ni clé API.",
    step2: "ÉTAPE 2", preview: "Aperçu du livre", footer: "Créez, imprimez et ajoutez votre touche personnelle.",
    footerSmall: "Illustrations vectorielles originales et simples à colorier.",
    themes: ["Monde animal", "Nature et fleurs", "Lettres", "Formes et motifs"],
    ages: ["3–5 ans · Formes simples", "6–8 ans · Quelques détails", "9–12 ans · Plus de détails"],
    papers: ["A4 · Le plus courant", "Letter · États-Unis"], defaultTitle: "Aventures animales",
    coverLabel: "Couverture", coverTitle: "Livre de coloriage imprimable", tagline: "Créé pour colorier et s'amuser", countUnit: "pages à colorier", languageLabel: "Langue du site",
    page: "Page", download: "Télécharger SVG ↓", ready: "pages prêtes", coverAria: "Waraq, accueil",
    animals: ["Lion", "Chat", "Éléphant", "Girafe", "Ours", "Lapin", "Poisson", "Nuage joyeux", "Tortue", "Renard", "Papillon", "Oiseau", "Cheval", "Dauphin", "Singe", "Abeille", "Pingouin", "Grenouille", "Cerf", "Oiseau"],
    nature: ["Petit arbre", "Fleur", "Soleil", "Nuages doux", "Montagnes", "Plante", "Papillon", "Champignon", "Feuille", "Arc-en-ciel", "Lune et étoiles", "Pomme"],
    shapes: ["Cercles joyeux", "Étoile", "Cœur", "Spirales", "Carrés", "Arches", "Losanges", "Fleur géométrique"],
    letterName: "Lettre"
  },
  de: {
    dir: "ltr", brand: "Waraq", brandMark: "W", top: "Malbücher, selbst gestaltet",
    eyebrow: "Ein kleiner Ort für Kreativität", heading: "Mach aus deiner Idee ein", headingAccent: "schönes Malbuch",
    intro: "Wähle Thema und Alter und sieh deinen Seiten beim Entstehen zu. Zum Drucken oder für Canva.",
    step1: "SCHRITT EINS", builder: "Gestalte dein Buch", free: "Kostenlos", titleLabel: "Buchtitel",
    themeLabel: "Thema", ageLabel: "Alter", countLabel: "Malseiten",
    paperLabel: "Seitengröße", cover: "Buchcover hinzufügen",
    coverDesc: "Ein persönliches Cover und deine Malseiten", create: "Mein Buch erstellen",
    print: "Als PDF speichern", privacy: "Läuft im Browser; kein Konto und kein API-Schlüssel nötig.",
    step2: "SCHRITT ZWEI", preview: "Buchvorschau", footer: "Gestalten, drucken und persönlich ergänzen.",
    footerSmall: "Einfache, originale Vektorillustrationen zum Ausmalen.",
    themes: ["Tierwelt", "Natur und Blumen", "Buchstaben", "Formen und Muster"],
    ages: ["3–5 Jahre · Einfache Formen", "6–8 Jahre · Einige Details", "9–12 Jahre · Mehr Details"],
    papers: ["A4 · Am häufigsten", "Letter · USA"], defaultTitle: "Tierische Abenteuer",
    coverLabel: "Cover", coverTitle: "Druckbares Malbuch", tagline: "Zum Ausmalen und Spaßhaben", countUnit: "Malseiten", languageLabel: "Seitensprache",
    page: "Seite", download: "SVG herunterladen ↓", ready: "Seiten bereit", coverAria: "Waraq, Startseite",
    animals: ["Löwe", "Katze", "Elefant", "Giraffe", "Bär", "Hase", "Fisch", "Fröhliche Wolke", "Schildkröte", "Fuchs", "Schmetterling", "Vogel", "Pferd", "Delfin", "Affe", "Biene", "Pinguin", "Frosch", "Hirsch", "Vogel"],
    nature: ["Kleiner Baum", "Blume", "Sonne", "Wolken", "Berge", "Pflanze", "Schmetterling", "Pilz", "Blatt", "Regenbogen", "Mond und Sterne", "Apfel"],
    shapes: ["Kreise", "Stern", "Herz", "Wirbel", "Quadrate", "Bögen", "Rauten", "Geometrische Blume"],
    letterName: "Buchstabe"
  },
  tr: {
    dir: "ltr", brand: "Waraq", brandMark: "W", top: "Kendi boyama kitabını oluştur",
    eyebrow: "Yaratıcılık için küçük bir alan", heading: "Fikrini güzel bir", headingAccent: "boyama kitabına dönüştür",
    intro: "Bir tema ve yaş seç, sayfalarının oluşmasını izle. Yazdırmaya veya Canva'ya yüklemeye hazır.",
    step1: "İLK ADIM", builder: "Kitabını özelleştir", free: "Ücretsiz", titleLabel: "Kitap başlığı",
    themeLabel: "Tema", ageLabel: "Yaş aralığı", countLabel: "Boyama sayfası",
    paperLabel: "Sayfa boyutu", cover: "Kitap kapağı ekle",
    coverDesc: "Kişisel kapak ve boyama sayfaların", create: "Kitabımı oluştur",
    print: "PDF olarak kaydet", privacy: "Tarayıcında çalışır; hesap veya API anahtarı gerekmez.",
    step2: "İKİNCİ ADIM", preview: "Kitabının önizlemesi", footer: "Tasarla, yazdır ve kendi dokunuşunu ekle.",
    footerSmall: "Boyamaya hazır, özgün ve sade vektör çizimler.",
    themes: ["Hayvanlar dünyası", "Doğa ve çiçekler", "Harfler", "Şekiller ve desenler"],
    ages: ["3–5 yaş · Basit şekiller", "6–8 yaş · Orta detay", "9–12 yaş · Daha fazla detay"],
    papers: ["A4 · En yaygın", "Letter · ABD"], defaultTitle: "Hayvan Maceraları",
    coverLabel: "Kapak", coverTitle: "Yazdırılabilir Boyama Kitabı", tagline: "Boyama ve eğlence için hazırlandı", countUnit: "boyama sayfası", languageLabel: "Site dili",
    page: "Sayfa", download: "SVG indir ↓", ready: "sayfa hazır", coverAria: "Waraq, ana sayfa",
    animals: ["Aslan", "Kedi", "Fil", "Zürafa", "Ayı", "Tavşan", "Balık", "Neşeli bulut", "Kaplumbağa", "Tilki", "Kelebek", "Kuş", "At", "Yunus", "Maymun", "Arı", "Penguen", "Kurbağa", "Geyik", "Kuş"],
    nature: ["Küçük ağaç", "Çiçek", "Parlak güneş", "Bulutlar", "Dağlar", "Bitki", "Kelebek", "Orman mantarı", "Yaprak", "Gökkuşağı", "Ay ve yıldızlar", "Elma"],
    shapes: ["Daireler", "Yıldız", "Kalp", "Spiraller", "Kareler", "Kemerler", "Baklava dilimleri", "Geometrik çiçek"],
    letterName: "Harf"
  },
  hi: {
    dir: "ltr", brand: "Waraq", brandMark: "W", top: "अपनी रंग भरने की किताब बनाएँ",
    eyebrow: "रचनात्मकता के लिए एक छोटी जगह", heading: "अपने विचार को बनाएँ", headingAccent: "एक सुंदर रंग भरने की किताब",
    intro: "विषय और उम्र चुनें और पन्नों को बनते देखें। प्रिंट करें या Canva पर अपलोड करें।",
    step1: "पहला चरण", builder: "अपनी किताब बनाएँ", free: "मुफ़्त", titleLabel: "किताब का शीर्षक",
    themeLabel: "विषय", ageLabel: "उम्र", countLabel: "रंग भरने के पन्ने",
    paperLabel: "पन्ने का आकार", cover: "किताब का कवर जोड़ें",
    coverDesc: "आपके शीर्षक वाला कवर और रंग भरने के पन्ने", create: "मेरी किताब बनाएँ",
    print: "PDF के रूप में सहेजें", privacy: "ब्राउज़र में चलता है; खाते या API कुंजी की ज़रूरत नहीं।",
    step2: "दूसरा चरण", preview: "अपनी किताब देखें", footer: "बनाएँ, प्रिंट करें और अपना स्पर्श जोड़ें।",
    footerSmall: "रंग भरने के लिए सरल, मौलिक वेक्टर चित्र।",
    themes: ["जानवरों की दुनिया", "प्रकृति और फूल", "अक्षर", "आकार और पैटर्न"],
    ages: ["3–5 वर्ष · सरल आकार", "6–8 वर्ष · मध्यम विवरण", "9–12 वर्ष · अधिक विवरण"],
    papers: ["A4 · सबसे आम", "Letter · अमेरिका"], defaultTitle: "जानवरों के रोमांच",
    coverLabel: "कवर", coverTitle: "प्रिंट करने योग्य रंग पुस्तक", tagline: "रंग भरने और आनंद के लिए", countUnit: "रंग भरने के पन्ने", languageLabel: "साइट की भाषा",
    page: "पृष्ठ", download: "SVG डाउनलोड करें ↓", ready: "पृष्ठ तैयार", coverAria: "Waraq, मुख्य पृष्ठ",
    animals: ["शेर", "बिल्ली", "हाथी", "जिराफ़", "भालू", "खरगोश", "मछली", "खुश बादल", "कछुआ", "लोमड़ी", "तितली", "चिड़िया", "घोड़ा", "डॉल्फ़िन", "बंदर", "मधुमक्खी", "पेंगुइन", "मेंढक", "हिरण", "पक्षी"],
    nature: ["छोटा पेड़", "फूल", "चमकता सूरज", "बादल", "पहाड़", "पौधा", "तितली", "जंगली मशरूम", "पत्ता", "इंद्रधनुष", "चाँद और तारे", "सेब"],
    shapes: ["गोल आकार", "तारा", "दिल", "घुमाव", "वर्ग", "मेहराब", "हीरे", "ज्यामितीय फूल"],
    letterName: "अक्षर"
  },
  ur: {
    dir: "rtl", brand: "وَرَق", brandMark: "و", top: "اپنی رنگ بھرنے کی کتاب بنائیں",
    eyebrow: "تخلیقی صلاحیت کے لیے ایک چھوٹی جگہ", heading: "اپنے خیال کو بنائیں", headingAccent: "ایک خوبصورت رنگین کتاب",
    intro: "موضوع اور عمر منتخب کریں اور صفحات کو بنتے دیکھیں۔ پرنٹ کریں یا Canva پر اپ لوڈ کریں۔",
    step1: "پہلا مرحلہ", builder: "اپنی کتاب بنائیں", free: "مفت", titleLabel: "کتاب کا عنوان",
    themeLabel: "موضوع", ageLabel: "عمر", countLabel: "رنگ بھرنے کے صفحات",
    paperLabel: "صفحے کا سائز", cover: "کتاب کا سرورق شامل کریں",
    coverDesc: "آپ کے عنوان کے ساتھ سرورق اور رنگ بھرنے کے صفحات", create: "میری کتاب بنائیں",
    print: "PDF کے طور پر محفوظ کریں", privacy: "براؤزر میں چلتا ہے؛ اکاؤنٹ یا API کلید درکار نہیں۔",
    step2: "دوسرا مرحلہ", preview: "اپنی کتاب دیکھیں", footer: "بنائیں، پرنٹ کریں اور اپنا رنگ شامل کریں۔",
    footerSmall: "رنگ بھرنے کے لیے سادہ، اصل ویکٹر تصاویر۔",
    themes: ["جانوروں کی دنیا", "قدرت اور پھول", "حروف", "اشکال اور نمونے"],
    ages: ["۳–۵ سال · سادہ اشکال", "۶–۸ سال · درمیانی تفصیل", "۹–۱۲ سال · زیادہ تفصیل"],
    papers: ["A4 · عام سائز", "Letter · امریکی"], defaultTitle: "جانوروں کی مہمات",
    coverLabel: "سرورق", coverTitle: "پرنٹ کے قابل رنگین کتاب", tagline: "رنگ بھرنے اور تفریح کے لیے", countUnit: "رنگ بھرنے کے صفحات", languageLabel: "ویب سائٹ کی زبان",
    page: "صفحہ", download: "SVG ڈاؤن لوڈ کریں ↓", ready: "صفحات تیار", coverAria: "ورق، مرکزی صفحہ",
    animals: ["شیر", "بلی", "ہاتھی", "زرافہ", "ریچھ", "خرگوش", "مچھلی", "خوش بادل", "کچھوا", "لومڑی", "تتلی", "چڑیا", "گھوڑا", "ڈولفن", "بندر", "شہد کی مکھی", "پینگوئن", "مینڈک", "ہرن", "پرندہ"],
    nature: ["چھوٹا درخت", "پھول", "چمکتا سورج", "بادل", "پہاڑ", "پودا", "تتلی", "جنگلی کھمبی", "پتا", "قوس قزح", "چاند اور ستارے", "سیب"],
    shapes: ["دائرے", "ستارہ", "دل", "بل کھاتے نقش", "مربع", "قوسیں", "ہیروں کی شکل", "جیومیٹری کا پھول"],
    letterName: "حرف"
  }
};
let activeLanguage = "ar";
let activeLocale = locales.ar;
const storyTemplates = {
  ar: [
    "بدأت الرحلة عند غروب الشمس، وسار الأصدقاء نحو مغامرة جديدة.",
    "وقفوا عند النهر وساعدوا كل صغير يحتاج إلى مساعدة.",
    "اكتشفوا زهرة نادرة كانت تتلألأ بألوان قوس قزح.",
    "تسلقوا التلة معًا، ولم يتركوا أحدًا خلفهم.",
    "وجدوا ممرًا سريًا يقود إلى حديقة مليئة بالأضواء.",
    "تعلموا أن الشجاعة تبدأ بخطوة صغيرة.",
    "شاركوا ما وجدوه وابتسموا لنجاح الفريق.",
    "عادوا إلى البيت محملين بذكريات لن تنسى."
  ],
  en: [
    "The journey began at sunset, and the friends walked toward a new adventure.",
    "At the river, they helped every little friend who needed support.",
    "They discovered a rare flower shining with rainbow colors.",
    "They climbed the hill together and never left anyone behind.",
    "They found a secret path leading to a garden full of lights.",
    "They learned that courage begins with one small step.",
    "They shared what they found and celebrated their teamwork.",
    "They returned home with memories they would never forget."
  ],
  es: [
    "El viaje comenzó al atardecer y los amigos siguieron hacia una nueva aventura.",
    "Junto al río ayudaron a todos los amigos que necesitaban apoyo.",
    "Descubrieron una flor rara que brillaba con colores del arcoíris.",
    "Subieron juntos la colina y nadie se quedó atrás.",
    "Encontraron un camino secreto hacia un jardín lleno de luces.",
    "Aprendieron que la valentía comienza con un pequeño paso.",
    "Compartieron lo descubierto y celebraron su trabajo en equipo.",
    "Regresaron a casa con recuerdos inolvidables."
  ],
  fr: [
    "Le voyage commença au coucher du soleil vers une nouvelle aventure.",
    "Au bord de la rivière, ils aidèrent tous ceux qui avaient besoin d'aide.",
    "Ils découvrirent une fleur rare aux couleurs de l'arc-en-ciel.",
    "Ils gravirent ensemble la colline sans abandonner personne.",
    "Ils trouvèrent un chemin secret menant à un jardin lumineux.",
    "Ils apprirent que le courage commence par un petit pas.",
    "Ils partageèrent leur découverte et célébrèrent leur équipe.",
    "Ils rentrèrent chez eux avec des souvenirs inoubliables."
  ],
  de: [
    "Die Reise begann bei Sonnenuntergang, und die Freunde gingen auf ein neues Abenteuer zu.",
    "Am Fluss halfen sie jedem kleinen Freund, der Unterstützung brauchte.",
    "Sie fanden eine seltene Blume mit Regenbogenfarben.",
    "Gemeinsam stiegen sie den Hügel hinauf und ließen niemanden zurück.",
    "Sie fanden einen geheimen Weg zu einem Garten voller Licht.",
    "Sie lernten, dass Mut mit einem kleinen Schritt beginnt.",
    "Sie teilten ihre Entdeckung und feierten als Team.",
    "Sie kehrten mit unvergesslichen Erinnerungen nach Hause zurück."
  ],
  tr: [
    "Yolculuk gün batımında başladı ve arkadaşlar yeni bir maceraya yöneldi.",
    "Nehirde yardıma ihtiyacı olan herkese yardım ettiler.",
    "Gökkuşağı renkleriyle parlayan nadir bir çiçek buldular.",
    "Tepeyi birlikte çıktılar ve kimseyi geride bırakmadılar.",
    "Işıklarla dolu bir bahçeye çıkan gizli bir yol buldular.",
    "Cesaretin küçük bir adımla başladığını öğrendiler.",
    "Bulgularını paylaşıp takımın başarısını kutladılar.",
    "Unutulmaz anılarla evlerine döndüler."
  ],
  hi: [
    "सूर्यास्त के समय यात्रा शुरू हुई और दोस्त नई खोज की ओर चले।",
    "नदी पर उन्होंने मदद चाहने वाले सभी छोटे दोस्तों की सहायता की।",
    "उन्हें इंद्रधनुषी रंगों में चमकता एक दुर्लभ फूल मिला।",
    "उन्होंने मिलकर पहाड़ी चढ़ी और किसी को पीछे नहीं छोड़ा।",
    "उन्हें रोशनी से भरे बगीचे तक जाने का गुप्त रास्ता मिला।",
    "उन्होंने सीखा कि साहस एक छोटे कदम से शुरू होता है।",
    "उन्होंने अपनी खोज साझा की और टीम की जीत मनाई।",
    "वे अनगिनत यादें लेकर घर लौटे।"
  ],
  ur: [
    "سفر غروب آفتاب کے وقت شروع ہوا اور دوست نئی مہم کی طرف گئے۔",
    "دریا کے کنارے انہوں نے مدد مانگنے والے ہر دوست کی ہمت افزائی کی۔",
    "انہوں نے ایک نایاب پھول دیکھا جو قوس قزح کے رنگوں سے چمک رہا تھا۔",
    "سب نے مل کر پہاڑی چڑھی اور کسی کو پیچھے نہ چھوڑا۔",
    "انہوں نے روشنی سے بھرے باغ تک جانے والا خفیہ راستہ پایا۔",
    "انہوں نے سیکھا کہ ہمت ایک چھوٹے قدم سے شروع ہوتی ہے۔",
    "سب نے اپنی خوشی تقسیم کی اور کامیابی کا جشن منایا۔",
    "وہ ناقابل فراموش یادوں کے ساتھ گھر واپس آئے۔"
  ]
};
const writingSystems = {
  ar: alphabet,
  en: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),
  es: "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split(""),
  fr: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),
  de: "ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ".split(""),
  tr: "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ".split(""),
  hi: Array.from("अआइईउऊऋएऐओऔकखगघचछजझटठडढणतथदधनपफबभमयरलवशषसह"),
  ur: Array.from("ابتثجحخدذرزسشصضطظعغفقكلمنوهی")
};
const dialogueTemplates = {
  ar: ["لولو: أين سنذهب؟", "السندباد: إلى المغامرة التالية!", "لولو: هل نستطيع أن نساعد؟", "الرفيق: بالطبع، نعمل معًا!", "لولو: هذه زهرة جميلة.", "الرفيق: لنحافظ عليها!", "لولو: نجحنا!", "الرفيق: كان يومًا رائعًا!"],
  en: ["Lulu: Where should we go?", "Friend: On to our next adventure!", "Lulu: Can we help?", "Friend: Yes, we work together!", "Lulu: What a beautiful flower!", "Friend: Let's protect it!", "Lulu: We did it!", "Friend: That was a wonderful day!"],
  es: ["Lulu: ¿Adónde vamos?", "Amigo: ¡A nuestra próxima aventura!", "Lulu: ¿Podemos ayudar?", "Amigo: ¡Sí, juntos!", "Lulu: ¡Qué flor tan bonita!", "Amigo: ¡Cuidémosla!", "Lulu: ¡Lo logramos!", "Amigo: ¡Qué día tan bueno!"],
  fr: ["Lulu : Où allons-nous ?", "Ami : Vers la prochaine aventure !", "Lulu : Pouvons-nous aider ?", "Ami : Oui, ensemble !", "Lulu : Quelle belle fleur !", "Ami : Protégons-la !", "Lulu : Nous avons réussi !", "Ami : Quelle belle journée !"],
  de: ["Lulu: Wohin gehen wir?", "Freund: Auf ins nächste Abenteuer!", "Lulu: Können wir helfen?", "Freund: Ja, gemeinsam!", "Lulu: Was für eine schöne Blume!", "Freund: Beschützen wir sie!", "Lulu: Geschafft!", "Freund: Was für ein schöner Tag!"],
  tr: ["Lulu: Nereye gidiyoruz?", "Arkadaş: Yeni maceraya!", "Lulu: Yardım edebilir miyiz?", "Arkadaş: Elbette, birlikte!", "Lulu: Ne güzel bir çiçek!", "Arkadaş: Onu koruyalım!", "Lulu: Başardık!", "Arkadaş: Harika bir gündü!"],
  hi: ["लुलू: हम कहाँ जाएँ?", "दोस्त: नई यात्रा की ओर!", "लुलू: क्या हम मदद कर सकते हैं?", "दोस्त: हाँ, साथ मिलकर!", "लुलू: कितना सुंदर फूल!", "दोस्त: इसे बचाएँ!", "लुलू: हमने कर दिखाया!", "दोस्त: कितना अच्छा दिन रहा!"],
  ur: ["لولو: ہم کہاں جائیں؟", "دوست: نئی مہم کی طرف!", "لولو: کیا ہم مدد کر سکتے ہیں؟", "دوست: ہاں، مل کر!", "لولو: کتنا خوبصورت پھول!", "دوست: اسے محفوظ رکھیں!", "لولو: ہم کامیاب ہوئے!", "دوست: کیا خوب دن تھا!"]
};

const animalArt = [
  `<circle cx="105" cy="112" r="52"/><path d="M66 74 53 53 83 63M144 74l13-21-30 10M78 96q10-10 20 0M112 96q10-10 20 0M97 116q8 8 16 0M105 116v12q-13 12-25 3m25-3q13 12 25 3"/><path d="M66 117 44 108m23 21-25 2m127-24-22 10m-1 18 25 2"/>`,
  `<path d="M61 91 56 60q20 3 34 22 15-12 30 0 14-19 34-22l-5 34q12 11 8 32-6 34-52 36-45-2-52-36-4-20 8-35Z"/><path d="M77 106q9-8 17 0m22 0q9-8 17 0m-26 12q-9 10 0 13 9-3 0-13Zm0 13q-2 14-18 17m18-17q2 14 18 17"/>`,
  `<path d="M64 83q0-24 23-24 22 0 28 24l-4 64q-3 21-24 21-20 0-23-20Z"/><path d="M112 91q27-10 36 8 5 12-6 20l-24 2m-42 2q-17 1-25-10-8-12 1-22m43 19q9-8 18 0m-18 0v12q-10 8-20 1m20 11v17m-23 0h46"/>`,
  `<path d="M63 74 51 51l35 13q19-7 38 0l35-13-12 24q10 15 7 52-4 36-49 37-45-1-49-37-3-37 7-53Z"/><path d="M80 105q9-8 17 0m16 0q9-8 17 0m-24 12q-8 8 0 12 8-4 0-12m0 12q0 12-16 16m16-16q0 12 16 16"/>`,
  `<path d="M78 73q0-19 27-19 27 0 27 19l17 11-4 58q-3 24-40 24-38 0-41-24l-4-58Z"/><path d="M82 104q8-7 16 0m14 0q8-7 16 0m-21 12q-9 10 0 14 9-4 0-14m-1 14q-1 12-15 16m15-16q1 12 15 16"/>`,
  `<path d="M81 97q-3-19 19-25-10-24 8-33 20 10 13 34 25 4 22 26-3 13-22 14l-2 30q-2 20-20 20-19 0-20-20Z"/><path d="M92 106q6-6 12 0m12 0q6-6 12 0m-18 13q-7 8 0 11 7-3 0-11m0 12v18m-13-1h27"/>`,
  `<path d="M70 111q35-50 70 0-35 47-70 0Z"/><path d="M75 110q31-13 60 0-30 14-60 0Zm34-5q13-20 27-18m-27 18q-13-20-27-18"/><circle cx="120" cy="108" r="3" fill="#222"/><path d="M105 115q-7 12-16 16m16-16q8 12 18 16"/>`,
  `<path d="M56 96q0-20 23-20 8-22 26-22 20 0 24 22 24-1 24 22 0 24-27 24H80q-24 0-24-26Z"/><path d="M93 101q8-7 16 0m8 0q8-7 16 0m-16 11v14m-10 2q10 9 20 0"/>`,
  `<path d="M59 107q15-24 46-24t46 24q-15 25-46 25t-46-25Z"/><path d="M105 84q-14 20 0 46m-19-27q5-13 13-16m15 17q-5-13-13-16"/><circle cx="91" cy="105" r="3" fill="#222"/><path d="M67 154q38-15 76 0v13H67Zm0 18h76"/>`,
  `<path d="M67 105q0-27 38-27 38 0 38 27v25q0 27-38 27-38 0-38-27Z"/><path d="m76 91-16-18 4 30m73-12 16-18-4 30M85 109h1m38 0h1m-20 8q-8 8 0 11 8-3 0-11m0 11q0 11-13 13m13-13q0 11 13 13M74 139l-14 9m26-1-12 13m52-13 12 13m-4-22 14 9"/>`,
];

const animals = [
  ["أسد", 0], ["قطة", 1], ["فيل", 2], ["زرافة", 3], ["دب", 4],
  ["أرنب", 5], ["سمكة", 6], ["سحابة مرحة", 7], ["سلحفاة", 8], ["ثعلب", 9],
  ["فراشة", 1], ["عصفور", 6], ["حصان", 3], ["دلفين", 6], ["قرد", 4],
  ["نحلة", 9], ["بطريق", 5], ["ضفدع", 7], ["غزال", 0], ["طائر", 6]
];

const natureArt = [
  `<path d="M105 153V89m0 31q-33 1-35-27 29-3 35 18m0-4q35 0 37-29-31-3-37 22"/><path d="M80 153h50"/>`,
  `<circle cx="105" cy="111" r="16"/><ellipse cx="105" cy="77" rx="14" ry="25"/><ellipse cx="105" cy="145" rx="14" ry="25"/><ellipse cx="71" cy="111" rx="25" ry="14"/><ellipse cx="139" cy="111" rx="25" ry="14"/>`,
  `<circle cx="105" cy="100" r="32"/><path d="M105 68v64m-32-32h64m-55-23 46 46m0-46-46 46"/>`,
  `<path d="M55 150q25-32 50 0 25-32 50 0M57 123q18-24 36 0 18-24 36 0 14-18 27-4"/><circle cx="157" cy="67" r="20"/>`,
  `<path d="m55 150 45-66 26 33 16-19 24 52Z"/><path d="m82 150 21-31 16 19 13-14 19 26"/>`,
  `<path d="M105 150V93m0 19q-30-4-30-29 27-2 30 21m0-4q28-2 30-28-25-1-30 19"/><circle cx="105" cy="74" r="15"/>`,
  `<path d="M105 66q17 19 0 41-17-22 0-41Zm0 42q22-17 41 0-19 17-41 0Zm0 0q-19-22-41 0 22 17 41 0Zm0 0q17 19 0 42-17-23 0-42Z"/><circle cx="105" cy="108" r="7"/>`,
  `<path d="M70 149q-9-33 5-57 13-24 30-24t30 24q14 24 5 57Z"/><path d="M105 68v81m-30-45h60m-54 21h48"/>`,
];
const nature = ["شجرة صغيرة", "زهرة", "شمس مشرقة", "غيوم لطيفة", "قمم الجبال", "نبتة", "فراشة الحديقة", "فطر الغابة", "ورقة شجر", "قوس قزح", "قمر ونجوم", "تفاحة"];
const shapes = ["دوائر مرحة", "نجمة", "قلب", "دوامات", "مربعات", "أقواس", "معينات", "زهرة هندسية"];

function escapeXml(value) {
  return String(value).replace(/[<>&"']/g, char => ({
    "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;"
  }[char]));
}

function drawing(theme, index, age) {
  const strokeWidth = age === "3-5" ? 5 : age === "9-12" ? 2.8 : 3.8;
  if (theme === "letters") {
    const letters = writingSystems[activeLanguage] || alphabet;
    const letter = letters[index % letters.length];
    return `<text x="105" y="158" text-anchor="middle" font-family="Noto Sans Arabic, Arial, sans-serif" font-size="108" font-weight="700" fill="white" stroke="#252d28" stroke-width="${strokeWidth}" paint-order="stroke fill">${escapeXml(letter)}</text>`;
  }
  if (theme === "animals") return animalArt[animals[index % animals.length][1]];
  if (theme === "nature") return natureArt[index % natureArt.length];
  const arrangements = [
    `<circle cx="105" cy="105" r="48"/><circle cx="105" cy="105" r="30"/><circle cx="105" cy="105" r="12"/>`,
    `<path d="m105 52 15 36 38 3-29 25 9 37-33-20-33 20 9-37-29-25 38-3Z"/>`,
    `<path d="M105 151 59 105q-24-35 8-48 24-8 38 17 14-25 38-17 32 13 8 48Z"/>`,
    `<circle cx="105" cy="105" r="19"/><path d="M105 52c21 22 21 36 0 53-21-17-21-31 0-53Zm53 53c-22 21-36 21-53 0 17-21 31-21 53 0Zm-53 53c-21-22-21-36 0-53 21 17 21 31 0 53Zm-53-53c22-21 36-21 53 0-17 21-31 21-53 0Z"/>`,
    `<rect x="61" y="61" width="88" height="88" rx="12"/><path d="M105 61v88M61 105h88"/>`,
    `<path d="M60 130q45-70 90 0m-90-25q45-70 90 0m-90 50q45-70 90 0"/>`,
    `<path d="m105 54 51 51-51 51-51-51Z"/><path d="m105 78 27 27-27 27-27-27Z"/>`,
    `<circle cx="105" cy="105" r="15"/><ellipse cx="105" cy="74" rx="13" ry="23"/><ellipse cx="105" cy="136" rx="13" ry="23"/><ellipse cx="74" cy="105" rx="23" ry="13"/><ellipse cx="136" cy="105" rx="23" ry="13"/>`,
  ];
  return arrangements[index % arrangements.length];
}

function themeLabel(theme, index) {
  if (theme === "animals") return activeLocale.animals[index % activeLocale.animals.length];
  if (theme === "nature") return activeLocale.nature[index % activeLocale.nature.length];
  if (theme === "letters") {
    const letters = writingSystems[activeLanguage] || alphabet;
    return `${activeLocale.letterName} ${letters[index % letters.length]}`;
  }
  return activeLocale.shapes[index % activeLocale.shapes.length];
}

function svgPage({ title, theme, index, age, paper, cover = false, story = false, dialogue = "" }) {
  const width = paper === "letter" ? 215.9 : 210;
  const height = paper === "letter" ? 279.4 : 297;
  const label = cover ? activeLocale.coverLabel : themeLabel(theme, index);
  const drawingAge = age;
  const art = cover
    ? `<path d="M105 151V108" fill="none" stroke="#4f8157" stroke-width="7" stroke-linecap="round"/><path d="M103 137q-29-2-34-24 25-2 36 16m2-8q26-3 31-23-23-2-33 15" fill="#87a96f" stroke="#4f8157" stroke-width="2.5"/><ellipse cx="105" cy="81" rx="10" ry="20" fill="#f3bd55" stroke="#c58b2f" stroke-width="2"/><ellipse cx="105" cy="81" rx="10" ry="20" transform="rotate(45 105 81)" fill="#ef9b72" stroke="#c96e50" stroke-width="2"/><ellipse cx="105" cy="81" rx="10" ry="20" transform="rotate(90 105 81)" fill="#f3bd55" stroke="#c58b2f" stroke-width="2"/><ellipse cx="105" cy="81" rx="10" ry="20" transform="rotate(135 105 81)" fill="#ef9b72" stroke="#c96e50" stroke-width="2"/><circle cx="105" cy="81" r="10" fill="#f7df83" stroke="#c58b2f" stroke-width="2"/>`
    : drawing(theme, index, drawingAge);
  const titleSize = title.length > 28 ? 8 : title.length > 18 ? 9 : 11;
  const centerY = cover ? 128 : 120;
  const labelText = cover ? activeLocale.coverTitle : label;
  const storyText = story && !cover
    ? (storyTemplates[activeLanguage] || storyTemplates.en)[index % 8]
    : "";
  let storyMarkup = "";
  if (storyText) {
    const words = storyText.split(/\s+/);
    const lines = [""];
    for (const word of words) {
      const lineIndex = lines.length - 1;
      if ((lines[lineIndex] + " " + word).trim().length <= 42 || lines.length === 2) {
        lines[lineIndex] = (lines[lineIndex] + " " + word).trim();
      } else {
        lines.push(word);
      }
    }
    storyMarkup = `<text x="${width / 2}" y="${height - 48}" text-anchor="middle" font-family="Arial, sans-serif" font-size="5.5" fill="#626c63">${lines.slice(0, 2).map((line, lineIndex) => `<tspan x="${width / 2}" dy="${lineIndex === 0 ? 0 : 7}">${escapeXml(line)}</tspan>`).join("")}</text>`;
  }
  let dialogueMarkup = "";
  if (!cover) {
    const customDialogues = dialogue.split("|").map(text => text.trim()).filter(Boolean);
    const text = customDialogues.length
      ? customDialogues[index % customDialogues.length]
      : (dialogueTemplates[activeLanguage] || dialogueTemplates.en)[index % 8];
    const words = text.split(/\s+/);
    const lines = [""];
    for (const word of words) {
      const lineIndex = lines.length - 1;
      if ((lines[lineIndex] + " " + word).trim().length <= 34) {
        lines[lineIndex] = (lines[lineIndex] + " " + word).trim();
      } else if (lines.length < 2) {
        lines.push(word);
      }
    }
    const bubbleWidth = 78;
    const bubbleHeight = lines.length > 1 ? 24 : 18;
    dialogueMarkup = `<g aria-label="${escapeXml(text)}">
      <rect x="${width - bubbleWidth - 18}" y="58" width="${bubbleWidth}" height="${bubbleHeight}" rx="7" fill="#fff" stroke="#222" stroke-width="1"/>
      <path d="M${width - 54} ${58 + bubbleHeight}l-7 8 13-8Z" fill="#fff" stroke="#222" stroke-width="1"/>
      <text x="${width - bubbleWidth / 2 - 18}" y="${lines.length > 1 ? 68 : 70}" text-anchor="middle" font-family="Arial, sans-serif" font-size="5.2" fill="#222">${lines.slice(0, 2).map((line, lineIndex) => `<tspan x="${width - bubbleWidth / 2 - 18}" dy="${lineIndex === 0 ? 0 : 6.5}">${escapeXml(line)}</tspan>`).join("")}</text>
    </g>`;
  }
  const pageNumberY = storyText ? height - 24 : height - 30;
  const content = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(labelText)}">
    <rect width="${width}" height="${height}" fill="#fff"/>
    <rect x="10" y="10" width="${width - 20}" height="${height - 20}" rx="5" fill="none" stroke="${cover ? "#8cab7d" : "#222"}" stroke-width="1.2"/>
    <path d="M17 25h8m${width - 50} 0h8M17 ${height - 25}h8m${width - 50} 0h8" stroke="${cover ? "#d69a58" : "#222"}" stroke-width="1.4" stroke-linecap="round"/>
    <text x="${width / 2}" y="35" text-anchor="middle" font-family="Noto Sans Arabic, Arial, sans-serif" font-size="${titleSize}" font-weight="600" fill="${cover ? "#2e694d" : "#222"}">${escapeXml(title)}</text>
    ${dialogueMarkup}
    <g transform="translate(${width / 2 - 78.75} ${centerY - 41.25}) scale(.75)" fill="${cover ? "none" : "white"}" stroke="${cover ? "none" : "#222"}" stroke-width="${age === "3-5" ? 5 : age === "9-12" ? 2.8 : 3.8}" stroke-linecap="round" stroke-linejoin="round">${art}</g>
    <text x="${width / 2}" y="${height - 57}" text-anchor="middle" font-family="Noto Sans Arabic, Arial, sans-serif" font-size="12" font-weight="600" fill="${cover ? "#b8643b" : "#222"}">${escapeXml(labelText)}</text>
    ${cover ? `<text x="${width / 2}" y="${height - 42}" text-anchor="middle" font-family="Arial, sans-serif" font-size="6" fill="#6e7c68">${escapeXml(activeLocale.tagline)}</text>` : `${storyMarkup}<text x="${width / 2}" y="${pageNumberY}" text-anchor="middle" font-family="Arial, sans-serif" font-size="7" fill="#777">${index + 1}</text>`}
  </svg>`;
  return { label, content };
}

function saveSettings() {
  const settings = {
    title: document.querySelector("#title").value,
    theme: document.querySelector("#theme").value,
    age: document.querySelector("#age").value,
    count: document.querySelector("#count").value,
    paper: document.querySelector("#paper").value,
    cover: document.querySelector("#includeCover").checked,
    story: document.querySelector("#includeStory").checked,
    dialogue: document.querySelector("#dialogue").value,
    language: document.querySelector("#language").value
  };
  localStorage.setItem("waraq-settings", JSON.stringify(settings));
}

function restoreSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem("waraq-settings") || "null");
    if (!saved) return;
    for (const [id, key] of [["title", "title"], ["theme", "theme"], ["age", "age"], ["count", "count"], ["paper", "paper"], ["dialogue", "dialogue"], ["language", "language"]]) {
      if (saved[key] !== undefined) document.querySelector(`#${id}`).value = saved[key];
    }
    if (saved.cover !== undefined) document.querySelector("#includeCover").checked = saved.cover;
    if (saved.story !== undefined) document.querySelector("#includeStory").checked = saved.story;
  } catch (error) {
    localStorage.removeItem("waraq-settings");
  }
}

function applyLocale() {
  activeLanguage = document.querySelector("#language").value;
  activeLocale = locales[activeLanguage] || locales.ar;
  const t = activeLocale;
  document.documentElement.lang = activeLanguage;
  document.documentElement.dir = t.dir;
  document.title = `${t.brand} | ${t.builder}`;
  document.querySelector('meta[name="description"]').content = t.intro;
  document.querySelector("#language-label").textContent = t.languageLabel;
  document.querySelector(".brand").setAttribute("aria-label", t.coverAria);
  document.querySelector(".brand > span:last-child").textContent = t.brand;
  document.querySelector(".brand-mark").textContent = t.brandMark;
  document.querySelector(".topbar-note").textContent = t.top;
  document.querySelector(".eyebrow").innerHTML = `<span class="sparkle" aria-hidden="true">✦</span> ${t.eyebrow}`;
  document.querySelector("h1").innerHTML = `${t.heading}<br><span>${t.headingAccent}</span>`;
  document.querySelector(".intro-copy").textContent = t.intro;
  document.querySelector(".builder-heading .section-kicker").textContent = t.step1;
  document.querySelector("#builder-title").textContent = t.builder;
  document.querySelector(".free-pill").innerHTML = `<span aria-hidden="true">✓</span> ${t.free}`;
  const fieldLabels = [t.titleLabel, t.themeLabel, t.ageLabel, t.countLabel, t.paperLabel];
  document.querySelectorAll(".field > span").forEach((label, index) => { label.textContent = fieldLabels[index]; });
  document.querySelector("#theme").querySelectorAll("option").forEach((option, index) => { option.textContent = t.themes[index]; });
  document.querySelector("#age").querySelectorAll("option").forEach((option, index) => { option.textContent = t.ages[index]; });
  document.querySelector("#paper").querySelectorAll("option").forEach((option, index) => { option.textContent = t.papers[index]; });
  const countSelect = document.querySelector("#count");
  countSelect.querySelectorAll("option").forEach(option => {
    const number = Number(option.value);
    option.textContent = `${new Intl.NumberFormat(activeLanguage).format(number)} ${t.countUnit}`;
  });
  const dialogueLabels = {
    ar: ["الحوار أو الطلب الخاص", "مثال: الأسد يقول للقطة: أين نذهب؟ | القطة تقول: إلى الغابة!"],
    en: ["Custom dialogue or request", "Example: Lion: Where are we going? | Cat: To the forest!"],
    es: ["Diálogo o solicitud personalizada", "Ejemplo: León: ¿Adónde vamos? | Gato: ¡Al bosque!"],
    fr: ["Dialogue ou demande personnalisée", "Exemple : Lion : Où allons-nous ? | Chat : Dans la forêt !"],
    de: ["Eigener Dialog oder Wunsch", "Beispiel: Löwe: Wohin gehen wir? | Katze: In den Wald!"],
    tr: ["Özel konuşma veya isteğin", "Örnek: Aslan: Nereye gidiyoruz? | Kedi: Ormana!"],
    hi: ["कस्टम संवाद या अनुरोध", "उदाहरण: शेर: हम कहाँ जाएँ? | बिल्ली: जंगल में!"],
    ur: ["اپنی گفتگو یا درخواست", "مثال: شیر: ہم کہاں جائیں؟ | بلی: جنگل کی طرف!"]
  };
  document.querySelector("#dialogue").closest(".field").querySelector(":scope > span").textContent = dialogueLabels[activeLanguage][0];
  document.querySelector("#dialogue").placeholder = dialogueLabels[activeLanguage][1];
  document.querySelector(".cover-option strong").textContent = t.cover;
  document.querySelector(".cover-option small").textContent = t.coverDesc;
  document.querySelector("#includeStory").closest(".cover-option").querySelector("strong").textContent =
    ({ ar: "أضف قصة قصيرة", en: "Add a short story", es: "Añadir una historia corta", fr: "Ajouter une courte histoire", de: "Eine kurze Geschichte hinzufügen", tr: "Kısa hikaye ekle", hi: "एक छोटी कहानी जोड़ें", ur: "مختصر کہانی شامل کریں" })[activeLanguage];
  document.querySelector("#includeStory").closest(".cover-option").querySelector("small").textContent =
    ({ ar: "نص قصير متتابع يظهر أسفل كل صفحة تلوين", en: "Short linked text appears below each coloring page", es: "Texto breve vinculado debajo de cada página", fr: "Un texte court apparaît sous chaque page", de: "Kurzer Text unter jeder Malvorlage", tr: "Her boyama sayfasının altında kısa metin", hi: "हर रंग भरने वाले पन्ने के नीचे छोटी कहानी", ur: "ہر رنگ بھرنے والے صفحے کے نیچے مختصر کہانی" })[activeLanguage];
  document.querySelector("#generate").innerHTML = `<span aria-hidden="true">✦</span> ${t.create}`;
  document.querySelector("#print").innerHTML = `<span aria-hidden="true">▤</span> ${t.print}`;
  document.querySelector(".privacy-note").innerHTML = `<span aria-hidden="true">⌑</span> ${t.privacy}`;
  document.querySelector(".preview-heading .section-kicker").textContent = t.step2;
  document.querySelector("#preview-title").textContent = t.preview;
  document.querySelector(".footer p").textContent = t.footer;
  document.querySelector(".footer small").textContent = t.footerSmall;
  const currentTitle = document.querySelector("#title").value.trim();
  if (!currentTitle || Object.values(locales).some(locale => locale.defaultTitle === currentTitle)) {
    document.querySelector("#title").value = t.defaultTitle;
  }
  generate();
}

function generate() {
  const theme = document.querySelector("#theme").value;
  const age = document.querySelector("#age").value;
  const paper = document.querySelector("#paper").value;
  const count = Number(document.querySelector("#count").value);
  const title = document.querySelector("#title").value.trim() || activeLocale.defaultTitle;
  const includeCover = document.querySelector("#includeCover").checked;
  const includeStory = document.querySelector("#includeStory").checked;
  const dialogue = document.querySelector("#dialogue").value.trim();
  const bookPages = [];
  if (includeCover) bookPages.push(svgPage({ title, theme, index: 0, age, paper, cover: true, story: includeStory, dialogue }));
  for (let index = 0; index < count; index += 1) {
    bookPages.push(svgPage({ title, theme, index, age, paper, story: includeStory, dialogue }));
  }
  const pages = document.querySelector("#pages");
  pages.innerHTML = bookPages.map((page, index) => `
    <article class="page-card">
      <div class="page-card-top">
        <span>${includeCover && index === 0 ? activeLocale.coverLabel : `${activeLocale.page} ${includeCover ? index : index + 1} · ${escapeXml(page.label)}`}</span>
        <button class="download-one" type="button" data-page="${index}">${activeLocale.download}</button>
      </div>
      <div class="page">${page.content}</div>
    </article>
  `).join("");
  document.querySelector("#pageCount").textContent = `${new Intl.NumberFormat(activeLanguage).format(bookPages.length)} ${activeLocale.ready}`;
  saveSettings();
}

function download(name, content) {
  const blob = new Blob([content], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

document.querySelector("#generate").addEventListener("click", generate);
document.querySelector("#language").addEventListener("change", applyLocale);
document.querySelector("#print").addEventListener("click", () => {
  document.body.classList.toggle("print-letter", document.querySelector("#paper").value === "letter");
  window.print();
});
document.querySelector("#pages").addEventListener("click", event => {
  const button = event.target.closest(".download-one");
  if (!button) return;
  const svg = document.querySelectorAll(".page svg")[Number(button.dataset.page)];
  download(`waraq-page-${Number(button.dataset.page) + 1}.svg`, svg.outerHTML);
});
for (const input of document.querySelectorAll("#title, #theme, #age, #count, #paper, #dialogue, #includeCover, #includeStory")) {
  input.addEventListener("change", generate);
}
window.addEventListener("afterprint", () => document.body.classList.remove("print-letter"));

restoreSettings();
applyLocale();
