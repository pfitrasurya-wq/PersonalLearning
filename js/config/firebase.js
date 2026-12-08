// Konfigurasi Firebase & inisialisasi instance Firestore / Auth
const firebaseConfig = {
  apiKey: "AIzaSyBdhCLpPpNGJq0XKUfxQV33zGPlI2gUVNo",
  authDomain: "plos-tracker-dc03d.firebaseapp.com",
  projectId: "plos-tracker-dc03d",
  storageBucket: "plos-tracker-dc03d.firebasestorage.app",
  messagingSenderId: "1081673126860",
  appId: "1:1081673126860:web:ed54e96ec9c10529698369"
};
let db = null;
let docRef = null;
let auth = null;
const AUTH_DOMAIN_SUFFIX = '@plos.local';
try {
  firebase.initializeApp(firebaseConfig);
  db = firebase.firestore();
  auth = firebase.auth();
  auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(()=>{});
} catch(e) { console.error('Firebase init error:', e); }
