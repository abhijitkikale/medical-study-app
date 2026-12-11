// Offline shell. Bump VERSION when any file changes so phones pick up the update.
const VERSION = 'rounds-v28';
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'css/app.css', 'js/app.js', 'js/content.js', 'js/pages.js', 'js/ink.js', 'js/neurolib.js', 'js/neuro.js', 'js/neuro1.js', 'js/neuro2.js', 'js/neuro3.js', 'js/neuro4.js', 'js/neuroextra.js',
  'js/neuroslides.js', 'js/neuronewq.js', 'js/neuronotes.js', 'img/neuro/n7_autonomic-ach.webp', 'img/neuro/n7_basal-ganglia.webp', 'img/neuro/n7_beta-receptor-structure.webp', 'img/neuro/n7_catecholamine-metabolites.webp', 'img/neuro/n7_catecholamine-pathway.webp', 'img/neuro/n7_cholinergic-synapse.webp', 'img/neuro/n7_dhpr.webp', 'img/neuro/n7_dopamine-synapse.webp', 'img/neuro/n7_fusion-cycle.webp', 'img/neuro/n7_gaba-shunt-structures.webp', 'img/neuro/n7_gabaa-receptor.webp', 'img/neuro/n7_gabaergic-synapse.webp', 'img/neuro/n7_girk.webp', 'img/neuro/n7_glutamate-roles.webp', 'img/neuro/n7_glutamatergic-synapse.webp', 'img/neuro/n7_ltp-mechanism.webp', 'img/neuro/n7_ltp.webp', 'img/neuro/n7_nicotinic-table.webp', 'img/neuro/n7_noradrenergic-synapse.webp', 'img/neuro/n7_nt-classes.webp', 'img/neuro/n7_nt-process.webp', 'img/neuro/n7_nt-release.webp', 'img/neuro/n7_ryr1-ryr2.webp', 'img/neuro/n7_ryr2-ventricle.webp', 'img/neuro/n7_serotonin-receptors.webp', 'img/neuro/n7_serotonin-synapse.webp', 'img/neuro/n7_snare-complex.webp', 'img/neuro/n7_synapse-energy.webp', 'img/neuro/n7_synaptotagmin.webp', 'img/neuro/n7_vesicle-structure.webp', 'js/neuroqb.js', 'js/neurosvg.js',
  'img/icon.svg', 'img/icon-192.png', 'img/icon-512.png', 'img/fig-titration.png', 'img/lynn-141.jpg', 'img/lynn-143.jpg', 'img/lynn-144.jpg', 'img/lynn-145.jpg', 'img/lynn-146.jpg', 'img/jewish-02-ladder.jpg', 'img/jewish-03.jpg',
  'img/neuro/p173_x2898.webp', 'img/neuro/p173_x2899.webp', 'img/neuro/p174_x2913.webp', 'img/neuro/p174_x2914.webp', 'img/neuro/p174_x2915.webp', 'img/neuro/p175_x2934.webp', 'img/neuro/p175_x2935.webp', 'img/neuro/p176_x2949.webp', 'img/neuro/p176_x2950.webp', 'img/neuro/p176_x2951.webp', 'img/neuro/p177_x2971.webp', 'img/neuro/p177_x2972.webp', 'img/neuro/p177_x2973.webp', 'img/neuro/p178_x2992.webp', 'img/neuro/p178_x2993.webp', 'img/neuro/p178_x2994.webp', 'img/neuro/p178_x2995.webp', 'img/neuro/p178_x2996.webp', 'img/neuro/p179_x3028.webp', 'img/neuro/p179_x3029.webp', 'img/neuro/p179_x3030.webp', 'img/neuro/p179_x3031.webp', 'img/neuro/p180_x3060.webp', 'img/neuro/p180_x3061.webp', 'img/neuro/p181_x3075.webp', 'img/neuro/p181_x3076.webp', 'img/neuro/p181_x3077.webp', 'img/neuro/p181_x3078.webp', 'img/neuro/p182_x3102.webp', 'img/neuro/p182_x3103.webp', 'img/neuro/p182_x3104.webp', 'img/neuro/p182_x3105.webp', 'img/neuro/p183_x3129.webp', 'img/neuro/p183_x3130.webp', 'img/neuro/p183_x3131.webp', 'img/neuro/p183_x3132.webp', 'img/neuro/p184_x3156.webp', 'img/neuro/p185_x3172.webp', 'img/neuro/p185_x3173.webp', 'img/neuro/p185_x3174.webp', 'img/neuro/p185_x3175.webp', 'img/neuro/p185_x3176.webp', 'img/neuro/p185_x3177.webp', 'img/neuro/p185_x3178.webp', 'img/neuro/p185_x3179.webp', 'img/neuro/p185_x3180.webp', 'img/neuro/p186_x3229.webp', 'img/neuro/p186_x3230.webp', 'img/neuro/p187_x3244.webp', 'img/neuro/p187_x3245.webp', 'img/neuro/p188_x3257.webp', 'img/neuro/p188_x3258.webp', 'img/neuro/p188_x3259.webp', 'img/neuro/p188_x3260.webp', 'img/neuro/p188_x3261.webp', 'assets/fonts/bricolage-grotesque-latin.woff2', 'assets/fonts/bricolage-grotesque-latin-ext.woff2', 'assets/fonts/patrick-hand-400-latin.woff2', 'assets/fonts/patrick-hand-400-latin-ext.woff2',
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first so a pushed update shows up right away; cache is the offline fallback.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then((r) => {
      const copy = r.clone();
      caches.open(VERSION).then((c) => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request).then((m) => m || caches.match('index.html')))
  );
});
