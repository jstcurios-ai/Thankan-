
// Handle notification clicks
self.addEventListener("notificationclick", function (event) {
  event.notification.close();

  event.waitUntil(
    clients.openWindow("https://jstcurios-ai.github.io/Thankan-/")
  );
});

// Firebase SDK
importScripts(
  "https://www.gstatic.com/firebasejs/11.10.0/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/11.10.0/firebase-messaging-compat.js"
);

// Initialize Firebase
firebase.initializeApp({
  apiKey: "AIzaSyDpNbDVTR7OnYtSLXdjUcOSnWCmPrLyHP4",
  authDomain: "thankan-b68b6.firebaseapp.com",
  databaseURL: "https://thankan-b68b6-default-rtdb.firebaseio.com",
  projectId: "thankan-b68b6",
  storageBucket: "thankan-b68b6.firebasestorage.app",
  messagingSenderId: "572150812106",
  appId: "1:572150812106:web:32edfa92031523bd111333"
});

// Initialize Firebase Messaging
const messaging = firebase.messaging();
