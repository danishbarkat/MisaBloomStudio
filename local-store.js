/* =========================================================
   Misa Bloom Studio — LOCAL MODE (no Supabase needed)
   ---------------------------------------------------------
   Used while config.js has no Supabase details.
   - Admin login is checked against LOCAL_ADMIN_HASH (config.js)
   - Products & photos are saved in THIS browser (IndexedDB)
   - The shop in the same browser shows those products
   - Admin → "Download products.js" creates a file you put in the
     website folder so every customer sees the same products.
   ========================================================= */

/* ---------- SHA-256 (for checking the admin password) ---------- */
function sha256(str) {
  const bytes = new TextEncoder().encode(str);
  const maxWord = 2 ** 32, H = [], K = [], composite = {};
  for (let c = 2, n = 0; n < 64; c++) {
    if (!composite[c]) {
      for (let i = 0; i < 313; i += c) composite[i] = c;
      H[n] = (Math.pow(c, 0.5) * maxWord) | 0;
      K[n++] = (Math.pow(c, 1 / 3) * maxWord) | 0;
    }
  }
  let hash = H.slice(0, 8);
  const len = bytes.length, total = (((len + 8) >> 6) + 1) * 64;
  const msg = new Uint8Array(total);
  msg.set(bytes); msg[len] = 0x80;
  const bitLen = len * 8;
  msg[total - 4] = (bitLen >>> 24) & 255; msg[total - 3] = (bitLen >>> 16) & 255;
  msg[total - 2] = (bitLen >>> 8) & 255;  msg[total - 1] = bitLen & 255;
  msg[total - 5] = Math.floor(len / 2 ** 29) & 255;
  const rotr = (v, a) => (v >>> a) | (v << (32 - a));
  for (let off = 0; off < total; off += 64) {
    const w = new Array(64);
    for (let i = 0; i < 16; i++) w[i] = (msg[off + 4 * i] << 24) | (msg[off + 4 * i + 1] << 16) | (msg[off + 4 * i + 2] << 8) | msg[off + 4 * i + 3];
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, h] = hash;
    for (let i = 0; i < 64; i++) {
      const t1 = (h + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
      const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    hash = hash.map((v, i) => (v + [a, b, c, d, e, f, g, h][i]) | 0);
  }
  return hash.map((v) => (v >>> 0).toString(16).padStart(8, "0")).join("");
}

/* ---------- IndexedDB key-value store ---------- */
const LocalStore = {
  _db: null,
  open() {
    if (!this._db) {
      this._db = new Promise((res, rej) => {
        const r = indexedDB.open("misa-bloom-studio", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("kv");
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      });
    }
    return this._db;
  },
  async get(key) {
    try {
      const db = await this.open();
      return await new Promise((res, rej) => {
        const q = db.transaction("kv").objectStore("kv").get(key);
        q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error);
      });
    } catch (e) { console.warn("Local storage unavailable:", e); return undefined; }
  },
  async set(key, val) {
    const db = await this.open();
    return new Promise((res, rej) => {
      const tx = db.transaction("kv", "readwrite");
      tx.objectStore("kv").put(val, key);
      tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error);
    });
  },
  getRows() { return this.get("products"); },
  setRows(rows) { return this.set("products", rows); },
  // orders placed in THIS browser (local mode only)
  async addOrder(row) {
    const all = (await this.get("orders")) || [];
    const id = all.reduce((m, r) => Math.max(m, r.id), 0) + 1;
    await this.set("orders", [...all, { id, ...row }]);
  },
};

// shop order object → orders table row
const orderToRow = (o) => ({
  order_no: o.id, created_at: new Date().toISOString(),
  customer_name: o.name, phone: o.phone, city: o.city, address: o.address, note: o.note || "",
  items: o.items, subtotal: o.subtotal, delivery: o.delivery, total: o.total,
  payment: o.payment, tid: o.tid, paid_from: o.paidFrom || "", status: "new", admin_note: "",
});
const digits10 = (s) => String(s || "").replace(/\D/g, "").slice(-10);

// shop product (products.js format) → database row format
const toRow = (p, i) => ({
  id: p.id, name: p.name, category: p.category, price: p.price, old_price: p.oldPrice || null, tag: p.tag || "",
  description: p.desc || "", options: p.options || [], imgs: p.imgs || [],
  custom: !!p.custom, active: p.active !== false, color: p.color || "#f4d2dc",
  sort_order: p.sort_order ?? i,
});
// database row → shop product
const fromRow = (r) => ({
  id: r.id, name: r.name, category: r.category, price: r.price, oldPrice: r.old_price || null, tag: r.tag || "",
  desc: r.description || "", options: r.options || [], imgs: r.imgs || [],
  custom: !!r.custom, active: r.active !== false, color: r.color || "#f4d2dc",
  sort_order: r.sort_order || 0,
});
const sortRows = (rows) => [...rows].sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0) || a.id - b.id);

/* ---------- A tiny stand-in for the Supabase client ---------- */
function createLocalClient() {
  const listeners = [];
  const SESSION_KEY = "misaAdminSession";
  const getSession = () => {
    try { const e = sessionStorage.getItem(SESSION_KEY); return e ? { user: { email: e } } : null; } catch { return null; }
  };
  const emit = (ev) => listeners.forEach((f) => f(ev, getSession()));

  async function loadRows(table) {
    let rows = await LocalStore.get(table);
    if (!rows && table === "products") { rows = DEFAULT_PRODUCTS.map(toRow); await LocalStore.setRows(rows); } // first time: start from current products
    return rows || [];
  }

  function query(table) {
    let op = "select", payload = null, filters = [], single = false;
    const q = {
      select() { return q; }, order() { return q; }, single() { single = true; return q; },
      eq(col, val) { filters.push([col, val]); return q; },
      insert(p) { op = "insert"; payload = p; return q; },
      update(p) { op = "update"; payload = p; return q; },
      delete() { op = "delete"; return q; },
      async run() {
        let rows = await loadRows(table);
        const match = (r) => filters.every(([c, v]) => r[c] === v);
        let data = null;
        if (op === "select") data = table === "orders"
          ? rows.filter(match).sort((a, b) => b.id - a.id)   // newest order first
          : sortRows(rows.filter(match));
        if (op === "insert") {
          let next = rows.reduce((m, r) => Math.max(m, r.id), 0) + 1;
          const added = (Array.isArray(payload) ? payload : [payload]).map((r) => ({ ...r, id: next++ }));
          rows = rows.concat(added); data = single ? added[0] : added;
        }
        if (op === "update") { rows = rows.map((r) => (match(r) ? { ...r, ...payload } : r)); data = rows.find(match) || null; }
        if (op === "delete") rows = rows.filter((r) => !match(r));
        if (op !== "select") await LocalStore.set(table, rows);
        return { data, error: null };
      },
      then(res, rej) {
        return q.run().catch((e) => ({ data: null, error: { message: e.message || String(e) } })).then(res, rej);
      },
    };
    return q;
  }

  const uploads = {}; // path → data URL
  return {
    local: true,
    auth: {
      getSession: async () => ({ data: { session: getSession() } }),
      onAuthStateChange: (f) => { listeners.push(f); },
      async signInWithPassword({ email, password }) {
        if (sha256(`${email}:${password}`) !== LOCAL_ADMIN_HASH) return { error: { message: "Invalid login credentials" } };
        try { sessionStorage.setItem(SESSION_KEY, email); } catch {}
        emit("SIGNED_IN");
        return { error: null };
      },
      async signOut() { try { sessionStorage.removeItem(SESSION_KEY); } catch {} emit("SIGNED_OUT"); },
    },
    from: (table) => query(table),
    async rpc(name, args) {
      if (name !== "track_order") return { data: null, error: { message: "Unknown function" } };
      const o = ((await LocalStore.get("orders")) || []).find((r) =>
        r.order_no.toUpperCase() === String(args.p_order_no).trim().toUpperCase() && digits10(r.phone) === digits10(args.p_phone));
      return { data: o ? [{ order_no: o.order_no, status: o.status, created_at: o.created_at, total: o.total, item_count: o.items.length }] : [], error: null };
    },
    storage: {
      from: () => ({
        upload: (path, blob) => new Promise((res) => {
          const r = new FileReader();
          r.onload = () => { uploads[path] = r.result; res({ error: null }); };
          r.onerror = () => res({ error: { message: "Could not read image" } });
          r.readAsDataURL(blob);
        }),
        getPublicUrl: (path) => ({ data: { publicUrl: uploads[path] } }),
        remove: async () => ({ error: null }), // photos live inside the product data
      }),
    },
  };
}
