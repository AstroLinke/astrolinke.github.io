const CACHE_NAME = "astrolinke-v8";
const PRECACHE = ["/","/my/","/en/blog/","/blog/","/en/blog/why-i-started-onelife/","/blog/why-i-started-onelife/","/en/blog/simple-rules-digital-life/","/blog/simple-rules-digital-life/","/en/blog/building-a-digital-universe/","/blog/building-a-digital-universe/","/site-v8.css","/site-v8.js","/language.js","/manifest.webmanifest","/icons/icon-192.png","/icons/icon-512.png","/icons/apple-touch-icon.png","/blog/images/ocean.svg","/blog/images/timeline.svg","/blog/images/site.svg","/blog/images/copy.svg","/blog/images/mutation.svg","/blog/images/modes.svg"];
const KNOWN = new Set(PRECACHE.map(p=>new URL(p,self.location.origin).href));
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(PRECACHE.map(p=>new Request(p,{cache:"reload"})))).then(()=>self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("astrolinke-")&&k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request=event.request, url=new URL(request.url);
  if(request.method!=="GET"||url.origin!==self.location.origin)return;
  if(request.mode!=="navigate"&&!KNOWN.has(url.href))return;
  // Online always checks the current deployed revision. Offline only returns
  // the requested page or asset, never the homepage for a different URL.
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE_NAME);
    try {
      const response=await fetch(request,{cache:"no-cache"});
      if(response.ok&&KNOWN.has(url.href))await cache.put(request,response.clone());
      return response;
    } catch {
      return (await cache.match(request))||Response.error();
    }
  })());
});
