/* =========================================================
   Misa Bloom Studio — online database settings (Supabase)
   ---------------------------------------------------------
   Fill these in after creating your free Supabase project
   (see ADMIN-SETUP.md). Both values are in Supabase:
   Project Settings → API.

   The "anon / public" key is MEANT to be public — it is safe
   to have in website code. Never paste the "service_role" key here.

   While these are empty, the shop uses the products in
   products.js and the admin panel cannot log in.
   ========================================================= */

const SUPABASE_URL      = "";   // e.g. "https://abcdxyz.supabase.co"
const SUPABASE_ANON_KEY = "";   // the long "anon public" key

// Admin login: the username you type is turned into this email,
// e.g. "shariqahmed.nizam" → "shariqahmed.nizam@misabloomstudio.com".
// The admin user must be created in Supabase with exactly that email.
const ADMIN_EMAIL_DOMAIN = "misabloomstudio.com";

const PRODUCT_BUCKET = "product-images"; // Supabase Storage bucket for photos

const SUPABASE_READY = !!(SUPABASE_URL && SUPABASE_ANON_KEY);

// LOCAL MODE login (used while Supabase is not set up).
// This is a one-way SHA-256 fingerprint of "email:password" — the real
// password is not written anywhere in the code.
// Username: shariqahmed.nizam
// To change the password, ask your developer to generate a new hash.
//
// 🔒 SECURITY: once Supabase is connected, make this "" (empty).
// A short password can be guessed from this fingerprint, so the
// password you use in Supabase must be DIFFERENT and strong.
const LOCAL_ADMIN_HASH = "117bb852690383f6ba21294c9864179ab85c7e0e2b566cfed2a1db3275c3c0be";
