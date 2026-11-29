/* Menghubungkan aplikasi ke Firebase (Auth + Firestore).
   Isi firebaseConfig dari: Firebase Console > Project settings > Your apps > Web app. */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js';
import {
  initializeFirestore, persistentLocalCache, persistentMultipleTabManager,
  collection as fcol, doc as fdoc, setDoc, deleteDoc, onSnapshot, query, where
} from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js';
import {
  getAuth, onAuthStateChanged, signInAnonymously, signInWithEmailAndPassword, signOut
} from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js';

const firebaseConfig = {
  apiKey: "AIzaSyCcS8coT5srL1N6QSSJBW6gA81eMWLFj0o",
  authDomain: "caffe-ordering-web.firebaseapp.com",
  projectId: "caffe-ordering-web",
  storageBucket: "caffe-ordering-web.firebasestorage.app",
  messagingSenderId: "32092295532",
  appId: "1:32092295532:web:711763db16115919c32349",
  measurementId: "G-7HMV1P5K6L"
};
const OWNER_EMAIL = 'maulidafatma84@gmail.com'; // harus sama dengan di firestore.rules

const app = initializeApp(firebaseConfig);
// cache lokal: kunjungan ulang tidak menghitung baca ulang untuk data yang tidak berubah
const db = initializeFirestore(app, {
  localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() })
});
const auth = getAuth(app);
const isOwner = () => !!auth.currentUser && auth.currentUser.email === OWNER_EMAIL;

/* ---- adapter: bentuknya sama dengan yang dipakai script.js ---- */
const subs = {};
const withTimeout = (p) => Promise.race([p, new Promise((r) => setTimeout(r, 5000))]); // jangan menggantung saat offline
const clean = (o) => JSON.parse(JSON.stringify(o)); // buang nilai undefined

function attach(col) {
  const s = subs[col];
  if (!s) return;
  if (s.unsub) s.unsub();
  let q = fcol(db, col);
  if (col === 'orders') {
    if (!auth.currentUser) return;
    q = isOwner()
      ? query(q, where('ts', '>=', Date.now() - 7 * 864e5)) // pemilik: pesanan 7 hari terakhir
      : query(q, where('uid', '==', auth.currentUser.uid)); // pelanggan: hanya pesanannya sendiri
  }
  s.unsub = onSnapshot(q, s.cb, s.err);
}

const adapter = {
  collection(col) {
    return {
      doc(id) {
        return {
          set: (data) => {
            const d = clean(data);
            if (col === 'orders' && !d.uid && auth.currentUser) d.uid = auth.currentUser.uid;
            return withTimeout(setDoc(fdoc(db, col, id), d));
          },
          delete: () => withTimeout(deleteDoc(fdoc(db, col, id)))
        };
      },
      onSnapshot(cb, err) {
        subs[col] = { cb, err };
        attach(col);
      }
    };
  }
};

/* ---- login pemilik ---- */
window.sk = {
  isOwner,
  async login(email, pass) {
    const c = await signInWithEmailAndPassword(auth, email, pass);
    if (c.user.email !== OWNER_EMAIL) {
      await signOut(auth);
      throw new Error('bukan akun pemilik');
    }
  },
  logout: () => signOut(auth)
};

/* ---- auth: pelanggan otomatis masuk sebagai anonim (tanpa form) ---- */
onAuthStateChanged(auth, (user) => {
  if (!user) { signInAnonymously(auth).catch((e) => console.warn(e)); return; }
  attach('orders'); // langganan ulang saat pengguna berganti (misal pemilik login)
});

await new Promise((res) => {
  const un = onAuthStateChanged(auth, (u) => { if (u) { un(); res(); } });
  setTimeout(res, 4000);
});
window.connectBackend(adapter);
