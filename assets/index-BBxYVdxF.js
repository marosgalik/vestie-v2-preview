(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[],t=()=>{};function n(t,n){let r=[],i=t.replace(/:(\w+)/g,(e,t)=>(r.push(t),`([^/]+)`));e.push({regex:RegExp(`^${i}$`),keys:r,screen:n})}function r(){let[e,t=``]=(location.hash.slice(1)||`/`).split(`?`);return{path:e,query:Object.fromEntries(new URLSearchParams(t))}}function i(e){try{return decodeURIComponent(e)}catch{return null}}function a(t){for(let n of e){let e=n.regex.exec(t);if(!e)continue;let r=n.keys.map((t,n)=>i(e[n+1]));return r.includes(null)?null:{screen:n.screen,params:Object.fromEntries(n.keys.map((e,t)=>[e,r[t]]))}}return null}function o(e,{replace:n=!1}={}){let r=history.state?.index??0;n?history.replaceState({index:r},``,`#${e}`):history.pushState({index:r+1},``,`#${e}`),t()}function s(e){history.replaceState(history.state,``,`#${e}`)}function c(e){(history.state?.index??0)>0?history.back():o(e,{replace:!0})}function l(e){t=e,window.addEventListener(`popstate`,()=>e()),e()}var u;(function(e){e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`})(u||={});var d=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},f=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,p=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?f(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),f=s(e),p,m=async()=>(!p&&c in a?p=p=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!p&&`web`in a&&(p=p=typeof a.web==`function`?await a.web():a.web),p),h=(t,r)=>{if(f){let i=f?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new d(`"${e}" plugin is not implemented on ${c}`,u.Unimplemented)},g=t=>{let n,r=(...r)=>{let i=m().then(i=>{let a=h(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new d(`"${e}.${t}()" is not implemented on ${c}`,u.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},_=g(`addListener`),v=g(`removeListener`),y=(e,t)=>{let n=_({eventName:e},t),r=async()=>{let r=await n;v({eventName:e,callbackId:r},t)},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},b=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return f?y:_;case`removeListener`:return v;default:return g(t)}}});return r[e]=b,l.set(e,{name:e,proxy:b,platforms:new Set([...Object.keys(a),...f?[c]:[]])}),b},n.Exception=d,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},m=(e=>e.Capacitor=p(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),h=m.registerPlugin,g=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];n||=[],n.push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new m.Exception(e,u.Unimplemented)}unavailable(e=`not available`){return new m.Exception(e,u.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},_=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),v=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),y=class extends g{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=v(n).trim(),r=v(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=_(e.key),n=_(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};h(`CapacitorCookies`,{web:()=>new y});var b=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),x=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},S=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,C=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=x(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},w=class extends g{async request(e){let t=C(e,e.webFetchExtra),n=S(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{};a.includes(`application/json`)&&(o=`json`);let s,c;switch(o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await b(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};h(`CapacitorHttp`,{web:()=>new w});var T;(function(e){e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`})(T||={});var E;(function(e){e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`})(E||={});var ee=class extends g{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};h(`SystemBars`,{web:()=>new ee});var te=`modulepreload`,ne=function(e,t){return new URL(e,t).href},re={},ie=function(e){return e.pathname.endsWith(`.css`)},ae=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},D=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=ne(t,n);let r=s(t),i=ie(r);return ae(re,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:te,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{t.addEventListener(`load`,e),t.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${r}`)))})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},oe=h(`Preferences`,{web:()=>D(()=>import(`./web-BSpdL0_J.js`).then(e=>new e.PreferencesWeb),[],import.meta.url)}),se=new TextEncoder,ce=new TextDecoder,le=6e5;function ue(e){let t=new Uint8Array(e),n=``;for(let e=0;e<t.length;e+=32768)n+=String.fromCharCode(...t.subarray(e,e+32768));return btoa(n)}var de=e=>Uint8Array.from(atob(e),e=>e.charCodeAt(0)),fe=e=>crypto.getRandomValues(new Uint8Array(e)),pe=()=>ue(fe(16));async function me(e,t,n=le){let r=typeof e==`string`?se.encode(e):e,i=await crypto.subtle.importKey(`raw`,r,`PBKDF2`,!1,[`deriveKey`]);return crypto.subtle.deriveKey({name:`PBKDF2`,salt:de(t),iterations:n,hash:`SHA-256`},i,{name:`AES-GCM`,length:256},!1,[`wrapKey`,`unwrapKey`])}var he=e=>crypto.subtle.importKey(`raw`,e,{name:`AES-GCM`},!1,[`wrapKey`,`unwrapKey`]),ge=()=>crypto.subtle.generateKey({name:`AES-GCM`,length:256},!0,[`encrypt`,`decrypt`]),_e=async e=>ue(await crypto.subtle.exportKey(`raw`,e)),ve=e=>crypto.subtle.importKey(`raw`,de(e),{name:`AES-GCM`,length:256},!0,[`encrypt`,`decrypt`]);async function ye(e,t){let n=fe(12),r=await crypto.subtle.wrapKey(`raw`,e,t,{name:`AES-GCM`,iv:n});return{iv:ue(n),key:ue(r)}}function be(e,t){return crypto.subtle.unwrapKey(`raw`,de(e.key),t,{name:`AES-GCM`,iv:de(e.iv)},{name:`AES-GCM`,length:256},!0,[`encrypt`,`decrypt`])}async function xe(e,t){let n=fe(12),r=await crypto.subtle.encrypt({name:`AES-GCM`,iv:n},t,se.encode(e));return{enc:1,iv:ue(n),data:ue(r)}}var Se=(e,t)=>xe(JSON.stringify(e),t);async function Ce(e,t){let n=await crypto.subtle.decrypt({name:`AES-GCM`,iv:de(e.iv)},t,de(e.data));return JSON.parse(ce.decode(n))}async function we(e,t,n){let r=await crypto.subtle.importKey(`raw`,se.encode(e),`PBKDF2`,!1,[`deriveKey`]);return crypto.subtle.deriveKey({name:`PBKDF2`,salt:de(t),iterations:n,hash:`SHA-256`},r,{name:`AES-GCM`,length:256},!1,[`encrypt`,`decrypt`])}async function Te(e,t){let n=pe(),r=await we(t,n,le);return{kdf:{name:`PBKDF2-SHA-256`,salt:n,iterations:le},cipher:{name:`AES-256-GCM`,...await Se(e,r)}}}async function Ee({kdf:e,cipher:t},n){return Ce(t,await we(n,e.salt,e.iterations))}var De=`support@vestibularnamigrena.sk`,Oe={facebook:`https://www.facebook.com/groups/3261623930593764`,instagram:`https://www.instagram.com/vestibularnamigrena/`,discord:`https://discord.gg/AMz5vd5HRr`,web:`https://www.vestibularnamigrena.sk/`},ke=3e4,Ae=36e5;function je(e){let t=e-5;return t>=0?Math.min(ke*2**t,Ae):0}function Me(e,t,n){let r=(e?.failed??0)+1,i=je(r);return{failed:r,block:i?{boot:t.boot,until:t.now+i,ms:i}:null,blockedUntil:i?n+i:0,lastAttemptAt:n}}function Ne(e,t,n){if(!e)return{left:0,next:null};let r=e.block?0:(e.blockedUntil??0)-n,i=e.block??(r>0?{boot:t.boot,until:t.now+r,ms:r}:null);if(!i)return{left:0,next:null};let{lastAttemptAt:a}=e;(i.boot!==t.boot||t.boot===null&&n<(a??0))&&(i={boot:t.boot,until:t.now+i.ms,ms:i.ms},a=n);let o=Math.max(i.until-t.now,0),s=o?{block:i,blockedUntil:n+o,lastAttemptAt:a}:{block:null,blockedUntil:0,lastAttemptAt:a};return{left:o,next:s.block?.until!==e.block?.until||s.block?.boot!==e.block?.boot||Math.abs(s.blockedUntil-(e.blockedUntil??0))>2e3?s:null}}var Pe=(e,t)=>!(e>0&&e<=t&&t-e<6048e5),Fe=h(`App`,{web:()=>D(()=>import(`./web-DodysR3v.js`).then(e=>new e.AppWeb),[],import.meta.url)}),Ie=h(`Browser`,{web:()=>D(()=>import(`./web-D7iqAxz-.js`).then(e=>new e.BrowserWeb),[],import.meta.url)});function Le(e){e.CapacitorUtils.Synapse=new Proxy({},{get(t,n){return new Proxy({},{get(t,r){return(t,i,a)=>{let o=e.Capacitor.Plugins[n];o===void 0?a(Error(`Capacitor plugin ${n} not found`)):typeof o[r]==`function`?(async()=>{try{i(await o[r](t))}catch(e){a(e)}})():a(Error(`Method ${r} not found in Capacitor plugin ${n}`))}}})}})}function Re(e){e.CapacitorUtils.Synapse=new Proxy({},{get(t,n){return e.cordova.plugins[n]}})}function ze(e=!1){typeof window>`u`||(window.CapacitorUtils=window.CapacitorUtils||{},window.Capacitor!==void 0&&!e?Le(window):window.cordova!==void 0&&Re(window))}var Be;(function(e){e.Documents=`DOCUMENTS`,e.Data=`DATA`,e.Library=`LIBRARY`,e.Cache=`CACHE`,e.External=`EXTERNAL`,e.ExternalStorage=`EXTERNAL_STORAGE`,e.ExternalCache=`EXTERNAL_CACHE`,e.LibraryNoCloud=`LIBRARY_NO_CLOUD`,e.Temporary=`TEMPORARY`})(Be||={});var Ve;(function(e){e.UTF8=`utf8`,e.ASCII=`ascii`,e.UTF16=`utf16`})(Ve||={});var He=h(`Filesystem`,{web:()=>D(()=>import(`./web-Ce6DjZwV.js`).then(e=>new e.FilesystemWeb),[],import.meta.url)});ze();var Ue=h(`PrivacyScreen`,{web:()=>D(()=>import(`./web-CuWXBIfc-g0n9MUr5.js`).then(e=>new e.PrivacyScreenWeb),[],import.meta.url)}),We=h(`Share`,{web:()=>D(()=>import(`./web-Ca2s4edZ.js`).then(e=>new e.ShareWeb),[],import.meta.url)}),Ge=()=>m.isNativePlatform(),Ke=()=>m.getPlatform()===`ios`,qe=()=>m.getPlatform()===`android`;async function Je(){if(!Ge())return`0.1.0`;let{version:e,build:t}=await Fe.getInfo();return`${e} (${t})`}async function Ye(){if(!Ke())return null;try{let{system:e,model:t}=await et.info();return{system:e,device:t}}catch{return null}}var Xe=h(`VestiePrint`),Ze=h(`VestieLocation`),Qe=h(`VestieKeystore`),$e=h(`VestieBiometric`),et=h(`VestieDevice`),tt=h(`VestieScreen`),nt=h(`VestieEpisode`),rt=()=>Ke(),it=e=>nt.sync(e);async function at(){let{items:e}=await nt.pending();return Array.isArray(e)?e:[]}var ot=e=>nt.remove({ids:e});function st(e){rt()&&nt.addListener(`pending`,e)}async function ct(){if(Ke())try{await nt.whenUnlocked()}catch(e){console.error(`[native] Stav zámku telefónu sa nepodarilo zistiť`,e)}}var lt=h(`VestieStore`),ut=`vestie-`,dt=`share`,ft=()=>Ge(),pt=`vestie-pin`;async function mt(e,{create:t=!1,alias:n=pt}={}){try{return await Qe.mac({data:e,create:t,alias:n})}catch(e){if(e?.code===`RATE`){let t=Number(e?.data?.retryAfter);throw Object.assign(Error(`keystore`),{code:`rate`,retryAfter:Number.isFinite(t)?t:3e4})}throw Object.assign(Error(`keystore`),{code:e?.code===`MISSING`?`missing`:`unavailable`})}}var ht=`vestie-device`;async function gt(e,{create:t=!1}={}){try{return await Qe.deviceMac({data:e,create:t})}catch(e){throw Object.assign(Error(`keystore`),{code:e?.code===`MISSING`?`missing`:`unavailable`})}}async function _t(){try{return(await Qe.info()).alias??null}catch{return null}}async function vt(e=pt){try{return(await Qe.hasKey({alias:e})).hasKey}catch{return null}}async function yt(){if(!ft())return null;try{let{elapsed:e,boot:t}=await Qe.clock();return Number.isFinite(e)&&Number.isFinite(t)?{boot:t,now:e}:null}catch{return null}}async function bt(e){if(ft())try{await Qe.remove(e?{alias:e}:{})}catch(e){console.error(`[native] Kľúč v Keystore sa nepodarilo zmazať`,e)}}async function xt(){if(!qe())return`unsupported`;try{return(await $e.status()).status}catch{return`unsupported`}}async function St(e,{create:t=!1}={}){return(await $e.seal({secret:e,create:t})).box}async function Ct(e,{title:t,cancel:n}){try{return(await $e.open({box:e,title:t,cancel:n})).secret}catch(e){let t=String(e?.code??``).toLowerCase();throw Object.assign(Error(`biometric`),{code:[`canceled`,`lockout`,`invalidated`].includes(t)?t:`unavailable`})}}async function wt(){qe()&&await $e.remove().catch(e=>console.error(`[native] Kľúč na odtlačok sa nepodarilo zmazať`,e))}var Tt=0;function Et(){if(!qe())return()=>{};let e=e=>tt.hideOverlays({hide:e}).catch(e=>console.error(`[native] Ochrana PIN-u`,e));Tt++===0&&e(!0);let t=!1;return()=>{t||(t=!0,--Tt===0&&e(!1))}}var Dt=()=>Ge();async function Ot({ask:e=!0}={}){try{return await Ze.getCurrentPosition({ask:e})}catch(e){throw Error(e?.code===`DENIED`?`denied`:`unavailable`)}}function kt(e){return Ie.open({url:e})}async function At(e){Ge()?await Xe.print({name:e}):window.print()}async function jt(e,t){let{uri:n}=await He.writeFile({path:`${dt}/${ut}${e}`,data:t,directory:Be.Cache,encoding:Ve.UTF8,recursive:!0});try{return await We.share({files:[n]}),!0}catch{return!1}}async function Mt(e,t,n=`application/json`){if(Ge())return jt(e,t);let r=URL.createObjectURL(new Blob([t],{type:n})),i=document.createElement(`a`);return i.href=r,i.download=`${ut}${e}`,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),1e3),!0}async function Nt(){if(Ge())for(let e of[dt,``]){let t;try{({files:t}=await He.readdir({path:e,directory:Be.Cache}))}catch{continue}try{let n=t.filter(e=>e.name.startsWith(ut));await Promise.all(n.map(t=>He.deleteFile({path:e?`${e}/${t.name}`:t.name,directory:Be.Cache})))}catch(e){console.error(`[native] Dočasné súbory sa nepodarilo vymazať`,e)}}}function Pt(e){return new Promise(t=>{let n=document.createElement(`input`);n.type=`file`,n.accept=e,n.addEventListener(`change`,()=>t(n.files[0]??null),{once:!0}),n.addEventListener(`cancel`,()=>t(null),{once:!0}),n.click()})}async function Ft(e){if(Ge()){e=!1;try{e?await Ue.enable():await Ue.disable()}catch(e){console.error(`[native] Ochranu obrazovky sa nepodarilo nastaviť`,e)}}}var It=`vm2:data`,O=`vm2:lock`,Lt=`vm2:device`,k=null,Rt=null,zt=!1,Bt=!1,Vt=0,Ht=Promise.resolve(),Ut=new WeakMap;function Wt(e){let t=Ht.then(e);return Ht=t.catch(()=>{}),t}var Gt=()=>Ke()?lt:oe,Kt=new Map,qt=new Map,Jt=new Map,Yt=0,Xt=null,Zt=!1,Qt=!1,$t=new Set,en=()=>Qt;function tn(e){return $t.add(e),()=>$t.delete(e)}function nn(e,t,n){t||console.error(`[storage] Dáta sa nepodarilo uložiť`,n);let r=!t||e!==It&&Qt;r!==Qt&&(Qt=r,$t.forEach(e=>e(r)))}function rn(e){return Ge()?Kt.get(e)??null:localStorage.getItem(e)}function an(e,t){if(!Ge())try{return t===null?localStorage.removeItem(e):localStorage.setItem(e,t),nn(e,!0),Promise.resolve(!0)}catch(t){return nn(e,!1,t),Promise.resolve(!1)}let n=++Yt;return Jt.set(e,n),t===null?Kt.delete(e):Kt.set(e,t),(t===null?Gt().remove({key:e}):Gt().set({key:e,value:t})).then(()=>(qt.set(e,t),nn(e,!0),!0),t=>{if(Jt.get(e)===n){let t=qt.get(e)??null;t===null?Kt.delete(e):Kt.set(e,t)}return nn(e,!1,t),!1})}var on=e=>an(e,null);async function sn(){if(Ge())for(let e of[It,O,Lt]){let{value:t}=await Gt().get({key:e}),n=t===null?localStorage.getItem(e):null;n!==null&&(await Gt().set({key:e,value:n}),localStorage.removeItem(e));let r=t??n;qt.set(e,r),r!==null&&Kt.set(e,r)}Xt=A(O)?.alias??null,await Ft(un())}function A(e){try{let t=rn(e);return t?JSON.parse(t):null}catch(e){return console.error(`[storage] Dáta sa nepodarilo načítať`,e),null}}function cn(e,t){try{return an(e,JSON.stringify(t))}catch(t){return nn(e,!1,t),Promise.resolve(!1)}}function ln(){Zt=!0}var un=()=>!!A(O),dn=()=>!un()||!!k,fn=()=>A(O)?.language??null,pn=()=>A(O)?.theme??null;function mn({language:e,theme:t}){let n=A(O);n&&cn(O,{...n,...e?{language:e}:{},...t?{theme:t}:{}})}var hn=()=>A(O)?.blockedUntil??0;async function gn(){return await yt()??{boot:null,now:Date.now()}}function _n(e){let t=A(O),{left:n,next:r}=Ne(t,e,Date.now());return r&&cn(O,{...t,...r}),n}async function vn(){let e=A(O);if(!e?.block&&!(e?.blockedUntil>0))return 0;let t=_n(await gn());return t?Date.now()+t:0}function yn(e){let t=A(O),n=Me(t,e,Date.now());return cn(O,{...t,...n}),{failed:n.failed,blockedUntil:n.blockedUntil,remaining:Math.max(5-n.failed,0)}}var bn={failed:0,block:null,blockedUntil:0},xn=class extends Error{constructor(e,t={}){super(e),this.code=e,Object.assign(this,t)}},Sn=new TextEncoder,Cn=e=>new xn(`blocked`,{blockedUntil:Date.now()+(e.retryAfter??3e4)});async function wn(e,t,{bound:n,alias:r=pt,create:i=!1}){if(!n)return{secret:e,alias:null};let a=await mt(ue(Sn.encode(`${t}:${e}`)),{create:i,alias:r});return{secret:de(a.mac),alias:a.alias??r}}async function Tn(e,t){for(let n=1;;n+=1)try{return await wn(e,t,{bound:!0,create:!0})}catch(e){if(e?.code===`rate`)throw Cn(e);if(n>=2)throw console.error(`[storage] Keystore nie je dostupný, PIN sa nenastaví`,e),new xn(`keystore`);await new Promise(e=>setTimeout(e,500))}}async function En(e){let t=pe(),n=ft(),{secret:r,alias:i}=n?await Tn(e,t):{secret:e,alias:null};return{meta:{v:n?2:1,ks:n,...i?{alias:i}:{},salt:t,iterations:le},pinKey:await me(r,t)}}async function Dn(e){if(!A(O))throw new xn(`wrong`);let t=_n(await gn());if(t>0)throw new xn(`blocked`,{blockedUntil:Date.now()+t});let n=A(O),r;try{({secret:r}=await wn(e,n.salt,{bound:n.ks,alias:n.alias??`vestie-pin`}))}catch(e){throw e?.code===`rate`?Cn(e):new xn(e?.code===`missing`?`moved`:`device`)}try{let e=await me(r,n.salt,n.iterations),t=await be(n.wrapped,e),i=n.prev?await be(n.prev,e).catch(()=>null):null;return cn(O,{...A(O),...bn,lastAttemptAt:Date.now(),pinAt:Date.now()}),{key:t,prevKey:i,meta:n}}catch{throw new xn(`wrong`,yn(await gn()))}}function On(e){let t=e;for(;Ut.has(t);)t=Ut.get(t);return t}async function kn(e,t){try{return{data:await Ce(e,t),used:t}}catch(t){if(!Rt)throw t;return{data:await Ce(e,Rt),used:Rt}}}function An(e){let t=k;return t?Wt(async()=>{let n=A(It),{data:r,used:i}=n?.enc?await kn(n,t):{data:n,used:t},a=await ge(),{meta:o,pinKey:s}=await En(e),c={...A(O),...o,...bn,pinAt:Date.now()};delete c.prev,c.bio&&(c.bio=await Hn(a).catch(()=>null),c.bio||delete c.bio),o.alias||delete c.alias;let l=await ye(a,s),u=await ye(i,s),d=r==null?null:await Se(r,a);if(!await cn(O,{...c,wrapped:l,prev:u}))throw new xn(`storage`);Ut.set(t,a),k===t&&(k=a),Rt=i,(!d||await cn(It,d))&&(Rt=null,await cn(O,{...c,wrapped:l}))}):Promise.resolve()}async function jn(e){try{await An(e)}catch(e){console.error(`[storage] PIN sa nepodarilo naviazať na telefón`,e)}}async function Mn(e,t){if(!ft())return;let n=t.alias??`vestie-pin`,r=t.ks?await _t():null;!t.ks||r&&r!==n?await jn(e):n!==`vestie-pin`&&Xt===n&&!zt&&(zt=!0,await bt(pt))}async function Nn(){let e=A(O);return!e?.ks||!ft()?!1:await vt(e.alias??`vestie-pin`)===!1}async function Pn(e,{create:t=!1}={}){let{mac:n}=await gt(ue(Sn.encode(`device:${e}`)),{create:t});return he(de(n))}async function Fn(e){let t=pe();return{v:1,alias:ht,salt:t,wrapped:await ye(e,await Pn(t,{create:!0}))}}async function In(e){let t;try{t=await Pn(e.salt)}catch(e){throw Object.assign(Error(`device`,{cause:e}),{code:e?.code===`missing`?`moved`:`device`})}try{return await be(e.wrapped,t)}catch(e){throw Rn(null,e)}}async function Ln(e){if(Bt)return!1;let t=await ge(),n;try{n=await Fn(t)}catch(e){return Bt=!0,console.error(`[storage] Kľúč telefónu sa nepodarilo vytvoriť, údaje sa uložia nešifrované`,e),!1}return!e()||!await cn(Lt,n)?!1:(k=t,!0)}var Rn=(e=null,t)=>Object.assign(Error(`damaged`,{cause:t}),{code:`damaged`,raw:e});async function zn(){if(un())return null;let e=rn(It),t=null;try{t=e?JSON.parse(e):null}catch(t){throw Rn(e,t)}if(t?.enc){let e=A(Lt);if(!e)throw Rn(null);let n=await In(e),r;try{r=await Ce(t,n)}catch(e){throw Rn(null,e)}return k=n,r}return A(Lt)&&on(Lt),t!=null&&ft()&&Bn(t),t}function Bn(e){if(Zt||un()&&!k)return;let t=JSON.stringify(e),n=k,r=Vt,i=()=>r===Vt,a=async e=>{let n=await xe(t,e);return i()&&cn(It,n)};Wt(async()=>{if(i()){if(un()){let e=On(n??k);e&&await a(e)&&(Rt=null)}else ft()?A(Lt)?k&&await a(On(k)):await Ln(i)?await a(k):i()&&await an(It,t):await an(It,t)}}).catch(e=>console.error(`[storage] Dáta sa nepodarilo zašifrovať`,e))}async function Vn(e){let{key:t,prevKey:n,meta:r}=await Dn(e),i=rn(It),a=null;try{a=i?JSON.parse(i):null}catch(e){throw Rn(null,e)}let o=a,s=!1;if(a?.enc)try{o=await Ce(a,t)}catch(e){if(!n)throw Rn(null,e);o=await Ce(a,n).catch(e=>{throw Rn(null,e)}),s=!0}k=t;let c=!0;if((s||a!=null&&!a.enc)&&(c=await Wt(async()=>cn(It,await Se(o,On(t))))),Rt=s&&!c?n:null,r.prev&&c){let e=A(O);delete e.prev,cn(O,e)}return c&&A(Lt)&&on(Lt),await Mn(e,r),o}var Hn=async(e,t)=>St(await _e(e),t),Un=()=>!!A(O)?.bio,Wn=()=>Pe(A(O)?.pinAt,Date.now());function Gn(){return Wt(async()=>{if(!k||!A(O))return!1;try{let e=await Hn(k,{create:!0});return!!await cn(O,{...A(O),bio:e})}catch(e){return console.error(`[storage] Odtlačok prsta sa nepodarilo zapnúť`,e),!1}})}function Kn(){return Wt(async()=>{let e=A(O);e?.bio&&(delete e.bio,await cn(O,e)),await wt()})}async function qn(e){let t=A(O)?.bio,n=e=>Object.assign(Error(`pin`,{cause:e}),{code:`pin`});if(!t||Wn())throw n();let r=Vt,i;try{i=await Ct(t,e)}catch(e){throw e.code===`invalidated`&&await Kn(),e}if(r!==Vt||k)throw Object.assign(Error(`canceled`),{code:`canceled`});let a,o;try{a=await ve(i);let e=JSON.parse(rn(It));if(!e?.enc)throw Error(`nešifrované`);o=await Ce(e,a)}catch(e){throw n(e)}if(r!==Vt||k)throw Object.assign(Error(`canceled`),{code:`canceled`});return k=a,Rt=null,o}async function Jn(e){return await Dn(e),!0}async function Yn(e,t,{language:n,theme:r}={}){let i=await ge(),{meta:a,pinKey:o}=await En(e),s=await ye(i,o),c=await Se(t,i);await Wt(async()=>{let e=A(Lt)?k:null,t=e?await ye(e,o):null,l={...a,wrapped:s,language:n,theme:r,...bn,pinAt:Date.now()},u=cn(O,t?{...l,prev:t}:l);k=i,e&&Ut.set(e,i);let d=async()=>{k=e,e&&Ut.delete(e)};if(!await u)throw await d(),new xn(`storage`);if(!await cn(It,c))throw await d(),await on(O),new xn(`storage`);t&&await cn(O,l),e&&await on(Lt)}),await Ft(!0)}async function Xn(e){A(O)&&k&&await An(e)}async function Zn(e){await Wt(async()=>{let t=k,n=ft()&&t?await Fn(t).catch(()=>null):null;if(n){if(!await cn(Lt,n))throw new xn(`storage`);if(!await cn(It,await Se(e,t))||!await on(O))throw await on(Lt),new xn(`storage`);Rt=null,await wt(),await bt()}else{if(!await cn(It,e))throw new xn(`storage`);if(!await on(O))throw t&&await cn(It,await Se(e,t)),new xn(`storage`);k=null,Rt=null,await wt(),await bt()}}),await Ft(!1)}function Qn(){k=null,Rt=null}function $n(){k=null,Rt=null,Vt+=1;let e=Promise.all([on(It),on(O),on(Lt)]);return Ft(!1),Promise.all([e,Wt(()=>Promise.all([wt(),bt(),bt(ht)]))])}var er=e=>String(e).padStart(2,`0`);function j(e=new Date){let t=new Date(e);return`${t.getFullYear()}-${er(t.getMonth()+1)}-${er(t.getDate())}`}function M(e){let[t,n,r]=e.split(`-`).map(Number);return new Date(t,n-1,r)}function tr(e=new Date){let t=new Date(e);return`${er(t.getHours())}:${er(t.getMinutes())}`}function nr(e,t=`12:00`){let n=M(e),[r,i]=t.split(`:`).map(Number);return n.setHours(r||0,i||0,0,0),n.toISOString()}function N(e,t){let n=new Date(e);return n.setDate(n.getDate()+t),n}var rr=(e,t)=>j(e)===j(t),ir=e=>rr(e,new Date),ar=(e=new Date)=>j(e).slice(0,7);function or(e){let[t,n]=e.split(`-`).map(Number);return new Date(t,n-1,1)}function sr(e,t){let n=or(e);return n.setMonth(n.getMonth()+t),ar(n)}function cr(e,t){let n=[];for(let r=M(e);j(r)<=t;r=N(r,1))n.push(j(r));return n}var lr=1;function ur(){return{schemaVersion:lr,settings:{language:null,onboardingCompletedAt:null,name:``,nameSetAt:null,goals:[],condition:null,cycleTracking:null,reminder:{enabled:!1,time:`20:00`},theme:`system`,consent:null,autoLockMinutes:1,plus:{active:!1,plan:null,startedAt:null,trialEndsAt:null,simulated:!1,storeLinked:!1,orderId:null,confirmation:null,verifiedAt:null},plusPreviewOff:!1,weather:{enabled:!1,source:null,lat:null,lon:null,placeLabel:``,consentAt:null,updatedAt:null},health:{connected:!1,provider:null,types:[],consentAt:null,lastSyncAt:null},forecast:{enabled:!1,notify:!0,time:`19:00`,alerts:[`pressure_drop`]},backup:{lastAt:null,remind:!0,snoozedUntil:null},lockScreen:{liveActivity:!0,keys:null}},medications:[],medicationIntakes:[],episodes:[],symptomLogs:[],sleepLogs:[],cycleEntries:[],customSymptoms:[],customTriggers:[],weatherDays:[],healthDays:[]}}var dr=e=>!!e&&typeof e==`object`&&!Array.isArray(e),fr=(e,t={})=>dr(e)?e:t,pr=(e,t=[])=>Array.isArray(e)?e:t,mr=[`symptoms`,`vertigoTypes`,`triggers`,`medicationIntakeIds`,`relief`,`impact`],hr=[`reminder`,`plus`,`weather`,`health`,`forecast`,`backup`,`lockScreen`];function gr(e){let t=ur();if(e==null)return t;if(!dr(e))throw Error(`Uložené údaje nemajú očakávaný tvar`);let n={...t,...e,schemaVersion:lr,settings:{...t.settings,...fr(e.settings)}};for(let e of Object.keys(t))Array.isArray(t[e])&&(n[e]=pr(n[e]).filter(dr));for(let e of hr)n.settings[e]={...t.settings[e],...fr(n.settings[e])};n.settings.goals=pr(n.settings.goals),dr(n.settings.consent)||(n.settings.consent=null),n.settings.forecast.alerts=pr(n.settings.forecast.alerts,t.settings.forecast.alerts);for(let e of n.episodes)for(let t of mr)t in e&&!Array.isArray(e[t])&&(e[t]=[]);for(let e of n.symptomLogs)e.symptoms=pr(e.symptoms).filter(dr);let r=e=>typeof e.key==`string`&&typeof e.label==`string`;n.customSymptoms=n.customSymptoms.filter(r),n.customTriggers=n.customTriggers.filter(r),n.weatherDays=n.weatherDays.filter(e=>e.source!==`demo`),n.healthDays=n.healthDays.filter(e=>!String(e.id).startsWith(`demo-`)),n.settings.weather.source===`demo`&&(n.settings.weather=t.settings.weather),n.settings.health.simulated&&(n.settings.health=t.settings.health),n.healthDays=n.healthDays.map(({restingHr:e,...t})=>t),n.settings.health={...n.settings.health,types:pr(n.settings.health.types).filter(e=>e!==`restingHr`)},n.settings.forecast={...t.settings.forecast,...n.settings.forecast},_r(n),Yi(n);let{plus:i}=n.settings;return i.active&&!i.simulated&&!i.verifiedAt&&(n.settings.plus={...i,verifiedAt:I()}),n}function _r(e){for(let t of e.episodes){if(!t.triggers?.includes(`other`)&&!(`triggerOther`in t))continue;let n=String(t.triggerOther??``).trim().slice(0,Qr),r=(t.triggers??[]).filter(e=>e!==`other`);if(t.triggers?.includes(`other`)&&n){let t=e.customTriggers.find(e=>e.label.toLocaleLowerCase()===n.toLocaleLowerCase());t||(t={key:`custom:${Sr()}`,label:n,createdAt:I()},e.customTriggers.push(t)),r=[...new Set([...r,t.key])]}t.triggers=r,delete t.triggerOther}}var P=ur();function vr(e){P=gr(e),e&&Ji(e)&&F()}function yr(){br+=1,P=ur()}var br=0,xr=()=>br;function F(){Bn(P)}var Sr=()=>globalThis.crypto?.randomUUID?.()??`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`,I=()=>new Date().toISOString();function Cr(e){let t=I();return{id:Sr(),createdAt:t,updatedAt:t,...e}}var wr=e=>(t,n)=>n[e].localeCompare(t[e]),L=()=>P.settings;function Tr(e){P.settings={...P.settings,...e},F()}var Er=()=>!!P.settings.onboardingCompletedAt;function Dr(){Tr({onboardingCompletedAt:I()})}var Or=()=>P.medications,kr=e=>P.medications.find(t=>t.id===e)??null;function Ar({name:e=``,type:t,dose:n=``,frequency:r=``,note:i=``,startDate:a=null,endDate:o=null}){return{name:String(e).trim(),type:t===`acute`?`acute`:`preventive`,dose:String(n).trim(),frequency:String(r).trim(),note:String(i).trim(),startDate:a||null,endDate:o||null}}function jr(e){let t=Cr(Ar(e));return P.medications.push(t),F(),t}function Mr(e,t){let n=kr(e);return n?(Object.assign(n,Ar({...n,...t}),{updatedAt:I()}),F(),n):null}function Nr(e){let t={medication:kr(e),intakes:P.medicationIntakes.filter(t=>t.medicationId===e)};return P.medications=P.medications.filter(t=>t.id!==e),P.medicationIntakes=P.medicationIntakes.filter(t=>t.medicationId!==e),F(),t}function Pr(e){e?.medication&&!kr(e.medication.id)&&(P.medications.push(e.medication),P.medicationIntakes.push(...e.intakes),F())}function Fr(e){return P.medicationIntakes.filter(t=>!e||t.medicationId===e).sort(wr(`takenAt`))}var Ir=e=>P.medicationIntakes.find(t=>t.id===e)??null;function Lr(e){return P.episodes.find(t=>t.startedAt<=e&&(!t.endedAt||t.endedAt>=e))??null}function Rr({medicationId:e,takenAt:t,dose:n=``,effect:r=null,note:i=``}){return{medicationId:e,takenAt:t,dose:String(n).trim(),effect:r||null,note:String(i).trim(),episodeId:Lr(t)?.id??null}}function zr(e){let t=Cr(Rr(e));return P.medicationIntakes.push(t),F(),t}function Br(e,t){let n=Ir(e);return n?(Object.assign(n,Rr({...n,...t}),{updatedAt:I()}),F(),n):null}function Vr(e){let t=Ir(e);return P.medicationIntakes=P.medicationIntakes.filter(t=>t.id!==e),F(),t}function Hr(e){e&&!Ir(e.id)&&(P.medicationIntakes.push(e),F())}var Ur=e=>P.symptomLogs.find(t=>t.id===e)??null,Wr=e=>P.symptomLogs.filter(t=>t.episodeId===e).sort(wr(`occurredAt`));function Gr({id:e,occurredAt:t,symptoms:n,vertigoType:r=null,duration:i=null,note:a=``,episodeId:o=null}){let s={occurredAt:t,symptoms:n.map(({key:e,intensity:t})=>({key:e,intensity:t??null})),vertigoType:r,duration:i,note:String(a).trim(),episodeId:o},c=e?Ur(e):null;if(c)return Object.assign(c,s,{updatedAt:I()}),F(),c;let l=Cr(s);return P.symptomLogs.push(l),F(),l}function Kr(e){let t=Ur(e);return P.symptomLogs=P.symptomLogs.filter(t=>t.id!==e),F(),t}function qr(e){e&&!Ur(e.id)&&(P.symptomLogs.push(e),F())}function Jr(e){let t=e.symptoms.map(e=>e.intensity).filter(e=>e!=null);return t.length?Math.max(...t):null}var Yr=()=>P.customSymptoms,Xr=e=>P.customSymptoms.find(t=>t.key===e)??null;function Zr(e){let t=String(e).trim().slice(0,40);if(!t)return null;let n=P.customSymptoms.find(e=>e.label.toLocaleLowerCase()===t.toLocaleLowerCase());if(n)return n;let r={key:`custom:${Sr()}`,label:t,createdAt:I()};return P.customSymptoms.push(r),F(),r}var Qr=60,$r=()=>P.customTriggers,ei=e=>P.customTriggers.find(t=>t.key===e)??null;function ti(e){let t=String(e).trim().slice(0,Qr);if(!t)return null;let n=P.customTriggers.find(e=>e.label.toLocaleLowerCase()===t.toLocaleLowerCase());if(n)return n;let r={key:`custom:${Sr()}`,label:t,createdAt:I()};return P.customTriggers.push(r),F(),r}var ni=e=>P.episodes.find(t=>t.id===e)??null;function ri(){return P.episodes.filter(e=>!e.endedAt).sort(wr(`startedAt`))[0]??null}function ii({startedAt:e=I()}={}){let t=Cr({startedAt:e,endedAt:null,type:null,intensity:null,symptoms:[],vertigoTypes:[],triggers:[],medicationIntakeIds:[],helped:null,relief:[],reliefOther:``,impact:[],impactOther:``,note:``});return P.episodes.push(t),F(),t}function ai(e,t){let n=ni(e);return n?(Object.assign(n,t,{updatedAt:I()}),F(),n):null}var oi=(e,t=I())=>ai(e,{endedAt:t}),si=(e,t)=>ai(e,t),ci=e=>Fr().filter(t=>t.episodeId===e),li=e=>ai(e,{endedAt:null});function ui(e){let t=ni(e);return P.episodes=P.episodes.filter(t=>t.id!==e),F(),t}function di(e){e&&!ni(e.id)&&(P.episodes.push(e),F())}var fi=e=>P.cycleEntries.some(t=>t.date===e&&t.type===`period`);function pi(e){return fi(e)?P.cycleEntries=P.cycleEntries.filter(t=>t.date!==e||t.type!==`period`):P.cycleEntries.push({id:Sr(),date:e,type:`period`,createdAt:I()}),F(),fi(e)}var mi=e=>P.sleepLogs.find(t=>t.date===e)??null;function hi({date:e,minutes:t,quality:n=null,note:r=``}){let i={date:e,minutes:Math.max(0,Math.round(t)),quality:n||null,note:String(r).trim(),source:`manual`},a=mi(e);if(a)return Object.assign(a,i,{updatedAt:I()}),F(),a;let o=Cr({...i,bedtime:null,wakeTime:null,externalId:null});return P.sleepLogs.push(o),F(),o}function gi(e){let t=mi(e);return P.sleepLogs=P.sleepLogs.filter(t=>t.date!==e),F(),t}function _i(e){e&&!mi(e.date)&&(P.sleepLogs.push(e),F())}var vi=14,yi=864e5;function bi({simulated:e,verifiedAt:t},n=Date.now()){if(e)return!0;let r=t?new Date(t).getTime():NaN;return Number.isFinite(r)?n>=r-yi&&n-r<=vi*yi:!1}var R=()=>!!P.settings.plus.active&&bi(P.settings.plus),xi=()=>!!P.settings.plus.active&&!R();function Si(){let{plus:e}=P.settings;if(!e.active)return;let t=e.verifiedAt?new Date(e.verifiedAt).getTime():NaN;Number.isFinite(t)&&Math.abs(Date.now()-t)<36e5||(P.settings.plus={...e,verifiedAt:I()},F())}function Ci({plan:e,simulated:t=!1,trialEndsAt:n=null,startedAt:r=null,orderId:i=null}){P.settings.plus={...P.settings.plus,active:!0,plan:e,startedAt:r??new Date().toISOString(),trialEndsAt:n,simulated:t,orderId:i,verifiedAt:I(),confirmation:P.settings.plus.active&&P.settings.plus.orderId===i?P.settings.plus.confirmation??null:null},F()}var wi=()=>!!P.settings.plus.storeLinked;function Ti(){wi()||(P.settings.plus={...P.settings.plus,storeLinked:!0},F())}function Ei(){let{active:e,trialEndsAt:t}=P.settings.plus;return e&&t&&new Date(t)>new Date?t:null}function Di(e=new Date){if(!P.settings.plus.active)return null;let t=Oi();return t&&t>=e?t:null}function Oi(){let{startedAt:e}=P.settings.plus;if(!e)return null;let t=N(new Date(e),14);return t.setHours(23,59,59,999),t}function ki(){P.settings.plus={...ur().settings.plus,storeLinked:wi()},P.settings.weather={...ur().settings.weather},F()}function Ai({text:e,termsVersion:t}){P.settings.plus.active&&!P.settings.plus.confirmation&&(P.settings.plus={...P.settings.plus,confirmation:{text:e,savedAt:I(),termsVersion:t}},F())}var ji=e=>P.weatherDays.find(t=>t.date===e)??null;function Mi({source:e,lat:t=null,lon:n=null,placeLabel:r=``}){P.settings.weather={enabled:!0,source:e,lat:t,lon:n,placeLabel:r,consentAt:I(),updatedAt:I()},F()}function Ni(){P.settings.weather={...ur().settings.weather},F()}function Pi(e,t=null){let n=new Map(P.weatherDays.map(e=>[e.date,e]));for(let t of e){let e=n.get(t.date);n.set(t.date,e?{...e,...t,updatedAt:I()}:Cr(t))}P.weatherDays=[...n.values()],P.settings.weather={...P.settings.weather,...t??{},updatedAt:I()},F()}var Fi=e=>P.healthDays.find(t=>t.date===e)??null;function Ii({provider:e,types:t}){P.settings.health={connected:!0,provider:e,types:t,consentAt:I(),lastSyncAt:null},F()}function Li(){P.settings.health={...ur().settings.health},F()}function Ri(e){P.settings.health={...P.settings.health,types:e},F()}function zi({sleepLogs:e=[],healthDays:t=[]}){for(let t of e){let e=mi(t.date);e?.source!==`manual`&&(e?Object.assign(e,t,{updatedAt:I()}):P.sleepLogs.push(Cr({quality:null,note:``,...t})))}for(let e of t){let t=Fi(e.date);t?Object.assign(t,e,{updatedAt:I()}):P.healthDays.push(Cr(e))}P.settings.health={...P.settings.health,lastSyncAt:I()},F()}function Bi(e){P.settings.forecast={...P.settings.forecast,...e},F()}var Vi=()=>P;function Hi(){let{keys:e,...t}=P.settings.lockScreen;return{...P,settings:{...P.settings,lockScreen:t}}}function Ui(e){P.settings.lockScreen={...P.settings.lockScreen,...e},F()}function Wi(e){return{episodes:P.episodes.filter(t=>j(t.startedAt)===e).sort(wr(`startedAt`)),symptomLogs:P.symptomLogs.filter(t=>j(t.occurredAt)===e).sort(wr(`occurredAt`)),intakes:P.medicationIntakes.filter(t=>j(t.takenAt)===e).sort(wr(`takenAt`)),sleep:mi(e),period:fi(e)}}function Gi(e=new Date){let t=Wi(j(e)),n=ri();return n&&!t.episodes.includes(n)&&t.episodes.unshift(n),t}var Ki=[`medications`,`episodes`,`symptomLogs`,`medicationIntakes`,`sleepLogs`,`cycleEntries`,`customTriggers`],qi=e=>/^(custom:)?demo-/.test(String(e??``)),Ji=e=>Ki.some(t=>pr(e[t]).some(e=>qi(e?.id)))||`demoEnabled`in fr(e.settings);function Yi(e){for(let t of Ki)e[t]=e[t].filter(e=>!qi(e.id));e.medicationIntakes=e.medicationIntakes.filter(e=>!qi(e.medicationId));for(let t of[...e.symptomLogs,...e.medicationIntakes])qi(t.episodeId)&&(t.episodeId=null);for(let t of e.episodes)t.triggers?.some(qi)&&(t.triggers=t.triggers.filter(e=>!qi(e)));let{demoSeededAt:t,demoEnabled:n,...r}=e.settings;r.name===`Simona`&&!r.nameSetAt&&(r.name=``),e.settings=r}var Xi=e=>typeof e==`string`&&Number.isFinite(new Date(e).getTime()),Zi=e=>typeof e==`string`&&/^\d{4}-\d{2}-\d{2}$/.test(e),Qi=e=>e===void 0||Array.isArray(e),$i={medications:e=>typeof e.name==`string`,medicationIntakes:e=>Xi(e.takenAt),episodes:e=>Xi(e.startedAt)&&(e.endedAt==null||Xi(e.endedAt))&&mr.every(t=>Qi(e[t])),symptomLogs:e=>Xi(e.occurredAt)&&Array.isArray(e.symptoms)&&e.symptoms.every(dr),sleepLogs:e=>Zi(e.date)&&Number.isFinite(e.minutes),cycleEntries:e=>Zi(e.date),customSymptoms:e=>typeof e.key==`string`&&typeof e.label==`string`,customTriggers:e=>typeof e.key==`string`&&e.key.startsWith(`custom:`)&&typeof e.label==`string`,weatherDays:e=>Zi(e.date),healthDays:e=>Zi(e.date)},ea=e=>!!e&&typeof e==`object`&&typeof e.schemaVersion==`number`&&!!e.settings&&typeof e.settings==`object`,ta=e=>ea(e)&&e.schemaVersion>lr;function na(e){if(!ea(e)||e.schemaVersion>lr)return!1;let t=ur();return Object.keys(t).filter(e=>Array.isArray(t[e])).every(t=>{if(e[t]===void 0)return!0;if(!Array.isArray(e[t])||e[t].length>2e5)return!1;let n=$i[t];return e[t].every(e=>!!e&&typeof e==`object`&&(!n||n(e)))})}var ra=[`sk`,`cs`,`en`],ia=[`light`,`dark`,`system`],aa=[`symptoms`,`triggers`,`patterns`,`doctor`],oa=[`vestibular_migraine`,`migraine`,`other_vestibular`,`unsure`],sa=[`pressure_drop`,`pressure_rise`,`humid`,`temp_swing`],ca=e=>typeof e==`string`&&/^([01]\d|2[0-3]):[0-5]\d$/.test(e);function la(e,t){let n={};return typeof e.name==`string`&&(n.name=e.name.slice(0,60),n.nameSetAt=Xi(e.nameSetAt)?e.nameSetAt:null),Array.isArray(e.goals)&&(n.goals=e.goals.filter(e=>aa.includes(e))),(e.condition===null||oa.includes(e.condition))&&(n.condition=e.condition),(e.cycleTracking===null||typeof e.cycleTracking==`boolean`)&&(n.cycleTracking=e.cycleTracking),ra.includes(e.language)&&(n.language=e.language),ia.includes(e.theme)&&(n.theme=e.theme),dr(e.reminder)&&(n.reminder={enabled:e.reminder.enabled===!0,time:ca(e.reminder.time)?e.reminder.time:t.reminder.time}),dr(e.forecast)&&(n.forecast={enabled:e.forecast.enabled===!0,notify:e.forecast.notify!==!1,time:ca(e.forecast.time)?e.forecast.time:t.forecast.time,alerts:pr(e.forecast.alerts).filter(e=>sa.includes(e))}),typeof e.backup?.remind==`boolean`&&(n.backupRemind=e.backup.remind),n}function ua(e){let t=gr(e),{backupRemind:n,...r}=la(fr(e?.settings),P.settings);P={...t,settings:{...P.settings,...r,backup:{...P.settings.backup,...n===void 0?{}:{remind:n},lastAt:I(),snoozedUntil:null}}},F()}function da(){P.settings.backup={...P.settings.backup,lastAt:I(),snoozedUntil:null},F()}function fa(e){P.settings.backup={...P.settings.backup,remind:e,snoozedUntil:null},F()}function pa(e){P.settings.backup={...P.settings.backup,snoozedUntil:N(new Date,e).toISOString()},F()}function ma(){br+=1,$n(),P=ur()}var ha;(function(e){e[e.APPLE_SEARCH_ADS=0]=`APPLE_SEARCH_ADS`,e[e.ADJUST=1]=`ADJUST`,e[e.APPSFLYER=2]=`APPSFLYER`,e[e.BRANCH=3]=`BRANCH`,e[e.TENJIN=4]=`TENJIN`,e[e.FACEBOOK=5]=`FACEBOOK`})(ha||={});var ga;(function(e){e.INAPP=`inapp`,e.SUBS=`subs`})(ga||={});var _a;(function(e){e[e.SUBSCRIPTIONS=0]=`SUBSCRIPTIONS`,e[e.SUBSCRIPTIONS_UPDATE=1]=`SUBSCRIPTIONS_UPDATE`,e[e.IN_APP_ITEMS_ON_VR=2]=`IN_APP_ITEMS_ON_VR`,e[e.SUBSCRIPTIONS_ON_VR=3]=`SUBSCRIPTIONS_ON_VR`,e[e.PRICE_CHANGE_CONFIRMATION=4]=`PRICE_CHANGE_CONFIRMATION`})(_a||={});var va;(function(e){e[e.UNKNOWN_SUBSCRIPTION_UPGRADE_DOWNGRADE_POLICY=0]=`UNKNOWN_SUBSCRIPTION_UPGRADE_DOWNGRADE_POLICY`,e[e.IMMEDIATE_WITH_TIME_PRORATION=1]=`IMMEDIATE_WITH_TIME_PRORATION`,e[e.IMMEDIATE_AND_CHARGE_PRORATED_PRICE=2]=`IMMEDIATE_AND_CHARGE_PRORATED_PRICE`,e[e.IMMEDIATE_WITHOUT_PRORATION=3]=`IMMEDIATE_WITHOUT_PRORATION`,e[e.DEFERRED=4]=`DEFERRED`})(va||={});var ya;(function(e){e.UNKNOWN=`UNKNOWN`,e.CUSTOM=`CUSTOM`,e.LIFETIME=`LIFETIME`,e.ANNUAL=`ANNUAL`,e.SIX_MONTH=`SIX_MONTH`,e.THREE_MONTH=`THREE_MONTH`,e.TWO_MONTH=`TWO_MONTH`,e.MONTHLY=`MONTHLY`,e.WEEKLY=`WEEKLY`})(ya||={});var ba;(function(e){e[e.INTRO_ELIGIBILITY_STATUS_UNKNOWN=0]=`INTRO_ELIGIBILITY_STATUS_UNKNOWN`,e[e.INTRO_ELIGIBILITY_STATUS_INELIGIBLE=1]=`INTRO_ELIGIBILITY_STATUS_INELIGIBLE`,e[e.INTRO_ELIGIBILITY_STATUS_ELIGIBLE=2]=`INTRO_ELIGIBILITY_STATUS_ELIGIBLE`})(ba||={});var xa=h(`NativePurchases`,{web:()=>D(()=>import(`./web-DOczH6pv.js`).then(e=>new e.NativePurchasesWeb),[],import.meta.url)}),Sa=[`yearly`,`monthly`],Ca=`vestie_plus`,wa=`1`,Ta=36e5,Ea={yearly:`vestie_plus_yearly`,monthly:`vestie_plus_monthly`},Da=e=>Sa.find(t=>Ea[t]===e)??null,Oa=1,ka=`https://play.google.com/redeem`,Aa=null,ja=0,Ma=!1,Na=null,Pa=()=>Ge()&&!1,Fa=()=>m.getPlatform()===`ios`?`App Store`:`Google Play`,Ia=()=>Aa,La={yearly:{amount:29.99,currency:`EUR`,trial:!0,trialPeriod:{unit:`day`,count:7}},monthly:{amount:3.99,currency:`EUR`,trial:!0,trialPeriod:{unit:`day`,count:7}}},Ra=[`day`,`week`,`month`,`year`];function za(e){if(e?.price!==0)return null;let{numberOfUnits:t,unit:n,unitString:r}=e.subscriptionPeriod??{},i=Ra.includes(r)?r:Ra[n],a=(t??0)*Math.max(1,e.numberOfPeriods??1);return i&&a>0?{unit:i,count:a}:null}function Ba(e,t){if(!t)return null;let n=new Date(e);return t.unit===`day`?n.setDate(n.getDate()+t.count):t.unit===`week`?n.setDate(n.getDate()+7*t.count):t.unit===`month`?n.setMonth(n.getMonth()+t.count):n.setFullYear(n.getFullYear()+t.count),n.toISOString()}var Va=()=>Pa()?Aa:La;async function Ha(){if(!Pa()||Aa)return Aa;if(Ke())return Ua();try{let{products:e}=await xa.getProducts({productIdentifiers:[Ca],productType:ga.SUBS}),t={};for(let n of e){let e=Sa.includes(n.identifier)?n.identifier:null;if(!e||n.planIdentifier&&n.planIdentifier!==Ca)continue;let r=t[e]?.trialPeriod??za(n.introductoryPrice);t[e]={price:n.priceString,amount:typeof n.price==`number`?n.price:null,currency:n.currencyCode,trial:!!(t[e]?.trial||n.introductoryPrice?.price===0),trialPeriod:r}}Sa.every(e=>t[e])&&(Aa=t)}catch(e){console.error(`[purchases] Ceny sa nepodarilo načítať`,e)}return Aa}async function Ua(){try{let{products:e}=await xa.getProducts({productIdentifiers:Sa.map(e=>Ea[e]),productType:ga.SUBS}),t={};for(let n of e){let e=Da(n.identifier);if(!e)continue;let r=n.introEligibility===Oa?null:za(n.introductoryPrice);t[e]={price:n.priceString,amount:typeof n.price==`number`?n.price:null,currency:n.currencyCode,trial:!!r,trialPeriod:r}}Sa.every(e=>t[e])&&(Aa=t)}catch(e){console.error(`[purchases] Ceny z App Store sa nepodarilo načítať`,e)}return Aa}var Wa=e=>e?.replace(/\.\.\d+$/,``)??null;async function Ga(e){return Ci({plan:e,simulated:!0,trialEndsAt:Ba(new Date,La[e].trialPeriod),orderId:`GPA.3341-2290-5718-46203`}),`done`}var Ka=()=>(Pa(),R()&&L().plus.plan===`monthly`);async function qa(e){return Ci({plan:e,simulated:!0,trialEndsAt:Ei(),orderId:`GPA.3341-2290-5718-46204`}),`done`}async function Ja(){let{purchases:e}=await xa.getPurchases({productType:ga.SUBS,onlyCurrentEntitlements:!0});return e.filter(e=>Da(e.productIdentifier)&&!e.revocationDate&&!e.isUpgraded).sort((e,t)=>new Date(t.purchaseDate??0)-new Date(e.purchaseDate??0))[0]??null}function Ya(){return Na??=(async()=>{if(Ke())return Ja();let{purchases:e}=await xa.getPurchases({productType:ga.SUBS}),t=e.filter(e=>e.productIdentifier===Ca&&e.purchaseState===wa),n=Wa(L().plus.orderId),r=t.find(e=>n&&Wa(e.orderId)===n)??t.sort((e,t)=>new Date(t.purchaseDate??0)-new Date(e.purchaseDate??0))[0];return r&&r.isAcknowledged===!1&&await xa.acknowledgePurchase({purchaseToken:r.purchaseToken}),r??null})().finally(()=>{Na=null}),Na}function Xa(e){let{plus:t}=L(),n=R();if(!e)return t.active?(ki(),!0):!1;if(Ke())return Za(e,t,n);let r=e.orderId??null;if(t.active&&Wa(t.orderId)===Wa(r))return Si(),!n;let i=t.active&&t.orderId==null;return Ci({plan:i?t.plan:null,startedAt:i?t.startedAt:e.purchaseDate,trialEndsAt:i?t.trialEndsAt:null,orderId:r}),!0}function Za(e,t,n){let r=Da(e.productIdentifier);return t.active&&t.plan===r?(Si(),!n):(Ci({plan:r,startedAt:t.active?e.purchaseDate:e.originalPurchaseDate??e.purchaseDate,orderId:e.transactionId??null}),!0)}async function Qa(){if(!Pa()||!(L().plus.active||wi())||Date.now()-ja<Ta)return!1;ja=Date.now();try{let e=await Ya();return dn()?Xa(e):!1}catch(e){return console.error(`[purchases] Stav predplatného sa nepodarilo zistiť`,e),!1}}async function $a(){if(Pa()){Ti();try{Xa(await Ya())}catch(e){console.error(`[purchases] Nákup sa nepodarilo obnoviť`,e)}}return R()}var eo=()=>m.getPlatform()!==`ios`;function to(){return!Pa()||!eo()?!1:(Ti(),ja=0,Ma=!0,window.location.assign(ka),!0)}function no(){return!Ma||!R()?!1:(Ma=!1,!0)}async function ro(){ja=0,await xa.manageSubscriptions()}function io(){R()||L().plusPreviewOff||Ci({plan:`yearly`,simulated:!0})}function ao(e){Tr({plusPreviewOff:!e}),e&&!R()&&Ci({plan:`yearly`,simulated:!0}),!e&&R()&&oo()}function oo(){let{simulated:e}=L().plus;ki(),e&&(Ni(),Li(),Bi({enabled:!1}))}var so={sk:{app:{name:`Vestie`,logo:`Vestie - Vestibulárna migréna`},common:{continue:`Pokračovať`,skip:`Preskočiť`,back:`Späť`,save:`Uložiť`,cancel:`Zrušiť`,close:`Zavrieť`,yes:`Áno`,undo:`Vrátiť`,optional:`nepovinné`,on:`Zapnuté`,off:`Vypnuté`,stepOf:`Krok {step} z {total}`},language:{title:`Vyber si jazyk`,sk:`Slovenčina`,cs:`Čeština`,en:`English`},welcome:{title:`Tvoj denník príznakov`,text:`Zaznamenávaj príznaky, epizódy, lieky a spánok. Appka ich zoradí do kalendára a prehľadov a pripraví report, ktorý môžeš ukázať lekárovi.`,cta:`Začať`},goals:{title:`Na čo chceš aplikáciu používať?`,lead:`Vyber, čo je pre teba dôležité. Môžeš zvoliť viac možností alebo pokračovať bez výberu.`,options:{symptoms:`Zaznamenávať príznaky`,triggers:`Zaznamenávať možné spúšťače`,patterns:`Porozumieť svojim ťažkostiam`,doctor:`Pripraviť prehľad pre lekára`}},condition:{title:`Čo chceš sledovať?`,lead:`Výber slúži len na prispôsobenie obsahu, nejde o diagnózu. Môžeš ho kedykoľvek zmeniť v Profile.`,options:{vestibular_migraine:`Vestibulárna migréna`,migraine:`Migréna`,other_vestibular:`Iné vestibulárne ochorenie`,unsure:`Nie som si istý/istá`}},cycle:{title:`Chceš sledovať menštruačný cyklus?`,lead:`Táto funkcia je voliteľná. Neskôr ju môžeš zapnúť alebo vypnúť v nastaveniach.`,yes:`Áno`,no:`Nie`},medications:{title:`Chceš pridať svoje lieky?`,lead:`Môžeš pridať lieky, ktoré užívaš preventívne alebo pri akútnych ťažkostiach. Tento krok môžeš vynechať a lieky pridať neskôr.`,add:`Pridať lieky`,addAnother:`Pridať ďalší liek`,added:`Pridané lieky`,remove:`Odstrániť liek {name}`,disclaimer:`Aplikácia neodporúča dávkovanie ani nemení tvoju liečbu.`,types:{preventive:`Preventívny`,acute:`Akútny`}},medForm:{title:`Nový liek`,name:`Názov lieku`,namePlaceholder:`Názov z krabičky`,nameRequired:`Zadaj názov lieku.`,type:`Typ lieku`,dose:`Dávka`,dosePlaceholder:`napr. 1 tableta`,frequency:`Frekvencia`,frequencyPlaceholder:`Ako ti ho predpísal lekár`,note:`Poznámka`,submit:`Uložiť liek`,saved:`Liek {name} bol pridaný`,startDate:`Začiatok užívania`,startDateHint:`Pomôže tebe aj lekárovi vidieť, odkedy liek užívaš.`},reminders:{title:`Chceš si nastaviť pripomienku?`,lead:`Každý deň ti v čase, ktorý si zvolíš, pripomenieme, aby si si zaznamenal/a svoje príznaky a to, ako sa cítiš.`,yes:`Áno`,no:`Nie, zatiaľ nie`,time:`Kedy ti ju máme pripomenúť?`,permission:`Telefón ťa potom požiada o povolenie posielať upozornenia. Pripomienku môžeš kedykoľvek vypnúť v profile.`},today:{greeting:`Ahoj`,greetingName:`Ahoj, {name}`,howAreYou:`Ako sa dnes cítiš?`,noEntries:`Dnes zatiaľ nemáš zaznamenané žiadne príznaky.`,addSymptom:`Pridať príznak`,overview:`Dnes`,sleep:`Spánok`,meds:`Lieky`,nothingYet:`Zatiaľ nič`,entriesEmpty:`Zatiaľ tu nič nie je. Príznak pridáš tlačidlom vyššie, epizódu spustíš v strede spodného menu.`,symptomsToday:`Dnes zaznamenané príznaky`,intakeTitle:`Liek`,logIntake:`Zaznamenať liek`,pressure:`Tlak`,steps:`Kroky`,turnOn:`Zapnúť`,connect:`Prepojiť`,mobileOnly:`V mobilnej appke`},episode:{title:`Epizóda`,statusOngoing:`Prebieha`,statusEnded:`Ukončená`,started:`Epizóda bola spustená`,startedAt:`Začiatok`,endedAt:`Koniec`,duration:`Trvanie`,since:`od {time}`,lasting:`trvá {duration}`,detailsLater:`Podrobnosti môžeš doplniť teraz alebo kedykoľvek neskôr. Epizóda zostane uložená, aj keď aplikáciu zavrieš.`,addDetails:`Pridať podrobnosti`,finishLater:`Dokončiť neskôr`,end:`Ukončiť epizódu`,endedToast:`Epizóda bola ukončená`,mistake:`Spustená omylom?`,cancel:`Zrušiť epizódu`,cancelledToast:`Epizóda bola zrušená`,delete:`Vymazať epizódu`,deleteTitle:`Vymazať epizódu?`,deleteText:`Záznam sa natrvalo odstráni z tohto zariadenia.`,deletedToast:`Epizóda bola vymazaná`,notFound:`Táto epizóda už neexistuje.`,linkedSymptoms:`Príznaky zaznamenané počas epizódy`,linkedIntakes:`Lieky užité počas epizódy`,editDetails:`Upraviť podrobnosti`,saveLater:`Uložiť a doplniť neskôr`,savedLater:`Epizóda je uložená. Podrobnosti doplníš kedykoľvek v jej detaile.`,details:`Podrobnosti`},duration:{underMinute:`menej ako minúta`,minutes:`{m} min`,hours:`{h} h`,hoursMinutes:`{h} h {m} min`},nav:{label:`Hlavná navigácia`,today:`Domov`,calendar:`Kalendár`,insights:`Prehľady`,treatment:`Liečba`,profile:`Profil`,startEpisode:`Spustiť epizódu`,stopEpisode:`Zastaviť epizódu`},profile:{title:`Profil`,me:`Môj profil`,name:`Meno`,namePlaceholder:`Nepovinné`,nameHint:`Použijeme ho iba na pozdrav na domovskej obrazovke.`,language:`Jazyk`,tracking:`Sledovanie`,condition:`Čo sledujem`,conditionNone:`Nevybraté`,cycle:`Menštruačný cyklus`,reminders:`Denná pripomienka`,reminderTime:`Čas pripomienky`,display:`Zobrazenie`,privacy:`Súkromie`,deleteAll:`Vymazať všetky dáta`,deleteAllTitle:`Vymazať všetky dáta?`,deleteAllText:`Odstránia sa všetky záznamy, lieky a nastavenia v tomto zariadení. Túto akciu nie je možné vrátiť. Zálohy a exporty, ktoré máš uložené mimo appky, a povolenia v nastaveniach telefónu ostávajú.`,deleteAllConfirm:`Áno, vymazať`,saved:`Uložené`,disclaimer:`Aplikácia slúži na osobné zaznamenávanie a nie je zdravotníckou pomôckou. Neposkytuje diagnózu ani liečbu a nenahrádza konzultáciu s lekárom. Pri náhlych, silných alebo nezvyčajných ťažkostiach vyhľadaj lekársku pomoc alebo volaj 155 či 112.`,integrations:`Prepojenia`,health:`Smart hodinky a zdravotné údaje`,healthHint:`Spánok, kroky a tréningy z Health Connect, aj z tvojich hodiniek.`,healthHintIos:`Spánok, kroky a tréningy z Apple Zdravia, aj z tvojich hodiniek.`,logout:`Odhlásiť sa`,logoutNoPinTitle:`Najprv si nastav PIN`,logoutNoPinText:`Bez PIN-u by sa do appky po odhlásení dostal ktokoľvek s tvojím telefónom. Po nastavení PIN-u ťa hneď odhlásime.`,logoutNoPinConfirm:`Nastaviť PIN`,appearance:`Vzhľad`,themes:{light:`Svetlý`,dark:`Tmavý`,system:`Podľa telefónu`},weatherHint:`Tlak a počasie podľa polohy sa zaznamenávajú každý deň.`,previewPlus:`Vestie+ zapnuté`,previewPlusHint:`Iba v testovacej verzii, bez nákupu. Vypni a uvidíš appku bez predplatného.`,plusActive:`Moje Vestie+`,plusTry:`Vyskúšať Vestie+`,plusHint:`Počasie a tlak, upozornenia na počasie, hľadač súvislostí a ďalšie.`,help:`Pomoc`,reportBug:`Nahlásiť chybu`,reportBugHint:`E-mail s verziou appky a telefónu, bez záznamov z denníka`},bugReport:{title:`Nahlásiť chybu`,open:`Otvorí sa e-mail na {email}. Napíš doň, čo sa stalo a čo si práve robil/a. Pomôže aj snímka obrazovky.`,details:`Pribalíme iba verziu appky, systém a model telefónu ({details}). Záznamy z denníka nie. E-mail pred odoslaním uvidíš a môžeš ho upraviť.`,health:`Prosím, nepíš doň viac údajov o zdraví, než treba.`,confirm:`Otvoriť e-mail`,subject:`{app} - chyba ({version})`,body:`Čo sa stalo:


Kde v appke a čo som práve robil/a:


Deje sa to vždy, alebo iba niekedy:


---
Verzia appky: {version}
Systém: {system}
Telefón: {device}`},symptoms:{dizziness:`Závrat`,vertigo:`Vertigo`,rocking:`Hojdanie / kolísanie`,floating:`Pocit vznášania`,unsteadiness:`Nestabilita / neistota pri chôdzi`,nausea:`Nevoľnosť`,vomiting:`Vracanie`,light_sensitivity:`Citlivosť na svetlo`,sound_sensitivity:`Citlivosť na zvuk`,visual_sensitivity:`Vizuálna citlivosť`,tinnitus:`Tinnitus / pískanie v ušiach`,ear_pressure:`Tlak v ušiach`,headache:`Bolesť hlavy`,brain_fog:`Mozgová hmla`,fatigue:`Únava`,unknown:`Neznámy príznak`},durations:{just_started:`Práve začali`,under_1h:`Menej ako 1 hodinu`,"1_3h":`1-3 hodiny`,"3_6h":`3-6 hodín`,"6_12h":`6-12 hodín`,over_12h:`Viac ako 12 hodín`,ongoing:`Stále pretrvávajú`,moment:`Chvíľu (sekundy až minúty)`},triggers:{poor_sleep:`Nekvalitný / krátky spánok`,stress:`Stres`,skipped_meal:`Vynechané jedlo`,dehydration:`Dehydratácia`,caffeine:`Kofeín`,alcohol:`Alkohol`,exertion:`Fyzická námaha`,illness:`Choroba / infekcia`,visual_stimulation:`Vizuálna stimulácia`,screen_time:`Dlhý čas pred obrazovkou`,weather_change:`Zmena počasia`,menstrual_cycle:`Menštruačný cyklus`,travel:`Cestovanie / pohyb`,unknown:`Vlastný spúšťač`,long_sleep:`Príliš dlhý spánok`,bright_light:`Ostré svetlo / slnečné žiarenie`,strong_smells:`Silné pachy`,neck_pain:`Bolesť alebo napätie krku`,allergy:`Alergia`},effects:{helped:`Pomohlo`,partly:`Čiastočne`,not_helped:`Nepomohlo`,unknown:`Neviem`},intensity:{none:`žiadna`,mild:`mierna`,moderate:`stredná`,severe:`silná`,notSet:`Nezadané`,value:`{value} - {level}`,highest:`najvyššia intenzita {value}`},log:{symptomsTitle:`Aké príznaky zaznamenávaš?`,symptomsLead:`Vyber jeden alebo viac príznakov.`,search:`Hľadať príznak`,noMatch:`Žiadny príznak nezodpovedá hľadaniu. Môžeš pridať vlastný.`,custom:`Vlastný príznak`,customPlaceholder:`Napíš názov príznaku`,customAdd:`Pridať`,continueCount:`Pokračovať ({n})`,intensityTitle:`Aká silná je intenzita?`,intensityLead:`0 = žiadna, 10 = najhoršia. Posuvník začína na 5 - posuň ho podľa toho, ako sa cítiš. Ktorýkoľvek príznak môžeš vynechať.`,clear:`Vynechať`,detailsTitle:`Ako dlho tieto príznaky trvajú?`,detailsLead:`Všetko na tejto obrazovke je nepovinné.`,when:`Kedy začali`,date:`Dátum`,time:`Čas`,note:`Poznámka`,linkEpisode:`Priradiť k prebiehajúcej epizóde`,save:`Uložiť záznam`,saved:`Záznam bol uložený`,whenToday:`Dnes o {time}`,whenOn:`{date} o {time}`,changeTime:`Zmeniť čas`,clearLabel:`Vynechať intenzitu: {name}`,restore:`Zadať intenzitu`},symptomLog:{title:`Príznaky`,duration:`Trvanie`,note:`Poznámka`,episode:`Súčasť epizódy`,edit:`Upraviť záznam`,delete:`Vymazať záznam`,deleteTitle:`Vymazať záznam?`,deleteText:`Záznam sa natrvalo odstráni z tohto zariadenia.`,deletedToast:`Záznam bol vymazaný`,notFound:`Tento záznam už neexistuje.`},treatment:{title:`Liečba`,lead:`Tvoje lieky, ich užívanie a či ti podľa teba pomohli.`,preventive:`Preventívne`,acute:`Akútne`,add:`Pridať liek`,empty:`Zatiaľ nemáš pridané žiadne lieky.`,noneOfType:`Žiadne lieky v tejto skupine.`,lastTaken:`Naposledy {when}`,neverTaken:`Zatiaľ bez záznamu užitia`,disclaimer:`Aplikácia nepredpisuje lieky ani nenavrhuje zmenu dávkovania. O liečbe sa rozhoduj so svojím lekárom.`,type:`Typ`,dose:`Dávka`,frequency:`Frekvencia`,note:`Poznámka`,logIntake:`Zaznamenať užitie`,history:`História užitia`,historyEmpty:`Zatiaľ tu nie je žiadne užitie.`,taken:`Užité`,effectSummary:`Účinok podľa teba`,edit:`Upraviť liek`,delete:`Odstrániť liek`,deleteTitle:`Odstrániť liek?`,deleteText:`Odstráni sa liek aj celá história jeho užitia.`,deletedToast:`Liek bol odstránený`,notFound:`Tento liek už neexistuje.`,inEpisode:`počas epizódy`,effectMissing:`účinok nezadaný`,showAll:`Zobraziť celú históriu ({n})`,hint:`Klikni na liek a zaznamenáš jeho užitie aj to, či ti podľa teba pomohol.`},intake:{title:`Užitie lieku`,editTitle:`Upraviť užitie`,date:`Dátum`,time:`Čas`,dose:`Dávka`,effect:`Pomohlo to?`,effectHint:`Ak ešte nevieš, doplň to neskôr.`,note:`Poznámka`,save:`Uložiť užitie`,saved:`Užitie bolo uložené`,delete:`Vymazať užitie`,deleteTitle:`Vymazať užitie?`,deleteText:`Záznam o užití sa natrvalo odstráni.`,deletedToast:`Užitie bolo vymazané`,notFound:`Tento záznam už neexistuje.`},calendar:{title:`Kalendár`,prev:`Predchádzajúci mesiac`,next:`Nasledujúci mesiac`,backToday:`Dnes`,legend:`Vysvetlivky`,legendPeriod:`Menštruácia`,dayEmpty:`V tento deň nemáš žiadne záznamy.`,addSymptom:`Pridať príznak`,periodMark:`Zaznamenať menštruáciu v tento deň`,summaryEntries:`počet záznamov {n}`,summaryPeriod:`menštruácia`,summaryNone:`bez záznamov`,selected:`vybraný deň`,today:`dnes`,legendEpisode:`Deň s epizódou`,legendSymptoms:`Zaznamenané príznaky`,summaryEpisode:`epizóda`},insights:{title:`Prehľady`,periodLabel:`Obdobie`,empty:`Prehľad sa skladá z tvojich záznamov. Keď budeš mať zaznamenané príznaky z viacerých dní, uvidíš tu, čo sa opakuje.`,overview:`Súhrn`,symptomDays:`Dni s príznakmi`,episodes:`Epizódy`,avgIntensity:`Priemerná intenzita`,avgDuration:`Priemerné trvanie epizódy`,noValue:`nezadané`,topSymptoms:`Najčastejšie príznaky`,topSymptomsLead:`Počet záznamov, v ktorých sa príznak objavil.`,topTriggers:`Najčastejšie možné spúšťače`,triggersEmpty:`Zatiaľ tu nie sú žiadne možné spúšťače. Pribudnú s podrobnosťami epizódy.`,meds:`Lieky`,medsEmpty:`V tomto období nie je zaznamenané žiadne užitie lieku.`,interpretation:`Zaznamenaná súvislosť nie je dôkazom príčiny. Prehľad počíta iba so zadanými údajmi.`,report:`Vytvoriť report pre lekára`},report:{title:`Report pre lekára`,lead:`Vyber obdobie. Report zhrnie tvoje záznamy do prehľadu, ktorý môžeš ukázať lekárovi.`,custom:`Vlastné obdobie`,from:`Od`,to:`Do`,create:`Vytvoriť report`,invalidRange:`Dátum „Od“ musí byť skôr alebo v ten istý deň ako „Do“.`,docTitle:`Zaznamenané príznaky a liečba`,period:`Obdobie`,created:`Vytvorené`,disclaimer:`Údaje zaznamenal používateľ v aplikácii Vestie. Aplikácia nie je zdravotnícka pomôcka. Nejde o diagnózu, lekársky záznam ani odporúčanie liečby.`,fewData:`V tomto období je zaznamenaných málo údajov, prehľad nemusí byť reprezentatívny.`,summary:`Súhrn`,symptoms:`Najčastejšie príznaky`,triggers:`Zaznamenané možné spúšťače`,meds:`Lieky a účinok podľa používateľa`,sleep:`Spánok`,sleepNone:`V tomto období nebol zaznamenaný spánok.`,cycle:`Menštruačný cyklus`,cycleDays:`Zaznamenané dni menštruácie`,notes:`Poznámky`,timeline:`Časová os`,colDate:`Dátum a čas`,colEntry:`Záznam`,colDetail:`Podrobnosti`,none:`Bez záznamov.`,print:`Uložiť ako PDF`,printHint:`V okne tlače zvoľ „Uložiť ako PDF“.`,sleepQuality:`Kvalita spánku`,plusHint:`S Vestie+ pribudne v reporte tlak pri epizódach, možné súvislosti a aktivita.`,weather:`Počasie a tlak pri epizódach`,weatherSummary:`Epizódy v dňoch s poklesom tlaku o 6 hPa a viac: {drops} z {total}.`,patterns:`Možné súvislosti podľa záznamov`,patternsOther:`inak {a} z {b}`,patternsNote:`Počet ťažších dní po dni s daným faktorom. Ide o možné súvislosti zo záznamov používateľa za posledný rok, nie o dôkaz príčiny.`,activity:`Aktivita`,avgSteps:`Priemerný počet krokov za deň`,workoutDays:`Dni s tréningom`,workoutDaysValue:`{a} z {b}`,workoutTypes:`Najčastejšie tréningy`},sleep:{title:`Spánok`,formTitle:`Ako sa ti spalo?`,lead:`Zaznamenaj dĺžku spánku. Kvalitu a poznámku môžeš vynechať.`,date:`Deň prebudenia`,duration:`Dĺžka spánku`,hours:`Hodiny`,minutes:`Minúty`,durationRequired:`Zadaj dĺžku spánku.`,quality:`Kvalita spánku`,qualities:{good:`Dobrá`,fair:`Priemerná`,poor:`Zlá`},note:`Poznámka`,save:`Uložiť spánok`,saved:`Spánok bol uložený`,add:`Zaznamenať spánok`,entry:`Spánok {duration}`,delete:`Vymazať záznam spánku`,deleteTitle:`Vymazať záznam spánku?`,deleteText:`Záznam sa natrvalo odstráni z tohto zariadenia.`,deletedToast:`Záznam spánku bol vymazaný`,avg:`Priemerný spánok`,nights:`Zaznamenané noci`},consent:{title:`Tvoje záznamy zostávajú v tvojom telefóne`,lead:`Skôr než začneš, pozri sa, ako s tvojimi údajmi zaobchádzame.`,updatedLead:`Zásady ochrany súkromia sa zmenili. Prečítaj si ich a potvrď súhlas znova, potom môžeš appku používať ďalej.`,factDevice:`Appka ukladá záznamy o zdraví iba do tohto telefónu.`,factNoServer:`Appka nemá účet na internete, záznamy o zdraví nikam neodosiela a nemá reklamy ani vlastnú analytiku.`,factPin:`Prihlasovať sa budeš PIN kódom. Kým je PIN zapnutý, údaje sú v telefóne zašifrované.`,factControl:`Údaje môžeš kedykoľvek exportovať do súboru alebo natrvalo vymazať.`,health:`Súhlasím, aby IronPhysique s. r. o. ako prevádzkovateľ appky Vestie spracúvala v tomto telefóne údaje o mojom zdraví, ktoré do appky zapíšem alebo si nechám načítať (príznaky, epizódy, lieky, spánok, prípadne menštruačný cyklus), na účely môjho osobného sledovania. Súhlas môžem kedykoľvek odvolať v Profile, údaje sa tým vymažú.`,age:`Mám aspoň 16 rokov.`,policyLink:`Prečítať zásady ochrany súkromia`,termsNote:`Používaním appky prijímaš {terms}.`,termsLink:`podmienky používania`,submit:`Súhlasím a pokračujem`,decline:`Nesúhlasím`,declineTitle:`Bez súhlasu appka nemôže pokračovať`,declineText:`Tvoje záznamy ostávajú v telefóne. Môžeš si ich exportovať do súboru alebo ich natrvalo vymazať. Kým nesúhlasíš, appka ich iba uchováva a ďalej s nimi nepracuje.`,factNotMedical:`Vestie je osobný denník, nie zdravotnícka pomôcka. Nediagnostikuje, nelieči a nenahrádza lekára. Pri náhlych, silných alebo nezvyčajných ťažkostiach vyhľadaj lekársku pomoc alebo volaj 155 či 112.`},privacyPolicy:JSON.parse(`{"title":"Zásady ochrany súkromia","version":"Verzia {version}","controllerTitle":"Kto je prevádzkovateľ","controllerText":"Prevádzkovateľom je IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, IČO 47321547. Kontakt pre otázky o osobných údajoch: support@vestibularnamigrena.sk, tel. +421 902 811 486.","dataTitle":"Aké údaje appka spracúva","dataText":"To, čo do nej zadáš: čo chceš sledovať (napríklad vestibulárnu migrénu), príznaky a ich intenzitu, epizódy a ich možné spúšťače, lieky a to, ako hodnotíš ich účinok, spánok, poznámky, voliteľne menštruačný cyklus a meno na pozdrav. S Vestie+ aj počasie a tlak vzduchu podľa približnej polohy a údaje zo zdravotných appiek, ak si to zapneš. Appka si v telefóne ukladá aj nastavenia, záznam o tvojom súhlase (čas a verzia zásad), stav predplatného s číslom objednávky a pri zapnutom počasí poslednú zaokrúhlenú polohu. Ide o údaje o zdraví, preto ich chránime osobitne.","storageTitle":"Kde sú tvoje údaje","storageText":"Záznamy z appky sú iba v tomto telefóne. Appka nemá server ani účet na internete, záznamy o zdraví nikam neodosiela a nemá reklamy ani vlastnú analytiku. K záznamom v appke prevádzkovateľ nemá prístup. Mimo telefónu sa dostanú iba vtedy, keď to urobíš ty (export, záloha, report) alebo pri zálohe a prenose celého telefónu, ako opisuje časť Zálohovanie. Google Play a na iPhone Apple môžu podľa nastavení tvojho telefónu zbierať súhrnné údaje o pádoch appky. Z nich nevieme zistiť, o koho ide.","purposeTitle":"Na čo slúžia","purposeText":"Na tvoje osobné sledovanie ťažkostí a na prehľad alebo report, ktorý môžeš ukázať lekárovi. Report sa vytvorí v telefóne a ty rozhodneš, komu ho dáš. Appka v telefóne ukazuje možné súvislosti v tvojich záznamoch, ale nerobí o tebe žiadne automatizované rozhodnutia s právnymi ani podobne závažnými účinkami.","legalTitle":"Na akom základe","legalText":"Záznamy v appke vrátane údajov o zdraví spracúvame na základe tvojho výslovného súhlasu (čl. 6 ods. 1 písm. a) a čl. 9 ods. 2 písm. a) GDPR). Platí to aj pre spánok, kroky a tréningy, ktoré si necháš načítať z Apple Zdravia alebo Health Connect. Súhlas môžeš kedykoľvek odvolať v Profile, údaje sa tým vymažú. Odvolanie nemá vplyv na zákonnosť spracúvania pred ním. Polohu na počasie appka posiela na základe tvojho súhlasu, ktorý dáš zapnutím funkcie a odvoláš jej vypnutím (čl. 6 ods. 1 písm. a) GDPR). Údaje o predplatnom Vestie+ (číslo objednávky, plán, dátumy) spracúvame, aby sme splnili zmluvu s tebou (čl. 6 ods. 1 písm. b) GDPR), a účtovné doklady preto, lebo nám to ukladá zákon (čl. 6 ods. 1 písm. c) GDPR). Na e-maily odpovedáme na základe oprávneného záujmu vybaviť tvoju otázku (čl. 6 ods. 1 písm. f) GDPR). Oznámenie o odstúpení od zmluvy a reklamácie vybavujeme, lebo nám to ukladá zákon (čl. 6 ods. 1 písm. c) GDPR), a po vybavení ich uchovávame na základe oprávneného záujmu brániť sa v prípadnom spore (čl. 6 ods. 1 písm. f) GDPR). Ak nám v e-maile sám/sama napíšeš niečo o svojom zdraví a na vybavenie to potrebujeme, opýtame sa ťa na výslovný súhlas (čl. 9 ods. 2 písm. a) GDPR). Pri reklamácii alebo odstúpení od zmluvy ich spracúvame aj na preukazovanie, uplatňovanie alebo obhajovanie právnych nárokov (čl. 9 ods. 2 písm. f) GDPR).","rightsTitle":"Tvoje práva","rightsText":"Máš právo na prístup k údajom, ich opravu a vymazanie, obmedzenie spracúvania, prenosnosť, právo namietať a právo kedykoľvek odvolať súhlas. Záznamy sú iba v tvojom telefóne a my k nim nemáme prístup, preto väčšinu práv uplatníš priamo v appke: údaje si pozrieš, upravíš, exportuješ do súboru alebo natrvalo vymažeš (Profil → Súkromie). S ostatným, napríklad s e-mailmi, ktoré si nám poslal/a, ti pomôžeme na support@vestibularnamigrena.sk. Máš aj právo podať sťažnosť na Úrad na ochranu osobných údajov Slovenskej republiky (dataprotection.gov.sk) alebo na dozorný úrad v krajine EÚ, kde žiješ.","securityTitle":"Zabezpečenie","securityText":"Pri prvom spustení si nastavíš 6-miestny PIN. Kým je PIN zapnutý, záznamy sú v telefóne uložené zašifrované (AES-256) a appka ich bez PIN-u neotvorí. V Androide si môžeš popri PIN-e zapnúť aj prihlásenie odtlačkom prsta. Odtlačok overuje telefón, appka ho nikdy nedostane. Šifrovanie je navyše naviazané na kľúč uložený v zabezpečenej časti telefónu (Android Keystore, na iPhone Secure Enclave), ktorý sa z telefónu nedá skopírovať. Kópia údajov sa preto mimo tvojho telefónu nedá otvoriť ani skúšaním PIN-ov. Ak PIN v Profile vypneš, záznamy ostanú zašifrované kľúčom telefónu, no appku otvorí ktokoľvek s tvojím odomknutým telefónom. Žiadne zabezpečenie nie je stopercentné, preto si zvoľ PIN, ktorý sa nedá ľahko uhádnuť, a telefón maj chránený aj zámkou obrazovky. Čitateľný export z Profilu zašifrovaný nie je, zašifrovaná je iba záloha chránená heslom. Ak PIN zabudneš, údaje nie je možné obnoviť.","backupTitle":"Zálohovanie","backupText":"Údaje sú iba v telefóne a appka nemá server. V Androide sa nezálohujú na Google Disk a pri nastavovaní nového telefónu sa neprenesú: sú zašifrované kľúčom, ktorý sa z telefónu nedá skopírovať, takže by sa v novom telefóne aj tak neotvorili. Na iPhone sa rovnako nezálohujú do iCloudu ani do zálohy v počítači a kľúč sa do nového iPhonu neprenesie. V Profile si môžeš vytvoriť zálohu chránenú heslom, uložiť ju, kam chceš, a v novom telefóne ju obnoviť. Heslo k zálohe nepoznáme, preto ho nevieme ani obnoviť. Pred výmenou telefónu si vytvor zálohu. Bez nej sa pri strate či výmene telefónu údaje stratia.","ageTitle":"Vek","ageText":"Appka je určená pre ľudí od 16 rokov.","changesTitle":"Zmeny zásad","changesText":"O zmenách týchto zásad ťa upozorníme priamo v appke. Pri podstatnej zmene ťa požiadame o nový súhlas. Staršie znenia ti na požiadanie pošleme.","weatherTitle":"Počasie a tlak (Vestie+)","weatherText":"Ak si túto funkciu zapneš, appka pri aktualizácii počasia (pri otvorení appky, najviac raz za 3 hodiny, alebo keď o ňu požiadaš) pošle poskytovateľovi počasia polohu zaokrúhlenú na približne 10 km, aby získala skutočné počasie a tlak vzduchu. Poskytovateľom je OpenWeather Ltd., 30 St Mary Axe, Londýn, Spojené kráľovstvo. Pre Spojené kráľovstvo má EÚ rozhodnutie o primeranej ochrane osobných údajov. Poskytovateľ pritom, ako pri každej požiadavke na internet, technicky vidí aj tvoju IP adresu a technické údaje, ktoré telefón k požiadavke pripojí: model telefónu, verziu systému a prehliadača, jazyk a názov appky. Podľa svojich zásad ochrany súkromia (openweather.co.uk/privacy-policy) IP adresu ani polohu z týchto požiadaviek neukladá. Žiadne tvoje záznamy sa neodosielajú. Poslednú zaokrúhlenú polohu si appka pamätá v telefóne, kým funkciu nevypneš alebo kým neskončí Vestie+. Funkciu môžeš kedykoľvek vypnúť.","healthTitle":"Prepojenie s aplikáciami zdravia (Vestie+)","healthText":"Ak prepojíš Apple Zdravie alebo Health Connect, appka z nich iba číta vybrané údaje do tohto telefónu: spánok (čas zaspatia, prebudenia a dĺžku), kroky po dňoch a tréningy (iba druh, čas a trvanie). Pri prepojení načíta aj posledných 90 dní. Nič do nich nezapisuje a nikam ich neodosiela. Tieto údaje nepoužívame na reklamu, nepredávame ich a nikomu ich neposkytujeme. Prepojenie môžeš kedykoľvek zrušiť. To, čo sa už načítalo, ostane v tvojich záznamoch, kým to nevymažeš, a povolenie odoberieš v nastaveniach telefónu.","purchasesTitle":"Predplatné","purchasesText":"Platbu za Vestie+ vybavuje Google Play alebo Apple ako samostatný prevádzkovateľ podľa svojich podmienok a zásad a môže pri tom údaje spracúvať aj mimo EÚ. Tvoje platobné údaje nevidíme. Appka sa od obchodu dozvie, či je predplatné aktívne, kedy sa začalo, a číslo objednávky (v Google Play sa začína GPA., v App Store je to číslo transakcie), a uloží si to v telefóne. My vidíme v účte vývojára v Google Play údaje o objednávke, ktoré nám sprístupní obchod (najmä číslo objednávky, dátum, sumu a krajinu) a v App Store Connect od Apple súhrnné prehľady predaja bez mien zákazníkov, nie záznamy z appky. Používame ich na účtovníctvo a pri Google Play aj na vrátenie peňazí. Účtovné doklady uchovávame 10 rokov, ako ukladá zákon o účtovníctve, a vidí ich náš účtovník. Knižnica Google Play, cez ktorú appka predplatné kupuje a overuje, pošle pri tom Googlu aj technické údaje o tom, či nákup a spojenie fungujú (diagnostika). Appka ju zapne iba pri ponuke Vestie+, nákupe, obnovení nákupu a overení predplatného. Nie je v nich nič o tvojom zdraví. Na iPhone appka kupuje a overuje predplatné cez systém iOS (StoreKit) a knižnicu Google Play nepoužíva.","linksTitle":"Odkazy na web a komunitu","linksText":"Appka obsahuje odkazy na web vestibularnamigrena.sk a na komunitu na Facebooku, Instagrame a Discorde. Nič im neodosiela. Keď odkaz otvoríš, opustíš appku a platia pravidlá a zásady danej služby.","retentionTitle":"Ako dlho","retentionText":"Záznamy sú v telefóne, kým ich nevymažeš, neodvoláš súhlas alebo neodinštaluješ appku. Zálohu a exporty máš u seba ty a sám/sama rozhoduješ, kedy ich zmažeš. Číslo objednávky si appka pamätá, kým je predplatné aktívne. Lehoty pre e-maily sú v časti Keď nám napíšeš a pre účtovné doklady v časti Predplatné.","contactTitle":"Keď nám napíšeš","contactText":"Ak napíšeš na support@vestibularnamigrena.sk, spracúvame tvoju e-mailovú adresu a obsah správy iba na to, aby sme ti odpovedali. Bežnú správu vymažeme najneskôr 1 rok po vybavení. Oznámenie o odstúpení a reklamáciu (meno, číslo objednávky, e-mail) uchovávame 3 roky, kým sa z nich dajú uplatniť nároky. Formulár na odstúpenie na našom webe (vestibularnamigrena.sk/vestie/odstupenie) pošle meno, e-mail a číslo objednávky e-mailom nám a potvrdenie tebe. Do databázy nič neukladá. Na ochranu pred zneužitím si server najviac hodinu pamätá odtlačok IP adresy, z ktorého sa adresa nedá zistiť. E-maily sú uložené u poskytovateľa našej e-mailovej schránky a webu na Slovensku, ktorý ich pre nás spracúva ako sprostredkovateľ. Pri vrátení peňazí v Google Play použijeme číslo objednávky. Za nákupy v App Store vracia peniaze Apple. Do správy prosím nepíš viac údajov o zdraví, než treba. Ak ich napíšeš, použijeme ich iba na odpoveď tebe.","requiredTitle":"Musíš údaje poskytnúť?","requiredText":"Nie, zákon ani zmluva ti to neukladajú. Bez súhlasu so spracúvaním údajov o zdraví však appka nemôže fungovať, lebo denník bez nich nevznikne. Všetko ostatné je dobrovoľné: meno, menštruačný cyklus, počasie podľa polohy aj prepojenie so zdravotnými appkami môžeš vynechať a appka funguje ďalej. Pri odstúpení od zmluvy alebo reklamácii potrebujeme tvoje meno a e-mail, a ak ho vieš, aj číslo objednávky, inak ich nevieme vybaviť."}`),terms:JSON.parse(`{"title":"Podmienky používania","version":"Verzia {version}","providerTitle":"Kto appku poskytuje","providerText":"Appku Vestie a predplatné Vestie+ poskytuje IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, IČO 47321547, DIČ 2023812813, IČ DPH SK2023812813 (registrácia podľa § 7a zákona o DPH, nie sme platiteľ DPH), zapísaná v Obchodnom registri Mestského súdu Bratislava III, oddiel Sro, vložka č. 90506/B. Kontakt: support@vestibularnamigrena.sk, tel. +421 902 811 486.\\nTieto podmienky upravujú používanie appky a predplatného Vestie+. Ako zaobchádzame s tvojimi údajmi, opisujú samostatné Zásady ochrany súkromia.","appTitle":"Čo appka je","appText":"Vestie je osobný denník. Zapisuješ si doň príznaky, epizódy, lieky, spánok a ďalšie údaje a appka z nich ukazuje prehľady, možné súvislosti a report, ktorý môžeš ukázať lekárovi. Základná verzia je zadarmo. Appka je určená pre ľudí od 16 rokov. Vestie+ si môže predplatiť plnoletý človek alebo neplnoletý so súhlasom zákonného zástupcu.","healthTitle":"Appka nie je zdravotnícka pomôcka","healthText":"Appka nediagnostikuje, nelieči, neodporúča lieky ani ich dávkovanie a nenahrádza lekára. Možné súvislosti vychádzajú iba z tvojich záznamov, nie z lekárskeho posúdenia, a môžu byť náhodné. Upozornenia na počasie vychádzajú iba z predpovede počasia a zo zmien, ktoré máš v appke zvolené. Nehovoria nič o tvojom zdraví. O liečbe sa vždy raď s lekárom. Pri náhlych, silných alebo nezvyčajných ťažkostiach vyhľadaj lekársku pomoc alebo volaj 155 či 112.","useTitle":"Ako môžeš appku používať","useText":"Appku môžeš používať pre svoju osobnú potrebu. Appka, jej texty a ilustrácie aj značky Vestie a Vestibulárna migréna sú chránené. Patria ich majiteľom a my ich používame s ich súhlasom. Nesmieš ich kopírovať, upravovať ani šíriť ďalej bez povolenia, okrem prípadov, ktoré dovoľuje zákon. Nesmieš obchádzať predplatné ani zasahovať do fungovania appky.","plusTitle":"Čo obsahuje Vestie+","plusText":"Vestie+ pridáva k bezplatnej verzii počasie a tlak vzduchu podľa približnej polohy, upozornenia na počasie, hľadač súvislostí, pokročilé štatistiky, prepojenie s aplikáciami zdravia (spánok, kroky a tréningy) a rozšírený report pre lekára. Aktuálny rozsah je opísaný v ponuke Vestie+ v appke. Funkcie, ktoré potrebujú internet alebo iné appky, fungujú iba vtedy, keď sú dostupné (pozri Služby iných poskytovateľov).\\nVestie+ funguje v telefónoch s Androidom 8.0 alebo novším a v iPhonoch so systémom iOS 15 alebo novším. Počasie a tlak vzduchu potrebujú pripojenie na internet a povolenie približnej polohy, prepojenie so zdravím appku Health Connect (na iPhone Apple Zdravie). Appka nemá technickú ochranu proti kopírovaniu.","paymentTitle":"Cena, platba a obnovovanie","paymentText":"Vestie+ si predplácaš na mesiac alebo na rok. Cenu vrátane DPH vidíš v appke a v obchode ešte pred nákupom. Platbu vybavuje Google Play (na iPhone App Store) podľa svojich podmienok, tvoje platobné údaje nevidíme.\\nZmluva sa uzatvára na zvolené obdobie a na jeho konci sa predplatné samo obnoví o ďalšie rovnaké obdobie a znova zaplatí, kým ho nezrušíš. Cenu môžeme zmeniť. O zvýšení sa dozvieš vopred a nová cena sa ťa týka až vtedy, keď ju v Google Play (na iPhone v App Store) odsúhlasíš. Ak ju neodsúhlasíš, predplatné sa na konci aktuálneho obdobia skončí a nič ďalšie nezaplatíš. Ak sa platba nepodarí, obchod môže predplatné po opakovaných pokusoch ukončiť.\\nAk ponuka obsahuje skúšobnú dobu zadarmo, prvá platba prebehne až po jej skončení. Ak predplatné počas skúšobnej doby zrušíš, nezaplatíš nič. Skúšobnú dobu ponúka obchod iba raz na jeden účet, spolu pre oba plány. Promo kód môže dať skúšobnú dobu inej dĺžky, a to aj tomu, kto ju už mal. Platí dĺžka, ktorú ti obchod ukáže pred potvrdením, a po jej skončení sa predplatné obnovuje a platí rovnako.","contractTitle":"Uzavretie zmluvy a jazyk","contractText":"Zmluvu o Vestie+ uzavrieš v nákupnom okne Google Play (na iPhone App Store), keď potvrdíš predplatné. Pri promo kóde uplatnenom v Obchode Play ju uzavrieš potvrdením tam a potvrdenie od appky dostaneš po návrate do nej. Pred potvrdením môžeš plán zmeniť alebo nákup zrušiť. Potvrdenie objednávky ti pošle obchod e-mailom. Hneď po nákupe ti appka ukáže potvrdenie s hlavnými podmienkami a lehotou na odstúpenie, ktoré si môžeš uložiť do súboru. Nájdeš ho aj neskôr cez Vestie+ → Potvrdenie predplatného. Tieto podmienky sú vždy v appke aj na webe vestibularnamigrena.sk/vestie/podmienky.\\nZmluvu uzatváraš v slovenčine, češtine alebo angličtine podľa jazyka appky a rozhodujúce je znenie v tomto jazyku.","cancelTitle":"Zrušenie predplatného","cancelText":"Predplatné zrušíš kedykoľvek v nastaveniach predplatných v obchode. Z appky sa tam dostaneš cez Vestie+ → Spravovať v Google Play (na iPhone Spravovať v App Store). Odinštalovaním appky ani vymazaním údajov sa predplatné nezruší.\\nPo zrušení ti Vestie+ ostane do konca zaplateného obdobia alebo skúšobnej doby a ďalšia platba už neprebehne. Potom sa appka vráti do bezplatnej verzie a všetky tvoje záznamy ostanú v telefóne.","withdrawalTitle":"Odstúpenie od zmluvy a vrátenie peňazí","withdrawalText":"Ako spotrebiteľ môžeš od zmluvy o Vestie+ odstúpiť bez uvedenia dôvodu do 14 dní od jej uzavretia, teda od začiatku predplatného. Ak predplatné začína skúšobnou dobou, lehota zahŕňa aj ju: pri 7-dňovej skúšobnej dobe ti po prvej platbe ostáva ešte najmenej 7 dní. Pri dlhšej skúšobnej dobe z promo kódu môže lehota uplynúť ešte počas nej, predplatné však môžeš do konca skúšobnej doby kedykoľvek bezplatne zrušiť. Odstúpiť môžeš formulárom na vestibularnamigrena.sk/vestie/odstupenie, ktorý otvoríš aj z appky cez Vestie+ → Odstúpiť od zmluvy tu. Vyplníš meno a e-mail (číslo objednávky z potvrdenia od Google Play, ktoré sa začína GPA., alebo od Apple, iba ak ho vieš) a potvrdíš tlačidlom „Potvrdiť odstúpenie od zmluvy“. Oznámenie sa odošle hneď a na tvoj e-mail príde potvrdenie s jeho textom, dátumom a časom. Formulár funguje bez prihlásenia, aj keď appku už nemáš. Odstúpiť môžeš aj správou na support@vestibularnamigrena.sk alebo vzorovým formulárom nižšie; aj vtedy ti doručenie bezodkladne potvrdíme e-mailom. Lehota je dodržaná, ak oznámenie odošleš najneskôr v jej posledný deň. Ak odstúpiš počas skúšobnej doby, predplatné zrušíme a nič nezaplatíš. Ak už prebehla platba, vrátime ti celú sumu cez Google Play na rovnaký spôsob platby, najneskôr do 14 dní od doručenia tvojho oznámenia. Vestie+ môžeš používať hneď a aj tak dostaneš späť celú sumu, za dni používania nič nestrhávame. Vestie+ sa po odstúpení vypne.\\nNa iPhone platby za Vestie+ vybavuje Apple, ktorý jediný môže predplatné v App Store zrušiť a peniaze vrátiť. Ak odstúpiš počas skúšobnej doby, zruš predplatné v App Store (Vestie+ → Spravovať v App Store) a nič nezaplatíš. Ak už prebehla platba, požiadaj Apple o vrátenie celej sumy na reportaproblem.apple.com. Ak by ti ju Apple nevrátil, napíš nám a vrátime ti ju my.\\nPo uplynutí 14 dní sa za začaté obdobie peniaze nevracajú. Automatické obnovenie predplatného nie je nová zmluva, preto pri ňom nová lehota nevzniká. Výnimkou sú iba prípady podľa častí Zmeny appky a podmienok a Reklamácie a spory. Nezávisle od toho môže Google Play alebo Apple podľa svojich pravidiel vrátiť peniaze aj sám, napríklad pri žiadosti krátko po platbe.","formTitle":"Vzorový formulár na odstúpenie od zmluvy","formText":"Vyplň a pošli tento formulár iba vtedy, ak chceš od zmluvy odstúpiť.\\nKomu: IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, support@vestibularnamigrena.sk\\nTýmto oznamujem, že odstupujem od zmluvy o poskytnutí tejto služby: predplatné Vestie+\\nDátum objednania:\\nČíslo objednávky (GPA. alebo od Apple):\\nMeno a priezvisko:\\nAdresa:\\nPodpis (iba ak sa formulár podáva v listinnej podobe):\\nDátum:","dataTitle":"Tvoje záznamy","dataText":"Tvoje záznamy sú iba v tvojom telefóne. Nemáme k nim prístup, preto ich nevieme obnoviť, preniesť ani vrátiť. O zálohu sa staráš ty (Profil → Záloha údajov). Ak zabudneš PIN alebo heslo k zálohe, údaje sa obnoviť nedajú.","servicesTitle":"Služby iných poskytovateľov","servicesText":"Počasie a tlak poskytuje OpenWeather, spánok, kroky a tréningy číta appka z Health Connect alebo Apple Zdravia a platby vybavuje Google Play alebo App Store. Ich dostupnosť ani presnosť neovplyvníme a predpoveď počasia sa môže mýliť. Keď služba nie je dostupná, appka ukáže posledné skutočné údaje s časom, odkedy sú, alebo povie, že údaje nemá. Odkazy na web a komunitu (Facebook, Instagram, Discord) vedú mimo appky, kde platia pravidlá danej služby.","liabilityTitle":"Zodpovednosť","liabilityText":"Appku pripravujeme starostlivo, no nevieme zaručiť, že bude vždy bez chýb a bez prerušenia. Ak Vestie+ nefunguje, ako má, máš práva podľa časti Reklamácie a spory. Za škodu zodpovedáme podľa zákona, nie však za stratu údajov, ktorú sme nespôsobili, napríklad pri strate telefónu bez zálohy. Appka nenahrádza lekára, preto rozhodnutia o liečbe vždy konzultuj s ním. Týmto nie sú dotknuté tvoje zákonné práva spotrebiteľa ani zodpovednosť za škodu spôsobenú úmyselne alebo na zdraví.","changesTitle":"Zmeny appky a podmienok","changesText":"Appku môžeme meniť a vylepšovať, ak je na to dôvod, napríklad bezpečnosť, zmena zákona, zmena služby iného poskytovateľa alebo lepšie fungovanie appky. Za zmenu nič nedoplácaš. Ak by zmena tvoj prístup k Vestie+ alebo jeho používanie viac než málo zhoršila alebo ak by sme Vestie+ ukončili, upozorníme ťa v appke vopred. Do 30 dní od upozornenia alebo od zmeny, podľa toho, čo nastane neskôr, môžeš zmluvu bezplatne ukončiť a vrátime ti peniaze za nevyužitú časť zaplateného obdobia. O zmenách týchto podmienok ťa upozorníme v appke. Ak s nimi nesúhlasíš, môžeš predplatné zrušiť a do konca zaplateného obdobia pre teba platia pôvodné podmienky.","complaintsTitle":"Reklamácie a spory","complaintsText":"Ak Vestie+ nefunguje, ako má, napíš na support@vestibularnamigrena.sk, čo sa deje. Prijatie reklamácie ti potvrdíme e-mailom, chybu odstránime bez zbytočného odkladu a reklamáciu vybavíme najneskôr do 30 dní. Výsledok ti pošleme e-mailom, a ak reklamáciu zamietneme, napíšeme aj dôvod. Ak chybu v primeranom čase neodstránime alebo je taká závažná, že nemožno čakať, máš nárok na primeranú zľavu alebo môžeš zmluvu ukončiť. Pri ukončení ti vrátime peniaze za obdobie, keď Vestie+ nefungovalo, aj za nevyužitú časť zaplateného obdobia, najneskôr do 14 dní od doručenia tvojho oznámenia. Práva z vád máš po celý čas, kým ti Vestie+ poskytujeme.\\nAktualizácie potrebné na to, aby Vestie+ fungovalo v súlade so zmluvou, sprístupníme v obchode. Ak si ich napriek upozorneniu nenainštaluješ, nezodpovedáme za chybu, ktorú by aktualizácia odstránila.\\nAk nie si spokojný/spokojná s vybavením alebo si myslíš, že sme porušili tvoje práva, môžeš nás na support@vestibularnamigrena.sk požiadať o nápravu. Ak tvoju žiadosť zamietneme alebo na ňu do 30 dní neodpovieme, môžeš podať návrh na alternatívne riešenie sporu Slovenskej obchodnej inšpekcii (soi.sk) alebo inému subjektu zo zoznamu Ministerstva hospodárstva SR (mhsr.sk). Dozor nad ochranou spotrebiteľa vykonáva Slovenská obchodná inšpekcia.","lawTitle":"Rozhodné právo","lawText":"Tieto podmienky sa riadia právom Slovenskej republiky. Ak žiješ v inej krajine Európskej únie, ostáva ti aj ochrana, ktorú ti dávajú záväzné predpisy tvojej krajiny."}`),dataDeletion:{title:`Vymazanie údajov`,version:`Verzia {version}`,appTitle:`Čoho sa to týka`,appText:`Vestie je denník pri vestibulárnej migréne a závratoch. Vydáva ho IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava. Appka nemá účet ani prihlásenie. Tvoje záznamy sú iba v tvojom telefóne a my k nim nemáme prístup, preto ich vymažeš priamo v appke.`,inAppTitle:`Vymazanie záznamov v appke`,inAppText:`1. Otvor Vestie a ťukni na ikonu profilu vpravo hore.
2. V časti Súkromie ťukni na Vymazať všetky dáta a potvrď.
Natrvalo sa vymažú všetky záznamy, nastavenia aj PIN v tomto telefóne. Rovnako to urobí Odvolať súhlas v tej istej časti alebo odinštalovanie appky. Zálohy a exporty, ktoré si uložil/a mimo appky, zmaž tam, kde sú uložené.`,emailTitle:`Vymazanie údajov, ktoré máme my`,emailText:`Ak si nám písal/a, napíš na support@vestibularnamigrena.sk, že chceš vymazať svoje údaje. Vymažeme tvoje e-maily a ostatné údaje o tebe, ktoré nemusíme uchovávať, a do jedného mesiaca ti to potvrdíme. Približnú polohu na počasie posiela appka priamo poskytovateľovi počasia OpenWeather, my ju nedostávame. Technické údaje o nákupe (diagnostiku) spracúva Google, na iPhone Apple.`,keptTitle:`Čo uchovávame aj po žiadosti`,keptText:`Oznámenie o odstúpení od zmluvy a reklamáciu (meno, číslo objednávky, e-mail) uchovávame 3 roky, kým sa z nich dajú uplatniť nároky. Účtovné doklady k predplatnému Vestie+ uchovávame 10 rokov, ako ukladá zákon o účtovníctve. Potom ich vymažeme. Predplatné zrušíš a históriu nákupov spravuješ v Google Play alebo v App Store.`,moreTitle:`Viac informácií`,moreText:`Podrobnosti sú v zásadách ochrany súkromia: https://www.vestibularnamigrena.sk/vestie/zasady/`},profileSetup:{title:`Vytvor si profil`,lead:`Profil existuje iba v tomto telefóne - bez e-mailu a hesla na internete. Prihlasovať sa budeš PIN kódom.`,pinTitle:`Prihlasovací PIN`,pinText:`V ďalšom kroku si nastavíš 6-miestny PIN. Budeš sa ním prihlasovať a zároveň zašifruje tvoje údaje v telefóne.`,nameLabel:`Ako ťa máme oslovovať?`,namePlaceholder:`Tvoje meno`,nameHint:`Nepovinné. Uvidíš ho v pozdrave na domovskej obrazovke.`,pinAlready:`PIN už máš nastavený. Zmeniť ho môžeš v Profile → Zabezpečenie.`},pin:{progress:`Zadané {n} z {total} číslic`,keypad:`Klávesnica na PIN`,delete:`Zmazať číslicu`,prompt:{current:`Zadaj svoj súčasný PIN`,new:`Zvoľ si 6-miestny PIN`,confirm:`Zopakuj PIN pre kontrolu`},title:{set:`Nastav si prihlasovací PIN`,change:`Zmena PIN-u`,disable:`Vypnutie PIN-u`},setLead:`Budeš sa ním prihlasovať a zároveň zašifruje tvoje údaje v telefóne. Ak ho zabudneš, údaje nie je možné obnoviť - my k nim nemáme prístup.`,checking:`Overujem…`,wrong:`Nesprávny PIN. Skús to znova.`,blocked:`Príliš veľa nesprávnych pokusov. Skús to znova o {time}.`,weak:`Tento PIN sa dá ľahko uhádnuť, napríklad dátum, rad čísel alebo opakujúce sa číslice. Zvoľ iný.`,mismatch:`PIN-y sa nezhodujú. Zvoľ si PIN znova.`,saving:`Šifrujem údaje…`,enabled:`PIN je nastavený, údaje sú zašifrované`,changed:`PIN bol zmenený`,disabled:`PIN je vypnutý`,blockedSeconds:`Príliš veľa nesprávnych pokusov. Skús to znova o {n} s.`,deviceError:`PIN sa teraz nepodarilo overiť. Skús to znova.`,keystoreError:`Telefón teraz nevedel PIN bezpečne uložiť, nič sa nezmenilo. Zopakuj nový PIN a skús to znova.`,storageError:`Zmenu sa nepodarilo uložiť do telefónu, nič sa nezmenilo. Uvoľni miesto v telefóne a skús to znova.`,unlockError:`Prihlásenie sa teraz nepodarilo. Skús to znova.`},lock:{title:`Prihlás sa`,lead:`Zadaj svoj PIN`,forgot:`Zabudnutý PIN?`,forgotTitle:`Zabudnutý PIN`,forgotText:`PIN nie je možné obnoviť - tvoje údaje sú zašifrované iba v tomto telefóne a my k nim nemáme kľúč. Môžeš ich iba vymazať a začať odznova.`,forgotConfirm:`Vymazať všetko a začať odznova`,moved:{title:`Údaje sú z iného telefónu`,text:`Keď je zapnutý PIN, údaje sa dajú otvoriť iba v telefóne, v ktorom vznikli. Po prenose do nového telefónu sa preto neotvoria ani so správnym PIN-om.`,backup:`Ak máš zálohu, začni odznova a po úvode ju obnov v Profile → Záloha údajov. Ak ešte máš starý telefón, vytvor zálohu v ňom. Údaje v ňom ostali tak, ako boli.`,action:`Začať odznova`,confirmTitle:`Začať odznova?`,confirmText:`Údaje prenesené z iného telefónu sa z tohto telefónu vymažú. Záznamy potom obnovíš zo zálohy.`,confirm:`Vymazať a začať odznova`},biometric:`Použiť odtlačok prsta`,biometricTitle:`Prihlás sa do Vestie`,biometricCancel:`Zadať PIN`,biometricPin:`Teraz zadaj PIN. Potom sa zase prihlásiš odtlačkom.`,biometricChanged:`Odtlačky v telefóne sa zmenili. Zadaj PIN a odtlačok znova zapni v Profile.`,biometricLockout:`Priveľa pokusov s odtlačkom. Zadaj PIN.`,biometricError:`Odtlačok sa teraz nepodarilo použiť. Zadaj PIN.`},security:{title:`Zabezpečenie`,pin:`Prihlasovanie PIN-om`,pinOnHint:`Údaje sú v telefóne zašifrované a appka ich bez PIN-u neotvorí.`,pinOnHintFingerprint:`Údaje sú v telefóne zašifrované a appka ich bez PIN-u alebo odtlačku neotvorí.`,pinOffHint:`Bez PIN-u sa do appky dostane ktokoľvek s tvojím odomknutým telefónom.`,changePin:`Zmeniť PIN`,autoLock:`Automaticky odhlásiť`,autoLockOptions:{m0:`Hneď po odchode z appky`,m1:`Po 1 minúte`,m5:`Po 5 minútach`,m15:`Po 15 minútach`},biometrics:`Odomykanie tvárou alebo odtlačkom`,biometricsHint:`Dostupné v mobilnej aplikácii.`,fingerprint:`Prihlasovanie odtlačkom prsta`,fingerprintHint:`PIN ostáva, appka si ho vypýta raz za týždeň. Prihlási sa každý, kto má v tomto telefóne pridaný odtlačok.`,fingerprintOn:`Odtlačok prsta je zapnutý`,fingerprintOff:`Odtlačok prsta je vypnutý`,fingerprintNone:`Najprv si v nastaveniach telefónu pridaj odtlačok prsta.`,fingerprintError:`Odtlačok prsta sa teraz nepodarilo zapnúť. Skús to znova.`},privacy:{deviceOnly:`Záznamy sú iba v tomto telefóne`,deviceOnlyHint:`Appka záznamy o zdraví nikam neodosiela a my k záznamom v appke nemáme prístup.`,export:`Exportovať moje údaje`,exportHint:`Čitateľný súbor JSON so všetkými záznamami, napríklad na prenos inam. Nie je zašifrovaný.`,exportDone:`Súbor s údajmi je pripravený`,consent:`Súhlas so spracovaním údajov`,consentGiven:`Udelený {date}`,withdraw:`Odvolať súhlas`,withdrawTitle:`Odvolať súhlas?`,withdrawText:`Bez súhlasu appka nemôže uchovávať tvoje údaje o zdraví. Odvolaním sa natrvalo vymažú všetky údaje v tomto telefóne. Zálohy a exporty, ktoré máš uložené inde, a povolenia v nastaveniach telefónu ostávajú.`,withdrawConfirm:`Odvolať a vymazať údaje`,backupFirst:`Najprv urobiť zálohu`,plusNotCancelled:`Predplatné Vestie+ sa tým nezruší. Ak ho už nechceš, zruš ho v {store}, inak sa bude ďalej obnovovať.`,exportFailed:`Súbor sa nepodarilo vytvoriť. Skús to znova.`,importTitle:`Obnoviť údaje zo súboru?`,importText:`Všetky záznamy v tomto telefóne sa nahradia záznamami zo súboru. Predplatné a PIN sa nezmenia.`,importConfirm:`Obnoviť`,importDone:`Údaje sú obnovené`},backup:{title:`Záloha údajov`,profileHint:`Súbor chránený heslom. Z neho obnovíš záznamy, napríklad v novom telefóne.`,lead:`Appka nemá server, tvoje záznamy sú iba v tomto telefóne. Zálohu si ulož mimo neho, napríklad na Google Disk alebo do počítača. Keď telefón vymeníš alebo stratíš, obnovíš z nej všetky záznamy. Ak máš zapnutý PIN, priamy prenos do nového telefónu s Androidom nestačí, záznamy v ňom otvoríš iba zo zálohy.`,leadIos:`Appka nemá server, tvoje záznamy sú iba v tomto telefóne. Zálohu si ulož mimo neho, napríklad do iCloud Drive alebo do počítača. Keď telefón vymeníš alebo stratíš, obnovíš z nej všetky záznamy. Záloha iPhonu ani prenos do nového iPhonu záznamy z appky neobsahujú, preneseš ich iba touto zálohou.`,lastAt:`Posledná záloha: {date}`,never:`Zatiaľ si zálohu nevytvoril/a.`,createTitle:`Vytvoriť zálohu`,password:`Heslo k zálohe`,passwordHint:`Aspoň {n} znakov. Najľahšie si zapamätáš tri či štyri slová, ktoré spolu nesúvisia. Nepoužívaj svoj PIN ani heslo, ktoré máš inde.`,passwordRepeat:`Zopakuj heslo`,passwordWarning:`Heslo si zapamätaj alebo zapíš na bezpečné miesto. Bez neho sa záloha nedá otvoriť ani obnoviť a nikto ti ho nevie zistiť.`,create:`Vytvoriť zálohu`,creating:`Vytváram zálohu…`,created:`Záloha je hotová. Ulož si ju mimo telefónu.`,failed:`Zálohu sa nepodarilo vytvoriť. Skús to znova.`,fileName:`zaloha`,restoreTitle:`Obnoviť zo zálohy`,restore:`Vybrať súbor so zálohou`,restoreHint:`Napríklad v novom telefóne. Záznamy v tomto telefóne sa nahradia záznamami zo zálohy.`,restoreLead:`Záloha je zašifrovaná. Zadaj heslo, ktoré si k nej zvolil/a.`,restoreLeadDate:`Záloha z {date} je zašifrovaná. Zadaj heslo, ktoré si k nej zvolil/a.`,restoreSubmit:`Obnoviť`,reminderTitle:`Pripomienka`,reminder:`Pripomínať zálohu`,reminderHint:`Raz za mesiac sa na obrazovke Dnes ukáže krátka pripomienka.`,privacy:`Záloha sa sama nikam neodosiela. Kam ju uložíš, rozhoduješ ty. Je zašifrovaná heslom, ktoré poznáš iba ty.`,errors:{tooShort:`Heslo musí mať aspoň {n} znakov.`,mismatch:`Heslá sa nezhodujú.`,passwordRequired:`Zadaj heslo k zálohe.`,wrongPassword:`Nesprávne heslo alebo poškodený súbor.`,invalidFile:`Tento súbor sa nedá načítať. Vyber zálohu alebo export z appky.`,newerVersion:`Táto záloha je z novšej verzie appky. Aktualizuj appku a obnov ju znova.`,weak:`Toto heslo sa dá ľahko uhádnuť, napríklad bežné slovo, rok, rad čísel alebo opakovanie. Skús tri či štyri slová, ktoré spolu nesúvisia.`,tooLarge:`Súbor je príliš veľký na zálohu z appky. Vyber zálohu alebo export z appky.`},card:{title:`Zálohuj si svoje záznamy`,textNever:`Záznamy sú iba v tomto telefóne. Ak ho stratíš alebo vymeníš, bez zálohy o ne prídeš.`,textOld:`Posledná záloha je z {date}. Vytvor si novú, nech máš v bezpečí aj novšie záznamy.`,action:`Vytvoriť zálohu`,later:`Teraz nie`},cloudWarning:`Keď zálohu uložíš na Google Disk alebo ju pošleš e-mailom, chráni ju iba toto heslo. Kto súbor získa, môže ho skúšať uhádnuť koľkokrát chce.`,cloudWarningIos:`Keď zálohu uložíš do iCloud Drive alebo ju pošleš e-mailom, chráni ju iba toto heslo. Kto súbor získa, môže ho skúšať uhádnuť koľkokrát chce.`},plural:{entries:{one:`{n} záznam`,few:`{n} záznamy`,other:`{n} záznamov`},times:{other:`{n}×`},days:{one:`{n} deň`,few:`{n} dni`,other:`{n} dní`},weeks:{one:`{n} týždeň`,few:`{n} týždne`,other:`{n} týždňov`},months:{one:`{n} mesiac`,few:`{n} mesiace`,other:`{n} mesiacov`},years:{one:`{n} rok`,few:`{n} roky`,other:`{n} rokov`},episodes:{one:`{n} epizóda`,few:`{n} epizódy`,other:`{n} epizód`},hardDays:{one:`{n} ťažší deň`,few:`{n} ťažšie dni`,other:`{n} ťažších dní`}},community:{title:`Komunita a podpora`,lead:`Nemusíš na to byť osamote. V našej komunite zdieľame vlastné skúsenosti, podržíme sa a odporúčame si špecialistov.`,facebook:`Facebook skupina`,facebookHint:`Skúsenosti, otázky a vzájomná podpora`,instagram:`Instagram`,instagramHint:`@vestibularnamigrena`,discord:`Discord`,discordHint:`Rozhovory s komunitou v reálnom čase`,webTitle:`Články na našom webe`,webText:`O diagnóze, liečbe a živote s vestibulárnou migrénou.`,webUrl:`www.vestibularnamigrena.sk`,external:`(otvorí sa mimo aplikácie)`,note:`Skúsenosti a odporúčania z komunity nenahrádzajú vyšetrenie a radu lekára.`,soon:`Čoskoro`},episodeTypes:{vestibular:`Vestibulárna epizóda`,migraine_headache:`Migréna s bolesťou hlavy`,migraine_no_headache:`Migréna bez bolesti hlavy`,other:`Iné`,unsure:`Neviem`},relief:{rest:`Oddych`,sleep:`Spánok`,dark_room:`Oddych v tmavej miestnosti`,hydration:`Pitie vody`,relaxation:`Relaxácia alebo meditácia`,cold_compress:`Studený obklad`,warm_compress:`Teplý obklad`,shower:`Sprcha`,food:`Jedlo`,other:`Iné`},impact:{work_study:`Práca alebo štúdium`,sleep:`Spánok`,daily_activities:`Bežné denné činnosti`,social:`Kontakt s rodinou a priateľmi`,movement:`Pohyb a fyzické aktivity`,rest:`Oddych a relaxácia`,other:`Iné`,none:`Epizóda ma výrazne neobmedzila`},episodeFlow:{typeTitle:`Aká to bola epizóda?`,typeLead:`Všetko v podrobnostiach je nepovinné. Čo nevieš, preskoč a doplň neskôr.`,intensity:`Celková intenzita`,symptomsTitle:`Aké príznaky sa objavili?`,symptomsLead:`Vyber jeden alebo viac. Silu každého zadáš v ďalšom kroku.`,date:`Dátum`,time:`Čas`,triggersTitle:`Čo ju mohlo spustiť?`,triggersLead:`Vyber všetko, čo sa ťa týka. Ide o možné súvislosti, nie potvrdené príčiny. Môžeš vybrať viac možností.`,customTrigger:`Vlastný spúšťač`,customTriggerPlaceholder:`Napíš, čo to bolo`,medsTitle:`Užil/a si počas epizódy liek?`,medsLead:`Označ lieky a kedy si ich užil/a. Užitie sa uloží aj do Liečby.`,medsLogged:`Už zaznamenané počas epizódy`,medsNone:`Zatiaľ nemáš pridané žiadne lieky.`,addMed:`Pridať liek`,medsWhen:`Kedy si ich užil/a`,medsOutside:`Čas musí byť počas epizódy.`,helped:`Pomohlo to?`,reliefTitle:`Čo ti prinieslo úľavu?`,summaryTitle:`Zhrnutie epizódy`,summaryLead:`Skontroluj, čo si vyplnil/a. Každú časť môžeš upraviť.`,summaryMissing:`Ešte môžeš doplniť`,save:`Uložiť epizódu`,saved:`Epizóda bola uložená`,edit:`Upraviť`,sections:{type:`Typ`,intensity:`Intenzita`,time:`Čas`,symptoms:`Príznaky`,triggers:`Možné spúšťače`,meds:`Lieky`,helped:`Pomohlo to?`,relief:`Úľava`,impact:`Obmedzenia`},reliefLead:`Môžeš vybrať viac možností.`,reliefOther:`Čo ešte ti pomohlo?`,reliefOtherPlaceholder:`Napíš, čo to bolo`,impactTitle:`Ako ťa epizóda obmedzila?`,impactLead:`V ktorých oblastiach každodenného života si pocítil/a jej vplyv?`,impactOther:`Čo ešte epizóda ovplyvnila?`,impactOtherPlaceholder:`Napíš, čo to bolo`},symptomInfo:{open:`Čo znamená {name}?`,close:`Rozumiem`,dizziness:`Pocit omámenia, neistoty alebo straty rovnováhy. Môžeš mať pocit, že sa ti zatočila hlava, cítiš sa na odpadnutie alebo nemáš istotu pri státí či chôdzi.`,vertigo:`Falošný pocit pohybu, hoci sa v skutočnosti nehýbeš. Môžeš mať pocit, že sa točíš ty, že sa otáča miestnosť alebo že sa okolité prostredie pohybuje.`,brain_fog:`Stav, pri ktorom máš problém sústrediť sa, jasne premýšľať alebo spracovávať informácie. Môžeš mať pocit, že ti to myslí pomalšie, ťažšie hľadáš slová alebo sa horšie orientuješ v myšlienkach.`,visual_sensitivity:`Zvýšená citlivosť na vizuálne podnety. Pohybujúce sa obrazy, rušné prostredie, vzory, davy ľudí alebo obrazovky môžu vyvolávať závrat, nevoľnosť alebo dezorientáciu.`,tinnitus:`Vnímanie zvuku v jednom alebo oboch ušiach, hoci v okolí nie je žiadny skutočný zdroj zvuku. Môže ísť o pískanie, hučanie, bzučanie alebo šumenie.`,rocking:`Pocit, akoby sa tvoje telo alebo okolie jemne hojdalo, kolísalo zo strany na stranu alebo pohybovalo dopredu a dozadu, podobne ako na lodi.`,floating:`Pocit, akoby si sa nadnášal/a, nemal/a pevný kontakt so zemou.`,unsteadiness:`Pocit neistoty pri státí alebo chôdzi, akoby si strácal/a rovnováhu, vychyľoval/a sa do strán alebo potreboval/a oporu pri pohybe.`},quickIntake:{title:`Ktorý liek si užil/a?`,lead:`Vyber liek. V ďalšom kroku zadáš čas a či ti pomohol.`,add:`Pridať nový liek`,empty:`Zatiaľ nemáš pridané žiadne lieky. Pridaj liek a potom zaznamenáš jeho užitie.`},plus:JSON.parse(`{"name":"Vestie+","lockedLabel":"Súčasť Vestie+","tryChip":"Vyskúšať","demoChip":"Ukážka","features":{"weather":{"title":"Počasie a tlak","text":"Počasie a atmosférický tlak sa automaticky zaznamenávajú podľa tvojej polohy."},"forecast":{"title":"Upozornenia na počasie","text":"Vopred ťa upozorní na predpovedané výraznejšie zmeny atmosférického tlaku, teploty alebo vlhkosti."},"finder":{"title":"Hľadač súvislostí","text":"Porovná dni s ťažkosťami a bez nich a ukáže možné súvislosti."},"stats":{"title":"Pokročilé štatistiky","text":"Sleduj dlhodobý vývoj, časy výskytu epizód a prehľad užívania liekov po mesiacoch."},"health":{"title":"Prepojenie s aplikáciami zdravia","text":"Automatické zaznamenávanie spánku, krokov a tréningov cez Health Connect vrátane údajov z podporovaných hodiniek.","textIos":"Automatické zaznamenávanie spánku, krokov a tréningov cez Apple Zdravie vrátane údajov z podporovaných hodiniek."},"report":{"title":"Rozšírený report pre lekára","text":"Rozšírený report s údajmi o počasí, atmosférickom tlaku, fyzickej aktivite a možných súvislostiach."}},"periods":{"d90":"90 dní","d180":"6 mesiacov","d365":"12 mesiacov"},"plans":{"yearly":{"name":"Ročne","per":"ročne","hint":"V prepočte {monthly} mesačne, {trial} zadarmo","hintNoTrial":"V prepočte {monthly} mesačne","badge":"Ušetríš {percent} %","cta":"Vyskúšať {trial} zadarmo","ctaNoTrial":"Predplatiť za {price} ročne","terms":"{trial} zadarmo, potom {price} ročne. Predplatné sa obnovuje automaticky. Ak ho v {store} zrušíš pred koncom skúšky, nič nezaplatíš.","termsNoTrial":"{price} ročne. Predplatné sa obnovuje automaticky, kým ho v {store} nezrušíš."},"monthly":{"name":"Mesačne","per":"mesačne","hint":"{trial} zadarmo, zrušíš kedykoľvek","hintNoTrial":"Zrušíš kedykoľvek","cta":"Vyskúšať {trial} zadarmo","ctaNoTrial":"Predplatiť za {price} mesačne","terms":"{trial} zadarmo, potom {price} mesačne. Predplatné sa obnovuje automaticky. Ak ho v {store} zrušíš pred koncom skúšky, nič nezaplatíš.","termsNoTrial":"{price} mesačne. Predplatné sa obnovuje automaticky, kým ho v {store} nezrušíš."}},"paywall":{"title":"Viac prehľadu vďaka rozšírenému sledovaniu","lead":"Vestie+ ti prináša sledovanie počasia a tlaku, upozornenia na zmeny počasia a porovnanie, ktoré ukáže možné súvislosti v tvojich záznamoch. Základný denník zostáva zadarmo.","choosePlan":"Vyber si predplatné","renewal":"Ceny sú vrátane DPH. Platbu vybaví {store}. Predplatné môžeš kedykoľvek zrušiť v nastaveniach {store}. Zrušenie platí ku koncu zaplateného obdobia alebo skúšobnej doby a Vestie+ ti dovtedy ostane.","withdrawal":"Od zmluvy môžeš odstúpiť bez uvedenia dôvodu do 14 dní od začiatku predplatného, aj keď začína skúšobnou dobou, a vrátime ti celú sumu. Odstúpiť môžeš z appky (Vestie+ → Odstúpiť od zmluvy tu) formulárom na našom webe. Podrobnosti sú v podmienkach používania.","acceptTerms":"Pokračovaním prijímaš {terms}.","acceptTermsLink":"podmienky používania","loadingPrices":"Načítavam ceny…","pricesFailed":"Ceny sa nepodarilo načítať. Skontroluj pripojenie na internet a skús to znova.","retryPrices":"Skúsiť znova","restored":"Predplatné už máš, Vestie+ je znova zapnuté.","freeTitle":"Základný denník ostáva zadarmo","freeText":"Záznamy príznakov a epizód, kalendár, prehľady, lieky, spánok aj report pre lekára. Keď predplatné skončí, tvoje záznamy ostanú tvoje.","demoNote":"V tomto náhľade sa nič neplatí.","restore":"Obnoviť nákup","redeem":"Mám promo kód","disclaimer":"Vestie+ nie je zdravotnícka pomôcka. Neposkytuje diagnózu ani liečbu a nenahrádza konzultáciu s lekárom.","notNow":"Teraz nie","nativeOnly":"Nákup bude dostupný v mobilnej appke.","nothingToRestore":"Nenašli sme žiadny nákup na obnovenie.","purchaseFailed":"Nákup sa nepodaril. Skús to znova neskôr.","purchasePending":"Platba sa ešte spracúva. Vestie+ sa zapne, keď ju obchod potvrdí.","provider":"Poskytovateľ: IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, IČO 47321547, support@vestibularnamigrena.sk.","verifyNeeded":"Predplatné Vestie+ sa už dlhšie nepodarilo overiť v {store}. Pripoj sa na internet a ťukni na Obnoviť nákup. Tvoje záznamy ostávajú."},"redeem":{"title":"Promo kód","single":"Kód na jedno použitie zadáš v {store}: ťukni na tlačidlo nižšie, zadaj kód a potvrď. Keď sa vrátiš do appky, Vestie+ sa zapne samo.","promo":"Kód akcie, napríklad z komunity, zadáš pri nákupe: vyber plán, pokračuj na nákup a v okne {store} ťukni na spôsob platby a potom na Uplatniť kód.","trial":"Aj s kódom ide o skúšku zadarmo, po ktorej sa predplatné obnovuje a platí. Jej dĺžku ti {store} ukáže pred potvrdením.","open":"Otvoriť {store}","preview":"V náhľade sa kód neuplatňuje. V appke sa otvorí {store}."},"manage":{"title":"Tvoje Vestie+","lead":"Všetko na jednom mieste. Každú funkciu môžeš kedykoľvek zapnúť alebo vypnúť.","welcomeTitle":"Vitaj vo Vestie+","welcomeLead":"Počasie a tlak si zapni ako prvé. Ostatné funkcie nájdeš v zozname.","features":"Funkcie","subscription":"Predplatné","trialUntil":"Skúšobná doba do {date}","since":"Aktívne od {date}","cancel":"Zrušiť predplatné","cancelHint":"Tvoje záznamy ostanú v telefóne.","cancelTitle":"Zrušiť Vestie+?","cancelText":"Funkcie Vestie+ sa uzamknú. Všetky záznamy vrátane zaznamenaného počasia a tlaku ti ostanú.","cancelConfirm":"Zrušiť predplatné","cancelled":"Vestie+ je zrušené","toToday":"Pokračovať na Domov","enableWeather":"Zapnúť počasie a tlak","manageStore":"Spravovať v Google Play","manageStoreIos":"Spravovať v App Store","manageStoreHint":"Tu predplatné zmeníš alebo zrušíš. Tvoje záznamy ostanú v telefóne."},"change":{"row":"Prejsť na ročný plán","rowHint":"{price} ročne, v prepočte {monthly} mesačne","rowHintNoPrice":"Ročný plán vychádza lacnejšie","title":"Prejsť na ročný plán?","price":"Ročný plán za {price} ročne začne platiť hneď. Potom sa obnovuje raz za rok, kým ho nezrušíš.","noPrice":"Ročný plán začne platiť hneď. Cenu ti {store} ukáže pred potvrdením. Potom sa obnovuje raz za rok, kým ho nezrušíš.","billing":"Zaplatíš ho až v deň, keď by sa inak platil mesačný plán, takže nič neplatíš dvakrát. Skúšobná doba, ak ešte beží, ti ostáva.","billingIos":"App Store ti ročný plán zaúčtuje hneď a nevyčerpanú časť mesačného plánu ti vráti. Presnú sumu ti ukáže pred potvrdením.","confirm":"Zmenu potvrdíš v okne {store}. Appka ti potom ukáže potvrdenie ročného plánu s lehotou na odstúpenie.","continue":"Pokračovať","done":"Máš ročný plán","failed":"Plán sa nepodarilo zmeniť. Skús to znova.","ended":"Predplatné už skončilo. Plán si môžeš vybrať znova."},"withdraw":{"row":"Odstúpiť od zmluvy tu","rowHint":"Bez uvedenia dôvodu do {date}. Vrátime ti celú sumu.","rowHintIos":"Bez uvedenia dôvodu do {date}. Celú sumu ti vráti Apple.","rowHintTrial":"Bez uvedenia dôvodu do {date}. Počas skúšky nič nezaplatíš.","rowHintTrialIos":"Bez uvedenia dôvodu do {date}. Počas skúšky stačí predplatné zrušiť.","title":"Odstúpenie od zmluvy","lead":"Od zmluvy o predplatnom Vestie+ môžeš odstúpiť bez uvedenia dôvodu do {date}. Odstúpenie odošleš formulárom na našom webe, ktorý sa otvorí v prehliadači.","leadLate":"Lehota 14 dní na odstúpenie bez uvedenia dôvodu už uplynula. Ak si myslíš, že máš na odstúpenie nárok z iného dôvodu, môžeš použiť formulár alebo nám napísať.","note":"Appka pri tom nič neodosiela ani neukladá. Odstúpiť môžeš aj e-mailom na {address} alebo vzorovým formulárom z podmienok používania. Formulár je aj na vestibularnamigrena.sk/vestie/odstupenie, keby si appku už nemal/a.","demoNote":"V tomto náhľade sa formulár neotvára a nič sa neodosiela.","stepForm":"Vo formulári vyplň meno a e-mail. Číslo objednávky doplníme za teba, ak ho appka pozná.","stepFormIos":"Vo formulári vyplň meno a e-mail. Číslo objednávky z potvrdenia od Apple doplň, iba ak ho vieš.","stepConfirm":"Potvrď tlačidlom „Potvrdiť odstúpenie od zmluvy“. Oznámenie sa odošle hneď a potvrdenie s dátumom a časom ti príde e-mailom.","stepAfter":"Vrátime ti celú sumu cez Google Play do 14 dní a Vestie+ sa vypne. Tvoje záznamy ostanú v telefóne.","stepAfterIos":"Peniaze za nákup v App Store vracia iba Apple. O vrátenie celej sumy požiadaš tlačidlom nižšie (reportaproblem.apple.com). Keď Apple peniaze vráti, Vestie+ sa vypne a tvoje záznamy ostanú v telefóne.","stepAfterTrial":"Si v skúšobnej dobe, preto predplatné zrušíme a nič nezaplatíš. Vestie+ sa potom vypne a tvoje záznamy ostanú v telefóne.","stepAfterTrialIos":"Si v skúšobnej dobe: predplatné zruš v App Store tlačidlom nižšie a nič nezaplatíš. Vestie+ ti ostane do konca skúšky a tvoje záznamy ostanú v telefóne.","openForm":"Pokračovať na formulár","openFailed":"Formulár sa nepodarilo otvoriť. Napíš nám na {address}.","appleRefund":"Vrátenie peňazí cez Apple","appleFailed":"Stránku Apple sa nepodarilo otvoriť. Otvor reportaproblem.apple.com v prehliadači."},"confirmation":{"row":"Potvrdenie predplatného","rowHint":"Hlavné podmienky a lehota na odstúpenie","title":"Potvrdenie predplatného","lead":"Hlavné podmienky tvojej zmluvy o Vestie+. Appka si potvrdenie uložila v znení z dňa, keď vzniklo, a už ho nemení. Ulož si ho aj do súboru, nech ho máš aj po odinštalovaní appky.","plan":"Predplatné","price":"Cena","priceUnknown":"Podľa potvrdenia od {store}","started":"Začiatok","trialEnd":"Skúšobná doba do","order":"Číslo objednávky","withdrawUntil":"Odstúpiť možno do","providerTitle":"Poskytovateľ","providerText":"IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, IČO 47321547, DIČ 2023812813, IČ DPH SK2023812813 (registrácia podľa § 7a zákona o DPH, nie sme platiteľ DPH), zapísaná v Obchodnom registri Mestského súdu Bratislava III, oddiel Sro, vložka č. 90506/B. Kontakt: {email}, tel. +421 902 811 486.","renewalTitle":"Obnovovanie a zrušenie","renewalText":"Ceny sú vrátane DPH. Predplatné sa na konci každého obdobia samo obnoví a znova zaplatí, kým ho nezrušíš. Ak začína skúšobnou dobou, prvá platba prebehne až po jej skončení a ak ho zrušíš skôr, nezaplatíš nič. Zrušíš ho kedykoľvek v nastaveniach predplatných v {store} (Vestie+ → {manage}). Vestie+ ti potom ostane do konca zaplateného obdobia alebo skúšobnej doby.","withdrawalTitle":"Odstúpenie od zmluvy","withdrawalText":"Od zmluvy môžeš odstúpiť bez uvedenia dôvodu do {date}, teda do 14 dní od začiatku predplatného vrátane skúšobnej doby. Odstúpiť môžeš formulárom na vestibularnamigrena.sk/vestie/odstupenie (z appky cez Vestie+ → {row}), e-mailom na {email} alebo vzorovým formulárom nižšie. Ak odstúpiš počas skúšobnej doby, predplatné zrušíme a nič nezaplatíš. Ak už prebehla platba, vrátime ti celú sumu cez {store} najneskôr do 14 dní od doručenia oznámenia. Za dni, keď si Vestie+ používal/a, nič nestrhávame.","withdrawalTextIos":"Od zmluvy môžeš odstúpiť bez uvedenia dôvodu do {date}, teda do 14 dní od začiatku predplatného vrátane skúšobnej doby. Odstúpiť môžeš formulárom na vestibularnamigrena.sk/vestie/odstupenie (z appky cez Vestie+ → {row}), e-mailom na {email} alebo vzorovým formulárom nižšie. Platby v App Store vybavuje Apple, ktorý jediný môže predplatné zrušiť a peniaze vrátiť. Ak odstúpiš počas skúšobnej doby, zruš predplatné v App Store a nič nezaplatíš. Ak už prebehla platba, požiadaj Apple o vrátenie celej sumy na reportaproblem.apple.com. Ak by ti ju Apple nevrátil, napíš nám a vrátime ti ju my.","termsText":"Zmluva sa riadi podmienkami používania vo verzii {version}. Ich celé znenie z dňa, keď potvrdenie vzniklo, je súčasťou uloženého potvrdenia.","termsOpen":"Otvoriť podmienky používania","save":"Uložiť potvrdenie","saved":"Potvrdenie je uložené","saveFailed":"Potvrdenie sa nepodarilo uložiť. Skús to znova.","fileName":"plus-potvrdenie","created":"Vytvorené {time}","demoNote":"V tomto náhľade je predplatné iba ukážkové a nič sa neplatí.","snapshotNote":"Znenie uložené {time}"},"charts":{"legend":"Vysvetlivky grafu","showTable":"Zobraziť ako tabuľku"},"weather":{"hpa":"{value} hPa","temps":"{min} až {max} °C","changeShort":"{value} oproti predošlému dňu","conditions":{"clear":"Jasno","partly":"Polojasno","cloudy":"Oblačno","fog":"Hmla","rain":"Dážď","snow":"Sneh","storm":"Búrka"},"offLead":"Aplikácia bude každý deň zaznamenávať počasie a atmosférický tlak, aby si ich mal/a pri svojich záznamoch a mohol/mohla ich s nimi porovnať.","factRecord":"Od zapnutia sa zaznamenáva tlak, teplota, vlhkosť a počasie každého dňa. Zaznamenané dni ostávajú v telefóne. Dni pred zapnutím sa nedopĺňajú.","factLocation":"Pri každej aktualizácii sa spoločnosti OpenWeather Ltd. (Spojené kráľovstvo) odošle poloha zaokrúhlená na približne 10 km. Technicky pri tom vidí aj tvoju IP adresu a model telefónu s verziou systému.","factHealth":"Žiadne tvoje záznamy sa nikdy neodosielajú.","factOff":"Kedykoľvek to môžeš vypnúť.","enable":"Povoliť polohu a zapnúť","today":"Dnes","condition":"Počasie","temperature":"Teplota","humidity":"Vlhkosť","humidityValue":"Vlhkosť {value} %","forecastWord":"predpoveď","estimateWord":"odhad","episodeWord":"epizóda","chartTitle":"Tlak v čase","rangeDays":"{n} dní","chartLabel":"Graf barometrického tlaku za posledných {n} dní a predpoveď na najbližšie dni. Bodky označujú dni s epizódou.","legendPressure":"Tlak","legendForecast":"Predpoveď","legendEpisode":"Deň s epizódou","colDay":"Deň","colPressure":"Tlak","colChange":"Zmena","colEpisode":"Epizóda","forecastTitle":"Predpoveď na najbližšie dni","linkTitle":"Tlak a tvoje záznamy","linkText":"V Hľadači súvislostí si môžeš porovnať tlak so svojimi záznamami.","openFinder":"Otvoriť hľadač súvislostí","myLocation":"Podľa tvojej polohy","noData":"Pre dnešok zatiaľ nie sú údaje o počasí.","settings":"Nastavenia","updateLocation":"Aktualizovať teraz","turnOff":"Vypnúť počasie a tlak","turnOffHint":"Zaznamenané dni ostanú.","turnOffTitle":"Vypnúť počasie a tlak?","turnOffText":"Appka prestane zisťovať počasie a zabudne tvoju polohu. Dni, ktoré sa už zaznamenali, ostanú.","attribution":"Údaje o počasí poskytuje OpenWeather","disclaimer":"Údaje sú z meteorologických modelov pre tvoju približnú polohu a predpoveď sa môže líšiť od skutočnosti. Dni, keď si appku neotvoril/a, sú odhad z poslednej predpovede. Súvislosť s počasím nie je dôkazom príčiny.","loading":"Zisťujem počasie…","enabled":"Počasie a tlak sú zapnuté","errors":{"denied":"Bez povolenia polohy to nepôjde. Povoľ ju v nastaveniach telefónu alebo prehliadača.","unavailable":"Polohu sa nepodarilo zistiť. Skús to znova.","network":"Počasie sa nepodarilo načítať. Skontroluj pripojenie na internet.","setup":"Počasie v tejto verzii zatiaľ nie je nastavené. Skús to neskôr."},"episodeDay":"Počasie a aktivita v ten deň","updated":"Aktualizované {time}. Údaje sa obnovujú samy.","stale":"Bez pripojenia. Posledné údaje sú z {time}.","bands":{"low":"Nízky tlak","normal":"Bežný tlak","high":"Vyšší tlak","veryHigh":"Veľmi vysoký tlak"},"bandRanges":{"low":"menej ako 1000 hPa","normal":"1000 až 1020 hPa","high":"1021 až 1029 hPa","veryHigh":"1030 hPa a viac"},"bandTitle":"Čo znamenajú hodnoty tlaku","bandNow":"teraz","bandNote":"Hodnoty sú orientačné. Tlak je prepočítaný na hladinu mora rovnako ako v predpovediach počasia, preto sa dá porovnať aj vo vyššej nadmorskej výške. Okrem samotnej hodnoty appka ukazuje aj zmenu oproti predošlému dňu a hľadač súvislostí porovnáva dni, keď sa tlak zmenil o 6 hPa a viac."},"health":{"connected":"Prepojené","notConnected":"Neprepojené","stepsValue":"{value} krokov","lead":"Spánok, kroky a tréningy sa môžu načítavať priamo z telefónu cez Health Connect. Zapisujú tam aj hodinky ako Garmin, Samsung či Fitbit.","leadIos":"Spánok, kroky a tréningy sa môžu načítavať priamo z telefónu cez Apple Zdravie. Zapisujú tam aj hodinky ako Apple Watch či Garmin.","providers":{"apple_health":"Apple Zdravie","health_connect":"Health Connect"},"typesTitle":"Čo načítavať","types":{"sleep":"Spánok","steps":"Kroky","workouts":"Tréningy"},"privacy":"Údaje sa iba načítajú do tohto telefónu a nikam sa neodosielajú. Ručne zaznamenaný spánok sa neprepíše.","lastSync":"Naposledy načítané {time}","stepsToday":"Kroky dnes","sleepToday":"Spánok dnes v noci","stepsWeek":"Kroky za posledných 7 dní","sleepWeek":"Spánok za posledných 7 nocí (hodiny)","noValue":"bez záznamu","disconnect":"Odpojiť","disconnectTitle":"Odpojiť zdravotnú appku?","disconnectText":"Appka prestane načítavať nové údaje. To, čo sa už načítalo, ostane v tvojich záznamoch.","revokeHint":{"health_connect":"Appka zároveň zruší svoje povolenie na čítanie údajov v Health Connect.","apple_health":"Povolenie na čítanie údajov zrušíš v appke Zdravie v časti Zdieľanie."},"disconnectedToast":"Odpojené","openSettings":"Nastavenia","connectedToast":"Prepojené","connectTo":{"apple_health":"Prepojiť s Apple Zdravím","health_connect":"Prepojiť s Health Connect"},"browserOnly":"Webový prehliadač k týmto údajom nemá prístup. Prepojenie funguje iba v mobilnej appke, kde sa údaje po povolení načítavajú samy. V tomto náhľade preto nič neukazujeme, aby tu neboli vymyslené čísla.","errors":{"denied":"Bez povolenia sa údaje načítať nedajú. Povoľ ich v nastaveniach telefónu.","unavailable":"Zdravotná appka nie je v tomto telefóne dostupná. Na Androide si nainštaluj Health Connect."},"typesHint":"Pri tréningoch sa načíta iba druh a trvanie, napríklad bicykel, hokej alebo posilňovanie. Chôdza sa počíta v krokoch.","workouts":{"cycling":"Bicykel","running":"Beh","walking":"Chôdza","hiking":"Turistika","swimming":"Plávanie","strength":"Posilňovanie","hockey":"Hokej","soccer":"Futbal","basketball":"Basketbal","volleyball":"Volejbal","teamSport":"Kolektívny šport","tennis":"Tenis","racket":"Raketový šport","yoga":"Joga a strečing","dance":"Tanec","skiing":"Lyžovanie","skating":"Korčuľovanie","climbing":"Lezenie","rowing":"Veslovanie","cardio":"Kardio","combat":"Bojové športy","other":"Iná aktivita"},"workoutsWeek":"Tréningy za posledných 7 dní","workoutsNone":"Za posledných 7 dní tu nie je žiadny tréning."},"finder":{"ofDays":"{a} z {b}","percent":"{n} %","factors":{"pressure_drop":"Deň s poklesom tlaku o 6 hPa a viac","pressure_rise":"Deň s nárastom tlaku o 6 hPa a viac","humid":"Deň s vysokou vlhkosťou (85 % a viac)","temp_swing":"Deň so zmenou teploty o 8 °C a viac","short_sleep":"Noc kratšia ako 6 hodín","poor_sleep":"Noc so zlou kvalitou spánku","high_steps":"Deň s 12 000 krokmi a viac","low_steps":"Deň s menej ako 3 000 krokmi","period":"Obdobie okolo menštruácie","workout":"Deň s tréningom 30 min a viac"},"strength":{"strong":"Výraznejší rozdiel","possible":"Možná súvislosť","none":"Bez výrazného rozdielu","few":"Málo údajov"},"fewFactor":"Zatiaľ to nastalo {n}-krát, na porovnanie je to málo.","after":"Ťažší deň v ten deň alebo na druhý deň","otherDays":"V ostatných dňoch","lead":"Aplikácia porovnáva, ako často prišiel ťažší deň v deň, keď sa daný faktor objavil, alebo deň po ňom, a ako často, keď sa neobjavil. Za ťažší deň sa považuje deň s epizódou alebo príznakom s intenzitou aspoň {intensity}.","summary":"V tomto období je to {hard} z celkom {days}.","notEnough":"Zatiaľ máš zaznamenané {days} a {hard}. Na porovnanie treba aspoň 30 dní a 5 ťažších dní.","moreTitle":"Čo ešte porovnať","more":{"weather":"Zapni ich a porovnáme aj tlak, vlhkosť a teplotu.","health":"Prepoj ho a porovnáme aj kroky."},"loggedTitle":"Čo si sám/sama označil/a pri epizódach","loggedLead":"Tieto možné spúšťače zaznamenávaš iba pri epizódach, preto sa nedajú porovnať s dňami bez ťažkostí. Ukazujeme iba, koľkokrát si ich označil/a.","howTitle":"Ako to počítame","howText":"Pri každom faktore sa pozrieme, či prišiel ťažší deň v ten istý deň alebo na druhý deň (pri krokoch iba na druhý deň). Deň, v ktorý si nič nezaznamenal/a, berieme ako deň bez ťažkostí. Ak v nejaký deň chýba údaj o spánku alebo tlaku, pri porovnaní spánku či tlaku ten deň vynecháme. Rozdiel ukážeme, až keď je dosť veľký a dní na porovnanie je dosť. Aj tak môže ísť o náhodu, najmä pri označení „Možná súvislosť“.","disclaimer":"Možná súvislosť nie je dôkazom príčiny. Výsledok sa môže zmeniť s ďalšími záznamami. Ak chceš niečo zmeniť v liečbe, poraď sa s lekárom.","moreRecords":"Čím viac dní zaznamenáš, tým viac dní sa dá porovnať. Výsledky ber ako orientačné, najmä kým máš záznamov málo."},"forecast":{"today":"Dnes","tomorrow":"Zajtra","signals":{"pressure_drop":"Hlásia pokles tlaku o {amount} hPa.","pressure_rise":"Hlásia nárast tlaku o {amount} hPa.","humid":"Hlásia vysokú vlhkosť ({amount} %).","temp_swing":"Hlásia zmenu teploty o {amount} °C."},"levels":{"change":"Hlásia výraznú zmenu","calm":"Bez výrazných zmien"},"cardTitle":"Zmena počasia · {day}","factWeather":"Sleduj predpoveď atmosférického tlaku, vlhkosti a teploty na najbližšie dni.","factRecords":"Vyber si, na ktoré zmeny ťa má aplikácia upozorniť. Predvolený je pokles tlaku a výber môžeš kedykoľvek zmeniť.","factNotify":"Upozornenie dostaneš večer pred dňom, na ktorý sa predpovedá vybraná zmena.","factOff":"Upozornenia môžeš kedykoľvek vypnúť, ak ti nevyhovujú.","offLead":"Aplikácia ťa vopred upozorní na výrazné zmeny počasia očakávané na nasledujúci deň. Vyberieš si, na ktoré zmeny chceš byť upozornený/á.","disclaimer":"Upozornenia hlásia iba predpoveď počasia z meteorologických modelov pre tvoju približnú polohu a skutočnosť sa môže líšiť. Nehovoria nič o tom, ako sa budeš cítiť, a nie sú zdravotnou radou. Lieky ani liečbu podľa nich nemeň.","enable":"Zapnúť upozornenia na počasie","calmText":"Žiadna zo sledovaných zmien sa nehlási.","lead":"Výrazné zmeny počasia na dnes a najbližšie tri dni.","weatherOff":"Zapni počasie a tlak","weatherOffHint":"Upozornenia potrebujú predpoveď počasia.","notifyTitle":"Upozornenia","notify":"Upozorniť ma vopred","notifyHint":"Večer pred dňom s vybranou zmenou. Vychádza z predpovede pri poslednom otvorení appky.","notifyTime":"Kedy ma upozorniť","previewLabel":"Takto bude vyzerať upozornenie v telefóne:","disable":"Vypnúť upozornenia na počasie","staleForecast":"Predpoveď je staršia ako deň, preto na ňu teraz neupozorňujeme. Skontroluj pripojenie na internet.","nothingToNotify":"Podľa aktuálnej predpovede teraz nie je na čo upozorniť.","alertsTitle":"Na čo ma upozorniť","alerts":{"pressure_drop":"Pokles tlaku","pressure_rise":"Nárast tlaku","humid":"Vysoká vlhkosť","temp_swing":"Prudká zmena teploty"},"alertsNone":"Vyber aspoň jednu zmenu, inak appka nebude na nič upozorňovať."},"stats":{"empty":"Štatistiky sa skladajú z tvojich záznamov. Keď budeš mať zaznamenané príznaky alebo epizódy, uvidíš ich tu.","noCompare":"bez porovnania","same":"rovnako ako predtým","less":"o {value} menej","more":"o {value} viac","compareTitle":"Oproti predošlému obdobiu","compareLead":"Posledných {days} oproti rovnako dlhému obdobiu predtým.","symptomDaysValue":"dni s príznakmi: {n}","trendTitle":"Dni s príznakmi po mesiacoch","trendLabel":"Stĺpcový graf počtu dní s príznakmi za posledných 12 mesiacov.","colMonth":"Mesiac","rhythmTitle":"Kedy epizódy začínajú","rhythmLead":"Spolu {n} podľa dňa v týždni a časti dňa.","parts":{"morning":"Ráno","afternoon":"Popol.","evening":"Večer","night":"Noc"},"cycleStart":"Prvý deň menštruácie","cycleOffset":"Deň {n} od začiatku","cycleTitle":"Epizódy okolo menštruácie","cycleLead":"Z {n} zaznamenaných menštruácií. Ďalšiu menštruáciu appka nepredpovedá.","colCycleDay":"Deň","reliefTitle":"Čo si najčastejšie zaznamenal/a ako úľavu","impactTitle":"Čo epizódy najčastejšie obmedzili","medTitle":"Užívanie liekov po mesiacoch","medLead":"Koľkokrát si liek zaznamenal/a v jednotlivých mesiacoch zvoleného obdobia.","medSince":"Užívaš od {date}","medDisclaimer":"Je to iba prehľad tvojich záznamov, nie hodnotenie lieku. O liečbe sa rozhoduj so svojím lekárom.","medTotal":"Spolu {count}, naposledy {date}","colCount":"Počet"}}`),failure:{title:`Túto obrazovku sa nepodarilo zobraziť`,text:`Tvoje záznamy ostali uložené. Skús to znova. Ak to nepomôže, vytvor si zálohu alebo obnov údaje zo zálohy.`,retry:`Skúsiť znova`,backup:`Záloha a obnovenie`,home:`Na Domov`},notifications:{channelReminders:`Denná pripomienka`,channelForecast:`Zmeny počasia`,reminderBody:`Ako sa dnes máš? Zaznamenaj si, ako sa cítiš.`,denied:`Telefón upozornenia nepovolil. Zapneš ich v nastaveniach telefónu.`},about:{title:`O aplikácii`,row:`O aplikácii a licencie`,appVersion:`Verzia {version}`,publisherTitle:`Kto appku vydáva`,publisherText:`Vestie vydáva IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, IČO 47321547, DIČ 2023812813, IČ DPH SK2023812813 (registrácia podľa § 7a zákona o DPH, nie sme platiteľ DPH), zapísaná v Obchodnom registri Mestského súdu Bratislava III, oddiel Sro, vložka č. 90506/B.
Podpora a otázky o osobných údajoch: support@vestibularnamigrena.sk, tel. +421 902 811 486.`,medicalTitle:`Appka nie je zdravotnícka pomôcka`,medicalText:`Vestie je osobný denník. Nediagnostikuje, nelieči, nevylieči ani nepredchádza žiadnemu ochoreniu, neodporúča lieky ani ich dávkovanie a nenahrádza lekára. Pri náhlych, silných alebo nezvyčajných ťažkostiach vyhľadaj lekársku pomoc alebo volaj 155 či 112.`,weatherTitle:`Údaje o počasí`,weatherText:`Počasie a tlak vzduchu vo Vestie+ poskytuje OpenWeather (openweathermap.org).`,licensesTitle:`Licencie open-source`,licensesText:`Vestie používa tieto knižnice a písma. Ďakujeme ich autorom.
DM Sans a DM Serif Display - © The DM Sans Project Authors, © Google Inc., licencia SIL Open Font License 1.1 (openfontlicense.org)
Lucide - © Lucide Contributors, licencia ISC (lucide.dev/license)
Capacitor a jeho doplnky - © Ionic Team, licencia MIT (github.com/ionic-team/capacitor)
Capacitor Health a Native Purchases - © Capgo, Martin Donadieu, licencia MPL 2.0, pôvodný zdrojový kód na github.com/Cap-go, úpravy Vestie nižšie (Upravený zdrojový kód)
GSAP - © GreenSock, štandardná bezplatná licencia (gsap.com/standard-license)
fontsource - © Fontsource Authors, licencia MIT
Plné znenie licencií je na uvedených adresách.`,source:{link:`Upravený zdrojový kód (MPL 2.0)`,title:`Upravený zdrojový kód`,lead:`Doplnky Capacitor Health a Native Purchases od Capgo sú pod licenciou Mozilla Public License 2.0. Vestie v nich mení niekoľko riadkov. Tu sú tieto úpravy v plnom znení, ako rozdiel oproti pôvodnému zdrojovému kódu na github.com/Cap-go. Znenie licencie je na mozilla.org/MPL/2.0.`,codeLabel:`Úpravy v {name}`,loading:`Načítava sa.`,error:`Úpravy sa nepodarilo načítať. Skús to znova.`}},pinConfirm:{title:`Potvrď PIN-om`,export:`Export obsahuje všetky tvoje záznamy v čitateľnej podobe. Zadaj svoj PIN.`,backup:`Záloha obsahuje všetky tvoje záznamy. Zadaj svoj PIN.`,restore:`Obnova nahradí všetky záznamy v tomto telefóne. Zadaj svoj PIN.`,erase:`Vymazanie sa nedá vrátiť späť. Zadaj svoj PIN.`,autoLock:`Pri dlhšom čase ostane appka po odchode dlhšie odomknutá. Zadaj svoj PIN.`,fingerprint:`Zapnutie odtlačku prsta potvrď PIN-om.`},damaged:{title:`Údaje sa nepodarilo otvoriť`,text:`Záznamy uložené v telefóne sa teraz nedajú prečítať. Appka ich nemení ani neprepíše.`,saveText:`Ulož si ich do súboru, aby sa nestratili. Podpora ti s nimi pomôže.`,support:`Ak sa to po opätovnom spustení opakuje, napíš nám na {email}.`,save:`Uložiť údaje do súboru`,retry:`Skúsiť znova`,fileName:`poskodene-udaje`,saved:`Súbor je pripravený.`,saveError:`Súbor sa nepodarilo uložiť. Skús to znova.`,movedText:`Údaje sú zašifrované kľúčom, ktorý je iba v telefóne, v ktorom vznikli. Po prenose do nového telefónu sa preto neotvoria.`,deviceTitle:`Údaje sa teraz nedajú otvoriť`,deviceText:`Telefón práve nesprístupnil kľúč, ktorým sú záznamy zašifrované. Záznamy ostávajú v telefóne a appka ich nemení. Skús to znova, prípadne telefón reštartuj.`},storageAlert:{text:`Posledné zmeny sa nepodarilo uložiť do telefónu. Uvoľni v telefóne miesto a urob si zálohu, aby sa záznamy nestratili.`,action:`Urobiť zálohu`},webPreview:{text:`Toto je náhľad appky v prehliadači. Údaje sa ukladajú iba v tomto prehliadači a nie sú chránené ako v appke v telefóne, preto sem nezadávaj skutočné zdravotné údaje.`},lockScreen:{title:`Epizóda`,since:`Prebieha od`,stop:`Zastaviť`,started:`Epizóda bola spustená. Podrobnosti doplníš v appke Vestie.`,already:`Epizóda už prebieha.`,stopped:`Epizóda bola ukončená.`,savedStart:`Epizóda spustená bez odomknutia je uložená`,savedStop:`Epizóda ukončená bez odomknutia je uložená`,setting:`Epizóda na zamknutej obrazovke`,settingHint:`Počas epizódy ukáže čas a tlačidlo Zastaviť. Uvidí to každý, kto sa pozrie na telefón.`,howTo:`Spustenie bez odomknutia`,howToHint:`Epizódu spustíš aj tlačidlom Akcia, v Ovládacom centre alebo tlačidlom na zamknutej obrazovke. V nastaveniach iPhonu tam pridaj Spustiť epizódu.`}},cs:{app:{name:`Vestie`,logo:`Vestie - Vestibulárna migréna`},common:{continue:`Pokračovat`,skip:`Přeskočit`,back:`Zpět`,save:`Uložit`,cancel:`Zrušit`,close:`Zavřít`,yes:`Ano`,undo:`Vrátit`,optional:`nepovinné`,on:`Zapnuto`,off:`Vypnuto`,stepOf:`Krok {step} z {total}`},language:{title:`Vyber si jazyk`,sk:`Slovenčina`,cs:`Čeština`,en:`English`},welcome:{title:`Tvůj deník příznaků`,text:`Zaznamenávej příznaky, epizody, léky a spánek. Appka je seřadí do kalendáře a přehledů a připraví report, který můžeš ukázat lékaři.`,cta:`Začít`},goals:{title:`K čemu chceš aplikaci používat?`,lead:`Vyber, co je pro tebe důležité. Můžeš zvolit více možností nebo pokračovat bez výběru.`,options:{symptoms:`Zaznamenávat příznaky`,triggers:`Zaznamenávat možné spouštěče`,patterns:`Porozumět svým potížím`,doctor:`Připravit přehled pro lékaře`}},condition:{title:`Co chceš sledovat?`,lead:`Výběr slouží jen k přizpůsobení obsahu, nejde o diagnózu. Můžeš ho kdykoli změnit v Profilu.`,options:{vestibular_migraine:`Vestibulární migréna`,migraine:`Migréna`,other_vestibular:`Jiné vestibulární onemocnění`,unsure:`Nejsem si jistý/jistá`}},cycle:{title:`Chceš sledovat menstruační cyklus?`,lead:`Tato funkce je volitelná. Později ji můžeš zapnout nebo vypnout v nastavení.`,yes:`Ano`,no:`Ne`},medications:{title:`Chceš přidat své léky?`,lead:`Můžeš přidat léky, které užíváš preventivně nebo při akutních potížích. Tento krok můžeš vynechat a léky přidat později.`,add:`Přidat léky`,addAnother:`Přidat další lék`,added:`Přidané léky`,remove:`Odebrat lék {name}`,disclaimer:`Aplikace nedoporučuje dávkování ani nemění tvou léčbu.`,types:{preventive:`Preventivní`,acute:`Akutní`}},medForm:{title:`Nový lék`,name:`Název léku`,namePlaceholder:`Název z krabičky`,nameRequired:`Zadej název léku.`,type:`Typ léku`,dose:`Dávka`,dosePlaceholder:`např. 1 tableta`,frequency:`Frekvence`,frequencyPlaceholder:`Jak ti ho předepsal lékař`,note:`Poznámka`,submit:`Uložit lék`,saved:`Lék {name} byl přidán`,startDate:`Začátek užívání`,startDateHint:`Pomůže tobě i lékaři vidět, odkdy lék užíváš.`},reminders:{title:`Chceš si nastavit připomínku?`,lead:`Každý den ti v čase, který si zvolíš, připomeneme, abys zaznamenal/a své příznaky a to, jak se cítíš.`,yes:`Ano`,no:`Ne, zatím ne`,time:`Kdy ti ji máme připomenout?`,permission:`Telefon tě pak požádá o povolení posílat upozornění. Připomínku můžeš kdykoli vypnout v profilu.`},today:{greeting:`Ahoj`,greetingName:`Ahoj, {name}`,howAreYou:`Jak se dnes cítíš?`,noEntries:`Dnes zatím nemáš zaznamenané žádné příznaky.`,addSymptom:`Přidat příznak`,overview:`Dnes`,sleep:`Spánek`,meds:`Léky`,nothingYet:`Zatím nic`,entriesEmpty:`Zatím tu nic není. Příznak přidáš tlačítkem výše, epizodu spustíš uprostřed spodního menu.`,symptomsToday:`Dnes zaznamenané příznaky`,intakeTitle:`Lék`,logIntake:`Zaznamenat lék`,pressure:`Tlak`,steps:`Kroky`,turnOn:`Zapnout`,connect:`Propojit`,mobileOnly:`V mobilní appce`},episode:{title:`Epizoda`,statusOngoing:`Probíhá`,statusEnded:`Ukončená`,started:`Epizoda byla spuštěna`,startedAt:`Začátek`,endedAt:`Konec`,duration:`Trvání`,since:`od {time}`,lasting:`trvá {duration}`,detailsLater:`Podrobnosti můžeš doplnit teď nebo kdykoli později. Epizoda zůstane uložená, i když aplikaci zavřeš.`,addDetails:`Přidat podrobnosti`,finishLater:`Dokončit později`,end:`Ukončit epizodu`,endedToast:`Epizoda byla ukončena`,mistake:`Spuštěná omylem?`,cancel:`Zrušit epizodu`,cancelledToast:`Epizoda byla zrušena`,delete:`Smazat epizodu`,deleteTitle:`Smazat epizodu?`,deleteText:`Záznam se natrvalo odstraní z tohoto zařízení.`,deletedToast:`Epizoda byla smazána`,notFound:`Tato epizoda už neexistuje.`,linkedSymptoms:`Příznaky zaznamenané během epizody`,linkedIntakes:`Léky užité během epizody`,editDetails:`Upravit podrobnosti`,saveLater:`Uložit a doplnit později`,savedLater:`Epizoda je uložená. Podrobnosti doplníš kdykoli v jejím detailu.`,details:`Podrobnosti`},duration:{underMinute:`méně než minuta`,minutes:`{m} min`,hours:`{h} h`,hoursMinutes:`{h} h {m} min`},nav:{label:`Hlavní navigace`,today:`Domů`,calendar:`Kalendář`,insights:`Přehledy`,treatment:`Léčba`,profile:`Profil`,startEpisode:`Spustit epizodu`,stopEpisode:`Zastavit epizodu`},profile:{title:`Profil`,me:`Můj profil`,name:`Jméno`,namePlaceholder:`Nepovinné`,nameHint:`Použijeme ho jen k pozdravu na domovské obrazovce.`,language:`Jazyk`,tracking:`Sledování`,condition:`Co sleduji`,conditionNone:`Nevybráno`,cycle:`Menstruační cyklus`,reminders:`Denní připomínka`,reminderTime:`Čas připomínky`,display:`Zobrazení`,privacy:`Soukromí`,deleteAll:`Smazat všechna data`,deleteAllTitle:`Smazat všechna data?`,deleteAllText:`Odstraní se všechny záznamy, léky a nastavení v tomto zařízení. Tuto akci nelze vrátit. Zálohy a exporty, které máš uložené mimo appku, a oprávnění v nastavení telefonu zůstávají.`,deleteAllConfirm:`Ano, smazat`,saved:`Uloženo`,disclaimer:`Aplikace slouží k osobnímu zaznamenávání a není zdravotnickým prostředkem. Neposkytuje diagnózu ani léčbu a nenahrazuje konzultaci s lékařem. Při náhlých, silných nebo neobvyklých potížích vyhledej lékařskou pomoc nebo volej 155 či 112.`,integrations:`Propojení`,health:`Chytré hodinky a zdravotní údaje`,healthHint:`Spánek, kroky a tréninky z Health Connect, i z tvých hodinek.`,healthHintIos:`Spánek, kroky a tréninky z Apple Zdraví, i z tvých hodinek.`,logout:`Odhlásit se`,logoutNoPinTitle:`Nejdřív si nastav PIN`,logoutNoPinText:`Bez PINu by se do appky po odhlášení dostal kdokoli s tvým telefonem. Po nastavení PINu tě hned odhlásíme.`,logoutNoPinConfirm:`Nastavit PIN`,appearance:`Vzhled`,themes:{light:`Světlý`,dark:`Tmavý`,system:`Podle telefonu`},weatherHint:`Tlak a počasí podle polohy se zaznamenávají každý den.`,previewPlus:`Vestie+ zapnuto`,previewPlusHint:`Jen v testovací verzi, bez nákupu. Vypni a uvidíš aplikaci bez předplatného.`,plusActive:`Moje Vestie+`,plusTry:`Vyzkoušet Vestie+`,plusHint:`Počasí a tlak, upozornění na počasí, hledač souvislostí a další.`,help:`Pomoc`,reportBug:`Nahlásit chybu`,reportBugHint:`E-mail s verzí appky a telefonu, bez záznamů z deníku`},bugReport:{title:`Nahlásit chybu`,open:`Otevře se e-mail na {email}. Napiš do něj, co se stalo a co jsi právě dělal/a. Pomůže i snímek obrazovky.`,details:`Přibalíme jen verzi appky, systém a model telefonu ({details}). Záznamy z deníku ne. E-mail před odesláním uvidíš a můžeš ho upravit.`,health:`Prosím, nepiš do něj víc údajů o zdraví, než je nutné.`,confirm:`Otevřít e-mail`,subject:`{app} - chyba ({version})`,body:`Co se stalo:


Kde v appce a co jsem právě dělal/a:


Děje se to vždy, nebo jen někdy:


---
Verze appky: {version}
Systém: {system}
Telefon: {device}`},symptoms:{dizziness:`Závrať`,vertigo:`Vertigo`,rocking:`Houpání / kolébání`,floating:`Pocit vznášení`,unsteadiness:`Nestabilita / nejistota při chůzi`,nausea:`Nevolnost`,vomiting:`Zvracení`,light_sensitivity:`Citlivost na světlo`,sound_sensitivity:`Citlivost na zvuk`,visual_sensitivity:`Zraková citlivost`,tinnitus:`Tinnitus / pískání v uších`,ear_pressure:`Tlak v uších`,headache:`Bolest hlavy`,brain_fog:`Mozková mlha`,fatigue:`Únava`,unknown:`Neznámý příznak`},durations:{just_started:`Právě začaly`,under_1h:`Méně než 1 hodinu`,"1_3h":`1-3 hodiny`,"3_6h":`3-6 hodin`,"6_12h":`6-12 hodin`,over_12h:`Více než 12 hodin`,ongoing:`Stále přetrvávají`,moment:`Chvíli (sekundy až minuty)`},triggers:{poor_sleep:`Nekvalitní / krátký spánek`,stress:`Stres`,skipped_meal:`Vynechané jídlo`,dehydration:`Dehydratace`,caffeine:`Kofein`,alcohol:`Alkohol`,exertion:`Fyzická námaha`,illness:`Nemoc / infekce`,visual_stimulation:`Zraková stimulace`,screen_time:`Dlouhý čas u obrazovky`,weather_change:`Změna počasí`,menstrual_cycle:`Menstruační cyklus`,travel:`Cestování / pohyb`,unknown:`Vlastní spouštěč`,long_sleep:`Příliš dlouhý spánek`,bright_light:`Ostré světlo / sluneční záření`,strong_smells:`Silné pachy`,neck_pain:`Bolest nebo napětí krku`,allergy:`Alergie`},effects:{helped:`Pomohlo`,partly:`Částečně`,not_helped:`Nepomohlo`,unknown:`Nevím`},intensity:{none:`žádná`,mild:`mírná`,moderate:`střední`,severe:`silná`,notSet:`Nezadáno`,value:`{value} - {level}`,highest:`nejvyšší intenzita {value}`},log:{symptomsTitle:`Jaké příznaky zaznamenáváš?`,symptomsLead:`Vyber jeden nebo více příznaků.`,search:`Hledat příznak`,noMatch:`Hledání neodpovídá žádný příznak. Můžeš přidat vlastní.`,custom:`Vlastní příznak`,customPlaceholder:`Napiš název příznaku`,customAdd:`Přidat`,continueCount:`Pokračovat ({n})`,intensityTitle:`Jak silná je intenzita?`,intensityLead:`0 = žádná, 10 = nejhorší. Posuvník začíná na 5 - posuň ho podle toho, jak se cítíš. Kterýkoli příznak můžeš vynechat.`,clear:`Vynechat`,detailsTitle:`Jak dlouho tyto příznaky trvají?`,detailsLead:`Všechno na této obrazovce je nepovinné.`,when:`Kdy začaly`,date:`Datum`,time:`Čas`,note:`Poznámka`,linkEpisode:`Přiřadit k probíhající epizodě`,save:`Uložit záznam`,saved:`Záznam byl uložen`,whenToday:`Dnes v {time}`,whenOn:`{date} v {time}`,changeTime:`Změnit čas`,clearLabel:`Vynechat intenzitu: {name}`,restore:`Zadat intenzitu`},symptomLog:{title:`Příznaky`,duration:`Trvání`,note:`Poznámka`,episode:`Součást epizody`,edit:`Upravit záznam`,delete:`Smazat záznam`,deleteTitle:`Smazat záznam?`,deleteText:`Záznam se natrvalo odstraní z tohoto zařízení.`,deletedToast:`Záznam byl smazán`,notFound:`Tento záznam už neexistuje.`},treatment:{title:`Léčba`,lead:`Tvé léky, jejich užívání a jestli ti podle tebe pomohly.`,preventive:`Preventivní`,acute:`Akutní`,add:`Přidat lék`,empty:`Zatím nemáš přidané žádné léky.`,noneOfType:`Žádné léky v této skupině.`,lastTaken:`Naposledy {when}`,neverTaken:`Zatím bez záznamu užití`,disclaimer:`Aplikace nepředepisuje léky ani nenavrhuje změnu dávkování. O léčbě se rozhoduj se svým lékařem.`,type:`Typ`,dose:`Dávka`,frequency:`Frekvence`,note:`Poznámka`,logIntake:`Zaznamenat užití`,history:`Historie užití`,historyEmpty:`Zatím tu není žádné užití.`,taken:`Užito`,effectSummary:`Účinek podle tebe`,edit:`Upravit lék`,delete:`Odebrat lék`,deleteTitle:`Odebrat lék?`,deleteText:`Odebere se lék i celá historie jeho užití.`,deletedToast:`Lék byl odebrán`,notFound:`Tento lék už neexistuje.`,inEpisode:`během epizody`,effectMissing:`účinek nezadán`,showAll:`Zobrazit celou historii ({n})`,hint:`Klikni na lék a zaznamenáš jeho užití i to, jestli ti podle tebe pomohl.`},intake:{title:`Užití léku`,editTitle:`Upravit užití`,date:`Datum`,time:`Čas`,dose:`Dávka`,effect:`Pomohlo to?`,effectHint:`Pokud ještě nevíš, doplň to později.`,note:`Poznámka`,save:`Uložit užití`,saved:`Užití bylo uloženo`,delete:`Smazat užití`,deleteTitle:`Smazat užití?`,deleteText:`Záznam o užití se natrvalo odstraní.`,deletedToast:`Užití bylo smazáno`,notFound:`Tento záznam už neexistuje.`},calendar:{title:`Kalendář`,prev:`Předchozí měsíc`,next:`Následující měsíc`,backToday:`Dnes`,legend:`Vysvětlivky`,legendPeriod:`Menstruace`,dayEmpty:`V tento den nemáš žádné záznamy.`,addSymptom:`Přidat příznak`,periodMark:`Zaznamenat menstruaci v tento den`,summaryEntries:`počet záznamů {n}`,summaryPeriod:`menstruace`,summaryNone:`bez záznamů`,selected:`vybraný den`,today:`dnes`,legendEpisode:`Den s epizodou`,legendSymptoms:`Zaznamenané příznaky`,summaryEpisode:`epizoda`},insights:{title:`Přehledy`,periodLabel:`Období`,empty:`Přehled se skládá z tvých záznamů. Až budeš mít zaznamenané příznaky z více dní, uvidíš tu, co se opakuje.`,overview:`Souhrn`,symptomDays:`Dny s příznaky`,episodes:`Epizody`,avgIntensity:`Průměrná intenzita`,avgDuration:`Průměrné trvání epizody`,noValue:`nezadáno`,topSymptoms:`Nejčastější příznaky`,topSymptomsLead:`Počet záznamů, ve kterých se příznak objevil.`,topTriggers:`Nejčastější možné spouštěče`,triggersEmpty:`Zatím tu nejsou žádné možné spouštěče. Přibudou s podrobnostmi epizody.`,meds:`Léky`,medsEmpty:`V tomto období není zaznamenané žádné užití léku.`,interpretation:`Zaznamenaná souvislost není důkazem příčiny. Přehled počítá jen se zadanými údaji.`,report:`Vytvořit report pro lékaře`},report:{title:`Report pro lékaře`,lead:`Vyber období. Report shrne tvé záznamy do přehledu, který můžeš ukázat lékaři.`,custom:`Vlastní období`,from:`Od`,to:`Do`,create:`Vytvořit report`,invalidRange:`Datum „Od“ musí být dříve nebo ve stejný den jako „Do“.`,docTitle:`Zaznamenané příznaky a léčba`,period:`Období`,created:`Vytvořeno`,disclaimer:`Údaje zaznamenal uživatel v aplikaci Vestie. Aplikace není zdravotnický prostředek. Nejde o diagnózu, lékařský záznam ani doporučení léčby.`,fewData:`V tomto období je zaznamenáno málo údajů, přehled nemusí být reprezentativní.`,summary:`Souhrn`,symptoms:`Nejčastější příznaky`,triggers:`Zaznamenané možné spouštěče`,meds:`Léky a účinek podle uživatele`,sleep:`Spánek`,sleepNone:`V tomto období nebyl zaznamenán spánek.`,cycle:`Menstruační cyklus`,cycleDays:`Zaznamenané dny menstruace`,notes:`Poznámky`,timeline:`Časová osa`,colDate:`Datum a čas`,colEntry:`Záznam`,colDetail:`Podrobnosti`,none:`Bez záznamů.`,print:`Uložit jako PDF`,printHint:`V okně tisku zvol „Uložit jako PDF“.`,sleepQuality:`Kvalita spánku`,plusHint:`S Vestie+ přibude v reportu tlak při epizodách, možné souvislosti a aktivita.`,weather:`Počasí a tlak při epizodách`,weatherSummary:`Epizody ve dnech s poklesem tlaku o 6 hPa a více: {drops} z {total}.`,patterns:`Možné souvislosti podle záznamů`,patternsOther:`jinak {a} z {b}`,patternsNote:`Počet těžších dní po dni s daným faktorem. Jde o možné souvislosti ze záznamů uživatele za poslední rok, ne o důkaz příčiny.`,activity:`Aktivita`,avgSteps:`Průměrný počet kroků za den`,workoutDays:`Dny s tréninkem`,workoutDaysValue:`{a} z {b}`,workoutTypes:`Nejčastější tréninky`},sleep:{title:`Spánek`,formTitle:`Jak se ti spalo?`,lead:`Zaznamenej délku spánku. Kvalitu a poznámku můžeš vynechat.`,date:`Den probuzení`,duration:`Délka spánku`,hours:`Hodiny`,minutes:`Minuty`,durationRequired:`Zadej délku spánku.`,quality:`Kvalita spánku`,qualities:{good:`Dobrá`,fair:`Průměrná`,poor:`Špatná`},note:`Poznámka`,save:`Uložit spánek`,saved:`Spánek byl uložen`,add:`Zaznamenat spánek`,entry:`Spánek {duration}`,delete:`Smazat záznam spánku`,deleteTitle:`Smazat záznam spánku?`,deleteText:`Záznam se natrvalo odstraní z tohoto zařízení.`,deletedToast:`Záznam spánku byl smazán`,avg:`Průměrný spánek`,nights:`Zaznamenané noci`},consent:{title:`Tvé záznamy zůstávají v tvém telefonu`,lead:`Než začneš, podívej se, jak s tvými údaji zacházíme.`,updatedLead:`Zásady ochrany soukromí se změnily. Přečti si je a potvrď souhlas znovu, pak můžeš appku používat dál.`,factDevice:`Appka ukládá záznamy o zdraví jen do tohoto telefonu.`,factNoServer:`Appka nemá účet na internetu, záznamy o zdraví nikam neodesílá a nemá reklamy ani vlastní analytiku.`,factPin:`Přihlašovat se budeš PIN kódem. Dokud je PIN zapnutý, údaje jsou v telefonu zašifrované.`,factControl:`Údaje můžeš kdykoli exportovat do souboru nebo natrvalo smazat.`,health:`Souhlasím, aby IronPhysique s. r. o. jako správce appky Vestie zpracovávala v tomto telefonu údaje o mém zdraví, které do appky zapíšu nebo si nechám načíst (příznaky, epizody, léky, spánek, případně menstruační cyklus), pro účely mého osobního sledování. Souhlas mohu kdykoli odvolat v Profilu, údaje se tím smažou.`,age:`Je mi alespoň 16 let.`,policyLink:`Přečíst zásady ochrany soukromí`,termsNote:`Používáním appky přijímáš {terms}.`,termsLink:`podmínky používání`,submit:`Souhlasím a pokračuji`,decline:`Nesouhlasím`,declineTitle:`Bez souhlasu appka nemůže pokračovat`,declineText:`Tvé záznamy zůstávají v telefonu. Můžeš si je exportovat do souboru nebo je natrvalo smazat. Dokud nesouhlasíš, appka je jen uchovává a dál s nimi nepracuje.`,factNotMedical:`Vestie je osobní deník, ne zdravotnický prostředek. Nediagnostikuje, neléčí a nenahrazuje lékaře. Při náhlých, silných nebo neobvyklých potížích vyhledej lékařskou pomoc nebo volej 155 či 112.`},privacyPolicy:JSON.parse(`{"title":"Zásady ochrany soukromí","version":"Verze {version}","controllerTitle":"Kdo je správce","controllerText":"Správcem je IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, IČO 47321547. Kontakt pro dotazy k osobním údajům: support@vestibularnamigrena.sk, tel. +421 902 811 486.","dataTitle":"Jaké údaje appka zpracovává","dataText":"To, co do ní zadáš: co chceš sledovat (například vestibulární migrénu), příznaky a jejich intenzitu, epizody a jejich možné spouštěče, léky a to, jak hodnotíš jejich účinek, spánek, poznámky, volitelně menstruační cyklus a jméno k pozdravu. S Vestie+ i počasí a tlak vzduchu podle přibližné polohy a údaje ze zdravotních aplikací, pokud si to zapneš. Appka si v telefonu ukládá i nastavení, záznam o tvém souhlasu (čas a verzi zásad), stav předplatného s číslem objednávky a při zapnutém počasí poslední zaokrouhlenou polohu. Jde o údaje o zdraví, proto je chráníme zvlášť.","storageTitle":"Kde jsou tvé údaje","storageText":"Záznamy z appky jsou jen v tomto telefonu. Appka nemá server ani účet na internetu, záznamy o zdraví nikam neodesílá a nemá reklamy ani vlastní analytiku. Správce k záznamům v appce nemá přístup. Mimo telefon se dostanou jen tehdy, když to uděláš ty (export, záloha, report), nebo při záloze a přenosu celého telefonu, jak popisuje část Zálohování. Google Play a na iPhonu Apple mohou podle nastavení tvého telefonu sbírat souhrnné údaje o pádech appky. Z nich nedokážeme zjistit, o koho jde.","purposeTitle":"K čemu slouží","purposeText":"K tvému osobnímu sledování potíží a k přehledu nebo reportu, který můžeš ukázat lékaři. Report se vytvoří v telefonu a ty rozhodneš, komu ho dáš. Appka v telefonu ukazuje možné souvislosti v tvých záznamech, ale nedělá o tobě žádná automatizovaná rozhodnutí s právními ani podobně závažnými účinky.","legalTitle":"Na jakém základě","legalText":"Záznamy v appce včetně údajů o zdraví zpracováváme na základě tvého výslovného souhlasu (čl. 6 odst. 1 písm. a) a čl. 9 odst. 2 písm. a) GDPR). Platí to i pro spánek, kroky a tréninky, které si necháš načíst z Apple Zdraví nebo Health Connect. Souhlas můžeš kdykoli odvolat v Profilu, údaje se tím smažou. Odvolání nemá vliv na zákonnost zpracování před ním. Polohu pro počasí appka posílá na základě tvého souhlasu, který dáš zapnutím funkce a odvoláš jejím vypnutím (čl. 6 odst. 1 písm. a) GDPR). Údaje o předplatném Vestie+ (číslo objednávky, plán, data) zpracováváme, abychom splnili smlouvu s tebou (čl. 6 odst. 1 písm. b) GDPR), a účetní doklady proto, že nám to ukládá zákon (čl. 6 odst. 1 písm. c) GDPR). Na e-maily odpovídáme na základě oprávněného zájmu vyřídit tvůj dotaz (čl. 6 odst. 1 písm. f) GDPR). Oznámení o odstoupení od smlouvy a reklamace vyřizujeme, protože nám to ukládá zákon (čl. 6 odst. 1 písm. c) GDPR), a po vyřízení je uchováváme na základě oprávněného zájmu bránit se v případném sporu (čl. 6 odst. 1 písm. f) GDPR). Pokud nám v e-mailu sám/sama napíšeš něco o svém zdraví a k vyřízení to potřebujeme, zeptáme se tě na výslovný souhlas (čl. 9 odst. 2 písm. a) GDPR). Při reklamaci nebo odstoupení od smlouvy je zpracováváme i k prokazování, uplatňování nebo obhajobě právních nároků (čl. 9 odst. 2 písm. f) GDPR).","rightsTitle":"Tvá práva","rightsText":"Máš právo na přístup k údajům, jejich opravu a výmaz, omezení zpracování, přenositelnost, právo vznést námitku a právo kdykoli odvolat souhlas. Záznamy jsou jen v tvém telefonu a my k nim nemáme přístup, proto většinu práv uplatníš přímo v appce: údaje si prohlédneš, upravíš, exportuješ do souboru nebo natrvalo smažeš (Profil → Soukromí). S ostatním, například s e-maily, které jsi nám poslal/a, ti pomůžeme na support@vestibularnamigrena.sk. Máš také právo podat stížnost u Úřadu pro ochranu osobních údajů Slovenské republiky (dataprotection.gov.sk) nebo u dozorového úřadu v zemi EU, kde žiješ.","securityTitle":"Zabezpečení","securityText":"Při prvním spuštění si nastavíš 6místný PIN. Dokud je PIN zapnutý, záznamy jsou v telefonu uložené zašifrované (AES-256) a appka je bez PINu neotevře. V Androidu si můžeš vedle PINu zapnout i přihlášení otiskem prstu. Otisk ověřuje telefon, appka ho nikdy nedostane. Šifrování je navíc navázané na klíč uložený v zabezpečené části telefonu (Android Keystore, na iPhonu Secure Enclave), který se z telefonu nedá zkopírovat. Kopie údajů se proto mimo tvůj telefon nedá otevřít ani zkoušením PINů. Pokud PIN v Profilu vypneš, záznamy zůstanou zašifrované klíčem telefonu, ale appku otevře kdokoli s tvým odemčeným telefonem. Žádné zabezpečení není stoprocentní, proto si zvol PIN, který se nedá snadno uhodnout, a telefon měj chráněný i zámkem obrazovky. Čitelný export z Profilu zašifrovaný není, zašifrovaná je jen záloha chráněná heslem. Pokud PIN zapomeneš, údaje nelze obnovit.","backupTitle":"Zálohování","backupText":"Údaje jsou jen v telefonu a appka nemá server. V Androidu se nezálohují na Disk Google a při nastavování nového telefonu se nepřenesou: jsou zašifrované klíčem, který se z telefonu nedá zkopírovat, takže by se v novém telefonu stejně neotevřely. Na iPhonu se stejně tak nezálohují do iCloudu ani do zálohy v počítači a klíč se do nového iPhonu nepřenese. V Profilu si můžeš vytvořit zálohu chráněnou heslem, uložit ji, kam chceš, a v novém telefonu ji obnovit. Heslo k záloze neznáme, proto ho nedokážeme ani obnovit. Před výměnou telefonu si vytvoř zálohu. Bez ní se při ztrátě či výměně telefonu údaje ztratí.","ageTitle":"Věk","ageText":"Appka je určená pro lidi od 16 let.","changesTitle":"Změny zásad","changesText":"O změnách těchto zásad tě upozorníme přímo v appce. Při podstatné změně tě požádáme o nový souhlas. Starší znění ti na požádání pošleme.","weatherTitle":"Počasí a tlak (Vestie+)","weatherText":"Pokud si tuto funkci zapneš, appka při aktualizaci počasí (při otevření appky, nejvýše jednou za 3 hodiny, nebo když o ni požádáš) pošle poskytovateli počasí polohu zaokrouhlenou na přibližně 10 km, aby získala skutečné počasí a tlak vzduchu. Poskytovatelem je OpenWeather Ltd., 30 St Mary Axe, Londýn, Spojené království. Pro Spojené království má EU rozhodnutí o odpovídající ochraně osobních údajů. Poskytovatel přitom, jako při každém požadavku na internet, technicky vidí i tvou IP adresu a technické údaje, které telefon k požadavku připojí: model telefonu, verzi systému a prohlížeče, jazyk a název appky. Podle svých zásad ochrany soukromí (openweather.co.uk/privacy-policy) IP adresu ani polohu z těchto požadavků neukládá. Žádné tvé záznamy se neodesílají. Poslední zaokrouhlenou polohu si appka pamatuje v telefonu, dokud funkci nevypneš nebo dokud neskončí Vestie+. Funkci můžeš kdykoli vypnout.","healthTitle":"Propojení se zdravotními aplikacemi (Vestie+)","healthText":"Pokud propojíš Apple Zdraví nebo Health Connect, appka z nich jen čte vybrané údaje do tohoto telefonu: spánek (čas usnutí, probuzení a délku), kroky po dnech a tréninky (jen druh, čas a trvání). Při propojení načte i posledních 90 dní. Nic do nich nezapisuje a nikam je neodesílá. Tyto údaje nepoužíváme k reklamě, neprodáváme je a nikomu je neposkytujeme. Propojení můžeš kdykoli zrušit. To, co se už načetlo, zůstane v tvých záznamech, dokud to nesmažeš, a oprávnění odebereš v nastavení telefonu.","purchasesTitle":"Předplatné","purchasesText":"Platbu za Vestie+ vyřizuje Google Play nebo Apple jako samostatný správce podle svých podmínek a zásad a může přitom údaje zpracovávat i mimo EU. Tvé platební údaje nevidíme. Appka se od obchodu dozví, jestli je předplatné aktivní, kdy začalo, a číslo objednávky (v Google Play začíná GPA., v App Store je to číslo transakce), a uloží si to v telefonu. My vidíme v účtu vývojáře v Google Play údaje o objednávce, které nám zpřístupní obchod (zejména číslo objednávky, datum, částku a zemi) a v App Store Connect od Applu souhrnné přehledy prodeje bez jmen zákazníků, ne záznamy z appky. Používáme je k účetnictví a u Google Play i k vrácení peněz. Účetní doklady uchováváme 10 let, jak ukládá zákon o účetnictví, a vidí je náš účetní. Knihovna Google Play, přes kterou appka předplatné kupuje a ověřuje, přitom pošle Googlu i technické údaje o tom, jestli nákup a spojení fungují (diagnostika). Appka ji zapne jen při nabídce Vestie+, nákupu, obnovení nákupu a ověření předplatného. Není v nich nic o tvém zdraví. Na iPhonu appka kupuje a ověřuje předplatné přes systém iOS (StoreKit) a knihovnu Google Play nepoužívá.","linksTitle":"Odkazy na web a komunitu","linksText":"Appka obsahuje odkazy na web vestibularnamigrena.sk a na komunitu na Facebooku, Instagramu a Discordu. Nic jim neodesílá. Když odkaz otevřeš, opustíš appku a platí pravidla a zásady dané služby.","retentionTitle":"Jak dlouho","retentionText":"Záznamy jsou v telefonu, dokud je nesmažeš, neodvoláš souhlas nebo neodinstaluješ appku. Zálohu a exporty máš u sebe ty a sám/sama rozhoduješ, kdy je smažeš. Číslo objednávky si appka pamatuje, dokud je předplatné aktivní. Lhůty pro e-maily jsou v části Když nám napíšeš a pro účetní doklady v části Předplatné.","contactTitle":"Když nám napíšeš","contactText":"Pokud napíšeš na support@vestibularnamigrena.sk, zpracováváme tvou e-mailovou adresu a obsah zprávy jen proto, abychom ti odpověděli. Běžnou zprávu smažeme nejpozději 1 rok po vyřízení. Oznámení o odstoupení a reklamaci (jméno, číslo objednávky, e-mail) uchováváme 3 roky, dokud se z nich dají uplatnit nároky. Formulář pro odstoupení na našem webu (vestibularnamigrena.sk/vestie/odstupenie) pošle jméno, e-mail a číslo objednávky e-mailem nám a potvrzení tobě. Do databáze nic neukládá. K ochraně před zneužitím si server nejvýše hodinu pamatuje otisk IP adresy, ze kterého se adresa nedá zjistit. E-maily jsou uložené u poskytovatele naší e-mailové schránky a webu na Slovensku, který je pro nás zpracovává jako zpracovatel. Při vrácení peněz v Google Play použijeme číslo objednávky. Za nákupy v App Store vrací peníze Apple. Do zprávy prosím nepiš víc údajů o zdraví, než je nutné. Pokud je napíšeš, použijeme je jen k odpovědi tobě.","requiredTitle":"Musíš údaje poskytnout?","requiredText":"Ne, zákon ani smlouva ti to neukládají. Bez souhlasu se zpracováním údajů o zdraví však appka nemůže fungovat, protože deník bez nich nevznikne. Všechno ostatní je dobrovolné: jméno, menstruační cyklus, počasí podle polohy i propojení se zdravotními aplikacemi můžeš vynechat a appka funguje dál. Při odstoupení od smlouvy nebo reklamaci potřebujeme tvé jméno a e-mail, a pokud ho znáš, i číslo objednávky, jinak je nedokážeme vyřídit."}`),terms:JSON.parse(`{"title":"Podmínky používání","version":"Verze {version}","providerTitle":"Kdo appku poskytuje","providerText":"Appku Vestie a předplatné Vestie+ poskytuje IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, IČO 47321547, DIČ 2023812813, IČ DPH SK2023812813 (registrace podle § 7a slovenského zákona o DPH, nejsme plátcem DPH), zapsaná v obchodním rejstříku Městského soudu Bratislava III, oddíl Sro, vložka č. 90506/B. Kontakt: support@vestibularnamigrena.sk, tel. +421 902 811 486.\\nTyto podmínky upravují používání appky a předplatného Vestie+. Jak zacházíme s tvými údaji, popisují samostatné Zásady ochrany soukromí.","appTitle":"Co appka je","appText":"Vestie je osobní deník. Zapisuješ si do něj příznaky, epizody, léky, spánek a další údaje a appka z nich ukazuje přehledy, možné souvislosti a report, který můžeš ukázat lékaři. Základní verze je zdarma. Appka je určená pro lidi od 16 let. Vestie+ si může předplatit zletilý člověk nebo nezletilý se souhlasem zákonného zástupce.","healthTitle":"Appka není zdravotnický prostředek","healthText":"Appka nediagnostikuje, neléčí, nedoporučuje léky ani jejich dávkování a nenahrazuje lékaře. Možné souvislosti vycházejí jen z tvých záznamů, ne z lékařského posouzení, a mohou být náhodné. Upozornění na počasí vycházejí jen z předpovědi počasí a ze změn, které máš v appce zvolené. Neříkají nic o tvém zdraví. O léčbě se vždy raď s lékařem. Při náhlých, silných nebo neobvyklých potížích vyhledej lékařskou pomoc nebo volej 155 či 112.","useTitle":"Jak můžeš appku používat","useText":"Appku můžeš používat pro svou osobní potřebu. Appka, její texty a ilustrace i značky Vestie a Vestibulárna migréna jsou chráněné. Patří jejich vlastníkům a my je používáme s jejich souhlasem. Nesmíš je kopírovat, upravovat ani dál šířit bez povolení, kromě případů, které dovoluje zákon. Nesmíš obcházet předplatné ani zasahovat do fungování appky.","plusTitle":"Co obsahuje Vestie+","plusText":"Vestie+ přidává k bezplatné verzi počasí a tlak vzduchu podle přibližné polohy, upozornění na počasí, hledač souvislostí, pokročilé statistiky, propojení se zdravotními aplikacemi (spánek, kroky a tréninky) a rozšířený report pro lékaře. Aktuální rozsah je popsaný v nabídce Vestie+ v appce. Funkce, které potřebují internet nebo jiné aplikace, fungují jen tehdy, když jsou dostupné (viz Služby jiných poskytovatelů).\\nVestie+ funguje v telefonech s Androidem 8.0 nebo novějším a v iPhonech se systémem iOS 15 nebo novějším. Počasí a tlak vzduchu potřebují připojení k internetu a povolení přibližné polohy, propojení se zdravím aplikaci Health Connect (na iPhonu Apple Zdraví). Appka nemá technickou ochranu proti kopírování.","paymentTitle":"Cena, platba a obnovování","paymentText":"Vestie+ si předplácíš na měsíc nebo na rok. Cenu včetně DPH vidíš v appce a v obchodě ještě před nákupem. Platbu vyřizuje Google Play (na iPhonu App Store) podle svých podmínek, tvé platební údaje nevidíme.\\nSmlouva se uzavírá na zvolené období a na jeho konci se předplatné samo obnoví o další stejné období a znovu zaplatí, dokud ho nezrušíš. Cenu můžeme změnit. O zvýšení se dozvíš předem a nová cena se tě týká až tehdy, když ji v Google Play (na iPhonu v App Store) odsouhlasíš. Pokud ji neodsouhlasíš, předplatné na konci aktuálního období skončí a nic dalšího nezaplatíš. Pokud se platba nepodaří, obchod může předplatné po opakovaných pokusech ukončit.\\nPokud nabídka obsahuje zkušební dobu zdarma, první platba proběhne až po jejím skončení. Pokud předplatné během zkušební doby zrušíš, nezaplatíš nic. Zkušební dobu nabízí obchod jen jednou na jeden účet, společně pro oba plány. Promo kód může dát zkušební dobu jiné délky, a to i tomu, kdo ji už měl. Platí délka, kterou ti obchod ukáže před potvrzením, a po jejím skončení se předplatné obnovuje a platí stejně.","contractTitle":"Uzavření smlouvy a jazyk","contractText":"Smlouvu o Vestie+ uzavřeš v nákupním okně Google Play (na iPhonu App Store), když potvrdíš předplatné. U promo kódu uplatněného v Obchodě Play ji uzavřeš potvrzením tam a potvrzení od appky dostaneš po návratu do ní. Před potvrzením můžeš plán změnit nebo nákup zrušit. Potvrzení objednávky ti pošle obchod e-mailem. Hned po nákupu ti appka ukáže potvrzení s hlavními podmínkami a lhůtou pro odstoupení, které si můžeš uložit do souboru. Najdeš ho i později přes Vestie+ → Potvrzení předplatného. Tyto podmínky jsou vždy v appce i na webu vestibularnamigrena.sk/vestie/podmienky.\\nSmlouvu uzavíráš ve slovenštině, češtině nebo angličtině podle jazyka appky a rozhodující je znění v tomto jazyce.","cancelTitle":"Zrušení předplatného","cancelText":"Předplatné zrušíš kdykoli v nastavení předplatných v obchodě. Z appky se tam dostaneš přes Vestie+ → Spravovat v Google Play (na iPhonu Spravovat v App Store). Odinstalováním appky ani smazáním údajů se předplatné nezruší.\\nPo zrušení ti Vestie+ zůstane do konce zaplaceného období nebo zkušební doby a další platba už neproběhne. Pak se appka vrátí do bezplatné verze a všechny tvé záznamy zůstanou v telefonu.","withdrawalTitle":"Odstoupení od smlouvy a vrácení peněz","withdrawalText":"Jako spotřebitel můžeš od smlouvy o Vestie+ odstoupit bez udání důvodu do 14 dní od jejího uzavření, tedy od začátku předplatného. Pokud předplatné začíná zkušební dobou, lhůta zahrnuje i ji: při 7denní zkušební době ti po první platbě zbývá ještě nejméně 7 dní. Při delší zkušební době z promo kódu může lhůta uplynout ještě během ní, předplatné však můžeš do konce zkušební doby kdykoli bezplatně zrušit. Odstoupit můžeš formulářem na vestibularnamigrena.sk/vestie/odstupenie, který otevřeš i z appky přes Vestie+ → Odstoupit od smlouvy zde. Vyplníš jméno a e-mail (číslo objednávky z potvrzení od Google Play, které začíná GPA., nebo od Applu, jen pokud ho znáš) a potvrdíš tlačítkem „Potvrdiť odstúpenie od zmluvy“. Oznámení se odešle hned a na tvůj e-mail přijde potvrzení s jeho textem, datem a časem. Formulář funguje bez přihlášení, i když appku už nemáš. Odstoupit můžeš i zprávou na support@vestibularnamigrena.sk nebo vzorovým formulářem níže; i tehdy ti doručení bez zbytečného odkladu potvrdíme e-mailem. Lhůta je dodržena, pokud oznámení odešleš nejpozději v její poslední den. Pokud odstoupíš během zkušební doby, předplatné zrušíme a nic nezaplatíš. Pokud už proběhla platba, vrátíme ti celou částku přes Google Play stejným způsobem platby, nejpozději do 14 dní od doručení tvého oznámení. Vestie+ můžeš používat hned a přesto dostaneš zpět celou částku, za dny používání nic nestrháváme. Vestie+ se po odstoupení vypne.\\nNa iPhonu platby za Vestie+ vyřizuje Apple, který jediný může předplatné v App Store zrušit a peníze vrátit. Pokud odstoupíš během zkušební doby, zruš předplatné v App Store (Vestie+ → Spravovat v App Store) a nic nezaplatíš. Pokud už proběhla platba, požádej Apple o vrácení celé částky na reportaproblem.apple.com. Pokud by ti ji Apple nevrátil, napiš nám a vrátíme ti ji my.\\nPo uplynutí 14 dní se za započaté období peníze nevracejí. Automatické obnovení předplatného není nová smlouva, proto při něm nová lhůta nevzniká. Výjimkou jsou jen případy podle částí Změny appky a podmínek a Reklamace a spory. Nezávisle na tom může Google Play nebo Apple podle svých pravidel vrátit peníze i sám, například při žádosti krátce po platbě.","formTitle":"Vzorový formulář pro odstoupení od smlouvy","formText":"Vyplň a pošli tento formulář jen tehdy, pokud chceš od smlouvy odstoupit.\\nKomu: IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, support@vestibularnamigrena.sk\\nTímto oznamuji, že odstupuji od smlouvy o poskytnutí této služby: předplatné Vestie+\\nDatum objednání:\\nČíslo objednávky (GPA. nebo od Applu):\\nJméno a příjmení:\\nAdresa:\\nPodpis (jen pokud se formulář podává v listinné podobě):\\nDatum:","dataTitle":"Tvé záznamy","dataText":"Tvé záznamy jsou jen v tvém telefonu. Nemáme k nim přístup, proto je nedokážeme obnovit, přenést ani vrátit. O zálohu se staráš ty (Profil → Záloha údajů). Pokud zapomeneš PIN nebo heslo k záloze, údaje obnovit nelze.","servicesTitle":"Služby jiných poskytovatelů","servicesText":"Počasí a tlak poskytuje OpenWeather, spánek, kroky a tréninky čte appka z Health Connect nebo Apple Zdraví a platby vyřizuje Google Play nebo App Store. Jejich dostupnost ani přesnost neovlivníme a předpověď počasí se může mýlit. Když služba není dostupná, appka ukáže poslední skutečné údaje s časem, odkdy jsou, nebo řekne, že údaje nemá. Odkazy na web a komunitu (Facebook, Instagram, Discord) vedou mimo appku, kde platí pravidla dané služby.","liabilityTitle":"Odpovědnost","liabilityText":"Appku připravujeme pečlivě, ale nemůžeme zaručit, že bude vždy bez chyb a bez přerušení. Pokud Vestie+ nefunguje, jak má, máš práva podle části Reklamace a spory. Za škodu odpovídáme podle zákona, ne však za ztrátu údajů, kterou jsme nezpůsobili, například při ztrátě telefonu bez zálohy. Appka nenahrazuje lékaře, proto rozhodnutí o léčbě vždy konzultuj s ním. Tím nejsou dotčena tvá zákonná práva spotřebitele ani odpovědnost za škodu způsobenou úmyslně nebo na zdraví.","changesTitle":"Změny appky a podmínek","changesText":"Appku můžeme měnit a vylepšovat, pokud je k tomu důvod, například bezpečnost, změna zákona, změna služby jiného poskytovatele nebo lepší fungování appky. Za změnu nic nedoplácíš. Pokud by změna tvůj přístup k Vestie+ nebo jeho používání více než nepatrně zhoršila nebo pokud bychom Vestie+ ukončili, upozorníme tě v appce předem. Do 30 dní od upozornění nebo od změny, podle toho, co nastane později, můžeš smlouvu bezplatně ukončit a vrátíme ti peníze za nevyužitou část zaplaceného období. O změnách těchto podmínek tě upozorníme v appce. Pokud s nimi nesouhlasíš, můžeš předplatné zrušit a do konce zaplaceného období pro tebe platí původní podmínky.","complaintsTitle":"Reklamace a spory","complaintsText":"Pokud Vestie+ nefunguje, jak má, napiš na support@vestibularnamigrena.sk, co se děje. Přijetí reklamace ti potvrdíme e-mailem, chybu odstraníme bez zbytečného odkladu a reklamaci vyřídíme nejpozději do 30 dní. Výsledek ti pošleme e-mailem, a pokud reklamaci zamítneme, napíšeme i důvod. Pokud chybu v přiměřené době neodstraníme nebo je tak závažná, že nelze čekat, máš nárok na přiměřenou slevu nebo můžeš smlouvu ukončit. Při ukončení ti vrátíme peníze za období, kdy Vestie+ nefungovalo, i za nevyužitou část zaplaceného období, nejpozději do 14 dní od doručení tvého oznámení. Práva z vad máš po celou dobu, kdy ti Vestie+ poskytujeme.\\nAktualizace potřebné k tomu, aby Vestie+ fungovalo v souladu se smlouvou, zpřístupníme v obchodě. Pokud si je navzdory upozornění nenainstaluješ, neodpovídáme za chybu, kterou by aktualizace odstranila.\\nPokud nejsi spokojený/spokojená s vyřízením nebo si myslíš, že jsme porušili tvá práva, můžeš nás na support@vestibularnamigrena.sk požádat o nápravu. Pokud tvou žádost zamítneme nebo na ni do 30 dní neodpovíme, můžeš podat návrh na alternativní řešení sporu Slovenské obchodní inspekci (soi.sk) nebo jinému subjektu ze seznamu Ministerstva hospodářství SR (mhsr.sk). Dozor nad ochranou spotřebitele vykonává Slovenská obchodní inspekce.","lawTitle":"Rozhodné právo","lawText":"Tyto podmínky se řídí právem Slovenské republiky. Pokud žiješ v jiné zemi Evropské unie, zůstává ti i ochrana, kterou ti dávají závazné předpisy tvé země."}`),dataDeletion:{title:`Smazání údajů`,version:`Verze {version}`,appTitle:`Čeho se to týká`,appText:`Vestie je deník pro vestibulární migrénu a závratě. Vydává ho IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava. Appka nemá účet ani přihlášení. Tvé záznamy jsou jen v tvém telefonu a my k nim nemáme přístup, proto je smažeš přímo v appce.`,inAppTitle:`Smazání záznamů v appce`,inAppText:`1. Otevři Vestie a ťukni na ikonu profilu vpravo nahoře.
2. V části Soukromí ťukni na Smazat všechna data a potvrď.
Natrvalo se smažou všechny záznamy, nastavení i PIN v tomto telefonu. Stejně to udělá Odvolat souhlas ve stejné části nebo odinstalování appky. Zálohy a exporty, které sis uložil/a mimo appku, smaž tam, kde jsou uložené.`,emailTitle:`Smazání údajů, které máme my`,emailText:`Pokud jsi nám psal/a, napiš na support@vestibularnamigrena.sk, že chceš smazat své údaje. Smažeme tvé e-maily a ostatní údaje o tobě, které nemusíme uchovávat, a do jednoho měsíce ti to potvrdíme. Přibližnou polohu pro počasí posílá appka přímo poskytovateli počasí OpenWeather, my ji nedostáváme. Technické údaje o nákupu (diagnostiku) zpracovává Google, na iPhonu Apple.`,keptTitle:`Co uchováváme i po žádosti`,keptText:`Oznámení o odstoupení od smlouvy a reklamaci (jméno, číslo objednávky, e-mail) uchováváme 3 roky, dokud se z nich dají uplatnit nároky. Účetní doklady k předplatnému Vestie+ uchováváme 10 let, jak ukládá zákon o účetnictví. Pak je smažeme. Předplatné zrušíš a historii nákupů spravuješ v Google Play nebo v App Store.`,moreTitle:`Více informací`,moreText:`Podrobnosti jsou v zásadách ochrany soukromí: https://www.vestibularnamigrena.sk/vestie/zasady/`},profileSetup:{title:`Vytvoř si profil`,lead:`Profil existuje jen v tomto telefonu - bez e-mailu a hesla na internetu. Přihlašovat se budeš PIN kódem.`,pinTitle:`Přihlašovací PIN`,pinText:`V dalším kroku si nastavíš 6místný PIN. Budeš se jím přihlašovat a zároveň zašifruje tvé údaje v telefonu.`,nameLabel:`Jak ti máme říkat?`,namePlaceholder:`Tvé jméno`,nameHint:`Nepovinné. Uvidíš ho v pozdravu na domovské obrazovce.`,pinAlready:`PIN už máš nastavený. Změnit ho můžeš v Profil → Zabezpečení.`},pin:{progress:`Zadáno {n} z {total} číslic`,keypad:`Klávesnice pro PIN`,delete:`Smazat číslici`,prompt:{current:`Zadej svůj současný PIN`,new:`Zvol si 6místný PIN`,confirm:`Zopakuj PIN pro kontrolu`},title:{set:`Nastav si přihlašovací PIN`,change:`Změna PINu`,disable:`Vypnutí PINu`},setLead:`Budeš se jím přihlašovat a zároveň zašifruje tvé údaje v telefonu. Pokud ho zapomeneš, údaje nelze obnovit - my k nim nemáme přístup.`,checking:`Ověřuji…`,wrong:`Nesprávný PIN. Zkus to znovu.`,blocked:`Příliš mnoho nesprávných pokusů. Zkus to znovu za {time}.`,weak:`Tento PIN se dá snadno uhodnout, například datum, řada čísel nebo opakující se číslice. Zvol jiný.`,mismatch:`PINy se neshodují. Zvol si PIN znovu.`,saving:`Šifruji údaje…`,enabled:`PIN je nastavený, údaje jsou zašifrované`,changed:`PIN byl změněn`,disabled:`PIN je vypnutý`,blockedSeconds:`Příliš mnoho nesprávných pokusů. Zkus to znovu za {n} s.`,deviceError:`PIN se teď nepodařilo ověřit. Zkus to znovu.`,keystoreError:`Telefon teď nedokázal PIN bezpečně uložit, nic se nezměnilo. Zopakuj nový PIN a zkus to znovu.`,storageError:`Změnu se nepodařilo uložit do telefonu, nic se nezměnilo. Uvolni místo v telefonu a zkus to znovu.`,unlockError:`Přihlášení se teď nepodařilo. Zkus to znovu.`},lock:{title:`Přihlas se`,lead:`Zadej svůj PIN`,forgot:`Zapomenutý PIN?`,forgotTitle:`Zapomenutý PIN`,forgotText:`PIN nelze obnovit - tvé údaje jsou zašifrované jen v tomto telefonu a my k nim nemáme klíč. Můžeš je jen smazat a začít znovu.`,forgotConfirm:`Smazat vše a začít znovu`,moved:{title:`Údaje jsou z jiného telefonu`,text:`Když je zapnutý PIN, údaje se dají otevřít jen v telefonu, ve kterém vznikly. Po přenosu do nového telefonu se proto neotevřou ani se správným PINem.`,backup:`Pokud máš zálohu, začni znovu a po úvodu ji obnov v Profil → Záloha údajů. Pokud ještě máš starý telefon, vytvoř zálohu v něm. Údaje v něm zůstaly tak, jak byly.`,action:`Začít znovu`,confirmTitle:`Začít znovu?`,confirmText:`Údaje přenesené z jiného telefonu se z tohoto telefonu smažou. Záznamy pak obnovíš ze zálohy.`,confirm:`Smazat a začít znovu`},biometric:`Použít otisk prstu`,biometricTitle:`Přihlas se do Vestie`,biometricCancel:`Zadat PIN`,biometricPin:`Teď zadej PIN. Potom se zase přihlásíš otiskem.`,biometricChanged:`Otisky v telefonu se změnily. Zadej PIN a otisk znovu zapni v Profilu.`,biometricLockout:`Příliš mnoho pokusů s otiskem. Zadej PIN.`,biometricError:`Otisk se teď nepodařilo použít. Zadej PIN.`},security:{title:`Zabezpečení`,pin:`Přihlašování PINem`,pinOnHint:`Údaje jsou v telefonu zašifrované a appka je bez PINu neotevře.`,pinOnHintFingerprint:`Údaje jsou v telefonu zašifrované a appka je bez PINu nebo otisku neotevře.`,pinOffHint:`Bez PINu se do appky dostane kdokoli s tvým odemčeným telefonem.`,changePin:`Změnit PIN`,autoLock:`Automaticky odhlásit`,autoLockOptions:{m0:`Hned po odchodu z appky`,m1:`Po 1 minutě`,m5:`Po 5 minutách`,m15:`Po 15 minutách`},biometrics:`Odemykání obličejem nebo otiskem prstu`,biometricsHint:`Dostupné v mobilní aplikaci.`,fingerprint:`Přihlašování otiskem prstu`,fingerprintHint:`PIN zůstává, appka si ho vyžádá jednou za týden. Přihlásí se každý, kdo má v tomto telefonu přidaný otisk.`,fingerprintOn:`Otisk prstu je zapnutý`,fingerprintOff:`Otisk prstu je vypnutý`,fingerprintNone:`Nejdřív si v nastavení telefonu přidej otisk prstu.`,fingerprintError:`Otisk prstu se teď nepodařilo zapnout. Zkus to znovu.`},privacy:{deviceOnly:`Záznamy jsou jen v tomto telefonu`,deviceOnlyHint:`Appka záznamy o zdraví nikam neodesílá a my k záznamům v appce nemáme přístup.`,export:`Exportovat moje údaje`,exportHint:`Čitelný soubor JSON se všemi záznamy, například pro přenos jinam. Není zašifrovaný.`,exportDone:`Soubor s údaji je připravený`,consent:`Souhlas se zpracováním údajů`,consentGiven:`Udělen {date}`,withdraw:`Odvolat souhlas`,withdrawTitle:`Odvolat souhlas?`,withdrawText:`Bez souhlasu appka nemůže uchovávat tvé údaje o zdraví. Odvoláním se natrvalo smažou všechny údaje v tomto telefonu. Zálohy a exporty, které máš uložené jinde, a oprávnění v nastavení telefonu zůstávají.`,withdrawConfirm:`Odvolat a smazat údaje`,backupFirst:`Nejdřív udělat zálohu`,plusNotCancelled:`Předplatné Vestie+ se tím nezruší. Pokud ho už nechceš, zruš ho v {store}, jinak se bude dál obnovovat.`,exportFailed:`Soubor se nepodařilo vytvořit. Zkus to znovu.`,importTitle:`Obnovit údaje ze souboru?`,importText:`Všechny záznamy v tomto telefonu se nahradí záznamy ze souboru. Předplatné a PIN se nezmění.`,importConfirm:`Obnovit`,importDone:`Údaje jsou obnovené`},backup:{title:`Záloha údajů`,profileHint:`Soubor chráněný heslem. Z něj obnovíš záznamy, například v novém telefonu.`,lead:`Appka nemá server, tvé záznamy jsou jen v tomto telefonu. Zálohu si ulož mimo něj, například na Disk Google nebo do počítače. Když telefon vyměníš nebo ztratíš, obnovíš z ní všechny záznamy. Pokud máš zapnutý PIN, přímý přenos do nového telefonu s Androidem nestačí, záznamy v něm otevřeš jen ze zálohy.`,leadIos:`Appka nemá server, tvé záznamy jsou jen v tomto telefonu. Zálohu si ulož mimo něj, například na iCloud Drive nebo do počítače. Když telefon vyměníš nebo ztratíš, obnovíš z ní všechny záznamy. Záloha iPhonu ani přenos do nového iPhonu záznamy z appky neobsahují, přeneseš je jen touto zálohou.`,lastAt:`Poslední záloha: {date}`,never:`Zatím sis zálohu nevytvořil/a.`,createTitle:`Vytvořit zálohu`,password:`Heslo k záloze`,passwordHint:`Alespoň {n} znaků. Nejsnáze si zapamatuješ tři nebo čtyři slova, která spolu nesouvisí. Nepoužívej svůj PIN ani heslo, které máš jinde.`,passwordRepeat:`Zopakuj heslo`,passwordWarning:`Heslo si zapamatuj nebo zapiš na bezpečné místo. Bez něj se záloha nedá otevřít ani obnovit a nikdo ti ho nedokáže zjistit.`,create:`Vytvořit zálohu`,creating:`Vytvářím zálohu…`,created:`Záloha je hotová. Ulož si ji mimo telefon.`,failed:`Zálohu se nepodařilo vytvořit. Zkus to znovu.`,fileName:`zaloha`,restoreTitle:`Obnovit ze zálohy`,restore:`Vybrat soubor se zálohou`,restoreHint:`Například v novém telefonu. Záznamy v tomto telefonu se nahradí záznamy ze zálohy.`,restoreLead:`Záloha je zašifrovaná. Zadej heslo, které sis k ní zvolil/a.`,restoreLeadDate:`Záloha z {date} je zašifrovaná. Zadej heslo, které sis k ní zvolil/a.`,restoreSubmit:`Obnovit`,reminderTitle:`Připomínka`,reminder:`Připomínat zálohu`,reminderHint:`Jednou za měsíc se na obrazovce Dnes ukáže krátká připomínka.`,privacy:`Záloha se sama nikam neodesílá. Kam ji uložíš, rozhoduješ ty. Je zašifrovaná heslem, které znáš jen ty.`,errors:{tooShort:`Heslo musí mít alespoň {n} znaků.`,mismatch:`Hesla se neshodují.`,passwordRequired:`Zadej heslo k záloze.`,wrongPassword:`Nesprávné heslo nebo poškozený soubor.`,invalidFile:`Tento soubor se nedá načíst. Vyber zálohu nebo export z appky.`,newerVersion:`Tato záloha je z novější verze appky. Aktualizuj appku a obnov ji znovu.`,weak:`Toto heslo se dá snadno uhodnout, například běžné slovo, rok, řada čísel nebo opakování. Zkus tři nebo čtyři slova, která spolu nesouvisí.`,tooLarge:`Soubor je příliš velký na zálohu z appky. Vyber zálohu nebo export z appky.`},card:{title:`Zálohuj si své záznamy`,textNever:`Záznamy jsou jen v tomto telefonu. Pokud ho ztratíš nebo vyměníš, bez zálohy o ně přijdeš.`,textOld:`Poslední záloha je z {date}. Vytvoř si novou, ať máš v bezpečí i novější záznamy.`,action:`Vytvořit zálohu`,later:`Teď ne`},cloudWarning:`Když zálohu uložíš na Google Disk nebo ji pošleš e-mailem, chrání ji jen toto heslo. Kdo soubor získá, může ho zkoušet uhodnout, kolikrát chce.`,cloudWarningIos:`Když zálohu uložíš na iCloud Drive nebo ji pošleš e-mailem, chrání ji jen toto heslo. Kdo soubor získá, může ho zkoušet uhodnout, kolikrát chce.`},plural:{entries:{one:`{n} záznam`,few:`{n} záznamy`,other:`{n} záznamů`},times:{other:`{n}×`},days:{one:`{n} den`,few:`{n} dny`,other:`{n} dní`},weeks:{one:`{n} týden`,few:`{n} týdny`,other:`{n} týdnů`},months:{one:`{n} měsíc`,few:`{n} měsíce`,other:`{n} měsíců`},years:{one:`{n} rok`,few:`{n} roky`,other:`{n} let`},episodes:{one:`{n} epizoda`,few:`{n} epizody`,other:`{n} epizod`},hardDays:{one:`{n} těžší den`,few:`{n} těžší dny`,other:`{n} těžších dní`}},community:{title:`Komunita a podpora`,lead:`Nemusíš na to být sám/sama. V naší komunitě sdílíme vlastní zkušenosti, podržíme se a doporučujeme si specialisty.`,facebook:`Facebooková skupina`,facebookHint:`Zkušenosti, otázky a vzájemná podpora`,instagram:`Instagram`,instagramHint:`@vestibularnamigrena`,discord:`Discord`,discordHint:`Rozhovory s komunitou v reálném čase`,webTitle:`Články na našem webu`,webText:`O diagnóze, léčbě a životě s vestibulární migrénou.`,webUrl:`www.vestibularnamigrena.sk`,external:`(otevře se mimo aplikaci)`,note:`Zkušenosti a doporučení z komunity nenahrazují vyšetření a radu lékaře.`,soon:`Brzy`},episodeTypes:{vestibular:`Vestibulární epizoda`,migraine_headache:`Migréna s bolestí hlavy`,migraine_no_headache:`Migréna bez bolesti hlavy`,other:`Jiné`,unsure:`Nevím`},relief:{rest:`Odpočinek`,sleep:`Spánek`,dark_room:`Odpočinek v tmavé místnosti`,hydration:`Pití vody`,relaxation:`Relaxace nebo meditace`,cold_compress:`Studený obklad`,warm_compress:`Teplý obklad`,shower:`Sprcha`,food:`Jídlo`,other:`Jiné`},impact:{work_study:`Práce nebo studium`,sleep:`Spánek`,daily_activities:`Běžné denní činnosti`,social:`Kontakt s rodinou a přáteli`,movement:`Pohyb a fyzické aktivity`,rest:`Odpočinek a relaxace`,other:`Jiné`,none:`Epizoda mě výrazně neomezila`},episodeFlow:{typeTitle:`Jaká to byla epizoda?`,typeLead:`Všechno v podrobnostech je nepovinné. Co nevíš, přeskoč a doplň později.`,intensity:`Celková intenzita`,symptomsTitle:`Jaké příznaky se objevily?`,symptomsLead:`Vyber jeden nebo více. Sílu každého zadáš v dalším kroku.`,date:`Datum`,time:`Čas`,triggersTitle:`Co ji mohlo spustit?`,triggersLead:`Vyber všechno, co se tě týká. Jde o možné souvislosti, ne potvrzené příčiny. Můžeš vybrat více možností.`,customTrigger:`Vlastní spouštěč`,customTriggerPlaceholder:`Napiš, co to bylo`,medsTitle:`Užil/a jsi během epizody lék?`,medsLead:`Označ léky a kdy jsi je užil/a. Užití se uloží i do Léčby.`,medsLogged:`Už zaznamenané během epizody`,medsNone:`Zatím nemáš přidané žádné léky.`,addMed:`Přidat lék`,medsWhen:`Kdy jsi je užil/a`,medsOutside:`Čas musí být během epizody.`,helped:`Pomohlo to?`,reliefTitle:`Co ti přineslo úlevu?`,summaryTitle:`Shrnutí epizody`,summaryLead:`Zkontroluj, co jsi vyplnil/a. Každou část můžeš upravit.`,summaryMissing:`Ještě můžeš doplnit`,save:`Uložit epizodu`,saved:`Epizoda byla uložena`,edit:`Upravit`,sections:{type:`Typ`,intensity:`Intenzita`,time:`Čas`,symptoms:`Příznaky`,triggers:`Možné spouštěče`,meds:`Léky`,helped:`Pomohlo to?`,relief:`Úleva`,impact:`Omezení`},reliefLead:`Můžeš vybrat více možností.`,reliefOther:`Co ti ještě pomohlo?`,reliefOtherPlaceholder:`Napiš, co to bylo`,impactTitle:`Jak tě epizoda omezila?`,impactLead:`Ve kterých oblastech každodenního života jsi pocítil/a její vliv?`,impactOther:`Co ještě epizoda ovlivnila?`,impactOtherPlaceholder:`Napiš, co to bylo`},symptomInfo:{open:`Co znamená {name}?`,close:`Rozumím`,dizziness:`Pocit omámení, nejistoty nebo ztráty rovnováhy. Můžeš mít pocit, že se ti zatočila hlava, cítíš se na omdlení nebo si nejsi jistý/jistá při stání či chůzi.`,vertigo:`Falešný pocit pohybu, i když se ve skutečnosti nehýbeš. Můžeš mít pocit, že se točíš ty, že se otáčí místnost nebo že se okolní prostředí pohybuje.`,brain_fog:`Stav, kdy máš problém soustředit se, jasně přemýšlet nebo zpracovávat informace. Můžeš mít pocit, že ti to myslí pomaleji, hůř hledáš slova nebo se hůř orientuješ v myšlenkách.`,visual_sensitivity:`Zvýšená citlivost na zrakové podněty. Pohybující se obrazy, rušné prostředí, vzory, davy lidí nebo obrazovky mohou vyvolávat závrať, nevolnost nebo dezorientaci.`,tinnitus:`Vnímání zvuku v jednom nebo obou uších, i když v okolí není žádný skutečný zdroj zvuku. Může jít o pískání, hučení, bzučení nebo šumění.`,rocking:`Pocit, jako by se tvé tělo nebo okolí jemně houpalo, kolébalo ze strany na stranu nebo pohybovalo dopředu a dozadu, podobně jako na lodi.`,floating:`Pocit, jako by ses vznášel/a a neměl/a pevný kontakt se zemí.`,unsteadiness:`Pocit nejistoty při stání nebo chůzi, jako bys ztrácel/a rovnováhu, vychyloval/a se do stran nebo potřeboval/a oporu při pohybu.`},quickIntake:{title:`Který lék jsi užil/a?`,lead:`Vyber lék. V dalším kroku zadáš čas a jestli ti pomohl.`,add:`Přidat nový lék`,empty:`Zatím nemáš přidané žádné léky. Přidej lék a pak zaznamenáš jeho užití.`},plus:JSON.parse(`{"name":"Vestie+","lockedLabel":"Součást Vestie+","tryChip":"Vyzkoušet","demoChip":"Ukázka","features":{"weather":{"title":"Počasí a tlak","text":"Počasí a atmosférický tlak se automaticky zaznamenávají podle tvé polohy."},"forecast":{"title":"Upozornění na počasí","text":"Předem tě upozorní na předpovídané výraznější změny atmosférického tlaku, teploty nebo vlhkosti."},"finder":{"title":"Hledač souvislostí","text":"Porovná dny s potížemi a bez nich a ukáže možné souvislosti."},"stats":{"title":"Pokročilé statistiky","text":"Sleduj dlouhodobý vývoj, časy výskytu epizod a přehled užívání léků po měsících."},"health":{"title":"Propojení se zdravotními aplikacemi","text":"Automatické zaznamenávání spánku, kroků a tréninků přes Health Connect včetně údajů z podporovaných hodinek.","textIos":"Automatické zaznamenávání spánku, kroků a tréninků přes Apple Zdraví včetně údajů z podporovaných hodinek."},"report":{"title":"Rozšířený report pro lékaře","text":"Rozšířený report s údaji o počasí, atmosférickém tlaku, fyzické aktivitě a možných souvislostech."}},"periods":{"d90":"90 dní","d180":"6 měsíců","d365":"12 měsíců"},"plans":{"yearly":{"name":"Ročně","per":"ročně","hint":"V přepočtu {monthly} měsíčně, {trial} zdarma","hintNoTrial":"V přepočtu {monthly} měsíčně","badge":"Ušetříš {percent} %","cta":"Vyzkoušet {trial} zdarma","ctaNoTrial":"Předplatit za {price} ročně","terms":"{trial} zdarma, pak {price} ročně. Předplatné se obnovuje automaticky. Pokud ho v {store} zrušíš před koncem zkušební doby, nic nezaplatíš.","termsNoTrial":"{price} ročně. Předplatné se obnovuje automaticky, dokud ho v {store} nezrušíš."},"monthly":{"name":"Měsíčně","per":"měsíčně","hint":"{trial} zdarma, zrušíš kdykoli","hintNoTrial":"Zrušíš kdykoli","cta":"Vyzkoušet {trial} zdarma","ctaNoTrial":"Předplatit za {price} měsíčně","terms":"{trial} zdarma, pak {price} měsíčně. Předplatné se obnovuje automaticky. Pokud ho v {store} zrušíš před koncem zkušební doby, nic nezaplatíš.","termsNoTrial":"{price} měsíčně. Předplatné se obnovuje automaticky, dokud ho v {store} nezrušíš."}},"paywall":{"title":"Více přehledu díky rozšířenému sledování","lead":"Vestie+ ti přináší sledování počasí a tlaku, upozornění na změny počasí a porovnání, které ukáže možné souvislosti v tvých záznamech. Základní deník zůstává zdarma.","choosePlan":"Vyber si předplatné","renewal":"Ceny jsou včetně DPH. Platbu vyřídí {store}. Předplatné můžeš kdykoli zrušit v nastavení {store}. Zrušení platí ke konci zaplaceného období nebo zkušební doby a Vestie+ ti do té doby zůstane.","withdrawal":"Od smlouvy můžeš odstoupit bez udání důvodu do 14 dní od začátku předplatného, i když začíná zkušební dobou, a vrátíme ti celou částku. Odstoupit můžeš z appky (Vestie+ → Odstoupit od smlouvy zde) formulářem na našem webu. Podrobnosti jsou v podmínkách používání.","acceptTerms":"Pokračováním přijímáš {terms}.","acceptTermsLink":"podmínky používání","loadingPrices":"Načítám ceny…","pricesFailed":"Ceny se nepodařilo načíst. Zkontroluj připojení k internetu a zkus to znovu.","retryPrices":"Zkusit znovu","restored":"Předplatné už máš, Vestie+ je znovu zapnuté.","freeTitle":"Základní deník zůstává zdarma","freeText":"Záznamy příznaků a epizod, kalendář, přehledy, léky, spánek i report pro lékaře. Když předplatné skončí, tvé záznamy zůstanou tvé.","demoNote":"V tomto náhledu se nic neplatí.","restore":"Obnovit nákup","redeem":"Mám promo kód","disclaimer":"Vestie+ není zdravotnický prostředek. Neposkytuje diagnózu ani léčbu a nenahrazuje konzultaci s lékařem.","notNow":"Teď ne","nativeOnly":"Nákup bude dostupný v mobilní appce.","nothingToRestore":"Nenašli jsme žádný nákup k obnovení.","purchaseFailed":"Nákup se nepodařil. Zkus to znovu později.","purchasePending":"Platba se ještě zpracovává. Vestie+ se zapne, až ji obchod potvrdí.","provider":"Poskytovatel: IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, IČO 47321547, support@vestibularnamigrena.sk.","verifyNeeded":"Předplatné Vestie+ se už delší dobu nepodařilo ověřit v {store}. Připoj se k internetu a ťukni na Obnovit nákup. Tvé záznamy zůstávají."},"redeem":{"title":"Promo kód","single":"Kód na jedno použití zadáš v {store}: ťukni na tlačítko níže, zadej kód a potvrď. Když se vrátíš do appky, Vestie+ se zapne samo.","promo":"Kód akce, například z komunity, zadáš při nákupu: vyber plán, pokračuj k nákupu a v okně {store} ťukni na způsob platby a pak na Uplatnit kód.","trial":"I s kódem jde o zkušební dobu zdarma, po které se předplatné obnovuje a platí. Její délku ti {store} ukáže před potvrzením.","open":"Otevřít {store}","preview":"V náhledu se kód neuplatňuje. V appce se otevře {store}."},"manage":{"title":"Tvoje Vestie+","lead":"Všechno na jednom místě. Každou funkci můžeš kdykoli zapnout nebo vypnout.","welcomeTitle":"Vítej ve Vestie+","welcomeLead":"Počasí a tlak si zapni jako první. Ostatní funkce najdeš v seznamu.","features":"Funkce","subscription":"Předplatné","trialUntil":"Zkušební doba do {date}","since":"Aktivní od {date}","cancel":"Zrušit předplatné","cancelHint":"Tvé záznamy zůstanou v telefonu.","cancelTitle":"Zrušit Vestie+?","cancelText":"Funkce Vestie+ se uzamknou. Všechny záznamy včetně zaznamenaného počasí a tlaku ti zůstanou.","cancelConfirm":"Zrušit předplatné","cancelled":"Vestie+ je zrušené","toToday":"Pokračovat na Domů","enableWeather":"Zapnout počasí a tlak","manageStore":"Spravovat v Google Play","manageStoreIos":"Spravovat v App Store","manageStoreHint":"Tady předplatné změníš nebo zrušíš. Tvé záznamy zůstanou v telefonu."},"change":{"row":"Přejít na roční plán","rowHint":"{price} ročně, v přepočtu {monthly} měsíčně","rowHintNoPrice":"Roční plán vychází levněji","title":"Přejít na roční plán?","price":"Roční plán za {price} ročně začne platit hned. Pak se obnovuje jednou za rok, dokud ho nezrušíš.","noPrice":"Roční plán začne platit hned. Cenu ti {store} ukáže před potvrzením. Pak se obnovuje jednou za rok, dokud ho nezrušíš.","billing":"Zaplatíš ho až v den, kdy by se jinak platil měsíční plán, takže nic neplatíš dvakrát. Zkušební doba, pokud ještě běží, ti zůstává.","billingIos":"App Store ti roční plán naúčtuje hned a nevyčerpanou část měsíčního plánu ti vrátí. Přesnou částku ti ukáže před potvrzením.","confirm":"Změnu potvrdíš v okně {store}. Appka ti pak ukáže potvrzení ročního plánu se lhůtou pro odstoupení.","continue":"Pokračovat","done":"Máš roční plán","failed":"Plán se nepodařilo změnit. Zkus to znovu.","ended":"Předplatné už skončilo. Plán si můžeš vybrat znovu."},"withdraw":{"row":"Odstoupit od smlouvy zde","rowHint":"Bez udání důvodu do {date}. Vrátíme ti celou částku.","rowHintIos":"Bez udání důvodu do {date}. Celou částku ti vrátí Apple.","rowHintTrial":"Bez udání důvodu do {date}. Během zkušební doby nic nezaplatíš.","rowHintTrialIos":"Bez udání důvodu do {date}. Během zkušební doby stačí předplatné zrušit.","title":"Odstoupení od smlouvy","lead":"Od smlouvy o předplatném Vestie+ můžeš odstoupit bez udání důvodu do {date}. Odstoupení odešleš formulářem na našem webu, který se otevře v prohlížeči.","leadLate":"Lhůta 14 dní pro odstoupení bez udání důvodu už uplynula. Pokud si myslíš, že máš na odstoupení nárok z jiného důvodu, můžeš použít formulář nebo nám napsat.","note":"Appka přitom nic neodesílá ani neukládá. Odstoupit můžeš i e-mailem na {address} nebo vzorovým formulářem z podmínek používání. Formulář je i na vestibularnamigrena.sk/vestie/odstupenie, kdybys appku už neměl/a.","demoNote":"V tomto náhledu se formulář neotevírá a nic se neodesílá.","stepForm":"Ve formuláři vyplň jméno a e-mail. Číslo objednávky doplníme za tebe, pokud ho appka zná.","stepFormIos":"Ve formuláři vyplň jméno a e-mail. Číslo objednávky z potvrzení od Applu doplň, jen pokud ho znáš.","stepConfirm":"Potvrď tlačítkem „Potvrdiť odstúpenie od zmluvy“. Oznámení se odešle hned a potvrzení s datem a časem ti přijde e-mailem.","stepAfter":"Vrátíme ti celou částku přes Google Play do 14 dní a Vestie+ se vypne. Tvé záznamy zůstanou v telefonu.","stepAfterIos":"Peníze za nákup v App Store vrací jen Apple. O vrácení celé částky požádáš tlačítkem níže (reportaproblem.apple.com). Až Apple peníze vrátí, Vestie+ se vypne a tvé záznamy zůstanou v telefonu.","stepAfterTrial":"Jsi ve zkušební době, proto předplatné zrušíme a nic nezaplatíš. Vestie+ se pak vypne a tvé záznamy zůstanou v telefonu.","stepAfterTrialIos":"Jsi ve zkušební době: předplatné zruš v App Store tlačítkem níže a nic nezaplatíš. Vestie+ ti zůstane do konce zkušební doby a tvé záznamy zůstanou v telefonu.","openForm":"Pokračovat na formulář","openFailed":"Formulář se nepodařilo otevřít. Napiš nám na {address}.","appleRefund":"Vrácení peněz přes Apple","appleFailed":"Stránku Applu se nepodařilo otevřít. Otevři reportaproblem.apple.com v prohlížeči."},"confirmation":{"row":"Potvrzení předplatného","rowHint":"Hlavní podmínky a lhůta pro odstoupení","title":"Potvrzení předplatného","lead":"Hlavní podmínky tvé smlouvy o Vestie+. Appka si potvrzení uložila ve znění ze dne, kdy vzniklo, a už ho nemění. Ulož si ho i do souboru, ať ho máš i po odinstalování appky.","plan":"Předplatné","price":"Cena","priceUnknown":"Podle potvrzení od {store}","started":"Začátek","trialEnd":"Zkušební doba do","order":"Číslo objednávky","withdrawUntil":"Odstoupit lze do","providerTitle":"Poskytovatel","providerText":"IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, IČO 47321547, DIČ 2023812813, IČ DPH SK2023812813 (registrace podle § 7a slovenského zákona o DPH, nejsme plátcem DPH), zapsaná v obchodním rejstříku Městského soudu Bratislava III, oddíl Sro, vložka č. 90506/B. Kontakt: {email}, tel. +421 902 811 486.","renewalTitle":"Obnovování a zrušení","renewalText":"Ceny jsou včetně DPH. Předplatné se na konci každého období samo obnoví a znovu zaplatí, dokud ho nezrušíš. Pokud začíná zkušební dobou, první platba proběhne až po jejím skončení, a pokud ho zrušíš dřív, nezaplatíš nic. Zrušíš ho kdykoli v nastavení předplatných v {store} (Vestie+ → {manage}). Vestie+ ti pak zůstane do konce zaplaceného období nebo zkušební doby.","withdrawalTitle":"Odstoupení od smlouvy","withdrawalText":"Od smlouvy můžeš odstoupit bez udání důvodu do {date}, tedy do 14 dní od začátku předplatného včetně zkušební doby. Odstoupit můžeš formulářem na vestibularnamigrena.sk/vestie/odstupenie (z appky přes Vestie+ → {row}), e-mailem na {email} nebo vzorovým formulářem níže. Pokud odstoupíš během zkušební doby, předplatné zrušíme a nic nezaplatíš. Pokud už proběhla platba, vrátíme ti celou částku přes {store} nejpozději do 14 dní od doručení oznámení. Za dny, kdy jsi Vestie+ používal/a, nic nestrháváme.","withdrawalTextIos":"Od smlouvy můžeš odstoupit bez udání důvodu do {date}, tedy do 14 dní od začátku předplatného včetně zkušební doby. Odstoupit můžeš formulářem na vestibularnamigrena.sk/vestie/odstupenie (z appky přes Vestie+ → {row}), e-mailem na {email} nebo vzorovým formulářem níže. Platby v App Store vyřizuje Apple, který jediný může předplatné zrušit a peníze vrátit. Pokud odstoupíš během zkušební doby, zruš předplatné v App Store a nic nezaplatíš. Pokud už proběhla platba, požádej Apple o vrácení celé částky na reportaproblem.apple.com. Pokud by ti ji Apple nevrátil, napiš nám a vrátíme ti ji my.","termsText":"Smlouva se řídí podmínkami používání ve verzi {version}. Jejich celé znění ze dne, kdy potvrzení vzniklo, je součástí uloženého potvrzení.","termsOpen":"Otevřít podmínky používání","save":"Uložit potvrzení","saved":"Potvrzení je uložené","saveFailed":"Potvrzení se nepodařilo uložit. Zkus to znovu.","fileName":"plus-potvrzeni","created":"Vytvořeno {time}","demoNote":"V tomto náhledu je předplatné jen ukázkové a nic se neplatí.","snapshotNote":"Znění uložené {time}"},"charts":{"legend":"Vysvětlivky grafu","showTable":"Zobrazit jako tabulku"},"weather":{"hpa":"{value} hPa","temps":"{min} až {max} °C","changeShort":"{value} oproti předchozímu dni","conditions":{"clear":"Jasno","partly":"Polojasno","cloudy":"Oblačno","fog":"Mlha","rain":"Déšť","snow":"Sníh","storm":"Bouřka"},"offLead":"Aplikace bude každý den zaznamenávat počasí a atmosférický tlak, abys je měl/a u svých záznamů a mohl/a je s nimi porovnat.","factRecord":"Od zapnutí se zaznamenává tlak, teplota, vlhkost a počasí každého dne. Zaznamenané dny zůstávají v telefonu. Dny před zapnutím se nedoplňují.","factLocation":"Při každé aktualizaci se společnosti OpenWeather Ltd. (Spojené království) odešle poloha zaokrouhlená na přibližně 10 km. Technicky přitom vidí i tvou IP adresu a model telefonu s verzí systému.","factHealth":"Žádné tvé záznamy se nikdy neodesílají.","factOff":"Kdykoli to můžeš vypnout.","enable":"Povolit polohu a zapnout","today":"Dnes","condition":"Počasí","temperature":"Teplota","humidity":"Vlhkost","humidityValue":"Vlhkost {value} %","forecastWord":"předpověď","estimateWord":"odhad","episodeWord":"epizoda","chartTitle":"Tlak v čase","rangeDays":"{n} dní","chartLabel":"Graf barometrického tlaku za posledních {n} dní a předpověď na nejbližší dny. Tečky označují dny s epizodou.","legendPressure":"Tlak","legendForecast":"Předpověď","legendEpisode":"Den s epizodou","colDay":"Den","colPressure":"Tlak","colChange":"Změna","colEpisode":"Epizoda","forecastTitle":"Předpověď na nejbližší dny","linkTitle":"Tlak a tvé záznamy","linkText":"V Hledači souvislostí si můžeš porovnat tlak se svými záznamy.","openFinder":"Otevřít hledač souvislostí","myLocation":"Podle tvé polohy","noData":"Pro dnešek zatím nejsou údaje o počasí.","settings":"Nastavení","updateLocation":"Aktualizovat teď","turnOff":"Vypnout počasí a tlak","turnOffHint":"Zaznamenané dny zůstanou.","turnOffTitle":"Vypnout počasí a tlak?","turnOffText":"Appka přestane zjišťovat počasí a zapomene tvou polohu. Dny, které se už zaznamenaly, zůstanou.","attribution":"Údaje o počasí poskytuje OpenWeather","disclaimer":"Údaje jsou z meteorologických modelů pro tvou přibližnou polohu a předpověď se může lišit od skutečnosti. Dny, kdy jsi appku neotevřel/a, jsou odhad z poslední předpovědi. Souvislost s počasím není důkazem příčiny.","loading":"Zjišťuji počasí…","enabled":"Počasí a tlak jsou zapnuté","errors":{"denied":"Bez povolení polohy to nepůjde. Povol ji v nastavení telefonu nebo prohlížeče.","unavailable":"Polohu se nepodařilo zjistit. Zkus to znovu.","network":"Počasí se nepodařilo načíst. Zkontroluj připojení k internetu.","setup":"Počasí v této verzi zatím není nastavené. Zkus to později."},"episodeDay":"Počasí a aktivita v ten den","updated":"Aktualizováno {time}. Údaje se obnovují samy.","stale":"Bez připojení. Poslední údaje jsou z {time}.","bands":{"low":"Nízký tlak","normal":"Běžný tlak","high":"Vyšší tlak","veryHigh":"Velmi vysoký tlak"},"bandRanges":{"low":"méně než 1000 hPa","normal":"1000 až 1020 hPa","high":"1021 až 1029 hPa","veryHigh":"1030 hPa a více"},"bandTitle":"Co znamenají hodnoty tlaku","bandNow":"teď","bandNote":"Hodnoty jsou orientační. Tlak je přepočítaný na hladinu moře stejně jako v předpovědích počasí, proto se dá porovnat i ve vyšší nadmořské výšce. Kromě samotné hodnoty appka ukazuje i změnu oproti předchozímu dni a hledač souvislostí porovnává dny, kdy se tlak změnil o 6 hPa a více."},"health":{"connected":"Propojeno","notConnected":"Nepropojeno","stepsValue":"{value} kroků","lead":"Spánek, kroky a tréninky se mohou načítat přímo z telefonu přes Health Connect. Zapisují tam i hodinky jako Garmin, Samsung či Fitbit.","leadIos":"Spánek, kroky a tréninky se mohou načítat přímo z telefonu přes Apple Zdraví. Zapisují tam i hodinky jako Apple Watch či Garmin.","providers":{"apple_health":"Apple Zdraví","health_connect":"Health Connect"},"typesTitle":"Co načítat","types":{"sleep":"Spánek","steps":"Kroky","workouts":"Tréninky"},"privacy":"Údaje se jen načtou do tohoto telefonu a nikam se neodesílají. Ručně zaznamenaný spánek se nepřepíše.","lastSync":"Naposledy načteno {time}","stepsToday":"Kroky dnes","sleepToday":"Spánek dnes v noci","stepsWeek":"Kroky za posledních 7 dní","sleepWeek":"Spánek za posledních 7 nocí (hodiny)","noValue":"bez záznamu","disconnect":"Odpojit","disconnectTitle":"Odpojit zdravotní aplikaci?","disconnectText":"Appka přestane načítat nové údaje. To, co se už načetlo, zůstane v tvých záznamech.","revokeHint":{"health_connect":"Appka zároveň zruší své oprávnění ke čtení údajů v Health Connect.","apple_health":"Oprávnění ke čtení údajů zrušíš v aplikaci Zdraví v části Sdílení."},"disconnectedToast":"Odpojeno","openSettings":"Nastavení","connectedToast":"Propojeno","connectTo":{"apple_health":"Propojit s Apple Zdraví","health_connect":"Propojit s Health Connect"},"browserOnly":"Webový prohlížeč k těmto údajům nemá přístup. Propojení funguje jen v mobilní appce, kde se údaje po povolení načítají samy. V tomto náhledu proto nic neukazujeme, aby tu nebyla vymyšlená čísla.","errors":{"denied":"Bez povolení se údaje načíst nedají. Povol je v nastavení telefonu.","unavailable":"Zdravotní aplikace není v tomto telefonu dostupná. Na Androidu si nainstaluj Health Connect."},"typesHint":"U tréninků se načte jen druh a trvání, například kolo, hokej nebo posilování. Chůze se počítá v krocích.","workouts":{"cycling":"Kolo","running":"Běh","walking":"Chůze","hiking":"Turistika","swimming":"Plavání","strength":"Posilování","hockey":"Hokej","soccer":"Fotbal","basketball":"Basketbal","volleyball":"Volejbal","teamSport":"Kolektivní sport","tennis":"Tenis","racket":"Raketový sport","yoga":"Jóga a strečink","dance":"Tanec","skiing":"Lyžování","skating":"Bruslení","climbing":"Lezení","rowing":"Veslování","cardio":"Kardio","combat":"Bojové sporty","other":"Jiná aktivita"},"workoutsWeek":"Tréninky za posledních 7 dní","workoutsNone":"Za posledních 7 dní tu není žádný trénink."},"finder":{"ofDays":"{a} z {b}","percent":"{n} %","factors":{"pressure_drop":"Den s poklesem tlaku o 6 hPa a více","pressure_rise":"Den s nárůstem tlaku o 6 hPa a více","humid":"Den s vysokou vlhkostí (85 % a více)","temp_swing":"Den se změnou teploty o 8 °C a více","short_sleep":"Noc kratší než 6 hodin","poor_sleep":"Noc se špatnou kvalitou spánku","high_steps":"Den s 12 000 kroky a více","low_steps":"Den s méně než 3 000 kroky","period":"Období kolem menstruace","workout":"Den s tréninkem 30 min a více"},"strength":{"strong":"Výraznější rozdíl","possible":"Možná souvislost","none":"Bez výrazného rozdílu","few":"Málo údajů"},"fewFactor":"Zatím to nastalo {n}×, k porovnání je to málo.","after":"Těžší den v ten den nebo druhý den","otherDays":"V ostatních dnech","lead":"Aplikace porovnává, jak často přišel těžší den v den, kdy se daný faktor objevil, nebo den po něm, a jak často, když se neobjevil. Za těžší den se považuje den s epizodou nebo příznakem s intenzitou alespoň {intensity}.","summary":"V tomto období je to {hard} z celkem {days}.","notEnough":"Zatím máš zaznamenáno {days} a {hard}. K porovnání je potřeba alespoň 30 dní a 5 těžších dní.","moreTitle":"Co ještě porovnat","more":{"weather":"Zapni je a porovnáme i tlak, vlhkost a teplotu.","health":"Propoj ho a porovnáme i kroky."},"loggedTitle":"Co sis sám/sama označil/a u epizod","loggedLead":"Tyto možné spouštěče zaznamenáváš jen u epizod, proto se nedají porovnat se dny bez potíží. Ukazujeme jen, kolikrát sis je označil/a.","howTitle":"Jak to počítáme","howText":"U každého faktoru se podíváme, jestli přišel těžší den ve stejný den nebo den poté (u kroků jen den poté). Den, kdy sis nic nezaznamenal/a, bereme jako den bez potíží. Pokud v některý den chybí údaj o spánku nebo tlaku, při porovnání spánku či tlaku ten den vynecháme. Rozdíl ukážeme, až když je dost velký a dní k porovnání je dost. I tak může jít o náhodu, zejména u označení „Možná souvislost“.","disclaimer":"Možná souvislost není důkazem příčiny. Výsledek se může změnit s dalšími záznamy. Pokud chceš něco změnit v léčbě, poraď se s lékařem.","moreRecords":"Čím víc dní zaznamenáš, tím víc dní se dá porovnat. Výsledky ber jako orientační, zejména dokud máš záznamů málo."},"forecast":{"today":"Dnes","tomorrow":"Zítra","signals":{"pressure_drop":"Hlásí pokles tlaku o {amount} hPa.","pressure_rise":"Hlásí nárůst tlaku o {amount} hPa.","humid":"Hlásí vysokou vlhkost ({amount} %).","temp_swing":"Hlásí změnu teploty o {amount} °C."},"levels":{"change":"Hlásí výraznou změnu","calm":"Bez výrazných změn"},"cardTitle":"Změna počasí · {day}","factWeather":"Sleduj předpověď atmosférického tlaku, vlhkosti a teploty na nejbližší dny.","factRecords":"Vyber si, na které změny tě má aplikace upozornit. Výchozí je pokles tlaku a výběr můžeš kdykoli změnit.","factNotify":"Upozornění dostaneš večer před dnem, na který se předpovídá vybraná změna.","factOff":"Upozornění můžeš kdykoli vypnout, pokud ti nevyhovují.","offLead":"Aplikace tě předem upozorní na výrazné změny počasí očekávané na následující den. Vybereš si, na které změny chceš být upozorněn/a.","disclaimer":"Upozornění hlásí jen předpověď počasí z meteorologických modelů pro tvou přibližnou polohu a skutečnost se může lišit. Neříkají nic o tom, jak se budeš cítit, a nejsou zdravotní radou. Léky ani léčbu podle nich neměň.","enable":"Zapnout upozornění na počasí","calmText":"Žádná ze sledovaných změn se nehlásí.","lead":"Výrazné změny počasí na dnes a nejbližší tři dny.","weatherOff":"Zapni počasí a tlak","weatherOffHint":"Upozornění potřebují předpověď počasí.","notifyTitle":"Upozornění","notify":"Upozornit mě předem","notifyHint":"Večer před dnem s vybranou změnou. Vychází z předpovědi při posledním otevření appky.","notifyTime":"Kdy mě upozornit","previewLabel":"Takhle bude vypadat upozornění v telefonu:","disable":"Vypnout upozornění na počasí","staleForecast":"Předpověď je starší než den, proto na ni teď neupozorňujeme. Zkontroluj připojení k internetu.","nothingToNotify":"Podle aktuální předpovědi teď není na co upozornit.","alertsTitle":"Na co mě upozornit","alerts":{"pressure_drop":"Pokles tlaku","pressure_rise":"Nárůst tlaku","humid":"Vysoká vlhkost","temp_swing":"Prudká změna teploty"},"alertsNone":"Vyber alespoň jednu změnu, jinak appka nebude na nic upozorňovat."},"stats":{"empty":"Statistiky se skládají z tvých záznamů. Až budeš mít zaznamenané příznaky nebo epizody, uvidíš je tady.","noCompare":"bez porovnání","same":"stejně jako předtím","less":"o {value} méně","more":"o {value} více","compareTitle":"Oproti předchozímu období","compareLead":"Posledních {days} oproti stejně dlouhému období předtím.","symptomDaysValue":"dny s příznaky: {n}","trendTitle":"Dny s příznaky po měsících","trendLabel":"Sloupcový graf počtu dní s příznaky za posledních 12 měsíců.","colMonth":"Měsíc","rhythmTitle":"Kdy epizody začínají","rhythmLead":"Celkem {n} podle dne v týdnu a části dne.","parts":{"morning":"Ráno","afternoon":"Odpol.","evening":"Večer","night":"Noc"},"cycleStart":"První den menstruace","cycleOffset":"Den {n} od začátku","cycleTitle":"Epizody kolem menstruace","cycleLead":"Z {n} zaznamenaných menstruací. Další menstruaci appka nepředpovídá.","colCycleDay":"Den","reliefTitle":"Co sis nejčastěji zaznamenal/a jako úlevu","impactTitle":"Co epizody nejčastěji omezily","medTitle":"Užívání léků po měsících","medLead":"Kolikrát sis lék zaznamenal/a v jednotlivých měsících zvoleného období.","medSince":"Užíváš od {date}","medDisclaimer":"Je to jen přehled tvých záznamů, ne hodnocení léku. O léčbě se rozhoduj se svým lékařem.","medTotal":"Celkem {count}, naposledy {date}","colCount":"Počet"}}`),failure:{title:`Tuto obrazovku se nepodařilo zobrazit`,text:`Tvé záznamy zůstaly uložené. Zkus to znovu. Pokud to nepomůže, vytvoř si zálohu nebo obnov údaje ze zálohy.`,retry:`Zkusit znovu`,backup:`Záloha a obnovení`,home:`Na Domů`},notifications:{channelReminders:`Denní připomínka`,channelForecast:`Změny počasí`,reminderBody:`Jak se dnes máš? Zaznamenej si, jak se cítíš.`,denied:`Telefon upozornění nepovolil. Zapneš je v nastavení telefonu.`},about:{title:`O aplikaci`,row:`O aplikaci a licence`,appVersion:`Verze {version}`,publisherTitle:`Kdo appku vydává`,publisherText:`Vestie vydává IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, IČO 47321547, DIČ 2023812813, IČ DPH SK2023812813 (registrace podle § 7a slovenského zákona o DPH, nejsme plátcem DPH), zapsaná v obchodním rejstříku Městského soudu Bratislava III, oddíl Sro, vložka č. 90506/B.
Podpora a dotazy k osobním údajům: support@vestibularnamigrena.sk, tel. +421 902 811 486.`,medicalTitle:`Appka není zdravotnický prostředek`,medicalText:`Vestie je osobní deník. Nediagnostikuje, neléčí, nevyléčí ani nepředchází žádnému onemocnění, nedoporučuje léky ani jejich dávkování a nenahrazuje lékaře. Při náhlých, silných nebo neobvyklých potížích vyhledej lékařskou pomoc nebo volej 155 či 112.`,weatherTitle:`Údaje o počasí`,weatherText:`Počasí a tlak vzduchu ve Vestie+ poskytuje OpenWeather (openweathermap.org).`,licensesTitle:`Licence open source`,licensesText:`Vestie používá tyto knihovny a písma. Děkujeme jejich autorům.
DM Sans a DM Serif Display - © The DM Sans Project Authors, © Google Inc., licence SIL Open Font License 1.1 (openfontlicense.org)
Lucide - © Lucide Contributors, licence ISC (lucide.dev/license)
Capacitor a jeho doplňky - © Ionic Team, licence MIT (github.com/ionic-team/capacitor)
Capacitor Health a Native Purchases - © Capgo, Martin Donadieu, licence MPL 2.0, původní zdrojový kód na github.com/Cap-go, úpravy Vestie níže (Upravený zdrojový kód)
GSAP - © GreenSock, standardní bezplatná licence (gsap.com/standard-license)
fontsource - © Fontsource Authors, licence MIT
Plné znění licencí je na uvedených adresách.`,source:{link:`Upravený zdrojový kód (MPL 2.0)`,title:`Upravený zdrojový kód`,lead:`Doplňky Capacitor Health a Native Purchases od Capgo jsou pod licencí Mozilla Public License 2.0. Vestie v nich mění několik řádků. Tady jsou tyto úpravy v plném znění, jako rozdíl oproti původnímu zdrojovému kódu na github.com/Cap-go. Znění licence je na mozilla.org/MPL/2.0.`,codeLabel:`Úpravy v {name}`,loading:`Načítá se.`,error:`Úpravy se nepodařilo načíst. Zkus to znovu.`}},pinConfirm:{title:`Potvrď PINem`,export:`Export obsahuje všechny tvé záznamy v čitelné podobě. Zadej svůj PIN.`,backup:`Záloha obsahuje všechny tvé záznamy. Zadej svůj PIN.`,restore:`Obnova nahradí všechny záznamy v tomto telefonu. Zadej svůj PIN.`,erase:`Smazání nejde vrátit zpět. Zadej svůj PIN.`,autoLock:`Při delší době zůstane appka po odchodu déle odemčená. Zadej svůj PIN.`,fingerprint:`Zapnutí otisku prstu potvrď PINem.`},damaged:{title:`Údaje se nepodařilo otevřít`,text:`Záznamy uložené v telefonu se teď nedají přečíst. Appka je nemění ani nepřepíše.`,saveText:`Ulož si je do souboru, aby se neztratily. Podpora ti s nimi pomůže.`,support:`Pokud se to po opětovném spuštění opakuje, napiš nám na {email}.`,save:`Uložit údaje do souboru`,retry:`Zkusit znovu`,fileName:`poskozene-udaje`,saved:`Soubor je připravený.`,saveError:`Soubor se nepodařilo uložit. Zkus to znovu.`,movedText:`Údaje jsou zašifrované klíčem, který je jen v telefonu, ve kterém vznikly. Po přenosu do nového telefonu se proto neotevřou.`,deviceTitle:`Údaje se teď nedají otevřít`,deviceText:`Telefon právě nezpřístupnil klíč, kterým jsou záznamy zašifrované. Záznamy zůstávají v telefonu a appka je nemění. Zkus to znovu, případně telefon restartuj.`},storageAlert:{text:`Poslední změny se nepodařilo uložit do telefonu. Uvolni v telefonu místo a udělej si zálohu, aby se záznamy neztratily.`,action:`Udělat zálohu`},webPreview:{text:`Toto je náhled appky v prohlížeči. Údaje se ukládají jen v tomto prohlížeči a nejsou chráněné jako v appce v telefonu, proto sem nezadávej skutečné zdravotní údaje.`},lockScreen:{title:`Epizoda`,since:`Probíhá od`,stop:`Zastavit`,started:`Epizoda byla spuštěna. Podrobnosti doplníš v aplikaci Vestie.`,already:`Epizoda už probíhá.`,stopped:`Epizoda byla ukončena.`,savedStart:`Epizoda spuštěná bez odemknutí je uložená`,savedStop:`Epizoda ukončená bez odemknutí je uložená`,setting:`Epizoda na zamčené obrazovce`,settingHint:`Během epizody ukáže čas a tlačítko Zastavit. Uvidí to každý, kdo se podívá na telefon.`,howTo:`Spuštění bez odemknutí`,howToHint:`Epizodu spustíš i tlačítkem Akce, v Ovládacím centru nebo tlačítkem na zamčené obrazovce. V nastavení iPhonu tam přidej Spustit epizodu.`}},en:{app:{name:`Vestie`,logo:`Vestie - Vestibular Migraine`},common:{continue:`Continue`,skip:`Skip`,back:`Back`,save:`Save`,cancel:`Cancel`,close:`Close`,yes:`Yes`,undo:`Undo`,optional:`optional`,on:`On`,off:`Off`,stepOf:`Step {step} of {total}`},language:{title:`Choose your language`,sk:`Slovenčina`,cs:`Čeština`,en:`English`},welcome:{title:`Your symptom diary`,text:`Log symptoms, episodes, medication and sleep. The app arranges them into a calendar and insights and prepares a report you can show your doctor.`,cta:`Get started`},goals:{title:`What do you want to use the app for?`,lead:`Choose what matters to you. You can pick several options or continue without choosing.`,options:{symptoms:`Log symptoms`,triggers:`Log possible triggers`,patterns:`Understand my difficulties`,doctor:`Prepare an overview for my doctor`}},condition:{title:`What would you like to track?`,lead:`This only tailors the content - it is not a diagnosis. You can change it at any time in Profile.`,options:{vestibular_migraine:`Vestibular migraine`,migraine:`Migraine`,other_vestibular:`Other vestibular condition`,unsure:`I'm not sure`}},cycle:{title:`Would you like to track your menstrual cycle?`,lead:`This feature is optional. You can turn it on or off later in settings.`,yes:`Yes`,no:`No`},medications:{title:`Would you like to add your medications?`,lead:`You can add medications you take preventively or for acute symptoms. You can skip this and add them later.`,add:`Add medications`,addAnother:`Add another medication`,added:`Added medications`,remove:`Remove medication {name}`,disclaimer:`The app does not recommend doses or change your treatment.`,types:{preventive:`Preventive`,acute:`Acute`}},medForm:{title:`New medication`,name:`Medication name`,namePlaceholder:`Name on the box`,nameRequired:`Please enter the medication name.`,type:`Type`,dose:`Dose`,dosePlaceholder:`e.g. 1 tablet`,frequency:`Frequency`,frequencyPlaceholder:`As prescribed by your doctor`,note:`Note`,submit:`Save medication`,saved:`{name} was added`,startDate:`Started taking`,startDateHint:`Helps you and your doctor see since when you take the medication.`},reminders:{title:`Would you like to set a reminder?`,lead:`Every day, at a time you choose, we'll remind you to log your symptoms and how you feel.`,yes:`Yes`,no:`No, not now`,time:`When should we remind you?`,permission:`Your phone will then ask for permission to send notifications. You can turn the reminder off in your profile at any time.`},today:{greeting:`Hello`,greetingName:`Hello, {name}`,howAreYou:`How are you feeling today?`,noEntries:`You haven't logged any symptoms today yet.`,addSymptom:`Add symptom`,overview:`Today`,sleep:`Sleep`,meds:`Medications`,nothingYet:`Nothing yet`,entriesEmpty:`Nothing here yet. Add a symptom with the button above, start an episode in the middle of the bottom menu.`,symptomsToday:`Symptoms logged today`,intakeTitle:`Medication`,logIntake:`Log medication`,pressure:`Pressure`,steps:`Steps`,turnOn:`Turn on`,connect:`Connect`,mobileOnly:`In the mobile app`},episode:{title:`Episode`,statusOngoing:`In progress`,statusEnded:`Ended`,started:`Episode started`,startedAt:`Started`,endedAt:`Ended`,duration:`Duration`,since:`since {time}`,lasting:`lasting {duration}`,detailsLater:`You can add details now or at any time later. The episode stays saved even if you close the app.`,addDetails:`Add details`,finishLater:`Finish later`,end:`End episode`,endedToast:`Episode ended`,mistake:`Started it by mistake?`,cancel:`Cancel episode`,cancelledToast:`Episode cancelled`,delete:`Delete episode`,deleteTitle:`Delete this episode?`,deleteText:`The entry will be permanently removed from this device.`,deletedToast:`Episode deleted`,notFound:`This episode no longer exists.`,linkedSymptoms:`Symptoms logged during the episode`,linkedIntakes:`Medications taken during the episode`,editDetails:`Edit details`,saveLater:`Save and finish later`,savedLater:`The episode is saved. You can add details any time in its detail view.`,details:`Details`},duration:{underMinute:`less than a minute`,minutes:`{m} min`,hours:`{h} h`,hoursMinutes:`{h} h {m} min`},nav:{label:`Main navigation`,today:`Today`,calendar:`Calendar`,insights:`Insights`,treatment:`Treatment`,profile:`Profile`,startEpisode:`Start episode`,stopEpisode:`Stop episode`},profile:{title:`Profile`,me:`My profile`,name:`Name`,namePlaceholder:`Optional`,nameHint:`Used only to greet you on the home screen.`,language:`Language`,tracking:`Tracking`,condition:`What I track`,conditionNone:`Not chosen`,cycle:`Menstrual cycle`,reminders:`Daily reminder`,reminderTime:`Reminder time`,display:`Display`,privacy:`Privacy`,deleteAll:`Delete all data`,deleteAllTitle:`Delete all data?`,deleteAllText:`All entries, medications and settings on this device will be removed. This cannot be undone. Backups and exports you saved outside the app and permissions in your phone's settings remain.`,deleteAllConfirm:`Yes, delete`,saved:`Saved`,disclaimer:`This app is for personal tracking and is not a medical device. It does not provide a diagnosis or treatment and does not replace consulting a doctor. If you have sudden, severe or unusual symptoms, seek medical help or call 155 or 112.`,integrations:`Connections`,health:`Smartwatch and health data`,healthHint:`Sleep, steps and workouts from Health Connect, including your watch.`,healthHintIos:`Sleep, steps and workouts from Apple Health, including your watch.`,logout:`Sign out`,logoutNoPinTitle:`Set a PIN first`,logoutNoPinText:`Without a PIN, anyone with your phone could open the app after you sign out. Once you set a PIN, we will sign you out right away.`,logoutNoPinConfirm:`Set a PIN`,appearance:`Appearance`,themes:{light:`Light`,dark:`Dark`,system:`Automatic`},weatherHint:`Pressure and weather for your location are recorded every day.`,previewPlus:`Vestie+ on`,previewPlusHint:`Test version only, no purchase. Turn off to see the app without a subscription.`,plusActive:`My Vestie+`,plusTry:`Try Vestie+`,plusHint:`Weather and pressure, weather alerts, pattern finder and more.`,help:`Help`,reportBug:`Report a bug`,reportBugHint:`An email with the app and phone version, no diary entries`},bugReport:{title:`Report a bug`,open:`This opens an email to {email}. Describe what happened and what you were doing. A screenshot helps too.`,details:`We only include the app version, system and phone model ({details}). No diary entries. You will see the email before sending and can edit it.`,health:`Please don’t include more health information than needed.`,confirm:`Open email`,subject:`{app} - bug ({version})`,body:`What happened:


Where in the app and what I was doing:


Does it happen every time or only sometimes:


---
App version: {version}
System: {system}
Phone: {device}`},symptoms:{dizziness:`Dizziness`,vertigo:`Vertigo`,rocking:`Rocking / swaying`,floating:`Floating sensation`,unsteadiness:`Unsteadiness when walking`,nausea:`Nausea`,vomiting:`Vomiting`,light_sensitivity:`Sensitivity to light`,sound_sensitivity:`Sensitivity to sound`,visual_sensitivity:`Visual sensitivity`,tinnitus:`Tinnitus / ringing in the ears`,ear_pressure:`Ear pressure`,headache:`Headache`,brain_fog:`Brain fog`,fatigue:`Fatigue`,unknown:`Unknown symptom`},durations:{just_started:`Just started`,under_1h:`Less than 1 hour`,"1_3h":`1-3 hours`,"3_6h":`3-6 hours`,"6_12h":`6-12 hours`,over_12h:`More than 12 hours`,ongoing:`Still ongoing`,moment:`A moment (seconds to minutes)`},triggers:{poor_sleep:`Poor / insufficient sleep`,stress:`Stress`,skipped_meal:`Skipped meal`,dehydration:`Dehydration`,caffeine:`Caffeine`,alcohol:`Alcohol`,exertion:`Physical exertion`,illness:`Illness / infection`,visual_stimulation:`Visual stimulation`,screen_time:`Extended screen time`,weather_change:`Weather change`,menstrual_cycle:`Menstrual cycle`,travel:`Travel / motion`,unknown:`Custom trigger`,long_sleep:`Too much sleep`,bright_light:`Bright light / sunlight`,strong_smells:`Strong smells`,neck_pain:`Neck pain or tension`,allergy:`Allergy`},effects:{helped:`Helped`,partly:`Partly`,not_helped:`Didn't help`,unknown:`Not sure`},intensity:{none:`none`,mild:`mild`,moderate:`moderate`,severe:`severe`,notSet:`Not set`,value:`{value} - {level}`,highest:`highest intensity {value}`},log:{symptomsTitle:`Which symptoms are you logging?`,symptomsLead:`Choose one or more symptoms.`,search:`Search symptoms`,noMatch:`No symptom matches your search. You can add your own.`,custom:`Custom symptom`,customPlaceholder:`Type the symptom name`,customAdd:`Add`,continueCount:`Continue ({n})`,intensityTitle:`How intense is it?`,intensityLead:`0 = none, 10 = worst. The slider starts at 5 - move it to match how you feel. You can skip any symptom.`,clear:`Skip`,detailsTitle:`How long have these symptoms lasted?`,detailsLead:`Everything on this screen is optional.`,when:`When they started`,date:`Date`,time:`Time`,note:`Note`,linkEpisode:`Add to the ongoing episode`,save:`Save entry`,saved:`Entry saved`,whenToday:`Today at {time}`,whenOn:`{date} at {time}`,changeTime:`Change time`,clearLabel:`Skip intensity: {name}`,restore:`Rate intensity`},symptomLog:{title:`Symptoms`,duration:`Duration`,note:`Note`,episode:`Part of an episode`,edit:`Edit entry`,delete:`Delete entry`,deleteTitle:`Delete this entry?`,deleteText:`The entry will be permanently removed from this device.`,deletedToast:`Entry deleted`,notFound:`This entry no longer exists.`},treatment:{title:`Treatment`,lead:`Your medications, when you take them and whether you felt they helped.`,preventive:`Preventive`,acute:`Acute`,add:`Add medication`,empty:`You haven't added any medications yet.`,noneOfType:`No medications in this group.`,lastTaken:`Last taken {when}`,neverTaken:`No intake logged yet`,disclaimer:`The app does not prescribe medications or suggest dose changes. Decide on treatment with your doctor.`,type:`Type`,dose:`Dose`,frequency:`Frequency`,note:`Note`,logIntake:`Log intake`,history:`Intake history`,historyEmpty:`You haven't logged any intake yet.`,taken:`Taken`,effectSummary:`Effect as you rated it`,edit:`Edit medication`,delete:`Remove medication`,deleteTitle:`Remove this medication?`,deleteText:`The medication and its whole intake history will be removed.`,deletedToast:`Medication removed`,notFound:`This medication no longer exists.`,inEpisode:`during an episode`,effectMissing:`effect not rated`,showAll:`Show full history ({n})`,hint:`Tap a medication to log when you take it and whether you felt it helped.`},intake:{title:`Medication intake`,editTitle:`Edit intake`,date:`Date`,time:`Time`,dose:`Dose`,effect:`Did it help?`,effectHint:`If you don't know yet, add it later.`,note:`Note`,save:`Save intake`,saved:`Intake saved`,delete:`Delete intake`,deleteTitle:`Delete this intake?`,deleteText:`The intake record will be permanently removed.`,deletedToast:`Intake deleted`,notFound:`This entry no longer exists.`},calendar:{title:`Calendar`,prev:`Previous month`,next:`Next month`,backToday:`Today`,legend:`Legend`,legendPeriod:`Period`,dayEmpty:`You have no entries on this day.`,addSymptom:`Add symptom`,periodMark:`Log period on this day`,summaryEntries:`{n} entries`,summaryPeriod:`period`,summaryNone:`no entries`,selected:`selected day`,today:`today`,legendEpisode:`Day with an episode`,legendSymptoms:`Symptoms logged`,summaryEpisode:`episode`},insights:{title:`Insights`,periodLabel:`Period`,empty:`Insights are built from your entries. Once you've logged symptoms on several days, you'll see here what keeps coming back.`,overview:`Summary`,symptomDays:`Days with symptoms`,episodes:`Episodes`,avgIntensity:`Average intensity`,avgDuration:`Average episode duration`,noValue:`not entered`,topSymptoms:`Most frequent symptoms`,topSymptomsLead:`Number of entries in which the symptom appeared.`,topTriggers:`Most frequent possible triggers`,triggersEmpty:`You haven't logged any possible triggers yet. They will come with episode details.`,meds:`Medications`,medsEmpty:`You didn't log any medication intake in this period.`,interpretation:`A recorded connection is not proof of a cause. The overview only uses data you entered.`,report:`Create a report for your doctor`},report:{title:`Report for your doctor`,lead:`Choose a period. The report summarises your entries so you can show them to your doctor.`,custom:`Custom period`,from:`From`,to:`To`,create:`Create report`,invalidRange:`The “From” date must be on or before the “To” date.`,docTitle:`Recorded symptoms and treatment`,period:`Period`,created:`Created`,disclaimer:`Data recorded by the user in the Vestie app. The app is not a medical device. This is not a diagnosis, a medical record or a treatment recommendation.`,fewData:`Few entries were recorded in this period, so the overview may not be representative.`,summary:`Summary`,symptoms:`Most frequent symptoms`,triggers:`Recorded possible triggers`,meds:`Medications and effect as rated by the user`,sleep:`Sleep`,sleepNone:`No sleep was recorded in this period.`,cycle:`Menstrual cycle`,cycleDays:`Recorded period days`,notes:`Notes`,timeline:`Timeline`,colDate:`Date and time`,colEntry:`Entry`,colDetail:`Details`,none:`No entries.`,print:`Save as PDF`,printHint:`In the print window, choose “Save as PDF”.`,sleepQuality:`Sleep quality`,plusHint:`With Vestie+ the report also shows pressure during episodes, possible patterns and activity.`,weather:`Weather and pressure during episodes`,weatherSummary:`Episodes on days when pressure dropped by 6 hPa or more: {drops} of {total}.`,patterns:`Possible patterns from the entries`,patternsOther:`otherwise {a} of {b}`,patternsNote:`Number of harder days after a day with this factor. These are possible patterns from the user's entries over the past year, not proof of a cause.`,activity:`Activity`,avgSteps:`Average steps per day`,workoutDays:`Days with a workout`,workoutDaysValue:`{a} of {b}`,workoutTypes:`Most frequent workouts`},sleep:{title:`Sleep`,formTitle:`How did you sleep?`,lead:`Log how long you slept. Quality and a note are optional.`,date:`Day you woke up`,duration:`Sleep duration`,hours:`Hours`,minutes:`Minutes`,durationRequired:`Please enter how long you slept.`,quality:`Sleep quality`,qualities:{good:`Good`,fair:`Fair`,poor:`Poor`},note:`Note`,save:`Save sleep`,saved:`Sleep saved`,add:`Log sleep`,entry:`Sleep {duration}`,delete:`Delete sleep entry`,deleteTitle:`Delete this sleep entry?`,deleteText:`The entry will be permanently removed from this device.`,deletedToast:`Sleep entry deleted`,avg:`Average sleep`,nights:`Nights recorded`},consent:{title:`Your entries stay on your phone`,lead:`Before you start, here is how we handle your data.`,updatedLead:`The privacy policy has changed. Please read it and confirm your consent again to keep using the app.`,factDevice:`The app stores your health entries only on this phone.`,factNoServer:`The app has no online account, sends no health entries anywhere and has no ads or analytics of its own.`,factPin:`You will sign in with a PIN. While the PIN is on, your data is encrypted on the phone.`,factControl:`You can export your data to a file or delete it permanently at any time.`,health:`I agree that IronPhysique s. r. o., as the controller of the Vestie app, processes on this phone the health data I enter or choose to import (symptoms, episodes, medications, sleep and, if I choose, my menstrual cycle) for my personal tracking. I can withdraw this consent at any time in Profile; my data will then be deleted.`,age:`I am at least 16 years old.`,policyLink:`Read the privacy policy`,termsNote:`By using the app, you accept the {terms}.`,termsLink:`terms of use`,submit:`Agree and continue`,decline:`I don't agree`,declineTitle:`The app can't continue without your consent`,declineText:`Your entries stay on your phone. You can export them to a file or delete them permanently. Until you agree, the app only keeps them and does nothing else with them.`,factNotMedical:`Vestie is a personal diary, not a medical device. It does not diagnose, treat or replace a doctor. If you have sudden, severe or unusual symptoms, seek medical help or call 155 or 112.`},privacyPolicy:JSON.parse(`{"title":"Privacy policy","version":"Version {version}","controllerTitle":"Who is the controller","controllerText":"The controller is IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, Slovakia, company ID 47321547. Contact for questions about personal data: support@vestibularnamigrena.sk, phone +421 902 811 486.","dataTitle":"What data the app processes","dataText":"What you enter: what you want to track (for example vestibular migraine), symptoms and their intensity, episodes and their possible triggers, medications and how you rate their effect, sleep, notes, optionally your menstrual cycle and a name for the greeting. With Vestie+ also weather and air pressure for your approximate location and data from health apps, if you turn them on. The app also stores on the phone your settings, a record of your consent (time and policy version), the subscription status with the order number and, when weather is on, your last rounded location. This is health data, so we protect it specially.","storageTitle":"Where your data is","storageText":"Entries from the app are only on this phone. The app has no server or online account, sends no health entries anywhere and has no ads or analytics of its own. The controller has no access to the entries in the app. They leave the phone only when you do it yourself (export, backup, report) or with a backup or transfer of the whole phone, as described under Backups. Depending on your phone's settings, Google Play and, on iPhone, Apple may collect aggregated data about app crashes. We cannot tell from it who you are.","purposeTitle":"What it is for","purposeText":"For your personal tracking and for an overview or report you can show your doctor. The report is created on the phone and you decide who gets it. The app shows possible connections in your entries on the phone, but makes no automated decisions about you with legal or similarly significant effects.","legalTitle":"Legal basis","legalText":"We process the entries in the app, including health data, on the basis of your explicit consent (Art. 6(1)(a) and Art. 9(2)(a) GDPR). This also covers sleep, steps and workouts you choose to import from Apple Health or Health Connect. You can withdraw your consent at any time in your Profile; your data will then be deleted. Withdrawal does not affect the lawfulness of processing before it. The app sends your location for weather on the basis of your consent, which you give by turning the feature on and withdraw by turning it off (Art. 6(1)(a) GDPR). We process Vestie+ subscription data (order number, plan, dates) to perform our contract with you (Art. 6(1)(b) GDPR), and accounting records because the law requires us to (Art. 6(1)(c) GDPR). We answer e-mails on the basis of our legitimate interest in dealing with your request (Art. 6(1)(f) GDPR). We handle notices of withdrawal from the contract and complaints because the law requires us to (Art. 6(1)(c) GDPR), and after handling them we keep them on the basis of our legitimate interest in defending ourselves in a possible dispute (Art. 6(1)(f) GDPR). If you tell us something about your health in an email yourself and we need it to deal with your request, we will ask for your explicit consent (Art. 9(2)(a) GDPR). In a complaint or a withdrawal from the contract, we also process it to establish, exercise or defend legal claims (Art. 9(2)(f) GDPR).","rightsTitle":"Your rights","rightsText":"You have the right to access your data, to have it corrected and erased, to restrict its processing, to data portability, to object and to withdraw your consent at any time. Your entries exist only on your phone and we have no access to them, so you exercise most of these rights directly in the app: you can view, edit, export or permanently delete your data (Profile → Privacy). For anything else, for example e-mails you have sent us, we will help at support@vestibularnamigrena.sk. You also have the right to lodge a complaint with the Office for Personal Data Protection of the Slovak Republic (dataprotection.gov.sk) or with the data protection authority in the EU country where you live.","securityTitle":"Security","securityText":"On first launch you set a 6-digit PIN. While the PIN is on, your entries are stored encrypted on the phone (AES-256) and the app won't open them without the PIN. On Android, you can also turn on fingerprint sign-in alongside the PIN. The phone checks the fingerprint and the app never receives it. Encryption is also tied to a key kept in a protected part of the phone (Android Keystore, Secure Enclave on iPhone) that cannot be copied off the phone. A copy of your data therefore can't be opened outside your phone, not even by guessing PINs. If you turn the PIN off in Profile, your entries stay encrypted with the phone's key, but anyone with your unlocked phone can open the app. No protection is 100% secure, so choose a PIN that isn't easy to guess and keep your phone protected with a screen lock as well. The readable export from Profile is not encrypted; only the password-protected backup is. If you forget the PIN, the data cannot be recovered.","backupTitle":"Backup","backupText":"Your data exists only on your phone and the app has no server. On Android it is not backed up to Google Drive and it is not transferred when you set up a new phone: it is encrypted with a key that cannot be copied off the phone, so it wouldn't open on the new phone anyway. On iPhone it is likewise not included in iCloud or computer backups, and the key is not transferred to a new iPhone. In Profile you can create a password-protected backup, save it wherever you like and restore it on your new phone. We don't know your backup password, so we can't recover it either. Before you change phones, create a backup. Without one, your data is lost if you lose or change your phone.","ageTitle":"Age","ageText":"The app is intended for people aged 16 and over.","changesTitle":"Changes to this policy","changesText":"We will let you know about changes to this policy directly in the app. For a material change we will ask for your consent again. We will send you earlier versions on request.","weatherTitle":"Weather and pressure (Vestie+)","weatherText":"If you turn this feature on, when the weather is updated (when you open the app, at most once every 3 hours, or when you ask for it) the app sends your location, rounded to about 10 km, to the weather provider to get real weather and air pressure. The provider is OpenWeather Ltd., 30 St Mary Axe, London, United Kingdom. The EU has an adequacy decision for the United Kingdom. As with any internet request, the provider technically also sees your IP address and the technical details your phone adds to the request: phone model, system and browser version, language and app name. According to its privacy policy (openweather.co.uk/privacy-policy), it does not store the IP address or location from these requests. None of your entries are sent. The app remembers your last rounded location on the phone until you turn the feature off or Vestie+ ends. You can turn this off at any time.","healthTitle":"Health apps connection (Vestie+)","healthText":"If you connect Apple Health or Health Connect, the app only reads selected data from them into this phone: sleep (bedtime, wake time and duration), daily steps and workouts (type, time and duration only). When you connect, it also reads the last 90 days. It writes nothing to them and sends nothing anywhere. We do not use this data for advertising, sell it or share it with anyone. You can remove the connection at any time. What has already been read stays in your entries until you delete it, and you remove the permission in your phone's settings.","purchasesTitle":"Subscription","purchasesText":"Payment for Vestie+ is handled by Google Play or Apple as a separate controller under their own terms and policies, and they may process data outside the EU when doing so. We never see your payment details. The app learns from the store whether the subscription is active, when it started and the order number (starting with GPA. in Google Play, the transaction number in the App Store), and stores this on the phone. In our Google Play developer account we see the order data the store makes available to us (mainly the order number, date, amount and country) and in Apple's App Store Connect aggregated sales reports without customer names, not your entries from the app. We use them for accounting and, for Google Play, also for refunds. We keep accounting records for 10 years, as required by the Accounting Act, and our accountant sees them. The Google Play library the app uses to buy and verify the subscription also sends Google technical data about whether the purchase and connection work (diagnostics). The app turns it on only for the Vestie+ offer, a purchase, restoring a purchase and verifying the subscription. It contains nothing about your health. On iPhone the app buys and verifies the subscription through iOS itself (StoreKit) and does not use the Google Play library.","linksTitle":"Links to the website and community","linksText":"The app contains links to the vestibularnamigrena.sk website and to the community on Facebook, Instagram and Discord. It sends them nothing. When you open a link, you leave the app and the rules and policies of that service apply.","retentionTitle":"How long","retentionText":"Entries stay on the phone until you delete them, withdraw your consent or uninstall the app. You keep the backup and exports yourself and decide when to delete them. The app remembers the order number while the subscription is active. Periods for e-mails are under When you write to us and for accounting records under Subscription.","contactTitle":"When you write to us","contactText":"If you write to support@vestibularnamigrena.sk, we process your e-mail address and the content of your message only to reply to you. We delete an ordinary message no later than 1 year after dealing with it. We keep a notice of withdrawal or a complaint (name, order number, e-mail) for 3 years, while claims can still be made based on it. The withdrawal form on our website (vestibularnamigrena.sk/vestie/odstupenie) sends your name, e-mail and order number by e-mail to us and a confirmation to you. It stores nothing in a database. To prevent abuse, the server remembers for at most an hour a fingerprint of the IP address from which the address cannot be recovered. E-mails are stored with the provider of our mailbox and website in Slovakia, which processes them for us as a processor. For a refund in Google Play we use the order number. Apple refunds purchases made in the App Store. Please do not include more health information than necessary. If you do, we use it only to reply to you.","requiredTitle":"Do you have to provide data?","requiredText":"No. Neither the law nor a contract requires it. However, the app cannot work without your consent to the processing of health data, because there is no diary without it. Everything else is optional: you can skip your name, menstrual cycle, location-based weather and the health apps connection, and the app keeps working. For a withdrawal from the contract or a complaint we need your name and e-mail and, if you know it, the order number, otherwise we cannot handle it."}`),terms:JSON.parse(`{"title":"Terms of use","version":"Version {version}","providerTitle":"Who provides the app","providerText":"The Vestie app and the Vestie+ subscription are provided by IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, Slovakia, company ID 47321547, tax ID 2023812813, VAT ID SK2023812813 (registered under Section 7a of the Slovak VAT Act, not a VAT payer), registered in the Commercial Register of the Municipal Court Bratislava III, section Sro, file no. 90506/B. Contact: support@vestibularnamigrena.sk, phone +421 902 811 486.\\nThese terms govern the use of the app and the Vestie+ subscription. How we handle your data is described in the separate Privacy Policy.","appTitle":"What the app is","appText":"Vestie is a personal diary. You record symptoms, episodes, medications, sleep and other details, and the app shows overviews, possible patterns and a report you can show your doctor. The basic version is free. The app is intended for people aged 16 and over. Vestie+ can be subscribed to by an adult, or by a minor with the consent of a parent or legal guardian.","healthTitle":"The app is not a medical device","healthText":"The app does not diagnose, treat, or recommend medications or dosages, and it does not replace a doctor. Possible patterns are based only on your own entries, not on a medical assessment, and may be due to chance. Weather alerts are based only on the weather forecast and on the changes you have selected in the app. They say nothing about your health. Always talk to your doctor about treatment. If you have sudden, severe or unusual symptoms, seek medical help or call 155 or 112.","useTitle":"How you may use the app","useText":"You may use the app for your own personal needs. The app, its texts and illustrations, and the Vestie and Vestibulárna migréna brands are protected. They belong to their owners, and we use them with their permission. You may not copy, modify or distribute them without permission, except where the law allows. You may not get around the subscription or interfere with how the app works.","plusTitle":"What Vestie+ includes","plusText":"Vestie+ adds to the free version weather and air pressure based on your approximate location, weather alerts, the pattern finder, advanced statistics, the health apps connection (sleep, steps and workouts) and an extended report for your doctor. The current scope is described in the Vestie+ offer in the app. Features that need the internet or other apps only work when they are available (see Services of other providers).\\nVestie+ works on phones running Android 8.0 or later and on iPhones running iOS 15 or later. Weather and air pressure need an internet connection and the approximate location permission; the health connection needs the Health Connect app (Apple Health on iPhone). The app has no technical copy protection.","paymentTitle":"Price, payment and renewal","paymentText":"Vestie+ is a monthly or yearly subscription. You see the price including VAT in the app and in the store before you buy. Payment is handled by Google Play (App Store on iPhone) under its own terms; we never see your payment details.\\nThe contract is for the period you choose, and at its end the subscription renews for another period of the same length and is charged again automatically until you cancel it. We may change the price. You will learn about an increase in advance, and the new price applies to you only once you accept it in Google Play (App Store on iPhone). If you do not accept it, the subscription ends at the end of the current period and you pay nothing more. If a payment fails, the store may end the subscription after repeated attempts.\\nIf the offer includes a free trial, the first payment is taken only after the trial ends. If you cancel during the trial, you pay nothing. The store offers the trial only once per account, for both plans together. A promo code may give a trial of a different length, even to someone who has already had one. The length the store shows you before you confirm applies, and after it ends the subscription renews and is charged in the same way.","contractTitle":"Concluding the contract and language","contractText":"You conclude the Vestie+ contract in the Google Play purchase window (App Store on iPhone) when you confirm the subscription. With a promo code redeemed in the Play Store, you conclude it by confirming there, and the app shows you its confirmation when you come back to it. Before you confirm, you can change the plan or cancel the purchase. The store sends you the order confirmation by email. Right after the purchase, the app shows you a confirmation with the main terms and the withdrawal period, which you can save to a file. You can also find it later under Vestie+ → Subscription confirmation. These terms are always available in the app and on the web at vestibularnamigrena.sk/vestie/podmienky.\\nYou conclude the contract in Slovak, Czech or English, depending on the app language, and the version in that language is decisive.","cancelTitle":"Cancelling the subscription","cancelText":"You can cancel the subscription at any time in the store's subscription settings. From the app you get there via Vestie+ → Manage in Google Play (Manage in the App Store on iPhone). Uninstalling the app or deleting your data does not cancel the subscription.\\nAfter you cancel, you keep Vestie+ until the end of the paid period or the free trial and no further payment is taken. The app then returns to the free version and all your entries stay on your phone.","withdrawalTitle":"Right of withdrawal and refunds","withdrawalText":"As a consumer, you may withdraw from the Vestie+ contract without giving a reason within 14 days of concluding it, that is, from the start of the subscription. If the subscription starts with a free trial, the period includes the trial: with a 7-day trial, you still have at least 7 days after the first payment. With a longer trial from a promo code, the period may end during the trial, but you can cancel the subscription free of charge at any time before the trial ends. You can withdraw with the form at vestibularnamigrena.sk/vestie/odstupenie, which you can also open from the app under Vestie+ → Withdraw from the contract here. You enter your name and email (the order number from your Google Play receipt, which starts with GPA., or from your Apple receipt, only if you know it) and confirm with the “Confirm withdrawal from the contract” button. Your notice is sent immediately and a confirmation with its text, date and time is sent to your email. The form works without signing in, even if you no longer have the app. You can also withdraw by emailing support@vestibularnamigrena.sk or with the model form below; in that case too, we will confirm receipt by email without delay. The deadline is met if you send the notice on its last day at the latest. If you withdraw during the free trial, we will cancel the subscription and you will pay nothing. If a payment has already been made, we will refund the full amount through Google Play to the same payment method no later than 14 days after we receive your notice. You can use Vestie+ right away and you still get the full amount back; we do not deduct anything for the days you used it. Vestie+ is switched off after you withdraw.\\nOn iPhone, payments for Vestie+ are handled by Apple, which alone can cancel the subscription in the App Store and refund money. If you withdraw during the free trial, cancel the subscription in the App Store (Vestie+ → Manage in the App Store) and you will pay nothing. If a payment has already been made, ask Apple for a refund of the full amount at reportaproblem.apple.com. If Apple does not refund it, write to us and we will refund it ourselves.\\nAfter the 14 days, there are no refunds for a period that has already started. An automatic renewal is not a new contract, so it does not start a new withdrawal period. The only exceptions are described in Changes to the app and these terms and in Complaints and disputes. Independently of this, Google Play or Apple may refund a payment itself under its own rules, for example when asked shortly after the payment.","formTitle":"Model withdrawal form","formText":"Complete and return this form only if you wish to withdraw from the contract.\\nTo: IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, Slovakia, support@vestibularnamigrena.sk\\nI hereby give notice that I withdraw from my contract for the provision of the following service: Vestie+ subscription\\nOrdered on:\\nOrder number (GPA. or from Apple):\\nName:\\nAddress:\\nSignature (only if this form is sent on paper):\\nDate:","dataTitle":"Your entries","dataText":"Your entries are stored only on your phone. We have no access to them, so we cannot restore, transfer or return them. Backups are up to you (Profile → Data backup). If you forget your PIN or your backup password, your data cannot be recovered.","servicesTitle":"Services of other providers","servicesText":"Weather and pressure come from OpenWeather, sleep, steps and workouts are read from Health Connect or Apple Health, and payments are handled by Google Play or the App Store. We cannot control their availability or accuracy, and weather forecasts can be wrong. When a service is unavailable, the app shows the last real data with the time it is from, or says it has no data. Links to the website and the community (Facebook, Instagram, Discord) lead outside the app, where that service's rules apply.","liabilityTitle":"Liability","liabilityText":"We build the app with care, but we cannot guarantee that it will always be free of errors or available without interruption. If Vestie+ does not work as it should, you have the rights described in Complaints and disputes. We are liable for damage as provided by law, but not for loss of data we did not cause, for example when you lose your phone without a backup. The app does not replace a doctor, so always discuss decisions about treatment with your doctor. This does not affect your statutory consumer rights or liability for damage caused intentionally or to health.","changesTitle":"Changes to the app and these terms","changesText":"We may change and improve the app when there is a reason to do so, for example security, a change in the law, a change in another provider's service, or making the app work better. You do not pay anything extra for a change. If a change would make your access to or use of Vestie+ more than slightly worse, or if we discontinued Vestie+, we will let you know in the app in advance. Within 30 days of that notice or of the change, whichever is later, you may end the contract free of charge and we will refund the unused part of the paid period. We will tell you about changes to these terms in the app. If you do not agree with them, you can cancel the subscription, and the original terms continue to apply to you until the end of the paid period.","complaintsTitle":"Complaints and disputes","complaintsText":"If Vestie+ does not work as it should, email support@vestibularnamigrena.sk and describe what is happening. We will confirm receipt of your complaint by email, fix the problem without undue delay and deal with the complaint within 30 days at the latest. We will email you the outcome and, if we reject the complaint, the reason. If we do not fix the problem within a reasonable time, or it is so serious that you cannot be expected to wait, you are entitled to an appropriate price reduction or you may end the contract. If you end it, we will refund you for the period when Vestie+ did not work and for the unused part of the paid period, no later than 14 days after we receive your notice. You have rights for defects for the whole time we provide Vestie+.\\nWe make updates needed to keep Vestie+ in line with the contract available in the store. If you do not install them despite being told to, we are not liable for a defect the update would have fixed.\\nIf you are not satisfied with how we dealt with it, or you believe we have breached your rights, you can ask us for redress at support@vestibularnamigrena.sk. If we reject your request or do not reply within 30 days, you can file a proposal for alternative dispute resolution with the Slovak Trade Inspection (Slovenská obchodná inšpekcia, soi.sk) or another body on the list kept by the Slovak Ministry of Economy (mhsr.sk). Consumer protection is supervised by the Slovak Trade Inspection.","lawTitle":"Governing law","lawText":"These terms are governed by the law of the Slovak Republic. If you live in another country of the European Union, you also keep the protection given to you by the mandatory laws of your country."}`),dataDeletion:{title:`Data deletion`,version:`Version {version}`,appTitle:`What this covers`,appText:`Vestie is a diary for vestibular migraine and dizziness, published by IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, Slovakia. The app has no account or sign-in. Your entries exist only on your phone and we have no access to them, so you delete them directly in the app.`,inAppTitle:`Deleting your entries in the app`,inAppText:`1. Open Vestie and tap the profile icon in the top right corner.
2. Under Privacy, tap Delete all data and confirm.
All entries, settings and the PIN on this phone are permanently deleted. Withdraw consent in the same section or uninstalling the app does the same. Delete any backups and exports you saved outside the app wherever you stored them.`,emailTitle:`Deleting data we hold`,emailText:`If you have written to us, email support@vestibularnamigrena.sk and say that you want your data deleted. We will delete your emails and any other data about you that we are not required to keep, and confirm it within one month. The app sends your approximate location for weather directly to the weather provider OpenWeather; we never receive it. Technical purchase data (diagnostics) is processed by Google, or by Apple on iPhone.`,keptTitle:`What we keep after a request`,keptText:`We keep withdrawal notices and complaints (name, order number, email) for 3 years, while claims can still be made. We keep accounting records for the Vestie+ subscription for 10 years, as required by the Accounting Act. After that we delete them. You cancel the subscription and manage your purchase history in Google Play or the App Store.`,moreTitle:`More information`,moreText:`Details are in the privacy policy: https://www.vestibularnamigrena.sk/vestie/zasady/`},profileSetup:{title:`Create your profile`,lead:`Your profile exists only on this phone - no online e-mail or password. You will sign in with a PIN.`,pinTitle:`Sign-in PIN`,pinText:`In the next step you will set a 6-digit PIN. You will use it to sign in and it also encrypts your data on the phone.`,nameLabel:`What should we call you?`,namePlaceholder:`Your name`,nameHint:`Optional. You will see it in the greeting on the home screen.`,pinAlready:`You already have a PIN. You can change it in Profile → Security.`},pin:{progress:`{n} of {total} digits entered`,keypad:`PIN keypad`,delete:`Delete digit`,prompt:{current:`Enter your current PIN`,new:`Choose a 6-digit PIN`,confirm:`Enter the PIN again to confirm`},title:{set:`Set your sign-in PIN`,change:`Change PIN`,disable:`Turn off PIN`},setLead:`You will use it to sign in and it also encrypts your data on the phone. If you forget it, the data cannot be recovered - we have no access to it.`,checking:`Checking…`,wrong:`Wrong PIN. Please try again.`,blocked:`Too many wrong attempts. Try again at {time}.`,weak:`This PIN is easy to guess, for example a date, a sequence or repeated digits. Please choose another one.`,mismatch:`The PINs don't match. Please choose your PIN again.`,saving:`Encrypting your data…`,enabled:`PIN set, your data is encrypted`,changed:`PIN changed`,disabled:`PIN turned off`,blockedSeconds:`Too many wrong attempts. Try again in {n} s.`,deviceError:`Your PIN couldn't be checked right now. Please try again.`,keystoreError:`Your phone couldn't store the PIN securely right now, so nothing has changed. Repeat the new PIN to try again.`,storageError:`The change couldn't be saved on your phone, so nothing has changed. Free up some space on your phone and try again.`,unlockError:`Signing in didn't work right now. Please try again.`},lock:{title:`Sign in`,lead:`Enter your PIN`,forgot:`Forgot your PIN?`,forgotTitle:`Forgotten PIN`,forgotText:`The PIN cannot be recovered - your data is encrypted only on this phone and we don't have the key. You can only delete it and start over.`,forgotConfirm:`Delete everything and start over`,moved:{title:`Your data comes from another phone`,text:`When the PIN is on, your data can only be opened on the phone where it was created. After a transfer to a new phone, it won't open even with the correct PIN.`,backup:`If you have a backup, start over and restore it after setup in Profile → Data backup. If you still have the old phone, create a backup there. Your data on it is unchanged.`,action:`Start over`,confirmTitle:`Start over?`,confirmText:`The data transferred from another phone will be deleted from this phone. You can then restore your entries from a backup.`,confirm:`Delete and start over`},biometric:`Use fingerprint`,biometricTitle:`Sign in to Vestie`,biometricCancel:`Enter PIN`,biometricPin:`Enter your PIN now. After that you can use your fingerprint again.`,biometricChanged:`The fingerprints on this phone have changed. Enter your PIN and turn fingerprint on again in Profile.`,biometricLockout:`Too many fingerprint attempts. Enter your PIN.`,biometricError:`Your fingerprint couldn't be used right now. Enter your PIN.`},security:{title:`Security`,pin:`Sign in with PIN`,pinOnHint:`Your data is encrypted on the phone and the app won't open it without the PIN.`,pinOnHintFingerprint:`Your data is encrypted on the phone and the app won't open it without the PIN or fingerprint.`,pinOffHint:`Without a PIN, anyone with your unlocked phone can open the app.`,changePin:`Change PIN`,autoLock:`Sign out automatically`,autoLockOptions:{m0:`Right after leaving the app`,m1:`After 1 minute`,m5:`After 5 minutes`,m15:`After 15 minutes`},biometrics:`Unlock with face or fingerprint`,biometricsHint:`Available in the mobile app.`,fingerprint:`Sign in with fingerprint`,fingerprintHint:`The PIN stays, and the app asks for it once a week. Anyone whose fingerprint is added on this phone can sign in.`,fingerprintOn:`Fingerprint turned on`,fingerprintOff:`Fingerprint turned off`,fingerprintNone:`First add a fingerprint in your phone settings.`,fingerprintError:`Fingerprint couldn't be turned on right now. Please try again.`},privacy:{deviceOnly:`Your entries are only on this phone`,deviceOnlyHint:`The app sends no health entries anywhere and we have no access to the entries in the app.`,export:`Export my data`,exportHint:`A readable JSON file with all your entries, for example to move them elsewhere. It is not encrypted.`,exportDone:`Your data file is ready`,consent:`Consent to data processing`,consentGiven:`Given on {date}`,withdraw:`Withdraw consent`,withdrawTitle:`Withdraw consent?`,withdrawText:`Without consent the app cannot keep your health data. Withdrawing will permanently delete all data on this phone. Backups and exports you saved elsewhere and permissions in your phone's settings remain.`,withdrawConfirm:`Withdraw and delete data`,backupFirst:`Make a backup first`,plusNotCancelled:`This does not cancel your Vestie+ subscription. If you no longer want it, cancel it in {store}, otherwise it will keep renewing.`,exportFailed:`The file could not be created. Please try again.`,importTitle:`Restore data from this file?`,importText:`All records on this phone will be replaced by the records in the file. Your subscription and PIN stay the same.`,importConfirm:`Restore`,importDone:`Your data has been restored`},backup:{title:`Data backup`,profileHint:`A password-protected file you can restore your entries from, for example on a new phone.`,lead:`The app has no server; your entries exist only on this phone. Save a backup somewhere else, such as Google Drive or a computer. If you change or lose your phone, you can restore all your entries from it. If your PIN is on, a direct transfer to a new Android phone isn't enough; your entries will only open there from a backup.`,leadIos:`The app has no server; your entries exist only on this phone. Save a backup somewhere else, such as iCloud Drive or a computer. If you change or lose your phone, you can restore all your entries from it. iPhone backups and transfers to a new iPhone don't include the app's entries; only this backup carries them over.`,lastAt:`Last backup: {date}`,never:`You haven't created a backup yet.`,createTitle:`Create a backup`,password:`Backup password`,passwordHint:`At least {n} characters. Three or four unrelated words are easiest to remember. Don't use your PIN or a password you use elsewhere.`,passwordRepeat:`Repeat the password`,passwordWarning:`Remember the password or write it down somewhere safe. Without it the backup can't be opened or restored, and nobody can recover it for you.`,create:`Create backup`,creating:`Creating the backup…`,created:`The backup is ready. Save it somewhere other than this phone.`,failed:`The backup couldn't be created. Please try again.`,fileName:`backup`,restoreTitle:`Restore from a backup`,restore:`Choose a backup file`,restoreHint:`For example on a new phone. The entries on this phone will be replaced with the ones from the backup.`,restoreLead:`The backup is encrypted. Enter the password you chose for it.`,restoreLeadDate:`The backup from {date} is encrypted. Enter the password you chose for it.`,restoreSubmit:`Restore`,reminderTitle:`Reminder`,reminder:`Remind me to back up`,reminderHint:`Once a month, a short reminder appears on the Today screen.`,privacy:`The backup is never sent anywhere on its own. You decide where to save it. It is encrypted with a password only you know.`,errors:{tooShort:`The password must have at least {n} characters.`,mismatch:`The passwords don't match.`,passwordRequired:`Enter the backup password.`,wrongPassword:`Wrong password or a damaged file.`,invalidFile:`This file can't be read. Choose a backup or an export from the app.`,newerVersion:`This backup is from a newer version of the app. Update the app and restore it again.`,weak:`This password is easy to guess, for example a common word, a year, a sequence or a repetition. Try three or four unrelated words.`,tooLarge:`This file is too large to be a backup from the app. Choose a backup or an export from the app.`},card:{title:`Back up your entries`,textNever:`Your entries exist only on this phone. If you lose or change it, you'll lose them without a backup.`,textOld:`Your last backup is from {date}. Create a new one to keep your newer entries safe too.`,action:`Create backup`,later:`Not now`},cloudWarning:`If you save the backup to Google Drive or send it by email, only this password protects it. Anyone who gets the file can try to guess it as many times as they like.`,cloudWarningIos:`If you save the backup to iCloud Drive or send it by email, only this password protects it. Anyone who gets the file can try to guess it as many times as they like.`},plural:{entries:{one:`{n} entry`,other:`{n} entries`},times:{other:`{n}×`},days:{one:`{n} day`,other:`{n} days`},weeks:{one:`{n} week`,other:`{n} weeks`},months:{one:`{n} month`,other:`{n} months`},years:{one:`{n} year`,other:`{n} years`},episodes:{one:`{n} episode`,other:`{n} episodes`},hardDays:{one:`{n} harder day`,other:`{n} harder days`}},community:{title:`Community & support`,lead:`You don't have to face it alone. In our community we share our own experiences, support each other and recommend specialists.`,facebook:`Facebook group`,facebookHint:`Experiences, questions and mutual support`,instagram:`Instagram`,instagramHint:`@vestibularnamigrena`,discord:`Discord`,discordHint:`Real-time conversations with the community`,webTitle:`Articles on our website`,webText:`About the diagnosis, treatment and living with vestibular migraine (in Slovak).`,webUrl:`www.vestibularnamigrena.sk`,external:`(opens outside the app)`,note:`Experiences and recommendations from the community don't replace a doctor's examination and advice.`,soon:`Coming soon`},episodeTypes:{vestibular:`Vestibular episode`,migraine_headache:`Migraine with headache`,migraine_no_headache:`Migraine without headache`,other:`Other`,unsure:`I don't know`},relief:{rest:`Rest`,sleep:`Sleep`,dark_room:`Resting in a dark room`,hydration:`Drinking water`,relaxation:`Relaxation or meditation`,cold_compress:`Cold compress`,warm_compress:`Warm compress`,shower:`Shower`,food:`Food`,other:`Other`},impact:{work_study:`Work or study`,sleep:`Sleep`,daily_activities:`Everyday activities`,social:`Contact with family and friends`,movement:`Movement and physical activity`,rest:`Rest and relaxation`,other:`Other`,none:`The episode didn't limit me much`},episodeFlow:{typeTitle:`What kind of episode was it?`,typeLead:`Every detail is optional. Skip what you don't know and add it later.`,intensity:`Overall intensity`,symptomsTitle:`Which symptoms appeared?`,symptomsLead:`Choose one or more. You'll rate each one in the next step.`,date:`Date`,time:`Time`,triggersTitle:`What might have triggered it?`,triggersLead:`Choose everything that applies. These are possible links, not confirmed causes. You can choose more than one.`,customTrigger:`Custom trigger`,customTriggerPlaceholder:`What was it?`,medsTitle:`Did you take any medication during the episode?`,medsLead:`Tick the medication and when you took it. It will also be saved in Treatment.`,medsLogged:`Already logged during the episode`,medsNone:`You haven't added any medication yet.`,addMed:`Add medication`,medsWhen:`When you took it`,medsOutside:`The time must be during the episode.`,helped:`Did it help?`,reliefTitle:`What brought you relief?`,summaryTitle:`Episode summary`,summaryLead:`Check what you filled in. You can edit any part.`,summaryMissing:`You can still add`,save:`Save episode`,saved:`The episode was saved`,edit:`Edit`,sections:{type:`Type`,intensity:`Intensity`,time:`Time`,symptoms:`Symptoms`,triggers:`Possible triggers`,meds:`Medication`,helped:`Did it help?`,relief:`Relief`,impact:`Limitations`},reliefLead:`You can choose more than one.`,reliefOther:`What else helped?`,reliefOtherPlaceholder:`Describe what it was`,impactTitle:`How did the episode limit you?`,impactLead:`Which areas of everyday life did it affect?`,impactOther:`What else did the episode affect?`,impactOtherPlaceholder:`Describe what it was`},symptomInfo:{open:`What does {name} mean?`,close:`Got it`,dizziness:`A feeling of lightheadedness, unsteadiness or loss of balance. You may feel your head is spinning, feel faint or feel unsure when standing or walking.`,vertigo:`A false sense of movement even though you aren't moving. You may feel that you are spinning, that the room is turning or that your surroundings are moving.`,brain_fog:`A state in which it is hard to concentrate, think clearly or process information. Your thinking may feel slower, words may be harder to find or your thoughts harder to follow.`,visual_sensitivity:`Increased sensitivity to visual stimuli. Moving images, busy environments, patterns, crowds or screens can trigger dizziness, nausea or disorientation.`,tinnitus:`Hearing a sound in one or both ears even though there is no real source of sound around you. It may be ringing, humming, buzzing or hissing.`,rocking:`A feeling as if your body or surroundings are gently rocking, swaying from side to side or moving back and forth, like on a boat.`,floating:`A feeling as if you are floating, without firm contact with the ground.`,unsteadiness:`A feeling of unsteadiness when standing or walking, as if you are losing your balance, drifting to the sides or need support to move.`},quickIntake:{title:`Which medication did you take?`,lead:`Choose a medication. Next you'll enter the time and whether it helped.`,add:`Add a new medication`,empty:`You haven't added any medication yet. Add one and then log taking it.`},plus:JSON.parse(`{"name":"Vestie+","lockedLabel":"Part of Vestie+","tryChip":"Try it","demoChip":"Sample","features":{"weather":{"title":"Weather and pressure","text":"Weather and atmospheric pressure are recorded automatically based on your location."},"forecast":{"title":"Weather alerts","text":"Alerts you in advance about forecast larger changes in atmospheric pressure, temperature or humidity."},"finder":{"title":"Pattern finder","text":"Compares days with and without symptoms and shows possible patterns."},"stats":{"title":"Advanced statistics","text":"Follow long-term trends, when episodes occur and an overview of medication use by month."},"health":{"title":"Health apps connection","text":"Automatic recording of sleep, steps and workouts through Health Connect, including data from supported watches.","textIos":"Automatic recording of sleep, steps and workouts through Apple Health, including data from supported watches."},"report":{"title":"Extended report for your doctor","text":"An extended report with weather, atmospheric pressure, physical activity and possible patterns."}},"periods":{"d90":"90 days","d180":"6 months","d365":"12 months"},"plans":{"yearly":{"name":"Yearly","per":"per year","hint":"Works out at {monthly} a month, {trial} free","hintNoTrial":"Works out at {monthly} a month","badge":"Save {percent}%","cta":"Try {trial} free","ctaNoTrial":"Subscribe for {price} a year","terms":"{trial} free, then {price} a year. The subscription renews automatically. Cancel it in {store} before the trial ends and you pay nothing.","termsNoTrial":"{price} a year. The subscription renews automatically until you cancel it in {store}."},"monthly":{"name":"Monthly","per":"per month","hint":"{trial} free, cancel any time","hintNoTrial":"Cancel any time","cta":"Try {trial} free","ctaNoTrial":"Subscribe for {price} a month","terms":"{trial} free, then {price} a month. The subscription renews automatically. Cancel it in {store} before the trial ends and you pay nothing.","termsNoTrial":"{price} a month. The subscription renews automatically until you cancel it in {store}."}},"paywall":{"title":"A clearer overview with extended tracking","lead":"Vestie+ brings you weather and pressure tracking, alerts about weather changes and a comparison that shows possible patterns in your entries. The basic diary stays free.","choosePlan":"Choose your subscription","renewal":"Prices include VAT. {store} handles the payment. You can cancel the subscription at any time in {store} settings. Cancellation takes effect at the end of the paid period or the free trial, and you keep Vestie+ until then.","withdrawal":"You can withdraw from the contract without giving a reason within 14 days of the start of the subscription, even if it starts with a free trial, and we will refund the full amount. You can withdraw from the app (Vestie+ → Withdraw from the contract here) with a form on our website. Details are in the terms of use.","acceptTerms":"By continuing, you accept the {terms}.","acceptTermsLink":"terms of use","loadingPrices":"Loading prices…","pricesFailed":"Prices could not be loaded. Check your internet connection and try again.","retryPrices":"Try again","restored":"You already have a subscription. Vestie+ is on again.","freeTitle":"The basic diary stays free","freeText":"Symptom and episode entries, calendar, insights, medications, sleep and the doctor's report. When a subscription ends, your entries stay yours.","demoNote":"Nothing is charged in this preview.","restore":"Restore purchase","redeem":"I have a promo code","disclaimer":"Vestie+ is not a medical device. It does not provide a diagnosis or treatment and does not replace seeing a doctor.","notNow":"Not now","nativeOnly":"Purchases will be available in the mobile app.","nothingToRestore":"We found no purchase to restore.","purchaseFailed":"The purchase did not go through. Please try again later.","purchasePending":"The payment is still processing. Vestie+ turns on once the store confirms it.","provider":"Provider: IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, Slovakia, company ID 47321547, support@vestibularnamigrena.sk.","verifyNeeded":"{store} hasn't confirmed your Vestie+ for a while. Connect to the internet and tap Restore purchase. Your entries stay safe."},"redeem":{"title":"Promo code","single":"Enter a single-use code in {store}: tap the button below, enter the code and confirm. When you come back to the app, Vestie+ turns on by itself.","promo":"Enter a promotion code, for example from the community, when you subscribe: choose a plan, continue to the purchase, and in the {store} window tap the payment method and then Redeem code.","trial":"Even with a code, it is a free trial after which the subscription renews and is charged. {store} shows you its length before you confirm.","open":"Open {store}","preview":"Codes cannot be redeemed in this preview. In the app, {store} opens."},"manage":{"title":"Your Vestie+","lead":"Everything in one place. You can turn any feature on or off at any time.","welcomeTitle":"Welcome to Vestie+","welcomeLead":"Turn on weather and pressure first. You will find the other features in the list.","features":"Features","subscription":"Subscription","trialUntil":"Free trial until {date}","since":"Active since {date}","cancel":"Cancel subscription","cancelHint":"Your entries stay on your phone.","cancelTitle":"Cancel Vestie+?","cancelText":"Vestie+ features will be locked. All your entries, including recorded weather and pressure, stay with you.","cancelConfirm":"Cancel subscription","cancelled":"Vestie+ is cancelled","toToday":"Continue to Home","enableWeather":"Turn on weather and pressure","manageStore":"Manage in Google Play","manageStoreIos":"Manage in the App Store","manageStoreHint":"Change or cancel your subscription here. Your records stay on your phone."},"change":{"row":"Switch to the yearly plan","rowHint":"{price} per year, works out at {monthly} a month","rowHintNoPrice":"The yearly plan costs less","title":"Switch to the yearly plan?","price":"The yearly plan for {price} per year starts right away. It then renews once a year until you cancel it.","noPrice":"The yearly plan starts right away. {store} shows you the price before you confirm. It then renews once a year until you cancel it.","billing":"You pay for it on the day your monthly plan would otherwise be charged, so you never pay twice. If your free trial is still running, you keep it.","billingIos":"The App Store charges the yearly plan right away and refunds the unused part of your monthly plan. It shows you the exact amount before you confirm.","confirm":"You confirm the change in the {store} window. The app then shows you the confirmation of the yearly plan with the withdrawal period.","continue":"Continue","done":"You now have the yearly plan","failed":"The plan could not be changed. Please try again.","ended":"Your subscription has already ended. You can choose a plan again."},"withdraw":{"row":"Withdraw from the contract here","rowHint":"No reason needed until {date}. We refund the full amount.","rowHintIos":"No reason needed until {date}. Apple refunds the full amount.","rowHintTrial":"No reason needed until {date}. During the trial you pay nothing.","rowHintTrialIos":"No reason needed until {date}. During the trial, just cancel the subscription.","title":"Withdrawal from the contract","lead":"You can withdraw from the Vestie+ subscription contract without giving a reason until {date}. You send the withdrawal with a form on our website, which opens in your browser.","leadLate":"The 14-day period for withdrawing without giving a reason has passed. If you believe you are entitled to withdraw for another reason, you can use the form or write to us.","note":"The app sends and stores nothing in the process. You can also withdraw by emailing {address} or with the model form in the terms of use. The form is also at vestibularnamigrena.sk/vestie/odstupenie, in case you no longer have the app.","demoNote":"In this preview the form does not open and nothing is sent.","stepForm":"In the form, enter your name and email. We fill in the order number for you if the app knows it.","stepFormIos":"Fill in your name and email in the form. Add the order number from your Apple receipt only if you know it.","stepConfirm":"Confirm with the “Confirm withdrawal from the contract” button. Your notice is sent immediately and you receive a confirmation with the date and time by email.","stepAfter":"We refund the full amount through Google Play within 14 days and Vestie+ is switched off. Your entries stay on your phone.","stepAfterIos":"Only Apple can refund App Store purchases. Ask for a refund of the full amount with the button below (reportaproblem.apple.com). Once Apple refunds you, Vestie+ is switched off and your entries stay on your phone.","stepAfterTrial":"You are in the free trial, so we cancel the subscription and you pay nothing. Vestie+ is then switched off and your entries stay on your phone.","stepAfterTrialIos":"You are in the free trial: cancel the subscription in the App Store with the button below and you pay nothing. You keep Vestie+ until the trial ends and your entries stay on your phone.","openForm":"Continue to the form","openFailed":"The form could not be opened. Write to us at {address}.","appleRefund":"Refund through Apple","appleFailed":"The Apple page could not be opened. Open reportaproblem.apple.com in your browser."},"confirmation":{"row":"Subscription confirmation","rowHint":"Main terms and withdrawal period","title":"Subscription confirmation","lead":"The main terms of your Vestie+ contract. The app stored this confirmation as it read on the day it was created and no longer changes it. Also save it to a file, so you still have it if you uninstall the app.","plan":"Subscription","price":"Price","priceUnknown":"As in your {store} receipt","started":"Start","trialEnd":"Free trial until","order":"Order number","withdrawUntil":"Withdrawal possible until","providerTitle":"Provider","providerText":"IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, Slovakia, company ID 47321547, tax ID 2023812813, VAT ID SK2023812813 (registered under Section 7a of the Slovak VAT Act, not a VAT payer), registered in the Commercial Register of the Municipal Court Bratislava III, section Sro, file no. 90506/B. Contact: {email}, phone +421 902 811 486.","renewalTitle":"Renewal and cancellation","renewalText":"Prices include VAT. The subscription renews and is charged automatically at the end of each period until you cancel it. If it starts with a free trial, the first payment is taken only after the trial ends, and if you cancel earlier, you pay nothing. You can cancel at any time in the subscription settings in {store} (Vestie+ → {manage}). You then keep Vestie+ until the end of the paid period or the free trial.","withdrawalTitle":"Withdrawal from the contract","withdrawalText":"You may withdraw from the contract without giving a reason until {date}, that is, within 14 days of the start of the subscription, including the free trial. You can withdraw with the form at vestibularnamigrena.sk/vestie/odstupenie (from the app under Vestie+ → {row}), by emailing {email}, or with the model form below. If you withdraw during the free trial, we will cancel the subscription and you will pay nothing. If a payment has already been made, we will refund the full amount through {store} no later than 14 days after we receive your notice. We do not deduct anything for the days you used Vestie+.","withdrawalTextIos":"You may withdraw from the contract without giving a reason until {date}, that is, within 14 days of the start of the subscription, including the free trial. You can withdraw with the form at vestibularnamigrena.sk/vestie/odstupenie (from the app under Vestie+ → {row}), by emailing {email}, or with the model form below. Payments in the App Store are handled by Apple, which alone can cancel the subscription and refund money. If you withdraw during the free trial, cancel the subscription in the App Store and you will pay nothing. If a payment has already been made, ask Apple for a refund of the full amount at reportaproblem.apple.com. If Apple does not refund it, write to us and we will refund it ourselves.","termsText":"The contract is governed by the terms of use, version {version}. Their full text as of the day the confirmation was created is part of the saved confirmation.","termsOpen":"Open the terms of use","save":"Save confirmation","saved":"Confirmation saved","saveFailed":"The confirmation could not be saved. Please try again.","fileName":"plus-confirmation","created":"Created {time}","demoNote":"In this preview, the subscription is only a demo and nothing is charged.","snapshotNote":"Text stored {time}"},"charts":{"legend":"Chart legend","showTable":"Show as a table"},"weather":{"hpa":"{value} hPa","temps":"{min} to {max} °C","changeShort":"{value} from the day before","conditions":{"clear":"Clear","partly":"Partly cloudy","cloudy":"Cloudy","fog":"Fog","rain":"Rain","snow":"Snow","storm":"Storm"},"offLead":"The app will record the weather and atmospheric pressure every day so you have them alongside your entries and can compare them.","factRecord":"From the moment you turn this on, pressure, temperature, humidity and weather are recorded for each day. Recorded days stay on your phone. Days before that are not filled in.","factLocation":"Each update sends OpenWeather Ltd. (United Kingdom) your location, rounded to about 10 km. Technically it also sees your IP address and your phone model and system version.","factHealth":"None of your entries are ever sent.","factOff":"You can turn this off at any time.","enable":"Allow location and turn on","today":"Today","condition":"Weather","temperature":"Temperature","humidity":"Humidity","humidityValue":"Humidity {value}%","forecastWord":"forecast","estimateWord":"estimate","episodeWord":"episode","chartTitle":"Pressure over time","rangeDays":"{n} days","chartLabel":"Chart of barometric pressure over the last {n} days and the forecast for the coming days. Dots mark days with an episode.","legendPressure":"Pressure","legendForecast":"Forecast","legendEpisode":"Day with an episode","colDay":"Day","colPressure":"Pressure","colChange":"Change","colEpisode":"Episode","forecastTitle":"Forecast for the coming days","linkTitle":"Pressure and your entries","linkText":"In the pattern finder you can compare pressure with your own entries.","openFinder":"Open pattern finder","myLocation":"For your location","noData":"There is no weather data for today yet.","settings":"Settings","updateLocation":"Update now","turnOff":"Turn off weather and pressure","turnOffHint":"Recorded days will stay.","turnOffTitle":"Turn off weather and pressure?","turnOffText":"The app will stop checking the weather and forget your location. Days already recorded will stay.","attribution":"Weather data provided by OpenWeather","disclaimer":"Data comes from weather models for your approximate location and forecasts can differ from reality. Days when you didn't open the app are an estimate from the latest forecast. A link with weather is not proof of a cause.","loading":"Checking the weather…","enabled":"Weather and pressure are on","errors":{"denied":"This won't work without location access. Allow it in your phone or browser settings.","unavailable":"We couldn't find your location. Please try again.","network":"We couldn't load the weather. Check your internet connection.","setup":"Weather isn't set up in this version yet. Please try again later."},"episodeDay":"Weather and activity that day","updated":"Updated {time}. Data refreshes by itself.","stale":"No connection. The latest data is from {time}.","bands":{"low":"Low pressure","normal":"Normal pressure","high":"Higher pressure","veryHigh":"Very high pressure"},"bandRanges":{"low":"below 1000 hPa","normal":"1000 to 1020 hPa","high":"1021 to 1029 hPa","veryHigh":"1030 hPa and above"},"bandTitle":"What the pressure values mean","bandNow":"now","bandNote":"The values are a rough guide. Pressure is converted to sea level, the same as in weather forecasts, so it can be compared at higher altitudes too. Besides the value itself, the app shows the change from the previous day, and the pattern finder compares days when pressure changed by 6 hPa or more."},"health":{"connected":"Connected","notConnected":"Not connected","stepsValue":"{value} steps","lead":"Sleep, steps and workouts can be read directly from your phone through Health Connect. Watches such as Garmin, Samsung or Fitbit write there too.","leadIos":"Sleep, steps and workouts can be read directly from your phone through Apple Health. Watches such as Apple Watch or Garmin write there too.","providers":{"apple_health":"Apple Health","health_connect":"Health Connect"},"typesTitle":"What to read","types":{"sleep":"Sleep","steps":"Steps","workouts":"Workouts"},"privacy":"Data is only read onto this phone and is not sent anywhere. Sleep you entered by hand is not overwritten.","lastSync":"Last read {time}","stepsToday":"Steps today","sleepToday":"Sleep last night","stepsWeek":"Steps over the last 7 days","sleepWeek":"Sleep over the last 7 nights (hours)","noValue":"no entry","disconnect":"Disconnect","disconnectTitle":"Disconnect the health app?","disconnectText":"The app will stop reading new data. What has already been read stays in your entries.","revokeHint":{"health_connect":"The app will also revoke its read access in Health Connect.","apple_health":"You can revoke read access in the Health app under Sharing."},"disconnectedToast":"Disconnected","openSettings":"Settings","connectedToast":"Connected","connectTo":{"apple_health":"Connect to Apple Health","health_connect":"Connect to Health Connect"},"browserOnly":"A web browser cannot access this data. The connection only works in the mobile app, where data is read automatically once you allow it. So this preview shows nothing here rather than made-up numbers.","errors":{"denied":"Data can't be read without permission. Allow it in your phone settings.","unavailable":"The health app isn't available on this phone. On Android, install Health Connect."},"typesHint":"For workouts, only the type and duration are read, for example cycling, hockey or strength training. Walking counts in steps.","workouts":{"cycling":"Cycling","running":"Running","walking":"Walking","hiking":"Hiking","swimming":"Swimming","strength":"Strength training","hockey":"Hockey","soccer":"Football","basketball":"Basketball","volleyball":"Volleyball","teamSport":"Team sport","tennis":"Tennis","racket":"Racket sport","yoga":"Yoga and stretching","dance":"Dance","skiing":"Skiing","skating":"Skating","climbing":"Climbing","rowing":"Rowing","cardio":"Cardio","combat":"Combat sports","other":"Other activity"},"workoutsWeek":"Workouts in the last 7 days","workoutsNone":"No workouts in the last 7 days."},"finder":{"ofDays":"{a} of {b}","percent":"{n}%","factors":{"pressure_drop":"Day with a pressure drop of 6 hPa or more","pressure_rise":"Day with a pressure rise of 6 hPa or more","humid":"Day with high humidity (85% or more)","temp_swing":"Day with a temperature change of 8 °C or more","short_sleep":"Night shorter than 6 hours","poor_sleep":"Night with poor sleep quality","high_steps":"Day with 12,000 steps or more","low_steps":"Day with fewer than 3,000 steps","period":"Days around your period","workout":"Day with a workout of 30 min or more"},"strength":{"strong":"Clearer difference","possible":"Possible pattern","none":"No clear difference","few":"Not enough data"},"fewFactor":"This has happened {n} times so far, which is too few to compare.","after":"Harder day that day or the next","otherDays":"On other days","lead":"The app compares how often a harder day came on the day a factor appeared or the day after, and how often when it did not appear. A harder day is a day with an episode or a symptom of intensity {intensity} or more.","summary":"In this period that's {hard} out of {days} in total.","notEnough":"So far you have {days} and {hard} recorded. Comparing needs at least 30 days and 5 harder days.","moreTitle":"What else to compare","more":{"weather":"Turn them on and we'll also compare pressure, humidity and temperature.","health":"Connect it and we'll also compare steps."},"loggedTitle":"What you marked during episodes","loggedLead":"You only record these possible triggers during episodes, so they can't be compared with days without symptoms. We only show how many times you marked them.","howTitle":"How we calculate this","howText":"For each factor we check whether a harder day came on the same day or the next day (for steps, only the next day). A day with no entries counts as a day without symptoms. If sleep or pressure data is missing for a day, we leave that day out when comparing sleep or pressure. We only show a difference once it is large enough and there are enough days to compare. Even then it may be chance, especially when labelled “Possible pattern”.","disclaimer":"A possible pattern is not proof of a cause. Results can change as you add entries. If you want to change anything about your treatment, talk to your doctor.","moreRecords":"The more days you record, the more days there are to compare. Treat the results as a rough guide, especially while you have only a few entries."},"forecast":{"today":"Today","tomorrow":"Tomorrow","signals":{"pressure_drop":"A pressure drop of {amount} hPa is forecast.","pressure_rise":"A pressure rise of {amount} hPa is forecast.","humid":"High humidity is forecast ({amount}%).","temp_swing":"A temperature change of {amount} °C is forecast."},"levels":{"change":"Notable change forecast","calm":"No major changes"},"cardTitle":"Weather change · {day}","factWeather":"Follow the forecast of atmospheric pressure, humidity and temperature for the coming days.","factRecords":"Choose which changes the app should alert you about. Pressure drop is preselected and you can change the selection at any time.","factNotify":"You get the alert in the evening before the day the chosen change is forecast for.","factOff":"You can turn the alerts off at any time if they do not suit you.","offLead":"The app alerts you in advance about notable weather changes expected the next day. You choose which changes you want to be alerted about.","disclaimer":"The alerts only report the weather forecast from meteorological models for your approximate location, and reality may differ. They say nothing about how you will feel and are not health advice. Don't change medication or treatment because of them.","enable":"Turn on weather alerts","calmText":"None of the changes we follow are forecast.","lead":"Notable weather changes for today and the next three days.","weatherOff":"Turn on weather and pressure","weatherOffHint":"Alerts need the weather forecast.","notifyTitle":"Notifications","notify":"Alert me ahead of time","notifyHint":"The evening before a day with a chosen change. Based on the forecast from when you last opened the app.","notifyTime":"When to alert me","previewLabel":"This is how the notification will look on your phone:","disable":"Turn off weather alerts","staleForecast":"The forecast is more than a day old, so we're not alerting from it right now. Check your internet connection.","nothingToNotify":"The current forecast gives nothing to alert you about right now.","alertsTitle":"What to alert me about","alerts":{"pressure_drop":"Pressure drop","pressure_rise":"Pressure rise","humid":"High humidity","temp_swing":"Sharp temperature change"},"alertsNone":"Choose at least one change, otherwise the app won't alert you about anything."},"stats":{"empty":"Statistics are built from your entries. Once you have recorded symptoms or episodes, you'll see them here.","noCompare":"no comparison","same":"same as before","less":"{value} less","more":"{value} more","compareTitle":"Compared with the previous period","compareLead":"The last {days} compared with the same length of time before.","symptomDaysValue":"days with symptoms: {n}","trendTitle":"Days with symptoms by month","trendLabel":"Column chart of the number of days with symptoms over the last 12 months.","colMonth":"Month","rhythmTitle":"When episodes start","rhythmLead":"{n} in total, by day of the week and part of the day.","parts":{"morning":"Morn.","afternoon":"Aft.","evening":"Eve.","night":"Night"},"cycleStart":"First day of your period","cycleOffset":"Day {n} from the start","cycleTitle":"Episodes around your period","cycleLead":"From {n} recorded periods. The app does not predict your next period.","colCycleDay":"Day","reliefTitle":"What you most often recorded as relief","impactTitle":"What episodes limited most often","medTitle":"Medication use by month","medLead":"How many times you logged each medication in each month of the chosen period.","medSince":"Taking since {date}","medDisclaimer":"This is only an overview of your records, not an assessment of the medication. Make treatment decisions with your doctor.","medTotal":"{count} in total, last on {date}","colCount":"Count"}}`),failure:{title:`This screen couldn't be shown`,text:`Your entries are still saved. Try again. If that doesn't help, create a backup or restore your data from a backup.`,retry:`Try again`,backup:`Backup and restore`,home:`Go to Home`},notifications:{channelReminders:`Daily reminder`,channelForecast:`Weather changes`,reminderBody:`How are you today? Note down how you feel.`,denied:`Your phone did not allow notifications. You can turn them on in the phone settings.`},about:{title:`About`,row:`About and licences`,appVersion:`Version {version}`,publisherTitle:`Who publishes the app`,publisherText:`Vestie is published by IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, Slovakia, company ID 47321547, tax ID 2023812813, VAT ID SK2023812813 (registered under Section 7a of the Slovak VAT Act, not a VAT payer), registered in the Commercial Register of the Municipal Court Bratislava III, section Sro, file no. 90506/B.
Support and questions about personal data: support@vestibularnamigrena.sk, phone +421 902 811 486.`,medicalTitle:`The app is not a medical device`,medicalText:`Vestie is a personal diary. It does not diagnose, treat, cure or prevent any disease, does not recommend medications or dosages and does not replace a doctor. If you have sudden, severe or unusual symptoms, seek medical help or call 155 or 112.`,weatherTitle:`Weather data`,weatherText:`Weather and air pressure in Vestie+ are provided by OpenWeather (openweathermap.org).`,licensesTitle:`Open-source licences`,licensesText:`Vestie uses these libraries and fonts. Thank you to their authors.
DM Sans and DM Serif Display - © The DM Sans Project Authors, © Google Inc., SIL Open Font License 1.1 (openfontlicense.org)
Lucide - © Lucide Contributors, ISC licence (lucide.dev/license)
Capacitor and its plugins - © Ionic Team, MIT licence (github.com/ionic-team/capacitor)
Capacitor Health and Native Purchases - © Capgo, Martin Donadieu, MPL 2.0 licence, original source code at github.com/Cap-go, Vestie changes below (Modified source code)
GSAP - © GreenSock, standard no-charge licence (gsap.com/standard-license)
fontsource - © Fontsource Authors, MIT licence
The full licence texts are at the addresses given.`,source:{link:`Modified source code (MPL 2.0)`,title:`Modified source code`,lead:`The Capacitor Health and Native Purchases plugins by Capgo are licensed under the Mozilla Public License 2.0. Vestie changes a few lines in them. Here are these changes in full, as a diff against the original source code at github.com/Cap-go. The licence text is at mozilla.org/MPL/2.0.`,codeLabel:`Changes in {name}`,loading:`Loading.`,error:`The changes couldn't be loaded. Please try again.`}},pinConfirm:{title:`Confirm with your PIN`,export:`The export contains all your entries in readable form. Enter your PIN.`,backup:`The backup contains all your entries. Enter your PIN.`,restore:`Restoring replaces all entries on this phone. Enter your PIN.`,erase:`Deleting can't be undone. Enter your PIN.`,autoLock:`With a longer time, the app stays unlocked longer after you leave it. Enter your PIN.`,fingerprint:`Confirm turning on fingerprint with your PIN.`},damaged:{title:`Your data couldn't be opened`,text:`The entries stored on your phone can't be read right now. The app won't change or overwrite them.`,saveText:`Save them to a file so they aren't lost. Our support can help you with them.`,support:`If this keeps happening after you restart the app, write to us at {email}.`,save:`Save data to a file`,retry:`Try again`,fileName:`damaged-data`,saved:`The file is ready.`,saveError:`The file couldn't be saved. Please try again.`,movedText:`Your data is encrypted with a key that exists only on the phone where it was created. After a transfer to a new phone, it won't open.`,deviceTitle:`Your data can't be opened right now`,deviceText:`Your phone didn't provide the key your entries are encrypted with. Your entries stay on the phone and the app won't change them. Try again, or restart your phone.`},storageAlert:{text:`Your latest changes couldn't be saved on your phone. Free up some space and create a backup so your entries aren't lost.`,action:`Create a backup`},webPreview:{text:`This is a preview of the app in your browser. Data is stored only in this browser and isn't protected the way it is in the phone app, so don't enter real health data here.`},lockScreen:{title:`Episode`,since:`Ongoing since`,stop:`Stop`,started:`Episode started. You can add the details in Vestie.`,already:`An episode is already ongoing.`,stopped:`Episode ended.`,savedStart:`The episode started without unlocking is saved`,savedStop:`The episode ended without unlocking is saved`,setting:`Episode on the Lock Screen`,settingHint:`During an episode, shows the time and a Stop button. Anyone who looks at your phone will see it.`,howTo:`Start without unlocking`,howToHint:`You can also start an episode with the Action button, in Control Center or with a Lock Screen button. Add Start episode there in your iPhone settings.`}}},co=[`sk`,`cs`,`en`],lo={sk:`sk-SK`,cs:`cs-CZ`,en:`en-GB`},uo=`sk`;function fo(e){uo=so[e]?e:`sk`,document.documentElement.lang=uo}var po=()=>lo[uo];function mo(e,t){return t.split(`.`).reduce((e,t)=>e?.[t],e)}function ho(e,t){return t?e.replace(/\{(\w+)\}/g,(e,n)=>t[n]??``):e}function go(e,t,n){let r=mo(so[e],t)??mo(so.sk,t);return typeof r==`string`?ho(r,n):(console.warn(`[i18n] Chýba preklad: ${t}`),t)}var z=(e,t)=>go(uo,e,t);function B(e,t){let n=new Intl.PluralRules(po()).select(t),r=mo(so[uo],e)??{};return ho(r[n]??r.other??e,{n:t})}function _o(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function vo(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var yo={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},bo={duration:.5,overwrite:!1,delay:0},xo,So,V,Co=1e8,H=1/Co,wo=Math.PI*2,To=wo/4,Eo=0,Do=Math.sqrt,Oo=Math.cos,ko=Math.sin,Ao=function(e){return typeof e==`string`},jo=function(e){return typeof e==`function`},Mo=function(e){return typeof e==`number`},No=function(e){return e===void 0},Po=function(e){return typeof e==`object`},Fo=function(e){return e!==!1},Io=function(){return typeof window<`u`},Lo=function(e){return jo(e)||Ao(e)},Ro=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},zo=Array.isArray,Bo=/random\([^)]+\)/g,Vo=/,\s*/g,Ho=/(?:-?\.?\d|\.)+/gi,Uo=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Wo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Go=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Ko=/[+-]=-?[.\d]+/,qo=/[^,'"\[\]\s]+/gi,Jo=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,U,Yo,Xo,Zo,Qo={},$o={},es,ts=function(e){return($o=Ns(e,Qo))&&Xl},ns=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},rs=function(e,t){return!t&&console.warn(e)},is=function(e,t){return e&&(Qo[e]=t)&&$o&&($o[e]=t)||Qo},as=function(){return 0},os={suppressEvents:!0,isStart:!0,kill:!1},ss={suppressEvents:!0,kill:!1},cs={suppressEvents:!0},ls={},us=[],ds={},fs,ps={},ms={},hs=30,gs=[],_s=``,vs=function(e){var t=e[0],n,r;if(Po(t)||jo(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=gs.length;r--&&!gs[r].targetTest(t););n=gs[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new ol(e[r],n)))||e.splice(r,1);return e},ys=function(e){return e._gsap||vs(gc(e))[0]._gsap},bs=function(e,t,n){return(n=e[t])&&jo(n)?e[t]():No(n)&&e.getAttribute&&e.getAttribute(t)||n},xs=function(e,t){return(e=e.split(`,`)).forEach(t)||e},Ss=function(e){return Math.round(e*1e5)/1e5||0},Cs=function(e){return Math.round(e*1e7)/1e7||0},ws=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},Ts=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Es=function(){var e=us.length,t=us.slice(0),n,r;for(ds={},us.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Ds=function(e){return!!(e._initted||e._startAt||e.add)},Os=function(e,t,n,r){us.length&&!So&&Es(),e.render(t,n,r||!!(So&&t<0&&Ds(e))),us.length&&!So&&Es()},ks=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(qo).length<2?t:Ao(e)?e.trim():e},As=function(e){return e},js=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Ms=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},Ns=function(e,t){for(var n in t)e[n]=t[n];return e},Ps=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=Po(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},Fs=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Is=function(e){var t=e.parent||U,n=e.keyframes?Ms(zo(e.keyframes)):js;if(Fo(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Ls=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Rs=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},zs=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},Bs=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Vs=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Hs=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Us=function(e,t,n,r){return e._startAt&&(So?e._startAt.revert(ss):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},Ws=function e(t){return!t||t._ts&&e(t.parent)},Gs=function(e){return e._repeat?Ks(e._tTime,e=e.duration()+e._rDelay)*e:0},Ks=function(e,t){var n=Math.floor(e=Cs(e/t));return e&&n===e?n-1:n},qs=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Js=function(e){return e._end=Cs(e._start+(e._tDur/Math.abs(e._ts||e._rts||H)||0))},Ys=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Cs(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Js(e),n._dirty||Vs(n,e)),e},Xs=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=qs(e.rawTime(),t),(!t._dur||uc(0,t.totalDuration(),n)-t._tTime>H)&&t.render(n,!0)),Vs(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-H}},Zs=function(e,t,n,r){return t.parent&&Bs(t),t._start=Cs((Mo(n)?n:n||e!==U?sc(e,n,t):e._time)+t._delay),t._end=Cs(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Rs(e,t,`_first`,`_last`,e._sort?`_start`:0),tc(t)||(e._recent=t),r||Xs(e,t),e._ts<0&&Ys(e,e._tTime),e},Qs=function(e,t){return(Qo.ScrollTrigger||ns(`scrollTrigger`,t))&&Qo.ScrollTrigger.create(t,e)},$s=function(e,t,n,r,i){if(hl(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!So&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&fs!==qc.frame)return us.push(e),e._lazy=[i,r],1},ec=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},tc=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},nc=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&ec(e)&&(e._initted||!tc(e))||(e._ts<0||e._dp._ts<0)&&!tc(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=uc(0,e._tDur,t),l=Ks(s,o),e._yoyo&&l&1&&(a=1-a),l!==Ks(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||So||r||e._zTime===H||!t&&e._zTime){if(!e._initted&&$s(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?H:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Us(e,t,n,!0),e._onUpdate&&!n&&Nc(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&Nc(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Bs(e,1),!n&&!So&&(Nc(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},rc=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},ic=function(e,t,n,r){var i=e._repeat,a=Cs(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:Cs(a*(i+1)+e._rDelay*i):a,o>0&&!r&&Ys(e,e._tTime=e._tDur*o),e.parent&&Js(e),n||Vs(e.parent,e),e},ac=function(e){return e instanceof cl?Vs(e):ic(e,e._dur)},oc={_start:0,endTime:as,totalDuration:as},sc=function e(t,n,r){var i=t.labels,a=t._recent||oc,o=t.duration()>=Co?a.endTime(!1):t._dur,s,c,l;return Ao(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(zo(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},cc=function(e,t,n){var r=Mo(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=Fo(s.vars.inherit)&&s.parent;a.immediateRender=Fo(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new Sl(t[0],a,t[i+1])},lc=function(e,t){return e||e===0?t(e):t},uc=function(e,t,n){return n<e?e:n>t?t:n},dc=function(e,t){return!Ao(e)||!(t=Jo.exec(e))?``:t[1]},fc=function(e,t,n){return lc(n,function(n){return uc(e,t,n)})},pc=[].slice,mc=function(e,t){return e&&Po(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&Po(e[0]))&&!e.nodeType&&e!==Yo},hc=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return Ao(e)&&!t||mc(e,1)?(r=n).push.apply(r,gc(e)):n.push(e)})||n},gc=function(e,t,n){return V&&!t&&V.selector?V.selector(e):Ao(e)&&!n&&(Xo||!Jc())?pc.call((t||Zo).querySelectorAll(e),0):zo(e)?hc(e,n):mc(e)?pc.call(e,0):e?[e]:[]},_c=function(e){return e=gc(e)[0]||rs(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return gc(t,n.querySelectorAll?n:n===e?rs(`Invalid scope`)||Zo.createElement(`div`):e)}},vc=function(e){return e.sort(function(){return .5-Math.random()})},yc=function(e){if(jo(e))return e;var t=Po(e)?e:{each:e},n=tl(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return Ao(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(S=t.grid===`auto`?0:(t.grid||[1,Co])[1],!S){for(b=-Co;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===Co?0:s?f*u/S-.5:r/S|0,b=0,x=Co,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):Do(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&vc(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=dc(t.amount||t.each)||0,n=n&&f<0?el(n):n}return f=(p[e]-p.min)/p.max||0,Cs(p.b+(n?n(f):f)*p.v)+p.u}},bc=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=Cs(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(Mo(n)?0:dc(n))}},xc=function(e,t){var n=zo(e),r,i;return!n&&Po(e)&&(r=n=e.radius||Co,e.values?(e=gc(e.values),(i=!Mo(e[0]))&&(r*=r)):e=bc(e.increment)),lc(t,n?jo(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=Co,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||Mo(t)?s:s+dc(t)}:bc(e))},Sc=function(e,t,n,r){return lc(zo(e)?!t:n===!0?!!(n=0):!r,function(){return zo(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},Cc=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},wc=function(e,t){return function(n){return e(parseFloat(n))+(t||dc(n))}},Tc=function(e,t,n){return Ac(e,t,0,1,n)},Ec=function(e,t,n){return lc(n,function(n){return e[~~t(n)]})},Dc=function e(t,n,r){var i=n-t;return zo(t)?Ec(t,e(0,t.length),n):lc(r,function(e){return(i+(e-t)%i)%i+t})},Oc=function e(t,n,r){var i=n-t,a=i*2;return zo(t)?Ec(t,e(0,t.length-1),n):lc(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},kc=function(e){return e.replace(Bo,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(Vo);return Sc(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},Ac=function(e,t,n,r,i){var a=t-e,o=r-n;return lc(i,function(t){return n+((t-e)/a*o||0)})},jc=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=Ao(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(zo(t)&&!zo(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=Ns(zo(t)?[]:{},t));if(!u){for(c in n)ul.call(s,t,c,`get`,n[c]);a=function(e){return jl(e,s)||(o?t.p:t)}}}return lc(r,a)},Mc=function(e,t,n){var r=e.labels,i=Co,a,o,s;for(a in r)o=r[a]-t,o<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},Nc=function(e,t,n){var r=e.vars,i=r[t],a=V,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&us.length&&Es(),o&&(V=o),l=s?i.apply(c,s):i.call(c),V=a,l},Pc=function(e){return Bs(e),e.scrollTrigger&&e.scrollTrigger.kill(!!So),e.progress()<1&&Nc(e,`onInterrupt`),e},Fc,Ic=[],Lc=function(e){if(e){if(e=!e.name&&e.default||e,Io()||e.headless){var t=e.name,n=jo(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:as,render:jl,add:ul,kill:Nl,modifier:Ml,rawVars:0},a={targetTest:0,get:0,getSetter:Dl,aliases:{},register:0};if(Jc(),e!==r){if(ps[t])return;js(r,js(Fs(e,i),a)),Ns(r.prototype,Ns(i,Fs(e,a))),ps[r.prop=t]=r,e.targetTest&&(gs.push(r),ls[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}is(t,r),e.register&&e.register(Xl,r,Il)}else Ic.push(e)}},W=255,Rc={aqua:[0,W,W],lime:[0,W,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,W],navy:[0,0,128],white:[W,W,W],olive:[128,128,0],yellow:[W,W,0],orange:[W,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[W,0,0],pink:[W,192,203],cyan:[0,W,W],transparent:[W,W,W,0]},zc=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*W+.5|0},Bc=function(e,t,n){var r=e?Mo(e)?[e>>16,e>>8&W,e&W]:0:Rc.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),Rc[e])r=Rc[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&W,r&W,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&W,e&W]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(Ho),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=zc(s+1/3,i,a),r[1]=zc(s,i,a),r[2]=zc(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(Uo),n&&r.length<4&&(r[3]=1),r}else r=e.match(Ho)||Rc.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/W,a=r[1]/W,o=r[2]/W,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},Vc=function(e){var t=[],n=[],r=-1;return e.split(Uc).forEach(function(e){var i=e.match(Wo)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},Hc=function(e,t,n){var r=``,i=(e+r).match(Uc),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=Bc(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=Vc(e),s=n.c,s.join(r)!==l.c.join(r)))for(c=e.replace(Uc,`1`).split(Wo),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(Uc),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},Uc=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in Rc)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),Wc=/hsl[a]?\(/,Gc=function(e){var t=e.join(` `),n;if(Uc.lastIndex=0,Uc.test(t))return n=Wc.test(t),e[1]=Hc(e[1],n),e[0]=Hc(e[0],n,Vc(e[1])),!0},Kc,qc=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,_=y-o,(_>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?4:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){es&&(!Xo&&Io()&&(Yo=Xo=window,Zo=Yo.document||{},Qo.gsap=Xl,(Yo.gsapVersions||(Yo.gsapVersions=[])).push(Xl.version),ts($o||Yo.GreenSockGlobals||!Yo.gsap&&Yo||{}),Ic.forEach(Lc)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},Kc=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),Kc=0,l=as},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),Jc(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s},d}(),Jc=function(){return!Kc&&qc.wake()},G={},Yc=/^[\d.\-M][\d.\-,\s]/,Xc=/["']/g,Zc=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(Xc,``).trim():+c,r=s.substr(o+1).trim();return t},Qc=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},$c=function(e){var t=(e+``).split(`(`),n=G[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[Zc(t[1])]:Qc(e).split(`,`).map(ks)):G._CE&&Yc.test(e)?G._CE(``,e):n},el=function(e){return function(t){return 1-e(1-t)}},tl=function(e,t){return e&&(jo(e)?e:G[e]||$c(e))||t},nl=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return xs(e,function(e){for(var t in G[e]=Qo[e]=i,G[a=e.toLowerCase()]=n,i)G[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=G[e+`.`+t]=i[t]}),i},rl=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},il=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/wo*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*ko((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:rl(s);return a=wo/a,c.config=function(n,r){return e(t,n,r)},c},al=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:rl(r);return i.config=function(n){return e(t,n)},i};xs(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;nl(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),G.Linear.easeNone=G.none=G.Linear.easeIn,nl(`Elastic`,il(`in`),il(`out`),il()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};nl(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),nl(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),nl(`Circ`,function(e){return-(Do(1-e*e)-1)}),nl(`Sine`,function(e){return e===1?1:-Oo(e*To)+1}),nl(`Back`,al(`in`),al(`out`),al()),G.SteppedEase=G.steps=Qo.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-H;return function(e){return((r*uc(0,a,e)|0)+i)*n}}},bo.ease=G[`quad.out`],xs(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return _s+=e+`,`+e+`Params,`});var ol=function(e,t){this.id=Eo++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:bs,this.set=t?t.getSetter:Dl},sl=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,ic(this,+e.duration,1,1),this.data=e.data,V&&(this._ctx=V,V.data.push(this)),Kc||qc.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,ic(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(Jc(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(Ys(this,e),!n._dp||n.parent||Xs(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&Zs(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===H||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),Os(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+Gs(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+Gs(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?Ks(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-H?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?qs(this.parent._time,this):this._tTime;return this._rts=+e||0,this._ts=this._ps||e===-H?0:this._rts,this.totalTime(uc(-Math.abs(this._delay),this.totalDuration(),n),t!==!1),Js(this),Hs(this)},t.paused=function(e){return arguments.length?(this._ps!==e&&(this._ps=e,e?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Jc(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==H&&(this._tTime-=H)))),this):this._ps},t.startTime=function(e){if(arguments.length){this._start=Cs(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&Zs(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(Fo(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?qs(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=cs);var t=So;return So=e,Ds(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),So=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,ac(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,ac(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(sc(this,e),Fo(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,Fo(t)),this._dur||(this._zTime=-H),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-H:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-H,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-H)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=jo(e)?e:As,a=function(){var e=t.then;t.then=null,n&&n(),jo(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){Pc(this)},e}();js(sl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-H,_prom:0,_ps:!1,_rts:1});var cl=function(e){vo(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=Fo(t.sortChildren),U&&Zs(t.parent||U,_o(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&Qs(_o(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return cc(0,arguments,this),this},n.from=function(e,t,n){return cc(1,arguments,this),this},n.fromTo=function(e,t,n,r){return cc(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,Is(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new Sl(e,t,sc(this,n),1),this},n.call=function(e,t,n){return Zs(this,Sl.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new Sl(e,n,sc(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,Is(n).immediateRender=Fo(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,Is(r).immediateRender=Fo(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:Cs(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==U&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=Cs(o%f),o===i?(d=this._repeat,c=a):(_=Cs(o/f),d=~~_,d&&d===_&&(c=a,d--),c>a&&(c=a)),_=Ks(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:Cs(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&Nc(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=rc(this,Cs(r),Cs(c)),m&&(o-=c-(c=m._start))),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(Nc(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-H);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||So&&Ds(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-H:H);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-H)._zTime=c>=r?1:-1,this._ts))return this._start=g,Js(this),this.render(e,t,n);this._onUpdate&&!t&&Nc(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g===this._start||Math.abs(h)!==Math.abs(this._ts))&&(this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&Bs(this,1),!t&&!(e<0&&!r)&&(o||r||!i)&&(Nc(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(Mo(t)||(t=sc(this,t,e)),!(e instanceof sl)){if(zo(e))return e.forEach(function(e){return n.add(e,t)}),this;if(Ao(e))return this.addLabel(e,t);if(jo(e))e=Sl.delayedCall(0,e);else return this}return this===e?this:Zs(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-Co);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof Sl?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return Ao(e)?this.removeLabel(e):jo(e)?this.killTweensOf(e):(e.parent===this&&zs(this,e),e===this._recent&&(this._recent=this._last),Vs(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Cs(qc.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=sc(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=Sl.delayedCall(0,t||as,n);return r.data=`isPause`,this._hasPause=1,Zs(this,r,sc(this,e))},n.removePause=function(e){var t=this._first;for(e=sc(this,e);t;)t._start===e&&t.data===`isPause`&&Bs(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)pl!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=gc(e),i=this._first,a=Mo(t),o;i;)i instanceof Sl?Ts(i._targets,r)&&(a?(!pl||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=sc(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=Sl.to(n,js({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||H,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&ic(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,js({startAt:{time:sc(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),Mc(this,sc(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),Mc(this,sc(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+H)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=Cs(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return Vs(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),Vs(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=Co,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),o=r._start,o>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,Zs(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=Cs(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;ic(n,n===U&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(U._ts&&(Os(U,qs(e,U)),fs=qc.frame),qc.frame>=hs){hs+=yo.autoSleep||120;var t=U._first;if((!t||!t._ts)&&yo.autoSleep&&qc._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||qc.sleep()}}},t}(sl);js(cl.prototype,{_lock:0,_hasPause:0,_forcing:0});var ll=function(e,t,n,r,i,a,o){var s=new Il(this._pt,e,t,0,1,Al,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=kc(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(Go)||[];u=Go.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?ws(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=Go.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(Ko.test(r)||g)&&(s.e=0),this._pt=s,s},ul=function(e,t,n,r,i,a,o,s,c,l){jo(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?jo(u)?c?e[t.indexOf(`set`)||!jo(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=jo(u)?c?Tl:wl:Cl,p;if(Ao(r)&&(~r.indexOf(`random(`)&&(r=kc(r)),r.charAt(1)===`=`&&(p=ws(d,r)+(dc(d)||0),(p||p===0)&&(r=p))),!l||d!==r||ml)return!isNaN(d*r)&&r!==``?(p=new Il(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?kl:Ol,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&ns(t,r),ll.call(this,e,t,d,r,f,s||yo.stringFilter,c))},dl=function(e,t,n,r,i){if(jo(e)&&(e=yl(e,i,t,n,r)),!Po(e)||e.style&&e.nodeType||zo(e)||Ro(e))return Ao(e)?yl(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=yl(e[o],i,t,n,r);return a},fl=function(e,t,n,r,i,a){var o,s,c,l;if(ps[e]&&(o=new ps[e]).init(i,o.rawVars?t[e]:dl(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new Il(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==Fc))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},pl,ml,hl=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!xo,b=t.timeline,x=i.easeReverse||d,S,C,w,T,E,ee,te,ne,re,ie,ae,D,oe;if(b&&(!f||!a)&&(a=`none`),t._ease=tl(a,bo.ease),t._rEase=x&&(tl(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(ne=g[0]?ys(g[0]).harness:0,D=ne&&i[ne.prop],S=Fs(i,ls),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?ss:os),h._lazy=0),o){if(Bs(t._startAt=Sl.set(g,js({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&Fo(c),startAt:null,delay:0,onUpdate:l&&function(){return Nc(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(So||!s&&!p)&&t._startAt.revert(ss),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),w=js({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&Fo(c),immediateRender:s,stagger:0,parent:_},S),D&&(w[ne.prop]=D),Bs(t._startAt=Sl.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(So?t._startAt.revert(ss):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,H,H);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&Fo(c)||c&&!m,C=0;C<g.length;C++){if(E=g[C],te=E._gsap||vs(g)[C]._gsap,t._ptLookup[C]=ie={},ds[te.id]&&us.length&&Es(),ae=v===g?C:v.indexOf(E),ne&&(re=new ne).init(E,D||S,t,ae,v)!==!1&&(t._pt=T=new Il(t._pt,E,re.name,0,1,re.render,re,0,re.priority),re._props.forEach(function(e){ie[e]=T}),re.priority&&(ee=1)),!ne||D)for(w in S)ps[w]&&(re=fl(w,S,t,ae,E,v))?re.priority&&(ee=1):ie[w]=T=ul.call(t,E,w,`get`,S[w],ae,v,0,i.stringFilter);t._op&&t._op[C]&&t.kill(E,t._op[C]),y&&t._pt&&(pl=t,U.killTweensOf(E,ie,t.globalTime(n)),oe=!t.parent,pl=0),t._pt&&c&&(ds[te.id]=1)}ee&&Fl(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!oe,f&&n<=0&&b.render(Co,!0,!0)},gl=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return ml=1,e.vars[t]=`+=0`,hl(e,o),ml=0,s?rs(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=Ss(n)+dc(u.e)),u.b&&(u.b=l.s+dc(u.b))},_l=function(e,t){var n=e[0]?ys(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=Ns({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},vl=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(zo(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},yl=function(e,t,n,r,i){return jo(e)?e.call(t,n,r,i):Ao(e)&&~e.indexOf(`random(`)?kc(e):e},bl=_s+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,xl={};xs(bl+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return xl[e]=1});var Sl=function(e){vo(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:Is(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||U,g=(zo(t)||Ro(t)?Mo(t[0]):`length`in n)?[t]:gc(t),_,v,y,b,x,S,C,w;if(a._targets=g.length?vs(g):rs(`GSAP target `+t+` not found. https://gsap.com`,!yo.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||Lo(s)||Lo(c)){n=a.vars;var T=n.easeReverse||n.yoyoEase;if(_=a.timeline=new cl({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g}),_.kill(),_.parent=_._dp=_o(a),_._start=0,u||Lo(s)||Lo(c)){if(b=g.length,C=u&&yc(u),Po(u))for(x in u)~bl.indexOf(x)&&(w||={},w[x]=u[x]);for(v=0;v<b;v++)y=Fs(n,xl),y.stagger=0,T&&(y.easeReverse=T),w&&Ns(y,w),S=g[v],y.duration=+yl(s,_o(a),v,S,g),y.delay=(+yl(c,_o(a),v,S,g)||0)-a._delay,!u&&b===1&&y.delay&&(a._delay=c=y.delay,a._start+=c,y.delay=0),_.to(S,y,C?C(v,S,g):0),_._ease=G.none;_.duration()?s=c=0:a.timeline=0}else if(f){Is(js(_.vars.defaults,{ease:`none`})),_._ease=tl(f.ease||n.ease||`none`);var E=0,ee,te,ne;if(zo(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(x in y={},f)x===`ease`||x===`easeEach`||vl(x,f[x],y,f.easeEach);for(x in y)for(ee=y[x].sort(function(e,t){return e.t-t.t}),E=0,v=0;v<ee.length;v++)te=ee[v],ne={ease:te.e,duration:(te.t-(v?ee[v-1].t:0))/100*s},ne[x]=te.v,_.to(g,ne,E),E+=ne.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!xo&&(pl=_o(a),U.killTweensOf(g),pl=0),Zs(h,_o(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===Cs(h._time)&&Fo(l)&&Ws(_o(a))&&h.data!==`nested`)&&(a._tTime=-H,a.render(Math.max(0,-c)||0)),m&&Qs(_o(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-H&&!o?i:e<H?0:e,c,l,u,d,f,p,m,h;if(!a)nc(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=Cs(s%d),s===i?(u=this._repeat,c=a):(f=Cs(s/d),u=~~f,u&&u===f?(c=a,u--):c>a&&(c=a)),p=this._yoyo&&u&1,p&&(c=a-c),f=Ks(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(Cs(d*u),!0).invalidate()._lock=0)}if(!this._initted){if($s(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(Nc(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&Us(this,e,t,n),Nc(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&Nc(this,`onRepeat`),(s===this._tDur||!s)&&this._tTime===s&&(o&&!this._onUpdate&&Us(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&Bs(this,1),!t&&(!o||r)&&(s||r||p)&&(Nc(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return(!t||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){Kc||qc.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||hl(this,a),o=this._ease(a/this._dur),gl(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(Ys(this,0),this.parent||Rs(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?Pc(this):this.scrollTrigger&&this.scrollTrigger.kill(!!So),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,pl&&pl.vars.overwrite!==!0)._first||Pc(this),this.parent&&n!==this.timeline.totalDuration()&&ic(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?gc(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&Ls(r,i))return t===`all`&&(this._pt=0),Pc(this);for(s=this._op=this._op||[],t!==`all`&&(Ao(t)&&(d={},xs(t,function(e){return d[e]=1}),t=d),t=_l(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)f=c&&c[d],f&&((!(`kill`in f.d)||f.d.kill(d)===!0)&&zs(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&Pc(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return cc(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return cc(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return U.killTweensOf(e,t,n)},t}(sl);js(Sl.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),xs(`staggerTo,staggerFrom,staggerFromTo`,function(e){Sl[e]=function(){var t=new cl,n=pc.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var Cl=function(e,t,n){return e[t]=n},wl=function(e,t,n){return e[t](n)},Tl=function(e,t,n,r){return e[t](r.fp,n)},El=function(e,t,n){return e.setAttribute(t,n)},Dl=function(e,t){return jo(e[t])?wl:No(e[t])&&e.setAttribute?El:Cl},Ol=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},kl=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Al=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},jl=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Ml=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},Nl=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?zs(this,t,`_pt`):t.dep||(n=1),t=r;return!n},Pl=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},Fl=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},Il=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||Ol,this.d=o||this,this.set=s||Cl,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=Pl,this.m=e,this.mt=n,this.tween=t},e}();xs(_s+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return ls[e]=1}),Qo.TweenMax=Qo.TweenLite=Sl,Qo.TimelineLite=Qo.TimelineMax=cl,U=new cl({sortChildren:!1,defaults:bo,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),yo.stringFilter=Gc;var Ll=[],Rl={},zl=[],Bl=0,Vl=0,Hl=function(e){return(Rl[e]||zl).map(function(e){return e()})},Ul=function(){var e=Date.now(),t=[];e-Bl>2&&(Hl(`matchMediaInit`),Ll.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)i=Yo.matchMedia(n[a]).matches,i&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),Hl(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),Bl=e,Hl(`matchMedia`))},Wl=function(){function e(e,t){this.selector=t&&_c(t),this.data=[],this._r=[],this.isReverted=!1,this.id=Vl++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){jo(e)&&(n=t,t=e,e=jo);var r=this,i=function(){var e=V,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=_c(n)),V=r,a=t.apply(r,arguments),jo(a)&&r._r.push(a),V=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===jo?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=V;V=null,e(this),V=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof Sl&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)i=n.data[r],i.data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)i=n.data[r],i instanceof cl?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof Sl)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t)for(var r=Ll.length;r--;)Ll[r].id===this.id&&Ll.splice(r,1)},t.revert=function(e){this.kill(e||{})},e}(),Gl=function(){function e(e){this.contexts=[],this.scope=e,V&&V.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){Po(e)||(e={matches:e});var r=new Wl(0,n||this.scope),i=r.conditions={},a,o,s;for(o in V&&!r.selector&&(r.selector=V.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=Yo.matchMedia(e[o]),a&&(Ll.indexOf(r)<0&&Ll.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(Ul):a.addEventListener(`change`,Ul)));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),Kl={registerPlugin:function(){[...arguments].forEach(function(e){return Lc(e)})},timeline:function(e){return new cl(e)},getTweensOf:function(e,t){return U.getTweensOf(e,t)},getProperty:function(e,t,n,r){Ao(e)&&(e=gc(e)[0]);var i=ys(e||{}).get,a=n?As:ks;return n===`native`&&(n=``),e&&(t?a((ps[t]&&ps[t].get||i)(e,t,n,r)):function(t,n,r){return a((ps[t]&&ps[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if(e=gc(e),e.length>1){var r=e.map(function(e){return Xl.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=ps[t],o=ys(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;Fc._pt=0,r.init(e,n?t+n:t,Fc,0,[e]),r.render(1,r),Fc._pt&&jl(1,Fc)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=Xl.to(e,js((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return U.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=tl(e.ease,bo.ease)),Ps(bo,e||{})},config:function(e){return Ps(yo,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!ps[e]&&!Qo[e]&&rs(t+` effect requires `+e+` plugin.`)}),ms[t]=function(e,t,r){return n(gc(e),js(t||{},i),r)},a&&(cl.prototype[t]=function(e,n,r){return this.add(ms[t](e,Po(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){G[e]=tl(t)},parseEase:function(e,t){return arguments.length?tl(e,t):G},getById:function(e){return U.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new cl(e),r,i;for(n.smoothChildTiming=Fo(e.smoothChildTiming),U.remove(n),n._dp=0,n._time=n._tTime=U._time,r=U._first;r;)i=r._next,(t||!(!r._dur&&r instanceof Sl&&r.vars.onComplete===r._targets[0]))&&Zs(n,r,r._start-r._delay),r=i;return Zs(U,n,0),n},context:function(e,t){return e?new Wl(e,t):V},matchMedia:function(e){return new Gl(e)},matchMediaRefresh:function(){return Ll.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Ul()},addEventListener:function(e,t){var n=Rl[e]||(Rl[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Rl[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:Dc,wrapYoyo:Oc,distribute:yc,random:Sc,snap:xc,normalize:Tc,getUnit:dc,clamp:fc,splitColor:Bc,toArray:gc,selector:_c,mapRange:Ac,pipe:Cc,unitize:wc,interpolate:jc,shuffle:vc},install:ts,effects:ms,ticker:qc,updateRoot:cl.updateRoot,plugins:ps,globalTimeline:U,core:{PropTween:Il,globals:is,Tween:Sl,Timeline:cl,Animation:sl,getCache:ys,_removeLinkedListItem:zs,reverting:function(){return So},context:function(e){return e&&V&&(V.data.push(e),e._ctx=V),V},suppressOverwrites:function(e){return xo=e}}};xs(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return Kl[e]=Sl[e]}),qc.add(cl.updateRoot),Fc=Kl.to({},{duration:0});var ql=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Jl=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=ql(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},Yl=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(Ao(n)&&(r={},xs(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}Jl(e,n)}}}},Xl=Kl.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)So?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Yl(`roundProps`,bc),Yl(`modifiers`),Yl(`snap`,xc))||Kl;Sl.version=cl.version=Xl.version=`3.15.0`,es=1,Io()&&Jc(),G.Power0,G.Power1,G.Power2,G.Power3,G.Power4,G.Linear,G.Quad,G.Cubic,G.Quart,G.Quint,G.Strong,G.Elastic,G.Back,G.SteppedEase,G.Bounce,G.Sine,G.Expo,G.Circ;var Zl,Ql,$l,eu,tu,nu,ru,iu=function(){return typeof window<`u`},au={},ou=180/Math.PI,su=Math.PI/180,cu=Math.atan2,lu=1e8,uu=/([A-Z])/g,du=/(left|right|width|margin|padding|x)/i,fu=/[\s,\(]\S/,pu={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},mu=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},hu=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},gu=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},_u=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},vu=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},yu=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},bu=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},xu=function(e,t,n){return e.style[t]=n},Su=function(e,t,n){return e.style.setProperty(t,n)},Cu=function(e,t,n){return e._gsap[t]=n},wu=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Tu=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},Eu=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},Du=`transform`,Ou=Du+`Origin`,ku=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in au&&a){if(this.tfm=this.tfm||{},t!==`transform`)t=pu[t]||t,~t.indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=Ju(i,e)}):this.tfm[t]=o.x?o[t]:Ju(i,t),t===Ou&&(this.tfm.zOrigin=o.zOrigin);else return pu.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(Du)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(Ou,n,``)),t=Du}(a||n)&&this.props.push(t,n,a[t])},Au=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},ju=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(uu,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),i=ru(),(!i||!i.isStart)&&!n[Du]&&(Au(n),r.zOrigin&&n[Ou]&&(n[Ou]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Mu=function(e,t){var n={target:e,props:[],revert:ju,save:ku};return e._gsap||Xl.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},Nu,Pu=function(e,t){var n=Ql.createElementNS?Ql.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):Ql.createElement(e);return n&&n.style?n:Ql.createElement(e)},Fu=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(uu,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,Lu(n)||n,1)||``},Iu=`O,Moz,ms,Ms,Webkit`.split(`,`),Lu=function(e,t,n){var r=(t||tu).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(Iu[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?Iu[i]:``)+e},Ru=function(){iu()&&window.document&&(Zl=window,Ql=Zl.document,$l=Ql.documentElement,tu=Pu(`div`)||{style:{}},Pu(`div`),Du=Lu(Du),Ou=Du+`Origin`,tu.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,Nu=!!Lu(`perspective`),ru=Xl.core.reverting,eu=1)},zu=function(e){var t=e.ownerSVGElement,n=Pu(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),$l.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),$l.removeChild(n),i},Bu=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Vu=function(e){var t,n;try{t=e.getBBox()}catch{t=zu(e),n=1}return t&&(t.width||t.height)||n||(t=zu(e)),t&&!t.width&&!t.x&&!t.y?{x:+Bu(e,[`x`,`cx`,`x1`])||0,y:+Bu(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},Hu=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!Vu(e))},Uu=function(e,t){if(t){var n=e.style,r;t in au&&t!==Ou&&(t=Du),n.removeProperty?(r=t.substr(0,2),(r===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(uu,`-$1`).toLowerCase())):n.removeAttribute(t)}},Wu=function(e,t,n,r,i,a){var o=new Il(e._pt,t,n,0,1,a?bu:yu);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},Gu={deg:1,rad:1,turn:1},Ku={grid:1,flex:1},qu=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=tu.style,c=du.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=100,f=i===`px`,p=i===`%`,m,h,g,_;if(i===o||!a||Gu[i]||Gu[o])return a;if(o!==`px`&&!f&&(a=e(t,n,r,`px`)),_=t.getCTM&&Hu(t),(p||o===`%`)&&(au[n]||~n.indexOf(`adius`)))return m=_?t.getBBox()[c?`width`:`height`]:t[u],Ss(p?a/m*d:a/100*m);if(s[c?`width`:`height`]=d+(f?o:i),h=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,_&&(h=(t.ownerSVGElement||{}).parentNode),(!h||h===Ql||!h.appendChild)&&(h=Ql.body),g=h._gsap,g&&p&&g.width&&c&&g.time===qc.time&&!g.uncache)return Ss(a/g.width*d);if(p&&(n===`height`||n===`width`)){var v=t.style[n];t.style[n]=d+i,m=t[u],v?t.style[n]=v:Uu(t,n)}else(p||o===`%`)&&!Ku[Fu(h,`display`)]&&(s.position=Fu(t,`position`)),h===t&&(s.position=`static`),h.appendChild(tu),m=tu[u],h.removeChild(tu),s.position=`absolute`;return c&&p&&(g=ys(h),g.time=qc.time,g.width=h[u]),Ss(f?m*a/d:m&&a?d/m*a:0)},Ju=function(e,t,n,r){var i;return eu||Ru(),t in pu&&t!==`transform`&&(t=pu[t],~t.indexOf(`,`)&&(t=t.split(`,`)[0])),au[t]&&t!==`transform`?(i=od(e,r),i=t===`transformOrigin`?i.svg?i.origin:sd(Fu(e,Ou))+` `+i.zOrigin+`px`:i[t]):(i=e.style[t],(!i||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=$u[t]&&$u[t](e,t,n)||Fu(e,t)||bs(e,t)||+(t===`opacity`))),n&&!~(i+``).trim().indexOf(` `)?qu(e,t,i,n)+n:i},Yu=function(e,t,n,r){if(!n||n===`none`){var i=Lu(t,e,1),a=i&&Fu(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=Fu(e,`borderTopColor`))}var o=new Il(this._pt,e.style,t,0,1,Al),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y,b;if(o.b=n,o.e=r,n+=``,r+=``,r.substring(0,6)===`var(--`&&(r=Fu(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=Fu(e,t)||r,m?e.style[t]=m:Uu(e,t)),l=[n,r],Gc(l),n=l[0],r=l[1],d=n.match(Wo)||[],b=r.match(Wo)||[],b.length){for(;u=Wo.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=ws(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=Wo.lastIndex-v.length,v||(v=v||yo.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=qu(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?bu:yu;return Ko.test(r)&&(o.e=0),this._pt=o,o},Xu={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},Zu=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=Xu[n]||n,t[1]=Xu[r]||r,t.join(` `)},Qu=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],au[o]&&(s=1,o=o===`transformOrigin`?Ou:Du),Uu(n,o);s&&(Uu(n,Du),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,od(n,1),a.uncache=1,Au(r)))}},$u={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new Il(e._pt,t,n,0,0,Qu);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},ed=[1,0,0,1,0,0],td={},nd=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},rd=function(e){var t=Fu(e,Du);return nd(t)?ed:t.substr(7).match(Uo).map(Ss)},id=function(e,t){var n=e._gsap||ys(e),r=e.style,i=rd(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,i=[s.a,s.b,s.c,s.d,s.e,s.f],i.join(`,`)===`1,0,0,1,0,0`?ed:i):(i===ed&&!e.offsetParent&&e!==$l&&!n.svg&&(s=r.display,r.display=`block`,a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,$l.appendChild(e)),i=rd(e),s?r.display=s:Uu(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):$l.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},ad=function(e,t,n,r,i,a){var o=e._gsap,s=i||id(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==ed&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=Vu(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[Ou]=`0px 0px`,a&&(Wu(a,o,`xOrigin`,c,y),Wu(a,o,`yOrigin`,l,b),Wu(a,o,`xOffset`,u,o.xOffset),Wu(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},od=function(e,t){var n=e._gsap||new ol(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=`px`,o=`deg`,s=getComputedStyle(e),c=Fu(e,Ou)||`0`,l=u=d=m=h=g=_=v=y=0,u,d,f=p=1,p,m,h,g,_,v,y,b,x,S,C,w,T,E,ee,te,ne,re,ie,ae,D,oe,se,ce,le,ue,de,fe;return n.svg=!!(e.getCTM&&Hu(e)),s.translate&&((s.translate!==`none`||s.scale!==`none`||s.rotate!==`none`)&&(r[Du]=(s.translate===`none`?``:`translate3d(`+(s.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(s.rotate===`none`?``:`rotate(`+s.rotate+`) `)+(s.scale===`none`?``:`scale(`+s.scale.split(` `).join(`,`)+`) `)+(s[Du]===`none`?``:s[Du])),r.scale=r.rotate=r.translate=`none`),S=id(e,n.svg),n.svg&&(n.uncache?(D=e.getBBox(),c=n.xOrigin-D.x+`px `+(n.yOrigin-D.y)+`px`,ae=``):ae=!t&&e.getAttribute(`data-svg-origin`),ad(e,ae||c,!!ae||n.originIsAbsolute,n.smooth!==!1,S)),b=n.xOrigin||0,x=n.yOrigin||0,S!==ed&&(E=S[0],ee=S[1],te=S[2],ne=S[3],l=re=S[4],u=ie=S[5],S.length===6?(f=Math.sqrt(E*E+ee*ee),p=Math.sqrt(ne*ne+te*te),m=E||ee?cu(ee,E)*ou:0,_=te||ne?cu(te,ne)*ou+m:0,_&&(p*=Math.abs(Math.cos(_*su))),n.svg&&(l-=b-(b*E+x*te),u-=x-(b*ee+x*ne))):(fe=S[6],ue=S[7],se=S[8],ce=S[9],le=S[10],de=S[11],l=S[12],u=S[13],d=S[14],C=cu(fe,le),h=C*ou,C&&(w=Math.cos(-C),T=Math.sin(-C),ae=re*w+se*T,D=ie*w+ce*T,oe=fe*w+le*T,se=re*-T+se*w,ce=ie*-T+ce*w,le=fe*-T+le*w,de=ue*-T+de*w,re=ae,ie=D,fe=oe),C=cu(-te,le),g=C*ou,C&&(w=Math.cos(-C),T=Math.sin(-C),ae=E*w-se*T,D=ee*w-ce*T,oe=te*w-le*T,de=ne*T+de*w,E=ae,ee=D,te=oe),C=cu(ee,E),m=C*ou,C&&(w=Math.cos(C),T=Math.sin(C),ae=E*w+ee*T,D=re*w+ie*T,ee=ee*w-E*T,ie=ie*w-re*T,E=ae,re=D),h&&Math.abs(h)+Math.abs(m)>359.9&&(h=m=0,g=180-g),f=Ss(Math.sqrt(E*E+ee*ee+te*te)),p=Ss(Math.sqrt(ie*ie+fe*fe)),C=cu(re,ie),_=Math.abs(C)>2e-4?C*ou:0,y=de?1/(de<0?-de:de):0),n.svg&&(ae=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!nd(Fu(e,Du)),ae&&e.setAttribute(`transform`,ae))),Math.abs(_)>90&&Math.abs(_)<270&&(i?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,_+=_<=0?180:-180)),t||=n.uncache,n.x=l-((n.xPercent=l&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=Ss(f),n.scaleY=Ss(p),n.rotation=Ss(m)+o,n.rotationX=Ss(h)+o,n.rotationY=Ss(g)+o,n.skewX=_+o,n.skewY=v+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(` `)[2])||!t&&n.zOrigin||0)&&(r[Ou]=sd(c)),n.xOffset=n.yOffset=0,n.force3D=yo.force3D,n.renderTransform=n.svg?md:Nu?pd:ld,n.uncache=0,n},sd=function(e){return(e=e.split(` `))[0]+` `+e[1]},cd=function(e,t,n){var r=dc(t);return Ss(parseFloat(t)+parseFloat(qu(e,`x`,n+`px`,r)))+r},ld=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,pd(e,t)},ud=`0deg`,dd=`0px`,fd=`) `,pd=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==ud||l!==ud)){var x=parseFloat(l)*su,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*su,w=Math.cos(x),a=cd(_,a,S*w*-v),o=cd(_,o,-Math.sin(x)*-v),s=cd(_,s,C*w*-v+v)}h!==dd&&(y+=`perspective(`+h+fd),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==dd||o!==dd||s!==dd)&&(y+=s!==dd||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+fd),c!==ud&&(y+=`rotate(`+c+fd),l!==ud&&(y+=`rotateY(`+l+fd),u!==ud&&(y+=`rotateX(`+u+fd),(d!==ud||f!==ud)&&(y+=`skew(`+d+`, `+f+fd),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+fd),_.style[Du]=y||`translate(0, 0)`},md=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=su,c*=su,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=su,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=Ss(b),x=Ss(x),S=Ss(S),C=Ss(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=qu(f,`x`,a,`px`),y=qu(f,`y`,o,`px`)),(p||m||h||g)&&(v=Ss(v+p-(p*b+m*S)+h),y=Ss(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=Ss(v+r/100*w.width),y=Ss(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[Du]=w)},hd=function(e,t,n,r,i){var a=360,o=Ao(i),s=parseFloat(i)*(o&&~i.indexOf(`rad`)?ou:1)-r,c=r+s+`deg`,l,u;return o&&(l=i.split(`_`)[1],l===`short`&&(s%=a,s!==s%(a/2)&&(s+=s<0?a:-a)),l===`cw`&&s<0?s=(s+a*lu)%a-~~(s/a)*a:l===`ccw`&&s>0&&(s=(s-a*lu)%a-~~(s/a)*a)),e._pt=u=new Il(e._pt,t,n,r,s,hu),u.e=c,u.u=`deg`,e._props.push(n),u},gd=function(e,t){for(var n in t)e[n]=t[n];return e},_d=function(e,t,n){var r=gd({},n._gsap),i=`perspective,force3D,transformOrigin,svgOrigin`,a=n.style,o,s,c,l,u,d,f,p;for(s in r.svg?(c=n.getAttribute(`transform`),n.setAttribute(`transform`,``),a[Du]=t,o=od(n,1),Uu(n,Du),n.setAttribute(`transform`,c)):(c=getComputedStyle(n)[Du],a[Du]=t,o=od(n,1),a[Du]=c),au)c=r[s],l=o[s],c!==l&&i.indexOf(s)<0&&(f=dc(c),p=dc(l),u=f===p?parseFloat(c):qu(n,s,c,p),d=parseFloat(l),e._pt=new Il(e._pt,o,s,u,d-u,mu),e._pt.u=p||0,e._props.push(s));gd(o,r)};xs(`padding,margin,Width,Radius`,function(e,t){var n=`Top`,r=`Right`,i=`Bottom`,a=`Left`,o=(t<3?[n,r,i,a]:[n+a,n+r,i+r,i+a]).map(function(n){return t<2?e+n:`border`+n+e});$u[t>1?`border`+e:e]=function(e,t,n,r,i){var a,s;if(arguments.length<4)return a=o.map(function(t){return Ju(e,t,n)}),s=a.join(` `),s.split(a[0]).length===5?a[0]:s;a=(r+``).split(` `),s={},o.forEach(function(e,t){return s[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,s,i)}});var vd={name:`css`,register:Ru,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;for(m in eu||Ru(),this.styles=this.styles||Mu(e),C=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(ps[m]&&fl(m,t,n,r,e,i)))){if(f=typeof l,p=$u[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=kc(l)),p)p(this,e,m,l,n)&&(S=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,Uc.lastIndex=0,Uc.test(c)||(h=dc(c),g=dc(l),g?h!==g&&(c=qu(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),C.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],Ao(c)&&~c.indexOf(`random(`)&&(c=kc(c)),dc(c+``)||c===`auto`||(c+=yo.units[m]||dc(Ju(e,m))||``),(c+``).charAt(1)===`=`&&(c=Ju(e,m))):c=Ju(e,m),d=parseFloat(c),_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2),_&&(l=l.substr(2)),u=parseFloat(l),m in pu&&(m===`autoAlpha`&&(d===1&&Ju(e,`visibility`)===`hidden`&&u&&(d=0),C.push(`visibility`,0,o.visibility),Wu(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&(m=pu[m],~m.indexOf(`,`)&&(m=m.split(`,`)[0]))),v=m in au,v){if(this.styles.save(m),w=l,f===`string`&&l.substring(0,6)===`var(--`){if(l=Fu(e,l.substring(4,l.indexOf(`)`))),l.substring(0,5)===`calc(`){var T=e.style.perspective;e.style.perspective=l,l=Fu(e,`perspective`),T?e.style.perspective=T:Uu(e,`perspective`)}u=parseFloat(l)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||od(e,t.parseTransform),x=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new Il(this._pt,o,Du,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new Il(this._pt,b,`scaleY`,b.scaleY,(_?ws(b.scaleY,_+u):u)-b.scaleY||0,mu),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){C.push(Ou,0,o[Ou]),l=Zu(l),b.svg?ad(e,l,0,x,0,this):(g=parseFloat(l.split(` `)[2])||0,g!==b.zOrigin&&Wu(this,b,`zOrigin`,b.zOrigin,g),Wu(this,o,m,sd(c),sd(l)));continue}else if(m===`svgOrigin`){ad(e,l,1,x,0,this);continue}else if(m in td){hd(this,b,m,d,_?ws(d,_+l):l);continue}else if(m===`smoothOrigin`){Wu(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){_d(this,l,e);continue}}else m in o||(m=Lu(m)||m);if(v||(u||u===0)&&(d||d===0)&&!fu.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=dc(l)||(m in yo.units?yo.units[m]:h),h!==g&&(d=qu(e,m,c,g)),this._pt=new Il(this._pt,v?b:o,m,d,(_?ws(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?vu:mu),this._pt.u=g||0,v&&w!==l?(this._pt.b=c,this._pt.e=w,this._pt.r=_u):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=gu);else if(m in o)Yu.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){ns(m,l);continue}v||(m in o?C.push(m,0,o[m]):typeof e[m]==`function`?C.push(m,2,e[m]()):C.push(m,1,c||e[m])),a.push(m)}}S&&Fl(this)},render:function(e,t){if(t.tween._time||!ru())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Ju,aliases:pu,getSetter:function(e,t,n){var r=pu[t];return r&&r.indexOf(`,`)<0&&(t=r),t in au&&t!==Ou&&(e._gsap.x||Ju(e,`x`))?n&&nu===n?t===`scale`?wu:Cu:(nu=n||{})&&(t===`scale`?Tu:Eu):e.style&&!No(e.style[t])?xu:~t.indexOf(`-`)?Su:Dl(e,t)},core:{_removeProperty:Uu,_getMatrix:id}};Xl.utils.checkPrefix=Lu,Xl.core.getStyleSaver=Mu,(function(e,t,n,r){var i=xs(e+`,`+t+`,`+n,function(e){au[e]=1});xs(t,function(e){yo.units[e]=`deg`,td[e]=1}),pu[i[13]]=e+`,`+t,xs(r,function(e){var t=e.split(`:`);pu[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),xs(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){yo.units[e]=`px`}),Xl.registerPlugin(vd);var yd=Xl.registerPlugin(vd)||Xl;yd.core.Tween,yd.defaults({duration:.32,ease:`power2.out`});var bd=window.matchMedia(`(prefers-reduced-motion: reduce)`),xd=()=>!bd.matches;function Sd(){document.documentElement.classList.toggle(`reduce-motion`,!xd())}bd.addEventListener(`change`,Sd);var Cd=[`.language`,`.welcome`,`.step-options`,`.options`,`.med-list`,`.section`,`.tiles`,`.entries`,`.coming`,`.episode-started`,`.profile-section`,`.form-stack`,`.stack`,`.intensity-list`,`.sym-rows`].join(`,`);function wd(e){let t=[];for(let n of e.children)n.matches(`legend, .visually-hidden`)||(n.matches(Cd)?t.push(...wd(n)):t.push(n));return t}var Td=0,Ed=null;function Dd(e){let t=e.querySelector(`.screen`);if(!t)return;let n=t.querySelectorAll(`.progress__seg.is-done`),r=t.querySelector(`.tabbar__item[aria-current]`),i=Td,a=Ed;if(Td=n.length,Ed=r?.getAttribute(`href`)??null,!xd())return;let o=t.querySelector(`.screen__body`),s=o?wd(o):[];yd.from(s,{opacity:0,y:10,duration:.4,stagger:Math.min(.05,.4/Math.max(s.length,1)),clearProps:`transform,opacity`});let c=t.querySelectorAll(`.screen__footer > *`);c.length&&yd.from(c,{opacity:0,delay:.12,stagger:.05,clearProps:`opacity`}),n.length>i&&yd.from([...n].slice(i),{scaleX:0,transformOrigin:`left center`,duration:.45,ease:`power2.inOut`,clearProps:`transform`}),r&&a!==Ed&&yd.from(r.querySelector(`.tabbar__icon`),{scaleX:.5,autoAlpha:0,duration:.28,clearProps:`all`});let l=t.querySelector(`.episode-started .icon-badge`);l&&yd.from(l,{scale:.7,duration:.5,ease:`back.out(1.4)`,clearProps:`transform`})}function Od(e){if(!xd()||!e.checked)return;let t=e.closest(`.option`)?.querySelector(`.option__control`);t&&yd.fromTo(t,{scale:.75},{scale:1,duration:.3,ease:`back.out(2)`,clearProps:`transform`})}function kd(e){xd()&&e&&yd.from(e,{autoAlpha:0,y:-6,duration:.3,clearProps:`transform,opacity,visibility`})}function Ad(e){return!xd()||!e?Promise.resolve():new Promise(t=>{yd.to(e,{autoAlpha:0,scale:.98,duration:.22,ease:`power1.in`,onComplete:t})})}function jd(e){xd()&&yd.from(e,{autoAlpha:0,y:12,duration:.28,clearProps:`transform,opacity,visibility`})}function Md(e,t){if(!xd())return t();yd.to(e,{autoAlpha:0,y:8,duration:.2,ease:`power1.in`,onComplete:t})}function Nd(e){xd()&&yd.fromTo(e,{opacity:0,y:8,scale:.97},{opacity:1,y:0,scale:1,duration:.25,clearProps:`transform,opacity`})}var Pd=[`light`,`dark`,`system`],Fd=window.matchMedia(`(prefers-color-scheme: dark)`),Id=`system`;function Ld(e=Id){Id=Pd.includes(e)?e:`system`;let t=Id===`system`?Fd.matches?`dark`:`light`:Id;document.documentElement.dataset.theme=t;let n=getComputedStyle(document.documentElement).getPropertyValue(`--color-bg`).trim();document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,n)}Fd.addEventListener(`change`,()=>{Id===`system`&&Ld()});var Rd=new Set;function zd(e){Rd.add(e)}function Bd(){for(let e of Rd)try{e()}catch(e){console.error(`[forget] Rozpracované údaje sa nepodarilo vymazať`,e)}}var Vd={permission:12e4,share:6e4,picker:3e5,print:3e5,purchase:3e5},Hd=e=>Math.max(0,...e.map(e=>Vd[e]??0)),Ud=(e,t)=>Math.max((e??1)*6e4,t);function Wd(e,t,n){if(!e)return!1;let r=n-e;return r<0||r>=t}var Gd=null,Kd=!1;function qd(){let e=Kd;return Kd=!1,e}var Jd=new Set,Yd=()=>Hd([...Jd].map(e=>e.kind));async function Xd(e,t=`permission`){let n={kind:t},r=xr();Jd.add(n);try{let t=await e();if(xr()!==r)throw Object.assign(Error(`locked`),{code:`locked`});return t}finally{Jd.delete(n)}}var Zd=e=>e?.code===`locked`,Qd=null,$d=[`moved`,`device`],ef=()=>!!Qd,tf=()=>Qd?.raw??null,nf=()=>Qd?.reason??null;function rf(e,t){console.error(`[session] Uložené údaje sa nepodarilo otvoriť`,t);let n=$d.includes(t?.code)?t.code:`damaged`;Qd={raw:typeof e==`string`&&e?e:null,reason:n},ln(),vr(null),fo(fn()??af(Qd.raw)??`sk`),Ld(pn()??`system`),Sd()}function af(e){try{let t=JSON.parse(e)?.settings?.language;return co.includes(t)?t:null}catch{return null}}function of(e){try{return JSON.stringify(e)}catch{return null}}function sf(e){try{vr(e)}catch(t){rf(of(e),t);return}fo(L().language??fn()??`sk`),Ld(L().theme),Sd(),Er()&&io()}async function cf(){if(un()){fo(fn()??`sk`),Ld(pn()??`system`),Sd();return}let e;try{e=await zn()}catch(e){rf(e?.raw,e);return}sf(e)}var lf=()=>dn()||ef();function uf(e){un()&&(Gd=e&&e!==`/lock`&&e!==`/damaged`?e:Gd,Qd=null,Qn(),yr(),Bd())}function df(){uf(`/today`),Kd=un(),o(`/lock`,{replace:!0})}function ff(e){e&&e!==`/lock`&&(Gd=e)}function pf(){let e=Gd??`/today`;return Gd=null,e}function mf(){Dr(),io(),o(`/today`,{replace:!0})}var hf=`openweather`,gf=`643a83902695d6996a8b0ea69776c634`,_f=`https://api.openweathermap.org/data/2.5/weather`,vf=`https://api.openweathermap.org/data/2.5/forecast`,yf=6,bf=108e5,xf=864e5,Sf=e=>Math.round(e*10)/10;function Cf(e){return e>=200&&e<300?`storm`:e>=600&&e<700?`snow`:e>=700&&e<800?`fog`:e===800?`clear`:e===801||e===802?`partly`:e>802?`cloudy`:`rain`}var wf=[`clear`,`partly`,`cloudy`,`fog`,`rain`,`snow`,`storm`],Tf=(e,t=j())=>!!e.forecast&&e.date<t,Ef=({latitude:e,longitude:t})=>({lat:Sf(e),lon:Sf(t)});async function Df({ask:e=!0}={}){return Dt()?Ef(await(e?Xd(()=>Ot({ask:e})):Ot({ask:e}))):new Promise((e,t)=>{navigator.geolocation?navigator.geolocation.getCurrentPosition(({coords:t})=>e(Ef(t)),e=>t(Error(e.code===e.PERMISSION_DENIED?`denied`:`unavailable`)),{enableHighAccuracy:!1,maximumAge:6e5,timeout:15e3}):t(Error(`unavailable`))})}async function Of({lat:e,lon:t}){try{if(m.isNativePlatform()||(await navigator.permissions?.query({name:`geolocation`}))?.state===`granted`)return await Df({ask:!1})}catch{}return{lat:e,lon:t}}var kf=e=>e.reduce((e,t)=>e+t,0)/e.length,Af=e=>Math.round(e*10)/10,jf=(e,t)=>({pressure:e.main?.sea_level??e.main?.pressure??null,temp:e.main?.temp??null,humidity:e.main?.humidity??null,precipitation:(e.rain?.[t]??0)+(e.snow?.[t]??0),condition:e.weather?.[0]?.id==null?null:Cf(e.weather[0].id)});function Mf(e,t,n=j()){let r=t.city?.timezone??e.timezone??0,i=new Map([[n,[jf(e,`1h`)]]]);for(let e of t.list){let t=new Date((e.dt+r)*1e3).toISOString().slice(0,10);t>=n&&i.set(t,[...i.get(t)??[],jf(e,`3h`)])}let a=[];for(let[e,t]of i){let r=t.filter(e=>e.pressure!=null&&e.temp!=null&&e.condition!=null);if(!r.length||e>n&&r.length<yf)continue;let i=r.map(e=>e.temp),o=r.map(e=>e.humidity).filter(e=>e!=null);a.push({date:e,pressure:Af(kf(r.map(e=>e.pressure))),pressureChange:null,tempMin:Math.round(Math.min(...i)),tempMax:Math.round(Math.max(...i)),humidity:o.length?Math.round(kf(o)):null,precipitation:Af(r.reduce((e,t)=>e+t.precipitation,0)),condition:e===n?r[0].condition:r.map(e=>e.condition).sort((e,t)=>wf.indexOf(t)-wf.indexOf(e))[0],forecast:e>n,source:hf})}return a}async function Nf(e,t){let n=await fetch(`${e}?${new URLSearchParams(t)}`,{referrerPolicy:`no-referrer`,credentials:`omit`});if(n.status===401)throw Error(`setup`);if(!n.ok)throw Error(`network`);return n.json()}function Pf(e,t){let n=[...e].sort((e,t)=>e.date.localeCompare(t.date));return n.map((e,r)=>{let i=r?n[r-1]:null,a=i&&j(N(M(i.date),1))===e.date?i.pressure:t(e.date);return{...e,pressureChange:a==null?null:Af(e.pressure-a)}})}async function Ff({lat:e,lon:t}){let n={lat:String(e),lon:String(t),units:`metric`,appid:gf},[r,i]=await Promise.all([Nf(_f,n),Nf(vf,n)]),a=j(),o=Mf(r,i,a),s=ji(a),c=o.find(e=>e.date===a);return s&&c&&(c.tempMin=Math.min(c.tempMin,s.tempMin),c.tempMax=Math.max(c.tempMax,s.tempMax)),Pf(o,e=>ji(j(N(M(e),-1)))?.pressure??null)}async function If(){let e=await Df();return{position:e,days:await Ff(e)}}async function Lf(){let e=L().weather;if(!e.enabled||e.lat==null||e.updatedAt&&Date.now()-new Date(e.updatedAt).getTime()<bf)return!1;let t=xr();try{let n=await Of(e),r=await Ff(n);return t===xr()&&(Pi(r,n),!0)}catch{return!1}}function Rf(){let{enabled:e,updatedAt:t}=L().weather;return e&&!!t&&Date.now()-new Date(t).getTime()<xf}var zf=h(`Health`,{web:()=>D(()=>import(`./web-CwM-sYhm.js`).then(e=>new e.HealthWeb),[],import.meta.url)}),Bf=[`sleep`,`steps`,`workouts`],Vf={sleep:`sleep`,steps:`steps`,workouts:`workouts`},Hf=new Map(Object.entries({cycling:[`cycling`,`bikingStationary`,`handCycling`],running:[`running`,`runningTreadmill`,`trackAndField`],walking:[`walking`],hiking:[`hiking`,`snowshoeing`],swimming:[`swimming`,`swimmingPool`,`swimmingOpenWater`,`waterFitness`,`waterPolo`],strength:`strengthTraining.traditionalStrengthTraining.functionalStrengthTraining.weightlifting.crossTraining.coreTraining.calisthenics.bootCamp.highIntensityIntervalTraining.exerciseClass.backExtension.barbellShoulderPress.benchPress.benchSitUp.burpee.crunch.deadlift.dumbbellCurlLeftArm.dumbbellCurlRightArm.dumbbellFrontRaise.dumbbellLateralRaise.dumbbellTricepsExtensionLeftArm.dumbbellTricepsExtensionRightArm.dumbbellTricepsExtensionTwoArm.jumpingJack.latPullDown.lunge.plank.forwardTwist.upperTwist`.split(`.`),hockey:[`hockey`,`iceHockey`,`rollerHockey`],soccer:[`soccer`],basketball:[`basketball`],volleyball:[`volleyball`],teamSport:[`americanFootball`,`australianFootball`,`baseball`,`cricket`,`handball`,`lacrosse`,`rugby`,`softball`],tennis:[`tennis`],racket:[`badminton`,`pickleball`,`racquetball`,`squash`,`tableTennis`],yoga:[`yoga`,`pilates`,`flexibility`,`stretching`,`mindAndBody`,`taiChi`,`barre`],dance:[`dance`,`dancing`,`cardioDance`,`socialDance`],skiing:[`skiing`,`downhillSkiing`,`crossCountrySkiing`,`snowboarding`,`snowSports`],skating:[`skating`,`iceSkating`,`skatingSports`],climbing:[`climbing`,`rockClimbing`],rowing:[`rowing`,`rowingMachine`,`paddling`,`paddleSports`],cardio:[`elliptical`,`stairClimbing`,`stairClimbingMachine`,`stairs`,`stepTraining`,`mixedCardio`,`jumpRope`],combat:[`boxing`,`kickboxing`,`martialArts`,`wrestling`,`fencing`]}).flatMap(([e,t])=>t.map(t=>[t,e]))),Uf=e=>Hf.get(e)??`other`,Wf=1e3,Gf=90,Kf=7,qf=9e5,Jf=[`awake`,`inBed`],Yf={health_connect:40,apple_health:150},Xf=()=>m.isNativePlatform(),Zf=()=>m.getPlatform()===`ios`?`apple_health`:`health_connect`,Qf=()=>m.getPlatform()===`android`,$f=()=>Xd(()=>zf.openHealthConnectSettings()).catch(e=>console.error(`[health] Nastavenia sa nepodarilo otvoriť`,e));async function ep(){if(!Qf())return!1;try{return await zf.revokeAllPermissions(),!0}catch(e){return console.error(`[health] Povolenia v Health Connect sa nepodarilo zrušiť`,e),!1}}function tp(e){let t=new Map;for(let n of e){let e=(n.stages?.length?n.stages.map(e=>({state:e.stage,minutes:e.durationMinutes})):[{state:n.sleepState,minutes:n.value}]).filter(e=>!Jf.includes(e.state)).reduce((e,t)=>e+t.minutes,0);if(e<=0)continue;let r=j(n.endDate),i=n.sourceId??n.sourceName??`unknown`;t.has(r)||t.set(r,new Map);let a=t.get(r).get(i)??{minutes:0,bedtime:n.startDate,wakeTime:n.endDate};a.minutes+=e,n.startDate<a.bedtime&&(a.bedtime=n.startDate),n.endDate>a.wakeTime&&(a.wakeTime=n.endDate),t.get(r).set(i,a)}return[...t].map(([e,t])=>({date:e,...[...t.values()].sort((e,t)=>t.minutes-e.minutes)[0]}))}var np=({startDate:e})=>new Date(new Date(e).getTime()+432e5);async function rp(e,t){let n=new Date,r=N(n,-t);r.setHours(0,0,0,0);let i={startDate:r.toISOString(),endDate:n.toISOString()},a=Zf(),o=new Map,s=e=>(o.has(e)||o.set(e,{date:e,source:a,externalId:null}),o.get(e));if(e.includes(`steps`)){let{samples:e}=await zf.queryAggregated({dataType:`steps`,...i,bucket:`day`,aggregation:`sum`});for(let t of e)s(j(np(t))).steps=Math.round(t.value)}if(e.includes(`workouts`)){for(let e of cr(j(r),j(n)))s(e).workouts=[];let e,t=0;do{let n=await zf.queryWorkouts({...i,limit:200,ascending:!0,...e?{anchor:e}:{}});for(let e of n.workouts){let t=Math.round(e.duration/60);t<1||s(j(e.startDate)).workouts.push({type:Uf(e.workoutType),minutes:t,startedAt:e.startDate})}t+=n.workouts.length,e=n.anchor}while(e&&t<Wf)}let c=[];if(e.includes(`sleep`)){let e=t*Yf[a],{samples:n}=await zf.readSamples({dataType:`sleep`,...i,limit:e,ascending:!1}),r=tp(n);if(n.length>=e){let e=r.reduce((e,t)=>t.date<e?t.date:e,r[0]?.date);r=r.filter(t=>t.date!==e)}c=r.map(e=>({date:e.date,minutes:Math.round(e.minutes),bedtime:e.bedtime,wakeTime:e.wakeTime,source:a,externalId:`${a}-${e.date}`}))}return{sleepLogs:c,healthDays:[...o.values()]}}async function ip(e){let{available:t}=await zf.isAvailable();if(!t)throw Error(`unavailable`);let n=await Xd(()=>zf.requestAuthorization({read:e.map(e=>Vf[e]),write:[],requestHistoryAccess:!0})),r=e.filter(e=>n.readAuthorized?.includes(Vf[e]));if(!r.length)throw Error(`denied`);Ii({provider:Zf(),types:r}),zi(await rp(r,Gf))}async function ap(e){if(!(await Xd(()=>zf.requestAuthorization({read:[Vf[e]],write:[],requestHistoryAccess:!0}))).readAuthorized?.includes(Vf[e]))throw Error(`denied`);Ri([...new Set([...L().health.types,e])]),zi(await rp([e],Gf))}async function op(){let{connected:e,types:t,lastSyncAt:n}=L().health;if(!Xf()||!e||n&&Date.now()-new Date(n).getTime()<qf)return!1;let r=xr();try{let e=await rp(t,Kf);return r===xr()&&(zi(e),!0)}catch{return!1}}var sp={name:`ECDH`,namedCurve:`P-256`},cp=new TextEncoder().encode(`vestie-episode`);async function lp(){let e=L().lockScreen.keys;if(typeof e?.privateKey==`string`&&typeof e?.publicKey==`string`)return e;let t=xr(),n=await crypto.subtle.generateKey(sp,!0,[`deriveBits`]),r={privateKey:ue(await crypto.subtle.exportKey(`pkcs8`,n.privateKey)),publicKey:ue(await crypto.subtle.exportKey(`raw`,n.publicKey))};return xr()===t?(Ui({keys:r}),r):null}async function up(e,t){let n=await crypto.subtle.importKey(`pkcs8`,de(t),sp,!1,[`deriveBits`]),r=await crypto.subtle.importKey(`raw`,de(e.key),sp,!1,[]),i=await crypto.subtle.deriveBits({name:`ECDH`,public:r},n,256),a=await crypto.subtle.importKey(`raw`,i,`HKDF`,!1,[`deriveKey`]),o=await crypto.subtle.deriveKey({name:`HKDF`,hash:`SHA-256`,salt:new Uint8Array,info:cp},a,{name:`AES-GCM`,length:256},!1,[`decrypt`]),s=de(e.box),c=await crypto.subtle.decrypt({name:`AES-GCM`,iv:s.slice(0,12)},o,s.slice(12));return JSON.parse(new TextDecoder().decode(c))}function dp(e){if(![`start`,`stop`].includes(e?.type)||typeof e.at!=`string`)return null;let t=new Date(e.at).getTime();return Number.isFinite(t)?{type:e.type,at:new Date(Math.min(t,Date.now())).toISOString()}:null}var fp=null;function pp(){return rt()?(fp??=mp().finally(()=>{fp=null}),fp):Promise.resolve(null)}async function mp(){let e=L().lockScreen.keys;if(!e)return null;let t=xr(),n;try{n=await at()}catch(e){return console.error(`[episode-shortcut] Čakajúce epizódy sa nepodarilo načítať`,e),null}if(!n.length)return null;let r=[];for(let t of n)try{let n=dp(await up(t,e.privateKey));n&&r.push(n)}catch(e){console.warn(`[episode-shortcut] Čakajúcu epizódu sa nepodarilo otvoriť`,e)}if(xr()!==t)return null;let i=null;for(let e of r.sort((e,t)=>e.at.localeCompare(t.at))){let t=ri();e.type===`start`&&!t?(ii({startedAt:e.at}),i=`started`):e.type===`stop`&&t&&(oi(t.id,e.at<t.startedAt?t.startedAt:e.at),i=`stopped`)}try{await ot(n.map(e=>e.id))}catch(e){console.error(`[episode-shortcut] Čakajúce epizódy sa nepodarilo vymazať`,e)}return i}var hp=``;function gp(){hp=``}async function _p(){if(!rt())return;let e=xr(),t;try{t=await lp()}catch(e){console.error(`[episode-shortcut] Kľúč skratky sa nepodarilo vytvoriť`,e);return}if(!t||xr()!==e)return;let n={startedAt:ri()?.startedAt??null,liveActivity:L().lockScreen.liveActivity!==!1,publicKey:t.publicKey,labels:{title:z(`lockScreen.title`),since:z(`lockScreen.since`),stop:z(`lockScreen.stop`),started:z(`lockScreen.started`),already:z(`lockScreen.already`),stopped:z(`lockScreen.stopped`)}},r=JSON.stringify(n);if(r!==hp){hp=r;try{await it(n)}catch(e){hp=``,console.error(`[episode-shortcut] Skratku epizódy sa nepodarilo nastaviť`,e)}}}var vp;(function(e){e[e.Sunday=1]=`Sunday`,e[e.Monday=2]=`Monday`,e[e.Tuesday=3]=`Tuesday`,e[e.Wednesday=4]=`Wednesday`,e[e.Thursday=5]=`Thursday`,e[e.Friday=6]=`Friday`,e[e.Saturday=7]=`Saturday`})(vp||={});var yp=h(`LocalNotifications`,{web:()=>D(()=>import(`./web-iMLyTCLR.js`).then(e=>new e.LocalNotificationsWeb),[],import.meta.url)});function bp(e){return{from:j(N(new Date,-(e-1))),to:j()}}function xp(e){let t=new Map;for(let n of e)t.set(n,(t.get(n)??0)+1);return[...t].map(([e,t])=>({key:e,count:t})).sort((e,t)=>t.count-e.count)}var Sp=e=>e.length?e.reduce((e,t)=>e+t,0)/e.length:null;function Cp({from:e,to:t}){let{symptomLogs:n,episodes:r,medicationIntakes:i,medications:a,cycleEntries:o,sleepLogs:s}=Vi(),c=s.filter(n=>n.date>=e&&n.date<=t).sort((e,t)=>e.date.localeCompare(t.date)),l=n=>{let r=j(n);return r>=e&&r<=t},u=n.filter(e=>l(e.occurredAt)).sort((e,t)=>e.occurredAt.localeCompare(t.occurredAt)),d=r.filter(e=>l(e.startedAt)).sort((e,t)=>e.startedAt.localeCompare(t.startedAt)),f=i.filter(e=>l(e.takenAt)).sort((e,t)=>e.takenAt.localeCompare(t.takenAt)),p=new Set([...u.map(e=>j(e.occurredAt)),...d.map(e=>j(e.startedAt))]),m=[...u.map(Jr),...d.map(e=>e.intensity)].filter(e=>e!=null),h=d.filter(e=>e.endedAt).map(e=>(new Date(e.endedAt)-new Date(e.startedAt))/6e4),g=a.map(e=>{let t=f.filter(t=>t.medicationId===e.id);return{medication:e,count:t.length,effects:xp(t.map(e=>e.effect).filter(Boolean))}}).filter(e=>e.count>0).sort((e,t)=>t.count-e.count);return{from:e,to:t,logs:u,episodes:d,intakes:f,recordCount:u.length+d.length,symptomDays:p.size,episodeCount:d.length,avgIntensity:Sp(m),avgDurationMinutes:Sp(h),symptoms:xp([...u.flatMap(e=>e.symptoms.map(e=>e.key)),...d.flatMap(e=>(e.symptoms??[]).map(e=>e.key??e))]),triggers:xp(d.flatMap(e=>(e.triggers??[]).map(e=>e.key??e))),meds:g,periodDays:o.filter(n=>n.type===`period`&&n.date>=e&&n.date<=t).length,sleeps:c,avgSleepMinutes:Sp(c.map(e=>e.minutes)),sleepQuality:xp(c.map(e=>e.quality).filter(Boolean))}}var wp=85,Tp=8,Ep=3e3,Dp=12e3,Op=30,kp=5,Ap=10,jp=30,Mp=5,Np=[90,180,365],Pp=[90,180,365],Fp=[{key:`pressure_drop`,group:`weather`,icon:`trendingDown`,lags:[0,1],test:e=>e.pressureChange==null?null:e.pressureChange<=-6},{key:`pressure_rise`,group:`weather`,icon:`trendingUp`,lags:[0,1],test:e=>e.pressureChange==null?null:e.pressureChange>=6},{key:`humid`,group:`weather`,icon:`droplets`,lags:[0,1],test:e=>e.humidity==null?null:e.humidity>=wp},{key:`temp_swing`,group:`weather`,icon:`thermometer`,lags:[0,1],test:e=>e.tempChange==null?null:Math.abs(e.tempChange)>=Tp},{key:`short_sleep`,group:`sleep`,icon:`bed`,lags:[0,1],test:e=>e.sleep==null?null:e.sleep<360},{key:`poor_sleep`,group:`sleep`,icon:`moon`,lags:[0,1],test:e=>e.sleepQuality==null?null:e.sleepQuality===`poor`},{key:`high_steps`,group:`health`,icon:`dumbbell`,lags:[1],test:e=>e.steps==null?null:e.steps>=Dp},{key:`low_steps`,group:`health`,icon:`footprints`,lags:[1],test:e=>e.steps==null?null:e.steps<Ep},{key:`workout`,group:`workouts`,icon:`dumbbell`,lags:[0,1],test:e=>e.workoutMinutes==null?null:e.workoutMinutes>=Op},{key:`period`,group:`cycle`,icon:`droplet`,lags:[0,1],test:e=>!!e.periodWindow}];function Ip(){let{weather:e,health:t,cycleTracking:n}=L();return{weather:e.enabled,sleep:!0,health:t.connected&&t.types.includes(`steps`),workouts:t.connected&&t.types.includes(`workouts`),cycle:n===!0}}function Lp(){let{episodes:e,symptomLogs:t,sleepLogs:n,healthDays:r,weatherDays:i,cycleEntries:a}=Vi(),o=new Map,s=e=>(o.has(e)||o.set(e,{date:e,hard:!1,record:!1}),o.get(e));for(let t of e){let e=s(j(t.startedAt));e.hard=!0,e.record=!0}for(let e of t){let t=s(j(e.occurredAt));t.record=!0,(Jr(e)??0)>=5&&(t.hard=!0)}for(let e of n){let t=s(e.date);t.sleep=e.minutes,t.sleepQuality=e.quality??null,e.source===`manual`&&(t.record=!0)}for(let e of r){let t=s(e.date);t.steps=e.steps??null,t.workoutMinutes=e.workouts==null?null:e.workouts.filter(e=>e.type!==`walking`).reduce((e,t)=>e+t.minutes,0)}for(let e of i){let t=s(e.date);t.pressureChange=e.pressureChange,t.humidity=e.humidity,t.tempMax=e.tempMax}for(let e of o.values()){let t=o.get(j(N(M(e.date),-1)));e.tempChange=e.tempMax!=null&&t?.tempMax!=null?e.tempMax-t.tempMax:null}for(let e of a)if(e.type===`period`)for(let t=-2;t<=2;t++)s(j(N(M(e.date),t))).periodWindow=!0;return o}var Rp=[0];function zp(e){for(let t=Rp.length;t<=e;t++)Rp[t]=Rp[t-1]+Math.log(t);return Rp[e]}var Bp=(e,t)=>zp(e)-zp(t)-zp(e-t);function Vp(e,t,n,r){let i=t+r,a=e+n,o=0;for(let n=e;n<=Math.min(t,a);n++)o+=Math.exp(Bp(a,n)+Bp(i-a,t-n)-Bp(i,t));return o}function Hp(e,t,n,r){let i=0,a=0,o=0,s=0;for(let c of t){let t=e.test(c);if(t==null)continue;let l=e.lags.map(e=>j(N(M(c.date),e)));if(l.at(-1)>r)continue;let u=l.some(e=>n.get(e)?.hard);t?(i++,u&&a++):(o++,u&&s++)}let c=i?a/i:0,l=o?s/o:0,u=c-l,d=`none`;if(i<kp||o<Ap)d=`few`;else{let e=Vp(a,i,s,o);u>=.15&&c>=l*1.5&&e<.05?d=`strong`:u>=.08&&c>=l*1.25&&e<.2&&(d=`possible`)}return{key:e.key,group:e.group,icon:e.icon,withDays:i,withHard:a,withoutDays:o,withoutHard:s,rateWith:c,rateWithout:l,difference:u,strength:d}}var Up={strong:0,possible:1,none:2,few:3};function Wp({days:e=180,now:t=new Date}={}){let n=j(t),r=j(N(t,-(e-1))),i=Lp(),a=[...i.values()].filter(e=>e.record).map(e=>e.date).sort()[0],o=a&&a>r?a:r,s=a?cr(o,n).map(e=>i.get(e)??{date:e,hard:!1}):[],c=s.length,l=s.filter(e=>e.hard).length,u=Ip(),d=Fp.filter(e=>u[e.group]).map(e=>Hp(e,s,i,n)).filter(e=>e.withDays>0).sort((e,t)=>Up[e.strength]-Up[t.strength]||t.difference-e.difference),{episodes:f}=Vi(),p=f.filter(e=>j(e.startedAt)>=o);return{period:e,trackedDays:c,hardDays:l,enough:c>=jp&&l>=Mp,factors:d,logged:xp(p.flatMap(e=>(e.triggers??[]).map(e=>e.key??e)))}}var Gp=[`pressure_drop`,`pressure_rise`,`humid`,`temp_swing`];function Kp(e,{days:t,weather:n,alerts:r}){if(!n)return[];let i=t.get(e)??{},a=[];return i.pressureChange!=null&&i.pressureChange<=-6&&a.push({key:`pressure_drop`,amount:Math.round(-i.pressureChange)}),i.pressureChange!=null&&i.pressureChange>=6&&a.push({key:`pressure_rise`,amount:Math.round(i.pressureChange)}),i.humidity!=null&&i.humidity>=wp&&a.push({key:`humid`,amount:i.humidity}),i.tempChange!=null&&Math.abs(i.tempChange)>=Tp&&a.push({key:`temp_swing`,amount:Math.abs(i.tempChange)}),a.filter(e=>r.includes(e.key))}function qp({now:e=new Date}={}){let t=Lp(),n=Rf(),r=L().forecast.alerts??[],i=[0,1,2,3].map(i=>{let a=j(N(e,i)),o=Kp(a,{days:t,weather:n,alerts:r});return{date:a,offset:i,signals:o,level:o.length?`change`:`calm`}});return{days:i,next:i.find(e=>e.offset>0&&e.level===`change`)??null}}function Jp(e,t=new Date){let n=bp(e),r=N(t,-e),i={from:j(N(r,-(e-1))),to:j(r)};return{current:Cp(n),previous:Cp(i)}}function Yp(e=12,t=new Date){let n=[];for(let r=e-1;r>=0;r--){let e=new Date(t.getFullYear(),t.getMonth()-r,1),i=new Date(t.getFullYear(),t.getMonth()-r+1,0),a=Cp({from:j(e),to:j(i)});n.push({month:e,symptomDays:a.symptomDays,episodes:a.episodeCount})}return n}var Xp=[`morning`,`afternoon`,`evening`,`night`],Zp=e=>e>=5&&e<12?0:e>=12&&e<17?1:e>=17&&e<22?2:3;function Qp({from:e,to:t}){let n=Array.from({length:7},()=>[0,0,0,0]),r=0;for(let i of Vi().episodes){let a=j(i.startedAt);if(a<e||a>t)continue;let o=new Date(i.startedAt);n[(o.getDay()+6)%7][Zp(o.getHours())]++,r++}return{grid:n,total:r}}function $p({from:e,to:t},n=[-3,7]){let{cycleEntries:r,episodes:i}=Vi(),a=new Set(r.filter(e=>e.type===`period`).map(e=>e.date)),o=[...a].filter(e=>!a.has(j(N(M(e),-1)))).map(e=>M(e).getTime()),s=new Map;for(let e=n[0];e<=n[1];e++)s.set(e,0);let c=0;for(let n of i){let r=j(n.startedAt);if(r<e||r>t)continue;let i=M(r).getTime();for(let e of o){let t=Math.round((i-e)/864e5);if(s.has(t)){s.set(t,s.get(t)+1),c++;break}}}return{items:[...s].map(([e,t])=>({offset:e,count:t})),total:c,starts:o.length}}function em({from:e,to:t}){let n=Vi().episodes.filter(n=>{let r=j(n.startedAt);return r>=e&&r<=t});return{relief:xp(n.flatMap(e=>e.relief??[])),impact:xp(n.flatMap(e=>e.impact??[]).filter(e=>e!==`none`))}}function tm({from:e,to:t}){let{medications:n,medicationIntakes:r}=Vi(),i=M(e),a=M(t),o=[];for(let e=new Date(i.getFullYear(),i.getMonth(),1);e<=a;e=new Date(e.getFullYear(),e.getMonth()+1,1))o.push(e);let s=e=>{let t=M(e);return(t.getFullYear()-o[0].getFullYear())*12+t.getMonth()-o[0].getMonth()};return n.map(n=>{let i=r.filter(e=>e.medicationId===n.id).map(e=>j(e.takenAt)).filter(n=>n>=e&&n<=t).sort();if(!i.length)return null;let a=o.map(()=>0);for(let e of i)a[s(e)]++;return{medication:n,total:i.length,last:i.at(-1),months:o.map((e,t)=>({month:e,count:a[t]}))}}).filter(Boolean).sort((e,t)=>t.total-e.total)}function nm({from:e,to:t}){let{weatherDays:n,episodes:r}=Vi(),i=new Set(r.map(e=>j(e.startedAt)));return n.filter(n=>n.date>=e&&n.date<=t).sort((e,t)=>e.date.localeCompare(t.date)).map(e=>({...e,episode:i.has(e.date),estimated:Tf(e)}))}function rm({from:e,to:t}){let{episodes:n,weatherDays:r,healthDays:i}=Vi(),a=new Map(r.map(e=>[e.date,e])),o=n.filter(n=>{let r=j(n.startedAt);return r>=e&&r<=t}).sort((e,t)=>e.startedAt.localeCompare(t.startedAt)).map(e=>({episode:e,weather:a.get(j(e.startedAt))??null})).filter(e=>e.weather),s=i.filter(n=>n.date>=e&&n.date<=t),c=e=>e.length?e.reduce((e,t)=>e+t,0)/e.length:null,l=s.filter(e=>e.workouts!=null),u=e=>e.workouts.filter(e=>e.type!==`walking`);return{rows:o,drops:o.filter(e=>e.weather.pressureChange!=null&&e.weather.pressureChange<=-6).length,avgSteps:c(s.map(e=>e.steps).filter(e=>e!=null)),workoutTracked:l.length,workoutDays:l.filter(e=>u(e).length).length,workoutTypes:xp(l.flatMap(e=>u(e).map(e=>e.type))).slice(0,3)}}var im=class{constructor(e){this.value=e}toString(){return this.value}},am={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},om=e=>String(e).replace(/[&<>"']/g,e=>am[e]),sm=e=>new im(String(e??``));function cm(e){return e==null||e===!1||e===!0?``:e instanceof im?e.value:Array.isArray(e)?e.map(cm).join(``):om(e)}function K(e,...t){let n=e[0];for(let r=0;r<t.length;r++)n+=cm(t[r])+e[r+1];return new im(n)}var lm={activity:`
<svg
  class="lucide lucide-activity"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
</svg>
`,airVent:`
<svg
  class="lucide lucide-air-vent"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 17.5a2.5 2.5 0 1 1-4 2.03V12" />
  <path d="M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
  <path d="M6 8h12" />
  <path d="M6.6 15.572A2 2 0 1 0 10 17v-5" />
</svg>
`,arrowDown:`
<svg
  class="lucide lucide-arrow-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 5v14" />
  <path d="m19 12-7 7-7-7" />
</svg>
`,arrowUp:`
<svg
  class="lucide lucide-arrow-up"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m5 12 7-7 7 7" />
  <path d="M12 19V5" />
</svg>
`,audioWave:`
<svg
  class="lucide lucide-audio-waveform"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2" />
</svg>
`,battery:`
<svg
  class="lucide lucide-battery-low"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M22 14v-4" />
  <path d="M6 14v-4" />
  <rect x="2" y="6" width="16" height="12" rx="2" />
</svg>
`,bed:`
<svg
  class="lucide lucide-bed-double"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" />
  <path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
  <path d="M12 4v6" />
  <path d="M2 18h20" />
</svg>
`,bone:`
<svg
  class="lucide lucide-bone"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z" />
</svg>
`,brain:`
<svg
  class="lucide lucide-brain"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 18V5" />
  <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" />
  <path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5" />
  <path d="M17.997 5.125a4 4 0 0 1 2.526 5.77" />
  <path d="M18 18a4 4 0 0 0 2-7.464" />
  <path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517" />
  <path d="M6 18a4 4 0 0 1-2-7.464" />
  <path d="M6.003 5.125a4 4 0 0 0-2.526 5.77" />
</svg>
`,briefcase:`
<svg
  class="lucide lucide-briefcase"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  <rect width="20" height="14" x="2" y="6" rx="2" />
</svg>
`,bug:`
<svg
  class="lucide lucide-bug"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 20v-9" />
  <path d="M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z" />
  <path d="M14.12 3.88 16 2" />
  <path d="M21 21a4 4 0 0 0-3.81-4" />
  <path d="M21 5a4 4 0 0 1-3.55 3.97" />
  <path d="M22 13h-4" />
  <path d="M3 21a4 4 0 0 1 3.81-4" />
  <path d="M3 5a4 4 0 0 0 3.55 3.97" />
  <path d="M6 13H2" />
  <path d="m8 2 1.88 1.88" />
  <path d="M9 7.13V6a3 3 0 1 1 6 0v1.13" />
</svg>
`,bus:`
<svg
  class="lucide lucide-bus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 6v6" />
  <path d="M15 6v6" />
  <path d="M2 12h19.6" />
  <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
  <circle cx="7" cy="18" r="2" />
  <path d="M9 18h5" />
  <circle cx="16" cy="18" r="2" />
</svg>
`,bell:`
<svg
  class="lucide lucide-bell"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.268 21a2 2 0 0 0 3.464 0" />
  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
</svg>
`,bellRing:`
<svg
  class="lucide lucide-bell-ring"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.268 21a2 2 0 0 0 3.464 0" />
  <path d="M22 8c0-2.3-.8-4.3-2-6" />
  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
  <path d="M4 2C2.8 3.7 2 5.7 2 8" />
</svg>
`,calendar:`
<svg
  class="lucide lucide-calendar-days"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 2v3" />
  <path d="M16 2v3" />
  <rect x="3" y="3" width="18" height="18" rx="2" />
  <path d="M3 9h18" />
  <path d="M8 13h.01" />
  <path d="M12 13h.01" />
  <path d="M16 13h.01" />
  <path d="M8 17h.01" />
  <path d="M12 17h.01" />
  <path d="M16 17h.01" />
</svg>
`,camera:`
<svg
  class="lucide lucide-camera"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
  <circle cx="12" cy="13" r="3" />
</svg>
`,car:`
<svg
  class="lucide lucide-car"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
  <circle cx="7" cy="17" r="2" />
  <path d="M9 17h6" />
  <circle cx="17" cy="17" r="2" />
</svg>
`,calendarPlus:`
<svg
  class="lucide lucide-calendar-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 18h6" />
  <path d="M16 2v3" />
  <path d="M19 15v6" />
  <path d="M21 11.5V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h8.3" />
  <path d="M3 9h18" />
  <path d="M8 2v3" />
</svg>
`,chart:`
<svg
  class="lucide lucide-chart-column"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 3v16a2 2 0 0 0 2 2h16" />
  <path d="M18 17V9" />
  <path d="M13 17V5" />
  <path d="M8 17v-3" />
</svg>
`,check:`
<svg
  class="lucide lucide-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 6 9 17l-5-5" />
</svg>
`,chevronLeft:`
<svg
  class="lucide lucide-chevron-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 18-6-6 6-6" />
</svg>
`,chevronRight:`
<svg
  class="lucide lucide-chevron-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m9 18 6-6-6-6" />
</svg>
`,cigarette:`
<svg
  class="lucide lucide-cigarette"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h14" />
  <path d="M18 8c0-2.5-2-2.5-2-5" />
  <path d="M21 16a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
  <path d="M22 8c0-2.5-2-2.5-2-5" />
  <path d="M7 12v4" />
</svg>
`,clock:`
<svg
  class="lucide lucide-clock"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 6v6l4 2" />
</svg>
`,coffee:`
<svg
  class="lucide lucide-coffee"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 2v2" />
  <path d="M14 2v2" />
  <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />
  <path d="M6 2v2" />
</svg>
`,copy:`
<svg
  class="lucide lucide-copy"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
</svg>
`,undo:`
<svg
  class="lucide lucide-undo-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 14 4 9l5-5" />
  <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" />
</svg>
`,cloud:`
<svg
  class="lucide lucide-cloud"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
</svg>
`,cloudFog:`
<svg
  class="lucide lucide-cloud-fog"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
  <path d="M16 17H7" />
  <path d="M17 21H9" />
</svg>
`,cloudLightning:`
<svg
  class="lucide lucide-cloud-lightning"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973" />
  <path d="m13 12-3 5h4l-3 5" />
</svg>
`,cloudRain:`
<svg
  class="lucide lucide-cloud-rain"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
  <path d="M16 14v6" />
  <path d="M8 14v6" />
  <path d="M12 16v6" />
</svg>
`,cloudSun:`
<svg
  class="lucide lucide-cloud-sun"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 2v2" />
  <path d="m4.93 4.93 1.41 1.41" />
  <path d="M20 12h2" />
  <path d="m19.07 4.93-1.41 1.41" />
  <path d="M15.947 12.65a4 4 0 0 0-5.925-4.128" />
  <path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z" />
</svg>
`,delete:`
<svg
  class="lucide lucide-delete"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" />
  <path d="m12 9 6 6" />
  <path d="m18 9-6 6" />
</svg>
`,backup:`
<svg
  class="lucide lucide-database-backup"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <ellipse cx="12" cy="5" rx="9" ry="3" />
  <path d="M3 12a9 3 0 0 0 5 2.69" />
  <path d="M21 9.3V5" />
  <path d="M3 5v14a9 3 0 0 0 6.47 2.88" />
  <path d="M12 12v4h4" />
  <path d="M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16" />
</svg>
`,fileLock:`
<svg
  class="lucide lucide-file-lock"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 9.8V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3" />
  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
  <path d="M9 17v-2a2 2 0 0 0-4 0v2" />
  <rect width="8" height="5" x="3" y="17" rx="1" />
</svg>
`,download:`
<svg
  class="lucide lucide-download"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 15V3" />
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <path d="m7 10 5 5 5-5" />
</svg>
`,upload:`
<svg
  class="lucide lucide-upload"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3v12" />
  <path d="m17 8-5-5-5 5" />
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
</svg>
`,droplet:`
<svg
  class="lucide lucide-droplet"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
</svg>
`,droplets:`
<svg
  class="lucide lucide-droplets"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z" />
  <path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" />
</svg>
`,dumbbell:`
<svg
  class="lucide lucide-dumbbell"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z" />
  <path d="m2.5 21.5 1.4-1.4" />
  <path d="m20.1 3.9 1.4-1.4" />
  <path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z" />
  <path d="m9.6 14.4 4.8-4.8" />
</svg>
`,ear:`
<svg
  class="lucide lucide-ear"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0" />
  <path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4" />
</svg>
`,ellipsis:`
<svg
  class="lucide lucide-ellipsis"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="1" />
  <circle cx="19" cy="12" r="1" />
  <circle cx="5" cy="12" r="1" />
</svg>
`,externalLink:`
<svg
  class="lucide lucide-external-link"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 3h6v6" />
  <path d="M10 14 21 3" />
  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
</svg>
`,eye:`
<svg
  class="lucide lucide-eye"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
  <circle cx="12" cy="12" r="3" />
</svg>
`,fileText:`
<svg
  class="lucide lucide-file-text"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
  <path d="M10 9H8" />
  <path d="M16 13H8" />
  <path d="M16 17H8" />
</svg>
`,flower:`
<svg
  class="lucide lucide-flower-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1" />
  <circle cx="12" cy="8" r="2" />
  <path d="M12 10v12" />
  <path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z" />
  <path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z" />
</svg>
`,footprints:`
<svg
  class="lucide lucide-footprints"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z" />
  <path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z" />
  <path d="M16 17h4" />
  <path d="M4 13h4" />
</svg>
`,gauge:`
<svg
  class="lucide lucide-gauge"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m12 14 4-4" />
  <path d="M3.34 19a10 10 0 1 1 17.32 0" />
</svg>
`,glassWater:`
<svg
  class="lucide lucide-glass-water"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z" />
  <path d="M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0" />
</svg>
`,globe:`
<svg
  class="lucide lucide-globe"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
  <path d="M2 12h20" />
</svg>
`,home:`
<svg
  class="lucide lucide-house"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
</svg>
`,hourglass:`
<svg
  class="lucide lucide-hourglass"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 22h14" />
  <path d="M5 2h14" />
  <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" />
  <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
</svg>
`,info:`
<svg
  class="lucide lucide-info"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 16v-4" />
  <path d="M12 8h.01" />
</svg>
`,keyRound:`
<svg
  class="lucide lucide-key-round"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
  <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
</svg>
`,languages:`
<svg
  class="lucide lucide-languages"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m5 8 6 6" />
  <path d="m4 14 6-6 2-3" />
  <path d="M2 5h12" />
  <path d="M7 2h1" />
  <path d="m22 22-5-10-5 10" />
  <path d="M14 18h6" />
</svg>
`,lock:`
<svg
  class="lucide lucide-lock"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
</svg>
`,lockKeyhole:`
<svg
  class="lucide lucide-lock-keyhole"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="16" r="1" />
  <rect x="3" y="10" width="18" height="12" rx="2" />
  <path d="M7 10V7a5 5 0 0 1 10 0v3" />
</svg>
`,logOut:`
<svg
  class="lucide lucide-log-out"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m16 17 5-5-5-5" />
  <path d="M21 12H9" />
  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
</svg>
`,mapPin:`
<svg
  class="lucide lucide-map-pin"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
  <circle cx="12" cy="10" r="3" />
</svg>
`,messages:`
<svg
  class="lucide lucide-messages-square"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
  <path d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1" />
</svg>
`,minus:`
<svg
  class="lucide lucide-minus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
</svg>
`,monitor:`
<svg
  class="lucide lucide-monitor"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="20" height="14" x="2" y="3" rx="2" />
  <line x1="8" x2="16" y1="21" y2="21" />
  <line x1="12" x2="12" y1="17" y2="21" />
</svg>
`,moon:`
<svg
  class="lucide lucide-moon"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
</svg>
`,music:`
<svg
  class="lucide lucide-eighth-notes"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19" />
  <circle cx="18" cy="16" r="3" />
  <circle cx="6" cy="19" r="3" />
</svg>
`,note:`
<svg
  class="lucide lucide-notebook-pen"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" />
  <path d="M2 6h4" />
  <path d="M2 10h4" />
  <path d="M2 14h4" />
  <path d="M2 18h4" />
  <path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
</svg>
`,orbit:`
<svg
  class="lucide lucide-orbit"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20.341 6.484A10 10 0 0 1 10.266 21.85" />
  <path d="M3.659 17.516A10 10 0 0 1 13.74 2.152" />
  <circle cx="12" cy="12" r="3" />
  <circle cx="19" cy="5" r="2" />
  <circle cx="5" cy="19" r="2" />
</svg>
`,pencil:`
<svg
  class="lucide lucide-pencil"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
  <path d="m15 5 4 4" />
</svg>
`,pill:`
<svg
  class="lucide lucide-pill"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
  <path d="m8.5 8.5 7 7" />
</svg>
`,plane:`
<svg
  class="lucide lucide-plane"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
</svg>
`,play:`
<svg
  class="lucide lucide-play"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
</svg>
`,plus:`
<svg
  class="lucide lucide-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="M12 5v14" />
</svg>
`,printer:`
<svg
  class="lucide lucide-printer"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
  <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
  <rect x="6" y="14" width="12" height="8" rx="1" />
</svg>
`,refresh:`
<svg
  class="lucide lucide-refresh-cw"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
  <path d="M21 3v5h-5" />
  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
  <path d="M8 16H3v5" />
</svg>
`,rotate3d:`
<svg
  class="lucide lucide-rotate-3d"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15.194 13.707 3.814 1.86-1.86 3.814" />
  <path d="M16.47214 7.52786 A 5 10 0 1 0 13 21.79796" />
  <path d="M21.79796 11 A 10 5 0 1 0 19 15.57071" />
</svg>
`,sailboat:`
<svg
  class="lucide lucide-sailboat"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 2v15" />
  <path d="M7 22a4 4 0 0 1-4-4 1 1 0 0 1 1-1h16a1 1 0 0 1 1 1 4 4 0 0 1-4 4z" />
  <path d="M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z" />
</svg>
`,scanFace:`
<svg
  class="lucide lucide-scan-face"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 7V5a2 2 0 0 1 2-2h2" />
  <path d="M17 3h2a2 2 0 0 1 2 2v2" />
  <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
  <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
  <path d="M8 14s1.5 2 4 2 4-2 4-2" />
  <path d="M9 9h.01" />
  <path d="M15 9h.01" />
</svg>
`,fingerprint:`
<svg
  class="lucide lucide-fingerprint-pattern"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
  <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
  <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
  <path d="M2 12a10 10 0 0 1 18-6" />
  <path d="M2 16h.01" />
  <path d="M21.8 16c.2-2 .131-5.354 0-6" />
  <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
  <path d="M8.65 22c.21-.66.45-1.32.57-2" />
  <path d="M9 6.8a6 6 0 0 1 9 5.2v2" />
</svg>
`,search:`
<svg
  class="lucide lucide-search"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21 21-4.34-4.34" />
  <circle cx="11" cy="11" r="8" />
</svg>
`,shield:`
<svg
  class="lucide lucide-shield-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  <path d="m9 12 2 2 4-4" />
</svg>
`,shoppingBag:`
<svg
  class="lucide lucide-shopping-bag"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 10a4 4 0 0 1-8 0" />
  <path d="M3.103 6.034h17.794" />
  <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />
</svg>
`,smartphone:`
<svg
  class="lucide lucide-smartphone"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
  <path d="M12 18h.01" />
</svg>
`,snowflake:`
<svg
  class="lucide lucide-snowflake"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m10 20-1.25-2.5L6 18" />
  <path d="M10 4 8.75 6.5 6 6" />
  <path d="m14 20 1.25-2.5L18 18" />
  <path d="m14 4 1.25 2.5L18 6" />
  <path d="m17 21-3-6h-4" />
  <path d="m17 3-3 6 1.5 3" />
  <path d="M2 12h6.5L10 9" />
  <path d="m20 10-1.5 2 1.5 2" />
  <path d="M22 12h-6.5L14 15" />
  <path d="m4 10 1.5 2L4 14" />
  <path d="m7 21 3-6-1.5-3" />
  <path d="m7 3 3 6h4" />
</svg>
`,sparkles:`
<svg
  class="lucide lucide-sparkles"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
  <path d="M20 2v4" />
  <path d="M22 4h-4" />
  <circle cx="4" cy="20" r="2" />
</svg>
`,stop:`
<svg
  class="lucide lucide-square"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
</svg>
`,stethoscope:`
<svg
  class="lucide lucide-stethoscope"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 2v2" />
  <path d="M5 2v2" />
  <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
  <path d="M8 15a6 6 0 0 0 12 0v-3" />
  <circle cx="20" cy="10" r="2" />
</svg>
`,sun:`
<svg
  class="lucide lucide-sun"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="4" />
  <path d="M12 2v2" />
  <path d="M12 20v2" />
  <path d="m4.93 4.93 1.41 1.41" />
  <path d="m17.66 17.66 1.41 1.41" />
  <path d="M2 12h2" />
  <path d="M20 12h2" />
  <path d="m6.34 17.66-1.41 1.41" />
  <path d="m19.07 4.93-1.41 1.41" />
</svg>
`,thermometer:`
<svg
  class="lucide lucide-thermometer"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
</svg>
`,thermometerSun:`
<svg
  class="lucide lucide-thermometer-sun"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 2v2" />
  <path d="M12 8a4 4 0 0 0-1.645 7.647" />
  <path d="M2 12h2" />
  <path d="M20 14.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z" />
  <path d="m4.93 4.93 1.41 1.41" />
  <path d="m6.34 17.66-1.41 1.41" />
</svg>
`,timer:`
<svg
  class="lucide lucide-timer"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="10" x2="14" y1="2" y2="2" />
  <line x1="12" x2="15" y1="14" y2="11" />
  <circle cx="12" cy="14" r="8" />
</svg>
`,trash:`
<svg
  class="lucide lucide-trash"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 11v6" />
  <path d="M14 11v6" />
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  <path d="M3 6h18" />
  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
</svg>
`,trendingDown:`
<svg
  class="lucide lucide-trending-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 17h6v-6" />
  <path d="m22 17-8.5-8.5-5 5L2 7" />
</svg>
`,trendingUp:`
<svg
  class="lucide lucide-trending-up"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 7h6v6" />
  <path d="m22 7-8.5 8.5-5-5L2 17" />
</svg>
`,user:`
<svg
  class="lucide lucide-circle-user-round"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17.925 20.056a6 6 0 0 0-11.851.001" />
  <circle cx="12" cy="11" r="4" />
  <circle cx="12" cy="12" r="10" />
</svg>
`,users:`
<svg
  class="lucide lucide-users"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
  <path d="M16 3.128a4 4 0 0 1 0 7.744" />
  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
  <circle cx="9" cy="7" r="4" />
</svg>
`,utensils:`
<svg
  class="lucide lucide-utensils"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
  <path d="M7 2v20" />
  <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
</svg>
`,volume:`
<svg
  class="lucide lucide-volume-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
  <path d="M16 9a5 5 0 0 1 0 6" />
  <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
</svg>
`,watch:`
<svg
  class="lucide lucide-watch"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 10v2.2l1.6 1" />
  <path d="m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05" />
  <path d="m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05" />
  <circle cx="12" cy="12" r="6" />
</svg>
`,wine:`
<svg
  class="lucide lucide-wine"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 22h8" />
  <path d="M7 10h10" />
  <path d="M12 15v7" />
  <path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z" />
</svg>
`,waves:`
<svg
  class="lucide lucide-waves-horizontal"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 12q2.5 2 5 0t5 0 5 0 5 0" />
  <path d="M2 19q2.5 2 5 0t5 0 5 0 5 0" />
  <path d="M2 5q2.5 2 5 0t5 0 5 0 5 0" />
</svg>
`,wind:`
<svg
  class="lucide lucide-wind"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12.8 19.6A2 2 0 1 0 14 16H2" />
  <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2" />
  <path d="M9.8 4.4A2 2 0 1 1 11 8H2" />
</svg>
`,x:`
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`,zap:`
<svg
  class="lucide lucide-zap"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" />
</svg>
`};Object.keys(lm);function q(e,{size:t=24,label:n,strokeWidth:r=1.75}={}){let i=lm[e];if(!i)return console.warn(`[icons] Neznáma ikona: ${e}`),sm(``);let a=n?`role="img" aria-label="${om(n)}"`:`aria-hidden="true" focusable="false"`;return sm(i.trim().replace(`<svg`,`<svg ${a}`).replace(`class="lucide`,`class="icon lucide`).replace(`width="24"`,`width="${t}"`).replace(`height="24"`,`height="${t}"`).replace(`stroke-width="2"`,`stroke-width="${r}"`))}var um=(e,t)=>t==null||t===!1?``:K` ${sm(e)}="${t}"`,dm=(e,t)=>t?sm(` ${e}`):``;function fm(e={}){return sm(Object.entries(e).map(([e,t])=>` data-${e}="${om(t)}"`).join(``))}function J({header:e=``,body:t,footer:n=``,nav:r=``,variant:i=``,form:a=!1}){let o=K`
    ${e}
    <div class="screen__body">${t}</div>
    ${n?K`<div class="screen__footer">${n}</div>`:``}
    ${r}`;return a?K`<form class="screen ${i}" novalidate>${o}</form>`:K`<div class="screen ${i}">${o}</div>`}var pm=(e,t,{header:n}={})=>J({variant:n?``:`screen--tab`,header:n,body:t,nav:_m(e)});function Y({back:e,backAction:t,step:n,total:r}={}){return K`
    <header class="screen__header">
      ${e||t?K`<button type="button" class="icon-btn" data-action="${t??`back`}"${um(`data-fallback`,e)} aria-label="${z(`common.back`)}">
            ${q(`chevronLeft`)}
          </button>`:K`<span class="topbar__spacer"></span>`}
      ${n?K`<div class="progress">
            <span class="visually-hidden">${z(`common.stepOf`,{step:n,total:r})}</span>
            ${Array.from({length:r},(e,t)=>K`<span class="progress__seg ${t<n?`is-done`:``}" aria-hidden="true"></span>`)}
          </div>`:K`<span class="progress"></span>`}
      <span class="topbar__spacer"></span>
    </header>`}var mm=[{key:`today`,path:`/today`,icon:`home`},{key:`calendar`,path:`/calendar`,icon:`calendar`},{key:`insights`,path:`/insights`,icon:`chart`},{key:`treatment`,path:`/treatment`,icon:`pill`}],hm=(e,t)=>K`
  <a class="tabbar__item" href="#${e.path}" data-replace${e.key===t?sm(` aria-current="page"`):``}>
    <span class="tabbar__icon">${q(e.icon)}</span>
    ${z(`nav.${e.key}`)}
  </a>`;function gm(){let e=ri();return e?K`
      <button type="button" class="tabbar__fab tabbar__fab--live" data-action="stopEpisode" data-id="${e.id}">
        <span class="tabbar__fab-circle" aria-hidden="true">${q(`stop`,{size:24,strokeWidth:2.5})}</span>
        <span class="tabbar__fab-label">${z(`nav.stopEpisode`)}</span>
      </button>`:K`
    <button type="button" class="tabbar__fab" data-action="startEpisode">
      <span class="tabbar__fab-circle" aria-hidden="true">${q(`play`,{size:28,strokeWidth:2.5})}</span>
      <span class="tabbar__fab-label">${z(`nav.startEpisode`)}</span>
    </button>`}function _m(e){let[t,n,r,i]=mm;return K`
    <nav class="tabbar" aria-label="${z(`nav.label`)}">
      ${hm(t,e)}${hm(n,e)}${gm()}${hm(r,e)}${hm(i,e)}
    </nav>`}var vm=()=>K`<a href="#/profile" class="icon-btn" aria-label="${z(`nav.profile`)}">${q(`user`)}</a>`,ym=e=>K`
  <header class="tab-title">
    <h1 class="screen-title" tabindex="-1">${e}</h1>
    ${vm()}
  </header>`;function X({label:e,variant:t=`primary`,action:n,type:r=`button`,iconName:i,block:a=!1,compact:o=!1,disabled:s=!1,data:c,id:l}){return K`<button type="${r}" class="${[`btn`,`btn--${t}`,a&&`btn--block`,o&&`btn--compact`].filter(Boolean).join(` `)}"${um(`id`,l)}${um(`data-action`,n)}${fm(c)}${dm(`disabled`,s)}>
    ${i?q(i,{size:20}):``}<span>${e}</span>
  </button>`}var bm=e=>e?``:K`<p class="info-note web-preview-note">${q(`info`,{size:20})}<span>${z(`webPreview.text`)}</span></p>`;function xm({name:e,type:t=`radio`,options:n,selected:r,legend:i}){let a=new Set([].concat(r??[]));return K`
    <fieldset class="options">
      ${i?K`<legend class="visually-hidden">${i}</legend>`:``}
      ${n.map(n=>K`
          <label class="option option--${t}">
            <input type="${t}" name="${e}" value="${n.value}" id="${e}-${n.value}"${dm(`checked`,a.has(n.value))} />
            <span class="option__control">${q(`check`,{size:16,strokeWidth:3})}</span>
            <span class="option__label">${n.label}</span>
          </label>`)}
    </fieldset>`}function Sm({name:e,options:t,selected:n,legend:r}){return K`
    <fieldset class="segmented">
      ${r?K`<legend class="visually-hidden">${r}</legend>`:``}
      ${t.map(t=>K`
          <label class="segmented__item">
            <input type="radio" name="${e}" value="${t.value}" id="${e}-${t.value}"${dm(`checked`,t.value===n)} />
            <span>${t.label}</span>
          </label>`)}
    </fieldset>`}function Z({label:e,name:t,type:n=`text`,value:r=``,placeholder:i,hint:a,optional:o=!1,required:s=!1,multiline:c=!1,autocomplete:l=`off`,maxlength:u=120}){let d=`f-${t}`,f=[a&&`${d}-hint`,`${d}-error`].filter(Boolean).join(` `),p=c?K`<textarea class="field__input" id="${d}" name="${t}"${um(`placeholder`,i)} maxlength="1000" aria-describedby="${f}">${r}</textarea>`:K`<input class="field__input" id="${d}" name="${t}" type="${n}" value="${r}"${um(`placeholder`,i)}${um(`autocomplete`,l)}${n===`text`?um(`maxlength`,u):``}${dm(`required`,s)} aria-describedby="${f}" />`;return K`
    <div class="field">
      <label class="field__label" for="${d}">
        ${e}${o?K` <span class="field__optional">(${z(`common.optional`)})</span>`:``}
      </label>
      ${p}
      ${a?K`<p class="field__hint" id="${d}-hint">${a}</p>`:``}
      <p class="field__error" id="${d}-error" hidden></p>
    </div>`}function Cm(e,t,n){let r=e.querySelector(`#f-${t}`),i=e.querySelector(`#f-${t}-error`);i&&(i.textContent=n,i.hidden=!1),r?.setAttribute(`aria-invalid`,`true`),r?.focus()}function wm(e){if(e?.getAttribute?.(`aria-invalid`)!==`true`)return;e.removeAttribute(`aria-invalid`);let t=document.getElementById(`${e.id}-error`);t&&(t.hidden=!0)}function Tm({name:e,label:t,hint:n,checked:r,iconName:i}){return K`
    <label class="list__row list__row--switch" for="f-${e}">
      ${i?q(i):``}
      <span class="list__text">
        <span class="list__label">${t}</span>
        ${n?K`<span class="list__hint" id="f-${e}-hint">${n}</span>`:``}
      </span>
      <input class="switch" type="checkbox" role="switch" id="f-${e}" name="${e}"${dm(`checked`,r)}${n?K` aria-describedby="f-${e}-hint"`:``} />
    </label>`}var Em=(e,{live:t=!1,neutral:n=!1}={})=>K`<span class="chip ${t?`chip--live`:``} ${n?`chip--neutral`:``}">${e}</span>`;function Dm(e,t,{href:n,label:r}){let[i,a=``]=e.split(`{${t}}`);return K`${i}<a href="${n}">${r}</a>${a}`}var Om=(e,{large:t=!1}={})=>K`<span class="icon-badge ${t?`icon-badge--lg`:``}">${q(e,{size:t?34:22})}</span>`,km=e=>e.charAt(0).toLocaleUpperCase(po())+e.slice(1);function Am(e=new Date){return km(new Intl.DateTimeFormat(po(),{weekday:`long`,day:`numeric`,month:`long`,year:`numeric`}).format(e))}function jm(e){return new Intl.DateTimeFormat(po(),{hour:`2-digit`,minute:`2-digit`}).format(new Date(e))}function Mm(e){let t=new Date(e),n=new Date;return t.toDateString()===n.toDateString()?jm(t):new Intl.DateTimeFormat(po(),{day:`numeric`,month:`numeric`,hour:`2-digit`,minute:`2-digit`}).format(t)}function Nm(e){return new Intl.DateTimeFormat(po(),{day:`numeric`,month:`short`,year:`numeric`,hour:`2-digit`,minute:`2-digit`}).format(new Date(e))}function Pm(e){return new Intl.DateTimeFormat(po(),{day:`numeric`,month:`numeric`,year:`numeric`}).format(new Date(e))}function Fm(e){return km(new Intl.DateTimeFormat(po(),{month:`long`,year:`numeric`}).format(e))}function Im(e){return new Intl.NumberFormat(po(),{minimumFractionDigits:1,maximumFractionDigits:1}).format(e)}function Lm(e,t){return new Intl.NumberFormat(po(),{style:`currency`,currency:t}).format(e)}function Rm(e){return zm(0,Math.round(e)*6e4)}function zm(e,t=new Date){let n=Math.max(0,Math.floor((new Date(t)-new Date(e))/6e4));if(n<1)return z(`duration.underMinute`);if(n<60)return z(`duration.minutes`,{m:n});let r=Math.floor(n/60),i=n%60;return i?z(`duration.hoursMinutes`,{h:r,m:i}):z(`duration.hours`,{h:r})}var Bm=e=>e.price??Lm(e.amount,e.currency),Vm=[`weather`,`forecast`,`finder`,`stats`,`health`,`report`],Hm={weather:`gauge`,forecast:`bellRing`,finder:`search`,stats:`chart`,health:`watch`,report:`fileText`},Um={clear:`sun`,partly:`cloudSun`,cloudy:`cloud`,fog:`cloudFog`,rain:`cloudRain`,snow:`snowflake`,storm:`cloudLightning`},Wm=e=>e.charAt(0).toLocaleUpperCase(po())+e.slice(1);function Gm(e){let t=Math.round(e);return t>0?`+${t}`:t<0?`−${Math.abs(t)}`:`0`}var Km=e=>z(`plus.weather.hpa`,{value:Math.round(e)}),qm=[{key:`low`,below:1e3},{key:`normal`,below:1021},{key:`high`,below:1030},{key:`veryHigh`,below:1/0}],Jm=e=>qm.find(t=>Math.round(e)<t.below).key,Ym=e=>z(`plus.weather.hpa`,{value:Gm(e)}),Xm=e=>z(`plus.weather.temps`,{min:e.tempMin,max:e.tempMax}),Zm=e=>z(`plus.weather.conditions.${e}`),Qm=e=>new Intl.NumberFormat(po()).format(Math.round(e)),$m=e=>Wm(new Intl.DateTimeFormat(po(),{weekday:`long`}).format(e)),eh=e=>new Intl.DateTimeFormat(po(),{day:`numeric`,month:`numeric`}).format(e);function th(e){return e===j()?z(`plus.forecast.today`):e===j(N(new Date,1))?z(`plus.forecast.tomorrow`):$m(M(e))}var nh=e=>Zf()===`apple_health`?`${e}Ios`:e,rh=e=>z(e===`health`?nh(`plus.features.health.text`):`plus.features.${e}.text`);function ih(e,{status:t}={}){let n=R(),r=e===`report`?`#/report`:`#/plus/${e}`;return K`
    <a class="list__row" href="${n?r:`#/plus?from=${e}`}">
      ${q(Hm[e])}
      <span class="list__text">
        <span class="list__label">${z(`plus.features.${e}.title`)}</span>
        ${n?``:K`<span class="list__hint">${rh(e)}</span>`}
      </span>
      ${n&&t?K`<span class="list__value">${t}</span>`:``}
      ${n?``:q(`lock`,{size:18,label:z(`plus.lockedLabel`)})}
      ${q(`chevronRight`,{size:20})}
    </a>`}function ah(e){let{weather:t,forecast:n,health:r}=L();return e===`weather`?z(t.enabled?`common.on`:`common.off`):e===`forecast`?z(n.enabled?`common.on`:`common.off`):e===`health`?z(r.connected?`plus.health.connected`:`plus.health.notConnected`):``}function oh(){return K`
    <section class="section" aria-labelledby="plus-title">
      <h2 class="section-title plus-title" id="plus-title">${z(`plus.name`)}${R()?``:Em(z(`plus.tryChip`))}</h2>
      <div class="list">${[`forecast`,`finder`,`stats`,`weather`].map(e=>ih(e,{status:ah(e)}))}</div>
    </section>`}function sh(e){if(!R())return``;let{weather:t,health:n}=L(),r=t.enabled?ji(e):null,i=n.connected?Fi(e):null,a=i?.steps!=null||i?.workouts?.length?i:null;return!r&&!a?``:K`
    <ul class="day-context">
      ${r?K`<li>
            ${q(Um[r.condition]??`cloud`,{size:20})}
            <span>${[Km(r.pressure),r.pressureChange==null?``:z(`plus.weather.changeShort`,{value:Ym(r.pressureChange)}),Zm(r.condition),Xm(r),Tf(r)?z(`plus.weather.estimateWord`):``].filter(Boolean).join(` · `)}</span>
          </li>`:``}
      ${a?.steps==null?``:K`<li>${q(`footprints`,{size:20})}<span>${z(`plus.health.stepsValue`,{value:Qm(a.steps)})}</span></li>`}
      ${a?.workouts?.length?K`<li>${q(`dumbbell`,{size:20})}<span>${a.workouts.map(ch).join(`, `)}</span></li>`:``}
    </ul>`}var ch=e=>`${z(`plus.health.workouts.${e.type}`)} ${Rm(e.minutes)}`,lh=e=>z(`plus.forecast.signals.${e.key}`,{amount:e.amount}),uh=e=>e.signals[0];function dh(e){return K`<span class="level level--${e}">${q(e===`calm`?`check`:`bellRing`,{size:16})}${z(`plus.forecast.levels.${e}`)}</span>`}function fh(){if(!R()||!L().forecast.enabled)return``;let{next:e}=qp();if(!e)return``;let t=uh(e);return K`
    <a class="card forecast-card forecast-card--${e.level}" href="#/plus/forecast">
      <span class="forecast-card__head">
        <span class="forecast-card__title">${z(`plus.forecast.cardTitle`,{day:th(e.date)})}</span>
        ${dh(e.level)}
      </span>
      <span class="forecast-card__text">${lh(t)}</span>
    </a>`}var ph=1,mh=[2,3],hh=`reminders`,gh=`forecast-private`,_h=[`forecast`],vh=3,yh=0,bh=e=>{let[t,n]=e.split(`:`).map(Number);return{hour:t,minute:n}};async function xh(){if(!Ge())return!0;let{display:e}=await yp.checkPermissions();return e===`granted`||(await Xd(()=>yp.requestPermissions())).display===`granted`}async function Sh(){return(await yp.checkPermissions()).display===`granted`}async function Ch(){qe()&&(await yp.createChannel({id:hh,name:z(`notifications.channelReminders`),importance:vh}),await yp.createChannel({id:gh,name:z(`notifications.channelForecast`),importance:vh,visibility:yh}),await Promise.all(_h.map(e=>yp.deleteChannel({id:e}).catch(()=>{}))))}async function wh(){if(Ge())try{await yp.cancel({notifications:[{id:ph}]});let{reminder:e}=L();if(!e.enabled||!await Sh())return;await Ch(),await yp.schedule({notifications:[{id:ph,channelId:hh,title:z(`app.name`),body:z(`notifications.reminderBody`),isExactNotification:!1,schedule:{on:bh(e.time),allowWhileIdle:!0}}]})}catch(e){console.error(`[notifications] Pripomienku sa nepodarilo naplánovať`,e)}}function Th(){let{hour:e,minute:t}=bh(L().forecast.time),n=new Date;return qp().days.filter(e=>(e.offset===1||e.offset===2)&&e.level===`change`).map(n=>{let r=N(M(n.date),-1);return r.setHours(e,t,0,0),{day:n,at:r}}).filter(({at:e})=>e>n).map(({day:e,at:t})=>({id:mh[e.offset-1],channelId:gh,title:z(`plus.forecast.cardTitle`,{day:z(`plus.forecast.tomorrow`)}),body:lh(uh(e)),isExactNotification:!1,schedule:{at:t,allowWhileIdle:!0}}))}async function Eh(){if(Ge())try{await yp.cancel({notifications:mh.map(e=>({id:e}))});let{forecast:e,weather:t}=L();if(!R()||!e.enabled||!e.notify||!t.enabled||!Rf()||!await Sh())return;let n=Th();if(!n.length)return;await Ch(),await yp.schedule({notifications:n})}catch(e){console.error(`[notifications] Upozornenie sa nepodarilo naplánovať`,e)}}var Dh=()=>Promise.all([wh(),Eh()]);async function Oh(){if(Ge())try{await yp.cancel({notifications:[ph,...mh].map(e=>({id:e}))})}catch(e){console.error(`[notifications] Upozornenia sa nepodarilo zrušiť`,e)}}function Q(e,{actionLabel:t,onAction:n,duration:r}={}){let i=document.getElementById(`toast-region`),a=document.createElement(`div`);a.className=`toast`;let o=document.createElement(`span`);o.textContent=e,a.append(o);let s=setTimeout(c,r??(t?6e3:3500));function c(){clearTimeout(s),Md(a,()=>a.remove())}if(t){let e=document.createElement(`button`);e.type=`button`,e.className=`toast__action`,e.textContent=t,e.addEventListener(`click`,()=>{c(),n?.()}),a.append(e)}i.replaceChildren(a),jd(a)}function kh({title:e,text:t,closeLabel:n=z(`common.close`)}){let r=document.getElementById(`dialog`);return r.setAttribute(`aria-labelledby`,`dialog-title`),r.innerHTML=String(K`
    <h2 class="dialog__title" id="dialog-title">${e}</h2>
    ${t?K`<p class="dialog__text">${t}</p>`:``}
    <form method="dialog" class="dialog__actions">
      <button class="btn btn--primary btn--block" value="close" autofocus>${n}</button>
    </form>`),new Promise(e=>{let t=!1,n=()=>{t||(t=!0,e())};r.querySelector(`form`).addEventListener(`submit`,n),r.addEventListener(`close`,n,{once:!0}),r.showModal(),Nd(r)})}function Ah({title:e,text:t,choices:n,cancelLabel:r=z(`common.cancel`)}){let i=document.getElementById(`dialog`),a=[t].flat().filter(Boolean);i.setAttribute(`aria-labelledby`,`dialog-title`),i.innerHTML=String(K`
    <h2 class="dialog__title" id="dialog-title">${e}</h2>
    ${a.map(e=>K`<p class="dialog__text">${e}</p>`)}
    <form method="dialog" class="dialog__actions">
      ${n.map(({value:e,label:t,variant:n=`primary`})=>K`<button class="btn btn--${n} btn--block" value="${e}">${t}</button>`)}
      <button class="btn btn--ghost btn--block" value="cancel" autofocus>${r}</button>
    </form>`);let o=n.map(e=>e.value),s=e=>o.includes(e)?e:null;return new Promise(e=>{let t=!1,n=n=>{t||(t=!0,e(n))};i.returnValue=``,i.querySelector(`form`).addEventListener(`submit`,e=>n(s(e.submitter?.value))),i.addEventListener(`close`,()=>n(s(i.returnValue)),{once:!0}),i.showModal(),Nd(i)})}async function jh({title:e,text:t,confirmLabel:n,cancelLabel:r}){return await Ah({title:e,text:t,choices:[{value:`confirm`,label:n}],cancelLabel:r})===`confirm`}var Mh=`<?xml version="1.0" encoding="UTF-8"?>
<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 573.28 138.03">
  <defs>
    <style>
      .cls-1 {
        fill: #f97c5f;
      }

      .cls-2 {
        fill: #1d262d;
      }
    </style>
  </defs>
  <g>
    <path class="cls-1" d="M101.68,39.33l-3.1-.16c-1.11-.05-2.12.73-2.32,1.84-.79,4.33-2.04,11.15-3.29,17.99-1.14,6.21-2.28,12.43-3.07,16.78l-5.28-26.34c-.24-1.19-1.36-1.97-2.56-1.77l-3.05.49c-.6.1-1.14.44-1.49.94-.35.5-.48,1.13-.35,1.72l8.95,44.59c.21,1.05,1.13,1.8,2.2,1.8h.02l3.49-.04c1.07-.01,1.99-.79,2.18-1.84,1.32-7.23,3.1-16.98,4.88-26.73,1.78-9.71,3.55-19.41,4.86-26.62.12-.64-.05-1.29-.45-1.79-.4-.51-1-.82-1.64-.85Z"/>
    <path class="cls-1" d="M135.04,54.1h0c-.43-.42-.98-.65-1.61-.65l-4.89.06c-.73.01-1.4.37-1.82.97-1.87,2.7-3.71,5.43-5.55,8.16l-.65.96-6.25-9.14c-.43-.63-1.13-.99-1.91-.98l-4.74.12c-1.22.03-2.2,1.04-2.19,2.26l.41,55.61c0,.59.25,1.17.68,1.59.42.41.98.64,1.57.64h.03l3.1-.05c1.23-.02,2.22-1.04,2.21-2.26l-.32-45.14c.59.89,1.22,1.86,1.86,2.84,1.11,1.7,2.22,3.41,3.09,4.69.42.62,1.11.99,1.85.99h1.52c.75,0,1.45-.38,1.87-1.01.89-1.36,2.01-3.18,3.09-4.95.56-.92,1.12-1.84,1.65-2.69-.04,5.51-.07,11.76-.11,18-.04,6.48-.08,12.94-.12,18.5,0,.6.23,1.18.66,1.61.42.42,1,.69,1.61.66l3.1-.03c1.22-.01,2.21-1.01,2.22-2.23l.3-46.92c0-.6-.24-1.18-.66-1.6Z"/>
  </g>
  <g>
    <g>
      <path class="cls-2" d="M297.99,21.49c-.33.33-.77.51-1.23.51h-23.63c-.84,0-1.55.6-1.7,1.42-2.88,15.82-5.76,31.65-8.64,47.47-.15.82-.86,1.41-1.68,1.42l-4.35.05c-.83,0-1.55-.57-1.72-1.39l-10.82-53.66c-.09-.46,0-.94.27-1.33s.68-.65,1.15-.72l3.8-.62c.92-.15,1.79.46,1.97,1.37l6.55,32.51c.07.35.38.61.74.6.36,0,.67-.26.73-.62,1.97-10.83,3.94-21.66,5.92-32.49.16-.86.92-1.46,1.79-1.42,0,0,19.14.07,29.57.08.95,0,1.72.76,1.73,1.71l.04,3.87c0,.46-.17.91-.5,1.24ZM299.82,69.71c.02.47-.16.92-.48,1.26-.32.34-.77.53-1.24.53l-20.83.07c-.95,0-1.73-.77-1.74-1.72l-.3-38.77c0-.46.18-.9.5-1.23.32-.33.76-.51,1.22-.51l19.64-.07c.95,0,1.73.76,1.74,1.71l.04,3.86c0,.46-.17.91-.5,1.23-.32.33-.77.51-1.23.52l-13.49.05c-.23,0-.45.09-.61.26-.16.16-.25.38-.25.61,0,.17,0,1.22.01,2.9,0,.46.36.83.81.86l10.58.66c.47.03.9.25,1.2.6s.45.82.41,1.28l-.3,3.35c-.08.93-.89,1.63-1.83,1.57l-9.92-.62c-.24-.02-.47.07-.65.23s-.27.39-.27.63c.04,9.97.1,8.44.12,14.38,0,.23.09.45.26.61.16.16.38.25.61.25l14.62-.05c.94,0,1.7.74,1.74,1.67l.13,3.87Z"/>
      <path class="cls-2" d="M328.83,57.97c1.09,9.78-7.72,17.53-17.23,14.48-8.23-2.64-9.3-11.64-8.68-19.66.07-.92.85-1.62,1.77-1.59l3.7.1c.48.01.93.22,1.25.58.32.36.47.83.42,1.31-.39,3.67-.32,7.54,1.39,10.41,2.24,3.77,7.98,2.49,9.54-1.13,2.05-4.75-1.75-9.51-4.58-13.03-6.19-7.71-15.01-16.87-11.16-27.53,1.62-4.48,5.97-7.99,10.84-8.03,4.81-.05,8.66,3.35,10.37,7.65,1.36,3.43,1.19,7.01.45,10.52-.19.87-1,1.45-1.88,1.36l-3.79-.4c-.5-.05-.94-.32-1.23-.73-.29-.41-.38-.92-.27-1.4,3.46-14.51-12.39-11.38-6.99,1.12,4,9.24,14.88,15.42,16.05,25.98Z"/>
      <path class="cls-2" d="M361.39,15.17c.33.33.51.77.5,1.24l-.04,3.85c0,.95-.78,1.71-1.73,1.72h-12.55c-.23.01-.45.11-.61.27s-.25.39-.25.62l.6,47.53c.01.94-.73,1.72-1.68,1.75l-3.86.12c-.46.01-.92-.16-1.25-.48s-.53-.76-.53-1.23c-.2-15.9-.4-31.79-.6-47.69,0-.48-.39-.86-.87-.85l-6.69.02c-.95,0-1.73-.76-1.74-1.72l-.03-3.87c0-.46.17-.9.5-1.23s.76-.51,1.22-.51c6.15-.02,18.18-.04,28.38-.05.46,0,.91.18,1.23.51ZM361.07,31.42v39.23c0,.94-.76,1.71-1.7,1.73l-3.86.07c-.46,0-.91-.17-1.24-.5s-.52-.77-.52-1.23V31.4c0-.46.18-.9.51-1.23.33-.32.77-.51,1.23-.5l3.87.02c.95,0,1.72.78,1.72,1.73Z"/>
      <path class="cls-2" d="M390.33,64.75c-2.53,8.69-12.24,9.11-20.69,8.14-.86-.1-1.52-.82-1.54-1.69l-.83-55.13c-.02-.93.7-1.71,1.63-1.76,10.74-.58,21.88,5.45,22.38,17.3.16,7.11-2.2,14.04-6.68,19.57-.17.21-.22.49-.15.75.07.26.26.48.51.58.38.16.75.35,1.11.55,3.96,2.24,5.48,7.48,4.25,11.7ZM374.88,48.87c0,.33.2.64.51.78.31.14.66.09.92-.12,4.77-4,7.54-11.07,7.66-16.91.23-5.17-3.65-8.95-8.31-10.33-.26-.08-.55-.02-.76.15-.22.17-.34.43-.34.7.11,8.58.22,17.16.33,25.74ZM382.99,63.42c2.56-4.45-3.47-5.14-7.19-4.84-.45.04-.8.42-.79.87.02,1.85.05,3.7.07,5.56,0,.47.38.84.84.85,2.51.05,5.77-.16,7.06-2.44h0Z"/>
      <path class="cls-2" d="M420.14,14.95c.47-.02.93.15,1.28.48.34.33.53.78.53,1.25-.03,11.53-.05,23.06-.11,34.58-.05,8.44-2.07,22.17-13.46,21.79-11.57-.39-12.41-14.78-12.42-23.29-.04-11,.08-22,.36-33,.02-.94.79-1.69,1.73-1.69h3.86c.47-.02.92.17,1.24.5.33.33.5.79.49,1.25-.21,8.71-.33,17.43-.35,26.14-.01,4.55-.27,9.21.16,13.74.27,2.86,1.25,8.75,5.02,9,3.79.25,5.36-5.11,5.76-7.96.63-4.41.29-9.06.3-13.5.03-9.14.06-18.27.08-27.41,0-.92.73-1.68,1.65-1.72l3.87-.18Z"/>
      <path class="cls-2" d="M435.67,64.97c.16.16.39.25.62.25l12.29-.16c.95-.01,1.73.74,1.75,1.68l.1,3.64c.01.46-.16.92-.48,1.25-.32.33-.77.53-1.23.53l-18.89.17c-.46,0-.91-.18-1.23-.5-.33-.33-.51-.77-.51-1.23V16.75c0-.93.74-1.7,1.67-1.73l3.87-.14c.47-.02.92.16,1.26.48s.53.78.53,1.24v47.74c0,.23.09.45.26.62Z"/>
      <path class="cls-2" d="M478.04,70.91c-.04.92-.79,1.64-1.71,1.65l-3.86.05c-.48,0-.93-.19-1.26-.53-.33-.34-.5-.81-.48-1.28.47-10.7.15-21.42-.2-32.12-.03-.92-.77-1.66-1.69-1.68-2.3-.04-4.61,0-6.92.13-.91.06-1.61.8-1.62,1.71-.1,10.62-.35,21.24-.4,31.87,0,.46-.19.9-.51,1.22-.33.32-.77.5-1.23.5l-3.87-.02c-.96,0-1.73-.78-1.72-1.74.06-12.63.4-25.25.45-37.88.02-4.26-.07-8.67,1.83-12.6,3.8-7.88,13.96-9.19,19.26-2.08,2.73,3.66,3.1,8.28,3.33,12.69.25,4.67.44,9.35.59,14.02.28,8.69.38,17.4,0,26.09ZM460.34,7.53l4.46-6.75c.25-.38.65-.65,1.1-.74.45-.09.92,0,1.3.25l2.21,1.46c.8.53,1.02,1.6.49,2.4l-4.5,6.83c-.26.39-.66.66-1.12.75-.46.09-.94-.02-1.32-.29l-2.16-1.53c-.76-.54-.96-1.59-.45-2.37ZM469.48,29.07c.34-.39.48-.9.4-1.41-.65-3.93-2.88-9.44-7.05-6.09-1.8,1.53-2.36,3.93-2.51,6.42-.02.49.16.97.51,1.32s.83.53,1.32.49c1.99-.11,3.98-.15,5.98-.13.51.01,1.01-.21,1.34-.6Z"/>
      <path class="cls-2" d="M509.94,70.13c0,.93-.75,1.69-1.68,1.72l-3.82.11c-.47.02-.93-.16-1.27-.5-.34-.33-.52-.79-.51-1.26.15-7.99.12-21.82-5.19-26.73-1.46-1.17-3.19-1.97-5.03-2.33-.26-.05-.53.01-.73.18-.2.17-.32.42-.32.68.12,9.51.24,19.01.36,28.52.01.95-.74,1.73-1.68,1.75l-3.58.1c-.46.01-.91-.16-1.25-.48s-.53-.76-.53-1.22l-.75-54.4c-.01-.94.73-1.72,1.67-1.76,5.17-.19,10.41.08,15.17,2.18,9.62,4.35,10.28,14.78,1.59,20.13-.23.14-.38.37-.41.64-.03.26.07.53.26.71,7.29,7.06,7.77,20.75,7.7,31.95ZM492.11,21.95c-.25-.03-.49.05-.68.22s-.29.41-.28.65l.12,9.3c0,.25.12.5.31.66.2.16.45.23.7.19,3.09-.57,6.96-1.79,8.52-4.57,2.04-4.25-5.08-6.01-8.69-6.44Z"/>
      <path class="cls-2" d="M540.74,16.49c.39,17.97.78,35.94,1.17,53.91.01.47-.17.92-.49,1.25s-.77.52-1.24.52h-3.87c-.94,0-1.71-.75-1.73-1.69l-.75-34.53c0-.23-.1-.45-.27-.61l-9.67-9.25c-.25-.24-.62-.31-.94-.17-.32.14-.53.45-.53.8v43.64c0,.94-.75,1.71-1.69,1.73l-3.87.08c-.47,0-.92-.17-1.25-.49-.33-.33-.52-.77-.52-1.24V16.68c0-.94.76-1.71,1.7-1.73l5.23-.08c.46,0,.9.16,1.22.48l8.83,8.45c.25.24.63.31.95.17s.52-.46.52-.81c-.05-2.19-.09-4.37-.14-6.56-.01-.46.16-.91.49-1.25.32-.33.77-.52,1.23-.52l3.86-.02c.95,0,1.72.75,1.74,1.69Z"/>
      <path class="cls-2" d="M573.03,70.91c-.04.92-.79,1.64-1.71,1.65l-3.86.05c-.48,0-.93-.19-1.26-.53-.33-.34-.5-.81-.48-1.28.47-10.7.15-21.42-.2-32.12-.03-.92-.77-1.66-1.69-1.68-2.31-.04-4.61,0-6.92.13-.91.06-1.61.8-1.62,1.71-.1,10.62-.35,21.24-.4,31.87,0,.46-.19.9-.51,1.22-.33.32-.77.5-1.23.5l-3.87-.02c-.96,0-1.73-.79-1.72-1.74.06-12.63.4-25.25.45-37.88.02-4.26-.07-8.67,1.83-12.6,3.8-7.88,13.96-9.19,19.26-2.08,2.73,3.66,3.1,8.27,3.33,12.69.25,4.67.44,9.35.59,14.02.28,8.69.38,17.4,0,26.09ZM557.15,29.79c1.99-.11,3.98-.15,5.97-.13.51.01,1.01-.21,1.34-.6.34-.39.49-.91.4-1.41-.65-3.93-2.88-9.44-7.05-6.09-1.8,1.53-2.37,3.93-2.51,6.42-.02.49.16.97.51,1.32s.83.52,1.33.49h0Z"/>
    </g>
    <g>
      <path class="cls-2" d="M281.93,78.99c.33.33.51.77.51,1.24l-.38,53.86c0,.95-.77,1.71-1.71,1.72l-3.87.04c-.46,0-.91-.18-1.24-.51s-.51-.77-.51-1.24c.1-14.27.2-28.53.3-42.8,0-.23-.15-.44-.37-.5-.22-.07-.46.02-.59.22-2.09,3.28-4.95,8.13-6.93,11.15-.32.48-.86.78-1.44.77h-1.89c-.57,0-1.11-.28-1.43-.76-1.99-2.97-5.05-7.72-7.18-10.93-.13-.19-.37-.28-.58-.21-.22.07-.37.27-.37.5l.41,42.23c0,.95-.75,1.73-1.7,1.75l-3.87.06c-.46,0-.91-.17-1.24-.49-.33-.32-.52-.76-.52-1.22l-.52-53.45c0-.95.74-1.72,1.69-1.75l5.91-.14c.59-.02,1.14.27,1.47.75l8.26,12.07c.1.14.26.23.43.23s.33-.08.43-.23c2.71-4.03,5.41-8.06,8.17-12.05.32-.46.84-.74,1.4-.75l6.1-.07c.46,0,.91.17,1.24.5Z"/>
      <path class="cls-2" d="M296.21,80.75v53.37c0,.94-.75,1.71-1.69,1.73l-3.87.09c-.47.01-.92-.17-1.25-.49s-.52-.77-.52-1.24v-53.48c0-.46.18-.9.51-1.23.33-.33.77-.51,1.23-.5l3.87.03c.95,0,1.72.78,1.72,1.73Z"/>
      <path class="cls-2" d="M323.66,77.29c.48.01.93.23,1.24.59.31.36.47.83.42,1.31l-.36,3.81c-.09.9-.86,1.59-1.77,1.57-12.56-.09-15.16,12.94-14.62,23.62.41,8.17,1.9,18.93,11.05,20.93.26.06.52,0,.73-.17.2-.16.32-.41.33-.67.06-9.61.37-19.22.52-28.84,0-.23-.09-.46-.25-.62-.16-.17-.39-.26-.62-.26h-3.66c-.46,0-.91-.19-1.23-.51-.32-.33-.5-.77-.5-1.24l.04-3.87c.01-.95.78-1.71,1.73-1.71h9.81c.46,0,.91.19,1.23.52.33.33.5.78.5,1.24l-.65,41.92c-.02.88-.69,1.61-1.57,1.7-17.91,1.74-24.25-12.07-24.78-28.42-.27-8.34.73-17.44,6.21-24.11,3.77-4.59,10.22-6.89,16.2-6.78Z"/>
      <path class="cls-2" d="M359.81,133.79c0,.93-.75,1.69-1.68,1.72l-3.82.11c-.47.02-.93-.16-1.27-.5-.34-.33-.52-.79-.51-1.26.15-7.99.12-21.82-5.19-26.73-1.46-1.17-3.19-1.97-5.03-2.33-.26-.05-.53.01-.73.18-.2.17-.32.42-.32.68.12,9.51.24,19.01.36,28.52.01.95-.74,1.73-1.68,1.75l-3.58.1c-.46.01-.91-.16-1.25-.48s-.53-.76-.53-1.22l-.75-54.4c-.01-.94.73-1.72,1.67-1.76,5.17-.19,10.41.08,15.17,2.18,9.62,4.35,10.28,14.78,1.59,20.13-.23.14-.38.37-.41.64s.07.53.26.71c7.29,7.06,7.77,20.75,7.7,31.95ZM341.99,85.61c-.25-.03-.5.05-.68.22-.19.17-.29.41-.28.66l.12,9.3c0,.25.12.49.31.66s.45.23.7.19c3.09-.57,6.96-1.79,8.52-4.57,2.04-4.26-5.08-6.01-8.69-6.44Z"/>
      <path class="cls-2" d="M389.4,134.23c.02.47-.16.92-.48,1.26-.33.34-.77.53-1.24.53l-20.83.07c-.95,0-1.73-.77-1.74-1.72l-.3-41.6c0-.46.18-.9.5-1.23.32-.33.76-.51,1.22-.51l19.64-.07c.95,0,1.73.76,1.74,1.71l.04,3.87c0,.46-.17.91-.5,1.23s-.77.51-1.23.52l-13.48.05c-.23,0-.45.09-.61.26-.16.16-.25.38-.25.61,0,.17,0,1.22.01,2.9,0,.46.36.83.81.86l10.58.67c.47.03.9.25,1.2.6s.45.82.41,1.28l-.3,3.35c-.08.94-.89,1.63-1.83,1.57l-9.92-.62c-.24-.02-.47.07-.65.23-.17.16-.27.39-.27.63.04,9.97.1,11.27.12,17.21,0,.23.09.45.26.61.16.16.38.25.61.25l14.62-.05c.94,0,1.71.74,1.74,1.67l.13,3.87ZM372.67,84.81l4.46-6.75c.53-.8,1.6-1.02,2.4-.49l2.21,1.46c.8.53,1.02,1.6.49,2.4l-4.5,6.83c-.26.39-.66.66-1.12.75-.46.09-.94-.02-1.32-.29l-2.16-1.53c-.76-.54-.96-1.59-.44-2.37Z"/>
      <path class="cls-2" d="M418.8,80.15c.39,17.97.78,35.94,1.17,53.91.01.47-.17.92-.49,1.25s-.77.52-1.24.52h-3.87c-.94,0-1.71-.75-1.73-1.69l-.75-34.53c0-.23-.1-.45-.27-.61l-9.67-9.25c-.25-.24-.62-.31-.94-.17-.32.14-.53.45-.53.8v43.64c0,.94-.75,1.71-1.69,1.73l-3.87.08c-.47,0-.92-.17-1.25-.49s-.52-.77-.52-1.24v-53.76c0-.95.76-1.72,1.7-1.73l5.23-.08c.46,0,.9.16,1.22.48l8.83,8.45c.25.24.63.31.95.17.32-.14.52-.46.52-.81-.05-2.19-.09-4.37-.14-6.56-.01-.46.16-.91.49-1.25.32-.33.77-.52,1.23-.52l3.86-.02c.95,0,1.72.75,1.74,1.69Z"/>
      <path class="cls-2" d="M451.09,134.57c-.04.92-.79,1.64-1.71,1.66l-3.86.05c-.48,0-.93-.19-1.26-.53-.33-.34-.5-.81-.48-1.28.47-10.71.15-21.42-.2-32.12-.03-.92-.77-1.66-1.69-1.68-2.31-.04-4.61,0-6.92.13-.91.06-1.61.8-1.62,1.71-.1,10.62-.35,21.24-.4,31.86,0,.46-.19.9-.51,1.22-.33.32-.77.5-1.23.5l-3.87-.02c-.96,0-1.73-.78-1.72-1.74.06-12.63.4-25.25.45-37.88.02-4.26-.07-8.67,1.83-12.6,3.8-7.88,13.96-9.19,19.26-2.08,2.73,3.66,3.1,8.28,3.33,12.69.25,4.67.44,9.35.59,14.03.28,8.69.38,17.4,0,26.09ZM435.21,93.45c1.99-.11,3.98-.15,5.97-.13.51.01,1.01-.21,1.34-.6.34-.39.49-.91.4-1.41-.65-3.93-2.88-9.44-7.05-6.09-1.8,1.53-2.36,3.94-2.51,6.42-.02.49.16.97.51,1.32s.83.52,1.33.49h0Z"/>
    </g>
  </g>
  <path class="cls-1" d="M191.32,85.63c-1.91-1.72-3.9-3.45-6-5.18-1.29-1.06-2.62-2.12-3.98-3.18-2.12-1.65-4.31-3.31-6.6-4.95-1.36-.98-2.74-1.96-4.15-2.92-13.73-9.52-29.9-18.71-47.34-26.87-.13-.06-.26-.13-.39-.18-1.94-.9-3.89-1.79-5.87-2.66,2.18-.83,4.35-1.63,6.48-2.4,24.4-8.73,45.37-12.82,59.94-12.82,11.33,0,18.81,2.48,21,7.18,3.5,7.52-6.03,21.73-25.71,37.56,2.26,1.64,4.43,3.3,6.53,4.95,20.32-16.61,32.22-33.47,26.42-45.89-9.03-19.37-53.95-12.73-98.59,4.41-2.17.83-4.34,1.69-6.51,2.57-3.49,1.42-6.97,2.9-10.42,4.44-1.97.87-3.93,1.76-5.87,2.66-.13.06-.26.13-.39.18-17.44,8.16-33.61,17.36-47.34,26.85-1.42.97-2.8,1.95-4.15,2.93-1.37-1.04-2.69-2.08-3.97-3.12C14.73,53.38,5.21,39.17,8.71,31.65c2.19-4.7,9.66-7.18,21-7.18,14.57,0,35.54,4.09,59.94,12.82,3.47-1.6,6.95-3.14,10.41-4.61C55.42,15.54,10.49,8.9,1.46,28.27c-5.79,12.42,6.11,29.29,26.43,45.89,1.27,1.04,2.57,2.08,3.89,3.1,2.13,1.67,4.35,3.32,6.64,4.96,1.36.98,2.75,1.95,4.17,2.92,14.14,9.76,30.56,19.05,47.28,26.87.13.06.26.13.39.18,1.95.91,3.9,1.8,5.85,2.67-2.17.82-4.34,1.62-6.48,2.4-16.2,5.79-31.6,9.79-45.06,11.65-19.46,2.68-32.87.43-35.87-6.01-3.01-6.45,3.89-18.17,18.45-31.35,2.26-2.04,4.66-4.09,7.2-6.14-2.26-1.64-4.45-3.3-6.56-4.96-2.1,1.73-4.1,3.46-6,5.18C3.73,102-3.31,116.05,1.46,126.28c3.63,7.77,13.33,11.74,28.36,11.74,4.76,0,10.05-.4,15.85-1.2,16.12-2.23,34.89-7.41,54.42-14.94,2.15-.82,4.3-1.68,6.47-2.57,3.46-1.42,6.94-2.9,10.43-4.45,1.95-.87,3.9-1.76,5.85-2.67.13-.06.26-.13.39-.18,16.72-7.82,33.14-17.11,47.28-26.87,1.42-.97,2.8-1.94,4.15-2.92,1.39,1.05,2.74,2.11,4.06,3.18,2.55,2.04,4.95,4.1,7.21,6.14,14.56,13.18,21.46,24.9,18.45,31.35-3,6.45-16.42,8.7-35.88,6.01-13.44-1.86-28.86-5.87-45.06-11.65-3.49,1.61-6.97,3.15-10.44,4.62,19.53,7.53,38.3,12.71,54.42,14.94,5.8.8,11.09,1.2,15.84,1.2,15.04,0,24.74-3.97,28.36-11.74,4.77-10.24-2.26-24.29-20.33-40.65ZM163.7,80.22c-12.38,8.35-27.25,16.82-44.23,24.74-2.23,1.04-4.46,2.05-6.69,3.04-2.08.91-4.15,1.81-6.22,2.68-2.07-.87-4.14-1.76-6.23-2.68-2.23-.98-4.45-2-6.69-3.04-16.97-7.92-31.84-16.39-44.23-24.74-1.45-.98-2.88-1.96-4.26-2.94,1.39-.97,2.81-1.95,4.25-2.92,12.94-8.74,28.02-17.2,44.24-24.77,2.24-1.05,4.47-2.05,6.68-3.04,2.1-.92,4.18-1.83,6.24-2.68,2.05.86,4.13,1.76,6.23,2.68,2.2.98,4.44,1.99,6.68,3.04,16.22,7.57,31.28,16.02,44.23,24.77,1.44.97,2.85,1.94,4.25,2.93-1.38.97-2.8,1.95-4.25,2.93Z"/>
</svg>`,Nh=(e,t)=>[...Mh.matchAll(RegExp(`<path class="${e}" d="([^"]+)"`,`g`))].map(e=>`<path class="logo__${t}" d="${e[1]}"/>`).join(``),Ph=Nh(`cls-1`,`mark`),Fh=Nh(`cls-2`,`word`),Ih=Mh.match(/viewBox="([^"]+)"/)[1];function Lh({large:e=!1}={}){return K`
    <div class="logo ${e?`logo--large`:``}" role="img" aria-label="${z(`app.logo`)}">
      <span class="logo__name">${z(`app.name`)}</span>
      ${sm(`<svg class="logo__svg" viewBox="${Ih}" aria-hidden="true" focusable="false">${Ph}${Fh}</svg>`)}
    </div>`}function Rh({symbol:e,size:t=280}={}){return K`
    <svg class="illustration" viewBox="0 0 280 240" style="max-width:${t}px;color:var(--color-coral)" aria-hidden="true" focusable="false">
      <path fill="var(--color-blob)"
        d="M57 63c30-38 95-49 141-29 47 20 72 70 60 116-12 47-60 80-112 79-52-1-101-37-112-82-8-32 2-58 23-84z" />
      <path fill="var(--color-surface-tint)" opacity="0.9"
        d="M92 82c22-22 66-26 92-6 27 20 31 60 11 86-20 27-63 33-93 18-30-16-41-50-29-73 4-9 11-17 19-25z" />
      <g fill="none" stroke="var(--color-coral)" stroke-width="1.5" opacity="0.55">
        <ellipse cx="140" cy="120" rx="128" ry="44" transform="rotate(-12 140 120)" />
        <ellipse cx="140" cy="120" rx="112" ry="70" transform="rotate(18 140 120)" opacity="0.6" />
      </g>
      <circle cx="31" cy="104" r="5" fill="var(--color-coral)" opacity="0.7" />
      <circle cx="246" cy="148" r="4" fill="var(--color-coral)" opacity="0.5" />
      ${sm(e?String(q(e,{size:64,strokeWidth:1.4})).replace(`<svg`,`<svg x="108" y="86"`):`
      <circle cx="140" cy="118" r="34" fill="var(--color-coral-soft)" opacity="0.55" />
      <circle cx="140" cy="118" r="18" fill="var(--color-coral)" opacity="0.5" />`)}
    </svg>`}var zh={render(){let e=co.map(e=>({lang:e,text:go(e,`language.title`)})).filter((e,t,n)=>n.findIndex(t=>t.text===e.text)===t);return J({variant:`screen--language`,body:K`
        <div class="language">
          ${Lh({large:!0})}
          ${Rh({size:220})}
          <h1 class="screen-title language__title" tabindex="-1">
            ${e.map(({lang:e,text:t},n)=>K`<span${n?K` class="language__alt"`:``} lang="${e}">${t}</span>`)}
          </h1>
          <div class="stack">
            ${co.map(e=>K`
                <button type="button" class="choice" data-action="choose" data-lang="${e}" lang="${e}">
                  <span class="choice__badge" aria-hidden="true">${e.toUpperCase()}</span>
                  <span>${go(e,`language.${e}`)}</span>
                  <span class="choice__end">${q(`chevronRight`)}</span>
                </button>`)}
          </div>
        </div>`})},actions:{choose(e){let{lang:t}=e.dataset;fo(t),Tr({language:t}),o(`/start/welcome`)}}},Bh={render(){return J({variant:`screen--welcome`,header:Y({back:`/start/language`}),body:K`
        <div class="welcome">
          ${Lh()}
          <h1 class="screen-title welcome__title" tabindex="-1">${z(`welcome.title`)}</h1>
          <p class="screen-lead">${z(`welcome.text`)}</p>
          ${Rh()}
        </div>`,footer:X({label:z(`welcome.cta`),action:`start`,block:!0})})},actions:{start(){o(`/start/privacy`)}}},Vh=[`/start/privacy`,`/start/profile`,`/start/goals`,`/start/condition`,`/start/cycle`,`/start/medications`,`/start/reminders`];function Hh(e){let t=Vh.indexOf(e);return{step:t+1,total:Vh.length,prev:Vh[t-1]??`/start/welcome`,next:Vh[t+1]??`/today`}}var Uh=`/start/goals`,Wh=[`symptoms`,`triggers`,`patterns`,`doctor`],Gh={render(){let{step:e,total:t,prev:n}=Hh(Uh);return J({form:!0,header:Y({back:n,step:e,total:t}),body:K`
        <h1 class="screen-title" tabindex="-1">${z(`goals.title`)}</h1>
        <p class="screen-lead">${z(`goals.lead`)}</p>
        <div class="step-options">
          ${xm({name:`goals`,type:`checkbox`,legend:z(`goals.title`),options:Wh.map(e=>({value:e,label:z(`goals.options.${e}`)})),selected:L().goals})}
        </div>`,footer:K`
        ${X({label:z(`common.continue`),type:`submit`,block:!0})}
        ${X({label:z(`common.skip`),variant:`ghost`,action:`skip`,block:!0})}`})},onSubmit(e){Tr({goals:new FormData(e).getAll(`goals`)}),o(Hh(Uh).next)},actions:{skip(){o(Hh(Uh).next)}}},Kh=`/start/condition`,qh=[`vestibular_migraine`,`migraine`,`other_vestibular`,`unsure`];function Jh({edit:e}){return{render(){let{step:t,total:n,prev:r}=Hh(Kh);return J({form:!0,header:Y(e?{back:`/profile`}:{back:r,step:t,total:n}),body:K`
          <h1 class="screen-title" tabindex="-1">${z(`condition.title`)}</h1>
          <p class="screen-lead">${z(`condition.lead`)}</p>
          <div class="step-options">
            ${xm({name:`condition`,legend:z(`condition.title`),options:qh.map(e=>({value:e,label:z(`condition.options.${e}`)})),selected:L().condition??`vestibular_migraine`})}
          </div>`,footer:e?X({label:z(`common.save`),type:`submit`,block:!0}):K`
          ${X({label:z(`common.continue`),type:`submit`,block:!0})}
          ${X({label:z(`common.skip`),variant:`ghost`,action:`skip`,block:!0})}`})},onSubmit(t){if(Tr({condition:new FormData(t).get(`condition`)}),!e)return o(Hh(Kh).next);Q(z(`profile.saved`)),o(`/profile`,{replace:!0})},actions:{skip(){o(Hh(Kh).next)}}}}var Yh=Jh({edit:!1}),Xh=Jh({edit:!0}),Zh=`/start/cycle`;function Qh(){let{cycleTracking:e}=L();return e===!0?`yes`:e===!1?`no`:null}var $h={render(){let{step:e,total:t,prev:n}=Hh(Zh),r=Qh();return J({form:!0,header:Y({back:n,step:e,total:t}),body:K`
        <h1 class="screen-title" tabindex="-1">${z(`cycle.title`)}</h1>
        <p class="screen-lead">${z(`cycle.lead`)}</p>
        <div class="step-options">
          ${xm({name:`cycle`,legend:z(`cycle.title`),options:[{value:`yes`,label:z(`cycle.yes`)},{value:`no`,label:z(`cycle.no`)}],selected:r})}
        </div>`,footer:K`
        ${X({label:z(`common.continue`),type:`submit`,block:!0,id:`cycle-continue`,disabled:!r})}
        ${X({label:z(`common.skip`),variant:`ghost`,action:`skip`,block:!0})}`})},onChange(e){e.name===`cycle`&&(document.getElementById(`cycle-continue`).disabled=!1)},onSubmit(e){let t=new FormData(e).get(`cycle`);t&&(Tr({cycleTracking:t===`yes`}),o(Hh(Zh).next))},actions:{skip(){o(Hh(Zh).next)}}},eg=`/start/medications`;function tg(e){return[z(`medications.types.${e.type}`),e.dose,e.frequency].filter(Boolean).join(` · `)}var ng={render(){let{step:e,total:t,prev:n}=Hh(eg),r=Or(),i=r.length>0;return J({header:Y({back:n,step:e,total:t}),body:K`
        <h1 class="screen-title" tabindex="-1">${z(`medications.title`)}</h1>
        <p class="screen-lead">${z(`medications.lead`)}</p>
        ${i?K`
              <h2 class="visually-hidden">${z(`medications.added`)}</h2>
              <ul class="med-list">
                ${r.map(e=>K`
                    <li class="med">
                      <span class="med__main">
                        <span class="med__name">${e.name}</span>
                        <span class="med__meta">${tg(e)}</span>
                      </span>
                      <button type="button" class="icon-btn" data-action="remove" data-id="${e.id}"
                        aria-label="${z(`medications.remove`,{name:e.name})}">
                        ${q(`x`,{size:20})}
                      </button>
                    </li>`)}
              </ul>`:Rh({symbol:`pill`,size:240})}
        <p class="disclaimer">${q(`info`,{size:20})}<span>${z(`medications.disclaimer`)}</span></p>`,footer:i?K`
            ${X({label:z(`common.continue`),action:`next`,block:!0})}
            ${X({label:z(`medications.addAnother`),variant:`secondary`,action:`add`,iconName:`plus`,block:!0})}`:K`
            ${X({label:z(`medications.add`),action:`add`,iconName:`plus`,block:!0})}
            ${X({label:z(`common.skip`),variant:`ghost`,action:`next`,block:!0})}`})},actions:{add(){o(`/start/medications/new`)},async remove(e,t){e.disabled=!0,await Ad(e.closest(`.med`)),Nr(e.dataset.id),t.rerender()},next(){o(Hh(eg).next)}}},rg=`/start/reminders`,ig={render(){let{step:e,total:t,prev:n}=Hh(rg),{reminder:r}=L();return J({form:!0,header:Y({back:n,step:e,total:t}),body:K`
        <h1 class="screen-title" tabindex="-1">${z(`reminders.title`)}</h1>
        <p class="screen-lead">${z(`reminders.lead`)}</p>
        ${Rh({symbol:`bell`,size:180})}
        <div class="step-options">
          ${xm({name:`reminder`,legend:z(`reminders.title`),options:[{value:`yes`,label:z(`reminders.yes`)},{value:`no`,label:z(`reminders.no`)}],selected:r.enabled?`yes`:null})}
        </div>
        <!-- Zobrazí sa iba pri „Áno“ (CSS :has), bez prekresľovania obrazovky -->
        <div class="reminder-extra">
          ${Z({label:z(`reminders.time`),name:`time`,type:`time`,value:r.time})}
          <p class="field__hint">${z(`reminders.permission`)}</p>
        </div>`,footer:X({label:z(`common.continue`),type:`submit`,block:!0})})},onChange(e){e.name===`reminder`&&e.value===`yes`&&kd(document.querySelector(`.reminder-extra`))},async onSubmit(e){let t=new FormData(e),n=t.get(`reminder`)===`yes`,r=String(t.get(`time`)||L().reminder.time),i=!1;try{i=n&&await xh()}catch(e){if(Zd(e))return;throw e}Tr({reminder:{enabled:i,time:r}}),wh(),mf()}},ag={name:``,type:`preventive`,dose:``,frequency:``,note:``,startDate:``};function og({returnTo:e}){let t=t=>typeof e==`function`?e(t):e;return{render(e){let n=e.params.id?kr(e.params.id):null,r={...ag,...n??{}};return J({form:!0,header:Y({back:t(e)}),body:K`
          <h1 class="screen-title" tabindex="-1">${z(n?`treatment.edit`:`medForm.title`)}</h1>
          <div class="form-stack">
            ${Z({label:z(`medForm.name`),name:`name`,value:r.name,placeholder:z(`medForm.namePlaceholder`),required:!0})}
            <div class="field">
              <span class="field__label" aria-hidden="true">${z(`medForm.type`)}</span>
              ${Sm({name:`type`,legend:z(`medForm.type`),selected:r.type,options:[{value:`preventive`,label:z(`medications.types.preventive`)},{value:`acute`,label:z(`medications.types.acute`)}]})}
            </div>
            ${Z({label:z(`medForm.dose`),name:`dose`,value:r.dose,placeholder:z(`medForm.dosePlaceholder`),optional:!0})}
            ${Z({label:z(`medForm.frequency`),name:`frequency`,value:r.frequency,placeholder:z(`medForm.frequencyPlaceholder`),optional:!0})}
            ${Z({label:z(`medForm.startDate`),name:`startDate`,type:`date`,value:r.startDate??``,optional:!0,hint:z(`medForm.startDateHint`)})}
            ${Z({label:z(`medForm.note`),name:`note`,value:r.note,multiline:!0,optional:!0})}
            <p class="disclaimer">${z(`medications.disclaimer`)}</p>
          </div>`,footer:X({label:z(`medForm.submit`),type:`submit`,block:!0})})},onSubmit(e,n){let r=new FormData(e),i=String(r.get(`name`)??``).trim();if(!i){Cm(e,`name`,z(`medForm.nameRequired`));return}let a={name:i,type:r.get(`type`),dose:String(r.get(`dose`)??``),frequency:String(r.get(`frequency`)??``),note:String(r.get(`note`)??``),startDate:String(r.get(`startDate`)??``)||null};n.params.id&&kr(n.params.id)?(Mr(n.params.id,a),Q(z(`profile.saved`))):Q(z(`medForm.saved`,{name:jr(a).name})),c(t(n))}}}var sg=[{key:`dizziness`,icon:`orbit`,info:!0},{key:`vertigo`,icon:`rotate3d`,info:!0},{key:`rocking`,icon:`sailboat`,info:!0},{key:`floating`,icon:`cloud`,info:!0},{key:`unsteadiness`,icon:`footprints`,info:!0},{key:`nausea`,icon:`waves`},{key:`vomiting`,icon:`droplets`},{key:`light_sensitivity`,icon:`sun`},{key:`sound_sensitivity`,icon:`volume`},{key:`visual_sensitivity`,icon:`eye`,info:!0},{key:`tinnitus`,icon:`audioWave`,info:!0},{key:`ear_pressure`,icon:`ear`},{key:`headache`,icon:`zap`},{key:`brain_fog`,icon:`cloudFog`,info:!0},{key:`fatigue`,icon:`battery`}],cg=[`moment`,`under_1h`,`1_3h`,`3_6h`,`6_12h`,`over_12h`],lg=[`vestibular`,`migraine_headache`,`other`,`unsure`],ug=[`poor_sleep`,`long_sleep`,`stress`,`skipped_meal`,`dehydration`,`caffeine`,`alcohol`,`exertion`,`illness`,`visual_stimulation`,`bright_light`,`strong_smells`,`screen_time`,`neck_pain`,`weather_change`,`menstrual_cycle`,`allergy`,`travel`],dg={poor_sleep:`bed`,long_sleep:`moon`,stress:`brain`,skipped_meal:`utensils`,dehydration:`glassWater`,caffeine:`coffee`,alcohol:`wine`,exertion:`dumbbell`,illness:`thermometer`,visual_stimulation:`eye`,bright_light:`sun`,strong_smells:`wind`,screen_time:`monitor`,neck_pain:`bone`,weather_change:`cloud`,menstrual_cycle:`droplet`,allergy:`flower`,travel:`car`},fg=[[`volume`,[`hluk`,`hluc`,`hlasn`,`krik`,`kric`,`zvuk`,`rachot`,`noise`,`noisy`,`loud`,`sound`]],[`music`,[`hudb`,`koncert`,`disko`,`festival`,`music`,`concert`]],[`shoppingBag`,[`nakup`,`obchod`,`supermarket`,`hypermarket`,`regal`,`trh`,`shop`,`mall`,`store`,`market`]],[`airVent`,[`klima`,`ventil`,`prievan`,`pruvan`,`vetrak`,`aircon`,`draft`,`draught`,`fan`]],[`users`,[`porad`,`stretnut`,`schodz`,`schuz`,`meeting`,`dav`,`davy`,`davu`,`ludi`,`lidi`,`navstev`,`oslav`,`party`,`crowd`,`people`,`visit`]],[`briefcase`,[`prac`,`kancel`,`zamestn`,`skusk`,`zkousk`,`skol`,`work`,`office`,`job`,`exam`,`school`,`deadline`]],[`bus`,[`autobus`,`bus`,`elektrick`,`tramvaj`,`vlak`,`metro`,`mhd`,`train`,`tram`,`subway`]],[`car`,[`auto`,`jazd`,`jizd`,`sofer`,`riaden`,`rizen`,`car`,`drive`,`driving`]],[`plane`,[`let`,`lety`,`letu`,`lietad`,`letadl`,`letisk`,`letist`,`plane`,`flight`,`flying`,`airport`]],[`sailboat`,[`lod`,`plavb`,`trajekt`,`boat`,`ship`,`ferry`,`cruise`]],[`thermometerSun`,[`horuc`,`horko`,`teplo`,`sauna`,`heat`,`hot`]],[`thermometer`,[`zima`,`chlad`,`mraz`,`cold`,`freez`]],[`sun`,[`slnk`,`slnec`,`slunc`,`svetl`,`svetel`,`sun`,`sunl`,`light`]],[`cloud`,[`pocas`,`dazd`,`dest`,`burk`,`bour`,`vietor`,`vetr`,`vitr`,`front`,`rain`,`storm`,`wind`,`weather`]],[`smartphone`,[`mobil`,`telefon`,`phone`,`mobile`]],[`monitor`,[`pocitac`,`notebook`,`laptop`,`obrazov`,`monitor`,`televiz`,`kino`,`film`,`serial`,`hra`,`hry`,`hier`,`her`,`hranie`,`tv`,`computer`,`screen`,`cinema`,`movie`,`game`]],[`coffee`,[`kava`,`kavu`,`caj`,`coffee`,`tea`,`espresso`]],[`wine`,[`alkohol`,`vino`,`pivo`,`alcohol`,`wine`,`beer`,`drink`]],[`glassWater`,[`voda`,`vody`,`vodu`,`pitn`,`pitie`,`smad`,`zizen`,`water`,`thirst`]],[`utensils`,[`jedl`,`jidl`,`obed`,`hlad`,`cokolad`,`syr`,`cukor`,`cukr`,`sladk`,`food`,`meal`,`hunger`,`chocolate`,`cheese`,`sugar`]],[`dumbbell`,[`cvic`,`posil`,`fitk`,`fitness`,`beh`,`behan`,`sport`,`trening`,`gym`,`run`,`running`,`workout`,`exercise`]],[`cigarette`,[`cigaret`,`dym`,`fajc`,`kour`,`smoke`,`smoking`]],[`wind`,[`vona`,`vone`,`parfum`,`zapach`,`smrad`,`pach`,`chemi`,`farb`,`smell`,`perfume`,`odour`,`odor`,`paint`]],[`flower`,[`pel`,`pyl`,`alerg`,`kvet`,`pollen`]],[`brain`,[`hadk`,`konflikt`,`nerv`,`uzkost`,`panik`,`strach`,`argument`,`fight`,`anxiety`,`panic`,`worry`]],[`moon`,[`noc`,`nocn`,`nespav`,`budeni`,`zobud`,`night`,`insomnia`]],[`bed`,[`spanok`,`spank`,`spanek`,`spat`,`sleep`,`nap`]],[`pill`,[`liek`,`lek`,`leky`,`tablet`,`pill`,`medication`,`medicine`]],[`droplet`,[`hormon`,`ovulac`,`menstru`,`period`]]],pg=(e,t)=>e.length<=3?t===e:t.startsWith(e);function mg(e){let t=String(e).normalize(`NFD`).replace(/\p{Diacritic}/gu,``).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);for(let e of t){let t=fg.find(([,t])=>t.some(t=>pg(t,e)));if(t)return t[0]}return null}var hg=[`rest`,`sleep`,`dark_room`,`hydration`,`relaxation`,`cold_compress`,`warm_compress`,`shower`,`food`,`other`],gg=[`work_study`,`sleep`,`daily_activities`,`social`,`movement`,`rest`,`other`,`none`],_g=[`helped`,`partly`,`not_helped`,`unknown`];function vg(e){return e==null?null:e===0?`none`:e<=3?`mild`:e<=6?`moderate`:`severe`}var yg=`custom:`,bg=e=>e.startsWith(yg),xg=e=>e.startsWith(yg);function Sg(e){return bg(e)?Xr(e)?.label??z(`symptoms.unknown`):z(`symptoms.${e}`)}var Cg=e=>sg.find(t=>t.key===e)?.icon??`sparkles`;function wg(e){return e==null?z(`intensity.notSet`):z(`intensity.value`,{value:e,level:z(`intensity.${vg(e)}`)})}function Tg(e){return e.symptoms.map(e=>e.intensity==null?Sg(e.key):`${Sg(e.key)} ${e.intensity}`).join(`, `)}var Eg=e=>z(`durations.${e}`),Dg=e=>z(`effects.${e}`);function Og(e){return xg(e)?ei(e)?.label??z(`triggers.unknown`):z(`triggers.${e}`)}function kg(e){return xg(e)?mg(ei(e)?.label??``)??`sparkles`:dg[e]??`sparkles`}var Ag=e=>z(`episodeTypes.${e}`),jg=e=>z(`relief.${e}`),Mg=e=>z(`impact.${e}`),Ng=e=>z(`sleep.qualities.${e}`);function Pg({href:e,iconName:t,title:n,meta:r,badge:i}){return K`
    <li>
      <a class="entry" href="${e}">
        ${q(t)}
        <span class="entry__main">
          <span class="entry__title">${n}${i??``}</span>
          <span class="entry__meta">${r}</span>
        </span>
        ${q(`chevronRight`,{size:20})}
      </a>
    </li>`}function Fg(e){return Pg({href:`#/episode/${e.id}`,iconName:`timer`,title:z(`episode.title`),badge:e.endedAt?``:Em(z(`episode.statusOngoing`),{live:!0}),meta:e.endedAt?`${Mm(e.startedAt)} - ${jm(e.endedAt)} · ${zm(e.startedAt,e.endedAt)}`:z(`episode.since`,{time:Mm(e.startedAt)})})}function Ig(e){let t=Jr(e);return Pg({href:`#/symptom/${e.id}`,iconName:`activity`,title:Tg(e),meta:[jm(e.occurredAt),t==null?``:z(`intensity.highest`,{value:wg(t)})].filter(Boolean).join(` · `)})}function Lg(e){let t=kr(e.medicationId);return Pg({href:`#/intake/${e.id}`,iconName:`pill`,title:[t?.name??z(`today.intakeTitle`),e.dose].filter(Boolean).join(` `),meta:[jm(e.takenAt),e.effect?Dg(e.effect):``].filter(Boolean).join(` · `)})}function Rg(e){return Pg({href:`#/sleep?date=${e.date}`,iconName:`bed`,title:z(`sleep.entry`,{duration:Rm(e.minutes)}),meta:[e.quality?Ng(e.quality):z(`sleep.title`),e.source&&e.source!==`manual`?z(`plus.health.providers.${e.source}`):``].filter(Boolean).join(` · `)})}function zg({episodes:e=[],symptomLogs:t=[],intakes:n=[],sleep:r=null}){return K`<ul class="entries">${[...e.map(e=>({at:e.startedAt,render:()=>Fg(e)})),...t.map(e=>({at:e.occurredAt,render:()=>Ig(e)})),...n.map(e=>({at:e.takenAt,render:()=>Lg(e)})),...r?[{at:r.wakeTime??nr(r.date,`06:00`),render:()=>Rg(r)}]:[]].sort((e,t)=>t.at.localeCompare(e.at)).map(e=>e.render())}</ul>`}var Bg=`vestie-backup`,Vg=5e6,Hg=30,Ug=14;async function Wg(e){let t=await Te(Hi(),e);return JSON.stringify({format:Bg,version:1,createdAt:new Date().toISOString(),...t},null,2)}var Gg=e=>e?.format===Bg&&typeof e.kdf?.salt==`string`&&Number.isInteger(e.kdf?.iterations)&&e.kdf.iterations>0&&e.kdf.iterations<=Vg&&typeof e.cipher?.iv==`string`&&typeof e.cipher?.data==`string`;function Kg(e){let t;try{t=JSON.parse(e)}catch{return null}return Gg(t)?{kind:`encrypted`,backup:t,createdAt:t.createdAt??null}:ta(t)?{kind:`newer`}:na(t)?{kind:`plain`,records:t}:null}async function qg(e,t){try{let n=await Ee(e,t);return ta(n)?`newer`:na(n)?n:null}catch{return null}}function Jg(){let{episodes:e,symptomLogs:t,sleepLogs:n}=Vi(),r=[...e.map(e=>e.startedAt),...t.map(e=>e.occurredAt),...n.map(e=>`${e.date}T12:00:00`)].map(e=>new Date(e).getTime()).filter(Number.isFinite);return r.length?r.reduce((e,t)=>t<e?t:e):null}function Yg(e=new Date){let{remind:t,lastAt:n,snoozedUntil:r}=L().backup;if(!t||r&&new Date(r)>e)return!1;if(n)return N(new Date(n),Hg)<=e;let i=Jg();return i!=null&&N(new Date(i),Ug)<=e}var Xg=null;zd(()=>{Xg=null});function Zg({logId:e=null,date:t=null}={}){let n=e?Ur(e):null,r=n?new Date(n.occurredAt):new Date;return Xg={id:n?.id??null,symptoms:n?n.symptoms.map(e=>({...e,pending:!1})):[],vertigoType:n?.vertigoType??null,duration:n?.duration??null,note:n?.note??``,date:n?j(r):t??j(r),time:tr(r),episodeId:n?.episodeId??null,linkEpisode:!n||!!n.episodeId},Xg}var Qg=()=>Xg;function $g(){Xg=null}function e_(){return[`/log/symptoms`,`/log/intensity`,`/log/details`]}function t_(e){let t=e_(),n=t.indexOf(e);return{step:n+1,total:t.length,prev:t[n-1]??null,next:t[n+1]??null}}var n_=e=>e.intensity??(e.pending?5:null);function r_(e,t){e.intensity=t,e.pending=!1}function i_(e){e.pending&&r_(e,5)}function a_({index:e,label:t,value:n,iconName:r}){let i=`int-${e}`;return K`
    <div class="intensity ${n==null?`is-unset`:``}" data-index="${e}">
      <div class="intensity__head">
        ${r?K`<span class="intensity__icon">${q(r,{size:22})}</span>`:``}
        <label class="intensity__label" for="${i}">${t}</label>
      </div>
      <output class="intensity__value" for="${i}">${wg(n)}</output>
      <input class="range" type="range" id="${i}" data-index="${e}" min="0" max="10" step="1"
        value="${n??5}" aria-valuetext="${wg(n)}" />
      <div class="intensity__scale" aria-hidden="true"><span>0</span><span>5</span><span>10</span></div>
      <!-- Vynechať a späť zadať: jedno z dvoch tlačidiel je vždy viditeľné -->
      <div class="intensity__actions">
        <button type="button" class="pill-btn" data-action="clear" data-index="${e}" aria-label="${z(`log.clearLabel`,{name:t})}"${n==null?K` hidden`:``}>
          ${q(`x`,{size:16,strokeWidth:2.25})}${z(`log.clear`)}
        </button>
        <button type="button" class="pill-btn pill-btn--accent" data-action="restore" data-index="${e}"${n==null?``:K` hidden`}>
          ${q(`plus`,{size:16,strokeWidth:2.25})}${z(`log.restore`)}
        </button>
      </div>
    </div>`}function o_(e,t){let n=document.querySelector(`.intensity[data-index="${e}"]`),r=t==null;n.classList.toggle(`is-unset`,r),n.querySelector(`.intensity__value`).textContent=wg(t),n.querySelector(`[data-action="clear"]`).hidden=r,n.querySelector(`[data-action="restore"]`).hidden=!r;let i=n.querySelector(`input[type="range"]`);i.setAttribute(`aria-valuetext`,wg(t)),r&&(i.value=5)}var s_=e=>e.normalize(`NFD`).replace(/\p{Diacritic}/gu,``).toLowerCase();function c_(){return[...sg.map(e=>({key:e.key,icon:e.icon,label:Sg(e.key),info:!!e.info})),...Yr().map(e=>({key:e.key,icon:`sparkles`,label:e.label}))]}function l_(){return[...ug.map(e=>({key:e,icon:kg(e),label:Og(e)})),...$r().map(e=>({key:e.key,icon:kg(e.key),label:e.label}))]}function u_({name:e,legend:t,items:n,selected:r,search:i=!1}){return K`
    <fieldset class="sym-grid">
      <legend class="visually-hidden">${t}</legend>
      ${n.map(t=>K`
          <div class="sym-cell ${t.info?`sym-cell--info`:``}"${i?K` data-search="${s_(t.label)}"`:``}>
            <label class="sym-tile">
              <input type="checkbox" name="${e}" value="${t.key}" id="${e}-${t.key}"${r.includes(t.key)?K` checked`:``} />
              <span class="sym-tile__icon">${q(t.icon,{size:22})}</span>
              <span class="sym-tile__label">${t.label}</span>
              <span class="sym-tile__check">${q(`check`,{size:14,strokeWidth:3})}</span>
            </label>
            ${t.info?K`<button type="button" class="sym-tile__info" data-action="symptomInfo" data-key="${t.key}"
                  aria-label="${z(`symptomInfo.open`,{name:t.label})}">${q(`info`,{size:20})}</button>`:``}
          </div>`)}
    </fieldset>`}var d_={symptomInfo(e){let{key:t}=e.dataset;kh({title:Sg(t),text:z(`symptomInfo.${t}`),closeLabel:z(`symptomInfo.close`)}).then(()=>e.focus())}};function f_(e){let{startedAt:t,endedAt:n}=e,r=n?rr(t,n)?jm(n):Mm(n):z(`episode.statusOngoing`);return`${Mm(t)} - ${r} · ${zm(t,n??new Date)}`}function p_(e=[],t,n){let r=e.filter(e=>e!==`other`).map(t);return e.includes(`other`)&&r.push(n?.trim()||t(`other`)),r.length?r.join(`, `):null}function m_(e){let t=ci(e.id);return t.length?t.map(e=>[kr(e.medicationId)?.name,e.dose,jm(e.takenAt)].filter(Boolean).join(` · `)).join(`, `):null}function h_(e,{withTime:t=!0}={}){return[{key:`type`,step:`type`,value:e.type?Ag(e.type):null},{key:`intensity`,step:`type`,value:e.intensity==null?null:wg(e.intensity)},t&&{key:`time`,value:f_(e)},{key:`symptoms`,step:`symptoms`,value:e.symptoms?.length?Tg(e):null},{key:`triggers`,step:`triggers`,value:(e.triggers??[]).map(Og).join(`, `)||null},{key:`meds`,step:`meds`,value:m_(e)},{key:`helped`,step:`meds`,value:e.helped?Dg(e.helped):null},{key:`relief`,step:`relief`,value:p_(e.relief,jg,e.reliefOther)},{key:`impact`,step:`impact`,value:p_(e.impact,Mg,e.impactOther)}].filter(Boolean)}var g_=e=>h_(e,{withTime:!1}).some(e=>e.value);function __(e,{editable:t=!1}={}){return t?K`
      <ul class="summary-list">
        ${e.map(e=>{let t=z(`episodeFlow.sections.${e.key}`);return e.step?K`
            <li>
              <button type="button" class="summary-row summary-row--edit" data-action="edit" data-step="${e.step}">
                <span class="summary-row__text">
                  <span class="summary-row__label">${t}</span>
                  <span class="summary-row__value">${e.value}</span>
                </span>
                <span class="summary-row__edit" aria-hidden="true">${q(`pencil`,{size:18})}</span>
                <span class="visually-hidden">${z(`episodeFlow.edit`)}</span>
              </button>
            </li>`:K`
              <li class="summary-row">
                <span class="summary-row__label">${t}</span>
                <span class="summary-row__value">${e.value}</span>
              </li>`})}
      </ul>`:K`
    <dl class="summary-list">
      ${e.map(e=>K`
          <div class="summary-row">
            <dt class="summary-row__label">${z(`episodeFlow.sections.${e.key}`)}</dt>
            <dd class="summary-row__value">${e.value}</dd>
          </div>`)}
    </dl>`}var $=null;zd(()=>{$=null});function v_(e){let t=new Date(e.startedAt),n=e.endedAt&&new Date(e.endedAt)?t:new Date;return{episodeId:e.id,type:e.type??null,overall:{intensity:e.intensity??null,pending:e.intensity==null&&!g_(e)},symptoms:(e.symptoms??[]).map(e=>({...e,pending:!1})),triggers:[...e.triggers??[]],medIds:[],medDate:j(n),medTime:tr(n),helped:e.helped??null,relief:[...e.relief??[]],reliefOther:e.reliefOther??``,impact:[...e.impact??[]],impactOther:e.impactOther??``}}function y_(e){return $=v_(e),`/episode/${e.id}/details/${g_(e)?`summary`:`type`}`}function b_(){return[`type`,`symptoms`,...$.symptoms.length?[`intensity`]:[],`triggers`,`meds`,`relief`,`impact`,`summary`]}var x_=(e,t,n)=>n?[...new Set([...e,t])]:e.filter(e=>e!==t);function S_(e,t){return Cm(document.querySelector(`.screen`),e,t),!1}function C_(e){let t=new Date(e);return t.setSeconds(0,0),t}function w_(){let e=$.episodeId;si(e,{type:$.type,intensity:$.overall.intensity,symptoms:$.symptoms.map(({key:e,intensity:t})=>({key:e,intensity:t})),triggers:[...$.triggers],helped:$.helped,relief:[...$.relief],reliefOther:$.relief.includes(`other`)?$.reliefOther.trim():``,impact:[...$.impact],impactOther:$.impact.includes(`other`)?$.impactOther.trim():``})}function T_(){let e=ni($.episodeId),t=new Date(e.startedAt).getTime(),n=e.endedAt?new Date(e.endedAt).getTime():Date.now(),r=new Date(Math.min(Math.max(new Date(nr($.medDate,$.medTime)).getTime(),t),n)).toISOString();for(let e of Or().filter(e=>$.medIds.includes(e.id)))zr({medicationId:e.id,takenAt:r,dose:e.dose,effect:$.helped});$.medIds=[];let i=ci($.episodeId);if($.helped)for(let e of i.filter(e=>!e.effect))Br(e.id,{effect:$.helped});si($.episodeId,{medicationIntakeIds:i.map(e=>e.id)})}var E_=(e,t,n)=>K`
  <div class="field-row">
    ${Z({label:z(`episodeFlow.date`),name:`${e}Date`,type:`date`,value:t})}
    ${Z({label:z(`episodeFlow.time`),name:`${e}Time`,type:`time`,value:n})}
  </div>`;function D_(e){let t=ti(e);return t&&($.triggers=x_($.triggers,t.key,!0)),t}var O_=(e,t,n)=>K`
  <div class="form-section" id="${e}-wrap"${t.includes(`other`)?``:K` hidden`}>
    ${Z({label:z(`episodeFlow.${e}`),name:e,value:n,placeholder:z(`episodeFlow.${e}Placeholder`),maxlength:80})}
  </div>`,k_={type:{title:()=>z(`episodeFlow.typeTitle`),lead:()=>z(`episodeFlow.typeLead`),body:()=>K`
      <div class="step-options">
        ${xm({name:`episodeType`,legend:z(`episodeFlow.sections.type`),options:[...lg,...$.type&&!lg.includes($.type)?[$.type]:[]].map(e=>({value:e,label:Ag(e)})),selected:$.type})}
      </div>
      <div class="intensity-list form-section">
        ${a_({index:`overall`,label:z(`episodeFlow.intensity`),value:n_($.overall)})}
      </div>`,onChange(e){e.name===`episodeType`&&($.type=e.value)},confirm:()=>i_($.overall)},symptoms:{title:()=>z(`episodeFlow.symptomsTitle`),lead:()=>z(`episodeFlow.symptomsLead`),body:()=>K`
      ${u_({name:`symptom`,legend:z(`episodeFlow.symptomsTitle`),items:c_(),selected:$.symptoms.map(e=>e.key)})}
      <form class="custom-add" data-form="custom">
        <label class="field__label" for="custom-symptom">${z(`log.custom`)}</label>
        <div class="custom-add__row">
          <input class="field__input" id="custom-symptom" name="custom" maxlength="40" autocomplete="off"
            placeholder="${z(`log.customPlaceholder`)}" />
          <button type="submit" class="btn btn--secondary btn--compact">${q(`plus`,{size:20})}<span>${z(`log.customAdd`)}</span></button>
        </div>
      </form>`,onChange(e){e.name===`symptom`&&(e.checked?$.symptoms.push({key:e.value,intensity:null,pending:!0}):$.symptoms=$.symptoms.filter(t=>t.key!==e.value))}},intensity:{title:()=>z(`log.intensityTitle`),lead:()=>z(`log.intensityLead`),body:()=>K`
      <div class="intensity-list">
        ${$.symptoms.map((e,t)=>a_({index:t,label:Sg(e.key),value:n_(e),iconName:Cg(e.key)}))}
      </div>`,confirm:()=>$.symptoms.forEach(i_)},triggers:{title:()=>z(`episodeFlow.triggersTitle`),lead:()=>z(`episodeFlow.triggersLead`),body:()=>K`
      ${u_({name:`trigger`,legend:z(`episodeFlow.triggersTitle`),items:l_(),selected:$.triggers})}
      <form class="custom-add" data-form="customTrigger">
        <label class="field__label" for="custom-trigger">${z(`episodeFlow.customTrigger`)}</label>
        <div class="custom-add__row">
          <input class="field__input" id="custom-trigger" name="custom" maxlength="60" autocomplete="off"
            placeholder="${z(`episodeFlow.customTriggerPlaceholder`)}" />
          <button type="submit" class="btn btn--secondary btn--compact">${q(`plus`,{size:20})}<span>${z(`log.customAdd`)}</span></button>
        </div>
      </form>`,onChange(e){e.name===`trigger`&&($.triggers=x_($.triggers,e.value,e.checked))},beforeLeave(){let e=document.getElementById(`custom-trigger`);e?.value.trim()&&D_(e.value)}},meds:{title:()=>z(`episodeFlow.medsTitle`),lead:()=>z(`episodeFlow.medsLead`),body:()=>{let e=Or(),t=ci($.episodeId);return K`
        ${t.length?K`<section class="form-section" aria-labelledby="meds-logged">
              <h2 class="section-title" id="meds-logged">${z(`episodeFlow.medsLogged`)}</h2>
              ${zg({intakes:t})}
            </section>`:``}
        ${e.length?K`
              <div class="step-options">
                ${xm({name:`med`,type:`checkbox`,legend:z(`episodeFlow.medsTitle`),options:e.map(e=>({value:e.id,label:[e.name,e.dose].filter(Boolean).join(` · `)})),selected:$.medIds})}
              </div>
              <fieldset class="form-section" id="med-when"${$.medIds.length?``:K` hidden`}>
                <legend class="section-title">${z(`episodeFlow.medsWhen`)}</legend>
                ${E_(`med`,$.medDate,$.medTime)}
              </fieldset>`:K`<p class="empty form-section">${z(`episodeFlow.medsNone`)}</p>`}
        <div class="form-section">
          ${X({label:z(`episodeFlow.addMed`),iconName:`plus`,variant:`secondary`,action:`addMed`,block:!0})}
        </div>
        ${e.length||t.length?K`<fieldset class="form-section">
              <legend class="section-title">${z(`episodeFlow.helped`)}</legend>
              ${xm({name:`helped`,legend:z(`episodeFlow.helped`),options:_g.map(e=>({value:e,label:Dg(e)})),selected:$.helped})}
            </fieldset>`:``}`},onChange(e){e.name===`med`&&($.medIds=x_($.medIds,e.value,e.checked),document.getElementById(`med-when`).hidden=!$.medIds.length),e.name===`helped`&&($.helped=e.value),[`medDate`,`medTime`].includes(e.name)&&e.value&&($[e.name]=e.value)},validate(){if(!$.medIds.length)return!0;let e=ni($.episodeId),t=new Date(nr($.medDate,$.medTime));return t>=C_(e.startedAt)&&t<=C_(e.endedAt??new Date)||S_(`medTime`,z(`episodeFlow.medsOutside`))},afterCommit:T_},relief:{title:()=>z(`episodeFlow.reliefTitle`),lead:()=>z(`episodeFlow.reliefLead`),body:()=>K`
      <div class="step-options">
        ${xm({name:`relief`,type:`checkbox`,legend:z(`episodeFlow.reliefTitle`),options:hg.map(e=>({value:e,label:jg(e)})),selected:$.relief})}
      </div>
      ${O_(`reliefOther`,$.relief,$.reliefOther)}`,onChange(e){e.name===`relief`&&($.relief=x_($.relief,e.value,e.checked),e.value===`other`&&(document.getElementById(`reliefOther-wrap`).hidden=!e.checked))},onInput(e){e.name===`reliefOther`&&($.reliefOther=e.value)}},impact:{title:()=>z(`episodeFlow.impactTitle`),lead:()=>z(`episodeFlow.impactLead`),body:()=>K`
      <div class="step-options">
        ${xm({name:`impact`,type:`checkbox`,legend:z(`episodeFlow.impactTitle`),options:gg.map(e=>({value:e,label:Mg(e)})),selected:$.impact})}
      </div>
      ${O_(`impactOther`,$.impact,$.impactOther)}`,onChange(e){if(e.name!==`impact`)return;$.impact=x_($.impact,e.value,e.checked);let t=$.impact.filter(e=>e!==`none`);if(e.checked&&(e.value===`none`?t.length:$.impact.includes(`none`))){$.impact=e.value===`none`?[`none`]:t;for(let e of document.querySelectorAll(`input[name="impact"]`))e.checked=$.impact.includes(e.value)}document.getElementById(`impactOther-wrap`).hidden=!$.impact.includes(`other`)},onInput(e){e.name===`impactOther`&&($.impactOther=e.value)}},summary:{title:()=>z(`episodeFlow.summaryTitle`),lead:()=>z(`episodeFlow.summaryLead`),body:e=>{let t=h_(e),n=t.filter(e=>!e.value);return K`
        <div class="summary-status">
          ${e.endedAt?Em(z(`episode.statusEnded`),{neutral:!0}):Em(z(`episode.statusOngoing`),{live:!0})}
        </div>
        ${__(t.filter(e=>e.value),{editable:!0})}
        ${n.length?K`<section class="summary-missing" aria-labelledby="missing-title">
              <h2 class="section-title" id="missing-title">${z(`episodeFlow.summaryMissing`)}</h2>
              <div class="summary-missing__list">
                ${n.map(e=>K`<button type="button" class="chip-btn" data-action="edit" data-step="${e.step}">
                    ${q(`plus`,{size:16})}${z(`episodeFlow.sections.${e.key}`)}
                  </button>`)}
              </div>
            </section>`:``}`}}};function A_(){return J({header:Y({back:`/today`}),body:K`<h1 class="screen-title" tabindex="-1">${z(`episode.title`)}</h1>
      <p class="screen-lead">${z(`episode.notFound`)}</p>`})}var j_=e=>k_[e.params.step]&&b_().includes(e.params.step)?e.params.step:`type`;function M_(e){let t=k_[j_(e)];return t.beforeLeave?.(),t.validate&&!t.validate()?!1:(w_(),t.afterCommit?.(),!0)}var N_=(e,t)=>`/episode/${e.params.id}/details/${t}`,P_=e=>e===`overall`?$.overall:$.symptoms[Number(e)],F_={render(e){let t=ni(e.params.id);if(!t)return A_();(!$||$.episodeId!==t.id)&&($=v_(t));let n=j_(e),r=k_[n],i=b_();return J({header:Y({backAction:`prevStep`,step:i.indexOf(n)+1,total:i.length}),body:K`
        <h1 class="screen-title" tabindex="-1">${r.title(t)}</h1>
        ${r.lead?K`<p class="screen-lead">${r.lead(t)}</p>`:``}
        ${r.body(t)}`,footer:n===`summary`?X({label:z(`episodeFlow.save`),iconName:`check`,action:`save`,block:!0}):K`
              ${X({label:z(`common.continue`),action:`next`,block:!0})}
              ${X({label:z(`episode.saveLater`),variant:`ghost`,action:`later`,block:!0})}`})},onChange(e,t){if(e.type===`range`)return this.onInput(e,t);k_[j_(t)].onChange?.(e)},onInput(e,t){if(e.type===`range`){let t=Number(e.value);r_(P_(e.dataset.index),t),o_(e.dataset.index,t)}else k_[j_(t)].onInput?.(e)},onSubmit(e,t){if(e.dataset.form===`customTrigger`){D_(e.elements.custom.value)&&t.rerender();return}if(e.dataset.form!==`custom`)return;let n=Zr(e.elements.custom.value);n&&($.symptoms.some(e=>e.key===n.key)||$.symptoms.push({key:n.key,intensity:null,pending:!0}),t.rerender())},actions:{...d_,clear(e){let{index:t}=e.dataset;r_(P_(t),null),o_(t,null),document.querySelector(`[data-action="restore"][data-index="${t}"]`).focus()},restore(e){let{index:t}=e.dataset;r_(P_(t),5),o_(t,5),document.getElementById(`int-${t}`).focus()},next(e,t){if(k_[j_(t)].confirm?.(),!M_(t))return;let n=b_(),r=n[n.indexOf(j_(t))+1],i=t.query.from===`summary`,a=i&&r!==`intensity`?`summary`:r;o(`${N_(t,a)}${i&&a!==`summary`?`?from=summary`:``}`,{replace:!0})},prevStep(e,t){if(!M_(t))return;let n=b_(),r=n.indexOf(j_(t));t.query.from===`summary`?o(N_(t,`summary`),{replace:!0}):o(r>0?N_(t,n[r-1]):`/episode/${t.params.id}`,{replace:!0})},later(e,t){M_(t)&&($=null,o(`/today`,{replace:!0}),Q(z(`episode.savedLater`)))},save(){w_(),$=null,o(`/today`,{replace:!0}),Q(z(`episodeFlow.saved`))},edit(e,t){o(`${N_(t,e.dataset.step)}?from=summary`,{replace:!0})},addMed(e,t){M_(t)&&o(`/treatment/new`)}}};function I_(e){return K`
    <section class="card card--accent episode-live" aria-labelledby="live-title">
      <div class="episode-live__head">
        ${Em(z(`episode.statusOngoing`),{live:!0})}
        <span class="muted small">${z(`episode.since`,{time:Mm(e.startedAt)})}</span>
      </div>
      <div>
        <h2 class="card__title" id="live-title">${z(`episode.title`)}</h2>
        <p class="muted">${z(`episode.lasting`,{duration:zm(e.startedAt)})}</p>
      </div>
      <div class="btn-row">
        ${X({label:z(`episode.addDetails`),variant:`secondary`,action:`details`,compact:!0})}
        ${X({label:z(`episode.end`),variant:`secondary`,action:`endEpisode`,data:{id:e.id},compact:!0})}
      </div>
    </section>`}function L_(e,t,n,{href:r,add:i,empty:a=!1}={}){let o=K`
    <span class="tile__label">${q(e,{size:18})}${t}</span>
    <span class="tile__value${a?` tile__value--empty`:``}">${n}</span>`;return r?K`<a class="tile tile--link" href="${r}">${o}</a>`:i?K`
    <div class="tile tile--with-add">
      ${o}
      <a class="tile__add" href="${i.href}" aria-label="${i.label}" title="${i.label}">${q(`plus`,{size:22,strokeWidth:2.25})}</a>
    </div>`:K`<div class="tile">${o}</div>`}var R_=(e,t,n)=>L_(e,t,K`<span class="tile__lock">${q(`lock`,{size:14})}${z(`plus.name`)}</span>`,{href:`#/plus?from=${n}`});function z_(){let e=z(`today.pressure`),t=z(`today.steps`);if(!R())return[R_(`gauge`,e,`weather`),R_(`footprints`,t,`health`)];let{weather:n,health:r}=L(),i=n.enabled?ji(j()):null,a=r.connected&&r.types.includes(`steps`)?Fi(j()):null;return[i?L_(`gauge`,e,[Km(i.pressure),i.pressureChange==null?``:Ym(i.pressureChange)].filter(Boolean).join(` · `),{href:`#/plus/weather`}):L_(`gauge`,e,z(`today.turnOn`),{href:`#/plus/weather`,empty:!0}),a?.steps==null?L_(`footprints`,t,Xf()?z(`today.connect`):z(`today.mobileOnly`),{href:`#/plus/health`,empty:!0}):L_(`footprints`,t,Qm(a.steps),{href:`#/plus/health`})]}function B_(e){let t=new Map;for(let n of e)for(let e of n.symptoms){let n=t.get(e.key);t.set(e.key,n==null?e.intensity:Math.max(n,e.intensity??n))}return K`
    <ul class="sym-chips" aria-label="${z(`today.symptomsToday`)}">
      ${[...t].map(([e,t])=>K`<li class="sym-chip">${Sg(e)}${t==null?``:K` <strong>${t}</strong>`}</li>`)}
    </ul>`}function V_(){if(!Yg())return``;let{lastAt:e}=L().backup;return K`
    <section class="card backup-card" aria-labelledby="backup-title">
      <div class="backup-card__head">
        ${q(`backup`,{size:22})}
        <h2 class="card__title" id="backup-title">${z(`backup.card.title`)}</h2>
      </div>
      <p class="muted">${e?z(`backup.card.textOld`,{date:Pm(e)}):z(`backup.card.textNever`)}</p>
      <div class="btn-row">
        ${X({label:z(`backup.card.action`),variant:`secondary`,action:`openBackup`,compact:!0})}
        ${X({label:z(`backup.card.later`),variant:`ghost`,action:`snoozeBackup`,compact:!0})}
      </div>
    </section>`}function H_(){let e=K`<span class="visually-hidden">${z(`community.external`)}</span>`,t=(t,n)=>{let r=K`
      ${q(n)}
      <span class="list__text">
        <span class="list__label">${z(`community.${t}`)}</span>
        <span class="list__hint">${z(`community.${t}Hint`)}</span>
      </span>`;return Oe[t]?K`
      <a class="list__row" href="${Oe[t]}" target="_blank" rel="noopener noreferrer">
        ${r}
        <span class="community__ext">${q(`externalLink`,{size:18})}</span>
        ${e}
      </a>`:K`<div class="list__row">${r}${Em(z(`community.soon`),{neutral:!0})}</div>`};return K`
    <section class="section" aria-labelledby="community-title">
      <h2 class="section-title" id="community-title">${z(`community.title`)}</h2>
      <p class="community__lead">${z(`community.lead`)}</p>
      <div class="list">${t(`facebook`,`users`)}${t(`instagram`,`camera`)}${t(`discord`,`messages`)}</div>
      <div class="community-web">
        <h3 class="community-web__title">${z(`community.webTitle`)}</h3>
        <p class="muted">${z(`community.webText`)}</p>
        <a class="community-web__link" href="${Oe.web}" target="_blank" rel="noopener noreferrer">
          ${z(`community.webUrl`)}${q(`externalLink`,{size:18})}${e}
        </a>
      </div>
      <p class="disclaimer">${q(`info`,{size:20})}<span>${z(`community.note`)}</span></p>
    </section>`}var U_={render(){let{name:e}=L(),t=Gi(),n=ri(),r=t.episodes.length+t.symptomLogs.length+t.intakes.length>0||!!t.sleep,i=t.sleep?[Rm(t.sleep.minutes),t.sleep.quality?Ng(t.sleep.quality):``].filter(Boolean).join(` · `):``,a=`#/sleep?date=${j()}`,o=z(`today.nothingYet`);return pm(`today`,K`
      <header class="today-header">
        <h1 class="screen-title today-title" tabindex="-1">
          ${e?z(`today.greetingName`,{name:e}):z(`today.greeting`)}
        </h1>
        ${vm()}
        <p class="today-date">${Am()}</p>
      </header>

      ${n?I_(n):``}

      <section class="card feeling" aria-labelledby="feeling-title">
        <h2 class="card__title" id="feeling-title">${z(`today.howAreYou`)}</h2>
        ${t.symptomLogs.length?B_(t.symptomLogs):K`${Rh({size:150})}<p class="muted">${z(`today.noEntries`)}</p>`}
        <div class="btn-row">
          ${X({label:z(`today.addSymptom`),iconName:`plus`,action:`addSymptom`,compact:!0})}
        </div>
      </section>

      ${n?``:fh()}

      <section class="section" aria-labelledby="overview-title">
        <h2 class="section-title" id="overview-title">${z(`today.overview`)}</h2>
        <div class="tiles tiles--grid">
          ${t.sleep?L_(`bed`,z(`today.sleep`),i,{href:a}):L_(`bed`,z(`today.sleep`),o,{empty:!0,add:{href:a,label:z(`sleep.add`)}})}
          ${L_(`pill`,z(`today.meds`),t.intakes.length?B(`plural.entries`,t.intakes.length):o,{empty:!t.intakes.length,add:{href:`#/medication-intake`,label:z(`today.logIntake`)}})}
          ${z_()}
        </div>
        ${r?zg(t):K`<p class="empty">${z(`today.entriesEmpty`)}</p>`}
      </section>

      ${n?``:V_()}

      ${H_()}`)},mount(e,t){if(!ri())return null;let n=setInterval(()=>t.rerender(),3e4);return()=>clearInterval(n)},actions:{addSymptom(){Zg(),o(`/log/symptoms`)},details(){o(y_(ri()))},openBackup(){o(`/backup`)},async snoozeBackup(e,t){await Ad(e.closest(`.backup-card`)),pa(14),t.rerender()},async endEpisode(e,t){let{id:n}=e.dataset;e.disabled=!0,await Ad(e.closest(`.episode-live`)),oi(n),t.rerender(),Q(z(`episode.endedToast`),{actionLabel:z(`common.undo`),onAction:()=>{li(n),t.rerender()}})}}};function W_(){return J({header:Y({back:`/today`}),body:K`<h1 class="screen-title" tabindex="-1">${z(`episode.title`)}</h1>
      <p class="screen-lead">${z(`episode.notFound`)}</p>`})}function G_(e){return J({variant:`screen--center`,header:Y({back:`/today`}),body:K`
      <div class="episode-started">
        ${Om(`timer`,{large:!0})}
        <h1 class="screen-title" tabindex="-1">${z(`episode.started`)}</h1>
        <p class="big-time">
          <span class="big-time__label">${z(`episode.startedAt`)}</span>
          <time datetime="${e.startedAt}">${jm(e.startedAt)}</time>
        </p>
        <p class="muted">${z(`episode.detailsLater`)}</p>
      </div>`,footer:K`
      ${X({label:z(`episode.addDetails`),action:`addDetails`,block:!0})}
      ${X({label:z(`episode.finishLater`),variant:`outline`,action:`finishLater`,block:!0})}
      <p class="mistake">
        <span>${z(`episode.mistake`)}</span>
        <button type="button" class="link-btn" data-action="cancelNew">${z(`episode.cancel`)}</button>
      </p>`})}function K_(e){let t=Wr(e.id),n=Fr().filter(t=>t.episodeId===e.id);return K`
    ${t.length?K`<section class="section"><h2 class="section-title">${z(`episode.linkedSymptoms`)}</h2>${zg({symptomLogs:t})}</section>`:``}
    ${n.length?K`<section class="section"><h2 class="section-title">${z(`episode.linkedIntakes`)}</h2>${zg({intakes:n})}</section>`:``}`}function q_(e){let t=!e.endedAt,n=g_(e),r=h_(e,{withTime:!1}).filter(e=>e.value);return J({header:Y({back:`/today`}),body:K`
      <div class="episode-head">
        <h1 class="screen-title" tabindex="-1">${z(`episode.title`)}</h1>
        ${t?Em(z(`episode.statusOngoing`),{live:!0}):Em(z(`episode.statusEnded`),{neutral:!0})}
      </div>
      <p class="screen-lead">${Am(new Date(e.startedAt))}</p>
      <dl class="facts">
        <div class="fact">
          <dt>${z(`episode.startedAt`)}</dt>
          <dd>${jm(e.startedAt)}</dd>
        </div>
        <div class="fact">
          <dt>${z(`episode.endedAt`)}</dt>
          <dd>${t?`—`:jm(e.endedAt)}</dd>
        </div>
        <div class="fact">
          <dt>${z(`episode.duration`)}</dt>
          <dd>${zm(e.startedAt,e.endedAt??new Date)}</dd>
        </div>
      </dl>
      ${n?K`<section class="section" aria-labelledby="details-title">
            <h2 class="section-title" id="details-title">${z(`episode.details`)}</h2>
            ${__(r)}
          </section>`:``}
      ${sh(j(e.startedAt))?K`<section class="section" aria-labelledby="context-title">
            <h2 class="section-title" id="context-title">${z(`plus.weather.episodeDay`)}</h2>
            ${sh(j(e.startedAt))}
          </section>`:``}
      ${K_(e)}`,footer:K`
      ${t?X({label:z(`episode.end`),action:`end`,block:!0}):``}
      ${X({label:z(n?`episode.editDetails`:`episode.addDetails`),variant:t?`secondary`:`primary`,action:`addDetails`,block:!0})}
      ${t||n?``:X({label:z(`episode.saveLater`),variant:`secondary`,action:`saveLater`,block:!0})}
      ${X({label:z(`episode.delete`),variant:`danger`,action:`delete`,block:!0})}`})}var J_={render(e){let t=ni(e.params.id);return t?e.query.new===`1`&&!t.endedAt?G_(t):q_(t):W_()},actions:{addDetails(e,t){o(y_(ni(t.params.id)),{replace:t.query.new===`1`})},saveLater(){o(`/today`,{replace:!0}),Q(z(`episode.savedLater`))},finishLater(){o(`/today`,{replace:!0})},cancelNew(e,t){let n=ui(t.params.id);o(`/today`,{replace:!0}),Q(z(`episode.cancelledToast`),{actionLabel:z(`common.undo`),onAction:()=>{di(n),t.rerender()}})},end(e,t){let{id:n}=t.params;oi(n),t.rerender(),Q(z(`episode.endedToast`),{actionLabel:z(`common.undo`),onAction:()=>{li(n),t.rerender()}})},async delete(e,t){if(!await jh({title:z(`episode.deleteTitle`),text:z(`episode.deleteText`),confirmLabel:z(`episode.delete`)}))return;let n=ui(t.params.id);c(`/today`),Q(z(`episode.deletedToast`),{actionLabel:z(`common.undo`),onAction:()=>{di(n),t.rerender()}})}}};function Y_(e){return K`
    <li>
      <a class="entry" href="#/treatment/${e.id}/intake" data-replace>
        <span class="entry__main">
          <span class="entry__title">${[e.name,e.dose].filter(Boolean).join(` · `)}</span>
          ${e.frequency?K`<span class="entry__meta">${e.frequency}</span>`:``}
        </span>
        ${q(`chevronRight`,{size:20})}
      </a>
    </li>`}function X_(e,t){let n=t.filter(t=>t.type===e);return n.length?K`
    <section class="section" aria-labelledby="pick-${e}">
      <h2 class="section-title" id="pick-${e}">${z(`treatment.${e}`)}</h2>
      <ul class="entries">${n.map(Y_)}</ul>
    </section>`:``}var Z_={render(){let e=Or();return J({header:Y({back:`/today`}),body:K`
        <h1 class="screen-title" tabindex="-1">${z(`quickIntake.title`)}</h1>
        ${e.length?K`<p class="screen-lead">${z(`quickIntake.lead`)}</p>${X_(`acute`,e)}${X_(`preventive`,e)}`:K`<p class="screen-lead">${z(`quickIntake.empty`)}</p>`}`,footer:X({label:z(`quickIntake.add`),iconName:`plus`,variant:e.length?`secondary`:`primary`,action:`add`,block:!0})})},actions:{add(){o(`/treatment/new`)}}};function Q_(){return K`
    <div class="pin">
      <div class="pin__dots" id="pin-dots" role="img" aria-label="${z(`pin.progress`,{n:0,total:6})}">
        ${Array.from({length:6},()=>K`<span class="pin__dot"></span>`)}
      </div>
      <p class="pin__status" id="pin-status" role="status" aria-live="polite"></p>
      <div class="pinpad" role="group" aria-label="${z(`pin.keypad`)}">
        ${[1,2,3,4,5,6,7,8,9].map(e=>K`<button type="button" class="pinpad__key" data-action="pinDigit" data-digit="${e}">${e}</button>`)}
        <span></span>
        <button type="button" class="pinpad__key" data-action="pinDigit" data-digit="0">0</button>
        <button type="button" class="pinpad__key pinpad__key--icon" data-action="pinBackspace" aria-label="${z(`pin.delete`)}">
          ${q(`delete`,{size:26})}
        </button>
      </div>
    </div>`}function $_({onComplete:e}){let t=``,n=!1;function r(){let e=document.getElementById(`pin-dots`);e&&([...e.children].forEach((e,n)=>e.classList.toggle(`is-filled`,n<t.length)),e.setAttribute(`aria-label`,z(`pin.progress`,{n:t.length,total:6})))}let i={async digit(a){if(!(n||t.length>=6)&&(t+=a,r(),t.length===6)){let a=t;n=!0,i.setDisabled(!0);try{await e(a)}finally{n=!1,t=``,r(),i.setDisabled(!1)}}},backspace(){n||(t=t.slice(0,-1),r())},status(e,{error:t=!1}={}){let n=document.getElementById(`pin-status`);n&&(n.textContent=e??``,n.classList.toggle(`pin__status--error`,t))},setDisabled(e){document.querySelectorAll(`.pinpad__key`).forEach(t=>{t.disabled=e})},listenToKeyboard(){let e=e=>{/^[0-9]$/.test(e.key)?i.digit(e.key):e.key===`Backspace`&&i.backspace()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)}};return i}function ev(e,t){let n=Math.ceil((e-Date.now())/1e3);return n<=120?z(`pin.blockedSeconds`,{n:Math.max(n,1)}):z(`pin.blocked`,{time:t(e)})}async function tv(e){e.open&&(await new Promise(t=>{e.addEventListener(`close`,t,{once:!0}),setTimeout(t,300)}),e.open&&e.close())}function nv(e){return e?.blockedUntil?ev(e.blockedUntil,jm):e?.code===`device`||e?.code===`moved`?z(`pin.deviceError`):e?.code===`wrong`?z(`pin.wrong`):(console.error(`[pin] Overenie PIN-u sa nepodarilo`,e),z(`pin.unlockError`))}async function rv({text:e}={}){if(!un())return!0;let t=document.getElementById(`dialog`);return await tv(t),t.setAttribute(`aria-labelledby`,`dialog-title`),t.innerHTML=String(K`
    <h2 class="dialog__title" id="dialog-title">${z(`pinConfirm.title`)}</h2>
    ${e?K`<p class="dialog__text">${e}</p>`:``}
    ${Q_()}
    <div class="dialog__actions">
      <button type="button" class="btn btn--ghost btn--block" data-pin-cancel>${z(`common.cancel`)}</button>
    </div>`),new Promise(e=>{let n=!1,r=!1,i=null,a=()=>{},o=Et(),s=r=>{n||(n=!0,clearInterval(i),a(),o(),t.removeEventListener(`click`,u),t.removeEventListener(`close`,d),t.open&&t.close(),e(r))},c=$_({onComplete:async e=>{c.status(z(`pin.checking`));try{await Jn(e)}catch(e){c.status(nv(e),{error:!0});return}s(!0)}}),l=async()=>{await vn();let e=hn(),t=e>Date.now();t?(c.setDisabled(!0),c.status(ev(e,jm),{error:!0})):r&&(c.setDisabled(!1),c.status(``)),r=t};function u(e){let t=e.target.closest(`[data-action]`);e.target.closest(`[data-pin-cancel]`)?s(!1):t?.dataset.action===`pinDigit`&&hn()<=Date.now()?c.digit(t.dataset.digit):t?.dataset.action===`pinBackspace`&&c.backspace()}t.addEventListener(`click`,u);let d=()=>{t.open||s(!1)};t.addEventListener(`close`,d),t.returnValue=``,t.showModal(),Nd(t),a=c.listenToKeyboard(),l(),i=setInterval(l,1e3)})}async function iv(){return await rv({text:z(`pinConfirm.export`)})?Xd(()=>Mt(`${j()}.json`,JSON.stringify(Hi(),null,2)),`share`):!1}async function av({title:e,text:t,confirmLabel:n,offerBackup:r=!0}){let i=await Ah({title:e,text:[t,R()&&!L().plus.simulated?z(`privacy.plusNotCancelled`,{store:Fa()}):``],choices:[{value:`erase`,label:n},...r?[{value:`backup`,label:z(`privacy.backupFirst`),variant:`outline`}]:[]]});return i===`backup`&&o(`/backup`),i!==`erase`||!await rv({text:z(`pinConfirm.erase`)})?!1:(Oh(),Nt(),ep(),ma(),Sd(),o(`/start/language`,{replace:!0}),!0)}function ov(e=navigator.userAgent){let t=(e.match(/\(([^)]*)\)/)?.[1]??``).split(`;`).map(e=>e.trim()).filter(Boolean),n=t.findIndex(e=>/^Android\b/.test(e));if(n>=0){let e=(t[n+1]??``).replace(/\s*Build\/.*$/,``);return{system:t[n],device:e&&e!==`wv`&&e!==`K`?e:``}}let r=e.match(/(iPhone|iPad)[^)]*?OS ([\d_]+)/);return r?{system:`iOS ${r[2].replace(/_/g,`.`)}`,device:r[1]}:{system:t[0]??``,device:``}}async function sv(){let e=await Je().catch(()=>``),{system:t,device:n}=await Ye()??ov();return{version:e,system:t,device:n}}function cv({version:e,system:t,device:n}){let r=z(`app.name`),i=z(`bugReport.subject`,{app:r,version:e}),a=z(`bugReport.body`,{app:r,version:e,system:t||`–`,device:n||`–`}).replace(/\r?\n/g,`\r
`);return`mailto:${De}?subject=${encodeURIComponent(i)}&body=${encodeURIComponent(a)}`}var lv=[0,1,5,15],uv=`unsupported`;function dv(e){return K`
    ${Tm({name:`lockScreenEpisode`,label:z(`lockScreen.setting`),hint:z(`lockScreen.settingHint`),checked:e.lockScreen.liveActivity!==!1,iconName:`timer`})}
    <div class="list__row">
      ${q(`smartphone`)}
      <span class="list__text">
        <span class="list__label">${z(`lockScreen.howTo`)}</span>
        <span class="list__hint">${z(`lockScreen.howToHint`)}</span>
      </span>
    </div>`}function fv(e){let t=un();return K`
    <section class="profile-section" aria-labelledby="security-title">
      <h2 id="security-title">${z(`security.title`)}</h2>
      <div class="list">
        ${Tm({name:`appLock`,label:z(`security.pin`),hint:z(t?Un()?`security.pinOnHintFingerprint`:`security.pinOnHint`:`security.pinOffHint`),checked:t,iconName:`lock`})}
        ${t?K`
              <a class="list__row" href="#/security/pin?mode=change">
                ${q(`keyRound`)}<span class="list__label">${z(`security.changePin`)}</span>${q(`chevronRight`,{size:20})}
              </a>
              ${uv===`unsupported`?``:Tm({name:`fingerprint`,label:z(`security.fingerprint`),hint:z(`security.fingerprintHint`),checked:Un(),iconName:`fingerprint`})}
              <div class="list__field">
                <label class="field__label" for="f-autoLock">${z(`security.autoLock`)}</label>
                <select class="field__input" id="f-autoLock" name="autoLock">
                  ${lv.map(t=>K`<option value="${t}"${t===(e.autoLockMinutes??1)?K` selected`:``}>
                      ${z(`security.autoLockOptions.m${t}`)}
                    </option>`)}
                </select>
              </div>`:``}
        ${Ge()?``:K`<label class="list__row list__row--switch is-disabled" for="f-biometrics">
              ${q(`scanFace`)}
              <span class="list__text">
                <span class="list__label">${z(`security.biometrics`)}</span>
                <span class="list__hint" id="f-biometrics-hint">${z(`security.biometricsHint`)}</span>
              </span>
              <input class="switch" type="checkbox" role="switch" id="f-biometrics" disabled aria-describedby="f-biometrics-hint" />
            </label>`}
      </div>
      ${bm(Ge())}
    </section>`}var pv={render(){let e=L();return pm(`profile`,K`
      <h1 class="screen-title" tabindex="-1">${z(`profile.title`)}</h1>

      <section class="profile-section" aria-labelledby="plus-title">
        <h2 id="plus-title">${z(`plus.name`)}</h2>
        <div class="list">
          <a class="list__row" href="#/plus">
            ${q(`sparkles`)}
            <span class="list__text">
              <span class="list__label">${z(R()?`profile.plusActive`:`profile.plusTry`)}</span>
              <span class="list__hint">${Ei()?z(`plus.manage.trialUntil`,{date:Pm(Ei())}):z(`profile.plusHint`)}</span>
            </span>
            ${q(`chevronRight`,{size:20})}
          </a>
          ${Tm({name:`previewPlus`,label:z(`profile.previewPlus`),hint:z(`profile.previewPlusHint`),checked:R(),iconName:`lock`})}
        </div>
      </section>

      <section class="profile-section" aria-labelledby="me-title">
        <h2 id="me-title">${z(`profile.me`)}</h2>
        ${Z({label:z(`profile.name`),name:`name`,value:e.name,placeholder:z(`profile.namePlaceholder`),hint:z(`profile.nameHint`),autocomplete:`given-name`,maxlength:40})}
      </section>

      <section class="profile-section" aria-labelledby="lang-title">
        <h2 id="lang-title">${z(`profile.language`)}</h2>
        <label class="visually-hidden" for="f-language">${z(`profile.language`)}</label>
        <select class="field__input" id="f-language" name="language">
          ${co.map(t=>K`<option value="${t}" lang="${t}"${t===e.language?K` selected`:``}>${go(t,`language.${t}`)}</option>`)}
        </select>
      </section>

      <section class="profile-section" aria-labelledby="tracking-title">
        <h2 id="tracking-title">${z(`profile.tracking`)}</h2>
        <div class="list">
          <a class="list__row" href="#/profile/condition">
            ${q(`activity`)}
            <span class="list__text">
              <span class="list__label">${z(`profile.condition`)}</span>
              <span class="list__hint">${e.condition?z(`condition.options.${e.condition}`):z(`profile.conditionNone`)}</span>
            </span>
            ${q(`chevronRight`,{size:20})}
          </a>
          ${Tm({name:`cycleTracking`,label:z(`profile.cycle`),checked:e.cycleTracking===!0,iconName:`calendar`})}
          ${Tm({name:`reminderEnabled`,label:z(`profile.reminders`),checked:e.reminder.enabled,iconName:`bell`})}
          ${e.reminder.enabled?K`<div class="list__field">
                ${Z({label:z(`profile.reminderTime`),name:`reminderTime`,type:`time`,value:e.reminder.time})}
              </div>`:``}
          ${rt()?dv(e):``}
        </div>
      </section>

      <section class="profile-section" aria-labelledby="display-title">
        <h2 id="display-title">${z(`profile.display`)}</h2>
        <div class="list">
          <div class="list__field list__field--first">
            <span class="field__label" aria-hidden="true">${z(`profile.appearance`)}</span>
            ${Sm({name:`theme`,legend:z(`profile.appearance`),selected:e.theme??`system`,options:Pd.map(e=>({value:e,label:z(`profile.themes.${e}`)}))})}
          </div>
        </div>
      </section>

      <section class="profile-section" aria-labelledby="integrations-title">
        <h2 id="integrations-title">${z(`profile.integrations`)}</h2>
        <div class="list">
          <a class="list__row" href="${R()?`#/plus/health`:`#/plus?from=health`}">
            ${q(`watch`)}
            <span class="list__text">
              <span class="list__label">${z(`profile.health`)}</span>
              <span class="list__hint">${z(nh(`profile.healthHint`))}</span>
            </span>
            ${R()?``:q(`lock`,{size:18,label:z(`plus.lockedLabel`)})}
            ${q(`chevronRight`,{size:20})}
          </a>
          <a class="list__row" href="${R()?`#/plus/weather`:`#/plus?from=weather`}">
            ${q(`gauge`)}
            <span class="list__text">
              <span class="list__label">${z(`plus.features.weather.title`)}</span>
              <span class="list__hint">${z(`profile.weatherHint`)}</span>
            </span>
            ${R()?``:q(`lock`,{size:18,label:z(`plus.lockedLabel`)})}
            ${q(`chevronRight`,{size:20})}
          </a>
        </div>
      </section>

      ${fv(e)}

      <section class="profile-section" aria-labelledby="privacy-title">
        <h2 id="privacy-title">${z(`profile.privacy`)}</h2>
        <div class="list">
          <div class="list__row">
            ${q(`smartphone`)}
            <span class="list__text">
              <span class="list__label">${z(`privacy.deviceOnly`)}</span>
              <span class="list__hint">${z(`privacy.deviceOnlyHint`)}</span>
            </span>
          </div>
          <a class="list__row" href="#/backup">
            ${q(`backup`)}
            <span class="list__text">
              <span class="list__label">${z(`backup.title`)}</span>
              <span class="list__hint">${e.backup.lastAt?z(`backup.lastAt`,{date:Pm(e.backup.lastAt)}):z(`backup.profileHint`)}</span>
            </span>
            ${q(`chevronRight`,{size:20})}
          </a>
          <button type="button" class="list__row" data-action="exportData">
            ${q(`download`)}
            <span class="list__text">
              <span class="list__label">${z(`privacy.export`)}</span>
              <span class="list__hint">${z(`privacy.exportHint`)}</span>
            </span>
          </button>
          <a class="list__row" href="#/privacy-policy">
            ${q(`fileText`)}
            <span class="list__label">${z(`privacyPolicy.title`)}</span>
            ${q(`chevronRight`,{size:20})}
          </a>
          <a class="list__row" href="#/terms">
            ${q(`fileText`)}
            <span class="list__label">${z(`terms.title`)}</span>
            ${q(`chevronRight`,{size:20})}
          </a>
          <a class="list__row" href="#/about">
            ${q(`info`)}
            <span class="list__label">${z(`about.row`)}</span>
            ${q(`chevronRight`,{size:20})}
          </a>
          <div class="list__row list__row--stacked">
            ${q(`shield`)}
            <span class="list__text">
              <span class="list__label">${z(`privacy.consent`)}</span>
              ${e.consent?.healthDataAt?K`<span class="list__hint">${z(`privacy.consentGiven`,{date:Pm(e.consent.healthDataAt)})}</span>`:``}
              <button type="button" class="link-btn list__action" data-action="withdrawConsent">${z(`privacy.withdraw`)}</button>
            </span>
          </div>
          <button type="button" class="list__row list__row--danger" data-action="deleteAll">
            ${q(`trash`)}
            <span class="list__label">${z(`profile.deleteAll`)}</span>
          </button>
        </div>
      </section>

      <section class="profile-section" aria-labelledby="help-title">
        <h2 id="help-title">${z(`profile.help`)}</h2>
        <div class="list">
          <button type="button" class="list__row" data-action="reportBug">
            ${q(`bug`)}
            <span class="list__text">
              <span class="list__label">${z(`profile.reportBug`)}</span>
              <span class="list__hint">${z(`profile.reportBugHint`)}</span>
            </span>
          </button>
        </div>
      </section>

      <div class="section">
        ${X({label:z(`profile.logout`),variant:`outline`,iconName:`logOut`,action:`logout`,block:!0})}
      </div>

      <p class="disclaimer">${q(`info`,{size:20})}<span>${z(`profile.disclaimer`)}</span></p>`,{header:Y({back:`/today`})})},mount(e,t){let n=!0;return xt().then(e=>{n&&e!==uv&&(uv=e,un()&&t.rerender())}),()=>{n=!1}},async onChange(e,t){let{reminder:n}=L();switch(e.name){case`previewPlus`:ao(e.checked),t.rerender();break;case`name`:Tr({name:e.value.trim(),nameSetAt:e.value.trim()?new Date().toISOString():null}),Q(z(`profile.saved`));break;case`language`:fo(e.value),Tr({language:e.value}),mn({language:e.value}),Dh(),t.rerender();break;case`theme`:Tr({theme:e.value}),mn({theme:e.value}),Ld(e.value);break;case`appLock`:o(`/security/pin?mode=${e.checked?`set`:`disable`}`);break;case`fingerprint`:e.checked?(uv=await xt(),uv===`ready`?await rv({text:z(`pinConfirm.fingerprint`)})&&Q(z(await Gn()?`security.fingerprintOn`:`security.fingerprintError`)):Q(z(`security.fingerprintNone`))):(await Kn(),Q(z(`security.fingerprintOff`))),un()&&location.hash.startsWith(`#/profile`)&&t.rerender();break;case`autoLock`:{let n=Number(e.value);if(n>(L().autoLockMinutes??1)&&!await rv({text:z(`pinConfirm.autoLock`)})){t.rerender();break}Tr({autoLockMinutes:n}),Q(z(`profile.saved`));break}case`cycleTracking`:Tr({cycleTracking:e.checked});break;case`lockScreenEpisode`:Ui({liveActivity:e.checked}),Q(z(`profile.saved`)),t.rerender();break;case`reminderEnabled`:{let r=!1;try{r=e.checked&&await xh()}catch(e){if(Zd(e))return;throw e}e.checked&&!r&&Q(z(`notifications.denied`)),Tr({reminder:{...n,enabled:r}}),wh(),t.rerender(),r&&kd(document.querySelector(`.list__field`));break}case`reminderTime`:e.value&&(Tr({reminder:{...n,time:e.value}}),wh())}},actions:{async exportData(e,t){try{if(!await iv())return;da(),t.rerender(),Q(z(`privacy.exportDone`))}catch(e){if(Zd(e))return;console.error(`[profile] Export sa nepodaril`,e),Q(z(`privacy.exportFailed`))}},async logout(){un()?df():await jh({title:z(`profile.logoutNoPinTitle`),text:z(`profile.logoutNoPinText`),confirmLabel:z(`profile.logoutNoPinConfirm`)})&&o(`/security/pin?mode=set&logout=1`)},async reportBug(){let e=await sv();await jh({title:z(`bugReport.title`),text:[z(`bugReport.open`,{email:`support@vestibularnamigrena.sk`}),z(`bugReport.details`,{details:[e.version,e.system,e.device].filter(Boolean).join(`, `)}),z(`bugReport.health`)],confirmLabel:z(`bugReport.confirm`),cancelLabel:z(`common.close`)})&&(window.location.href=cv(e))},withdrawConsent(){return av({title:z(`privacy.withdrawTitle`),text:z(`privacy.withdrawText`),confirmLabel:z(`privacy.withdrawConfirm`)})},deleteAll(){return av({title:z(`profile.deleteAllTitle`),text:z(`profile.deleteAllText`),confirmLabel:z(`profile.deleteAllConfirm`)})}}},mv=6,hv=`password.passwort.heslo.hesla.heslicko.tajne.secret.admin.login.welcome.vitajte.vitaj.letmein.iloveyou.milujem.miluju.laska.zlaticko.princezna.princess.monkey.dragon.football.futbal.hokej.sunshine.superman.batman.master.shadow.qwerty.qwertz.ahoj.hello.google.android.iphone.samsung.telefon.mobil.vestie.vestibularna.vestibular.migrena.migrene.migraine.zaloha.zalohy.backup.zaznamy.dennik`.split(`.`),gv=[`1234567890`,`abcdefghijklmnopqrstuvwxyz`,`qwertyuiop`,`qwertzuiop`,`asdfghjkl`,`yxcvbnm`,`zxcvbnm`],_v=[...gv,...gv.map(e=>[...e].reverse().join(``))],vv=e=>e.normalize(`NFD`).replace(/\p{M}/gu,``).toLowerCase();function yv(e){let t=``,n=0;for(;n<e.length;){let r=n;for(let t=n+3;t<=e.length;t+=1){let i=e.slice(n,t);if(_v.some(e=>e.includes(i)))r=t;else break}r>n?n=r:t+=e[n++]}return t}function bv(e){let t=vv(e);for(let e of hv)t=t.replaceAll(e,` `);return t=t.replace(/(19|20)\d\d/g,` `),t=t.replace(/[\s\p{P}\p{S}]+/gu,` `),t=t.split(` `).map(e=>yv(e).replace(/(.+?)\1+/g,`$1`)).join(``),t}function xv(e){return[...e].length<12?`tooShort`:new Set(vv(e)).size<5||[...bv(e)].length<mv?`weak`:null}var Sv=null;zd(()=>{Sv=null});function Cv(){let{lastAt:e,remind:t}=L().backup;return J({header:Y({back:`/profile`}),form:!0,body:K`
      <h1 class="screen-title" tabindex="-1">${z(`backup.title`)}</h1>
      <p class="screen-lead">${z(nh(`backup.lead`))}</p>
      <p class="backup-status">
        ${q(e?`check`:`info`,{size:20})}
        <span>${e?z(`backup.lastAt`,{date:Pm(e)}):z(`backup.never`)}</span>
      </p>

      <section class="section" aria-labelledby="create-title">
        <h2 class="section-title" id="create-title">${z(`backup.createTitle`)}</h2>
        ${Z({label:z(`backup.password`),name:`password`,type:`password`,autocomplete:`new-password`,hint:z(`backup.passwordHint`,{n:12})})}
        ${Z({label:z(`backup.passwordRepeat`),name:`passwordRepeat`,type:`password`,autocomplete:`new-password`})}
        <p class="info-note">${q(`info`,{size:20})}<span>${z(`backup.passwordWarning`)}</span></p>
        <p class="info-note">${q(`shield`,{size:20})}<span>${z(nh(`backup.cloudWarning`))}</span></p>
        <div class="section-sm">${X({label:z(`backup.create`),iconName:`fileLock`,type:`submit`,block:!0,id:`backup-create`})}</div>
      </section>

      <section class="section" aria-labelledby="restore-title">
        <h2 class="section-title" id="restore-title">${z(`backup.restoreTitle`)}</h2>
        <div class="list">
          <button type="button" class="list__row" data-action="pickBackup">
            ${q(`upload`)}
            <span class="list__text">
              <span class="list__label">${z(`backup.restore`)}</span>
              <span class="list__hint">${z(`backup.restoreHint`)}</span>
            </span>
          </button>
        </div>
      </section>

      <section class="section" aria-labelledby="remind-title">
        <h2 class="section-title" id="remind-title">${z(`backup.reminderTitle`)}</h2>
        <div class="list">${Tm({name:`remind`,label:z(`backup.reminder`),hint:z(`backup.reminderHint`),checked:t,iconName:`bell`})}</div>
      </section>

      <p class="disclaimer">${q(`shield`,{size:20})}<span>${z(`backup.privacy`)}</span></p>`})}function wv(){return J({header:Y({backAction:`cancelRestore`}),form:!0,body:K`
      <h1 class="screen-title" tabindex="-1">${z(`backup.restoreTitle`)}</h1>
      <p class="screen-lead">${Sv.createdAt?z(`backup.restoreLeadDate`,{date:Pm(Sv.createdAt)}):z(`backup.restoreLead`)}</p>
      ${Z({label:z(`backup.password`),name:`restorePassword`,type:`password`,autocomplete:`current-password`})}
      <p class="info-note">${q(`info`,{size:20})}<span>${z(`privacy.importText`)}</span></p>`,footer:K`
      ${X({label:z(`backup.restoreSubmit`),iconName:`upload`,type:`submit`,block:!0,id:`backup-restore`})}
      ${X({label:z(`common.cancel`),variant:`ghost`,action:`cancelRestore`,block:!0})}`})}function Tv(e){try{ua(e)}catch(e){console.error(`[backup] Zálohu sa nepodarilo obnoviť`,e),Q(z(`backup.errors.invalidFile`));return}Sv=null,Dh(),Q(z(`privacy.importDone`)),o(`/today`,{replace:!0})}async function Ev(e,t){let n=new FormData(e),r=String(n.get(`password`)??``),i=xv(r);if(i){Cm(e,`password`,z(`backup.errors.${i}`,{n:12}));return}if(r!==String(n.get(`passwordRepeat`)??``)){Cm(e,`passwordRepeat`,z(`backup.errors.mismatch`));return}if(!await rv({text:z(`pinConfirm.backup`)}))return;let a=e.querySelector(`#backup-create`);a.disabled=!0,Q(z(`backup.creating`));try{let e=await Wg(r);if(!await Xd(()=>Mt(`${z(`backup.fileName`)}-${j()}.json`,e),`share`)){a.disabled=!1;return}da(),t.rerender(),Q(z(`backup.created`))}catch(e){if(Zd(e))return;console.error(`[backup] Zálohu sa nepodarilo vytvoriť`,e),a.disabled=!1,Q(z(`backup.failed`))}}async function Dv(e){let t=String(new FormData(e).get(`restorePassword`)??``);if(!t){Cm(e,`restorePassword`,z(`backup.errors.passwordRequired`));return}let n=e.querySelector(`#backup-restore`);n.disabled=!0;let r=null;try{r=await qg(Sv.backup,t)}catch(e){console.error(`[backup] Zálohu sa nepodarilo odomknúť`,e)}finally{n.disabled=!1}!r||r===`newer`?Cm(e,`restorePassword`,z(r?`backup.errors.newerVersion`:`backup.errors.wrongPassword`)):await jh({title:z(`privacy.importTitle`),text:z(`privacy.importText`),confirmLabel:z(`privacy.importConfirm`)})&&Tv(r)}var Ov={render(e){return e.query.restore||(Sv=null),Sv?wv():Cv()},onSubmit(e,t){return Sv?Dv(e):Ev(e,t)},onChange(e){e.name===`remind`&&fa(e.checked)},actions:{async pickBackup(e,t){if(!await rv({text:z(`pinConfirm.restore`)}))return;let n=null;try{let e=await Xd(()=>Pt(`application/json,.json`),`picker`);if(!e)return;if(e.size>20971520){Q(z(`backup.errors.tooLarge`));return}n=Kg(await e.text())}catch(e){if(Zd(e))return;console.error(`[backup] Súbor zálohy sa nepodarilo prečítať`,e)}!n||n.kind===`newer`?Q(z(n?`backup.errors.newerVersion`:`backup.errors.invalidFile`)):n.kind===`plain`?await jh({title:z(`privacy.importTitle`),text:z(`privacy.importText`),confirmLabel:z(`privacy.importConfirm`)})&&Tv(n.records):(Sv=n,s(`/backup?restore=1`),t.rerender(),document.getElementById(`f-restorePassword`)?.focus())},cancelRestore(e,t){Sv=null,s(`/backup`),t.rerender()}}},kv=`/log/symptoms`;function Av(){let e=Qg().symptoms.length,t=document.getElementById(`log-continue`);t.disabled=e===0,t.querySelector(`span`).textContent=e?z(`log.continueCount`,{n:e}):z(`common.continue`)}var jv={render(){let e=Qg(),{step:t,total:n}=t_(kv),r=e.symptoms.map(e=>e.key),i=r.length;return J({header:Y({back:`/today`,step:t,total:n}),body:K`
        <h1 class="screen-title" tabindex="-1">${z(`log.symptomsTitle`)}</h1>
        <p class="screen-lead">${z(`log.symptomsLead`)}</p>

        <div class="search">
          ${q(`search`,{size:20})}
          <input class="field__input search__input" type="search" id="symptom-search" autocomplete="off"
            placeholder="${z(`log.search`)}" aria-label="${z(`log.search`)}" />
        </div>

        ${u_({name:`symptom`,legend:z(`log.symptomsTitle`),items:c_(),selected:r,search:!0})}
        <p class="empty" id="sym-empty" hidden>${z(`log.noMatch`)}</p>

        <form class="custom-add" data-form="custom">
          <label class="field__label" for="custom-symptom">${z(`log.custom`)}</label>
          <div class="custom-add__row">
            <input class="field__input" id="custom-symptom" name="custom" maxlength="40" autocomplete="off"
              placeholder="${z(`log.customPlaceholder`)}" />
            <button type="submit" class="btn btn--secondary btn--compact">${q(`plus`,{size:20})}<span>${z(`log.customAdd`)}</span></button>
          </div>
        </form>`,footer:X({label:i?z(`log.continueCount`,{n:i}):z(`common.continue`),action:`next`,id:`log-continue`,disabled:i===0,block:!0})})},onInput(e){if(e.id!==`symptom-search`)return;let t=s_(e.value.trim()),n=0;for(let e of document.querySelectorAll(`.sym-cell`)){let r=!t||e.dataset.search.includes(t);e.hidden=!r,r&&(n+=1)}document.getElementById(`sym-empty`).hidden=n>0},onChange(e){if(e.name!==`symptom`)return;let t=Qg();e.checked?t.symptoms.push({key:e.value,intensity:null,pending:!0}):t.symptoms=t.symptoms.filter(t=>t.key!==e.value),Av()},onSubmit(e,t){if(e.dataset.form!==`custom`)return;let n=Zr(e.elements.custom.value);if(!n)return;let r=Qg();r.symptoms.some(e=>e.key===n.key)||r.symptoms.push({key:n.key,intensity:null,pending:!0}),t.rerender(),document.getElementById(`custom-symptom`).value=``},actions:{...d_,next(){Qg().symptoms.length&&o(t_(kv).next,{replace:!0})}}},Mv=`/log/intensity`,Nv={render(){let{symptoms:e}=Qg(),{step:t,total:n}=t_(Mv);return J({header:Y({backAction:`prevStep`,step:t,total:n}),body:K`
        <h1 class="screen-title" tabindex="-1">${z(`log.intensityTitle`)}</h1>
        <p class="screen-lead">${z(`log.intensityLead`)}</p>
        <div class="intensity-list">
          ${e.map((e,t)=>a_({index:t,label:Sg(e.key),value:n_(e),iconName:Cg(e.key)}))}
        </div>`,footer:K`
        ${X({label:z(`common.continue`),action:`next`,block:!0})}
        ${X({label:z(`common.skip`),variant:`ghost`,action:`skip`,block:!0})}`})},onInput(e){if(e.type!==`range`)return;let t=Number(e.dataset.index);r_(Qg().symptoms[t],Number(e.value)),o_(t,Number(e.value))},onChange(e){this.onInput(e)},actions:{clear(e){let t=Number(e.dataset.index);r_(Qg().symptoms[t],null),o_(t,null),document.querySelector(`[data-action="restore"][data-index="${t}"]`).focus()},restore(e){let t=Number(e.dataset.index);r_(Qg().symptoms[t],5),o_(t,5),document.getElementById(`int-${t}`).focus()},next(){Qg().symptoms.forEach(i_),o(t_(Mv).next,{replace:!0})},skip(){for(let e of Qg().symptoms)r_(e,null);o(t_(Mv).next,{replace:!0})},prevStep(){o(t_(Mv).prev,{replace:!0})}}},Pv=`/log/details`;function Fv(e){return e.episodeId?ni(e.episodeId):ir(e.date)?ri():null}function Iv(e){return ir(M(e.date))?z(`log.whenToday`,{time:e.time}):z(`log.whenOn`,{date:Am(M(e.date)),time:e.time})}var Lv={render(){let e=Qg(),{step:t,total:n}=t_(Pv),r=Fv(e);return J({header:Y({backAction:`prevStep`,step:t,total:n}),body:K`
        <h1 class="screen-title" tabindex="-1">${z(`log.detailsTitle`)}</h1>
        <p class="screen-lead">${z(`log.detailsLead`)}</p>
        <div class="step-options">
          ${xm({name:`duration`,legend:z(`log.detailsTitle`),options:cg.map(e=>({value:e,label:Eg(e)})),selected:e.duration})}
        </div>

        <fieldset class="form-section">
          <legend class="section-title">${z(`log.when`)}</legend>
          <!-- Čas je predvyplnený (teraz alebo deň z kalendára); polia sa ukážu až na požiadanie -->
          <div class="when-summary"${e.editTime?K` hidden`:``}>
            <span>${Iv(e)}</span>
            <button type="button" class="link-btn" data-action="changeTime" aria-controls="when-fields">${z(`log.changeTime`)}</button>
          </div>
          <div class="field-row" id="when-fields"${e.editTime?``:K` hidden`}>
            <div class="field">
              <label class="field__label" for="f-date">${z(`log.date`)}</label>
              <input class="field__input" type="date" id="f-date" name="date" value="${e.date}" max="${j()}" required />
            </div>
            <div class="field">
              <label class="field__label" for="f-time">${z(`log.time`)}</label>
              <input class="field__input" type="time" id="f-time" name="time" value="${e.time}" required />
            </div>
          </div>
          ${r?xm({name:`linkEpisode`,type:`checkbox`,legend:z(`log.linkEpisode`),options:[{value:`yes`,label:`${z(`log.linkEpisode`)} (${z(`episode.since`,{time:jm(r.startedAt)})})`}],selected:e.linkEpisode?`yes`:null}):``}
        </fieldset>

        <div class="form-section">
          ${Z({label:z(`log.note`),name:`note`,value:e.note,multiline:!0,optional:!0})}
        </div>`,footer:X({label:z(`log.save`),action:`save`,iconName:`check`,block:!0})})},onChange(e){let t=Qg();e.name===`duration`&&(t.duration=e.value),e.name===`date`&&e.value&&(t.date=e.value),e.name===`time`&&e.value&&(t.time=e.value),e.name===`linkEpisode`&&(t.linkEpisode=e.checked)},onInput(e){e.name===`note`&&(Qg().note=e.value)},actions:{changeTime(){Qg().editTime=!0,document.querySelector(`.when-summary`).hidden=!0,document.getElementById(`when-fields`).hidden=!1,document.getElementById(`f-date`).focus()},save(){let e=Qg(),t=Fv(e);Gr({id:e.id,occurredAt:nr(e.date,e.time),symptoms:e.symptoms,vertigoType:e.vertigoType,duration:e.duration,note:e.note,episodeId:t&&e.linkEpisode?t.id:null}),$g(),c(`/today`),Q(z(`log.saved`))},prevStep(){o(t_(Pv).prev,{replace:!0})}}};function Rv(e){return K`
    <ul class="sym-rows">
      ${e.symptoms.map(e=>K`
          <li class="sym-row">
            <span class="icon-badge">${q(Cg(e.key),{size:22})}</span>
            <span class="sym-row__label">${Sg(e.key)}</span>
            <span class="sym-row__value ${e.intensity==null?`muted`:``}">${wg(e.intensity)}</span>
          </li>`)}
    </ul>`}var zv={render(e){let t=Ur(e.params.id);if(!t)return J({header:Y({back:`/today`}),body:K`<h1 class="screen-title" tabindex="-1">${z(`symptomLog.title`)}</h1>
          <p class="screen-lead">${z(`symptomLog.notFound`)}</p>`});let n=t.episodeId?ni(t.episodeId):null;return J({header:Y({back:`/today`}),body:K`
        <h1 class="screen-title" tabindex="-1">${z(`symptomLog.title`)}</h1>
        <p class="screen-lead">${Am(new Date(t.occurredAt))} · ${jm(t.occurredAt)}</p>
        ${Rv(t)}
        <dl class="facts">
          ${t.duration?K`<div class="fact"><dt>${z(`symptomLog.duration`)}</dt><dd>${Eg(t.duration)}</dd></div>`:``}
          ${n?K`<div class="fact"><dt>${z(`symptomLog.episode`)}</dt>
                <dd><a href="#/episode/${n.id}">${z(`episode.since`,{time:jm(n.startedAt)})}</a></dd></div>`:``}
        </dl>
        ${t.note?K`<h2 class="section-title section">${z(`symptomLog.note`)}</h2><p class="note-text">${t.note}</p>`:``}`,footer:K`
        ${X({label:z(`symptomLog.edit`),variant:`secondary`,iconName:`pencil`,action:`edit`,block:!0})}
        ${X({label:z(`symptomLog.delete`),variant:`danger`,action:`delete`,block:!0})}`})},actions:{edit(e,t){Zg({logId:t.params.id}),o(`/log/symptoms`)},async delete(e,t){if(!await jh({title:z(`symptomLog.deleteTitle`),text:z(`symptomLog.deleteText`),confirmLabel:z(`symptomLog.delete`)}))return;let n=Kr(t.params.id);c(`/today`),Q(z(`symptomLog.deletedToast`),{actionLabel:z(`common.undo`),onAction:()=>{qr(n),t.rerender()}})}}};function Bv(e){let t=Fr(e.id)[0];return K`
    <li>
      <a class="entry" href="#/treatment/${e.id}">
        <span class="entry__main">
          <span class="entry__title">${[e.name,e.dose].filter(Boolean).join(` · `)}</span>
          <span class="entry__meta">
            ${[e.frequency,t?z(`treatment.lastTaken`,{when:Mm(t.takenAt)}):z(`treatment.neverTaken`)].filter(Boolean).join(` · `)}
          </span>
        </span>
        ${q(`chevronRight`,{size:20})}
      </a>
    </li>`}function Vv(e,t){let n=t.filter(t=>t.type===e);return K`
    <section class="section" aria-labelledby="group-${e}">
      <h2 class="section-title" id="group-${e}">${z(`treatment.${e}`)}</h2>
      ${n.length?K`<ul class="entries">${n.map(Bv)}</ul>`:K`<p class="empty">${z(`treatment.noneOfType`)}</p>`}
    </section>`}var Hv={render(){let e=Or();return pm(`treatment`,K`
        ${ym(z(`treatment.title`))}
        <p class="screen-lead">${z(`treatment.lead`)}</p>
        ${e.length?K`<p class="treatment-hint">${z(`treatment.hint`)}</p>`:``}
        ${e.length?K`${Vv(`preventive`,e)}${Vv(`acute`,e)}`:K`<p class="empty section">${z(`treatment.empty`)}</p>`}
        <div class="section">
          ${X({label:z(`treatment.add`),iconName:`plus`,variant:e.length?`secondary`:`primary`,action:`add`,block:!0})}
        </div>
        <p class="disclaimer">${q(`info`,{size:20})}<span>${z(`treatment.disclaimer`)}</span></p>`)},actions:{add(){o(`/treatment/new`)}}},Uv=20,Wv=(e,t)=>t?K`<div class="fact"><dt>${e}</dt><dd>${t}</dd></div>`:``;function Gv(e){let t=[e.dose,e.effect?Dg(e.effect):z(`treatment.effectMissing`),e.episodeId?z(`treatment.inEpisode`):``].filter(Boolean);return K`
    <li>
      <a class="entry" href="#/intake/${e.id}">
        <span class="entry__main">
          <span class="entry__title">${Nm(e.takenAt)}</span>
          <span class="entry__meta">${t.join(` · `)}</span>
        </span>
        ${q(`chevronRight`,{size:20})}
      </a>
    </li>`}var Kv={render(e){let t=kr(e.params.id);if(!t)return J({header:Y({back:`/treatment`}),body:K`<h1 class="screen-title" tabindex="-1">${z(`treatment.title`)}</h1>
          <p class="screen-lead">${z(`treatment.notFound`)}</p>`});let n=Fr(t.id),r=e.query.all===`1`,i=_g.map(e=>({key:e,count:n.filter(t=>t.effect===e).length})).filter(e=>e.count);return J({header:Y({back:`/treatment`}),body:K`
        <div class="episode-head">
          <h1 class="screen-title" tabindex="-1">${t.name}</h1>
          ${Em(z(`medications.types.${t.type}`),{neutral:!0})}
        </div>
        <dl class="facts">
          ${Wv(z(`treatment.dose`),t.dose)}
          ${Wv(z(`treatment.frequency`),t.frequency)}
          ${Wv(z(`treatment.taken`),B(`plural.times`,n.length))}
        </dl>
        ${t.note?K`<p class="note-text section-sm">${t.note}</p>`:``}

        ${i.length?K`<section class="section" aria-labelledby="effect-title">
              <h2 class="section-title" id="effect-title">${z(`treatment.effectSummary`)}</h2>
              <ul class="sym-chips sym-chips--start">
                ${i.map(e=>K`<li class="sym-chip">${Dg(e.key)} <strong>${B(`plural.times`,e.count)}</strong></li>`)}
              </ul>
            </section>`:``}

        <section class="section" aria-labelledby="history-title">
          <h2 class="section-title" id="history-title">${z(`treatment.history`)}</h2>
          ${n.length?K`<ul class="entries">${(r?n:n.slice(0,Uv)).map(Gv)}</ul>
                ${!r&&n.length>Uv?K`<button type="button" class="link-btn section-sm" id="show-all" data-action="showAll">
                      ${z(`treatment.showAll`,{n:n.length})}
                    </button>`:``}`:K`<p class="empty">${z(`treatment.historyEmpty`)}</p>`}
        </section>

        <div class="list section">
          <a class="list__row" href="#/treatment/${t.id}/edit">
            ${q(`pencil`)}<span class="list__label">${z(`treatment.edit`)}</span>${q(`chevronRight`,{size:20})}
          </a>
          <button type="button" class="list__row list__row--danger" data-action="delete">
            ${q(`trash`)}<span class="list__label">${z(`treatment.delete`)}</span>
          </button>
        </div>
        <p class="disclaimer">${q(`info`,{size:20})}<span>${z(`treatment.disclaimer`)}</span></p>`,footer:X({label:z(`treatment.logIntake`),iconName:`plus`,action:`logIntake`,block:!0})})},actions:{showAll(e,t){s(`/treatment/${t.params.id}?all=1`),t.rerender()},logIntake(e,t){o(`/treatment/${t.params.id}/intake`)},async delete(e,t){if(!await jh({title:z(`treatment.deleteTitle`),text:z(`treatment.deleteText`),confirmLabel:z(`treatment.delete`)}))return;let n=Nr(t.params.id);c(`/treatment`),Q(z(`treatment.deletedToast`),{actionLabel:z(`common.undo`),onAction:()=>{Pr(n),t.rerender()}})}}};function qv(e,t){if(t===`edit`){let t=Ir(e.params.id);return{intake:t,medication:t?kr(t.medicationId):null}}return{intake:null,medication:kr(e.params.id)}}function Jv({mode:e}){return{render(t){let{intake:n,medication:r}=qv(t,e),i=r?`/treatment/${r.id}`:`/treatment`;if(!r||e===`edit`&&!n)return J({header:Y({back:i}),body:K`<h1 class="screen-title" tabindex="-1">${z(`intake.title`)}</h1>
            <p class="screen-lead">${z(`intake.notFound`)}</p>`});let a=n?new Date(n.takenAt):new Date,o=n?j(a):t.query.date??j(a);return J({form:!0,header:Y({back:i}),body:K`
          <h1 class="screen-title" tabindex="-1">${z(n?`intake.editTitle`:`intake.title`)}</h1>
          <p class="screen-lead">${[r.name,r.dose].filter(Boolean).join(` · `)}</p>
          <div class="form-stack">
            <div class="field-row">
              ${Z({label:z(`intake.date`),name:`date`,type:`date`,value:o})}
              ${Z({label:z(`intake.time`),name:`time`,type:`time`,value:tr(a)})}
            </div>
            ${Z({label:z(`intake.dose`),name:`dose`,value:n?.dose??r.dose,optional:!0})}
            <fieldset class="form-section form-section--tight">
              <legend class="field__label">${z(`intake.effect`)}</legend>
              <p class="field__hint">${z(`intake.effectHint`)}</p>
              ${xm({name:`effect`,legend:z(`intake.effect`),options:_g.map(e=>({value:e,label:Dg(e)})),selected:n?.effect})}
            </fieldset>
            ${Z({label:z(`intake.note`),name:`note`,value:n?.note??``,multiline:!0,optional:!0})}
          </div>`,footer:K`
          ${X({label:z(`intake.save`),type:`submit`,iconName:`check`,block:!0})}
          ${n?X({label:z(`intake.delete`),variant:`danger`,action:`delete`,block:!0}):``}`})},onSubmit(t,n){let{intake:r,medication:i}=qv(n,e);if(!i)return;let a=new FormData(t),o=String(a.get(`date`)||j()),s={medicationId:i.id,takenAt:nr(o,String(a.get(`time`)||tr())),dose:String(a.get(`dose`)??``),effect:a.get(`effect`),note:String(a.get(`note`)??``)};r?Br(r.id,s):zr(s),Q(z(`intake.saved`)),c(`/treatment/${i.id}`)},actions:{async delete(t,n){let{intake:r,medication:i}=qv(n,e);if(!await jh({title:z(`intake.deleteTitle`),text:z(`intake.deleteText`),confirmLabel:z(`intake.delete`)}))return;let a=Vr(r.id);c(`/treatment/${i.id}`),Q(z(`intake.deletedToast`),{actionLabel:z(`common.undo`),onAction:()=>{Hr(a),n.rerender()}})}}}}function Yv(e){let t=Wi(e);return{entries:t,count:t.symptomLogs.length+t.episodes.length,episode:t.episodes.length>0,symptoms:t.symptomLogs.length>0,period:t.period}}function Xv(){let e=new Date(2024,0,1),t=new Intl.DateTimeFormat(po(),{weekday:`short`});return Array.from({length:7},(n,r)=>{let i=t.format(N(e,r)).replace(`.`,``);return i.charAt(0).toLocaleUpperCase(po())+i.slice(1)})}function Zv(e,t,{isToday:n,isSelected:r}){let i=[Am(M(e))];return n&&i.push(z(`calendar.today`)),t.episode&&i.push(z(`calendar.summaryEpisode`)),t.count&&i.push(z(`calendar.summaryEntries`,{n:t.count})),t.period&&i.push(z(`calendar.summaryPeriod`)),!t.count&&!t.period&&i.push(z(`calendar.summaryNone`)),r&&i.push(z(`calendar.selected`)),i.join(`, `)}function Qv(e,{inMonth:t,selectedKey:n,todayKey:r,cycleOn:i}){let a=Yv(e),o=e===r,s=e===n;return K`
    <button type="button" class="${[`cal-day`,t?``:`cal-day--outside`,a.episode?`cal-day--episode`:``,o?`cal-day--today`:``,s?`cal-day--selected`:``].filter(Boolean).join(` `)}" id="day-${e}" data-action="selectDay" data-day="${e}"
      aria-label="${Zv(e,a,{isToday:o,isSelected:s})}"${s?K` aria-pressed="true"`:K` aria-pressed="false"`}>
      <span class="cal-day__num" aria-hidden="true">${Number(e.slice(8))}</span>
      <span class="cal-day__marks" aria-hidden="true">${a.symptoms?K`<span class="cal-dot"></span>`:``}</span>
      ${i&&a.period?K`<span class="cal-period" aria-hidden="true"></span>`:``}
    </button>`}function $v(e,t,n){let r=or(e),i=(r.getDay()+6)%7,a=N(r,-i),o=j(),s=Math.ceil((i+new Date(r.getFullYear(),r.getMonth()+1,0).getDate())/7),c=Array.from({length:s*7},(e,t)=>j(N(a,t)));return K`
    <div class="cal">
      <div class="cal-weekdays" aria-hidden="true">${Xv().map(e=>K`<span>${e}</span>`)}</div>
      <div class="cal-grid">
        ${c.map(r=>Qv(r,{inMonth:r.startsWith(e),selectedKey:t,todayKey:o,cycleOn:n}))}
      </div>
    </div>`}function ey(e,t){let{entries:n,count:r}=Yv(e),i=r+n.intakes.length>0||!!n.sleep,a=e>j();return K`
    <section class="section cal-detail" aria-labelledby="day-title">
      <h2 class="section-title" id="day-title">${Am(M(e))}</h2>
      ${sh(e)}
      ${i?zg(n):K`<p class="empty">${z(`calendar.dayEmpty`)}</p>`}
      ${t?K`<div class="list cal-period-toggle">
            <label class="list__row list__row--switch" for="f-period">
              ${q(`droplet`)}
              <span class="list__label">${z(`calendar.periodMark`)}</span>
              <input class="switch" type="checkbox" role="switch" id="f-period" name="period" data-day="${e}"${n.period?K` checked`:``} />
            </label>
          </div>`:``}
      ${a?``:K`<div class="cal-detail__actions">
            ${X({label:z(`calendar.addSymptom`),iconName:`plus`,variant:`secondary`,action:`addSymptom`,data:{day:e},block:!0})}
            ${n.sleep?``:X({label:z(`sleep.add`),iconName:`bed`,variant:`secondary`,action:`addSleep`,data:{day:e},block:!0})}
          </div>`}
    </section>`}var ty={render(e){let t=j(),n=e.query.day??t,r=e.query.month??n.slice(0,7),i=L().cycleTracking===!0,a=r===ar();return pm(`calendar`,K`
        ${ym(z(`calendar.title`))}
        <div class="cal-head">
          <button type="button" class="icon-btn" id="cal-prev" data-action="month" data-month="${sr(r,-1)}" aria-label="${z(`calendar.prev`)}">
            ${q(`chevronLeft`)}
          </button>
          <h2 class="cal-head__title" aria-live="polite">${Fm(or(r))}</h2>
          <button type="button" class="icon-btn" id="cal-next" data-action="month" data-month="${sr(r,1)}" aria-label="${z(`calendar.next`)}">
            ${q(`chevronRight`)}
          </button>
        </div>
        ${a?``:K`<button type="button" class="link-btn cal-today-link" data-action="goToday">${z(`calendar.backToday`)}</button>`}
        ${$v(r,n,i)}
        <ul class="cal-legend" aria-label="${z(`calendar.legend`)}">
          <li><span class="cal-legend__mark cal-legend__mark--episode" aria-hidden="true"></span>${z(`calendar.legendEpisode`)}</li>
          <li><span class="cal-legend__mark" aria-hidden="true"><span class="cal-dot"></span></span>${z(`calendar.legendSymptoms`)}</li>
          ${i?K`<li><span class="cal-legend__mark" aria-hidden="true"><span class="cal-period cal-period--legend"></span></span>${z(`calendar.legendPeriod`)}</li>`:``}
        </ul>
        ${ey(n,i)}`)},onChange(e,t){e.name===`period`&&(pi(e.dataset.day),t.rerender())},actions:{month(e,t){let n=t.query.day;s(`/calendar?month=${e.dataset.month}${n?`&day=${n}`:``}`),t.rerender()},goToday(e,t){s(`/calendar`),t.rerender(),document.getElementById(`day-${j()}`)?.focus()},selectDay(e,t){let n=e.dataset.day;s(`/calendar?month=${n.slice(0,7)}&day=${n}`),t.rerender(),document.getElementById(`day-title`)?.scrollIntoView({block:`nearest`})},addSymptom(e){Zg({date:e.dataset.day}),o(`/log/symptoms`)},addSleep(e){o(`/sleep?date=${e.dataset.day}`)}}},ny=[30,60,90];function ry(e,t){let n=Math.max(...e.map(e=>e.count),1);return K`
    <ul class="bars">
      ${e.map(e=>K`
          <li class="bars__row">
            <span class="bars__label">${t(e.key)}</span>
            <span class="bars__value">${B(`plural.times`,e.count)}</span>
            <span class="bars__track" aria-hidden="true"><span class="bars__fill" style="width:${Math.max(e.count/n*100,4)}%"></span></span>
          </li>`)}
    </ul>`}var iy=(e,t,{empty:n=!1}={})=>K`
  <div class="stat">
    <span class="stat__value ${n?`stat__value--empty`:``}">${t}</span>
    <span class="stat__label">${e}</span>
  </div>`,ay={render(e){let t=ny.includes(Number(e.query.days))?Number(e.query.days):30,n=Cp(bp(t)),r=z(`insights.noValue`),i=K`
      ${ym(z(`insights.title`))}
      <div class="insights-period">
        ${Sm({name:`days`,legend:z(`insights.periodLabel`),selected:String(t),options:ny.map(e=>({value:String(e),label:B(`plural.days`,e)}))})}
      </div>`;return!n.recordCount&&!n.intakes.length&&!n.sleeps.length?pm(`insights`,K`${i}
          <div class="coming">
            ${Rh({symbol:`chart`,size:200})}
            <p class="muted">${z(`insights.empty`)}</p>
          </div>
          ${X({label:z(`insights.report`),iconName:`fileText`,variant:`secondary`,action:`report`,block:!0})}
          ${oh()}`):pm(`insights`,K`${i}
        <section class="section" aria-labelledby="ov-title">
          <h2 class="section-title" id="ov-title">${z(`insights.overview`)}</h2>
          <div class="stats">
            ${iy(z(`insights.symptomDays`),n.symptomDays)}
            ${iy(z(`insights.episodes`),n.episodeCount)}
            ${iy(z(`insights.avgIntensity`),n.avgIntensity==null?r:Im(n.avgIntensity),{empty:n.avgIntensity==null})}
            ${iy(z(`insights.avgDuration`),n.avgDurationMinutes==null?r:Rm(n.avgDurationMinutes),{empty:n.avgDurationMinutes==null})}
          </div>
        </section>

        ${oh()}

        <section class="section" aria-labelledby="sym-title">
          <h2 class="section-title" id="sym-title">${z(`insights.topSymptoms`)}</h2>
          <p class="muted small">${z(`insights.topSymptomsLead`)}</p>
          ${n.symptoms.length?ry(n.symptoms.slice(0,6),Sg):K`<p class="muted">${z(`insights.empty`)}</p>`}
        </section>

        <section class="section" aria-labelledby="trig-title">
          <h2 class="section-title" id="trig-title">${z(`insights.topTriggers`)}</h2>
          ${n.triggers.length?ry(n.triggers.slice(0,6),Og):K`<p class="muted">${z(`insights.triggersEmpty`)}</p>`}
        </section>

        <section class="section" aria-labelledby="sleep-title">
          <h2 class="section-title" id="sleep-title">${z(`sleep.title`)}</h2>
          ${n.sleeps.length?K`<div class="stats">
                  ${iy(z(`sleep.avg`),Rm(n.avgSleepMinutes))}
                  ${iy(z(`sleep.nights`),n.sleeps.length)}
                </div>
                ${n.sleepQuality.length?ry(n.sleepQuality,Ng):``}`:K`<p class="muted">${z(`report.sleepNone`)}</p>`}
        </section>

        <section class="section" aria-labelledby="meds-title">
          <h2 class="section-title" id="meds-title">${z(`insights.meds`)}</h2>
          ${n.meds.length?K`<ul class="med-stats">
                ${n.meds.map(e=>K`
                    <li class="med-stats__row">
                      <a href="#/treatment/${e.medication.id}" class="med-stats__name">${e.medication.name}</a>
                      <span class="med-stats__count">${B(`plural.times`,e.count)}</span>
                      ${e.effects.length?K`<span class="med-stats__effects">${e.effects.map(e=>`${Dg(e.key)} ${B(`plural.times`,e.count)}`).join(` · `)}</span>`:``}
                    </li>`)}
              </ul>`:K`<p class="muted">${z(`insights.medsEmpty`)}</p>`}
        </section>

        <p class="disclaimer">${q(`info`,{size:20})}<span>${z(`insights.interpretation`)}</span></p>
        <div class="section">
          ${X({label:z(`insights.report`),iconName:`fileText`,action:`report`,block:!0})}
        </div>`)},onChange(e,t){e.name===`days`&&(s(`/insights?days=${e.value}`),t.rerender())},actions:{report(e,t){o(`/report?days=${t.query.days??30}`)}}},oy={render(e){let t=ny.includes(Number(e.query.days))?String(e.query.days):`30`,n=bp(30);return J({form:!0,header:Y({back:`/insights`}),body:K`
        <h1 class="screen-title" tabindex="-1">${z(`report.title`)}</h1>
        <p class="screen-lead">${z(`report.lead`)}</p>
        <div class="step-options">
          ${xm({name:`range`,legend:z(`report.period`),options:[...ny.map(e=>({value:String(e),label:B(`plural.days`,e)})),{value:`custom`,label:z(`report.custom`)}],selected:t})}
        </div>
        <!-- Zobrazí sa iba pri „Vlastné obdobie“ (CSS :has) -->
        <div class="report-custom field-row">
          ${Z({label:z(`report.from`),name:`from`,type:`date`,value:n.from})}
          ${Z({label:z(`report.to`),name:`to`,type:`date`,value:n.to})}
        </div>
        ${R()?``:K`<a class="report-plus-hint" href="#/plus?from=report">
              ${q(`lock`,{size:16})}<span>${z(`report.plusHint`)}</span>
            </a>`}`,footer:X({label:z(`report.create`),type:`submit`,iconName:`fileText`,block:!0})})},onSubmit(e){let t=new FormData(e),n=t.get(`range`),r,i;if(n===`custom`){if(r=String(t.get(`from`)||``),i=String(t.get(`to`)||j()),!r||r>i){Cm(e,`from`,z(`report.invalidRange`));return}}else({from:r,to:i}=bp(Number(n)));o(`/report/view?from=${r}&to=${i}`)}},sy=5,cy=[`meds`,`helped`];function ly({from:e,to:t}){if(!R())return``;let{weather:n,health:r}=L(),i=rm({from:e,to:t}),a=Wp({days:365}),o=a.enough?a.factors.filter(e=>e.strength===`strong`||e.strength===`possible`):[];return K`
    ${n.enabled&&i.rows.length?K`<section>
          <h3>${z(`report.weather`)}</h3>
          <p>${z(`report.weatherSummary`,{drops:i.drops,total:i.rows.length})}</p>
          <table class="report-table">
            <thead><tr><th>${z(`plus.weather.colDay`)}</th><th>${z(`plus.weather.colPressure`)}</th><th>${z(`plus.weather.colChange`)}</th><th>${z(`plus.weather.condition`)}</th></tr></thead>
            <tbody>
              ${i.rows.map(e=>K`<tr>
                  <td>${Pm(e.episode.startedAt)}</td>
                  <td>${Km(e.weather.pressure)}${Tf(e.weather)?` (${z(`plus.weather.estimateWord`)})`:``}</td>
                  <td>${e.weather.pressureChange==null?`–`:Ym(e.weather.pressureChange)}</td>
                  <td>${Zm(e.weather.condition)}</td>
                </tr>`)}
            </tbody>
          </table>
          <p class="report-sub">${z(`plus.weather.attribution`)}</p>
        </section>`:``}
    ${o.length?K`<section>
          <h3>${z(`report.patterns`)}</h3>
          <table class="report-table">
            <tbody>
              ${o.map(e=>K`<tr>
                  <td>${z(`plus.finder.factors.${e.key}`)}</td>
                  <td class="num">${z(`plus.finder.ofDays`,{a:e.withHard,b:e.withDays})}</td>
                  <td class="num">${z(`report.patternsOther`,{a:e.withoutHard,b:e.withoutDays})}</td>
                </tr>`)}
            </tbody>
          </table>
          <p class="report-sub">${z(`report.patternsNote`)}</p>
        </section>`:``}
    ${r.connected&&(i.avgSteps!=null||i.workoutTracked)?K`<section>
          <h3>${z(`report.activity`)}</h3>
          <table class="report-table">
            <tbody>
              ${i.avgSteps==null?``:K`<tr><td>${z(`report.avgSteps`)}</td><td class="num">${Qm(i.avgSteps)}</td></tr>`}
              ${i.workoutTracked?K`<tr><td>${z(`report.workoutDays`)}</td><td class="num">${z(`report.workoutDaysValue`,{a:i.workoutDays,b:i.workoutTracked})}</td></tr>`:``}
              ${i.workoutTypes.length?K`<tr><td>${z(`report.workoutTypes`)}</td><td>${i.workoutTypes.map(e=>`${z(`plus.health.workouts.${e.key}`)} ${B(`plural.times`,e.count)}`).join(`, `)}</td></tr>`:``}
            </tbody>
          </table>
        </section>`:``}`}function uy(e,t){return e.length?K`
    <table class="report-table">
      <tbody>
        ${e.map(e=>K`<tr><td>${t(e.key)}</td><td class="num">${B(`plural.times`,e.count)}</td></tr>`)}
      </tbody>
    </table>`:K`<p class="report-none">${z(`report.none`)}</p>`}function dy(e){let t=[...e.logs.map(e=>{let t=Jr(e);return{at:e.occurredAt,entry:z(`symptomLog.title`),detail:[Tg(e),t==null?``:z(`intensity.highest`,{value:wg(t)}),e.duration?Eg(e.duration):``].filter(Boolean).join(` · `)}}),...e.episodes.map(e=>({at:e.startedAt,entry:z(`episode.title`),detail:[e.endedAt?`${Nm(e.startedAt)} - ${rr(e.startedAt,e.endedAt)?jm(e.endedAt):Nm(e.endedAt)}`:z(`episode.statusOngoing`),...h_(e,{withTime:!1}).filter(e=>e.value&&!cy.includes(e.key)).map(e=>`${z(`episodeFlow.sections.${e.key}`)}: ${e.value}`)].join(` · `)})),...e.intakes.filter(e=>kr(e.medicationId)?.type===`acute`||e.effect||e.episodeId).map(e=>({at:e.takenAt,entry:kr(e.medicationId)?.name??z(`today.intakeTitle`),detail:[e.dose,e.effect?Dg(e.effect):``].filter(Boolean).join(` · `)})),...e.sleeps.map(e=>({at:e.wakeTime??nr(e.date,`06:00`),dateOnly:!0,entry:z(`sleep.title`),detail:[Rm(e.minutes),e.quality?Ng(e.quality):``].filter(Boolean).join(` · `)}))].sort((e,t)=>e.at.localeCompare(t.at));return t.length?K`
    <table class="report-table report-table--timeline">
      <thead><tr><th>${z(`report.colDate`)}</th><th>${z(`report.colEntry`)}</th><th>${z(`report.colDetail`)}</th></tr></thead>
      <tbody>${t.map(e=>K`<tr><td>${e.dateOnly?Pm(e.at):Nm(e.at)}</td><td>${e.entry}</td><td>${e.detail}</td></tr>`)}</tbody>
    </table>`:K`<p class="report-none">${z(`report.none`)}</p>`}var fy={render(e){let t=e.query.from??j(),n=e.query.to??j(),r=Cp({from:t,to:n}),i=L().cycleTracking===!0,a=[...r.logs.filter(e=>e.note).map(e=>({at:e.occurredAt,note:e.note})),...r.episodes.filter(e=>e.note?.trim()).map(e=>({at:e.startedAt,note:e.note}))].sort((e,t)=>e.at.localeCompare(t.at)),o=z(`insights.noValue`);return J({variant:`screen--report`,header:Y({back:`/insights`}),body:K`
        <h1 class="visually-hidden" tabindex="-1">${z(`report.title`)}</h1>
        <p class="report-hint">${z(`report.printHint`)}</p>
        <article class="report-doc">
          <header class="report-doc__head">
            <p class="report-doc__app">${z(`app.name`)}</p>
            <h2 class="report-doc__title screen-title" tabindex="-1">${z(`report.docTitle`)}</h2>
            <dl class="report-meta">
              <div><dt>${z(`report.period`)}</dt><dd>${Pm(M(t))} - ${Pm(M(n))}</dd></div>
              <div><dt>${z(`report.created`)}</dt><dd>${Pm(new Date)}</dd></div>
            </dl>
            <p class="report-disclaimer">${z(`report.disclaimer`)}</p>
            ${r.recordCount<sy?K`<p class="report-warning">${z(`report.fewData`)}</p>`:``}
          </header>

          <section>
            <h3>${z(`report.summary`)}</h3>
            <table class="report-table">
              <tbody>
                <tr><td>${z(`insights.symptomDays`)}</td><td class="num">${r.symptomDays}</td></tr>
                <tr><td>${z(`insights.episodes`)}</td><td class="num">${r.episodeCount}</td></tr>
                <tr><td>${z(`insights.avgIntensity`)}</td><td class="num">${r.avgIntensity==null?o:Im(r.avgIntensity)}</td></tr>
                <tr><td>${z(`insights.avgDuration`)}</td><td class="num">${r.avgDurationMinutes==null?o:Rm(r.avgDurationMinutes)}</td></tr>
              </tbody>
            </table>
          </section>

          <section>
            <h3>${z(`report.symptoms`)}</h3>
            ${uy(r.symptoms,Sg)}
          </section>

          <section>
            <h3>${z(`report.triggers`)}</h3>
            ${uy(r.triggers,Og)}
          </section>

          <section>
            <h3>${z(`report.meds`)}</h3>
            ${r.meds.length?K`<table class="report-table">
                  <tbody>
                    ${r.meds.map(e=>K`<tr>
                        <td>${[e.medication.name,e.medication.dose].filter(Boolean).join(` `)}<br /><span class="report-sub">${z(`medications.types.${e.medication.type}`)}</span></td>
                        <td class="num">${B(`plural.times`,e.count)}</td>
                        <td>${e.effects.map(e=>`${Dg(e.key)} ${B(`plural.times`,e.count)}`).join(`, `)||z(`treatment.effectMissing`)}</td>
                      </tr>`)}
                  </tbody>
                </table>`:K`<p class="report-none">${z(`report.none`)}</p>`}
          </section>

          <section>
            <h3>${z(`report.sleep`)}</h3>
            ${r.sleeps.length?K`<table class="report-table">
                  <tbody>
                    <tr><td>${z(`sleep.avg`)}</td><td class="num">${Rm(r.avgSleepMinutes)}</td></tr>
                    <tr><td>${z(`sleep.nights`)}</td><td class="num">${r.sleeps.length}</td></tr>
                    ${r.sleepQuality.map(e=>K`<tr><td>${z(`report.sleepQuality`)}: ${Ng(e.key)}</td><td class="num">${B(`plural.times`,e.count)}</td></tr>`)}
                  </tbody>
                </table>`:K`<p class="report-none">${z(`report.sleepNone`)}</p>`}
          </section>

          ${i?K`<section>
                <h3>${z(`report.cycle`)}</h3>
                <p>${z(`report.cycleDays`)}: <strong>${r.periodDays}</strong></p>
              </section>`:``}

          ${ly({from:t,to:n})}

          ${a.length?K`<section>
                <h3>${z(`report.notes`)}</h3>
                <ul class="report-notes">
                  ${a.map(e=>K`<li><strong>${Nm(e.at)}:</strong> ${e.note}</li>`)}
                </ul>
              </section>`:``}

          <section>
            <h3>${z(`report.timeline`)}</h3>
            ${dy(r)}
          </section>
        </article>`,footer:X({label:z(`report.print`),iconName:`printer`,action:`print`,block:!0})})},actions:{print(){Xd(()=>At(`${z(`app.name`)} ${j()}`),`print`).catch(e=>console.error(`[report] Tlač sa nepodarila`,e))}}},py=[`good`,`fair`,`poor`],my=Array.from({length:17},(e,t)=>t),hy=Array.from({length:12},(e,t)=>t*5);function gy({name:e,label:t,values:n,selected:r,suffix:i=``}){return K`
    <div class="field">
      <label class="field__label" for="f-${e}">${t}</label>
      <select class="field__input" id="f-${e}" name="${e}" aria-describedby="f-${e}-error">
        ${n.map(e=>K`<option value="${e}"${e===r?K` selected`:``}>${e}${i}</option>`)}
      </select>
    </div>`}var _y={render(e){let t=e.query.date??j(),n=mi(t),r=n?Math.floor(n.minutes/60):7,i=n?Math.min(55,Math.round(n.minutes%60/5)*5):0;return J({form:!0,header:Y({back:`/today`}),body:K`
        <h1 class="screen-title" tabindex="-1">${z(`sleep.formTitle`)}</h1>
        <p class="screen-lead">${z(`sleep.lead`)}</p>
        <div class="form-stack">
          ${Z({label:z(`sleep.date`),name:`date`,type:`date`,value:t})}
          <fieldset class="form-section form-section--tight">
            <legend class="field__label">${z(`sleep.duration`)}</legend>
            <div class="field-row">
              ${gy({name:`hours`,label:z(`sleep.hours`),values:my,selected:r,suffix:` h`})}
              ${gy({name:`minutes`,label:z(`sleep.minutes`),values:hy,selected:i,suffix:` min`})}
            </div>
            <p class="field__error" id="f-hours-error" hidden></p>
          </fieldset>
          <fieldset class="form-section form-section--tight">
            <legend class="field__label">${z(`sleep.quality`)} <span class="field__optional">(${z(`common.optional`)})</span></legend>
            ${xm({name:`quality`,legend:z(`sleep.quality`),options:py.map(e=>({value:e,label:z(`sleep.qualities.${e}`)})),selected:n?.quality})}
          </fieldset>
          ${Z({label:z(`sleep.note`),name:`note`,value:n?.note??``,multiline:!0,optional:!0})}
        </div>`,footer:K`
        ${X({label:z(`sleep.save`),type:`submit`,iconName:`check`,block:!0})}
        ${n?X({label:z(`sleep.delete`),variant:`danger`,action:`delete`,block:!0}):``}`})},onSubmit(e){let t=new FormData(e),n=Number(t.get(`hours`))*60+Number(t.get(`minutes`));n<=0?Cm(e,`hours`,z(`sleep.durationRequired`)):(hi({date:String(t.get(`date`)||j()),minutes:n,quality:t.get(`quality`),note:String(t.get(`note`)??``)}),Q(z(`sleep.saved`)),c(`/today`))},actions:{async delete(e,t){let n=t.query.date??j();if(!await jh({title:z(`sleep.deleteTitle`),text:z(`sleep.deleteText`),confirmLabel:z(`sleep.delete`)}))return;let r=gi(n);c(`/today`),Q(z(`sleep.deletedToast`),{actionLabel:z(`common.undo`),onAction:()=>{_i(r),t.rerender()}})}}},vy=`2026-12-27`,yy=[`controller`,`data`,`storage`,`weather`,`health`,`purchases`,`links`,`purpose`,`legal`,`required`,`retention`,`rights`,`contact`,`security`,`backup`,`age`,`changes`],by=`2026-12-27`,xy=[`publisher`,`medical`,`weather`,`licenses`],Sy=[`provider`,`app`,`health`,`use`,`plus`,`payment`,`contract`,`cancel`,`withdrawal`,`form`,`data`,`services`,`liability`,`changes`,`complaints`,`law`];function Cy(){let e=L().consent;return!!e?.healthDataAt&&e.policyVersion>=`2026-12-06`}var wy=[[`smartphone`,`consent.factDevice`],[`shield`,`consent.factNoServer`],[`lock`,`consent.factPin`],[`download`,`consent.factControl`],[`info`,`consent.factNotMedical`]];function Ty(){let e=document.querySelectorAll(`input[name="consent"]:checked`).length;document.getElementById(`consent-submit`).disabled=e<2}function Ey({onboarding:e}){let t=`/start/privacy`;return{render(){let n=Cy(),r=!n&&!!L().consent?.healthDataAt,i=e?Hh(t):null;return J({form:!0,header:e?Y({back:i.prev,step:i.step,total:i.total}):``,variant:e?``:`screen--tab`,body:K`
          <h1 class="screen-title" tabindex="-1">${z(`consent.title`)}</h1>
          <p class="screen-lead">${z(r?`consent.updatedLead`:`consent.lead`)}</p>
          ${bm(Ge())}
          <ul class="facts-list">
            ${wy.filter(([,t])=>e||un()||t!==`consent.factPin`).map(([e,t])=>K`<li>${q(e,{size:22})}<span>${z(t)}</span></li>`)}
          </ul>
          <div class="step-options">
            ${xm({name:`consent`,type:`checkbox`,legend:z(`consent.title`),options:[{value:`health`,label:z(`consent.health`)},{value:`age`,label:z(`consent.age`)}],selected:n?[`health`,`age`]:[]})}
          </div>
          <p class="section-sm"><a href="#/privacy-policy">${z(`consent.policyLink`)}</a></p>
          <!-- Podmienky sa prijímajú používaním appky, oddelene od súhlasu so spracúvaním údajov o zdraví (ten má vlastné políčko). -->
          <p class="muted small section-sm">${Dm(z(`consent.termsNote`),`terms`,{href:`#/terms`,label:z(`consent.termsLink`)})}</p>`,footer:K`
          ${X({label:z(`consent.submit`),type:`submit`,id:`consent-submit`,disabled:!n,block:!0})}
          ${e?``:X({label:z(`consent.decline`),variant:`ghost`,action:`decline`,block:!0})}`})},actions:{async decline(){let e=await Ah({title:z(`consent.declineTitle`),text:z(`consent.declineText`),choices:[{value:`export`,label:z(`privacy.export`)},{value:`erase`,label:z(`profile.deleteAll`),variant:`outline`}]});if(e===`export`)try{await iv()&&Q(z(`privacy.exportDone`))}catch(e){if(Zd(e))return;console.error(`[consent] Export sa nepodaril`,e),Q(z(`privacy.exportFailed`))}e===`erase`&&await av({title:z(`profile.deleteAllTitle`),text:z(`profile.deleteAllText`),confirmLabel:z(`profile.deleteAllConfirm`),offerBackup:!1})}},onChange(e){e.name===`consent`&&Ty()},onSubmit(n){let r=new FormData(n).getAll(`consent`);if(!r.includes(`health`)||!r.includes(`age`))return;let i=new Date().toISOString();Tr({consent:{healthDataAt:i,ageConfirmedAt:i,policyVersion:vy}}),o(e?Hh(t).next:`/today`,{replace:!e})}}}var Dy=null;function Oy({key:e,sections:t,version:n,showAppVersion:r=!1,links:i=[]}){return{render(){return J({header:Y({back:`/profile`}),body:K`
          <h1 class="screen-title" tabindex="-1">${z(`${e}.title`)}</h1>
          ${n?K`<p class="screen-lead">${z(`${e}.version`,{version:n})}</p>`:``}
          ${r?K`<p class="screen-lead" id="app-version">${Dy?z(`about.appVersion`,{version:Dy}):``}</p>`:``}
          <div class="policy">
            ${t.map(t=>K`
                <section>
                  <h2 class="section-title">${z(`${e}.${t}Title`)}</h2>
                  <p>${z(`${e}.${t}Text`)}</p>
                </section>`)}
          </div>
          ${i.map(({label:e,path:t})=>X({label:z(e),variant:`secondary`,action:`openLink`,data:{path:t},block:!0}))}`})},actions:{openLink(e){o(e.dataset.path)}},mount(e){r&&!Dy&&Je().then(t=>{Dy=t;let n=e.querySelector(`#app-version`);n&&(n.textContent=z(`about.appVersion`,{version:t}))}).catch(e=>console.error(`[about] Verziu sa nepodarilo zistiť`,e))}}}var ky=Object.assign({"../../patches/@capgo+capacitor-health+8.11.13.patch":()=>D(()=>import(`./@capgo_capacitor-health_8.11.13-CiPxoZjL.js`).then(e=>e.default),[],import.meta.url),"../../patches/@capgo+native-purchases+8.9.6.patch":()=>D(()=>import(`./@capgo_native-purchases_8.9.6-CbZaeNHU.js`).then(e=>e.default),[],import.meta.url)});function Ay(e){let t=e.split(`/`).pop().replace(/\.patch$/,``),n=/^(@[^+]+)\+(.+)\+([^+]+)$/.exec(t);return n?`${n[1]}/${n[2]} ${n[3]}`:t}var jy=null,My={render(){return J({header:Y({back:`/about`}),body:K`
        <h1 class="screen-title" tabindex="-1">${z(`about.source.title`)}</h1>
        <p class="screen-lead">${z(`about.source.lead`)}</p>
        <div class="source" id="source">
          ${jy?jy.map(({name:e,text:t})=>K`
                  <section>
                    <h2 class="section-title">${e}</h2>
                    <pre class="source__code" tabindex="0" aria-label="${z(`about.source.codeLabel`,{name:e})}"><code>${t}</code></pre>
                  </section>`):K`<p>${z(`about.source.loading`)}</p>`}
        </div>`})},mount(e,t){jy||Promise.all(Object.entries(ky).map(async([e,t])=>({name:Ay(e),text:await t()}))).then(e=>{jy=e.sort((e,t)=>e.name.localeCompare(t.name)),r().path===`/about/source`&&t.rerender()}).catch(t=>{console.error(`[source] Úpravy sa nepodarilo načítať`,t);let n=r().path===`/about/source`?e.querySelector(`#source`):null;n&&(n.textContent=z(`about.source.error`))})}},Ny=`/start/profile`,Py={render(){let{step:e,total:t,prev:n}=Hh(Ny);return J({form:!0,header:Y({back:n,step:e,total:t}),body:K`
        <h1 class="screen-title" tabindex="-1">${z(`profileSetup.title`)}</h1>
        <p class="screen-lead">${z(`profileSetup.lead`)}</p>
        <div class="form-stack">
          ${Z({label:z(`profileSetup.nameLabel`),name:`name`,value:L().name,placeholder:z(`profileSetup.namePlaceholder`),hint:z(`profileSetup.nameHint`),autocomplete:`given-name`,maxlength:40})}
          <div class="card card--accent pin-offer">
            <div class="pin-offer__head">${q(`lock`,{size:22})}<h2 class="card__title">${z(`profileSetup.pinTitle`)}</h2></div>
            <p class="muted">${z(un()?`profileSetup.pinAlready`:`profileSetup.pinText`)}</p>
          </div>
        </div>`,footer:X({label:z(`common.continue`),type:`submit`,block:!0})})},onSubmit(e){let t=String(new FormData(e).get(`name`)??``).trim();Tr({name:t,nameSetAt:t?new Date().toISOString():null});let n=Hh(Ny).next;un()?o(n):o(`/security/pin?mode=set&next=${encodeURIComponent(n)}`)}},Fy=new Set(`147258.258369.369258.147369.369147.258147.852741.741852.852963.963852.963741.741963.159753.159357.357159.357951.951753.753951.159951.753357.147963.369741.789456.456123.321654.654987.987456.789123.123789.147852.258456.852456.456852.123654.654123.321456.987321.135790.135791.246810.975310.112358.314159.271828.142857`.split(`.`)),Iy=e=>e>=1&&e<=31,Ly=e=>e>=1&&e<=12,Ry=e=>e>=1930&&e<=2039;function zy(e){let[t,n,r]=[e.slice(0,2),e.slice(2,4),e.slice(4)].map(Number);return Iy(t)&&Ly(n)||Ly(t)&&Iy(n)||Ly(n)&&Iy(r)||Ly(t)&&Ry(Number(e.slice(2)))||Ry(Number(e.slice(0,4)))&&Ly(r)||Iy(Number(e[0]))&&Ly(Number(e[1]))&&Ry(Number(e.slice(2)))}function By(e){if(Fy.has(e)||new Set(e).size<=2||/^(\d{3})\1$/.test(e)||/^(\d)\1(\d)\2(\d)\3$/.test(e)||/^(\d)(\d)(\d)\3\2\1$/.test(e))return!0;let t=[...e].slice(1).map((t,n)=>(Number(t)-Number(e[n])+10)%10);return t.every(e=>e===1)||t.every(e=>e===9)?!0:zy(e)}function Vy(e,t){let n=[`set`,`change`,`disable`].includes(e)?e:`set`;return t?n===`set`?`change`:n:n===`disable`?null:`set`}var Hy={set:`new`,change:`current`,disable:`current`},Uy=null;zd(()=>{Uy&&(Uy.first=null)});var Wy=null;function Gy(){return z(`pin.prompt.${Uy.step}`)}function Ky(){let e=document.querySelector(`.pin-setup__prompt`);e&&(e.textContent=Gy())}function qy(e){return e?.blockedUntil?ev(e.blockedUntil,jm):e?.code===`device`||e?.code===`moved`?z(`pin.deviceError`):e?.code===`storage`?z(`pin.storageError`):e?.code===`wrong`?z(`pin.wrong`):(console.error(`[pin] Overenie PIN-u sa nepodarilo`,e),z(`pin.unlockError`))}function Jy(e){return e?.blockedUntil?ev(e.blockedUntil,jm):e?.code===`keystore`?z(`pin.keystoreError`):e?.code===`storage`?z(`pin.storageError`):z(`pin.deviceError`)}var Yy=e=>Vy(e,un()),Xy={render(e){let t=Yy(e.query.mode)??`disable`;return Uy={mode:t,step:Hy[t],first:null,nothingToDo:Yy(e.query.mode)===null},J({variant:`screen--pin`,header:Y({back:e.query.next?`/start/profile`:`/profile`}),body:K`
        <h1 class="screen-title" tabindex="-1">${z(`pin.title.${t}`)}</h1>
        ${t===`set`?K`<p class="screen-lead">${z(`pin.setLead`)}</p>`:``}
        <p class="pin-setup__prompt">${Gy()}</p>
        ${Q_()}`})},mount(e,t){if(Uy.nothingToDo){queueMicrotask(()=>c(`/profile`));return}Wy=$_({onComplete:async e=>{if(Wy.status(``),Uy.step===`current`){Wy.status(z(`pin.checking`));try{await Jn(e)}catch(e){Wy.status(qy(e),{error:!0});return}if(Uy.mode===`disable`){Wy.status(z(`pin.saving`));try{await Zn(Vi())}catch(e){console.error(`[pin] PIN sa nepodarilo vypnúť`,e),Wy.status(qy(e),{error:!0});return}Q(z(`pin.disabled`)),c(`/profile`);return}Uy.step=`new`,Wy.status(``),Ky()}else if(Uy.step===`new`){if(By(e)){Wy.status(z(`pin.weak`),{error:!0});return}Uy.first=e,Uy.step=`confirm`,Ky()}else if(e!==Uy.first)Uy.step=`new`,Uy.first=null,Ky(),Wy.status(z(`pin.mismatch`),{error:!0});else{Wy.status(z(`pin.saving`));try{Uy.mode===`set`?await Yn(e,Vi(),{language:L().language,theme:L().theme}):await Xn(e)}catch(e){console.error(`[pin] PIN sa nepodarilo uložiť`,e),Wy.status(Jy(e),{error:!0});return}Q(z(Uy.mode===`set`?`pin.enabled`:`pin.changed`)),t.query.logout?df():t.query.next?o(t.query.next,{replace:!0}):c(`/profile`)}}});let n=Et(),r=Wy.listenToKeyboard();return()=>{r(),n()}},actions:{pinDigit(e){Wy?.digit(e.dataset.digit)},pinBackspace(){Wy?.backspace()}}},Zy=null,Qy=!1,$y=!1;function eb(){let e=document.querySelector(`.lock__biometric`);e&&(e.hidden=!0)}async function tb(){if(!($y||Qy||!Un()||Wn())){$y=!0;try{sf(await qn({title:z(`lock.biometricTitle`),cancel:z(`lock.biometricCancel`)})),o(pf(),{replace:!0})}catch(e){if(e?.code===`canceled`)return;(e?.code===`invalidated`||e?.code===`pin`)&&eb();let t={invalidated:`biometricChanged`,lockout:`biometricLockout`,pin:`biometricPin`}[e?.code]??`biometricError`;t===`biometricError`&&console.error(`[lock] Odtlačok prsta`,e),Zy?.status(z(`lock.${t}`),{error:!0})}finally{$y=!1}}}function nb(){let e=hn();return e>Date.now()&&(Zy.setDisabled(!0),Zy.status(ev(e,jm),{error:!0}),!0)}function rb(){Qy=!0;let e=document.querySelector(`.lock__pin`),t=document.querySelector(`.lock__moved`);e&&t&&(e.hidden=!0,t.hidden=!1,t.querySelector(`h1`)?.focus())}function ib(){Oh(),Nt(),ep(),yr(),$n(),o(`/start/language`,{replace:!0})}var ab={render(){return J({variant:`screen--pin screen--lock`,body:K`
        <div class="lock">
          ${Lh()}
          <div class="lock__pin">
            <h1 class="screen-title lock__title" tabindex="-1">${z(`lock.title`)}</h1>
            <p class="pin-setup__prompt">${z(`lock.lead`)}</p>
            ${Q_()}
            ${Un()&&!Wn()?K`<button type="button" class="btn btn--ghost lock__biometric" data-action="biometric">${q(`fingerprint`,{size:22})}<span>${z(`lock.biometric`)}</span></button>`:``}
            <button type="button" class="link-btn lock__forgot" data-action="forgot">${z(`lock.forgot`)}</button>
          </div>
          <div class="lock__moved" hidden>
            <h1 class="screen-title lock__title" tabindex="-1">${z(`lock.moved.title`)}</h1>
            <p class="lock__text">${z(`lock.moved.text`)}</p>
            <p class="info-note">${q(`info`,{size:20})}<span>${z(`lock.moved.backup`)}</span></p>
            <div class="lock__actions">${X({label:z(`lock.moved.action`),variant:`secondary`,action:`movedStartOver`,block:!0})}</div>
          </div>
        </div>`})},mount(){Qy=!1,Zy=$_({onComplete:async e=>{Zy.status(z(`pin.checking`));try{let t=await Vn(e);Zy.status(``),sf(t),o(pf(),{replace:!0})}catch(e){e?.code===`damaged`?(Zy.status(``),rf(e.raw,e),o(`/damaged`,{replace:!0})):e?.code===`moved`?(Zy.status(``),rb()):e?.code===`device`?Zy.status(z(`pin.deviceError`),{error:!0}):e?.code===`blocked`||e?.blockedUntil?Zy.status(ev(e.blockedUntil,jm),{error:!0}):e?.code===`wrong`?Zy.status(z(`pin.wrong`),{error:!0}):(console.error(`[lock] Odomknutie sa nepodarilo`,e),Zy.status(z(`pin.unlockError`),{error:!0}))}}});let e=!qd(),t=()=>{e&&!document.hidden&&(e=!1,tb())};Nn().then(e=>{e?rb():t()}),document.addEventListener(`visibilitychange`,t),Un()&&Wn()&&Zy.status(z(`lock.biometricPin`));let n=nb(),r=async()=>{await vn();let e=nb();!e&&n&&(Zy.setDisabled(!1),Zy.status(``)),n=e};r();let i=setInterval(r,1e3),a=Zy.listenToKeyboard(),s=Et();return()=>{e=!1,document.removeEventListener(`visibilitychange`,t),clearInterval(i),a(),s()}},actions:{pinDigit(e){!Qy&&hn()<=Date.now()&&Zy?.digit(e.dataset.digit)},biometric(){Zy?.status(``),tb()},pinBackspace(){Zy?.backspace()},async forgot(){await jh({title:z(`lock.forgotTitle`),text:z(`lock.forgotText`),confirmLabel:z(`lock.forgotConfirm`)})&&ib()},async movedStartOver(){await jh({title:z(`lock.moved.confirmTitle`),text:z(`lock.moved.confirmText`),confirmLabel:z(`lock.moved.confirm`)})&&ib()}}},ob=()=>K`<p class="info-note">${q(`info`,{size:20})}<span>${z(`damaged.support`,{email:De})}</span></p>`;function sb(){return J({body:K`
      <h1 class="screen-title" tabindex="-1">${z(`lock.moved.title`)}</h1>
      <p class="screen-lead">${z(`damaged.movedText`)}</p>
      <p class="info-note">${q(`info`,{size:20})}<span>${z(`lock.moved.backup`)}</span></p>`,footer:X({label:z(`lock.moved.action`),variant:`secondary`,action:`startOverDamaged`,block:!0})})}function cb(){return J({body:K`
      <h1 class="screen-title" tabindex="-1">${z(`damaged.deviceTitle`)}</h1>
      <p class="screen-lead">${z(`damaged.deviceText`)}</p>
      ${ob()}`,footer:X({label:z(`damaged.retry`),action:`retryDamaged`,block:!0})})}var lb={render(){let e=nf();if(e===`moved`)return sb();if(e===`device`)return cb();let t=tf();return J({body:K`
        <h1 class="screen-title" tabindex="-1">${z(`damaged.title`)}</h1>
        <p class="screen-lead">${z(`damaged.text`)}</p>
        ${t?K`<p class="screen-lead">${z(`damaged.saveText`)}</p>`:``}
        ${ob()}`,footer:K`
        ${t?X({label:z(`damaged.save`),iconName:`download`,action:`saveDamaged`,block:!0}):``}
        ${X({label:z(`damaged.retry`),variant:t?`secondary`:`primary`,action:`retryDamaged`,block:!0})}`})},actions:{async saveDamaged(){let e=tf();if(e)try{await Xd(()=>Mt(`${z(`damaged.fileName`)}-${j()}.json`,e),`share`)&&Q(z(`damaged.saved`))}catch(e){if(Zd(e))return;console.error(`[damaged] Údaje sa nepodarilo uložiť do súboru`,e),Q(z(`damaged.saveError`))}},retryDamaged(){window.location.reload()},async startOverDamaged(){nf()===`moved`&&await jh({title:z(`lock.moved.confirmTitle`),text:z(`lock.moved.confirmText`),confirmLabel:z(`lock.moved.confirm`)})&&(Oh(),Nt(),ep(),await $n(),window.location.reload())}}},ub=Sa[0],db=`idle`;function fb(e){let t=e?.trial?e.trialPeriod:null;return t?B(`plural.${t.unit}s`,t.count):null}function pb(e){let t=Va()?.[e];if(!t)return z(db===`failed`?`plus.paywall.retryPrices`:`plus.paywall.loadingPrices`);let n=fb(t);return n?z(`plus.plans.${e}.cta`,{trial:n}):z(`plus.plans.${e}.ctaNoTrial`,{price:Bm(t)})}function mb(e){let t=Va()?.[e];if(!t)return db===`failed`?z(`plus.paywall.pricesFailed`):``;let n=fb(t);return z(`plus.plans.${e}.${n?`terms`:`termsNoTrial`}`,{trial:n,price:Bm(t),store:Fa()})}function hb(e){let t=Va()?.[e];if(t?.amount==null)return``;let n=e===`yearly`?Lm(t.amount/12,t.currency):null,r=fb(t);return z(`plus.plans.${e}.${r?`hint`:`hintNoTrial`}`,{monthly:n,trial:r})}function gb(){let{yearly:e,monthly:t}=Va()??{};if(!e?.amount||!t?.amount||e.currency!==t.currency)return null;let n=Math.floor((1-e.amount/(t.amount*12))*100);return n>0?n:null}function _b(e,t){let n=Va()?.[e],r=e===`yearly`?gb():null;return K`
    <label class="option option--radio plan">
      <input type="radio" name="plan" value="${e}" id="plan-${e}"${t?K` checked`:``} />
      <span class="option__control">${q(`check`,{size:16,strokeWidth:3})}</span>
      <span class="plan__text">
        <span class="plan__name">${z(`plus.plans.${e}.name`)}${r?Em(z(`plus.plans.yearly.badge`,{percent:r})):``}</span>
        <span class="plan__hint">${hb(e)}</span>
      </span>
      <!-- Pri sume je vždy obdobie, aby ročná cena nevyzerala ako mesačná (pravidlá Google Play o predplatnom). -->
      <span class="plan__price">${n?K`${Bm(n)}<span class="plan__per">${z(`plus.plans.${e}.per`)}</span>`:``}</span>
    </label>`}function vb(e){let t=Vm.includes(e.query.from)?e.query.from:null,n=t?[t,...Vm.filter(e=>e!==t)]:Vm;return J({variant:`screen--paywall`,form:!0,header:Y({back:`/today`}),body:K`
      <p class="plus-mark" aria-hidden="true">${z(`app.name`)}<span>+</span></p>
      <h1 class="screen-title" tabindex="-1">${z(`plus.paywall.title`)}</h1>
      <p class="screen-lead">${z(`plus.paywall.lead`)}</p>
      ${xi()?K`<p class="info-note">${q(`info`,{size:20})}<span>${z(`plus.paywall.verifyNeeded`,{store:Fa()})}</span></p>`:``}

      <ul class="plus-features">
        ${n.map(e=>K`
            <li class="plus-feature">
              ${Om(Hm[e])}
              <span>
                <strong>${z(`plus.features.${e}.title`)}</strong>
                <span class="plus-feature__text">${rh(e)}</span>
              </span>
            </li>`)}
      </ul>

      <section class="section" aria-labelledby="plans-title">
        <h2 class="section-title" id="plans-title">${z(`plus.paywall.choosePlan`)}</h2>
        <fieldset class="options">
          <legend class="visually-hidden">${z(`plus.paywall.choosePlan`)}</legend>
          ${Sa.map(e=>_b(e,e===ub))}
        </fieldset>
        <p class="plus-note">${z(`plus.paywall.renewal`,{store:Fa()})}</p>
        <!-- Poučenie o odstúpení pred nákupom (§ 15 zákona č. 108/2024 Z. z.), podrobnosti sú v podmienkach. -->
        <p class="plus-note">${z(`plus.paywall.withdrawal`)}</p>
        <!-- Kto predáva, má byť vidno ešte pred nákupom (§ 15), nielen v podmienkach. -->
        <p class="plus-note">${z(`plus.paywall.provider`)}</p>
      </section>

      <section class="plus-free" aria-labelledby="free-title">
        <h2 class="section-title" id="free-title">${z(`plus.paywall.freeTitle`)}</h2>
        <p class="muted">${z(`plus.paywall.freeText`)}</p>
      </section>

      ${K`<p class="plus-demo">${Em(z(`plus.demoChip`),{neutral:!0})}<span>${z(`plus.paywall.demoNote`)}</span></p>`}

      <div class="plus-links">
        <button type="button" class="link-btn" data-action="restore">${z(`plus.paywall.restore`)}</button>
        ${eo()?K`<button type="button" class="link-btn" data-action="redeem">${z(`plus.paywall.redeem`)}</button>`:``}
        <a class="link-btn" href="#/terms">${z(`terms.title`)}</a>
        <a class="link-btn" href="#/privacy-policy">${z(`privacyPolicy.title`)}</a>
      </div>
      <p class="disclaimer">${q(`info`,{size:20})}<span>${z(`plus.paywall.disclaimer`)}</span></p>`,footer:K`
      <p class="plus-terms" id="plus-terms" aria-live="polite">${mb(ub)}</p>
      <!-- Podmienky zaväzujú, keď ich človek pred nákupom môže vidieť a vie, že platia. Zaškrtávanie netreba. -->
      <p class="plus-terms">${Dm(z(`plus.paywall.acceptTerms`),`terms`,{href:`#/terms`,label:z(`plus.paywall.acceptTermsLink`)})}</p>
      ${X({label:pb(ub),action:Va()||db!==`failed`?`buy`:`retryPrices`,id:`plus-buy`,block:!0,disabled:!Va()&&db!==`failed`})}
      ${X({label:z(`plus.paywall.notNow`),variant:`ghost`,action:`notNow`,block:!0})}`})}function yb(){let e=Va()?.yearly;return e?.amount==null?z(`plus.change.rowHintNoPrice`):z(`plus.change.rowHint`,{price:Bm(e),monthly:Lm(e.amount/12,e.currency)})}function bb(e){let{plus:t}=L(),n=e.query.welcome===`1`;return J({header:Y({back:`/profile`}),body:K`
      <h1 class="screen-title" tabindex="-1">${z(n?`plus.manage.welcomeTitle`:`plus.manage.title`)}</h1>
      <p class="screen-lead">${z(n?`plus.manage.welcomeLead`:`plus.manage.lead`)}</p>

      <section class="section" aria-labelledby="features-title">
        <h2 class="section-title" id="features-title">${z(`plus.manage.features`)}</h2>
        <div class="list">${Vm.map(e=>ih(e,{status:ah(e)}))}</div>
      </section>

      <!-- APK pre klientku (PLUS_UNLOCKED) predplatné nemá, preto ani časť o ňom. -->
      ${K`<section class="section" aria-labelledby="sub-title">
        <h2 class="section-title" id="sub-title">${z(`plus.manage.subscription`)}</h2>
        <div class="list">
          <div class="list__row">
            ${q(`sparkles`)}
            <span class="list__text">
              <!-- Plán je známy iba z nákupu v tomto telefóne; po obnovení nákupu ho obchod neprezradí. -->
              <span class="list__label">${t.plan?z(`plus.plans.${t.plan}.name`):z(`plus.name`)}${t.plan&&Va()?.[t.plan]?` · ${Bm(Va()[t.plan])}`:``}</span>
              <span class="list__hint">${Ei()?z(`plus.manage.trialUntil`,{date:Pm(Ei())}):z(`plus.manage.since`,{date:Pm(t.startedAt)})}</span>
            </span>
            ${t.simulated?Em(z(`plus.demoChip`),{neutral:!0}):``}
          </div>
          <!-- Iba pri mesačnom pláne kúpenom v tomto telefóne; pri obnovenom nákupe appka plán nepozná (purchases.js). -->
          ${Ka()?K`<button type="button" class="list__row" data-action="switchYearly">
                ${q(`calendar`)}
                <span class="list__text">
                  <span class="list__label">${z(`plus.change.row`)}</span>
                  <span class="list__hint">${yb()}</span>
                </span>
                ${q(`chevronRight`,{size:20})}
              </button>`:``}
          <button type="button" class="list__row" data-action="cancel">
            ${q(`x`)}
            <span class="list__text">
              <span class="list__label">${z(Pa()?nh(`plus.manage.manageStore`):`plus.manage.cancel`)}</span>
              <span class="list__hint">${z(Pa()?`plus.manage.manageStoreHint`:`plus.manage.cancelHint`)}</span>
            </span>
          </button>
          <!-- Funkcia na odstúpenie od zmluvy musí byť zreteľne a nepretržite dostupná počas celej lehoty (§ 20a zákona č. 108/2024 Z. z.). -->
          ${Di()?K`<a class="list__row" href="#/plus/withdraw">
                ${q(`undo`)}
                <span class="list__text">
                  <span class="list__label">${z(`plus.withdraw.row`)}</span>
                  <span class="list__hint">${z(nh(Ei()?`plus.withdraw.rowHintTrial`:`plus.withdraw.rowHint`),{date:Pm(Di())})}</span>
                </span>
                ${q(`chevronRight`,{size:20})}
              </a>`:``}
          <a class="list__row" href="#/plus/confirmation">
            ${q(`fileText`)}
            <span class="list__text">
              <span class="list__label">${z(`plus.confirmation.row`)}</span>
              <span class="list__hint">${z(`plus.confirmation.rowHint`)}</span>
            </span>
            ${q(`chevronRight`,{size:20})}
          </a>
        </div>
      </section>`}
      <p class="disclaimer">${q(`info`,{size:20})}<span>${z(`plus.paywall.disclaimer`)}</span></p>`,footer:n?K`
          ${L().weather.enabled?``:X({label:z(`plus.manage.enableWeather`),iconName:`mapPin`,action:`toWeather`,block:!0})}
          ${X({label:z(`plus.manage.toToday`),variant:L().weather.enabled?`primary`:`ghost`,action:`toToday`,block:!0})}`:``})}var xb={render(e){return R()?bb(e):vb(e)},mount(e,t){R()&&!Ka()||!Pa()||Ia()||db!==`idle`||(db=`loading`,Ha().then(e=>{db=e?`idle`:`failed`,r().path===`/plus`&&t.rerender()}))},onChange(e){if(e.name!==`plan`)return;ub=e.value;let t=document.querySelector(`#plus-buy span`);t&&(t.textContent=pb(e.value));let n=document.getElementById(`plus-terms`);n&&(n.textContent=mb(e.value))},actions:{async buy(){let e=document.querySelector(`input[name="plan"]:checked`)?.value??Sa[0];if(!Va()?.[e])return;let t=await Ga(e);t===`done`?o(`/plus/confirmation?welcome=1`,{replace:!0}):t===`restored`?(Q(z(`plus.paywall.restored`)),o(`/plus`,{replace:!0})):t===`unavailable`?Q(z(`plus.paywall.nativeOnly`)):t===`pending`?Q(z(`plus.paywall.purchasePending`)):t===`failed`&&Q(z(`plus.paywall.purchaseFailed`))},notNow(){c(`/today`)},retryPrices(e,t){db=`idle`,t.rerender()},async restore(e,t){await $a()?t.rerender():Q(z(`plus.paywall.nothingToRestore`))},async redeem(){let e=Fa();await jh({title:z(`plus.redeem.title`),text:[z(`plus.redeem.single`,{store:e}),z(`plus.redeem.promo`,{store:e}),z(`plus.redeem.trial`,{store:e})],confirmLabel:z(`plus.redeem.open`,{store:e}),cancelLabel:z(`common.close`)})&&!to()&&Q(z(`plus.redeem.preview`,{store:e}))},async switchYearly(e,t){let n=Fa();Pa()&&!Ia()&&await Ha();let r=Va()?.yearly;if(!await jh({title:z(`plus.change.title`),text:[r?z(`plus.change.price`,{price:Bm(r)}):z(`plus.change.noPrice`,{store:n}),z(nh(`plus.change.billing`)),z(`plus.change.confirm`,{store:n})],confirmLabel:z(`plus.change.continue`)}))return;let i=await qa(`yearly`);i===`done`?(Q(z(`plus.change.done`)),o(`/plus/confirmation`)):i===`ended`?(Q(z(`plus.change.ended`)),t.rerender()):i===`pending`?Q(z(`plus.paywall.purchasePending`)):i===`unavailable`?Q(z(`plus.paywall.nativeOnly`)):i===`failed`&&Q(z(`plus.change.failed`))},toToday(){o(`/today`,{replace:!0})},toWeather(){o(`/plus/weather`,{replace:!0})},async cancel(e,t){Pa()?await ro():await jh({title:z(`plus.manage.cancelTitle`),text:z(`plus.manage.cancelText`),confirmLabel:z(`plus.manage.cancelConfirm`)})&&(oo(),t.rerender(),Q(z(`plus.manage.cancelled`)))}}},Sb=327,Cb=190,wb={top:12,right:8,bottom:26,left:42};function Tb({points:e,todayKey:t,label:n,legend:r,table:i}){let a=e.map(e=>e.pressure),o=Math.floor(Math.min(...a)/5)*5,s=Math.ceil(Math.max(...a)/5)*5,c=s-o>30?10:5,l=[];for(let e=o;e<=s;e+=c)l.push(e);let u=Sb-wb.left-wb.right,d=Cb-wb.top-wb.bottom,f=e=>Date.parse(`${e.date}T00:00:00Z`)/864e5,p=e.map(t=>({...t,index:f(t)-f(e[0])})),m=Math.max(p[p.length-1].index,1),h=e=>wb.left+e/m*u,g=e=>wb.top+(1-(e-o)/Math.max(s-o,1))*d,_=e=>e.map((t,n)=>{let r=`${h(t.index).toFixed(1)} ${g(t.pressure).toFixed(1)}`;return n&&t.index-e[n-1].index===1?`L${r}`:`M${r} L${r}`}).join(` `),v=Math.max(p.findIndex(e=>e.date===t),0),y=p.slice(0,v+1),b=p.slice(v),x=p[v],S=x.index,C=u/m,w=[0,v,e.length-1].filter((e,t,n)=>n.indexOf(e)===t&&(e===v||Math.abs(p[e].index-S)*C>44));return K`
    <div class="chart">
      <p class="chart__readout" aria-live="polite">${x.readout}</p>
      <svg class="chart__svg" viewBox="0 0 ${Sb} ${Cb}" role="img" aria-label="${n}">
        ${l.map(e=>K`
            <line class="chart__grid" x1="${wb.left}" x2="${Sb-wb.right}" y1="${g(e).toFixed(1)}" y2="${g(e).toFixed(1)}"></line>
            <text class="chart__tick" x="${wb.left-6}" y="${(g(e)+4).toFixed(1)}" text-anchor="end">${e}</text>`)}
        ${w.map(t=>K`<text class="chart__tick" x="${h(p[t].index).toFixed(1)}" y="${182}" text-anchor="${t===0?`start`:t===e.length-1?`end`:`middle`}">${p[t].tickLabel}</text>`)}
        <line class="chart__today" x1="${h(S).toFixed(1)}" x2="${h(S).toFixed(1)}" y1="${wb.top}" y2="${Cb-wb.bottom}"></line>
        <path class="chart__line" d="${_(y)}"></path>
        ${b.length>1?K`<path class="chart__line chart__line--forecast" d="${_(b)}"></path>`:``}
        ${p.filter(e=>e.episode).map(e=>K`<circle class="chart__dot" cx="${h(e.index).toFixed(1)}" cy="${g(e.pressure).toFixed(1)}" r="5"></circle>`)}
        <line class="chart__cross" x1="${h(S).toFixed(1)}" x2="${h(S).toFixed(1)}" y1="${wb.top}" y2="${Cb-wb.bottom}"></line>
        <circle class="chart__selected" cx="${h(S).toFixed(1)}" cy="${g(x.pressure).toFixed(1)}" r="5"></circle>
        ${p.map(e=>K`<rect class="chart__hit" x="${(h(e.index)-C/2).toFixed(1)}" y="0" width="${C.toFixed(1)}" height="${Cb-wb.bottom}"
            data-readout="${e.readout}" data-x="${h(e.index).toFixed(1)}" data-y="${g(e.pressure).toFixed(1)}"></rect>`)}
      </svg>
      <ul class="chart__legend" aria-label="${z(`plus.charts.legend`)}">
        ${r.map(e=>K`<li><span class="chart__key chart__key--${e.key}" aria-hidden="true"></span>${e.label}</li>`)}
      </ul>
      ${i}
    </div>`}function Eb({items:e,label:t,table:n,selected:r=e.length-1}){let i=Math.max(...e.map(e=>e.value),1),a=e.findIndex(e=>e.value===i);return K`
    <div class="chart">
      <p class="chart__readout" aria-live="polite">${e[r].readout}</p>
      <div class="cols" role="img" aria-label="${t}">
        ${e.map((t,n)=>K`
            <div class="cols__col${n===r?` is-selected`:``}" data-readout="${t.readout}">
              <span class="cols__plot">
                <span class="cols__value">${n===a||n===e.length-1?t.display??t.value:``}</span>
                <span class="cols__bar${t.value?``:` cols__bar--empty`}" style="height:${Math.max(t.value/i*100,2)}%"></span>
              </span>
              <span class="cols__label">${t.label}</span>
            </div>`)}
      </div>
      ${n}
    </div>`}function Db({head:e,rows:t}){return K`
    <details class="chart__table">
      <summary>${z(`plus.charts.showTable`)}</summary>
      <table class="data-table">
        <thead><tr>${e.map(e=>K`<th scope="col">${e}</th>`)}</tr></thead>
        <tbody>${t.map(e=>K`<tr>${e.map(e=>K`<td>${e}</td>`)}</tr>`)}</tbody>
      </table>
    </details>`}function Ob({grid:e,rowLabels:t,colLabels:n,label:r}){let i=Math.max(...e.flat(),1),a=e=>e===0?0:Math.ceil(e/i*3);return K`
    <div class="heat-wrap">
      <table class="heat" aria-label="${r}">
        <thead>
          <tr><td></td>${n.map(e=>K`<th scope="col">${e}</th>`)}</tr>
        </thead>
        <tbody>
          ${e.map((e,n)=>K`
              <tr>
                <th scope="row">${t[n]}</th>
                ${e.map(e=>K`<td class="heat__cell heat__cell--${a(e)}">${e||``}${e?``:K`<span class="visually-hidden">0</span>`}</td>`)}
              </tr>`)}
        </tbody>
      </table>
    </div>`}function kb(e){let t=t=>{let n=document.elementFromPoint(t.clientX,t.clientY)?.closest?.(`[data-readout]`);if(!n||!e.contains(n))return;let r=n.closest(`.chart`);if(r.querySelector(`.chart__readout`).textContent=n.dataset.readout,n.matches(`.cols__col`)){r.querySelector(`.cols__col.is-selected`)?.classList.remove(`is-selected`),n.classList.add(`is-selected`);return}let i=r.querySelector(`.chart__cross`),a=r.querySelector(`.chart__selected`);i.setAttribute(`x1`,n.dataset.x),i.setAttribute(`x2`,n.dataset.x),a.setAttribute(`cx`,n.dataset.x),a.setAttribute(`cy`,n.dataset.y)};return e.addEventListener(`pointermove`,t),e.addEventListener(`click`,t),()=>{e.removeEventListener(`pointermove`,t),e.removeEventListener(`click`,t)}}var Ab=new URL(`openweather-logo-DYDLtN4d.png`,import.meta.url).href,jb=new URL(`openweather-logo-negative-ajDAZS8x.png`,import.meta.url).href,Mb=[14,30,90],Nb=`https://openweathermap.org/`;function Pb(){return J({header:Y({back:`/plus`}),body:K`
      ${Om(`gauge`,{large:!0})}
      <h1 class="screen-title plus-after-badge" tabindex="-1">${z(`plus.features.weather.title`)}</h1>
      <p class="screen-lead">${z(`plus.weather.offLead`)}</p>
      <ul class="facts-list">${[[`gauge`,`plus.weather.factRecord`],[`mapPin`,`plus.weather.factLocation`],[`shield`,`plus.weather.factHealth`],[`x`,`plus.weather.factOff`]].map(([e,t])=>K`<li>${q(e,{size:22})}<span>${z(t)}</span></li>`)}</ul>
      <p class="section-sm"><a href="#/privacy-policy">${z(`consent.policyLink`)}</a></p>`,footer:X({label:z(`plus.weather.enable`),iconName:`mapPin`,action:`useLocation`,id:`weather-enable`,block:!0})})}function Fb(e){let t=e.pressureChange,n=t==null||Math.abs(t)<1?`minus`:t<0?`arrowDown`:`arrowUp`;return K`
    <section class="card weather-now" aria-labelledby="now-title">
      <h2 class="visually-hidden" id="now-title">${z(`plus.weather.today`)}</h2>
      <div class="weather-now__main">
        <span class="weather-now__pressure">${Km(e.pressure)}</span>
        ${t==null?``:K`<span class="weather-now__change">${q(n,{size:18})}${z(`plus.weather.changeShort`,{value:Ym(t)})}</span>`}
      </div>
      <p class="weather-now__band">${z(`plus.weather.bands.${Jm(e.pressure)}`)}</p>
      <dl class="weather-now__facts">
        <div><dt>${q(Um[e.condition]??`cloud`,{size:18})}<span class="visually-hidden">${z(`plus.weather.condition`)}</span></dt><dd>${Zm(e.condition)}</dd></div>
        <div><dt>${q(`thermometer`,{size:18})}<span class="visually-hidden">${z(`plus.weather.temperature`)}</span></dt><dd>${Xm(e)}</dd></div>
        ${e.humidity==null?``:K`<div><dt>${q(`droplets`,{size:18})}<span class="visually-hidden">${z(`plus.weather.humidity`)}</span></dt><dd>${z(`plus.weather.humidityValue`,{value:e.humidity})}</dd></div>`}
      </dl>
    </section>`}function Ib(e){return K`
    <details class="pressure-scale">
      <summary>${z(`plus.weather.bandTitle`)}</summary>
      <ul class="pressure-scale__list">
        ${qm.map(({key:t})=>K`
            <li class="pressure-scale__row${t===e?` is-current`:``}">
              <span class="pressure-scale__label">
                ${z(`plus.weather.bands.${t}`)}
                ${t===e?K`<span class="pressure-scale__now">${z(`plus.weather.bandNow`)}</span>`:``}
              </span>
              <span class="pressure-scale__range">${z(`plus.weather.bandRanges.${t}`)}</span>
            </li>`)}
      </ul>
      <p class="muted small">${z(`plus.weather.bandNote`)}</p>
    </details>`}function Lb(e){let t=j(),n=nm({from:j(N(new Date,-(e-1))),to:j(N(new Date,7))});if(n.length<2)return``;let r=e=>[e.date===t?z(`plus.forecast.today`):`${th(e.date)} ${eh(M(e.date))}`,Km(e.pressure),e.pressureChange==null?``:z(`plus.weather.changeShort`,{value:Ym(e.pressureChange)}),e.date>t?z(`plus.weather.forecastWord`):``,e.estimated?z(`plus.weather.estimateWord`):``,e.episode?z(`plus.weather.episodeWord`):``].filter(Boolean).join(` · `),i=n.map(e=>({date:e.date,pressure:e.pressure,episode:e.episode,tickLabel:e.date===t?z(`plus.forecast.today`):eh(M(e.date)),readout:r(e)}));return K`
    <section class="section" aria-labelledby="chart-title">
      <h2 class="section-title" id="chart-title">${z(`plus.weather.chartTitle`)}</h2>
      ${Sm({name:`range`,legend:z(`insights.periodLabel`),selected:String(e),options:Mb.map(e=>({value:String(e),label:z(`plus.weather.rangeDays`,{n:e})}))})}
      ${Tb({points:i,todayKey:t,label:z(`plus.weather.chartLabel`,{n:e}),legend:[{key:`line`,label:z(`plus.weather.legendPressure`)},{key:`forecast`,label:z(`plus.weather.legendForecast`)},{key:`dot`,label:z(`plus.weather.legendEpisode`)}],table:Db({head:[z(`plus.weather.colDay`),z(`plus.weather.colPressure`),z(`plus.weather.colChange`),z(`plus.weather.colEpisode`)],rows:n.map(e=>[eh(M(e.date)),e.estimated?`${Km(e.pressure)} (${z(`plus.weather.estimateWord`)})`:Km(e.pressure),e.pressureChange==null?`–`:Ym(e.pressureChange),e.episode?z(`common.yes`):`–`])})})}
    </section>`}function Rb(){let e=[1,2,3,4,5,6,7].map(e=>ji(j(N(new Date,e)))).filter(Boolean);return e.length?K`
    <section class="section" aria-labelledby="fc-title">
      <h2 class="section-title" id="fc-title">${z(`plus.weather.forecastTitle`)}</h2>
      <ul class="weather-days">
        ${e.map(e=>K`
            <li class="weather-day">
              ${q(Um[e.condition]??`cloud`,{size:22})}
              <span class="weather-day__main">
                <span class="weather-day__name">${th(e.date)}</span>
                <span class="weather-day__meta">${Zm(e.condition)} · ${Xm(e)}</span>
              </span>
              <span class="weather-day__pressure">
                <span>${Km(e.pressure)}</span>
                ${e.pressureChange==null?``:K`<span class="weather-day__change">${Ym(e.pressureChange)}</span>`}
              </span>
            </li>`)}
      </ul>
    </section>`:``}function zb(){return K`
    <section class="section" aria-labelledby="link-title">
      <h2 class="section-title" id="link-title">${z(`plus.weather.linkTitle`)}</h2>
      <p class="muted">${z(`plus.weather.linkText`)}</p>
      <div class="section-sm">${X({label:z(`plus.weather.openFinder`),iconName:`search`,variant:`secondary`,action:`openFinder`,block:!0})}</div>
    </section>`}function Bb(e){let t=L().weather,n=Mb.includes(Number(e.query.range))?Number(e.query.range):14,r=ji(j());return J({header:Y({back:`/plus`}),body:K`
      <h1 class="screen-title" tabindex="-1">${z(`plus.features.weather.title`)}</h1>
      <p class="weather-place">${q(`mapPin`,{size:18})}<span>${z(`plus.weather.myLocation`)}</span></p>
      <p class="muted small">${z(Rf()?`plus.weather.updated`:`plus.weather.stale`,{time:Mm(t.updatedAt)})}</p>
      ${r?Fb(r):K`<p class="empty section-sm">${z(`plus.weather.noData`)}</p>`}
      ${Ib(r?Jm(r.pressure):null)}
      ${Lb(n)}
      ${Rb()}
      ${zb()}

      <section class="section" aria-labelledby="ws-title">
        <h2 class="section-title" id="ws-title">${z(`plus.weather.settings`)}</h2>
        <div class="list">
          <button type="button" class="list__row" data-action="useLocation">
            ${q(`refresh`)}
            <span class="list__text">
              <span class="list__label">${z(`plus.weather.updateLocation`)}</span>
              <span class="list__hint">${z(`plus.weather.factLocation`)}</span>
            </span>
          </button>
          <button type="button" class="list__row list__row--danger" data-action="turnOff">
            ${q(`x`)}
            <span class="list__text">
              <span class="list__label">${z(`plus.weather.turnOff`)}</span>
              <span class="list__hint">${z(`plus.weather.turnOffHint`)}</span>
            </span>
          </button>
        </div>
      </section>
      <p class="plus-source">
        <a class="weather-source" href="${Nb}" target="_blank" rel="noopener noreferrer">
          <img class="weather-source__logo weather-source__logo--light" src="${Ab}" alt="" width="196" height="84">
          <img class="weather-source__logo weather-source__logo--dark" src="${jb}" alt="" width="197" height="84">
          <span>${z(`plus.weather.attribution`)}</span>
        </a>
      </p>
      <p class="disclaimer">${q(`info`,{size:20})}<span>${z(`plus.weather.disclaimer`)}</span></p>`})}var Vb={render(e){return L().weather.enabled?Bb(e):Pb()},mount(e){return kb(e)},onChange(e,t){e.name===`range`&&(s(`/plus/weather?range=${e.value}`),t.rerender())},actions:{async useLocation(e,t){e.disabled=!0,Q(z(`plus.weather.loading`));try{let{position:e,days:n}=await If();L().weather.enabled||Mi({source:hf,...e}),Pi(n,e),t.rerender(),Q(z(`plus.weather.enabled`))}catch(t){e.disabled=!1,Q(z(`plus.weather.errors.${[`denied`,`unavailable`,`setup`].includes(t.message)?t.message:`network`}`))}},openFinder(){o(`/plus/finder`)},async turnOff(e,t){await jh({title:z(`plus.weather.turnOffTitle`),text:z(`plus.weather.turnOffText`),confirmLabel:z(`plus.weather.turnOff`)})&&(Ni(),Eh(),t.rerender())}}},Hb={sleep:`bed`,steps:`footprints`,workouts:`dumbbell`};function Ub(){return J({header:Y({back:`/plus`}),body:K`
      ${Om(`watch`,{large:!0})}
      <h1 class="screen-title plus-after-badge" tabindex="-1">${z(`plus.features.health.title`)}</h1>
      <p class="screen-lead">${z(nh(`plus.health.lead`))}</p>
      <p class="plus-free section-sm">${z(`plus.health.browserOnly`)}</p>
      <p class="disclaimer">${q(`shield`,{size:20})}<span>${z(`plus.health.privacy`)}</span></p>`})}function Wb(){return J({form:!0,header:Y({back:`/plus`}),body:K`
      ${Om(`watch`,{large:!0})}
      <h1 class="screen-title plus-after-badge" tabindex="-1">${z(`plus.features.health.title`)}</h1>
      <p class="screen-lead">${z(nh(`plus.health.lead`))}</p>
      <section class="section" aria-labelledby="types-title">
        <h2 class="section-title" id="types-title">${z(`plus.health.typesTitle`)}</h2>
        <div class="list">
          ${Bf.map(e=>Tm({name:`type-${e}`,label:z(`plus.health.types.${e}`),checked:!0,iconName:Hb[e]}))}
        </div>
        <p class="muted small section-sm">${z(`plus.health.typesHint`)}</p>
      </section>
      <p class="disclaimer">${q(`shield`,{size:20})}<span>${z(`plus.health.privacy`)}</span></p>`,footer:X({label:z(`plus.health.connectTo.${Zf()}`),iconName:`watch`,action:`connect`,id:`health-connect`,block:!0})})}function Gb(e){return Array.from({length:e},(t,n)=>j(N(new Date,-(e-1-n))))}function Kb(){let{health:e}=L(),t=j(),n=Fi(t),r=mi(t),i=Gb(7),a=t=>e.types.includes(t),o=e=>`${th(e)} ${eh(M(e))}`,s=z(`plus.health.noValue`),c=i.map(e=>{let t=Fi(e)?.steps??null;return{label:$m(M(e)).slice(0,2),value:t??0,display:t==null?``:Qm(t),readout:`${o(e)} · ${t==null?s:z(`plus.health.stepsValue`,{value:Qm(t)})}`}}),l=i.map(e=>{let t=mi(e)?.minutes??0;return{label:$m(M(e)).slice(0,2),value:t,display:t?Im(t/60):``,readout:`${o(e)} · ${t?Rm(t):s}`}}),u=[...i].reverse().map(e=>({date:e,workouts:Fi(e)?.workouts??[]})).filter(e=>e.workouts.length);return J({header:Y({back:`/plus`}),body:K`
      <h1 class="screen-title" tabindex="-1">${z(`plus.features.health.title`)}</h1>
      <p class="weather-place">${q(`watch`,{size:18})}<span>${z(`plus.health.providers.${e.provider}`)}</span></p>
      ${e.lastSyncAt?K`<p class="muted small">${z(`plus.health.lastSync`,{time:Mm(e.lastSyncAt)})}</p>`:``}

      <div class="stats section-sm">
        ${a(`steps`)?K`<div class="stat"><span class="stat__value">${n?.steps==null?`–`:Qm(n.steps)}</span><span class="stat__label">${z(`plus.health.stepsToday`)}</span></div>`:``}
        ${a(`sleep`)?K`<div class="stat"><span class="stat__value">${r?Rm(r.minutes):`–`}</span><span class="stat__label">${z(`plus.health.sleepToday`)}</span></div>`:``}
      </div>

      ${a(`steps`)?K`<section class="section" aria-labelledby="steps-title">
            <h2 class="section-title" id="steps-title">${z(`plus.health.stepsWeek`)}</h2>
            ${Eb({items:c,label:z(`plus.health.stepsWeek`),table:Db({head:[z(`plus.weather.colDay`),z(`plus.health.types.steps`)],rows:c.map(e=>[e.readout.split(` · `)[0],e.display||s])})})}
          </section>`:``}
      ${a(`sleep`)?K`<section class="section" aria-labelledby="sleep-title">
            <h2 class="section-title" id="sleep-title">${z(`plus.health.sleepWeek`)}</h2>
            ${Eb({items:l,label:z(`plus.health.sleepWeek`),table:Db({head:[z(`plus.weather.colDay`),z(`plus.health.types.sleep`)],rows:l.map(e=>e.readout.split(` · `))})})}
          </section>`:``}
      ${a(`workouts`)?K`<section class="section" aria-labelledby="workouts-title">
            <h2 class="section-title" id="workouts-title">${z(`plus.health.workoutsWeek`)}</h2>
            ${u.length?K`<ul class="day-context">
                  ${u.map(e=>K`<li>${q(`dumbbell`,{size:20})}<span><strong>${o(e.date)}</strong> · ${e.workouts.map(ch).join(`, `)}</span></li>`)}
                </ul>`:K`<p class="muted small">${z(`plus.health.workoutsNone`)}</p>`}
          </section>`:``}

      <section class="section" aria-labelledby="types-title">
        <h2 class="section-title" id="types-title">${z(`plus.health.typesTitle`)}</h2>
        <div class="list">
          ${Bf.map(t=>Tm({name:`type-${t}`,label:z(`plus.health.types.${t}`),checked:e.types.includes(t),iconName:Hb[t]}))}
        </div>
        <p class="muted small section-sm">${z(`plus.health.typesHint`)}</p>
      </section>

      <p class="disclaimer">${q(`shield`,{size:20})}<span>${z(`plus.health.privacy`)}</span></p>
      <div class="section">${X({label:z(`plus.health.disconnect`),variant:`outline`,iconName:`x`,action:`disconnect`,block:!0})}</div>`})}var qb={render(){return Xf()?L().health.connected?Kb():Wb():Ub()},mount(e){return kb(e)},async onChange(e,t){if(!e.name?.startsWith(`type-`)||!L().health.connected)return;let n=e.name.slice(5),{types:r}=L().health;if(!e.checked)Ri(r.filter(e=>e!==n)),t.rerender();else{e.disabled=!0;try{await ap(n)}catch(e){Zd(e)||Q(z(`plus.health.errors.denied`))}t.rerender()}},actions:{async connect(e,t){let n=Bf.filter(e=>document.getElementById(`f-type-${e}`)?.checked);e.disabled=!0;try{await ip(n),t.rerender(),Q(z(`plus.health.connectedToast`))}catch(t){if(e.disabled=!1,Zd(t))return;Q(z(t.message===`unavailable`?`plus.health.errors.unavailable`:`plus.health.errors.denied`))}},async disconnect(e,t){if(!await jh({title:z(`plus.health.disconnectTitle`),text:[z(`plus.health.disconnectText`),z(`plus.health.revokeHint.${Zf()}`)],confirmLabel:z(`plus.health.disconnect`)}))return;Li(),t.rerender();let n=await ep(),r=Qf()&&!n;Q(z(`plus.health.disconnectedToast`),r?{actionLabel:z(`plus.health.openSettings`),onAction:$f}:{})}}},Jb=e=>Math.round(e*100);function Yb(e,t,n,r,i){return K`
    <div class="compare__row">
      <span class="compare__label">${e}</span>
      <span class="compare__value">${z(`plus.finder.ofDays`,{a:t,b:n})} · ${z(`plus.finder.percent`,{n:Jb(r)})}</span>
      <span class="bars__track" aria-hidden="true"><span class="bars__fill compare__fill--${i}" style="width:${Math.max(r*100,2)}%"></span></span>
    </div>`}function Xb(e){return K`
    <li class="finder-factor">
      <div class="finder-factor__head">
        ${q(e.icon,{size:22})}
        <h3 class="finder-factor__title">${z(`plus.finder.factors.${e.key}`)}</h3>
        <span class="strength strength--${e.strength}">${z(`plus.finder.strength.${e.strength}`)}</span>
      </div>
      ${e.strength===`few`?K`<p class="muted small">${z(`plus.finder.fewFactor`,{n:e.withDays})}</p>`:K`<div class="compare">
            ${Yb(z(`plus.finder.after`),e.withHard,e.withDays,e.rateWith,`with`)}
            ${Yb(z(`plus.finder.otherDays`),e.withoutHard,e.withoutDays,e.rateWithout,`without`)}
          </div>`}
    </li>`}var Zb={render(e){let t=Np.includes(Number(e.query.days))?Number(e.query.days):180,n=Wp({days:t}),{weather:r,health:i}=L(),a=[r.enabled?null:{key:`weather`,href:`#/plus/weather`},i.connected?null:{key:`health`,href:`#/plus/health`}].filter(Boolean);return J({header:Y({back:`/insights`}),body:K`
        <h1 class="screen-title" tabindex="-1">${z(`plus.features.finder.title`)}</h1>
        <p class="screen-lead">${z(`plus.finder.lead`,{intensity:5})}</p>
        <p class="info-note">${q(`info`,{size:20})}<span>${z(`plus.finder.moreRecords`)}</span></p>
        <div class="insights-period">
          ${Sm({name:`days`,legend:z(`insights.periodLabel`),selected:String(t),options:Np.map(e=>({value:String(e),label:z(`plus.periods.d${e}`)}))})}
        </div>

        ${n.enough?K`
              <p class="plus-summary">${z(`plus.finder.summary`,{hard:B(`plural.hardDays`,n.hardDays),days:B(`plural.days`,n.trackedDays)})}</p>
              <ul class="finder-factors">${n.factors.map(Xb)}</ul>`:K`
              <div class="coming">
                ${q(`search`,{size:40})}
                <p class="muted">${z(`plus.finder.notEnough`,{days:B(`plural.days`,n.trackedDays),hard:B(`plural.hardDays`,n.hardDays)})}</p>
              </div>`}

        ${a.length?K`<section class="section" aria-labelledby="more-title">
              <h2 class="section-title" id="more-title">${z(`plus.finder.moreTitle`)}</h2>
              <div class="list">
                ${a.map(e=>K`
                    <a class="list__row" href="${e.href}">
                      ${q(e.key===`weather`?`gauge`:`watch`)}
                      <span class="list__text">
                        <span class="list__label">${z(`plus.features.${e.key}.title`)}</span>
                        <span class="list__hint">${z(`plus.finder.more.${e.key}`)}</span>
                      </span>
                      ${q(`chevronRight`,{size:20})}
                    </a>`)}
              </div>
            </section>`:``}

        ${n.logged.length?K`<section class="section" aria-labelledby="logged-title">
              <h2 class="section-title" id="logged-title">${z(`plus.finder.loggedTitle`)}</h2>
              <p class="muted small">${z(`plus.finder.loggedLead`)}</p>
              ${ry(n.logged.slice(0,6),Og)}
            </section>`:``}

        <section class="section" aria-labelledby="how-title">
          <h2 class="section-title" id="how-title">${z(`plus.finder.howTitle`)}</h2>
          <p class="muted small">${z(`plus.finder.howText`)}</p>
        </section>

        <p class="disclaimer">${q(`info`,{size:20})}<span>${z(`plus.finder.disclaimer`)}</span></p>`})},onChange(e,t){e.name===`days`&&(s(`/plus/finder?days=${e.value}`),t.rerender())}};async function Qb(){let e;try{e=await xh()}catch(e){if(Zd(e))return null;throw e}return e||Q(z(`notifications.denied`)),e}function $b(){return J({header:Y({back:`/plus`}),body:K`
      ${Om(`bellRing`,{large:!0})}
      <h1 class="screen-title plus-after-badge" tabindex="-1">${z(`plus.features.forecast.title`)}</h1>
      <p class="screen-lead">${z(`plus.forecast.offLead`)}</p>
      <ul class="facts-list">${[[`gauge`,`plus.forecast.factWeather`],[`check`,`plus.forecast.factRecords`],[`bellRing`,`plus.forecast.factNotify`],[`x`,`plus.forecast.factOff`]].map(([e,t])=>K`<li>${q(e,{size:22})}<span>${z(t)}</span></li>`)}</ul>
      <p class="disclaimer">${q(`info`,{size:20})}<span>${z(`plus.forecast.disclaimer`)}</span></p>`,footer:X({label:z(`plus.forecast.enable`),iconName:`bellRing`,action:`enable`,block:!0})})}function ex(e){return K`
    <li class="outlook-day">
      <div class="outlook-day__head">
        <span class="outlook-day__name">${th(e.date)}<span class="outlook-day__date">${eh(M(e.date))}</span></span>
        ${dh(e.level)}
      </div>
      ${e.signals.length?K`<ul class="outlook-signals">
            ${e.signals.slice(0,2).map(e=>K`<li><strong>${lh(e)}</strong></li>`)}
          </ul>`:K`<p class="muted small">${z(`plus.forecast.calmText`)}</p>`}
    </li>`}function tx(e){return K`
    <section class="section" aria-labelledby="alerts-title">
      <h2 class="section-title" id="alerts-title">${z(`plus.forecast.alertsTitle`)}</h2>
      ${xm({name:`alerts`,type:`checkbox`,legend:z(`plus.forecast.alertsTitle`),options:Gp.map(e=>({value:e,label:z(`plus.forecast.alerts.${e}`)})),selected:e})}
      ${e.length?``:K`<p class="plus-summary">${z(`plus.forecast.alertsNone`)}</p>`}
    </section>`}function nx(){let{forecast:e,weather:t}=L(),n=qp(),r=n.next,i=r?uh(r):null;return J({header:Y({back:`/plus`}),body:K`
      <h1 class="screen-title" tabindex="-1">${z(`plus.features.forecast.title`)}</h1>
      <p class="screen-lead">${z(`plus.forecast.lead`)}</p>

      ${t.enabled?``:K`<a class="list section-sm plus-prompt" href="#/plus/weather">
            <span class="list__row">
              ${q(`gauge`)}
              <span class="list__text">
                <span class="list__label">${z(`plus.forecast.weatherOff`)}</span>
                <span class="list__hint">${z(`plus.forecast.weatherOffHint`)}</span>
              </span>
              ${q(`chevronRight`,{size:20})}
            </span>
          </a>`}
      ${t.enabled&&!Rf()?K`<p class="plus-summary">${z(`plus.forecast.staleForecast`)}</p>`:``}

      <ul class="outlook-days">${n.days.map(ex)}</ul>

      ${tx(e.alerts)}

      <section class="section" aria-labelledby="notify-title">
        <h2 class="section-title" id="notify-title">${z(`plus.forecast.notifyTitle`)}</h2>
        <div class="list">
          ${Tm({name:`notify`,label:z(`plus.forecast.notify`),hint:z(`plus.forecast.notifyHint`),checked:e.notify,iconName:`bell`})}
          ${e.notify?K`<div class="list__field">${Z({label:z(`plus.forecast.notifyTime`),name:`notifyTime`,type:`time`,value:e.time})}</div>`:``}
        </div>
        ${e.notify&&!i&&e.alerts.length?K`<p class="plus-summary">${z(`plus.forecast.nothingToNotify`)}</p>`:``}
        ${e.notify&&i?K`<div class="notif-preview">
              <p class="notif-preview__label">${z(`plus.forecast.previewLabel`)}</p>
              <div class="notif">
                <span class="notif__head">${q(`bellRing`,{size:18})}<strong>${z(`app.name`)}</strong><span>${e.time}</span></span>
                <strong class="notif__title">${z(`plus.forecast.cardTitle`,{day:th(r.date)})}</strong>
                <span>${lh(i)}</span>
              </div>
            </div>`:``}
      </section>

      <p class="disclaimer">${q(`info`,{size:20})}<span>${z(`plus.forecast.disclaimer`)}</span></p>
      <div class="section">${X({label:z(`plus.forecast.disable`),variant:`outline`,iconName:`x`,action:`disable`,block:!0})}</div>`})}var rx={render(){return L().forecast.enabled?nx():$b()},async onChange(e,t){if(e.name===`alerts`){let e=new Set([...document.querySelectorAll(`input[name="alerts"]:checked`)].map(e=>e.value));Bi({alerts:Gp.filter(t=>e.has(t))}),Eh(),t.rerender()}if(e.name===`notify`){let n=e.checked&&await Qb();if(n===null)return;Bi({notify:n}),Eh(),t.rerender(),n&&kd(document.querySelector(`.notif-preview`))}e.name===`notifyTime`&&e.value&&(Bi({time:e.value}),Eh(),t.rerender())},actions:{async enable(e,t){let n=L().forecast.notify&&await Qb();n!==null&&(Bi({enabled:!0,notify:n}),Eh(),t.rerender(),L().weather.enabled||Q(z(`plus.forecast.weatherOff`)))},disable(){Bi({enabled:!1}),Eh(),o(`/plus`,{replace:!0})}}};function ix(e,t,n){if(e==null||t==null)return z(`plus.stats.noCompare`);let r=e-t;return Math.abs(r)<.05?z(`plus.stats.same`):z(r<0?`plus.stats.less`:`plus.stats.more`,{value:n(Math.abs(r))})}function ax(e){let{current:t,previous:n}=Jp(e),r=e=>String(Math.round(e)),i=[{key:`symptomDays`,now:t.symptomDays,before:n.symptomDays,format:r},{key:`episodes`,now:t.episodeCount,before:n.episodeCount,format:r},{key:`avgIntensity`,now:t.avgIntensity,before:n.avgIntensity,format:Im},{key:`avgDuration`,now:t.avgDurationMinutes,before:n.avgDurationMinutes,format:Rm}];return K`
    <section class="section" aria-labelledby="cmp-title">
      <h2 class="section-title" id="cmp-title">${z(`plus.stats.compareTitle`)}</h2>
      <p class="muted small">${z(`plus.stats.compareLead`,{days:B(`plural.days`,e)})}</p>
      <ul class="compare-list">
        ${i.map(e=>{let t=e.now==null||e.before==null||Math.abs(e.now-e.before)<.05?`minus`:e.now<e.before?`arrowDown`:`arrowUp`;return K`
            <li class="compare-item">
              <span class="compare-item__label">${z(`insights.${e.key}`)}</span>
              <span class="compare-item__value${e.now==null?` compare-item__value--empty`:``}">${e.now==null?z(`insights.noValue`):e.format(e.now)}</span>
              <span class="compare-item__trend">${q(t,{size:16})}${ix(e.now,e.before,e.format)}</span>
            </li>`})}
      </ul>
    </section>`}function ox(){let e=Yp(12),t=new Intl.DateTimeFormat(po(),{month:`narrow`}),n=e.map(e=>({label:t.format(e.month),value:e.symptomDays,readout:`${Fm(e.month)} · ${z(`plus.stats.symptomDaysValue`,{n:e.symptomDays})} · ${B(`plural.episodes`,e.episodes)}`}));return K`
    <section class="section" aria-labelledby="trend-title">
      <h2 class="section-title" id="trend-title">${z(`plus.stats.trendTitle`)}</h2>
      ${Eb({items:n,label:z(`plus.stats.trendLabel`),table:Db({head:[z(`plus.stats.colMonth`),z(`insights.symptomDays`),z(`insights.episodes`)],rows:e.map(e=>[Fm(e.month),e.symptomDays,e.episodes])})})}
    </section>`}function sx(e){let{grid:t,total:n}=Qp(e);if(n<3)return``;let r=new Date(2024,0,1),i=new Intl.DateTimeFormat(po(),{weekday:`short`}),a=Array.from({length:7},(e,t)=>{let n=i.format(N(r,t)).replace(`.`,``);return n.charAt(0).toLocaleUpperCase(po())+n.slice(1)});return K`
    <section class="section" aria-labelledby="rhythm-title">
      <h2 class="section-title" id="rhythm-title">${z(`plus.stats.rhythmTitle`)}</h2>
      <p class="muted small">${z(`plus.stats.rhythmLead`,{n:B(`plural.episodes`,n)})}</p>
      ${Ob({grid:t,rowLabels:a,colLabels:Xp.map(e=>z(`plus.stats.parts.${e}`)),label:z(`plus.stats.rhythmTitle`)})}
    </section>`}function cx(e){if(L().cycleTracking!==!0)return``;let{items:t,total:n,starts:r}=$p(e);if(n<3||r<2)return``;let i=e=>e===0?z(`plus.stats.cycleStart`):z(`plus.stats.cycleOffset`,{n:e>0?`+${e}`:`−${Math.abs(e)}`}),a=t.map(e=>({label:e.offset===0?`1.`:e.offset>0?`+${e.offset}`:`−${Math.abs(e.offset)}`,value:e.count,readout:`${i(e.offset)} · ${B(`plural.episodes`,e.count)}`}));return K`
    <section class="section" aria-labelledby="cycle-title">
      <h2 class="section-title" id="cycle-title">${z(`plus.stats.cycleTitle`)}</h2>
      <p class="muted small">${z(`plus.stats.cycleLead`,{n:r})}</p>
      ${Eb({items:a,selected:t.findIndex(e=>e.offset===0),label:z(`plus.stats.cycleTitle`),table:Db({head:[z(`plus.stats.colCycleDay`),z(`insights.episodes`)],rows:t.map(e=>[i(e.offset),e.count])})})}
    </section>`}function lx(e){let{relief:t,impact:n}=em(e);return K`
    ${t.length?K`<section class="section" aria-labelledby="relief-title">
          <h2 class="section-title" id="relief-title">${z(`plus.stats.reliefTitle`)}</h2>
          ${ry(t.slice(0,5),jg)}
        </section>`:``}
    ${n.length?K`<section class="section" aria-labelledby="impact-title">
          <h2 class="section-title" id="impact-title">${z(`plus.stats.impactTitle`)}</h2>
          ${ry(n.slice(0,5),Mg)}
        </section>`:``}`}function ux(e){let t=tm(e);if(!t.length)return``;let n=new Intl.DateTimeFormat(po(),{month:`narrow`}),r=e=>Pm(M(e));return K`
    <section class="section" aria-labelledby="med-title">
      <h2 class="section-title" id="med-title">${z(`plus.stats.medTitle`)}</h2>
      <p class="muted small">${z(`plus.stats.medLead`)}</p>
      <ul class="med-timeline">
        ${t.map(e=>{let t=e.months.map(e=>({label:n.format(e.month),value:e.count,display:String(e.count),readout:`${Fm(e.month)} · ${B(`plural.times`,e.count)}`})),i=[e.medication.startDate?z(`plus.stats.medSince`,{date:r(e.medication.startDate)}):``,z(`plus.stats.medTotal`,{count:B(`plural.times`,e.total),date:r(e.last)})].filter(Boolean);return K`
            <li class="med-timeline__item">
              <span class="med-timeline__name">${e.medication.name}</span>
              <span class="muted small">${i.join(` · `)}</span>
              ${Eb({items:t,label:`${z(`plus.stats.medTitle`)} · ${e.medication.name}`,table:Db({head:[z(`plus.stats.colMonth`),z(`plus.stats.colCount`)],rows:e.months.map(e=>[Fm(e.month),e.count])})})}
            </li>`})}
      </ul>
      <p class="disclaimer">${q(`info`,{size:20})}<span>${z(`plus.stats.medDisclaimer`)}</span></p>
    </section>`}var dx={render(e){let t=Pp.includes(Number(e.query.days))?Number(e.query.days):180,n=bp(t);return Cp(bp(365)).recordCount?J({header:Y({back:`/insights`}),body:K`
        <h1 class="screen-title" tabindex="-1">${z(`plus.features.stats.title`)}</h1>
        <div class="insights-period">
          ${Sm({name:`days`,legend:z(`insights.periodLabel`),selected:String(t),options:Pp.map(e=>({value:String(e),label:z(`plus.periods.d${e}`)}))})}
        </div>
        ${ax(t)}
        ${ox()}
        ${sx(n)}
        ${cx(n)}
        ${lx(n)}
        ${ux(n)}
        <p class="disclaimer">${q(`info`,{size:20})}<span>${z(`insights.interpretation`)}</span></p>`}):J({header:Y({back:`/insights`}),body:K`
          <h1 class="screen-title" tabindex="-1">${z(`plus.features.stats.title`)}</h1>
          <div class="coming">
            ${q(`chart`,{size:40})}
            <p class="muted">${z(`plus.stats.empty`)}</p>
          </div>`})},mount(e){return kb(e)},onChange(e,t){e.name===`days`&&(s(`/plus/stats?days=${e.value}`),t.rerender())}},fx=`https://reportaproblem.apple.com/`,px={render(){let e=Di(),t=!!Ei(),n=[nh(`plus.withdraw.stepForm`),`plus.withdraw.stepConfirm`,nh(t?`plus.withdraw.stepAfterTrial`:`plus.withdraw.stepAfter`)];return J({header:Y({back:`/plus`}),body:K`
        <h1 class="screen-title" tabindex="-1">${z(`plus.withdraw.title`)}</h1>
        <p class="screen-lead">${e?z(`plus.withdraw.lead`,{date:Pm(e)}):z(`plus.withdraw.leadLate`)}</p>
        <ol class="steps-list">
          ${n.map(e=>K`<li>${z(e)}</li>`)}
        </ol>
        <p class="info-note">${q(`info`,{size:20})}<span>${z(`plus.withdraw.note`,{address:De})}</span></p>`,footer:K`
        ${X({label:z(`plus.withdraw.openForm`),iconName:`externalLink`,action:`openForm`,block:!0,id:`withdraw-open`})}
        ${Ke()?X(t?{label:z(`plus.manage.manageStoreIos`),variant:`secondary`,action:`manageStore`,block:!0}:{label:z(`plus.withdraw.appleRefund`),iconName:`externalLink`,variant:`secondary`,action:`appleRefund`,block:!0}):``}
        ${X({label:z(`common.cancel`),variant:`ghost`,action:`cancel`,block:!0})}`})},actions:{async openForm(){Q(z(`plus.withdraw.demoNote`))},async appleRefund(){try{await kt(fx)}catch(e){console.error(`[withdraw] Stránku Apple sa nepodarilo otvoriť`,e),Q(z(`plus.withdraw.appleFailed`))}},async manageStore(){Pa()&&await ro()},cancel(){o(`/plus`,{replace:!0})}}},mx=!1,hx=!1;function gx(){let{plus:e}=L();e.active&&!e.confirmation&&(!Pa()||Ia()||hx)&&Ai({text:yx(),termsVersion:by})}function _x(){let{plus:e}=L(),t=e.plan?Va()?.[e.plan]:null,n=e.trialEndsAt,r=Oi();return[[z(`plus.confirmation.plan`),e.plan?`${z(`plus.name`)} · ${z(`plus.plans.${e.plan}.name`)}`:z(`plus.name`)],[z(`plus.confirmation.price`),t?`${Bm(t)} ${z(`plus.plans.${e.plan}.per`)}`:z(`plus.confirmation.priceUnknown`,{store:Fa()})],e.startedAt&&[z(`plus.confirmation.started`),Pm(e.startedAt)],n&&[z(`plus.confirmation.trialEnd`),Pm(n)],e.orderId&&!Ke()&&[z(`plus.confirmation.order`),e.orderId],r&&[z(`plus.confirmation.withdrawUntil`),Pm(r)]].filter(Boolean)}function vx(){let e=Fa(),t=Oi();return[[z(`plus.confirmation.providerTitle`),z(`plus.confirmation.providerText`,{email:De})],[z(`plus.confirmation.renewalTitle`),z(`plus.confirmation.renewalText`,{store:e,manage:z(nh(`plus.manage.manageStore`))})],[z(`plus.confirmation.withdrawalTitle`),z(nh(`plus.confirmation.withdrawalText`),{date:t?Pm(t):``,row:z(`plus.withdraw.row`),email:De,store:e})],[z(`terms.formTitle`),z(`terms.formText`)]]}function yx(){let e=e=>e.toLocaleUpperCase(),t=`${z(`terms.title`)} (${z(`terms.version`,{version:by})})`;return[`${z(`plus.confirmation.title`)} - ${z(`plus.name`)}`,z(`plus.confirmation.created`,{time:Nm(new Date)}),z(`plus.confirmation.demoNote`),``,..._x().map(([e,t])=>`${e}: ${t}`),...vx().flatMap(([t,n])=>[``,e(t),n]),``,``,e(t),...Sy.flatMap(t=>[``,e(z(`terms.${t}Title`)),z(`terms.${t}Text`)]),``].filter(e=>e!==null).join(`
`)}n(`/start/language`,zh),n(`/start/welcome`,Bh),n(`/start/privacy`,Ey({onboarding:!0})),n(`/start/goals`,Gh),n(`/start/condition`,Yh),n(`/profile/condition`,Xh),n(`/start/cycle`,$h),n(`/start/medications`,ng),n(`/start/medications/new`,og({returnTo:`/start/medications`})),n(`/start/reminders`,ig),n(`/start/profile`,Py),n(`/consent`,Ey({onboarding:!1})),n(`/privacy-policy`,Oy({key:`privacyPolicy`,sections:yy,version:vy})),n(`/terms`,Oy({key:`terms`,sections:Sy,version:by})),n(`/about`,Oy({key:`about`,sections:xy,showAppVersion:!0,links:[{label:`about.source.link`,path:`/about/source`}]})),n(`/about/source`,My),n(`/security/pin`,Xy),n(`/lock`,ab),n(`/damaged`,lb),n(`/today`,U_),n(`/episode/:id`,J_),n(`/episode/:id/details/:step`,F_),n(`/log/symptoms`,jv),n(`/log/intensity`,Nv),n(`/log/details`,Lv),n(`/symptom/:id`,zv),n(`/calendar`,ty),n(`/insights`,ay),n(`/report`,oy),n(`/report/view`,fy),n(`/sleep`,_y),n(`/treatment`,Hv),n(`/treatment/new`,og({returnTo:`/treatment`})),n(`/treatment/:id`,Kv),n(`/treatment/:id/edit`,og({returnTo:e=>`/treatment/${e.params.id}`})),n(`/treatment/:id/intake`,Jv({mode:`new`})),n(`/intake/:id`,Jv({mode:`edit`})),n(`/medication-intake`,Z_),n(`/profile`,pv),n(`/backup`,Ov),n(`/plus`,xb),n(`/plus/weather`,Vb),n(`/plus/health`,qb),n(`/plus/finder`,Zb),n(`/plus/forecast`,rx),n(`/plus/stats`,dx),n(`/plus/withdraw`,px),n(`/plus/confirmation`,{render(e){let t=e.query.welcome===`1`,n=`/plus?welcome=1`,r=L().plus.confirmation;return J({header:Y({back:t?n:`/plus`}),body:K`
        <h1 class="screen-title" tabindex="-1">${z(`plus.confirmation.title`)}</h1>
        <p class="screen-lead">${z(`plus.confirmation.lead`)}</p>
        ${r?K`<p class="muted small">${z(`plus.confirmation.snapshotNote`,{time:Nm(new Date(r.savedAt))})}</p>`:``}
        ${L().plus.simulated?K`<p class="plus-demo">${Em(z(`plus.demoChip`),{neutral:!0})}<span>${z(`plus.confirmation.demoNote`)}</span></p>`:``}
        <dl class="facts">
          ${_x().map(([e,t])=>K`<div class="fact"><dt>${e}</dt><dd>${t}</dd></div>`)}
        </dl>
        <div class="policy">
          ${vx().map(([e,t],n)=>K`
              <section>
                <h2 class="section-title">${e}</h2>
                <p class="${n===3?`withdraw-text`:``}">${t}</p>
              </section>`)}
          <section>
            <h2 class="section-title">${z(`terms.title`)}</h2>
            <p>${z(`plus.confirmation.termsText`,{version:r?.termsVersion??`2026-12-27`})}</p>
            <p><a href="#/terms">${z(`plus.confirmation.termsOpen`)}</a></p>
          </section>
        </div>`,footer:K`
        ${X({label:z(`plus.confirmation.save`),variant:t?`secondary`:`primary`,iconName:`download`,action:`save`,block:!0})}
        ${t?X({label:z(`common.continue`),action:`continue`,data:{to:n},block:!0}):``}`})},mount(e,t){gx(),!(!Pa()||Ia()||mx)&&(mx=!0,Ha().then(e=>{hx=!0,gx(),e&&r().path===`/plus/confirmation`&&t.rerender()}))},actions:{async save(){try{let e=`${z(`plus.confirmation.fileName`)}-${j()}.txt`;await Xd(()=>Mt(e,L().plus.confirmation?.text??yx(),`text/plain;charset=utf-8`),`share`)&&Q(z(`plus.confirmation.saved`))}catch(e){if(Zd(e))return;console.error(`[confirmation] Potvrdenie sa nepodarilo uložiť`,e),Q(z(`plus.confirmation.saveFailed`))}},continue(e){o(e.dataset.to,{replace:!0})}}});var bx=[`/privacy-policy`,`/terms`,`/security/pin`],xx=[`/consent`,`/privacy-policy`,`/terms`];function Sx(e){return lf()?ef()?e===`/damaged`?null:`/damaged`:e===`/lock`||e===`/damaged`?`/today`:L().language?Er()?e===`/`||e.startsWith(`/start/`)?`/today`:Cy()?e.startsWith(`/log/`)&&!Qg()?`/today`:e.startsWith(`/plus/`)&&!R()?`/plus?from=${e.split(`/`)[2]}`:null:xx.includes(e)?null:`/consent`:e.startsWith(`/start/`)||bx.includes(e)?null:`/start/welcome`:e===`/start/language`?null:`/start/language`:(ff(e),e===`/lock`?null:`/lock`)}var Cx=document.getElementById(`app`),wx=null,Tx={render:()=>J({body:K`
        <h1 class="screen-title" tabindex="-1">${z(`failure.title`)}</h1>
        <p class="screen-lead">${z(`failure.text`)}</p>`,footer:K`
        ${X({label:z(`failure.retry`),action:`retry`,block:!0})}
        ${X({label:z(`failure.backup`),variant:`secondary`,action:`toBackup`,block:!0})}
        ${X({label:z(`failure.home`),variant:`ghost`,action:`toHome`,block:!0})}`}),actions:{retry:()=>Ex(),toBackup:()=>r().path===`/backup`?Ex():o(`/backup`),toHome:()=>r().path===`/today`?Ex():o(`/today`,{replace:!0})}};function Ex({navigation:e=!0}={}){let{path:t,query:n}=r(),i=Sx(t);if(i)return o(i,{replace:!0});let s=a(t);if(!s)return o(`/today`,{replace:!0});let c=e?null:document.activeElement?.id,l=e?0:Cx.querySelector(`.screen__body`)?.scrollTop??0;wx?.cleanup?.();let u=document.getElementById(`dialog`);e&&u.open&&u.close();let d={params:s.params,query:n,rerender:()=>Ex({navigation:!1})},f=s.screen,p;try{p=String(f.render(d))}catch(e){console.error(`[main] Obrazovku ${t} sa nepodarilo vykresliť`,e),f=Tx,p=String(f.render(d))}Cx.innerHTML=p,wx={screen:f,ctx:d,cleanup:f.mount?.(Cx,d)};let m=Cx.querySelector(`.screen__body`);Dx(),m&&(m.scrollTop=l),e?(Cx.querySelector(`.screen-title`)?.focus({preventScroll:!0}),Dd(Cx)):c&&document.getElementById(c)?.focus({preventScroll:!0}),e&&jx(),Nx()&&_p()}function Dx(){let e=Cx.querySelector(`.screen__body`),t=Cx.querySelector(`.storage-alert`),n=r().path;if(!(e&&en()&&lf()&&!ef()&&n!==`/lock`)){t?.remove();return}if(t)return;let i=Er()&&Cy()&&n!==`/backup`;e.insertAdjacentHTML(`afterbegin`,String(K`
      <div class="storage-alert" role="alert">
        ${q(`info`,{size:20})}
        <div class="storage-alert__content">
          <p>${z(`storageAlert.text`)}</p>
          ${i?K`<button type="button" class="link-btn storage-alert__action" data-action="storageBackup">${z(`storageAlert.action`)}</button>`:``}
        </div>
      </div>`))}tn(()=>Dx());var Ox=[`/today`,`/calendar`,`/profile`,`/plus`,`/plus/weather`,`/plus/health`,`/plus/forecast`],kx=!1,Ax=!1;async function jx(){if(Px(),kx||!lf()||ef()||!Er()||!Cy())return;kx=!0;let e=!1,t=!1,n=!1;try{e=await Qa(),R()&&([t,n]=await Promise.all([Lf(),op()]))}catch(e){console.error(`[main] Aktuálne údaje sa nepodarilo obnoviť`,e)}finally{kx=!1}lf()&&((!Ax||e||t)&&(Ax=!0,Dh()),e&&no()?o(`/plus/confirmation?welcome=1`,{replace:!0}):(e||t||n)&&Ox.includes(r().path)&&Ex({navigation:!1}))}var Mx=[`/today`,`/calendar`,`/insights`,`/treatment`],Nx=()=>rt()&&lf()&&!ef()&&Er()&&Cy();async function Px(){if(!Nx())return;let e=await pp();e&&Nx()&&(Q(z(e===`started`?`lockScreen.savedStart`:`lockScreen.savedStop`)),Mx.includes(r().path)?Ex({navigation:!1}):_p())}st(()=>Px());var Fx={back:e=>c(e.dataset.fallback||`/today`),storageBackup:()=>o(`/backup`),startEpisode:()=>{o(`/episode/${ii().id}?new=1`)},stopEpisode:(e,t)=>{let{id:n}=e.dataset;oi(n),t.rerender(),Q(z(`episode.endedToast`),{actionLabel:z(`common.undo`),onAction:()=>{li(n),t.rerender()}})}};Cx.addEventListener(`click`,e=>{let t=e.target.closest(`a[target="_blank"]`);if(t&&Ge()){e.preventDefault(),kt(t.href);return}let n=e.target.closest(`a[href^="#/"]`);if(n){e.preventDefault(),o(n.getAttribute(`href`).slice(1),{replace:n.hasAttribute(`data-replace`)});return}let r=e.target.closest(`[data-action]`);if(!r||!wx)return;let i=wx.screen.actions?.[r.dataset.action]??Fx[r.dataset.action];i&&(e.preventDefault(),i(r,wx.ctx,e))}),Cx.addEventListener(`submit`,e=>{e.preventDefault(),wx?.screen.onSubmit?.(e.target,wx.ctx,e)}),Cx.addEventListener(`change`,e=>{e.target.matches(`.option input`)&&Od(e.target),wx?.screen.onChange?.(e.target,wx.ctx,e)}),Cx.addEventListener(`input`,e=>{wm(e.target),wx?.screen.onInput?.(e.target,wx.ctx,e)});var Ix=0,Lx=0,Rx=null;function zx(){clearTimeout(Rx),Ix=0,uf(r().path),Nt(),o(`/lock`,{replace:!0})}function Bx(e){if(e&&(gp(),jx()),!un()||!lf())clearTimeout(Rx),Ix=0;else if(e)clearTimeout(Rx),Wd(Ix,Lx,Date.now())?zx():Ix=0;else{if(Ix)return;Ix=Date.now(),Lx=Ud(L().autoLockMinutes,Yd()),Lx===0?zx():Rx=setTimeout(()=>Ix&&lf()&&zx(),Lx)}}document.addEventListener(`visibilitychange`,()=>Bx(!document.hidden));var Vx=[`/today`,`/lock`,`/damaged`,`/consent`,`/start/language`];function Hx(){let e=document.getElementById(`dialog`);e.open?e.close():Vx.includes(r().path)?Fe.exitApp():c(`/today`)}Ge()&&(Fe.addListener(`appStateChange`,({isActive:e})=>Bx(e)),Fe.addListener(`backButton`,Hx));async function Ux(){await ct(),await sn(),await cf(),history.state||history.replaceState({index:0},``,location.href),l(()=>Ex()),Nt()}Ux();export{g as n,C as r,Ve as t};