/* --- Helpers & Formatters --- */
const IDR = (n) => 'Rp' + Math.round(n).toLocaleString('id-ID');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[c]));
const $ = (s) => document.querySelector(s);

/* --- Constants & Initial Catalog --- */
const CATS = {
  asian: 'Asian',
  western: 'Western',
  beverage: 'Minuman',
  snack: 'Snack',
  dessert: 'Dessert'
};

const TINT = ['#f6efe6', '#f9e6ea', '#eaf2ec'];

const GLY = {
  asian: '<path d="M8 28h48a24 24 0 0 1-48 0zM24 8c-3 5 3 8 0 14M34 8c-3 5 3 8 0 14M44 8c-3 5 3 8 0 14M6 26l50-16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  western: '<path d="M10 28a22 14 0 0 1 44 0zM8 36h48M10 44c8 6 36 6 44 0M12 36c4 4 8-4 12 0s8-4 12 0 8-4 12 0" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  beverage: '<path d="M14 18h30v18a15 15 0 0 1-30 0zM44 22h5a6 6 0 0 1 0 14h-6M22 6c-2 4 2 5 0 9M32 6c-2 4 2 5 0 9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  snack: '<path d="M12 22l8-12h24l8 12v28H12zM12 22h40M24 32v10M32 32v10M40 32v10" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>',
  dessert: '<path d="M12 50h40M16 50V32h32v18M16 32c0-8 8-10 16-10s16 2 16 10M32 22v-8M28 14h8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
};

const CUS = {
  beverage: [['Suhu', ['Es', 'Panas'], 0], ['Level gula', ['0%', '50%', '100%'], 1]],
  asian: [['Level pedas', ['Tidak', 'Sedang', 'Pedas'], 0]],
  snack: [['Level pedas', ['Tidak', 'Sedang', 'Pedas'], 0]],
  western: [['Tambahan', ['Tanpa', 'Extra keju', 'Extra saus'], 0]],
  dessert: [['Sajian', ['Biasa', 'Extra topping'], 0]]
};

const MENU = [
  ['a1', 'asian', 'Nasi Goreng Kampung', 'Nasi, telur mata sapi, ayam suwir', 32000],
  ['a2', 'asian', 'Ayam Katsu Curry', 'Katsu renyah, kari Jepang pekat', 38000],
  ['a3', 'asian', 'Mie Ayam Jamur', 'Mie kenyal, ayam kecap, pangsit', 28000],
  ['a4', 'asian', 'Beef Bulgogi Bowl', 'Sapi manis gurih, kimchi, nasi', 45000],
  ['w1', 'western', 'Smash Burger', 'Dua patty, cheddar, saus rumah', 48000],
  ['w2', 'western', 'Spaghetti Carbonara', 'Krim, telur, smoked beef, lada hitam', 42000],
  ['w3', 'western', 'Grilled Chicken Plate', 'Ayam panggang, mashed potato', 46000],
  ['w4', 'western', 'Club Sandwich', 'Roti panggang, ayam, telur, keju', 36000],
  ['b1', 'beverage', 'Kopi Susu Aren', 'Espresso, susu segar, gula aren', 24000],
  ['b2', 'beverage', 'Es Teh Tarik', 'Teh pekat berbusa, susu kental', 18000],
  ['b3', 'beverage', 'Matcha Latte', 'Matcha ceremonial, susu oat', 28000],
  ['b4', 'beverage', 'Lemon Mint Soda', 'Lemon segar, daun mint, soda', 22000],
  ['s1', 'snack', 'Kentang Goreng', 'Garing, bumbu truffle, saus sambal', 24000],
  ['s2', 'snack', 'Pisang Goreng Keju', 'Pisang kepok, keju, susu', 20000],
  ['s3', 'snack', 'Dimsum Ayam (4)', 'Kukus, saus chili oil', 26000],
  ['s4', 'snack', 'Tahu Crispy', 'Tahu goreng tepung, cabai garam', 18000],
  ['d1', 'dessert', 'Tiramisu Cup', 'Mascarpone, kopi, kakao', 30000],
  ['d2', 'dessert', 'Es Krim Gula Aren', 'Dua scoop, cookie crumble', 26000],
  ['d3', 'dessert', 'Pancake Madu', 'Tiga susun, mentega, madu', 32000],
  ['d4', 'dessert', 'Brownies Hangat', 'Cokelat pekat, es krim vanila', 28000]
].map((a) => ({
  id: a[0],
  cat: a[1],
  name: a[2],
  desc: a[3],
  price: a[4]
}));

const DEF = {
  a1: { best: 1 },
  w1: { best: 1 },
  b1: { best: 1 },
  s1: { best: 1 },
  d1: { best: 1 },
  d2: { promo: 20 },
  b3: { promo: 15 },
  s3: { promo: 10 }
};

const STATUS = ['menunggu', 'diproses', 'selesai'];
const SL = ['Menunggu', 'Diproses', 'Selesai'];
const normSt = (s) => (s === 'baru' ? 'menunggu' : s === 'dimasak' ? 'diproses' : s === 'siap' ? 'selesai' : s);

/* --- Local Storage & Application State --- */
const LS = {
  get(k, d) {
    try {
      const v = localStorage.getItem(k);
      return v ? JSON.parse(v) : d;
    } catch (e) {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  }
};

const S = {
  cat: 'all',
  q: '',
  sort: '',
  avail: false,
  cart: {},
  cust: {},
  favs: LS.get('sk_favs', []),
  opts: {},
  orders: [],
  mine: LS.get('sk_mine', []),
  table: LS.get('sk_table', '5'),
  owner: false,
  demo: true,
  tab: 'orders',
  db: null,
  pay: 'qris',
  wallet: 'GoPay',
  note: '',
  last: null,
  mode: '',
  det: null
};

const local = { orders: {}, menuopts: {} };

function toast(m) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = m;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}

/* --- Data Store (Local / Shared DB Adapter) --- */
const store = {
  async set(col, id, data) {
    if (S.db) {
      try {
        await S.db.collection(col).doc(id).set(data);
        return true;
      } catch (e) {
        console.warn(e);
        toast(e && e.code === 'permission-denied' ? 'Ditolak server. Login sebagai pemilik dulu.' : 'Gagal menyimpan. Cek koneksi internet.');
        return false;
      }
    }
    local[col][id] = data;
    store.pull(col);
    return true;
  },
  async del(col, id) {
    if (S.db) {
      try {
        await S.db.collection(col).doc(id).delete();
      } catch (e) {
        console.warn(e);
      }
    } else {
      delete local[col][id];
      store.pull(col);
    }
  },
  apply(col, arr) {
    if (col === 'orders') {
      S.orders = arr
        .map((o) => ({ ...o, status: normSt(o.status), items: o.items || [] }))
        .sort((a, b) => b.ts - a.ts);
    } else {
      S.opts = Object.fromEntries(arr.map((o) => [o.id, o]));
      rebuild();
    }
    refresh();
  },
  pull(col) {
    store.apply(col, Object.entries(local[col]).map(([id, d]) => ({ id, ...d })));
  },
  watch(col) {
    S.db.collection(col).onSnapshot(
      (s) => store.apply(col, s.docs.map((d) => ({ id: d.id, ...d.data() }))),
      (e) => console.warn(e)
    );
  }
};

let ITEMS = [];
const opt = (id) => ITEMS.find((m) => m.id === id) || { best: false, promo: 0, sold: false, price: 0 };
const base = (m) => m.price;
const price = (m) => Math.round((m.price * (1 - (m.promo || 0) / 100)) / 100) * 100;
const rating = (id) => (4.3 + ((id.charCodeAt(0) * 7 + id.charCodeAt(1) * 3) % 7) / 10).toFixed(1);

const heart = '<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.8-8 11-8 11z"/></svg>';
const safeImg = (v) => (typeof v === 'string' && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(v) ? v : '');
const thumb = (m) => (safeImg(m.img) ? `<img src="${safeImg(m.img)}" alt="">` : `<svg viewBox="0 0 64 64">${GLY[m.cat] || GLY.snack}</svg>`);
const plate = (m, i) => `<div class="plate${safeImg(m.img) ? ' ph' : ''}" style="--i:${i || 0}">${thumb(m)}</div>`;

const myOrders = () => S.orders.filter((o) => S.mine.includes(o.id));
const active = () => myOrders().filter((o) => o.status !== 'selesai');

/* ==========================================================================
   CUSTOMER UI RENDERERS
   ========================================================================== */
function pills() {
  const it = [
    ['all', 'Semua'],
    ['fav', 'Favorit'],
    ['promo', 'Promo'],
    ['best', 'Best Seller'],
    ...Object.entries(CATS)
  ];
  $('#pills').innerHTML = it
    .map(([k, l]) => `<button class="pill${S.cat === k ? ' on' : ''}" data-c="${k}">${l}</button>`)
    .join('');
}

function promoBox() {
  const n = ITEMS.filter((m) => opt(m.id).promo && !opt(m.id).sold).length;
  $('#promoBox').innerHTML =
    n && S.cat !== 'promo'
      ? `<div class="promo">
           <div>
             <b>Promo spesial hari ini</b>
             <span>${n} menu diskon, selama persediaan ada</span>
           </div>
           <button data-c="promo">Lihat</button>
         </div>`
      : '';
}

function list() {
  let L = ITEMS.filter(
    (m) =>
      (S.cat === 'all' ||
        (S.cat === 'fav'
          ? S.favs.includes(m.id)
          : S.cat === 'promo'
          ? opt(m.id).promo
          : S.cat === 'best'
          ? opt(m.id).best
          : m.cat === S.cat)) &&
      (!S.q || (m.name + m.desc).toLowerCase().includes(S.q)) &&
      (!S.avail || !opt(m.id).sold)
  );
  if (S.sort) {
    L.sort((a, b) => (S.sort === 'lo' ? price(a) - price(b) : price(b) - price(a)));
  }
  return L;
}

const favBtn = (m) =>
  `<button class="fv${S.favs.includes(m.id) ? ' on' : ''}" data-f="${m.id}" aria-label="Favorit">${heart}</button>`;

function longCard(m, i) {
  const q = S.cart[m.id] || 0;
  const p = price(m);
  return `
    <article class="card${m.sold ? ' sold' : ''}" data-d="${m.id}" style="--i:${Math.min(i, 10)}; background:${TINT[i % 3]}">
      ${favBtn(m)}
      <div class="tx">
        <div class="bd">
          ${m.promo ? `<span class="tg d">Diskon ${m.promo}%</span>` : ''}
          ${m.best ? '<span class="tg b">★ Best Seller</span>' : ''}
        </div>
        <h3>${esc(m.name)}</h3>
        <span class="sb">${esc(m.desc)}</span>
        <div class="pr">${m.promo ? `<s>${IDR(m.price)}</s>` : ''}${IDR(p)}</div>
        ${
          m.sold
            ? '<button class="go" disabled>Habis</button>'
            : q
            ? `<div class="q"><button data-m="${m.id}">−</button><span>${q}</span><button data-p="${m.id}">+</button></div>`
            : `<button class="go" data-p="${m.id}">Pesan</button>`
        }
      </div>
      <div class="vis">${plate(m, i)}</div>
    </article>`;
}

function pCard(m, i) {
  const q = S.cart[m.id] || 0;
  return `
    <article class="card pt${m.sold ? ' sold' : ''}" data-d="${m.id}" style="--i:${Math.min(i, 10)}; background:${TINT[i % 3]}">
      ${favBtn(m)}
      <h3>${esc(m.name)}</h3>
      <div class="pvis">
        ${plate(m, i)}
        ${m.sold ? '<span class="soldtag">Habis</span>' : ''}
      </div>
      <div class="pf">
        <div class="pp2">${IDR(price(m))}</div>
        ${
          m.sold
            ? ''
            : q
            ? `<div class="q mini"><button data-m="${m.id}">−</button><span>${q}</span><button data-p="${m.id}">+</button></div>`
            : `<button class="pl" data-p="${m.id}" aria-label="Tambah">+</button>`
        }
      </div>
    </article>`;
}

function grid() {
  const L = list();
  const F = L.filter((m) => m.promo || m.best);
  const R = L.filter((m) => !(m.promo || m.best));

  $('#secT').textContent =
    S.cat === 'all'
      ? 'Semua Menu'
      : S.cat === 'fav'
      ? 'Favoritmu'
      : S.cat === 'promo'
      ? 'Sedang Promo'
      : S.cat === 'best'
      ? 'Best Seller'
      : CATS[S.cat];
  $('#secN').textContent = L.length + ' menu';

  let h = '';
  if (F.length) {
    h += (R.length ? '<div class="sub">Promo & Best Seller</div>' : '') + `<div class="grid lgg">${F.map(longCard).join('')}</div>`;
  }
  if (R.length) {
    h += (F.length ? '<div class="sub">Menu lainnya</div>' : '') + `<div class="grid ptg">${R.map(pCard).join('')}</div>`;
  }

  $('#grid').innerHTML =
    h || `<div class="empty">${S.cat === 'fav' ? 'Belum ada favorit. Ketuk hati di menu yang kamu suka.' : 'Menu tidak ditemukan.'}</div>`;
}

const cartList = () =>
  Object.entries(S.cart)
    .filter(([, q]) => q > 0)
    .map(([id, q]) => {
      const m = ITEMS.find((x) => x.id === id);
      return m ? { ...m, q, p: price(m), c: S.cust[id] || '' } : {};
    })
    .filter((i) => i.id);

const total = () => cartList().reduce((a, i) => a + i.p * i.q, 0);

function nav(bump) {
  const n = cartList().reduce((a, i) => a + i.q, 0);
  const a = active().length;
  $('#cc').hidden = !n;
  $('#cc').textContent = n;
  $('#sc').hidden = !a;
  $('#sc').textContent = a;
  $('#bfav').classList.toggle('on', S.cat === 'fav');

  if (bump) {
    const b = $('#bcart');
    b.classList.remove('bump');
    void b.offsetWidth;
    b.classList.add('bump');
  }
}

/* ==========================================================================
   BOTTOM SHEETS (DETAIL, CART, PAYMENT, STATUS, FILTER)
   ========================================================================== */
function open(html, mode) {
  S.mode = mode;
  const sh = $('#sheet');
  if (!sh.classList.contains('on')) sh.scrollTop = 0;
  sh.innerHTML = (mode === 'det' ? '' : '<div class="grab"></div>') + html;
  sh.classList.toggle('flush', mode === 'det');
  sh.classList.add('on');
  $('#scrim').classList.add('on');
  nav();
}

function close() {
  S.mode = '';
  $('#sheet').classList.remove('on');
  $('#scrim').classList.remove('on');
  nav();
}

function detSheet() {
  const D = S.det;
  const m = ITEMS.find((x) => x.id === D.id);
  const o = opt(m.id);
  const f = S.favs.includes(m.id);
  const cu = CUS[m.cat];

  open(
    `<div class="det">
      <button class="ib back" data-go="close" aria-label="Tutup">
        <svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>
      </button>
      <div style="margin-top:8px">${plate(m, 0)}</div>
      <div class="bd" style="justify-content:center; margin:12px 0 0">
        ${o.promo ? `<span class="tg d">Diskon ${o.promo}%</span>` : ''}
        ${o.best ? '<span class="tg b">★ Best Seller</span>' : ''}
      </div>
    </div>
    <div class="dbody">
      <div class="dh">
        <h2>${esc(m.name)}</h2>
        <div class="q" style="background:var(--soft)">
          <button data-dq="-1">−</button>
          <span>${D.q}</span>
          <button data-dq="1">+</button>
        </div>
      </div>
      <div class="dh" style="margin-top:8px">
        <span class="pr2">${IDR(price(m))}${o.promo ? `<s>${IDR(base(m))}</s>` : ''}</span>
      </div>
      <div class="dh" style="margin-top:16px">
        <b>Tentang Menu</b>
        <button class="hrt${f ? ' on' : ''}" data-f="${m.id}" aria-label="Favorit">${heart}</button>
      </div>
      <p class="mut" style="margin:4px 0 0">${esc(m.desc)}. Dibuat segar saat dipesan, disajikan langsung ke mejamu.</p>
      ${cu
        .map(
          (c, gi) =>
            `<div class="opt"><b>${c[0]}</b><div>${c[1]
              .map((v, vi) => `<button class="pill${D.sel[gi] === vi ? ' on' : ''}" data-sel="${gi}|${vi}">${v}</button>`)
              .join('')}</div></div>`
        )
        .join('')}
      <button class="cta" data-go="addd" ${o.sold ? 'disabled style="background:#bbb"' : ''}>
        ${o.sold ? 'Sedang habis' : 'Tambah ke Keranjang · ' + IDR(price(m) * D.q)}
      </button>
    </div>`,
    'det'
  );
}

function cartSheet() {
  const L = cartList();
  if (!L.length) {
    open(
      `<div class="center" style="padding:30px 0">
        <h2>Keranjang masih kosong</h2>
        <p class="mut">Pilih menu favoritmu dulu.</p>
        <button class="cta" data-go="close">Lihat menu</button>
      </div>`,
      'cart'
    );
    return;
  }

  const sub = total();
  const tax = sub * 0.1;

  open(
    `<h2>Pesananmu</h2>
    <div class="line" style="border:0; padding:2px 0 6px">
      <span class="mut">Nomor meja</span>
      <select class="pill" data-tbl="1">${tOpts(S.table)}</select>
    </div>
    ${L.map(
      (i) =>
        `<div class="line">
          <div class="n">${esc(i.name)}<small>${i.c ? i.c + ' · ' : ''}${IDR(i.p)}</small></div>
          <div class="q"><button data-m="${i.id}">−</button><span>${i.q}</span><button data-p="${i.id}">+</button></div>
        </div>`
    ).join('')}
    <textarea id="note" rows="2" placeholder="Catatan (misal: tanpa bawang)">${esc(S.note)}</textarea>
    <div style="margin-top:12px">
      <div class="sum"><span>Subtotal</span><span>${IDR(sub)}</span></div>
      <div class="sum"><span>Pajak 10%</span><span>${IDR(tax)}</span></div>
      <div class="sum t"><span>Total</span><span>${IDR(sub + tax)}</span></div>
    </div>
    <button class="cta" data-go="pay">Lanjut ke pembayaran</button>`,
    'cart'
  );
}

function qrSvg(seed) {
  let s = seed;
  const r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const N = 25;
  let c = '';
  const f = (x, y) =>
    `<rect x="${x}" y="${y}" width="7" height="7" fill="#111"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#111"/>`;

  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const F = (x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16);
      if (!F && r() > 0.52) c += `<rect x="${x}" y="${y}" width="1" height="1" fill="#111"/>`;
    }
  }
  return `<svg viewBox="0 0 25 25" width="100%" shape-rendering="crispEdges">${c}${f(0, 0)}${f(18, 0)}${f(0, 18)}</svg>`;
}

function paySheet() {
  const t = Math.round(total() * 1.1);
  const M = [
    ['qris', 'QRIS', 'Scan dengan e-wallet atau m-banking apa pun'],
    ['wallet', 'E-wallet', 'GoPay, OVO, DANA'],
    ['cash', 'Bayar di kasir', 'Tunjukkan kode pesanan ke kasir']
  ];

  open(
    `<h2>Pembayaran</h2>
    <p class="mut" style="margin:0">Total <b style="color:var(--ink)">${IDR(t)}</b> · Meja ${S.table}</p>
    <div class="pm">
      ${M.map(([k, l, d]) => `<button data-pm="${k}" class="${S.pay === k ? 'on' : ''}"><b>${l}</b><i>${d}</i></button>`).join('')}
    </div>
    ${S.pay === 'qris' ? `<div class="qr">${qrSvg(t)}</div><p class="center demo">QRIS simulasi untuk demo. Hubungkan ke payment gateway untuk transaksi asli.</p>` : ''}
    ${S.pay === 'wallet' ? `<div style="display:flex; gap:8px">${['GoPay', 'OVO', 'DANA'].map((w) => `<button class="pill${S.wallet === w ? ' on' : ''}" data-w="${w}">${w}</button>`).join('')}</div>` : ''}
    ${S.pay === 'cash' ? '<p class="mut">Pesanan langsung masuk dapur. Kamu bayar saat selesai di kasir.</p>' : ''}
    <button class="cta" data-go="confirm" id="payBtn">${S.pay === 'cash' ? 'Kirim pesanan' : S.pay === 'qris' ? 'Saya sudah bayar' : 'Bayar dengan ' + S.wallet}</button>
    <button class="cta alt" data-go="cart">Kembali</button>`,
    'pay'
  );
}

async function confirmPay() {
  const b = $('#payBtn');
  b.textContent = 'Memproses…';
  b.disabled = true;
  await new Promise((r) => setTimeout(r, S.pay === 'cash' ? 400 : 1400));

  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const code = 'A' + Math.floor(100 + Math.random() * 900);
  const o = {
    code,
    table: S.table,
    items: cartList().map((i) => ({
      id: i.id,
      n: i.name + (i.c ? ' · ' + i.c : ''),
      q: i.q,
      p: i.p
    })),
    total: Math.round(total() * 1.1),
    method: S.pay === 'wallet' ? S.wallet : S.pay === 'qris' ? 'QRIS' : 'Kasir',
    paid: S.pay !== 'cash',
    status: 'menunggu',
    note: S.note,
    ts: Date.now()
  };

  S.mine.push(id);
  LS.set('sk_mine', S.mine);
  S.last = id;
  S.orders = [{ id, ...o }, ...S.orders.filter((x) => x.id !== id)];

  const ok = await store.set('orders', id, o);
  if (!ok) {
    S.mine = S.mine.filter((x) => x !== id);
    LS.set('sk_mine', S.mine);
    S.orders = S.orders.filter((x) => x.id !== id);
    const b = $('#payBtn');
    if (b) { b.disabled = false; b.textContent = 'Coba lagi'; }
    nav();
    return;
  }
  S.cart = {};
  S.cust = {};
  S.note = '';
  doneSheet();
  nav();
  confetti();
}

const TK_IC = [
  '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  '<path d="M4 11h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6zM9 3.5c-1 1.5 1 2 0 3.5M14 3.5c-1 1.5 1 2 0 3.5"/>',
  '<path d="M5 12.5l4.5 4.5L19 7.5"/>'
];
const track = (o) => {
  const i = Math.max(0, STATUS.indexOf(o.status));
  const last = STATUS.length - 1;
  return `<div class="trk"><div class="rail"><span class="fill" style="--w:${i * 50}%"></span></div>${SL.map((l, k) => {
    const st = k < i || (k === i && i === last) ? 'done' : k === i ? 'now' : '';
    return `<div class="tk ${st}"><span class="dot"><svg viewBox="0 0 24 24">${st === 'done' ? TK_IC[2] : TK_IC[k]}</svg></span><span>${l}</span></div>`;
  }).join('')}</div>`;
};

const stMsg = (s) =>
  s === 'menunggu'
    ? 'Dapur sedang menerima pesananmu'
    : s === 'diproses'
    ? 'Pesananmu sedang diracik'
    : 'Pesanan siap, selamat menikmati!';

function doneSheet() {
  const o = S.orders.find((x) => x.id === S.last);
  if (!o) {
    close();
    return;
  }

  open(
    `<div class="center">
      <svg class="ck" viewBox="0 0 96 96">
        <circle cx="48" cy="48" r="40"/>
        <path d="M30 49l13 13 24-27"/>
      </svg>
      <p class="mut" style="margin:6px 0 0">${o.paid ? 'Pembayaran diterima' : 'Pesanan terkirim'} · Meja ${esc(o.table)}</p>
      <div class="code">${esc(o.code)}</div>
      <p id="dmsg" style="margin:4px 0 0">${stMsg(o.status)}</p>
      <div id="dtr">${track(o)}</div>
      ${!o.paid ? `<p class="demo">Bayar ${IDR(o.total)} di kasir dengan kode ${esc(o.code)}.</p>` : ''}
      <button class="cta" data-go="close">Pesan lagi</button>
    </div>`,
    'done'
  );
}

function statusSheet() {
  const L = myOrders();
  open(
    `<h2>Status Pesanan</h2>` +
      (L.length
        ? L.map(
            (o) =>
              `<div class="oc">
                <div class="h">
                  <b>${esc(o.code)} · Meja ${esc(o.table)}</b>
                  <span class="badge ${esc(o.status)}">${SL[STATUS.indexOf(o.status)] || ''}</span>
                </div>
                <div class="mut" style="margin:6px 0">${o.items.map((i) => `${i.q}× ${esc(i.n)}`).join(', ')}</div>
                ${track(o)}
                <div class="demo">${IDR(o.total)} · ${o.paid ? 'Lunas' : 'Bayar di kasir'}</div>
              </div>`
          ).join('')
        : '<p class="mut center" style="padding:24px 0">Belum ada pesanan aktif.</p>'),
    'status'
  );
}

function filterSheet() {
  open(
    `<h2>Filter & Urutkan</h2>
    <div class="opt">
      <b>Urutkan harga</b>
      <div>
        ${[['', 'Default'], ['lo', 'Termurah'], ['hi', 'Termahal']]
          .map(([k, l]) => `<button class="pill${S.sort === k ? ' on' : ''}" data-sort="${k}">${l}</button>`)
          .join('')}
      </div>
    </div>
    <div class="opt">
      <b>Ketersediaan</b>
      <div>
        <button class="pill${!S.avail ? ' on' : ''}" data-av="0">Semua</button>
        <button class="pill${S.avail ? ' on' : ''}" data-av="1">Hanya yang tersedia</button>
      </div>
    </div>
    <button class="cta" data-go="close">Terapkan</button>`,
    'filter'
  );
}

function confetti() {
  const cols = ['#ff5a2b', '#f5c04a', '#2f9e6a', '#f9e6ea', '#141414'];
  for (let i = 0; i < 26; i++) {
    const e = document.createElement('i');
    e.className = 'conf';
    const a = Math.random() * Math.PI * 2;
    const d = 90 + Math.random() * 150;
    e.style.cssText = `background:${cols[i % 5]}; --x:${Math.cos(a) * d}px; --y:${Math.sin(a) * d - 40}px; --r:${Math.random() * 540}deg; animation-delay:${Math.random() * 0.15}s`;
    document.body.appendChild(e);
    setTimeout(() => e.remove(), 1600);
  }
}

/* ==========================================================================
   OWNER / CASHIER UI & ACTIONS
   ========================================================================== */
const CFG = () => S.opts._cfg || {};
const tables = () => Math.max(1, Math.min(99, +CFG().tables || 20));
const tOpts = (v) =>
  Array.from({ length: tables() }, (_, i) => `<option${String(i + 1) === String(v) ? ' selected' : ''}>${i + 1}</option>`).join('');

function rebuild() {
  const out = [];
  MENU.forEach((m) => {
    const o = S.opts[m.id];
    const d = DEF[m.id] || {};
    if (!o) {
      out.push({ ...m, img: '', best: !!d.best, promo: d.promo || 0, sold: false });
      return;
    }
    if (o.hidden) return;
    out.push({
      id: m.id,
      cat: CATS[o.cat] ? o.cat : m.cat,
      name: o.name || m.name,
      desc: o.desc !== undefined ? o.desc : m.desc,
      price: +o.price || m.price,
      img: o.img || '',
      best: !!o.best,
      promo: +o.promo || 0,
      sold: !!o.sold
    });
  });

  Object.values(S.opts)
    .filter((o) => o.custom && !o.hidden && o.id && o.id[0] !== '_')
    .sort((a, b) => (a.ts || 0) - (b.ts || 0))
    .forEach((o) =>
      out.push({
        id: o.id,
        cat: CATS[o.cat] ? o.cat : 'snack',
        name: o.name || 'Menu baru',
        desc: o.desc || '',
        price: +o.price || 0,
        img: o.img || '',
        best: !!o.best,
        promo: +o.promo || 0,
        sold: !!o.sold
      })
    );

  ITEMS = out;
}

function ownerView() {
  const od = $('#odate');
  if (od) od.textContent = new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' });
  const ol = $('#olive');
  if (ol) { ol.textContent = S.demo ? 'Mode demo' : 'Terhubung real-time'; ol.classList.toggle('demo', !!S.demo); }
  const paid = S.orders.filter((o) => o.paid);
  const rev = paid.reduce((a, o) => a + o.total, 0);
  const act = S.orders.filter((o) => o.status !== 'selesai');
  const cnt = {};
  S.orders.forEach((o) => o.items.forEach((i) => (cnt[i.n] = (cnt[i.n] || 0) + i.q)));
  const top = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0];

  const of = S.of || 'all';
  const cnt2 = (k) => S.orders.filter((o) => o.status === k).length;
  const list = S.orders.filter((o) => of === 'all' || o.status === of);
  const IC = {
    w: '<path d="M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 7l11-3v3M16 14h2"/>',
    r: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>',
    s: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'
  };
  const kpi = (ic, v, l) => `<div class="kpi"><span class="si"><svg viewBox="0 0 24 24">${IC[ic]}</svg></span><div><b>${v}</b><small>${l}</small></div></div>`;

  let h = `
    <div class="kpis">
      ${kpi('w', IDR(rev), 'Omzet lunas')}
      ${kpi('r', S.orders.length, 'Total pesanan')}
      ${kpi('s', top ? esc(top[0]) : '-', 'Terlaris')}
    </div>
    <div class="seg">
      ${[['orders', 'Pesanan', act.length], ['menu', 'Menu', 0], ['cfg', 'Pengaturan', 0]]
        .map(([k, l, n]) => `<button class="${S.tab === k ? 'on' : ''}" data-t="${k}">${l}${n ? `<em>${n}</em>` : ''}</button>`)
        .join('')}
    </div>`;

  if (S.tab === 'orders') {
    h += `<div class="otool"><div class="ofil">${[['all', 'Semua', S.orders.length], ['menunggu', 'Menunggu', cnt2('menunggu')], ['diproses', 'Diproses', cnt2('diproses')], ['selesai', 'Selesai', cnt2('selesai')]]
      .map(([k, l, n]) => `<button class="fch${of === k ? ' on' : ''}" data-of="${k}">${l}<em>${n}</em></button>`).join('')}</div>
      <button class="newbtn" data-pos="1">+ Pesanan baru</button></div>`;
    h += list.length
      ? '<div class="olist">' + list.map((o) => {
          const i = STATUS.indexOf(o.status);
          const nx = STATUS[i + 1];
          return `
            <div class="ord st-${esc(o.status)}">
              <div class="h">
                <b>${esc(o.code)} · Meja ${esc(o.table)}</b>
                <span class="badge ${esc(o.status)}">${SL[i] || ''}</span>
              </div>
              <div class="oi">
                ${o.items.map((x) => `${x.q}× ${esc(x.n)}`).join(', ')}
                ${o.note ? `<br><i class="mut">“${esc(o.note)}”</i>` : ''}
              </div>
              <div class="om">
                <b>${IDR(o.total)}</b>
                <span>${esc(o.method)}</span>
                <span class="pay ${o.paid ? 'ok' : 'no'}">${o.paid ? 'Lunas' : 'Belum bayar'}</span>
              </div>
              <div class="ac">
                ${nx ? `<button class="sm ${nx === 'selesai' ? 'gr' : 'am'}" data-st="${o.id}|${nx}">${nx === 'selesai' ? 'Tandai selesai' : 'Proses pesanan'}</button>` : ''}
                ${!o.paid ? `<button class="sm og" data-paid="${o.id}">Tandai lunas</button>` : ''}
                <button class="sm rd" data-del="orders|${o.id}">Hapus</button>
              </div>
            </div>`;
        }).join('') + '</div>'
      : '<div class="empty">Belum ada pesanan di kategori ini.</div>';
  } else if (S.tab === 'menu') {
    h +=
      `<button class="newbtn wide" data-edit="new">+ Tambah menu baru</button><div class="mlist">` +
      ITEMS.map(
        (m) => `
          <div class="mrow">
            <div class="mr">
              <div class="th">${thumb(m)}</div>
              <div style="min-width:0">
                <b>${esc(m.name)}</b>
                <div class="mut">${CATS[m.cat]} · ${IDR(price(m))}</div>
              </div>
            </div>
            <button class="sm o" data-edit="${m.id}" style="margin:0">Edit</button>
            <div class="ctl">
              <label><input type="checkbox" data-ob="${m.id}" ${m.best ? 'checked' : ''}>Best seller</label>
              <label><input type="checkbox" data-os="${m.id}" ${m.sold ? 'checked' : ''}>Habis</label>
              <label>Diskon
                <select data-op="${m.id}">
                  ${[0, 10, 15, 20, 30, 50].map((p) => `<option value="${p}"${m.promo === p ? ' selected' : ''}>${p}%</option>`).join('')}
                </select>
              </label>
              <label>Harga <input type="number" step="500" min="0" data-opr="${m.id}" value="${m.price}"></label>
            </div>
          </div>`
      ).join('') + '</div>';
  } else {
    const lg = safeImg(S.cfgLogo !== undefined ? S.cfgLogo : CFG().logo || '');
    h += `
      <div class="oc">
        <div class="center">
          <div class="th big" id="lprev">${lg ? `<img src="${lg}" alt="">` : '☕'}</div>
          <label class="sm" style="display:inline-block; cursor:pointer">Pilih logo<input type="file" accept="image/*" id="flogo" hidden></label>
          <button class="sm o" data-rmlogo="1">Hapus logo</button>
        </div>
        <label class="fl">Nama cafe<input class="in" id="c_n" value="${esc(CFG().name || 'Sudut Kecil')}"></label>
        <label class="fl">Jumlah meja<input class="in" type="number" id="c_t" min="1" max="99" value="${tables()}"></label>
        <button class="cta s" data-go="savecfg" style="margin-top:12px">Simpan pengaturan</button>
      </div>`;
  }

  $('#ownBody').innerHTML = h + (S.demo ? '<p class="demo">Mode demo lokal: data tersimpan di perangkat ini saja.</p>' : '');
}

function saveOpt(id, patch) {
  const { id: _, ...cur } = S.opts[id] || {};
  const it = opt(id);
  store.set('menuopts', id, {
    ...cur,
    best: it.best,
    promo: it.promo,
    sold: it.sold,
    price: it.price,
    ...patch
  });
}

function readImg(f, sz = 440, type = 'image/jpeg') {
  return new Promise((res, rej) => {
    const u = URL.createObjectURL(f);
    const im = new Image();
    im.onload = () => {
      const k = Math.min(im.width, im.height);
      const c = document.createElement('canvas');
      c.width = c.height = sz;
      const x = c.getContext('2d');
      if (type === 'image/jpeg') {
        x.fillStyle = '#fff';
        x.fillRect(0, 0, sz, sz);
      }
      x.drawImage(im, (im.width - k) / 2, (im.height - k) / 2, k, k, 0, 0, sz, sz);
      URL.revokeObjectURL(u);
      res(c.toDataURL(type, 0.85));
    };
    im.onerror = rej;
    im.src = u;
  });
}

function editSheet(id) {
  const nw = id === 'new';
  const m = nw ? { cat: 'snack', name: '', desc: '', price: 20000, promo: 0, best: false, sold: false, img: '' } : opt(id);
  S.ed = { id, img: m.img || '' };

  open(
    `<h2>${nw ? 'Tambah menu' : 'Edit menu'}</h2>
    <div class="center">
      <div class="th big" id="prev">${thumb(m)}</div>
      <label class="sm" style="display:inline-block; cursor:pointer">Pilih foto<input type="file" accept="image/*" id="fimg" hidden></label>
      <button class="sm o" data-rmimg="1">Hapus foto</button>
    </div>
    <label class="fl">Nama menu<input class="in" id="f_n" value="${esc(m.name)}" placeholder="Contoh: Nasi Goreng Spesial"></label>
    <label class="fl">Kategori
      <select class="in" id="f_c">
        ${Object.entries(CATS).map(([k, l]) => `<option value="${k}"${m.cat === k ? ' selected' : ''}>${l}</option>`).join('')}
      </select>
    </label>
    <label class="fl">Deskripsi singkat<input class="in" id="f_d" value="${esc(m.desc)}"></label>
    <div class="two">
      <label class="fl">Harga (Rp)<input class="in" id="f_p" type="number" step="500" min="0" value="${m.price}"></label>
      <label class="fl">Diskon
        <select class="in" id="f_o">
          ${[0, 10, 15, 20, 30, 50].map((p) => `<option value="${p}"${m.promo === p ? ' selected' : ''}>${p}%</option>`).join('')}
        </select>
      </label>
    </div>
    <label class="chk"><input type="checkbox" id="f_b" ${m.best ? 'checked' : ''}>Tandai Best Seller</label>
    <label class="chk"><input type="checkbox" id="f_s" ${m.sold ? 'checked' : ''}>Habis / Sold out</label>
    <button class="cta" data-go="saveitem">Simpan menu</button>
    ${nw ? '' : `<button class="cta alt" data-del="item|${id}">Hapus menu</button>`}`,
    'edit'
  );
}

function saveItem() {
  const nm = $('#f_n').value.trim();
  if (!nm) {
    $('#f_n').focus();
    $('#f_n').style.borderColor = 'var(--acc)';
    return;
  }

  let id = S.ed.id;
  const { id: _, ...cur } = S.opts[id] || {};
  const d = {
    ...cur,
    name: nm,
    cat: $('#f_c').value,
    desc: $('#f_d').value.trim(),
    price: Math.max(0, +$('#f_p').value || 0),
    promo: +$('#f_o').value,
    best: $('#f_b').checked,
    sold: $('#f_s').checked,
    img: S.ed.img || ''
  };

  if (id === 'new') {
    id = 'c' + Date.now().toString(36);
    d.custom = true;
    d.ts = Date.now();
  }
  store.set('menuopts', id, d);
  close();
}

function posSheet() {
  open(
    `<h2>Pesanan baru (kasir)</h2>
    <div class="two">
      <label class="fl">Meja<select class="in" id="p_t">${tOpts(1)}</select></label>
      <label class="fl">Pembayaran
        <select class="in" id="p_m">
          <option value="Tunai|1">Tunai · lunas</option>
          <option value="QRIS|1">QRIS · lunas</option>
          <option value="Kasir|0">Belum bayar</option>
        </select>
      </label>
    </div>
    ${ITEMS.filter((m) => !m.sold)
      .map(
        (m) => `
          <div class="line">
            <div class="n">${esc(m.name)}<small>${IDR(price(m))}</small></div>
            <div class="q" style="background:var(--soft)">
              <button data-pq="${m.id}|-1">−</button>
              <span id="pq_${m.id}">0</span>
              <button data-pq="${m.id}|1">+</button>
            </div>
          </div>`
      )
      .join('')}
    <input class="in" id="p_n" placeholder="Catatan (opsional)">
    <div class="sum t"><span>Total + pajak 10%</span><span id="pt">Rp0</span></div>
    <button class="cta" data-go="savepos">Simpan pesanan</button>`,
    'pos'
  );
}

const posSub = () => Object.entries(S.pos.c).reduce((a, [id, q]) => a + q * price(opt(id)), 0);

function savePos() {
  const L = Object.entries(S.pos.c)
    .filter(([, q]) => q > 0)
    .map(([id, q]) => {
      const m = opt(id);
      return { id, n: m.name, q, p: price(m) };
    });

  if (!L.length) {
    $('#pt').style.color = 'var(--acc)';
    return;
  }

  const [method, pd] = $('#p_m').value.split('|');
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  store.set('orders', id, {
    code: 'K' + Math.floor(100 + Math.random() * 900),
    table: $('#p_t').value,
    items: L,
    total: Math.round(posSub() * 1.1),
    method,
    paid: pd === '1',
    status: 'menunggu',
    note: $('#p_n').value.trim(),
    ts: Date.now(),
    pos: true
  });
  S.tab = 'orders';
  close();
}

function saveCfg(e) {
  store.set('menuopts', '_cfg', {
    name: $('#c_n').value.trim() || 'Sudut Kecil',
    tables: Math.max(1, Math.min(99, +$('#c_t').value || 20)),
    logo: safeImg(S.cfgLogo !== undefined ? S.cfgLogo : CFG().logo || '')
  });
  S.cfgLogo = undefined;
  e.textContent = 'Tersimpan ✓';
}

/* ==========================================================================
   APP CONTROLLER, EVENTS & PIN AUTH
   ========================================================================== */
function refresh() {
  const lg = safeImg(CFG().logo);
  document.querySelectorAll('.logo i').forEach((e) => {
    e.innerHTML = lg ? `<img src="${lg}" alt="">` : '☕';
    e.classList.toggle('img', !!lg);
  });

  $('#cust').hidden = S.owner;
  $('#owner').hidden = !S.owner;

  if (S.owner) {
    const a = document.activeElement;
    if (!(a && a.closest && a.closest('#ownBody') && /INPUT|SELECT|TEXTAREA/.test(a.tagName))) {
      ownerView();
    }
  } else {
    pills();
    promoBox();
    grid();
    $('#cname').textContent = CFG().name || 'Sudut Kecil';
  }

  nav();

  if ($('#sheet').classList.contains('on')) {
    if (S.mode === 'status') statusSheet();
    else if (S.mode === 'done') {
      const o = S.orders.find((x) => x.id === S.last);
      if (o && $('#dmsg')) {
        $('#dmsg').textContent = stMsg(o.status);
        $('#dtr').innerHTML = track(o);
      }
    } else if (S.mode === 'cart' && !$('#note')) {
      cartSheet();
    }
  }
}

function add(id, d) {
  if (opt(id).sold) return;
  const m = ITEMS.find((x) => x.id === id);
  S.cart[id] = Math.max(0, (S.cart[id] || 0) + d);
  if (d > 0 && !S.cust[id] && CUS[m.cat]) {
    S.cust[id] = CUS[m.cat].map((c) => c[1][c[2]]).join(', ');
  }
  refresh();
  nav(d > 0);
  if (S.mode === 'cart' && $('#note')) {
    S.note = $('#note').value;
    cartSheet();
  }
}

function pinModal() {
  if (window.sk && window.sk.isOwner()) { enterOwner(); return; }
  const live = !!window.sk;
  $('#modal').innerHTML = `
    <div class="dlg" id="dlg">
      <h2 style="margin:0 0 4px">Mode Pemilik</h2>
      <p class="mut" style="margin:0 0 6px">${live ? 'Masuk dengan akun pemilik.' : 'Masukkan PIN untuk membuka dashboard kasir.'}</p>
      ${live ? '<input class="in" id="em" type="email" placeholder="Email" autocomplete="username" style="letter-spacing:0;font-size:14px;text-align:left">' : ''}
      <input class="in" id="pin" type="password" ${live ? 'placeholder="Kata sandi" autocomplete="current-password" style="letter-spacing:0;font-size:14px;text-align:left"' : 'inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••"'}>
      <p class="demo" id="lerr" style="color:#c62828">${live ? '' : 'Demo: PIN default adalah 1234'}</p>
      <button class="cta" id="pinGo">Masuk</button>
      <button class="cta alt" id="pinX">Batal</button>
    </div>`;
  $('#modal').classList.add('on');
  setTimeout(() => ($('#em') || $('#pin')).focus(), 50);
}

function enterOwner() {
  S.owner = true;
  close();
  $('#modal').classList.remove('on');
  refresh();
  scrollTo(0, 0);
}

function toCust() {
  S.owner = false;
  refresh();
  scrollTo(0, 0);
}

function shakeDlg() {
  const d = $('#dlg');
  d.classList.remove('err');
  void d.offsetWidth;
  d.classList.add('err');
}

async function tryPin() {
  if (!window.sk) {
    if ($('#pin').value === '1234') enterOwner();
    else { shakeDlg(); $('#pin').value = ''; }
    return;
  }
  const b = $('#pinGo');
  b.disabled = true;
  b.textContent = 'Memproses…';
  try {
    await window.sk.login($('#em').value.trim(), $('#pin').value);
    enterOwner();
  } catch (e) {
    b.disabled = false;
    b.textContent = 'Masuk';
    $('#lerr').textContent = 'Email atau kata sandi salah, atau bukan akun pemilik.';
    $('#pin').value = '';
    shakeDlg();
  }
}

/* Secret 5x Tap on Logo */
let taps = 0;
let tapT;
$('#logo').onclick = () => {
  taps++;
  clearTimeout(tapT);
  tapT = setTimeout(() => (taps = 0), 1800);
  if (taps >= 5) {
    taps = 0;
    pinModal();
  }
};

document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && $('#pin') && $('#modal').classList.contains('on')) tryPin();
});

document.addEventListener('click', (e) => {
  const t = e.target.closest('button, article[data-d], #scrim');
  if (!t) return;
  const D = t.dataset;

  if (t.id === 'scrim') { close(); return; }
  if (t.id === 'pinGo') return tryPin();
  if (t.id === 'pinX') { $('#modal').classList.remove('on'); return; }
  if (t.id === 'toCust') { toCust(); return; }
  if (t.id === 'bell') { statusSheet(); return; }
  if (t.id === 'bcart') { cartSheet(); return; }
  if (t.id === 'bfav') {
    S.cat = S.cat === 'fav' ? 'all' : 'fav';
    refresh();
    scrollTo({ top: 200, behavior: 'smooth' });
    return;
  }
  if (t.id === 'fbtn') { filterSheet(); return; }

  if (D.c) {
    S.cat = D.c;
    refresh();
  } else if (D.f) {
    e.stopPropagation();
    const i = S.favs.indexOf(D.f);
    i < 0 ? S.favs.push(D.f) : S.favs.splice(i, 1);
    LS.set('sk_favs', S.favs);
    refresh();
    if (S.mode === 'det') detSheet();
    else {
      const b = document.querySelector(`[data-f="${D.f}"]`);
      b && b.classList.add('pop');
    }
  } else if (D.p) {
    add(D.p, 1);
  } else if (D.m) {
    add(D.m, -1);
  } else if (D.dq) {
    S.det.q = Math.max(1, S.det.q + +D.dq);
    detSheet();
  } else if (D.sel) {
    const [g, v] = D.sel.split('|');
    S.det.sel[+g] = +v;
    detSheet();
  } else if (D.go === 'addd') {
    const m = ITEMS.find((x) => x.id === S.det.id);
    S.cart[m.id] = (S.cart[m.id] || 0) + S.det.q;
    S.cust[m.id] = CUS[m.cat].map((c, g) => c[1][S.det.sel[g]]).join(', ');
    close();
    refresh();
    nav(true);
  } else if (D.go === 'pay') {
    S.note = ($('#note') || {}).value || '';
    paySheet();
  } else if (D.go === 'cart') {
    cartSheet();
  } else if (D.go === 'confirm') {
    confirmPay();
  } else if (D.go === 'close') {
    close();
  } else if (D.pm) {
    S.pay = D.pm;
    paySheet();
  } else if (D.w) {
    S.wallet = D.w;
    paySheet();
  } else if (D.sort !== undefined) {
    S.sort = D.sort;
    refresh();
    filterSheet();
  } else if (D.av) {
    S.avail = D.av === '1';
    refresh();
    filterSheet();
  } else if (D.t) {
    S.tab = D.t;
    ownerView();
  } else if (D.of) {
    S.of = D.of;
    ownerView();
  } else if (D.st) {
    const [id, s] = D.st.split('|');
    const { id: _, ...r } = S.orders.find((x) => x.id === id);
    store.set('orders', id, { ...r, status: s });
  } else if (D.paid) {
    const { id: _, ...r } = S.orders.find((x) => x.id === D.paid);
    store.set('orders', D.paid, { ...r, paid: true });
  } else if (D.pos) {
    S.pos = { c: {} };
    posSheet();
  } else if (D.pq) {
    const [id, d] = D.pq.split('|');
    S.pos.c[id] = Math.max(0, (S.pos.c[id] || 0) + +d);
    $('#pq_' + id).textContent = S.pos.c[id];
    $('#pt').textContent = IDR(posSub() * 1.1);
    $('#pt').style.color = '';
  } else if (D.edit) {
    editSheet(D.edit);
  } else if (D.rmlogo) {
    S.cfgLogo = '';
    $('#lprev').textContent = '☕';
  } else if (D.rmimg) {
    S.ed.img = '';
    $('#prev').innerHTML = thumb({ cat: $('#f_c').value, img: '' });
  } else if (D.go === 'saveitem') {
    saveItem();
  } else if (D.go === 'savepos') {
    savePos();
  } else if (D.go === 'savecfg') {
    saveCfg(t);
  } else if (D.del) {
    if (!t.dataset.sure) {
      t.dataset.sure = 1;
      t.textContent = 'Yakin? Ketuk lagi';
      return;
    }
    const [k, id] = D.del.split('|');
    if (k === 'orders') {
      store.del('orders', id);
    } else {
      const { id: _, ...cur } = S.opts[id] || {};
      store.set('menuopts', id, { ...cur, hidden: true });
      close();
    }
  } else if (D.d) {
    const m = ITEMS.find((x) => x.id === D.d);
    S.det = { id: D.d, q: 1, sel: (CUS[m.cat] || []).map((c) => c[2]) };
    detSheet();
  }
});

document.addEventListener('change', (e) => {
  const D = e.target.dataset;
  if (D.tbl) {
    S.table = e.target.value;
    LS.set('sk_table', S.table);
    nav();
    return;
  }
  if (e.target.id === 'flogo' && e.target.files[0]) {
    readImg(e.target.files[0], 160, 'image/png')
      .then((d) => {
        S.cfgLogo = d;
        $('#lprev').innerHTML = `<img src="${d}" alt="">`;
      })
      .catch(() => {});
    return;
  }
  if (e.target.id === 'fimg' && e.target.files[0]) {
    readImg(e.target.files[0])
      .then((d) => {
        S.ed.img = d;
        $('#prev').innerHTML = `<img src="${d}" alt="">`;
      })
      .catch(() => {});
    return;
  }
  if (D.ob || D.os || D.op || D.opr) e.target.blur();
  if (D.ob) saveOpt(D.ob, { best: e.target.checked });
  if (D.os) saveOpt(D.os, { sold: e.target.checked });
  if (D.op) saveOpt(D.op, { promo: +e.target.value });
  if (D.opr) saveOpt(D.opr, { price: Math.max(0, +e.target.value || 0) });
});

$('#q').oninput = (e) => {
  S.q = e.target.value.trim().toLowerCase();
  grid();
};

addEventListener('scroll', () => $('#hd').classList.toggle('sc', scrollY > 20), { passive: true });

/* --- Initial Boot --- */
rebuild();
refresh();

/* --- Backend hook: dipanggil oleh firebase-init.js setelah Firebase siap --- */
window.connectBackend = (adapter) => {
  S.db = adapter;
  S.demo = false;
  store.watch('menuopts');
  store.watch('orders');
  refresh();
};
