(() => {
  "use strict";
  const root = document.documentElement;
  const routes = new Set(["/","/my/","/en/blog/","/blog/","/en/blog/why-i-started-onelife/","/blog/why-i-started-onelife/","/en/blog/simple-rules-digital-life/","/blog/simple-rules-digital-life/","/en/blog/building-a-digital-universe/","/blog/building-a-digital-universe/"]);
  const normalize = p => p.replace(/index\.html$/, "").replace(/\/?$/, "/");
  const key = u => normalize(u.pathname) + u.search;
  const href = u => u.pathname + u.search + u.hash;
  const canRoute = u => u.origin === location.origin && routes.has(normalize(u.pathname));
  let rendered = new URL(location.href), active = null, observer = null, scrollFrame = 0;
  let userNavigated = false, navigationNumber = 0;
  const supported = typeof fetch === "function" && typeof DOMParser === "function" && typeof AbortController === "function" && typeof history.pushState === "function";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const main = () => document.querySelector("#main-content");
  const closeMenu = () => {
    document.querySelector(".site-nav")?.classList.remove("is-open");
    document.querySelector(".menu-toggle")?.setAttribute("aria-expanded","false");
  };
  const saveScroll = () => {
    if (!supported || active || key(new URL(location.href)) !== key(rendered)) return;
    history.replaceState({...history.state, astrolinke:true, scroll:[scrollX,scrollY]}, "", location.href);
  };
  if (supported) {
    history.scrollRestoration = "manual";
    history.replaceState({...history.state,astrolinke:true,scroll:[scrollX,scrollY]},"",location.href);
    addEventListener("scroll", () => { if (!scrollFrame) scrollFrame=requestAnimationFrame(() => {scrollFrame=0;saveScroll();}); },{passive:true});
  }
  function reveal() {
    observer?.disconnect();
    root.classList.remove("motion-ready");
    if (!("IntersectionObserver" in window) || reduced.matches) return;
    const targets = [...document.querySelectorAll(".hero-copy,.hero-media,.section-heading,.card,.gallery-card,.panel,.page-intro,.article figure,.article .sources,.article .next")].filter(el => !el.parentElement.closest(".panel,.card"));
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el=entry.target;
        el.classList.add("in-view");
        observer.unobserve(el);
        setTimeout(() => el.classList.add("settled"),1000);
      });
    },{threshold:0.04});
    targets.forEach(el => {
      el.setAttribute("data-reveal","");
      if(el.matches(".card,.gallery-card"))el.style.setProperty("--reveal-delay",String([...el.parentElement.children].indexOf(el)%3*75)+"ms");
      observer.observe(el);
    });
    root.classList.add("motion-ready");
  }
  function updateHead(next) {
    document.title=next.title;
    root.lang=next.documentElement.lang;
    const selector='meta[name="description"],meta[name="author"],meta[name="robots"],meta[name="twitter:card"],meta[property^="og:"],link[rel="canonical"],link[rel="alternate"][hreflang],script[type="application/ld+json"]';
    document.head.querySelectorAll(selector).forEach(el=>el.remove());
    next.head.querySelectorAll(selector).forEach(el=>document.head.append(document.importNode(el,true)));
    // Google verification, common styles, manifest and loaded JS stay mounted.
  }
  function scrollToDestination(url, position, smooth=false) {
    if (Array.isArray(position)) {window.scrollTo({left:position[0],top:position[1],behavior:"instant"});return;}
    if(url.hash) {
      let id;
      try{id=decodeURIComponent(url.hash.slice(1));}catch{id=url.hash.slice(1);}
      const target=document.getElementById(id);
      if(target){target.scrollIntoView({behavior:smooth&&!reduced.matches?"smooth":"instant",block:"start"});return;}
    }
    window.scrollTo({top:0,left:0,behavior:"instant"});
  }
  function markLoading(on) {
    root.classList.toggle("route-loading",on);
    if(on)main()?.setAttribute("aria-busy","true");else main()?.removeAttribute("aria-busy");
  }
  async function navigate(destination,{replace=false,pop=false,position=null,automatic=false}={}) {
    const url = new URL(destination,location.href);
    if(!automatic)userNavigated=true;
    if(!supported||!canRoute(url)){if(replace)location.replace(url.href);else location.assign(url.href);return;}
    if(!pop)saveScroll();
    const sequence=++navigationNumber;
    active?.abort();active=null;
    closeMenu();
    if(key(url)===key(rendered)) {
      markLoading(false);
      if(!pop)history[replace?"replaceState":"pushState"]({astrolinke:true,scroll:null},"",href(url));
      rendered=url;
      scrollToDestination(url,position,!pop);
      return;
    }
    const controller=new AbortController();active=controller;markLoading(true);
    const timeout=setTimeout(()=>controller.abort("timeout"),10000);
    try{
      const requestURL=new URL(url);requestURL.hash="";
      const response=await fetch(requestURL.href,{signal:controller.signal,cache:"no-cache",credentials:"same-origin"});
      if(!response.ok||!response.headers.get("content-type")?.includes("text/html"))throw Error("Page unavailable");
      const doc=new DOMParser().parseFromString(await response.text(),"text/html");
      if(sequence!==navigationNumber)return;
      const selectors=[".skip-link",".site-header","#main-content",".site-footer"];
      const nodes=selectors.map(s=>[document.querySelector(s),doc.querySelector(s)]);
      if(nodes.some(([a,b])=>!a||!b)||!doc.head.querySelector('link[href="/site-v9.css"]')||!doc.title)throw Error("Incompatible page revision");
      if(!pop)history[replace?"replaceState":"pushState"]({astrolinke:true,scroll:null},"",href(url));
      rendered=url;
      updateHead(doc);
      // Swap page regions, not the document or the persistent background.
      for(const [current,next] of nodes)current.replaceWith(document.importNode(next,true));
      document.body.toggleAttribute("data-language-entry",doc.body.hasAttribute("data-language-entry"));
      root.classList.add("js-ready");
      reveal();
      const content=main();content.setAttribute("tabindex","-1");
      if(!automatic)content.focus({preventScroll:true});
      scrollToDestination(url,position);
      if(!reduced.matches){content.classList.add("route-enter");content.addEventListener("animationend",()=>content.classList.remove("route-enter"),{once:true});}
      document.dispatchEvent(new CustomEvent("astrolinke:navigated",{detail:{url:url.href}}));
    }catch(error){
      if(sequence!==navigationNumber)return;
      // A failed fetch or mismatched release must still allow normal navigation.
      if(pop||replace)location.replace(url.href);else location.assign(url.href);
    }finally{
      clearTimeout(timeout);
      if(sequence===navigationNumber){active=null;markLoading(false);saveScroll();}
    }
  }
  root.classList.add("js-ready");
  const languageKey="astrolinke-language";
  const read=(type,k)=>{try{return window[type].getItem(k);}catch{return null;}};
  const write=(type,k,v)=>{try{window[type].setItem(k,v);}catch{}};
  document.addEventListener("click", event=>{
    const toggle=event.target.closest(".menu-toggle");
    if(toggle){const open=document.querySelector(".site-nav").classList.toggle("is-open");toggle.setAttribute("aria-expanded",String(open));return;}
    const a=event.target.closest("a[href]");
    if(!a)return;
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||a.hasAttribute("download")||(a.target&&a.target!=="_self"))return;
    if(a.dataset.language){userNavigated=true;write("localStorage",languageKey,a.dataset.language);}
    if(a.closest(".site-nav"))closeMenu();
    const url=new URL(a.href,location.href);
    if(!supported||!canRoute(url))return;
    event.preventDefault();
    navigate(url);
  });
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.querySelector(".site-nav.is-open")){closeMenu();document.querySelector(".menu-toggle")?.focus();}});
  const media=matchMedia("(min-width:1051px)");
  if(media.addEventListener)media.addEventListener("change",closeMenu);else media.addListener?.(closeMenu);
  if(supported)addEventListener("popstate",e=>navigate(location.href,{pop:true,position:e.state?.scroll??null}));
  reveal();
  // Country selection is limited to a neutral first homepage visit.
  // Explicit language choices and direct article URLs always take priority.
  if(document.body.dataset.languageEntry==="true"&&location.pathname==="/"&&!location.hash){
    const pick=language=>{if(!userNavigated&&location.pathname==="/"&&language==="my"&&read("localStorage",languageKey)!=="en")navigate("/my/"+location.search,{replace:true,automatic:true});};
    const chosen=read("localStorage",languageKey);
    const fallback=()=>pick((navigator.languages||[navigator.language]).some(x=>/^my(?:-|$)/i.test(x||""))?"my":"en");
    let internal=false;try{internal=!!document.referrer&&new URL(document.referrer).origin===location.origin;}catch{}
    if(chosen==="my"||chosen==="en")pick(chosen);
    else if(!internal){
      const cached=read("sessionStorage",languageKey+"-country");
      if(cached==="MM"||cached==="OTHER")pick(cached==="MM"?"my":"en");
      else if(navigator.globalPrivacyControl===true||navigator.doNotTrack==="1"||!supported)fallback();
      else{
        const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),1800);
        fetch("https://get.geojs.io/v1/ip/country",{signal:controller.signal,credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store"}).then(r=>{if(!r.ok)throw Error("country lookup");return r.text();}).then(t=>{const code=t.trim().toUpperCase();if(!/^[A-Z]{2}$/.test(code)||code==="XX")throw Error("unknown country");write("sessionStorage",languageKey+"-country",code==="MM"?"MM":"OTHER");pick(code==="MM"?"my":"en");}).catch(fallback).finally(()=>clearTimeout(timer));
      }
    }
  }
  if("serviceWorker" in navigator&&location.protocol==="https:")addEventListener("load",()=>navigator.serviceWorker.register("/sw.js",{updateViaCache:"none"}).catch(()=>{}));
})();