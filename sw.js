/* Keeps the app for offline use. tools/build-offline.mjs fills in the names and writes dist/sw.js; do not edit that copy.
   APP: the app and all lessons. SOUND: recordings, stored by the page (src/services/offline.ts) when the learner asks for them. */
const VERSION = "93b8c698f4", MAIN = "assets/index-CKshJNb8.js", APP = [["","2338ac0339"],["assets/index-BllSiNc2.css","bb4829f841"],["assets/index-CKshJNb8.js","bc21ac6453"],["assets/inter-cyrillic-ext-wght-normal-BG0jYTdU.woff2","82d52d7286"],["assets/inter-cyrillic-wght-normal-D0yUc97B.woff2","c467ade9bf"],["assets/inter-extra-wght-normal-DV7v7bcN.woff2","ca962b2c9a"],["assets/inter-greek-ext-wght-normal-C3crNfvN.woff2","4dbb8983ad"],["assets/inter-greek-wght-normal-BtSaepdR.woff2","8f582019b7"],["assets/inter-latin-ext-wght-normal-DZcvxkTI.woff2","fd61307986"],["assets/inter-latin-wght-normal-CYcOjjCb.woff2","79ec51c8b5"],["assets/inter-tight-cyrillic-ext-wght-normal-BDELkyB6.woff2","08454936fb"],["assets/inter-tight-cyrillic-wght-normal-BO0iPVNw.woff2","abf3d07521"],["assets/inter-tight-extra-wght-normal-CEhBKg2g.woff2","d5a774b9e2"],["assets/inter-tight-greek-ext-wght-normal-CnJV8HQM.woff2","7ced3c3a2a"],["assets/inter-tight-greek-wght-normal-B392fb0_.woff2","29590f6843"],["assets/inter-tight-latin-ext-wght-normal-U-VBFmq4.woff2","a347424607"],["assets/inter-tight-latin-wght-normal-BtNPkl0W.woff2","b0d459179d"],["assets/inter-tight-vietnamese-wght-normal-BWBMeqzC.woff2","34688b168c"],["assets/inter-vietnamese-wght-normal-BnELliOh.woff2","c24b6a9730"],["audio/index.json","bda23d6c0b"],["content/curriculum.json","a4e219e93b"],["content/dictionary.json","07d9bd97e8"],["content/lessons.json","a6ca67d1b0"],["content/topics.json","9ad6a7d187"],["icon-180.png","f0a1e7be45"],["icon-192.png","c5f4fb3fad"],["icon-512.png","2b28409ea5"],["manifest.webmanifest","8e6d100b15"],["offline.json","045a633b99"]], SOUND = {"audio/l1.mp3":"5a03d096c2","audio/l10.mp3":"857e338b3b","audio/l11.mp3":"73fa22ff9c","audio/l12.mp3":"7371e05bcb","audio/l13.mp3":"ab35484cd8","audio/l14.mp3":"b5ca7b3b31","audio/l15.mp3":"07113d99dc","audio/l16.mp3":"f0c31679f1","audio/l17.mp3":"b584fcf588","audio/l18.mp3":"895182bed7","audio/l19.mp3":"69820c1459","audio/l2.mp3":"a2203a0f47","audio/l20.mp3":"4130524333","audio/l21.mp3":"683105f468","audio/l22.mp3":"77cc5c91db","audio/l23.mp3":"1cd922866a","audio/l24.mp3":"e91242b9d7","audio/l25.mp3":"fa5ce151a0","audio/l26.mp3":"547747853f","audio/l27.mp3":"84b1782875","audio/l28.mp3":"7ade4beebc","audio/l29.mp3":"4a0409ba0f","audio/l3.mp3":"cadc29e5ae","audio/l30.mp3":"ae6e9f4d6d","audio/l31.mp3":"5206324987","audio/l32.mp3":"6157f573c1","audio/l33.mp3":"031f71e75e","audio/l34.mp3":"283631ae69","audio/l35.mp3":"0fda9d57ee","audio/l36.mp3":"6841a6fe08","audio/l37.mp3":"e6242f3e05","audio/l38.mp3":"78432a24f5","audio/l39.mp3":"028d3f8967","audio/l4.mp3":"3d95462307","audio/l40.mp3":"fccdecaa11","audio/l41.mp3":"aa24e0ece0","audio/l42.mp3":"622019a604","audio/l43.mp3":"39245d6e9c","audio/l44.mp3":"32adb58883","audio/l45.mp3":"744e51f8fc","audio/l46.mp3":"586a2086b0","audio/l47.mp3":"7e36148ee2","audio/l48.mp3":"9346d2b483","audio/l49.mp3":"a21d245d39","audio/l5.mp3":"684b9ecf9f","audio/l50.mp3":"fb1a811d0c","audio/l51.mp3":"10a953832d","audio/l52.mp3":"b1e72cf4c0","audio/l53.mp3":"44f4bbb667","audio/l54.mp3":"4d9df47f6c","audio/l55.mp3":"5e7b85ed76","audio/l56.mp3":"6adbcb54c0","audio/l57.mp3":"d38f1ce2dc","audio/l58.mp3":"c568023b92","audio/l59.mp3":"3184857f28","audio/l6.mp3":"530a0ecfb5","audio/l60.mp3":"2e11a3b141","audio/l61.mp3":"74d4f4f329","audio/l62.mp3":"9058ac11eb","audio/l63.mp3":"d81b67a6f6","audio/l64.mp3":"49326bbf3f","audio/l65.mp3":"34e59e80af","audio/l66.mp3":"953966cfb3","audio/l67.mp3":"199f9c4af6","audio/l68.mp3":"82bb6acb9d","audio/l69.mp3":"d016a9b320","audio/l7.mp3":"cde459bc88","audio/l70.mp3":"8d718a5083","audio/l71.mp3":"6ab2aa5a1e","audio/l72.mp3":"d1f6630e80","audio/l8.mp3":"32c8187b6b","audio/l9.mp3":"8e09cf1ebc"}
const SHELL = 'mbec-app-' + VERSION, AUDIO = 'mbec-audio', ROOT = registration.scope
const sha = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-1', b))].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 10)

/** Files of one version belong together: a mixed set (a server that is just being updated) is refused, and tried again later. */
async function store(cache, [name, hash]) {
  const r = await fetch(ROOT + name, { cache: 'no-cache' }), body = await r.arrayBuffer()
  const fits = name ? await sha(body) === hash : new TextDecoder().decode(body).includes(MAIN) // some hosts add a line of their own to the start page
  if (!r.ok || !fits) throw new Error('not this version: ' + (name || 'start page'))
  await cache.put(ROOT + name, new Response(body, { headers: { 'content-type': r.headers.get('content-type') ?? '' } }))
}
/** Stores what is missing: everything the first time, later whatever the phone has cleared away. */
let filling = null
const fill = () => filling ??= (async () => {
  const cache = await caches.open(SHELL), there = new Set((await cache.keys()).map(r => r.url)), miss = APP.filter(([name]) => !there.has(ROOT + name))
  const once = f => store(cache, f).catch(() => new Promise(r => setTimeout(r, 1500)).then(() => store(cache, f))) // one bad moment of the connection does not count
  await Promise.all(miss.map(once))
})().finally(() => { filling = null })

addEventListener('install', e => e.waitUntil(fill().then(() => skipWaiting()))) // after a failure the stored files stay, and the next try needs only the rest
addEventListener('activate', e => e.waitUntil((async () => {
  for (const c of await caches.keys()) if (c.startsWith('mbec-app-') && c !== SHELL && (await (await caches.open(c)).keys()).every(r => r.url.startsWith(ROOT))) await caches.delete(c)
  await clients.claim()
})()))
/** The page asks for the missing files and gets the answer when they are there, or could not be fetched. */
addEventListener('message', e => { if (e.data === 'fill') e.waitUntil(fill().then(() => true, () => false).then(ok => e.ports[0]?.postMessage(ok))) })
/** The stored file, or the network if there is none. If the store does not answer within 5 seconds (damaged), whichever comes first. */
const answer = (found, r) => new Promise((ok, no) => {
  const net = () => fetch(r).then(ok, no), late = setTimeout(() => fetch(r).then(ok, () => {}), 5000)
  found.then(hit => { clearTimeout(late); if (hit) ok(hit); else net() }, () => { clearTimeout(late); net() })
})
/** Stored files first, so the app starts at once with a bad connection or none. A new version is fetched in the background and used from the next start. */
addEventListener('fetch', e => {
  const r = e.request, url = r.url.replace(/[?#].*$/, ''), name = url.slice(ROOT.length)
  if (r.method !== 'GET' || !url.startsWith(ROOT) || name.startsWith('api/')) return
  const start = r.mode === 'navigate' && (name === '' || name === 'index.html')
  if (SOUND[name]) return e.respondWith(answer(caches.open(AUDIO).then(c => c.match(url)).then(hit => hit?.headers.get('x-v') === SOUND[name] && hit), new Request(url, { cache: 'no-cache' }))) // never an old recording that no longer fits the text
  const found = caches.open(SHELL).then(c => c.match(start ? ROOT : url))
  if (start) e.waitUntil(found.then(hit => hit || fill()).catch(() => {}))
  e.respondWith(answer(found, r))
})
