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
  { id: 1, name: "Butterfly Flower Keychain", category: "Key Chains", price: 450, /* placeholder */ tag: "Bestseller",
    imgs: ["images/keychain-butterfly.jpg"], options: ["Purple", "Yellow", "Pink"], color: "#e6d3ef",
    desc: "A dreamy crochet butterfly with tiny white flowers, on a sturdy keyring. Cute, colourful and unique." },
  { id: 2, name: "Rose Keychain", category: "Key Chains", price: 450, /* placeholder */ tag: "",
    imgs: ["images/keychain-rose.jpg"], options: [], color: "#f2c6cf",
    desc: "A classic red crochet rose with green leaves and a premium clasp — a rose that never fades." },
  { id: 3, name: "Bouquet Keychain", category: "Key Chains", price: 800, /* placeholder */ tag: "Gift idea",
    imgs: ["images/keychain-bouquet.jpg"], options: [], color: "#f4e3cc",
    desc: "A tiny bouquet of red roses wrapped in a frilly crochet cone, with a golden clasp. Perfect little gift." },
  { id: 4, name: "Bow Keychain", category: "Key Chains", price: 400, /* placeholder */ tag: "",
    imgs: ["images/keychain-bow.jpg"], options: ["Pink", "Purple", "Red"], color: "#f6d3dc",
    desc: "A chunky, soft crochet bow keychain — cute on your keys, bag or pencil pouch." },
  { id: 5, name: "Ball Keychain", category: "Key Chains", price: 400, /* placeholder */ tag: "",
    imgs: ["images/keychain-ball.jpg"], options: ["Blue & Purple", "Red & Yellow"], color: "#dfe8f3",
    desc: "A colourful little crochet ball keychain — playful, lightweight and fun." },
  { id: 6, name: "Sunflower / Double Rose Keychain", category: "Key Chains", price: 500, /* placeholder */ tag: "",
    imgs: ["images/keychain-sunflower-rose-2.jpg", "images/keychain-sunflower-rose.jpg"],
    options: ["Sunflower Bouquet", "Double Rose"], color: "#f7e2b5",
    desc: "Little flowers, big happiness! Choose a sunny sunflower bouquet or a pair of blooming roses." },
  { id: 7, name: "Bunny Keychain", category: "Key Chains", price: 599, tag: "New",
    imgs: ["images/keychain-bunny.jpg"], options: [], color: "#fbe0d6",
    desc: "An adorable white bunny hugging a carrot — hand-crocheted with love to add charm to your everyday." },

  // ---------- Bouquets ----------
  { id: 8, name: "Bucket Bouquet", category: "Bouquets", price: 2500, /* placeholder */ tag: "Gift idea",
    imgs: ["images/bouquet-pink.jpg"], options: [], color: "#f4d2dc",
    desc: "A handmade bouquet that never fades — soft pink crochet roses wrapped in jute with a satin bow. Want other colours? Tap Customize." },

  // ---------- Gajray ----------
  { id: 9, name: "Hand Gajra", category: "Gajray", price: 800, /* placeholder */ tag: "",
    imgs: ["images/gajra-hand.jpg"], options: [], color: "#f8d7c9",
    desc: "A soft, lightweight crochet hand gajra with red roses and white buds — tradition and creativity in every stitch." },
  { id: 10, name: "Floral Gajray (Gift Box)", category: "Gajray", price: 1200, tag: "Wedding",
    imgs: ["images/gajray-floral-box.jpg"], options: [], color: "#efe2cf",
    desc: "Elegant crochet floral gajray presented in a gift box — perfect for mehndi, weddings and Eid." },

  // ---------- Bags ----------
  { id: 11, name: "Macrame Chain Bag", category: "Bags", price: 3500, /* placeholder */ tag: "Premium",
    imgs: ["images/bag-macrame-navy.jpg"], options: [], color: "#d6dbea",
    desc: "Handcrafted with premium macrame threads, a secure metal lock, gold-tone corners and a stylish chain strap." },

  // ---------- No photos yet ----------
  { id: 12, name: "Hair Clips / Bands", category: "Hair Clips & Bands", price: 400, /* placeholder */ tag: "",
    imgs: [], options: [], color: "#f6e1b8",
    desc: "Pretty handmade hair clips and bands in lovely colours to brighten up any look." },
  { id: 13, name: "Quran Cover", category: "Quran Covers", price: 1500, /* placeholder */ tag: "",
    imgs: [], options: [], color: "#c8dcc3",
    desc: "A beautiful handmade Quran cover to keep your Quran Pak safe and graceful. Name can be added on request." },
];
