// Firebase の読み込み（index.html / bingo.html / quiz.html から使う共通部品）
// firebase-config.js が空なら何もしません。
const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
const cfg = window.FIREBASE_CONFIG || {};
export const configured = !!(cfg.apiKey && cfg.databaseURL && cfg.appId);

let appP = null;
function getApp() {
  if (!configured) return Promise.resolve(null);
  return appP || (appP = import(SDK + 'firebase-app.js').then(m => m.initializeApp(cfg)));
}

// Realtime Database
export async function database() {
  const app = await getApp(); if (!app) return null;
  const D = await import(SDK + 'firebase-database.js');
  return { D, db: D.getDatabase(app) };
}

// 匿名ログイン
export async function authModule() {
  const app = await getApp(); if (!app) return null;
  const A = await import(SDK + 'firebase-auth.js');
  return { A, auth: A.getAuth(app) };
}

// Google アナリティクス（ページを開いた数は自動で記録。track() で「ビンゴに参加」などを記録）
let anaP = null;
function analytics() {
  if (!configured || !cfg.measurementId) return Promise.resolve(null);
  return anaP || (anaP = getApp().then(async app => {
    const M = await import(SDK + 'firebase-analytics.js');
    if (!(await M.isSupported())) return null;
    return { M, a: M.getAnalytics(app) };
  }).catch(() => null));
}
export async function track(name, params = {}) {
  try { const x = await analytics(); if (x) x.M.logEvent(x.a, name, params); } catch (e) {}
}
analytics();
