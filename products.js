/* =========================================================
   Misa Bloom Studio - default product catalogue
   ---------------------------------------------------------
   This list is used when the online database (Supabase) is not
   set up yet, and by the admin panel's "Import default products"
   button. Once the database is set up, manage products from
   admin.html instead of editing this file.
   ========================================================= */

/* =========================================================
   👉 PRODUCTS — edit names, prices & photos here.
      - imgs:    list of photos in the "images" folder.
                 The first one is shown on the shop card;
                 all of them appear in the product gallery.
                 Leave [] to show a placeholder.
      - options: colours / designs the customer must choose
                 from, e.g. ["Pink", "Purple"]. Leave [] for none.
      - custom:  true → can't be bought directly, the button
                 takes the customer to WhatsApp instead.
      - id:      must be unique. New product? use the next number.
   ========================================================= */

const DEFAULT_CATEGORIES = [
  "All",
  "Key Chains",
  "Bouquets",
  "Gajray",
  "Bags",
  "Hair Clips & Bands",
  "Quran Covers",
];

// ⚠️ Prices marked "placeholder" are guesses — change them to your real prices.
const DEFAULT_PRODUCTS = [
  // ---------- Key Chains ----------
  { id: 1, name: "ميدالية الفراشة والزهور", category: "Key Chains", price: 450, /* placeholder */ tag: "الأكثر مبيعًا",
    imgs: ["images/keychain-butterfly.jpg"], options: ["بنفسجي", "أصفر", "وردي"], color: "#e6d3ef",
    desc: "فراشة كروشيه حالمة مع زهور بيضاء صغيرة، على حلقة مفاتيح متينة. لطيفة وملوّنة وفريدة." },
  { id: 2, name: "ميدالية الوردة", category: "Key Chains", price: 450, /* placeholder */ tag: "",
    imgs: ["images/keychain-rose.jpg"], options: [], color: "#f2c6cf",
    desc: "وردة كروشيه حمراء كلاسيكية بأوراق خضراء ومشبك فاخر — وردة لا تذبل أبدًا." },
  { id: 3, name: "ميدالية باقة الورد", category: "Key Chains", price: 800, /* placeholder */ tag: "فكرة هدية",
    imgs: ["images/keychain-bouquet.jpg"], options: [], color: "#f4e3cc",
    desc: "باقة صغيرة من الورود الحمراء ملفوفة في مخروط كروشيه مزيّن بالكشكشة، مع مشبك ذهبي. هدية صغيرة مثالية." },
  { id: 4, name: "ميدالية الفيونكة", category: "Key Chains", price: 400, /* placeholder */ tag: "",
    imgs: ["images/keychain-bow.jpg"], options: ["وردي", "بنفسجي", "أحمر"], color: "#f6d3dc",
    desc: "ميدالية فيونكة كروشيه ناعمة وممتلئة — لطيفة على مفاتيحك أو حقيبتك أو مقلمتك." },
  { id: 5, name: "ميدالية الكرة", category: "Key Chains", price: 400, /* placeholder */ tag: "",
    imgs: ["images/keychain-ball.jpg"], options: ["أزرق وبنفسجي", "أحمر وأصفر"], color: "#dfe8f3",
    desc: "ميدالية كرة كروشيه صغيرة وملوّنة — مرحة وخفيفة وممتعة." },
  { id: 6, name: "ميدالية دوّار الشمس / الوردتين", category: "Key Chains", price: 500, /* placeholder */ tag: "",
    imgs: ["images/keychain-sunflower-rose-2.jpg", "images/keychain-sunflower-rose.jpg"],
    options: ["باقة دوّار الشمس", "وردتان"], color: "#f7e2b5",
    desc: "زهور صغيرة وسعادة كبيرة! اختر باقة دوّار شمس مشرقة أو وردتين متفتّحتين." },
  { id: 7, name: "ميدالية الأرنب", category: "Key Chains", price: 599, tag: "جديد",
    imgs: ["images/keychain-bunny.jpg"], options: [], color: "#fbe0d6",
    desc: "أرنب أبيض لطيف يحتضن جزرة — مصنوع يدويًا بالكروشيه وبكل حب ليضيف لمسة سحر إلى يومك." },

  // ---------- Bouquets ----------
  { id: 8, name: "باقة ورد في سلة", category: "Bouquets", price: 2500, /* placeholder */ tag: "فكرة هدية",
    imgs: ["images/bouquet-pink.jpg"], options: [], color: "#f4d2dc",
    desc: "باقة مصنوعة يدويًا لا تذبل أبدًا — ورود كروشيه وردية ناعمة ملفوفة بالخيش مع فيونكة من الساتان. تريد ألوانًا أخرى؟ اضغط على «خصّصه»." },

  // ---------- Gajray ----------
  { id: 9, name: "سوار زهور لليد (غجرا)", category: "Gajray", price: 800, /* placeholder */ tag: "",
    imgs: ["images/gajra-hand.jpg"], options: [], color: "#f8d7c9",
    desc: "سوار زهور كروشيه ناعم وخفيف بورود حمراء وبراعم بيضاء — أصالة وإبداع في كل غُرزة." },
  { id: 10, name: "أساور زهور (في علبة هدايا)", category: "Gajray", price: 1200, tag: "للأعراس",
    imgs: ["images/gajray-floral-box.jpg"], options: [], color: "#efe2cf",
    desc: "أساور زهور كروشيه أنيقة مقدّمة في علبة هدايا — مثالية لليلة الحناء والأعراس والعيد." },

  // ---------- Bags ----------
  { id: 11, name: "حقيبة ماكرامه بسلسلة", category: "Bags", price: 3500, /* placeholder */ tag: "فاخر",
    imgs: ["images/bag-macrame-navy.jpg"], options: [], color: "#d6dbea",
    desc: "مصنوعة يدويًا بخيوط ماكرامه فاخرة، مع قفل معدني آمن وزوايا ذهبية اللون وحزام سلسلة أنيق." },

  // ---------- No photos yet ----------
  { id: 12, name: "مشابك / ربطات شعر", category: "Hair Clips & Bands", price: 400, /* placeholder */ tag: "",
    imgs: [], options: [], color: "#f6e1b8",
    desc: "مشابك وربطات شعر جميلة مصنوعة يدويًا بألوان رائعة لتضيف البهجة إلى أي إطلالة." },
  { id: 13, name: "غلاف المصحف", category: "Quran Covers", price: 1500, /* placeholder */ tag: "",
    imgs: [], options: [], color: "#c8dcc3",
    desc: "غلاف مصحف جميل مصنوع يدويًا ليحفظ مصحفك الشريف بأمان وأناقة. يمكن إضافة الاسم عند الطلب." },
];
