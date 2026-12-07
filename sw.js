// Offline support for the home-screen app. finish-web-build.mjs fills in the two
// placeholders. Everything is served from the cache, and a new deploy takes effect
// the next time the app is opened.
const CACHE = 'food-log-5cdd47c08911';
const FILES = ["./","_expo/static/js/web/__common-41cf3ed916c043e582e1b8dc82461a8c.js","_expo/static/js/web/__expo-metro-runtime-97703ae02682710149335928b974f18d.js","_expo/static/js/web/_layout-464001326b21e6dae8fc5367a3863cc7.js","_expo/static/js/web/_layout-e2db2f465ecf8d19f02424318eafa8e5.js","_expo/static/js/web/add-meal-708e6a2a5cb2bd3399612e5f82b7a33c.js","_expo/static/js/web/body-b06cddf498d0fce98d7d87d044aa0eec.js","_expo/static/js/web/coach-688dd9a15fbe4ce465eebce1ea70e654.js","_expo/static/js/web/edit-food-eb3d0fdc3914eb6f29e3700d0e89b464.js","_expo/static/js/web/entry-56523024b66c19ed3d7bf7482182f4cb.js","_expo/static/js/web/foods-c359729ecd1f7bb4a62d50e18ed6cc4e.js","_expo/static/js/web/index-22f861ed6b6bc59d63c3e7e07fdb3b94.js","_expo/static/js/web/index-9b6b3881438c92b0d17a7620fdf61116.js","_expo/static/js/web/log-ce23e51f8b797e3b44970486def66597.js","_expo/static/js/web/meal-e7fc4725afe98ab3863f375c39d6a73b.js","_expo/static/js/web/more-2e4f62aa7df92af69c8038222618358e.js","_expo/static/js/web/nutrients-51f42ca5ca58813c62e868f71b0b73c5.js","_expo/static/js/web/progress-ef0cb4d93481758597241389c043492f.js","_expo/static/js/web/recipe-7818677fb5cb7ca37f9bac5bbd14650c.js","_expo/static/js/web/recipes-e33ecc546d0ebdb5ac60076e2686b759.js","assets/node_modules/@expo-google-fonts/public-sans/400Regular/PublicSans_400Regular.18f93d6b04b3f0303d3b3f4cd2d64e96.ttf","assets/node_modules/@expo-google-fonts/public-sans/500Medium/PublicSans_500Medium.80840e462a09263d0e9833565df34cfd.ttf","assets/node_modules/@expo-google-fonts/public-sans/600SemiBold/PublicSans_600SemiBold.9903b8962526b688e7df03f2f9c7dfa7.ttf","assets/node_modules/@expo-google-fonts/public-sans/800ExtraBold/PublicSans_800ExtraBold.fabb198c07b75b1c1536b9db5c1bd46b.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","favicon.ico","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  // Open Food Facts requests are left alone, so they always hit the network.
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  const lookup = request.mode === 'navigate' ? './' : request;
  event.respondWith(caches.match(lookup, { ignoreSearch: true }).then((hit) => hit || fetch(request)));
});
