// Firebase Configuration for ilayda-rami-dugun
const firebaseConfig = {
  projectId: "ilayda-rami-dugun",
  authDomain: "ilayda-rami-dugun.firebaseapp.com",
  storageBucket: "ilayda-rami-dugun.appspot.com",
};

// Initialize Firebase
if (typeof firebase !== 'undefined') {
  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }
  window.db = firebase.firestore();
  console.log("Firebase Firestore initialized for ilayda-rami-dugun");
}
