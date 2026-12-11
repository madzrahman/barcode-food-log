// Offline support for the home-screen app. finish-web-build.mjs fills in the two
// placeholders. Everything is served from the cache, and a new deploy takes effect
// the next time the app is opened.
const CACHE = 'food-log-3fcac294147d';
const FILES = ["./","_expo/static/js/web/__common-f637485b0432c31757106043e506f453.js","_expo/static/js/web/__expo-metro-runtime-97703ae02682710149335928b974f18d.js","_expo/static/js/web/_layout-4a45c88565e4d4af0f2a3bc9e758b223.js","_expo/static/js/web/_layout-9e2c7bc7b21bb044762c9bbdab1d33b4.js","_expo/static/js/web/add-meal-708e6a2a5cb2bd3399612e5f82b7a33c.js","_expo/static/js/web/body-52054689de2cf52defd9d9f44951ebd8.js","_expo/static/js/web/coach-688dd9a15fbe4ce465eebce1ea70e654.js","_expo/static/js/web/edit-food-eb3d0fdc3914eb6f29e3700d0e89b464.js","_expo/static/js/web/entry-46ab50bbeb4180d3ae810287cb0a3062.js","_expo/static/js/web/foods-36506d4e31d481d0b985238815aebfdf.js","_expo/static/js/web/index-0220f4d3736df8fcd20d0cff2abd163d.js","_expo/static/js/web/index-d0d382e98390fa11730eb15f713efc20.js","_expo/static/js/web/log-ce23e51f8b797e3b44970486def66597.js","_expo/static/js/web/meal-83bfaf4f3bb568eecebf04ec9f99aea5.js","_expo/static/js/web/more-09dd78b2baa23c71156626ac9e2556c1.js","_expo/static/js/web/nutrients-b6517fbcc1098a053c7134daaeffb238.js","_expo/static/js/web/progress-89249898bfc341061e88df683a0f3012.js","_expo/static/js/web/recipe-7818677fb5cb7ca37f9bac5bbd14650c.js","_expo/static/js/web/recipes-69df12f88768be4efcca3190e2faf523.js","assets/node_modules/@expo-google-fonts/public-sans/400Regular/PublicSans_400Regular.18f93d6b04b3f0303d3b3f4cd2d64e96.ttf","assets/node_modules/@expo-google-fonts/public-sans/500Medium/PublicSans_500Medium.80840e462a09263d0e9833565df34cfd.ttf","assets/node_modules/@expo-google-fonts/public-sans/600SemiBold/PublicSans_600SemiBold.9903b8962526b688e7df03f2f9c7dfa7.ttf","assets/node_modules/@expo-google-fonts/public-sans/800ExtraBold/PublicSans_800ExtraBold.fabb198c07b75b1c1536b9db5c1bd46b.ttf","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","favicon.ico","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest"];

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
