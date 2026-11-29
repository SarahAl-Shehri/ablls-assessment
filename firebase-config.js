const firebaseConfig = {
  apiKey: "AIzaSyDxnG_CGGgiXtXx8iYQT_J_92NrnPULE1E",
  authDomain: "my-first-project-c1b21.firebaseapp.com",
  projectId: "my-first-project-c1b21",
  storageBucket: "my-first-project-c1b21.firebasestorage.app",
  messagingSenderId: "321184167204",
  appId: "1:321184167204:web:fa7062d945a613edd52fb1",
  measurementId: "G-Q7QSG7J5HG"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();