
const CACHE = "thankans-territory-v3";

// Handle notification clicks
self.addEventListener("notificationclick", event => {
  event.notification.close();

  const targetUrl =
    event.notification.data?.url ||
    "https://jstcurios-ai.github.io/Thankan-/";

  event.waitUntil(
    clients.openWindow(targetUrl)
  );
});

// Load Firebase Messaging
importScripts(
  "https://www.gstatic.com/firebasejs/11.10.0/firebase-app-compat.js"
);

importScripts(
  "https://www.gstatic.com/firebasejs/11.10.0/firebase-messaging-compat.js"
);

// Firebase configuration
firebase.initializeApp({
  apiKey: "AIzaSyDpNbDVTR7OnYtSLXdjUcOSnWCmPrLyHP4",
  authDomain: "thankan-b68b6.firebaseapp.com",
  databaseURL: "https://thankan-b68b6-default-rtdb.firebaseio.com",
  projectId: "thankan-b68b6",
  storageBucket: "thankan-b68b6.firebasestorage.app",
  messagingSenderId: "572150812106",
  appId: "1:572150812106:web:32edfa92031523bd111333"
});

const messaging = firebase.messaging();

// Handle background messages
messaging.onBackgroundMessage(payload => {
  // Firebase automatically displays notification payloads.
  // Display data-only messages ourselves.
  if (!payload.notification) {
    const data = payload.data || {};

    return self.registration.showNotification(
      data.title || "Thankan's Territory 🗿",
      {
        body: data.body || "You have a new message.",
        icon: "./icon-192.png",
        badge: "./icon-192.png",
        data: {
          url: data.url ||
            "https://jstcurios-ai.github.io/Thankan-/"
        }
      }
    );
  }
});

// Existing offline caching
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE).then(cache =>
      cache.addAll([
        "./",
        "./index.html",
        "./manifest.json"
      ])
    )
  );

  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE)
          .map(key => caches.delete(key))
      )
    )
  );

  self.clients.claim();
});

// Existing network-first fetch handling
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request).catch(() =>
      caches.match(event.request)
    )
  );
});
