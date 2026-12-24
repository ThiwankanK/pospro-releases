/* ============================================================================
   POS Pro — online settings
   Leave FIREBASE_CONFIG = null  → the POS works OFFLINE on this one device only.
   Paste your Firebase web config → shops can REGISTER, sign in from any device,
   and data syncs online (still works offline, syncs when internet returns).

   Where to get it: console.firebase.google.com → your project → ⚙ Project settings
   → "Your apps" → Web app (</>) → copy the firebaseConfig object.
   ============================================================================ */
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyC8z7X2ykqVMBIV6H-T0JcflKOgum4h8iE",
  authDomain: "pospro-lk.firebaseapp.com",
  projectId: "pospro-lk",
  storageBucket: "pospro-lk.firebasestorage.app",
  messagingSenderId: "66908376333",
  appId: "1:66908376333:web:6898296c40dd1cfb6c7444"
};

/* Example (replace with your own values):
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSy...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abc123"
};
*/
