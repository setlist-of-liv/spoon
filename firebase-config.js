// ─────────────────────────────────────────────
// Firebase の設定（ビンゴ・開催中表示・アクセス解析で使います）
//
// Firebaseコンソール → ⚙ 設定 → 全般 → 下の「マイアプリ」→ liv-bingo
// →「SDK の設定と構成」→「構成」に出てくる値を、下の "" の中にそれぞれ貼ってください。
//
// ※ これはサイトに埋め込んで使う「公開用の名前札」で、パスワードではありません。
//   守りは Firebase のセキュリティルールと、開催用の合言葉が担当します。
// ※ 空のままでもサイトは普通に動きます（ビンゴは「準備中」と表示されます）。
// ─────────────────────────────────────────────
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyDcdNVpKC8TQWIanZx1C3fH6aI1rc-4sWk",
  authDomain: "liv-bingo.firebaseapp.com",
  databaseURL: "https://liv-bingo-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "liv-bingo",
  storageBucket: "liv-bingo.firebasestorage.app",
  messagingSenderId: "700058735968",
  appId: "1:700058735968:web:b854371035e70fa864ba05",
  measurementId: "G-QE71F4F91S"
};