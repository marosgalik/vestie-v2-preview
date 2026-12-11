(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[],t=()=>{};function n(t,n){let r=[],i=t.replace(/:(\w+)/g,(e,t)=>(r.push(t),`([^/]+)`));e.push({regex:RegExp(`^${i}$`),keys:r,screen:n})}function r(){let[e,t=``]=(location.hash.slice(1)||`/`).split(`?`);return{path:e,query:Object.fromEntries(new URLSearchParams(t))}}function i(e){try{return decodeURIComponent(e)}catch{return null}}function a(t){for(let n of e){let e=n.regex.exec(t);if(!e)continue;let r=n.keys.map((t,n)=>i(e[n+1]));return r.includes(null)?null:{screen:n.screen,params:Object.fromEntries(n.keys.map((e,t)=>[e,r[t]]))}}return null}function o(e,{replace:n=!1}={}){let r=history.state?.index??0;n?history.replaceState({index:r},``,`#${e}`):history.pushState({index:r+1},``,`#${e}`),t()}function s(e){history.replaceState(history.state,``,`#${e}`)}function c(e){(history.state?.index??0)>0?history.back():o(e,{replace:!0})}function l(e){t=e,window.addEventListener(`popstate`,()=>e()),e()}var u;(function(e){e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`})(u||={});var d=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},f=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,p=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?f(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),f=s(e),p,m=async()=>(!p&&c in a?p=p=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!p&&`web`in a&&(p=p=typeof a.web==`function`?await a.web():a.web),p),h=(t,r)=>{if(f){let i=f?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new d(`"${e}" plugin is not implemented on ${c}`,u.Unimplemented)},g=t=>{let n,r=(...r)=>{let i=m().then(i=>{let a=h(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new d(`"${e}.${t}()" is not implemented on ${c}`,u.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},_=g(`addListener`),v=g(`removeListener`),y=(e,t)=>{let n=_({eventName:e},t),r=async()=>{let r=await n;v({eventName:e,callbackId:r},t)},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},b=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return f?y:_;case`removeListener`:return v;default:return g(t)}}});return r[e]=b,l.set(e,{name:e,proxy:b,platforms:new Set([...Object.keys(a),...f?[c]:[]])}),b},n.Exception=d,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},m=(e=>e.Capacitor=p(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),h=m.registerPlugin,g=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];n||=[],n.push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new m.Exception(e,u.Unimplemented)}unavailable(e=`not available`){return new m.Exception(e,u.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},_=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),v=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),y=class extends g{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=v(n).trim(),r=v(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=_(e.key),n=_(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};h(`CapacitorCookies`,{web:()=>new y});var b=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),x=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},S=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,C=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=x(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},w=class extends g{async request(e){let t=C(e,e.webFetchExtra),n=S(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{};a.includes(`application/json`)&&(o=`json`);let s,c;switch(o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await b(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};h(`CapacitorHttp`,{web:()=>new w});var T;(function(e){e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`})(T||={});var E;(function(e){e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`})(E||={});var ee=class extends g{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};h(`SystemBars`,{web:()=>new ee});var te=`modulepreload`,ne=function(e,t){return new URL(e,t).href},re={},ie=function(e){return e.pathname.endsWith(`.css`)},ae=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},D=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=ne(t,n);let r=s(t),i=ie(r);return ae(re,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:te,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{t.addEventListener(`load`,e),t.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${r}`)))})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},oe=h(`Preferences`,{web:()=>D(()=>import(`./web-CBVHkdk5.js`).then(e=>new e.PreferencesWeb),[],import.meta.url)}),se=new TextEncoder,ce=new TextDecoder,le=6e5;function ue(e){let t=new Uint8Array(e),n=``;for(let e=0;e<t.length;e+=32768)n+=String.fromCharCode(...t.subarray(e,e+32768));return btoa(n)}var de=e=>Uint8Array.from(atob(e),e=>e.charCodeAt(0)),fe=e=>crypto.getRandomValues(new Uint8Array(e)),pe=()=>ue(fe(16));async function me(e,t,n=le){let r=typeof e==`string`?se.encode(e):e,i=await crypto.subtle.importKey(`raw`,r,`PBKDF2`,!1,[`deriveKey`]);return crypto.subtle.deriveKey({name:`PBKDF2`,salt:de(t),iterations:n,hash:`SHA-256`},i,{name:`AES-GCM`,length:256},!1,[`wrapKey`,`unwrapKey`])}var he=e=>crypto.subtle.importKey(`raw`,e,{name:`AES-GCM`},!1,[`wrapKey`,`unwrapKey`]),ge=()=>crypto.subtle.generateKey({name:`AES-GCM`,length:256},!0,[`encrypt`,`decrypt`]);async function _e(e,t){let n=fe(12),r=await crypto.subtle.wrapKey(`raw`,e,t,{name:`AES-GCM`,iv:n});return{iv:ue(n),key:ue(r)}}function ve(e,t){return crypto.subtle.unwrapKey(`raw`,de(e.key),t,{name:`AES-GCM`,iv:de(e.iv)},{name:`AES-GCM`,length:256},!0,[`encrypt`,`decrypt`])}async function ye(e,t){let n=fe(12),r=await crypto.subtle.encrypt({name:`AES-GCM`,iv:n},t,se.encode(e));return{enc:1,iv:ue(n),data:ue(r)}}var be=(e,t)=>ye(JSON.stringify(e),t);async function xe(e,t){let n=await crypto.subtle.decrypt({name:`AES-GCM`,iv:de(e.iv)},t,de(e.data));return JSON.parse(ce.decode(n))}async function Se(e,t,n){let r=await crypto.subtle.importKey(`raw`,se.encode(e),`PBKDF2`,!1,[`deriveKey`]);return crypto.subtle.deriveKey({name:`PBKDF2`,salt:de(t),iterations:n,hash:`SHA-256`},r,{name:`AES-GCM`,length:256},!1,[`encrypt`,`decrypt`])}async function Ce(e,t){let n=pe(),r=await Se(t,n,le);return{kdf:{name:`PBKDF2-SHA-256`,salt:n,iterations:le},cipher:{name:`AES-256-GCM`,...await be(e,r)}}}async function we({kdf:e,cipher:t},n){return xe(t,await Se(n,e.salt,e.iterations))}var Te=`support@vestibularnamigrena.sk`,Ee={facebook:`https://www.facebook.com/groups/3261623930593764`,instagram:`https://www.instagram.com/vestibularnamigrena/`,discord:`https://discord.gg/AMz5vd5HRr`,web:`https://www.vestibularnamigrena.sk/`},De=3e4,Oe=36e5;function ke(e){let t=e-5;return t>=0?Math.min(De*2**t,Oe):0}function Ae(e,t,n){let r=(e?.failed??0)+1,i=ke(r);return{failed:r,block:i?{boot:t.boot,until:t.now+i,ms:i}:null,blockedUntil:i?n+i:0,lastAttemptAt:n}}function je(e,t,n){if(!e)return{left:0,next:null};let r=e.block?0:(e.blockedUntil??0)-n,i=e.block??(r>0?{boot:t.boot,until:t.now+r,ms:r}:null);if(!i)return{left:0,next:null};let{lastAttemptAt:a}=e;(i.boot!==t.boot||t.boot===null&&n<(a??0))&&(i={boot:t.boot,until:t.now+i.ms,ms:i.ms},a=n);let o=Math.max(i.until-t.now,0),s=o?{block:i,blockedUntil:n+o,lastAttemptAt:a}:{block:null,blockedUntil:0,lastAttemptAt:a};return{left:o,next:s.block?.until!==e.block?.until||s.block?.boot!==e.block?.boot||Math.abs(s.blockedUntil-(e.blockedUntil??0))>2e3?s:null}}var Me=h(`App`,{web:()=>D(()=>import(`./web-Dx8fc-uQ.js`).then(e=>new e.AppWeb),[],import.meta.url)}),Ne=h(`Browser`,{web:()=>D(()=>import(`./web-DVl0GNeD.js`).then(e=>new e.BrowserWeb),[],import.meta.url)});function Pe(e){e.CapacitorUtils.Synapse=new Proxy({},{get(t,n){return new Proxy({},{get(t,r){return(t,i,a)=>{let o=e.Capacitor.Plugins[n];o===void 0?a(Error(`Capacitor plugin ${n} not found`)):typeof o[r]==`function`?(async()=>{try{i(await o[r](t))}catch(e){a(e)}})():a(Error(`Method ${r} not found in Capacitor plugin ${n}`))}}})}})}function Fe(e){e.CapacitorUtils.Synapse=new Proxy({},{get(t,n){return e.cordova.plugins[n]}})}function Ie(e=!1){typeof window>`u`||(window.CapacitorUtils=window.CapacitorUtils||{},window.Capacitor!==void 0&&!e?Pe(window):window.cordova!==void 0&&Fe(window))}var Le;(function(e){e.Documents=`DOCUMENTS`,e.Data=`DATA`,e.Library=`LIBRARY`,e.Cache=`CACHE`,e.External=`EXTERNAL`,e.ExternalStorage=`EXTERNAL_STORAGE`,e.ExternalCache=`EXTERNAL_CACHE`,e.LibraryNoCloud=`LIBRARY_NO_CLOUD`,e.Temporary=`TEMPORARY`})(Le||={});var Re;(function(e){e.UTF8=`utf8`,e.ASCII=`ascii`,e.UTF16=`utf16`})(Re||={});var ze=h(`Filesystem`,{web:()=>D(()=>import(`./web-hA45jMva.js`).then(e=>new e.FilesystemWeb),[],import.meta.url)});Ie();var Be=h(`PrivacyScreen`,{web:()=>D(()=>import(`./web-CuWXBIfc-BRn7omgX.js`).then(e=>new e.PrivacyScreenWeb),[],import.meta.url)}),Ve=h(`Share`,{web:()=>D(()=>import(`./web-Cl-exjLm.js`).then(e=>new e.ShareWeb),[],import.meta.url)}),He=()=>m.isNativePlatform();async function Ue(){if(!He())return`0.1.0`;let{version:e,build:t}=await Me.getInfo();return`${e} (${t})`}var We=h(`VestiePrint`),Ge=h(`VestieLocation`),Ke=h(`VestieKeystore`),qe=h(`VestieScreen`),Je=`vestie-`,Ye=`share`,Xe=()=>m.getPlatform()===`android`,Ze=`vestie-pin`;async function Qe(e,{create:t=!1,alias:n=Ze}={}){try{return await Ke.mac({data:e,create:t,alias:n})}catch(e){if(e?.code===`RATE`){let t=Number(e?.data?.retryAfter);throw Object.assign(Error(`keystore`),{code:`rate`,retryAfter:Number.isFinite(t)?t:3e4})}throw Object.assign(Error(`keystore`),{code:e?.code===`MISSING`?`missing`:`unavailable`})}}var $e=`vestie-device`;async function et(e,{create:t=!1}={}){try{return await Ke.deviceMac({data:e,create:t})}catch(e){throw Object.assign(Error(`keystore`),{code:e?.code===`MISSING`?`missing`:`unavailable`})}}async function tt(){try{return(await Ke.info()).alias??null}catch{return null}}async function nt(e=Ze){try{return(await Ke.hasKey({alias:e})).hasKey}catch{return null}}async function rt(){if(!Xe())return null;try{let{elapsed:e,boot:t}=await Ke.clock();return Number.isFinite(e)&&Number.isFinite(t)?{boot:t,now:e}:null}catch{return null}}async function it(e){if(Xe())try{await Ke.remove(e?{alias:e}:{})}catch(e){console.error(`[native] Kľúč v Keystore sa nepodarilo zmazať`,e)}}var at=0;function ot(){if(!Xe())return()=>{};let e=e=>qe.hideOverlays({hide:e}).catch(e=>console.error(`[native] Ochrana PIN-u`,e));at++===0&&e(!0);let t=!1;return()=>{t||(t=!0,--at===0&&e(!1))}}var st=()=>m.getPlatform()===`android`;async function ct({ask:e=!0}={}){try{return await Ge.getCurrentPosition({ask:e})}catch(e){throw Error(e?.code===`DENIED`?`denied`:`unavailable`)}}function lt(e){return Ne.open({url:e})}async function ut(e){He()?await We.print({name:e}):window.print()}async function dt(e,t){let{uri:n}=await ze.writeFile({path:`${Ye}/${Je}${e}`,data:t,directory:Le.Cache,encoding:Re.UTF8,recursive:!0});try{return await Ve.share({files:[n]}),!0}catch{return!1}}async function ft(e,t,n=`application/json`){if(He())return dt(e,t);let r=URL.createObjectURL(new Blob([t],{type:n})),i=document.createElement(`a`);return i.href=r,i.download=`${Je}${e}`,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),1e3),!0}async function pt(){if(He())for(let e of[Ye,``]){let t;try{({files:t}=await ze.readdir({path:e,directory:Le.Cache}))}catch{continue}try{let n=t.filter(e=>e.name.startsWith(Je));await Promise.all(n.map(t=>ze.deleteFile({path:e?`${e}/${t.name}`:t.name,directory:Le.Cache})))}catch(e){console.error(`[native] Dočasné súbory sa nepodarilo vymazať`,e)}}}function mt(e){return new Promise(t=>{let n=document.createElement(`input`);n.type=`file`,n.accept=e,n.addEventListener(`change`,()=>t(n.files[0]??null),{once:!0}),n.addEventListener(`cancel`,()=>t(null),{once:!0}),n.click()})}async function ht(e){if(He()){e=!1;try{e?await Be.enable():await Be.disable()}catch(e){console.error(`[native] Ochranu obrazovky sa nepodarilo nastaviť`,e)}}}var gt=`vm2:data`,O=`vm2:lock`,_t=`vm2:device`,vt=null,yt=null,bt=!1,xt=!1,St=0,Ct=Promise.resolve(),wt=new WeakMap;function Tt(e){let t=Ct.then(e);return Ct=t.catch(()=>{}),t}var Et=new Map,Dt=new Map,Ot=new Map,kt=0,At=null,jt=!1,Mt=!1,Nt=new Set,Pt=()=>Mt;function Ft(e){return Nt.add(e),()=>Nt.delete(e)}function It(e,t,n){t||console.error(`[storage] Dáta sa nepodarilo uložiť`,n);let r=!t||e!==gt&&Mt;r!==Mt&&(Mt=r,Nt.forEach(e=>e(r)))}function Lt(e){return He()?Et.get(e)??null:localStorage.getItem(e)}function Rt(e,t){if(!He())try{return t===null?localStorage.removeItem(e):localStorage.setItem(e,t),It(e,!0),Promise.resolve(!0)}catch(t){return It(e,!1,t),Promise.resolve(!1)}let n=++kt;return Ot.set(e,n),t===null?Et.delete(e):Et.set(e,t),(t===null?oe.remove({key:e}):oe.set({key:e,value:t})).then(()=>(Dt.set(e,t),It(e,!0),!0),t=>{if(Ot.get(e)===n){let t=Dt.get(e)??null;t===null?Et.delete(e):Et.set(e,t)}return It(e,!1,t),!1})}var zt=e=>Rt(e,null);async function Bt(){if(He())for(let e of[gt,O,_t]){let{value:t}=await oe.get({key:e}),n=t===null?localStorage.getItem(e):null;n!==null&&(await oe.set({key:e,value:n}),localStorage.removeItem(e));let r=t??n;Dt.set(e,r),r!==null&&Et.set(e,r)}At=Vt(O)?.alias??null,await ht(Wt())}function Vt(e){try{let t=Lt(e);return t?JSON.parse(t):null}catch(e){return console.error(`[storage] Dáta sa nepodarilo načítať`,e),null}}function Ht(e,t){try{return Rt(e,JSON.stringify(t))}catch(t){return It(e,!1,t),Promise.resolve(!1)}}function Ut(){jt=!0}var Wt=()=>!!Vt(O),Gt=()=>!Wt()||!!vt,Kt=()=>Vt(O)?.language??null,qt=()=>Vt(O)?.theme??null;function Jt({language:e,theme:t}){let n=Vt(O);n&&Ht(O,{...n,...e?{language:e}:{},...t?{theme:t}:{}})}var Yt=()=>Vt(O)?.blockedUntil??0;async function Xt(){return await rt()??{boot:null,now:Date.now()}}function Zt(e){let t=Vt(O),{left:n,next:r}=je(t,e,Date.now());return r&&Ht(O,{...t,...r}),n}async function Qt(){let e=Vt(O);if(!e?.block&&!(e?.blockedUntil>0))return 0;let t=Zt(await Xt());return t?Date.now()+t:0}function $t(e){let t=Vt(O),n=Ae(t,e,Date.now());return Ht(O,{...t,...n}),{failed:n.failed,blockedUntil:n.blockedUntil,remaining:Math.max(5-n.failed,0)}}var en={failed:0,block:null,blockedUntil:0},tn=class extends Error{constructor(e,t={}){super(e),this.code=e,Object.assign(this,t)}},nn=new TextEncoder,rn=e=>new tn(`blocked`,{blockedUntil:Date.now()+(e.retryAfter??3e4)});async function an(e,t,{bound:n,alias:r=Ze,create:i=!1}){if(!n)return{secret:e,alias:null};let a=await Qe(ue(nn.encode(`${t}:${e}`)),{create:i,alias:r});return{secret:de(a.mac),alias:a.alias??r}}async function on(e,t){for(let n=1;;n+=1)try{return await an(e,t,{bound:!0,create:!0})}catch(e){if(e?.code===`rate`)throw rn(e);if(n>=2)throw console.error(`[storage] Keystore nie je dostupný, PIN sa nenastaví`,e),new tn(`keystore`);await new Promise(e=>setTimeout(e,500))}}async function sn(e){let t=pe(),n=Xe(),{secret:r,alias:i}=n?await on(e,t):{secret:e,alias:null};return{meta:{v:n?2:1,ks:n,...i?{alias:i}:{},salt:t,iterations:le},pinKey:await me(r,t)}}async function cn(e){if(!Vt(O))throw new tn(`wrong`);let t=Zt(await Xt());if(t>0)throw new tn(`blocked`,{blockedUntil:Date.now()+t});let n=Vt(O),r;try{({secret:r}=await an(e,n.salt,{bound:n.ks,alias:n.alias??`vestie-pin`}))}catch(e){throw e?.code===`rate`?rn(e):new tn(e?.code===`missing`?`moved`:`device`)}try{let e=await me(r,n.salt,n.iterations),t=await ve(n.wrapped,e),i=n.prev?await ve(n.prev,e).catch(()=>null):null;return Ht(O,{...Vt(O),...en,lastAttemptAt:Date.now()}),{key:t,prevKey:i,meta:n}}catch{throw new tn(`wrong`,$t(await Xt()))}}function ln(e){let t=e;for(;wt.has(t);)t=wt.get(t);return t}async function un(e,t){try{return{data:await xe(e,t),used:t}}catch(t){if(!yt)throw t;return{data:await xe(e,yt),used:yt}}}function dn(e){let t=vt;return t?Tt(async()=>{let n=Vt(gt),{data:r,used:i}=n?.enc?await un(n,t):{data:n,used:t},a=await ge(),{meta:o,pinKey:s}=await sn(e),c={...Vt(O),...o,...en};delete c.prev,o.alias||delete c.alias;let l=await _e(a,s),u=await _e(i,s),d=r==null?null:await be(r,a);if(!await Ht(O,{...c,wrapped:l,prev:u}))throw new tn(`storage`);wt.set(t,a),vt===t&&(vt=a),yt=i,(!d||await Ht(gt,d))&&(yt=null,await Ht(O,{...c,wrapped:l}))}):Promise.resolve()}async function fn(e){try{await dn(e)}catch(e){console.error(`[storage] PIN sa nepodarilo naviazať na telefón`,e)}}async function pn(e,t){if(!Xe())return;let n=t.alias??`vestie-pin`,r=t.ks?await tt():null;!t.ks||r&&r!==n?await fn(e):n!==`vestie-pin`&&At===n&&!bt&&(bt=!0,await it(Ze))}async function mn(){let e=Vt(O);return!e?.ks||!Xe()?!1:await nt(e.alias??`vestie-pin`)===!1}async function hn(e,{create:t=!1}={}){let{mac:n}=await et(ue(nn.encode(`device:${e}`)),{create:t});return he(de(n))}async function gn(e){let t=pe();return{v:1,alias:$e,salt:t,wrapped:await _e(e,await hn(t,{create:!0}))}}async function _n(e){let t;try{t=await hn(e.salt)}catch(e){throw Object.assign(Error(`device`,{cause:e}),{code:e?.code===`missing`?`moved`:`device`})}try{return await ve(e.wrapped,t)}catch(e){throw yn(null,e)}}async function vn(e){if(xt)return!1;let t=await ge(),n;try{n=await gn(t)}catch(e){return xt=!0,console.error(`[storage] Kľúč telefónu sa nepodarilo vytvoriť, údaje sa uložia nešifrované`,e),!1}return!e()||!await Ht(_t,n)?!1:(vt=t,!0)}var yn=(e=null,t)=>Object.assign(Error(`damaged`,{cause:t}),{code:`damaged`,raw:e});async function bn(){if(Wt())return null;let e=Lt(gt),t=null;try{t=e?JSON.parse(e):null}catch(t){throw yn(e,t)}if(t?.enc){let e=Vt(_t);if(!e)throw yn(null);let n=await _n(e),r;try{r=await xe(t,n)}catch(e){throw yn(null,e)}return vt=n,r}return Vt(_t)&&zt(_t),t!=null&&Xe()&&xn(t),t}function xn(e){if(jt||Wt()&&!vt)return;let t=JSON.stringify(e),n=vt,r=St,i=()=>r===St,a=async e=>{let n=await ye(t,e);return i()&&Ht(gt,n)};Tt(async()=>{if(i()){if(Wt()){let e=ln(n??vt);e&&await a(e)&&(yt=null)}else Xe()?Vt(_t)?vt&&await a(ln(vt)):await vn(i)?await a(vt):i()&&await Rt(gt,t):await Rt(gt,t)}}).catch(e=>console.error(`[storage] Dáta sa nepodarilo zašifrovať`,e))}async function Sn(e){let{key:t,prevKey:n,meta:r}=await cn(e),i=Lt(gt),a=null;try{a=i?JSON.parse(i):null}catch(e){throw yn(null,e)}let o=a,s=!1;if(a?.enc)try{o=await xe(a,t)}catch(e){if(!n)throw yn(null,e);o=await xe(a,n).catch(e=>{throw yn(null,e)}),s=!0}vt=t;let c=!0;if((s||a!=null&&!a.enc)&&(c=await Tt(async()=>Ht(gt,await be(o,ln(t))))),yt=s&&!c?n:null,r.prev&&c){let e=Vt(O);delete e.prev,Ht(O,e)}return c&&Vt(_t)&&zt(_t),await pn(e,r),o}async function Cn(e){return await cn(e),!0}async function wn(e,t,{language:n,theme:r}={}){let i=await ge(),{meta:a,pinKey:o}=await sn(e),s=await _e(i,o),c=await be(t,i);await Tt(async()=>{let e=Vt(_t)?vt:null,t=e?await _e(e,o):null,l={...a,wrapped:s,language:n,theme:r,...en},u=Ht(O,t?{...l,prev:t}:l);vt=i,e&&wt.set(e,i);let d=async()=>{vt=e,e&&wt.delete(e)};if(!await u)throw await d(),new tn(`storage`);if(!await Ht(gt,c))throw await d(),await zt(O),new tn(`storage`);t&&await Ht(O,l),e&&await zt(_t)}),await ht(!0)}async function Tn(e){Vt(O)&&vt&&await dn(e)}async function En(e){await Tt(async()=>{let t=vt,n=Xe()&&t?await gn(t).catch(()=>null):null;if(n){if(!await Ht(_t,n))throw new tn(`storage`);if(!await Ht(gt,await be(e,t))||!await zt(O))throw await zt(_t),new tn(`storage`);yt=null,await it()}else{if(!await Ht(gt,e))throw new tn(`storage`);if(!await zt(O))throw t&&await Ht(gt,await be(e,t)),new tn(`storage`);vt=null,yt=null,await it()}}),await ht(!1)}function Dn(){vt=null,yt=null}function On(){vt=null,yt=null,St+=1;let e=Promise.all([zt(gt),zt(O),zt(_t)]);return ht(!1),Promise.all([e,Tt(()=>Promise.all([it(),it($e)]))])}var kn=e=>String(e).padStart(2,`0`);function k(e=new Date){let t=new Date(e);return`${t.getFullYear()}-${kn(t.getMonth()+1)}-${kn(t.getDate())}`}function A(e){let[t,n,r]=e.split(`-`).map(Number);return new Date(t,n-1,r)}function An(e=new Date){let t=new Date(e);return`${kn(t.getHours())}:${kn(t.getMinutes())}`}function jn(e,t=`12:00`){let n=A(e),[r,i]=t.split(`:`).map(Number);return n.setHours(r||0,i||0,0,0),n.toISOString()}function j(e,t){let n=new Date(e);return n.setDate(n.getDate()+t),n}var Mn=(e,t)=>k(e)===k(t),Nn=e=>Mn(e,new Date),Pn=(e=new Date)=>k(e).slice(0,7);function Fn(e){let[t,n]=e.split(`-`).map(Number);return new Date(t,n-1,1)}function In(e,t){let n=Fn(e);return n.setMonth(n.getMonth()+t),Pn(n)}function Ln(e,t){let n=[];for(let r=A(e);k(r)<=t;r=j(r,1))n.push(k(r));return n}var Rn=1;function zn(){return{schemaVersion:Rn,settings:{language:null,onboardingCompletedAt:null,name:``,nameSetAt:null,goals:[],condition:null,cycleTracking:null,reminder:{enabled:!1,time:`20:00`},theme:`system`,consent:null,autoLockMinutes:1,plus:{active:!1,plan:null,startedAt:null,trialEndsAt:null,simulated:!1,storeLinked:!1,orderId:null,confirmation:null,verifiedAt:null},plusPreviewOff:!1,weather:{enabled:!1,source:null,lat:null,lon:null,placeLabel:``,consentAt:null,updatedAt:null},health:{connected:!1,provider:null,types:[],consentAt:null,lastSyncAt:null},forecast:{enabled:!1,notify:!0,time:`19:00`,alerts:[`pressure_drop`]},backup:{lastAt:null,remind:!0,snoozedUntil:null}},medications:[],medicationIntakes:[],episodes:[],symptomLogs:[],sleepLogs:[],cycleEntries:[],customSymptoms:[],customTriggers:[],weatherDays:[],healthDays:[]}}var Bn=e=>!!e&&typeof e==`object`&&!Array.isArray(e),Vn=(e,t={})=>Bn(e)?e:t,Hn=(e,t=[])=>Array.isArray(e)?e:t,Un=[`symptoms`,`vertigoTypes`,`triggers`,`medicationIntakeIds`,`relief`,`impact`],Wn=[`reminder`,`plus`,`weather`,`health`,`forecast`,`backup`];function Gn(e){let t=zn();if(e==null)return t;if(!Bn(e))throw Error(`Uložené údaje nemajú očakávaný tvar`);let n={...t,...e,schemaVersion:Rn,settings:{...t.settings,...Vn(e.settings)}};for(let e of Object.keys(t))Array.isArray(t[e])&&(n[e]=Hn(n[e]).filter(Bn));for(let e of Wn)n.settings[e]={...t.settings[e],...Vn(n.settings[e])};n.settings.goals=Hn(n.settings.goals),Bn(n.settings.consent)||(n.settings.consent=null),n.settings.forecast.alerts=Hn(n.settings.forecast.alerts,t.settings.forecast.alerts);for(let e of n.episodes)for(let t of Un)t in e&&!Array.isArray(e[t])&&(e[t]=[]);for(let e of n.symptomLogs)e.symptoms=Hn(e.symptoms).filter(Bn);let r=e=>typeof e.key==`string`&&typeof e.label==`string`;n.customSymptoms=n.customSymptoms.filter(r),n.customTriggers=n.customTriggers.filter(r),n.weatherDays=n.weatherDays.filter(e=>e.source!==`demo`),n.healthDays=n.healthDays.filter(e=>!String(e.id).startsWith(`demo-`)),n.settings.weather.source===`demo`&&(n.settings.weather=t.settings.weather),n.settings.health.simulated&&(n.settings.health=t.settings.health),n.healthDays=n.healthDays.map(({restingHr:e,...t})=>t),n.settings.health={...n.settings.health,types:Hn(n.settings.health.types).filter(e=>e!==`restingHr`)},n.settings.forecast={...t.settings.forecast,...n.settings.forecast},Kn(n),Si(n);let{plus:i}=n.settings;return i.active&&!i.simulated&&!i.verifiedAt&&(n.settings.plus={...i,verifiedAt:P()}),n}function Kn(e){for(let t of e.episodes){if(!t.triggers?.includes(`other`)&&!(`triggerOther`in t))continue;let n=String(t.triggerOther??``).trim().slice(0,Dr),r=(t.triggers??[]).filter(e=>e!==`other`);if(t.triggers?.includes(`other`)&&n){let t=e.customTriggers.find(e=>e.label.toLocaleLowerCase()===n.toLocaleLowerCase());t||(t={key:`custom:${Zn()}`,label:n,createdAt:P()},e.customTriggers.push(t)),r=[...new Set([...r,t.key])]}t.triggers=r,delete t.triggerOther}}var M=zn();function qn(e){M=Gn(e),e&&xi(e)&&N()}function Jn(){Yn+=1,M=zn()}var Yn=0,Xn=()=>Yn;function N(){xn(M)}var Zn=()=>globalThis.crypto?.randomUUID?.()??`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`,P=()=>new Date().toISOString();function Qn(e){let t=P();return{id:Zn(),createdAt:t,updatedAt:t,...e}}var $n=e=>(t,n)=>n[e].localeCompare(t[e]),F=()=>M.settings;function er(e){M.settings={...M.settings,...e},N()}var tr=()=>!!M.settings.onboardingCompletedAt;function nr(){er({onboardingCompletedAt:P()})}var rr=()=>M.medications,ir=e=>M.medications.find(t=>t.id===e)??null;function ar({name:e=``,type:t,dose:n=``,frequency:r=``,note:i=``,startDate:a=null,endDate:o=null}){return{name:String(e).trim(),type:t===`acute`?`acute`:`preventive`,dose:String(n).trim(),frequency:String(r).trim(),note:String(i).trim(),startDate:a||null,endDate:o||null}}function or(e){let t=Qn(ar(e));return M.medications.push(t),N(),t}function sr(e,t){let n=ir(e);return n?(Object.assign(n,ar({...n,...t}),{updatedAt:P()}),N(),n):null}function cr(e){let t={medication:ir(e),intakes:M.medicationIntakes.filter(t=>t.medicationId===e)};return M.medications=M.medications.filter(t=>t.id!==e),M.medicationIntakes=M.medicationIntakes.filter(t=>t.medicationId!==e),N(),t}function lr(e){e?.medication&&!ir(e.medication.id)&&(M.medications.push(e.medication),M.medicationIntakes.push(...e.intakes),N())}function ur(e){return M.medicationIntakes.filter(t=>!e||t.medicationId===e).sort($n(`takenAt`))}var dr=e=>M.medicationIntakes.find(t=>t.id===e)??null;function fr(e){return M.episodes.find(t=>t.startedAt<=e&&(!t.endedAt||t.endedAt>=e))??null}function pr({medicationId:e,takenAt:t,dose:n=``,effect:r=null,note:i=``}){return{medicationId:e,takenAt:t,dose:String(n).trim(),effect:r||null,note:String(i).trim(),episodeId:fr(t)?.id??null}}function mr(e){let t=Qn(pr(e));return M.medicationIntakes.push(t),N(),t}function hr(e,t){let n=dr(e);return n?(Object.assign(n,pr({...n,...t}),{updatedAt:P()}),N(),n):null}function gr(e){let t=dr(e);return M.medicationIntakes=M.medicationIntakes.filter(t=>t.id!==e),N(),t}function _r(e){e&&!dr(e.id)&&(M.medicationIntakes.push(e),N())}var vr=e=>M.symptomLogs.find(t=>t.id===e)??null,yr=e=>M.symptomLogs.filter(t=>t.episodeId===e).sort($n(`occurredAt`));function br({id:e,occurredAt:t,symptoms:n,vertigoType:r=null,duration:i=null,note:a=``,episodeId:o=null}){let s={occurredAt:t,symptoms:n.map(({key:e,intensity:t})=>({key:e,intensity:t??null})),vertigoType:r,duration:i,note:String(a).trim(),episodeId:o},c=e?vr(e):null;if(c)return Object.assign(c,s,{updatedAt:P()}),N(),c;let l=Qn(s);return M.symptomLogs.push(l),N(),l}function xr(e){let t=vr(e);return M.symptomLogs=M.symptomLogs.filter(t=>t.id!==e),N(),t}function Sr(e){e&&!vr(e.id)&&(M.symptomLogs.push(e),N())}function Cr(e){let t=e.symptoms.map(e=>e.intensity).filter(e=>e!=null);return t.length?Math.max(...t):null}var wr=()=>M.customSymptoms,Tr=e=>M.customSymptoms.find(t=>t.key===e)??null;function Er(e){let t=String(e).trim().slice(0,40);if(!t)return null;let n=M.customSymptoms.find(e=>e.label.toLocaleLowerCase()===t.toLocaleLowerCase());if(n)return n;let r={key:`custom:${Zn()}`,label:t,createdAt:P()};return M.customSymptoms.push(r),N(),r}var Dr=60,Or=()=>M.customTriggers,kr=e=>M.customTriggers.find(t=>t.key===e)??null;function Ar(e){let t=String(e).trim().slice(0,Dr);if(!t)return null;let n=M.customTriggers.find(e=>e.label.toLocaleLowerCase()===t.toLocaleLowerCase());if(n)return n;let r={key:`custom:${Zn()}`,label:t,createdAt:P()};return M.customTriggers.push(r),N(),r}var jr=e=>M.episodes.find(t=>t.id===e)??null;function Mr(){return M.episodes.filter(e=>!e.endedAt).sort($n(`startedAt`))[0]??null}function Nr(){let e=Qn({startedAt:P(),endedAt:null,type:null,intensity:null,symptoms:[],vertigoTypes:[],triggers:[],medicationIntakeIds:[],helped:null,relief:[],reliefOther:``,impact:[],impactOther:``,note:``});return M.episodes.push(e),N(),e}function Pr(e,t){let n=jr(e);return n?(Object.assign(n,t,{updatedAt:P()}),N(),n):null}var Fr=e=>Pr(e,{endedAt:P()}),Ir=(e,t)=>Pr(e,t),Lr=e=>ur().filter(t=>t.episodeId===e),Rr=e=>Pr(e,{endedAt:null});function zr(e){let t=jr(e);return M.episodes=M.episodes.filter(t=>t.id!==e),N(),t}function Br(e){e&&!jr(e.id)&&(M.episodes.push(e),N())}var Vr=e=>M.cycleEntries.some(t=>t.date===e&&t.type===`period`);function Hr(e){return Vr(e)?M.cycleEntries=M.cycleEntries.filter(t=>t.date!==e||t.type!==`period`):M.cycleEntries.push({id:Zn(),date:e,type:`period`,createdAt:P()}),N(),Vr(e)}var Ur=e=>M.sleepLogs.find(t=>t.date===e)??null;function Wr({date:e,minutes:t,quality:n=null,note:r=``}){let i={date:e,minutes:Math.max(0,Math.round(t)),quality:n||null,note:String(r).trim(),source:`manual`},a=Ur(e);if(a)return Object.assign(a,i,{updatedAt:P()}),N(),a;let o=Qn({...i,bedtime:null,wakeTime:null,externalId:null});return M.sleepLogs.push(o),N(),o}function Gr(e){let t=Ur(e);return M.sleepLogs=M.sleepLogs.filter(t=>t.date!==e),N(),t}function Kr(e){e&&!Ur(e.date)&&(M.sleepLogs.push(e),N())}var qr=14,Jr=864e5;function Yr({simulated:e,verifiedAt:t},n=Date.now()){if(e)return!0;let r=t?new Date(t).getTime():NaN;return Number.isFinite(r)?n>=r-Jr&&n-r<=qr*Jr:!1}var I=()=>!!M.settings.plus.active&&Yr(M.settings.plus),Xr=()=>!!M.settings.plus.active&&!I();function Zr(){let{plus:e}=M.settings;if(!e.active)return;let t=e.verifiedAt?new Date(e.verifiedAt).getTime():NaN;Number.isFinite(t)&&Math.abs(Date.now()-t)<36e5||(M.settings.plus={...e,verifiedAt:P()},N())}function Qr({plan:e,simulated:t=!1,trialEndsAt:n=null,startedAt:r=null,orderId:i=null}){M.settings.plus={...M.settings.plus,active:!0,plan:e,startedAt:r??new Date().toISOString(),trialEndsAt:n,simulated:t,orderId:i,verifiedAt:P(),confirmation:M.settings.plus.active&&M.settings.plus.orderId===i?M.settings.plus.confirmation??null:null},N()}var $r=()=>!!M.settings.plus.storeLinked;function ei(){$r()||(M.settings.plus={...M.settings.plus,storeLinked:!0},N())}function ti(){let{active:e,trialEndsAt:t}=M.settings.plus;return e&&t&&new Date(t)>new Date?t:null}function ni(e=new Date){if(!M.settings.plus.active)return null;let t=ri();return t&&t>=e?t:null}function ri(){let{startedAt:e}=M.settings.plus;if(!e)return null;let t=j(new Date(e),14);return t.setHours(23,59,59,999),t}function ii(){M.settings.plus={...zn().settings.plus,storeLinked:$r()},M.settings.weather={...zn().settings.weather},N()}function ai({text:e,termsVersion:t}){M.settings.plus.active&&!M.settings.plus.confirmation&&(M.settings.plus={...M.settings.plus,confirmation:{text:e,savedAt:P(),termsVersion:t}},N())}var oi=e=>M.weatherDays.find(t=>t.date===e)??null;function si({source:e,lat:t=null,lon:n=null,placeLabel:r=``}){M.settings.weather={enabled:!0,source:e,lat:t,lon:n,placeLabel:r,consentAt:P(),updatedAt:P()},N()}function ci(){M.settings.weather={...zn().settings.weather},N()}function li(e,t=null){let n=new Map(M.weatherDays.map(e=>[e.date,e]));for(let t of e){let e=n.get(t.date);n.set(t.date,e?{...e,...t,updatedAt:P()}:Qn(t))}M.weatherDays=[...n.values()],M.settings.weather={...M.settings.weather,...t??{},updatedAt:P()},N()}var ui=e=>M.healthDays.find(t=>t.date===e)??null;function di({provider:e,types:t}){M.settings.health={connected:!0,provider:e,types:t,consentAt:P(),lastSyncAt:null},N()}function fi(){M.settings.health={...zn().settings.health},N()}function pi(e){M.settings.health={...M.settings.health,types:e},N()}function mi({sleepLogs:e=[],healthDays:t=[]}){for(let t of e){let e=Ur(t.date);e?.source!==`manual`&&(e?Object.assign(e,t,{updatedAt:P()}):M.sleepLogs.push(Qn({quality:null,note:``,...t})))}for(let e of t){let t=ui(e.date);t?Object.assign(t,e,{updatedAt:P()}):M.healthDays.push(Qn(e))}M.settings.health={...M.settings.health,lastSyncAt:P()},N()}function hi(e){M.settings.forecast={...M.settings.forecast,...e},N()}var gi=()=>M;function _i(e){return{episodes:M.episodes.filter(t=>k(t.startedAt)===e).sort($n(`startedAt`)),symptomLogs:M.symptomLogs.filter(t=>k(t.occurredAt)===e).sort($n(`occurredAt`)),intakes:M.medicationIntakes.filter(t=>k(t.takenAt)===e).sort($n(`takenAt`)),sleep:Ur(e),period:Vr(e)}}function vi(e=new Date){let t=_i(k(e)),n=Mr();return n&&!t.episodes.includes(n)&&t.episodes.unshift(n),t}var yi=[`medications`,`episodes`,`symptomLogs`,`medicationIntakes`,`sleepLogs`,`cycleEntries`,`customTriggers`],bi=e=>/^(custom:)?demo-/.test(String(e??``)),xi=e=>yi.some(t=>Hn(e[t]).some(e=>bi(e?.id)))||`demoEnabled`in Vn(e.settings);function Si(e){for(let t of yi)e[t]=e[t].filter(e=>!bi(e.id));e.medicationIntakes=e.medicationIntakes.filter(e=>!bi(e.medicationId));for(let t of[...e.symptomLogs,...e.medicationIntakes])bi(t.episodeId)&&(t.episodeId=null);for(let t of e.episodes)t.triggers?.some(bi)&&(t.triggers=t.triggers.filter(e=>!bi(e)));let{demoSeededAt:t,demoEnabled:n,...r}=e.settings;r.name===`Simona`&&!r.nameSetAt&&(r.name=``),e.settings=r}var Ci=e=>typeof e==`string`&&Number.isFinite(new Date(e).getTime()),wi=e=>typeof e==`string`&&/^\d{4}-\d{2}-\d{2}$/.test(e),Ti=e=>e===void 0||Array.isArray(e),Ei={medications:e=>typeof e.name==`string`,medicationIntakes:e=>Ci(e.takenAt),episodes:e=>Ci(e.startedAt)&&(e.endedAt==null||Ci(e.endedAt))&&Un.every(t=>Ti(e[t])),symptomLogs:e=>Ci(e.occurredAt)&&Array.isArray(e.symptoms)&&e.symptoms.every(Bn),sleepLogs:e=>wi(e.date)&&Number.isFinite(e.minutes),cycleEntries:e=>wi(e.date),customSymptoms:e=>typeof e.key==`string`&&typeof e.label==`string`,customTriggers:e=>typeof e.key==`string`&&e.key.startsWith(`custom:`)&&typeof e.label==`string`,weatherDays:e=>wi(e.date),healthDays:e=>wi(e.date)},Di=e=>!!e&&typeof e==`object`&&typeof e.schemaVersion==`number`&&!!e.settings&&typeof e.settings==`object`,Oi=e=>Di(e)&&e.schemaVersion>Rn;function ki(e){if(!Di(e)||e.schemaVersion>Rn)return!1;let t=zn();return Object.keys(t).filter(e=>Array.isArray(t[e])).every(t=>{if(e[t]===void 0)return!0;if(!Array.isArray(e[t])||e[t].length>2e5)return!1;let n=Ei[t];return e[t].every(e=>!!e&&typeof e==`object`&&(!n||n(e)))})}var Ai=[`sk`,`cs`,`en`],ji=[`light`,`dark`,`system`],Mi=[`symptoms`,`triggers`,`patterns`,`doctor`],Ni=[`vestibular_migraine`,`migraine`,`other_vestibular`,`unsure`],Pi=[`pressure_drop`,`pressure_rise`,`humid`,`temp_swing`],Fi=e=>typeof e==`string`&&/^([01]\d|2[0-3]):[0-5]\d$/.test(e);function Ii(e,t){let n={};return typeof e.name==`string`&&(n.name=e.name.slice(0,60),n.nameSetAt=Ci(e.nameSetAt)?e.nameSetAt:null),Array.isArray(e.goals)&&(n.goals=e.goals.filter(e=>Mi.includes(e))),(e.condition===null||Ni.includes(e.condition))&&(n.condition=e.condition),(e.cycleTracking===null||typeof e.cycleTracking==`boolean`)&&(n.cycleTracking=e.cycleTracking),Ai.includes(e.language)&&(n.language=e.language),ji.includes(e.theme)&&(n.theme=e.theme),Bn(e.reminder)&&(n.reminder={enabled:e.reminder.enabled===!0,time:Fi(e.reminder.time)?e.reminder.time:t.reminder.time}),Bn(e.forecast)&&(n.forecast={enabled:e.forecast.enabled===!0,notify:e.forecast.notify!==!1,time:Fi(e.forecast.time)?e.forecast.time:t.forecast.time,alerts:Hn(e.forecast.alerts).filter(e=>Pi.includes(e))}),typeof e.backup?.remind==`boolean`&&(n.backupRemind=e.backup.remind),n}function Li(e){let t=Gn(e),{backupRemind:n,...r}=Ii(Vn(e?.settings),M.settings);M={...t,settings:{...M.settings,...r,backup:{...M.settings.backup,...n===void 0?{}:{remind:n},lastAt:P(),snoozedUntil:null}}},N()}function Ri(){M.settings.backup={...M.settings.backup,lastAt:P(),snoozedUntil:null},N()}function zi(e){M.settings.backup={...M.settings.backup,remind:e,snoozedUntil:null},N()}function Bi(e){M.settings.backup={...M.settings.backup,snoozedUntil:j(new Date,e).toISOString()},N()}function Vi(){Yn+=1,On(),M=zn()}var Hi;(function(e){e[e.APPLE_SEARCH_ADS=0]=`APPLE_SEARCH_ADS`,e[e.ADJUST=1]=`ADJUST`,e[e.APPSFLYER=2]=`APPSFLYER`,e[e.BRANCH=3]=`BRANCH`,e[e.TENJIN=4]=`TENJIN`,e[e.FACEBOOK=5]=`FACEBOOK`})(Hi||={});var Ui;(function(e){e.INAPP=`inapp`,e.SUBS=`subs`})(Ui||={});var Wi;(function(e){e[e.SUBSCRIPTIONS=0]=`SUBSCRIPTIONS`,e[e.SUBSCRIPTIONS_UPDATE=1]=`SUBSCRIPTIONS_UPDATE`,e[e.IN_APP_ITEMS_ON_VR=2]=`IN_APP_ITEMS_ON_VR`,e[e.SUBSCRIPTIONS_ON_VR=3]=`SUBSCRIPTIONS_ON_VR`,e[e.PRICE_CHANGE_CONFIRMATION=4]=`PRICE_CHANGE_CONFIRMATION`})(Wi||={});var Gi;(function(e){e[e.UNKNOWN_SUBSCRIPTION_UPGRADE_DOWNGRADE_POLICY=0]=`UNKNOWN_SUBSCRIPTION_UPGRADE_DOWNGRADE_POLICY`,e[e.IMMEDIATE_WITH_TIME_PRORATION=1]=`IMMEDIATE_WITH_TIME_PRORATION`,e[e.IMMEDIATE_AND_CHARGE_PRORATED_PRICE=2]=`IMMEDIATE_AND_CHARGE_PRORATED_PRICE`,e[e.IMMEDIATE_WITHOUT_PRORATION=3]=`IMMEDIATE_WITHOUT_PRORATION`,e[e.DEFERRED=4]=`DEFERRED`})(Gi||={});var Ki;(function(e){e.UNKNOWN=`UNKNOWN`,e.CUSTOM=`CUSTOM`,e.LIFETIME=`LIFETIME`,e.ANNUAL=`ANNUAL`,e.SIX_MONTH=`SIX_MONTH`,e.THREE_MONTH=`THREE_MONTH`,e.TWO_MONTH=`TWO_MONTH`,e.MONTHLY=`MONTHLY`,e.WEEKLY=`WEEKLY`})(Ki||={});var qi;(function(e){e[e.INTRO_ELIGIBILITY_STATUS_UNKNOWN=0]=`INTRO_ELIGIBILITY_STATUS_UNKNOWN`,e[e.INTRO_ELIGIBILITY_STATUS_INELIGIBLE=1]=`INTRO_ELIGIBILITY_STATUS_INELIGIBLE`,e[e.INTRO_ELIGIBILITY_STATUS_ELIGIBLE=2]=`INTRO_ELIGIBILITY_STATUS_ELIGIBLE`})(qi||={});var Ji=h(`NativePurchases`,{web:()=>D(()=>import(`./web-WKj-DKaF.js`).then(e=>new e.NativePurchasesWeb),[],import.meta.url)}),Yi=[`yearly`,`monthly`],Xi=`vestie_plus`,Zi=`1`,Qi=36e5,$i=`https://play.google.com/redeem`,ea=null,ta=0,na=!1,ra=null,ia=()=>He()&&!1,aa=()=>m.getPlatform()===`ios`?`App Store`:`Google Play`,oa=()=>ea,sa={yearly:{amount:29.99,currency:`EUR`,trial:!0,trialPeriod:{unit:`day`,count:7}},monthly:{amount:3.99,currency:`EUR`,trial:!0,trialPeriod:{unit:`day`,count:7}}},ca=[`day`,`week`,`month`,`year`];function la(e){if(e?.price!==0)return null;let{numberOfUnits:t,unit:n,unitString:r}=e.subscriptionPeriod??{},i=ca.includes(r)?r:ca[n],a=(t??0)*Math.max(1,e.numberOfPeriods??1);return i&&a>0?{unit:i,count:a}:null}function ua(e,t){if(!t)return null;let n=new Date(e);return t.unit===`day`?n.setDate(n.getDate()+t.count):t.unit===`week`?n.setDate(n.getDate()+7*t.count):t.unit===`month`?n.setMonth(n.getMonth()+t.count):n.setFullYear(n.getFullYear()+t.count),n.toISOString()}var da=()=>ia()?ea:sa;async function fa(){if(!ia()||ea)return ea;try{let{products:e}=await Ji.getProducts({productIdentifiers:[Xi],productType:Ui.SUBS}),t={};for(let n of e){let e=Yi.includes(n.identifier)?n.identifier:null;if(!e||n.planIdentifier&&n.planIdentifier!==Xi)continue;let r=t[e]?.trialPeriod??la(n.introductoryPrice);t[e]={price:n.priceString,amount:typeof n.price==`number`?n.price:null,currency:n.currencyCode,trial:!!(t[e]?.trial||n.introductoryPrice?.price===0),trialPeriod:r}}Yi.every(e=>t[e])&&(ea=t)}catch(e){console.error(`[purchases] Ceny sa nepodarilo načítať`,e)}return ea}var pa=e=>e?.replace(/\.\.\d+$/,``)??null;async function ma(e){return Qr({plan:e,simulated:!0,trialEndsAt:ua(new Date,sa[e].trialPeriod),orderId:`GPA.3341-2290-5718-46203`}),`done`}var ha=()=>(ia(),I()&&F().plus.plan===`monthly`);async function ga(e){return Qr({plan:e,simulated:!0,trialEndsAt:ti(),orderId:`GPA.3341-2290-5718-46204`}),`done`}function _a(){return ra??=(async()=>{let{purchases:e}=await Ji.getPurchases({productType:Ui.SUBS}),t=e.filter(e=>e.productIdentifier===Xi&&e.purchaseState===Zi),n=pa(F().plus.orderId),r=t.find(e=>n&&pa(e.orderId)===n)??t.sort((e,t)=>new Date(t.purchaseDate??0)-new Date(e.purchaseDate??0))[0];return r&&r.isAcknowledged===!1&&await Ji.acknowledgePurchase({purchaseToken:r.purchaseToken}),r??null})().finally(()=>{ra=null}),ra}function va(e){let{plus:t}=F(),n=I();if(!e)return t.active?(ii(),!0):!1;let r=e.orderId??null;if(t.active&&pa(t.orderId)===pa(r))return Zr(),!n;let i=t.active&&t.orderId==null;return Qr({plan:i?t.plan:null,startedAt:i?t.startedAt:e.purchaseDate,trialEndsAt:i?t.trialEndsAt:null,orderId:r}),!0}async function ya(){if(!ia()||!(F().plus.active||$r())||Date.now()-ta<Qi)return!1;ta=Date.now();try{let e=await _a();return Gt()?va(e):!1}catch(e){return console.error(`[purchases] Stav predplatného sa nepodarilo zistiť`,e),!1}}async function ba(){if(ia()){ei();try{va(await _a())}catch(e){console.error(`[purchases] Nákup sa nepodarilo obnoviť`,e)}}return I()}var xa=()=>m.getPlatform()!==`ios`;function Sa(){return!ia()||!xa()?!1:(ei(),ta=0,na=!0,window.location.assign($i),!0)}function Ca(){return!na||!I()?!1:(na=!1,!0)}async function wa(){ta=0,await Ji.manageSubscriptions()}function Ta(){I()||F().plusPreviewOff||Qr({plan:`yearly`,simulated:!0})}function Ea(e){er({plusPreviewOff:!e}),e&&!I()&&Qr({plan:`yearly`,simulated:!0}),!e&&I()&&Da()}function Da(){let{simulated:e}=F().plus;ii(),e&&(ci(),fi(),hi({enabled:!1}))}var Oa={sk:{app:{name:`Vestie`,logo:`Vestie - Vestibulárna migréna`},common:{continue:`Pokračovať`,skip:`Preskočiť`,back:`Späť`,save:`Uložiť`,cancel:`Zrušiť`,close:`Zavrieť`,yes:`Áno`,undo:`Vrátiť`,optional:`nepovinné`,on:`Zapnuté`,off:`Vypnuté`,stepOf:`Krok {step} z {total}`},language:{title:`Vyber si jazyk`,sk:`Slovenčina`,cs:`Čeština`,en:`English`},welcome:{title:`Tvoj denník príznakov`,text:`Zaznamenávaj príznaky, epizódy, lieky a spánok. Appka ich zoradí do kalendára a prehľadov a pripraví report, ktorý môžeš ukázať lekárovi.`,cta:`Začať`},goals:{title:`Na čo chceš aplikáciu používať?`,lead:`Vyber, čo je pre teba dôležité. Môžeš zvoliť viac možností alebo pokračovať bez výberu.`,options:{symptoms:`Zaznamenávať príznaky`,triggers:`Zaznamenávať možné spúšťače`,patterns:`Porozumieť svojim ťažkostiam`,doctor:`Pripraviť prehľad pre lekára`}},condition:{title:`Čo chceš sledovať?`,lead:`Výber slúži len na prispôsobenie obsahu, nejde o diagnózu. Môžeš ho kedykoľvek zmeniť v Profile.`,options:{vestibular_migraine:`Vestibulárna migréna`,migraine:`Migréna`,other_vestibular:`Iné vestibulárne ochorenie`,unsure:`Nie som si istý/istá`}},cycle:{title:`Chceš sledovať menštruačný cyklus?`,lead:`Táto funkcia je voliteľná. Neskôr ju môžeš zapnúť alebo vypnúť v nastaveniach.`,yes:`Áno`,no:`Nie`},medications:{title:`Chceš pridať svoje lieky?`,lead:`Môžeš pridať lieky, ktoré užívaš preventívne alebo pri akútnych ťažkostiach. Tento krok môžeš vynechať a lieky pridať neskôr.`,add:`Pridať lieky`,addAnother:`Pridať ďalší liek`,added:`Pridané lieky`,remove:`Odstrániť liek {name}`,disclaimer:`Aplikácia neodporúča dávkovanie ani nemení tvoju liečbu.`,types:{preventive:`Preventívny`,acute:`Akútny`}},medForm:{title:`Nový liek`,name:`Názov lieku`,namePlaceholder:`Názov z krabičky`,nameRequired:`Zadaj názov lieku.`,type:`Typ lieku`,dose:`Dávka`,dosePlaceholder:`napr. 1 tableta`,frequency:`Frekvencia`,frequencyPlaceholder:`Ako ti ho predpísal lekár`,note:`Poznámka`,submit:`Uložiť liek`,saved:`Liek {name} bol pridaný`,startDate:`Začiatok užívania`,startDateHint:`Pomôže tebe aj lekárovi vidieť, odkedy liek užívaš.`},reminders:{title:`Chceš si nastaviť pripomienku?`,lead:`Každý deň ti v čase, ktorý si zvolíš, pripomenieme, aby si si zaznamenal/a svoje príznaky a to, ako sa cítiš.`,yes:`Áno`,no:`Nie, zatiaľ nie`,time:`Kedy ti ju máme pripomenúť?`,permission:`Telefón ťa potom požiada o povolenie posielať upozornenia. Pripomienku môžeš kedykoľvek vypnúť v profile.`},today:{greeting:`Ahoj`,greetingName:`Ahoj, {name}`,howAreYou:`Ako sa dnes cítiš?`,noEntries:`Dnes zatiaľ nemáš zaznamenané žiadne príznaky.`,addSymptom:`Pridať príznak`,overview:`Dnes`,sleep:`Spánok`,meds:`Lieky`,nothingYet:`Zatiaľ nič`,entriesEmpty:`Zatiaľ tu nič nie je. Príznak pridáš tlačidlom vyššie, epizódu spustíš v strede spodného menu.`,symptomsToday:`Dnes zaznamenané príznaky`,intakeTitle:`Liek`,logIntake:`Zaznamenať liek`,pressure:`Tlak`,steps:`Kroky`,turnOn:`Zapnúť`,connect:`Prepojiť`,mobileOnly:`V mobilnej appke`},episode:{title:`Epizóda`,statusOngoing:`Prebieha`,statusEnded:`Ukončená`,started:`Epizóda bola spustená`,startedAt:`Začiatok`,endedAt:`Koniec`,duration:`Trvanie`,since:`od {time}`,lasting:`trvá {duration}`,detailsLater:`Podrobnosti môžeš doplniť teraz alebo kedykoľvek neskôr. Epizóda zostane uložená, aj keď aplikáciu zavrieš.`,addDetails:`Pridať podrobnosti`,finishLater:`Dokončiť neskôr`,end:`Ukončiť epizódu`,endedToast:`Epizóda bola ukončená`,mistake:`Spustená omylom?`,cancel:`Zrušiť epizódu`,cancelledToast:`Epizóda bola zrušená`,delete:`Vymazať epizódu`,deleteTitle:`Vymazať epizódu?`,deleteText:`Záznam sa natrvalo odstráni z tohto zariadenia.`,deletedToast:`Epizóda bola vymazaná`,notFound:`Táto epizóda už neexistuje.`,linkedSymptoms:`Príznaky zaznamenané počas epizódy`,linkedIntakes:`Lieky užité počas epizódy`,editDetails:`Upraviť podrobnosti`,saveLater:`Uložiť a doplniť neskôr`,savedLater:`Epizóda je uložená. Podrobnosti doplníš kedykoľvek v jej detaile.`,details:`Podrobnosti`},duration:{underMinute:`menej ako minúta`,minutes:`{m} min`,hours:`{h} h`,hoursMinutes:`{h} h {m} min`},nav:{label:`Hlavná navigácia`,today:`Domov`,calendar:`Kalendár`,insights:`Prehľady`,treatment:`Liečba`,profile:`Profil`,startEpisode:`Spustiť epizódu`,stopEpisode:`Zastaviť epizódu`},profile:{title:`Profil`,me:`Môj profil`,name:`Meno`,namePlaceholder:`Nepovinné`,nameHint:`Použijeme ho iba na pozdrav na domovskej obrazovke.`,language:`Jazyk`,tracking:`Sledovanie`,condition:`Čo sledujem`,conditionNone:`Nevybraté`,cycle:`Menštruačný cyklus`,reminders:`Denná pripomienka`,reminderTime:`Čas pripomienky`,display:`Zobrazenie`,privacy:`Súkromie`,deleteAll:`Vymazať všetky dáta`,deleteAllTitle:`Vymazať všetky dáta?`,deleteAllText:`Odstránia sa všetky záznamy, lieky a nastavenia v tomto zariadení. Túto akciu nie je možné vrátiť. Zálohy a exporty, ktoré máš uložené mimo appky, a povolenia v nastaveniach telefónu ostávajú.`,deleteAllConfirm:`Áno, vymazať`,saved:`Uložené`,disclaimer:`Aplikácia slúži na osobné zaznamenávanie a nie je zdravotníckou pomôckou. Neposkytuje diagnózu ani liečbu a nenahrádza konzultáciu s lekárom. Pri náhlych, silných alebo nezvyčajných ťažkostiach vyhľadaj lekársku pomoc alebo volaj 155 či 112.`,integrations:`Prepojenia`,health:`Smart hodinky a zdravotné údaje`,healthHint:`Spánok, kroky a tréningy z Health Connect, aj z tvojich hodiniek.`,healthHintIos:`Spánok, kroky a tréningy z Apple Zdravia, aj z tvojich hodiniek.`,logout:`Odhlásiť sa`,logoutNoPinTitle:`Najprv si nastav PIN`,logoutNoPinText:`Bez PIN-u by sa do appky po odhlásení dostal ktokoľvek s tvojím telefónom. Po nastavení PIN-u ťa hneď odhlásime.`,logoutNoPinConfirm:`Nastaviť PIN`,appearance:`Vzhľad`,themes:{light:`Svetlý`,dark:`Tmavý`,system:`Podľa telefónu`},weatherHint:`Tlak a počasie podľa polohy sa zaznamenávajú každý deň.`,previewPlus:`Vestie+ zapnuté`,previewPlusHint:`Iba v testovacej verzii, bez nákupu. Vypni a uvidíš appku bez predplatného.`,plusActive:`Moje Vestie+`,plusTry:`Vyskúšať Vestie+`,plusHint:`Počasie a tlak, upozornenia na počasie, hľadač súvislostí a ďalšie.`,help:`Pomoc`,reportBug:`Nahlásiť chybu`,reportBugHint:`E-mail s verziou appky a telefónu, bez záznamov z denníka`},bugReport:{title:`Nahlásiť chybu`,open:`Otvorí sa e-mail na {email}. Napíš doň, čo sa stalo a čo si práve robil/a. Pomôže aj snímka obrazovky.`,details:`Pribalíme iba verziu appky, systém a model telefónu ({details}). Záznamy z denníka nie. E-mail pred odoslaním uvidíš a môžeš ho upraviť.`,health:`Prosím, nepíš doň viac údajov o zdraví, než treba.`,confirm:`Otvoriť e-mail`,subject:`{app} - chyba ({version})`,body:`Čo sa stalo:


Kde v appke a čo som práve robil/a:


Deje sa to vždy, alebo iba niekedy:


---
Verzia appky: {version}
Systém: {system}
Telefón: {device}`},symptoms:{dizziness:`Závrat`,vertigo:`Vertigo`,rocking:`Hojdanie / kolísanie`,floating:`Pocit vznášania`,unsteadiness:`Nestabilita / neistota pri chôdzi`,nausea:`Nevoľnosť`,vomiting:`Vracanie`,light_sensitivity:`Citlivosť na svetlo`,sound_sensitivity:`Citlivosť na zvuk`,visual_sensitivity:`Vizuálna citlivosť`,tinnitus:`Tinnitus / pískanie v ušiach`,ear_pressure:`Tlak v ušiach`,headache:`Bolesť hlavy`,brain_fog:`Mozgová hmla`,fatigue:`Únava`,unknown:`Neznámy príznak`},durations:{just_started:`Práve začali`,under_1h:`Menej ako 1 hodinu`,"1_3h":`1-3 hodiny`,"3_6h":`3-6 hodín`,"6_12h":`6-12 hodín`,over_12h:`Viac ako 12 hodín`,ongoing:`Stále pretrvávajú`,moment:`Chvíľu (sekundy až minúty)`},triggers:{poor_sleep:`Nekvalitný / krátky spánok`,stress:`Stres`,skipped_meal:`Vynechané jedlo`,dehydration:`Dehydratácia`,caffeine:`Kofeín`,alcohol:`Alkohol`,exertion:`Fyzická námaha`,illness:`Choroba / infekcia`,visual_stimulation:`Vizuálna stimulácia`,screen_time:`Dlhý čas pred obrazovkou`,weather_change:`Zmena počasia`,menstrual_cycle:`Menštruačný cyklus`,travel:`Cestovanie / pohyb`,unknown:`Vlastný spúšťač`,long_sleep:`Príliš dlhý spánok`,bright_light:`Ostré svetlo / slnečné žiarenie`,strong_smells:`Silné pachy`,neck_pain:`Bolesť alebo napätie krku`,allergy:`Alergia`},effects:{helped:`Pomohlo`,partly:`Čiastočne`,not_helped:`Nepomohlo`,unknown:`Neviem`},intensity:{none:`žiadna`,mild:`mierna`,moderate:`stredná`,severe:`silná`,notSet:`Nezadané`,value:`{value} - {level}`,highest:`najvyššia intenzita {value}`},log:{symptomsTitle:`Aké príznaky zaznamenávaš?`,symptomsLead:`Vyber jeden alebo viac príznakov.`,search:`Hľadať príznak`,noMatch:`Žiadny príznak nezodpovedá hľadaniu. Môžeš pridať vlastný.`,custom:`Vlastný príznak`,customPlaceholder:`Napíš názov príznaku`,customAdd:`Pridať`,continueCount:`Pokračovať ({n})`,intensityTitle:`Aká silná je intenzita?`,intensityLead:`0 = žiadna, 10 = najhoršia. Posuvník začína na 5 - posuň ho podľa toho, ako sa cítiš. Ktorýkoľvek príznak môžeš vynechať.`,clear:`Vynechať`,detailsTitle:`Ako dlho tieto príznaky trvajú?`,detailsLead:`Všetko na tejto obrazovke je nepovinné.`,when:`Kedy začali`,date:`Dátum`,time:`Čas`,note:`Poznámka`,linkEpisode:`Priradiť k prebiehajúcej epizóde`,save:`Uložiť záznam`,saved:`Záznam bol uložený`,whenToday:`Dnes o {time}`,whenOn:`{date} o {time}`,changeTime:`Zmeniť čas`,clearLabel:`Vynechať intenzitu: {name}`,restore:`Zadať intenzitu`},symptomLog:{title:`Príznaky`,duration:`Trvanie`,note:`Poznámka`,episode:`Súčasť epizódy`,edit:`Upraviť záznam`,delete:`Vymazať záznam`,deleteTitle:`Vymazať záznam?`,deleteText:`Záznam sa natrvalo odstráni z tohto zariadenia.`,deletedToast:`Záznam bol vymazaný`,notFound:`Tento záznam už neexistuje.`},treatment:{title:`Liečba`,lead:`Tvoje lieky, ich užívanie a či ti podľa teba pomohli.`,preventive:`Preventívne`,acute:`Akútne`,add:`Pridať liek`,empty:`Zatiaľ nemáš pridané žiadne lieky.`,noneOfType:`Žiadne lieky v tejto skupine.`,lastTaken:`Naposledy {when}`,neverTaken:`Zatiaľ bez záznamu užitia`,disclaimer:`Aplikácia nepredpisuje lieky ani nenavrhuje zmenu dávkovania. O liečbe sa rozhoduj so svojím lekárom.`,type:`Typ`,dose:`Dávka`,frequency:`Frekvencia`,note:`Poznámka`,logIntake:`Zaznamenať užitie`,history:`História užitia`,historyEmpty:`Zatiaľ tu nie je žiadne užitie.`,taken:`Užité`,effectSummary:`Účinok podľa teba`,edit:`Upraviť liek`,delete:`Odstrániť liek`,deleteTitle:`Odstrániť liek?`,deleteText:`Odstráni sa liek aj celá história jeho užitia.`,deletedToast:`Liek bol odstránený`,notFound:`Tento liek už neexistuje.`,inEpisode:`počas epizódy`,effectMissing:`účinok nezadaný`,showAll:`Zobraziť celú históriu ({n})`,hint:`Klikni na liek a zaznamenáš jeho užitie aj to, či ti podľa teba pomohol.`},intake:{title:`Užitie lieku`,editTitle:`Upraviť užitie`,date:`Dátum`,time:`Čas`,dose:`Dávka`,effect:`Pomohlo to?`,effectHint:`Ak ešte nevieš, doplň to neskôr.`,note:`Poznámka`,save:`Uložiť užitie`,saved:`Užitie bolo uložené`,delete:`Vymazať užitie`,deleteTitle:`Vymazať užitie?`,deleteText:`Záznam o užití sa natrvalo odstráni.`,deletedToast:`Užitie bolo vymazané`,notFound:`Tento záznam už neexistuje.`},calendar:{title:`Kalendár`,prev:`Predchádzajúci mesiac`,next:`Nasledujúci mesiac`,backToday:`Dnes`,legend:`Vysvetlivky`,legendPeriod:`Menštruácia`,dayEmpty:`V tento deň nemáš žiadne záznamy.`,addSymptom:`Pridať príznak`,periodMark:`Zaznamenať menštruáciu v tento deň`,summaryEntries:`počet záznamov {n}`,summaryPeriod:`menštruácia`,summaryNone:`bez záznamov`,selected:`vybraný deň`,today:`dnes`,legendEpisode:`Deň s epizódou`,legendSymptoms:`Zaznamenané príznaky`,summaryEpisode:`epizóda`},insights:{title:`Prehľady`,periodLabel:`Obdobie`,empty:`Prehľad sa skladá z tvojich záznamov. Keď budeš mať zaznamenané príznaky z viacerých dní, uvidíš tu, čo sa opakuje.`,overview:`Súhrn`,symptomDays:`Dni s príznakmi`,episodes:`Epizódy`,avgIntensity:`Priemerná intenzita`,avgDuration:`Priemerné trvanie epizódy`,noValue:`nezadané`,topSymptoms:`Najčastejšie príznaky`,topSymptomsLead:`Počet záznamov, v ktorých sa príznak objavil.`,topTriggers:`Najčastejšie možné spúšťače`,triggersEmpty:`Zatiaľ tu nie sú žiadne možné spúšťače. Pribudnú s podrobnosťami epizódy.`,meds:`Lieky`,medsEmpty:`V tomto období nie je zaznamenané žiadne užitie lieku.`,interpretation:`Zaznamenaná súvislosť nie je dôkazom príčiny. Prehľad počíta iba so zadanými údajmi.`,report:`Vytvoriť report pre lekára`},report:{title:`Report pre lekára`,lead:`Vyber obdobie. Report zhrnie tvoje záznamy do prehľadu, ktorý môžeš ukázať lekárovi.`,custom:`Vlastné obdobie`,from:`Od`,to:`Do`,create:`Vytvoriť report`,invalidRange:`Dátum „Od“ musí byť skôr alebo v ten istý deň ako „Do“.`,docTitle:`Zaznamenané príznaky a liečba`,period:`Obdobie`,created:`Vytvorené`,disclaimer:`Údaje zaznamenal používateľ v aplikácii Vestie. Aplikácia nie je zdravotnícka pomôcka. Nejde o diagnózu, lekársky záznam ani odporúčanie liečby.`,fewData:`V tomto období je zaznamenaných málo údajov, prehľad nemusí byť reprezentatívny.`,summary:`Súhrn`,symptoms:`Najčastejšie príznaky`,triggers:`Zaznamenané možné spúšťače`,meds:`Lieky a účinok podľa používateľa`,sleep:`Spánok`,sleepNone:`V tomto období nebol zaznamenaný spánok.`,cycle:`Menštruačný cyklus`,cycleDays:`Zaznamenané dni menštruácie`,notes:`Poznámky`,timeline:`Časová os`,colDate:`Dátum a čas`,colEntry:`Záznam`,colDetail:`Podrobnosti`,none:`Bez záznamov.`,print:`Uložiť ako PDF`,printHint:`V okne tlače zvoľ „Uložiť ako PDF“.`,sleepQuality:`Kvalita spánku`,plusHint:`S Vestie+ pribudne v reporte tlak pri epizódach, možné súvislosti a aktivita.`,weather:`Počasie a tlak pri epizódach`,weatherSummary:`Epizódy v dňoch s poklesom tlaku o 6 hPa a viac: {drops} z {total}.`,patterns:`Možné súvislosti podľa záznamov`,patternsOther:`inak {a} z {b}`,patternsNote:`Počet ťažších dní po dni s daným faktorom. Ide o možné súvislosti zo záznamov používateľa za posledný rok, nie o dôkaz príčiny.`,activity:`Aktivita`,avgSteps:`Priemerný počet krokov za deň`,workoutDays:`Dni s tréningom`,workoutDaysValue:`{a} z {b}`,workoutTypes:`Najčastejšie tréningy`},sleep:{title:`Spánok`,formTitle:`Ako sa ti spalo?`,lead:`Zaznamenaj dĺžku spánku. Kvalitu a poznámku môžeš vynechať.`,date:`Deň prebudenia`,duration:`Dĺžka spánku`,hours:`Hodiny`,minutes:`Minúty`,durationRequired:`Zadaj dĺžku spánku.`,quality:`Kvalita spánku`,qualities:{good:`Dobrá`,fair:`Priemerná`,poor:`Zlá`},note:`Poznámka`,save:`Uložiť spánok`,saved:`Spánok bol uložený`,add:`Zaznamenať spánok`,entry:`Spánok {duration}`,delete:`Vymazať záznam spánku`,deleteTitle:`Vymazať záznam spánku?`,deleteText:`Záznam sa natrvalo odstráni z tohto zariadenia.`,deletedToast:`Záznam spánku bol vymazaný`,avg:`Priemerný spánok`,nights:`Zaznamenané noci`},consent:{title:`Tvoje záznamy zostávajú v tvojom telefóne`,lead:`Skôr než začneš, pozri sa, ako s tvojimi údajmi zaobchádzame.`,updatedLead:`Zásady ochrany súkromia sa zmenili. Prečítaj si ich a potvrď súhlas znova, potom môžeš appku používať ďalej.`,factDevice:`Appka ukladá záznamy o zdraví iba do tohto telefónu.`,factNoServer:`Appka nemá účet na internete, záznamy o zdraví nikam neodosiela a nemá reklamy ani vlastnú analytiku.`,factPin:`Prihlasovať sa budeš PIN kódom. Kým je PIN zapnutý, údaje sú v telefóne zašifrované.`,factControl:`Údaje môžeš kedykoľvek exportovať do súboru alebo natrvalo vymazať.`,health:`Súhlasím, aby IronPhysique s. r. o. ako prevádzkovateľ appky Vestie spracúvala v tomto telefóne údaje o mojom zdraví, ktoré do appky zapíšem alebo si nechám načítať (príznaky, epizódy, lieky, spánok, prípadne menštruačný cyklus), na účely môjho osobného sledovania. Súhlas môžem kedykoľvek odvolať v Profile, údaje sa tým vymažú.`,age:`Mám aspoň 16 rokov.`,policyLink:`Prečítať zásady ochrany súkromia`,termsNote:`Používaním appky prijímaš {terms}.`,termsLink:`podmienky používania`,submit:`Súhlasím a pokračujem`,decline:`Nesúhlasím`,declineTitle:`Bez súhlasu appka nemôže pokračovať`,declineText:`Tvoje záznamy ostávajú v telefóne. Môžeš si ich exportovať do súboru alebo ich natrvalo vymazať. Kým nesúhlasíš, appka ich iba uchováva a ďalej s nimi nepracuje.`,factNotMedical:`Vestie je osobný denník, nie zdravotnícka pomôcka. Nediagnostikuje, nelieči a nenahrádza lekára. Pri náhlych, silných alebo nezvyčajných ťažkostiach vyhľadaj lekársku pomoc alebo volaj 155 či 112.`},privacyPolicy:JSON.parse(`{"title":"Zásady ochrany súkromia","version":"Verzia {version}","controllerTitle":"Kto je prevádzkovateľ","controllerText":"Prevádzkovateľom je IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, IČO 47321547. Kontakt pre otázky o osobných údajoch: support@vestibularnamigrena.sk, tel. +421 902 811 486.","dataTitle":"Aké údaje appka spracúva","dataText":"To, čo do nej zadáš: čo chceš sledovať (napríklad vestibulárnu migrénu), príznaky a ich intenzitu, epizódy a ich možné spúšťače, lieky a to, ako hodnotíš ich účinok, spánok, poznámky, voliteľne menštruačný cyklus a meno na pozdrav. S Vestie+ aj počasie a tlak vzduchu podľa približnej polohy a údaje zo zdravotných appiek, ak si to zapneš. Appka si v telefóne ukladá aj nastavenia, záznam o tvojom súhlase (čas a verzia zásad), stav predplatného s číslom objednávky a pri zapnutom počasí poslednú zaokrúhlenú polohu. Ide o údaje o zdraví, preto ich chránime osobitne.","storageTitle":"Kde sú tvoje údaje","storageText":"Záznamy z appky sú iba v tomto telefóne. Appka nemá server ani účet na internete, záznamy o zdraví nikam neodosiela a nemá reklamy ani vlastnú analytiku. K záznamom v appke prevádzkovateľ nemá prístup. Mimo telefónu sa dostanú iba vtedy, keď to urobíš ty (export, záloha, report) alebo pri zálohe a prenose celého telefónu, ako opisuje časť Zálohovanie. Google Play môže podľa nastavení tvojho telefónu zbierať súhrnné údaje o pádoch appky. Z nich nevieme zistiť, o koho ide.","purposeTitle":"Na čo slúžia","purposeText":"Na tvoje osobné sledovanie ťažkostí a na prehľad alebo report, ktorý môžeš ukázať lekárovi. Report sa vytvorí v telefóne a ty rozhodneš, komu ho dáš. Appka v telefóne ukazuje možné súvislosti v tvojich záznamoch, ale nerobí o tebe žiadne automatizované rozhodnutia s právnymi ani podobne závažnými účinkami.","legalTitle":"Na akom základe","legalText":"Záznamy v appke vrátane údajov o zdraví spracúvame na základe tvojho výslovného súhlasu (čl. 6 ods. 1 písm. a) a čl. 9 ods. 2 písm. a) GDPR). Platí to aj pre spánok, kroky a tréningy, ktoré si necháš načítať z Apple Zdravia alebo Health Connect. Súhlas môžeš kedykoľvek odvolať v Profile, údaje sa tým vymažú. Odvolanie nemá vplyv na zákonnosť spracúvania pred ním. Polohu na počasie appka posiela na základe tvojho súhlasu, ktorý dáš zapnutím funkcie a odvoláš jej vypnutím (čl. 6 ods. 1 písm. a) GDPR). Údaje o predplatnom Vestie+ (číslo objednávky, plán, dátumy) spracúvame, aby sme splnili zmluvu s tebou (čl. 6 ods. 1 písm. b) GDPR), a účtovné doklady preto, lebo nám to ukladá zákon (čl. 6 ods. 1 písm. c) GDPR). Na e-maily odpovedáme na základe oprávneného záujmu vybaviť tvoju otázku (čl. 6 ods. 1 písm. f) GDPR). Oznámenie o odstúpení od zmluvy a reklamácie vybavujeme, lebo nám to ukladá zákon (čl. 6 ods. 1 písm. c) GDPR), a po vybavení ich uchovávame na základe oprávneného záujmu brániť sa v prípadnom spore (čl. 6 ods. 1 písm. f) GDPR). Ak nám v e-maile sám/sama napíšeš niečo o svojom zdraví a na vybavenie to potrebujeme, opýtame sa ťa na výslovný súhlas (čl. 9 ods. 2 písm. a) GDPR). Pri reklamácii alebo odstúpení od zmluvy ich spracúvame aj na preukazovanie, uplatňovanie alebo obhajovanie právnych nárokov (čl. 9 ods. 2 písm. f) GDPR).","rightsTitle":"Tvoje práva","rightsText":"Máš právo na prístup k údajom, ich opravu a vymazanie, obmedzenie spracúvania, prenosnosť, právo namietať a právo kedykoľvek odvolať súhlas. Záznamy sú iba v tvojom telefóne a my k nim nemáme prístup, preto väčšinu práv uplatníš priamo v appke: údaje si pozrieš, upravíš, exportuješ do súboru alebo natrvalo vymažeš (Profil → Súkromie). S ostatným, napríklad s e-mailmi, ktoré si nám poslal/a, ti pomôžeme na support@vestibularnamigrena.sk. Máš aj právo podať sťažnosť na Úrad na ochranu osobných údajov Slovenskej republiky (dataprotection.gov.sk) alebo na dozorný úrad v krajine EÚ, kde žiješ.","securityTitle":"Zabezpečenie","securityText":"Pri prvom spustení si nastavíš 6-miestny PIN. Kým je PIN zapnutý, záznamy sú v telefóne uložené zašifrované (AES-256) a appka ich bez PIN-u neotvorí. V Androide je šifrovanie navyše naviazané na kľúč uložený v zabezpečenej časti telefónu (Android Keystore), ktorý sa z telefónu nedá skopírovať. Kópia údajov sa preto mimo tvojho telefónu nedá otvoriť ani skúšaním PIN-ov. Ak PIN v Profile vypneš, v Androide ostanú záznamy zašifrované kľúčom telefónu, no appku otvorí ktokoľvek s tvojím odomknutým telefónom. Na iPhone sú záznamy bez PIN-u uložené nezašifrované. Žiadne zabezpečenie nie je stopercentné, preto si zvoľ PIN, ktorý sa nedá ľahko uhádnuť, a telefón maj chránený aj zámkou obrazovky. Čitateľný export z Profilu zašifrovaný nie je, zašifrovaná je iba záloha chránená heslom. Ak PIN zabudneš, údaje nie je možné obnoviť.","backupTitle":"Zálohovanie","backupText":"Údaje sú iba v telefóne a appka nemá server. V Androide sa nezálohujú na Google Disk a pri nastavovaní nového telefónu sa neprenesú: sú zašifrované kľúčom, ktorý sa z telefónu nedá skopírovať, takže by sa v novom telefóne aj tak neotvorili. Na iPhone sú súčasťou zálohy celého telefónu v iCloude alebo v počítači, ak ju máš zapnutú. V Profile si môžeš vytvoriť zálohu chránenú heslom, uložiť ju, kam chceš, a v novom telefóne ju obnoviť. Heslo k zálohe nepoznáme, preto ho nevieme ani obnoviť. Pred výmenou telefónu si vytvor zálohu. Bez nej sa pri strate či výmene telefónu údaje stratia.","ageTitle":"Vek","ageText":"Appka je určená pre ľudí od 16 rokov.","changesTitle":"Zmeny zásad","changesText":"O zmenách týchto zásad ťa upozorníme priamo v appke. Pri podstatnej zmene ťa požiadame o nový súhlas. Staršie znenia ti na požiadanie pošleme.","weatherTitle":"Počasie a tlak (Vestie+)","weatherText":"Ak si túto funkciu zapneš, appka pri aktualizácii počasia (pri otvorení appky, najviac raz za 3 hodiny, alebo keď o ňu požiadaš) pošle poskytovateľovi počasia polohu zaokrúhlenú na približne 10 km, aby získala skutočné počasie a tlak vzduchu. Poskytovateľom je OpenWeather Ltd., 30 St Mary Axe, Londýn, Spojené kráľovstvo. Pre Spojené kráľovstvo má EÚ rozhodnutie o primeranej ochrane osobných údajov. Poskytovateľ pritom, ako pri každej požiadavke na internet, technicky vidí aj tvoju IP adresu a technické údaje, ktoré telefón k požiadavke pripojí: model telefónu, verziu systému a prehliadača, jazyk a názov appky. Podľa svojich zásad ochrany súkromia (openweather.co.uk/privacy-policy) IP adresu ani polohu z týchto požiadaviek neukladá. Žiadne tvoje záznamy sa neodosielajú. Poslednú zaokrúhlenú polohu si appka pamätá v telefóne, kým funkciu nevypneš alebo kým neskončí Vestie+. Funkciu môžeš kedykoľvek vypnúť.","healthTitle":"Prepojenie s aplikáciami zdravia (Vestie+)","healthText":"Ak prepojíš Apple Zdravie alebo Health Connect, appka z nich iba číta vybrané údaje do tohto telefónu: spánok (čas zaspatia, prebudenia a dĺžku), kroky po dňoch a tréningy (iba druh, čas a trvanie). Pri prepojení načíta aj posledných 90 dní. Nič do nich nezapisuje a nikam ich neodosiela. Tieto údaje nepoužívame na reklamu, nepredávame ich a nikomu ich neposkytujeme. Prepojenie môžeš kedykoľvek zrušiť. To, čo sa už načítalo, ostane v tvojich záznamoch, kým to nevymažeš, a povolenie odoberieš v nastaveniach telefónu.","purchasesTitle":"Predplatné","purchasesText":"Platbu za Vestie+ vybavuje Google Play alebo Apple ako samostatný prevádzkovateľ podľa svojich podmienok a zásad a môže pri tom údaje spracúvať aj mimo EÚ. Tvoje platobné údaje nevidíme. Appka sa od obchodu dozvie, či je predplatné aktívne, kedy sa začalo a číslo objednávky (GPA.), a uloží si to v telefóne. My vidíme v účte vývojára v Google Play údaje o objednávke, ktoré nám sprístupní obchod (najmä číslo objednávky, dátum, sumu a krajinu), nie záznamy z appky. Používame ich na vrátenie peňazí a na účtovníctvo. Účtovné doklady uchovávame 10 rokov, ako ukladá zákon o účtovníctve, a vidí ich náš účtovník. Knižnica Google Play, cez ktorú appka predplatné kupuje a overuje, pošle pri tom Googlu aj technické údaje o tom, či nákup a spojenie fungujú (diagnostika). Appka ju zapne iba pri ponuke Vestie+, nákupe, obnovení nákupu a overení predplatného. Nie je v nich nič o tvojom zdraví.","linksTitle":"Odkazy na web a komunitu","linksText":"Appka obsahuje odkazy na web vestibularnamigrena.sk a na komunitu na Facebooku, Instagrame a Discorde. Nič im neodosiela. Keď odkaz otvoríš, opustíš appku a platia pravidlá a zásady danej služby.","retentionTitle":"Ako dlho","retentionText":"Záznamy sú v telefóne, kým ich nevymažeš, neodvoláš súhlas alebo neodinštaluješ appku. Zálohu a exporty máš u seba ty a sám/sama rozhoduješ, kedy ich zmažeš. Číslo objednávky si appka pamätá, kým je predplatné aktívne. Lehoty pre e-maily sú v časti Keď nám napíšeš a pre účtovné doklady v časti Predplatné.","contactTitle":"Keď nám napíšeš","contactText":"Ak napíšeš na support@vestibularnamigrena.sk, spracúvame tvoju e-mailovú adresu a obsah správy iba na to, aby sme ti odpovedali. Bežnú správu vymažeme najneskôr 1 rok po vybavení. Oznámenie o odstúpení a reklamáciu (meno, číslo objednávky, e-mail) uchovávame 3 roky, kým sa z nich dajú uplatniť nároky. Formulár na odstúpenie na našom webe (vestibularnamigrena.sk/vestie/odstupenie) pošle meno, e-mail a číslo objednávky e-mailom nám a potvrdenie tebe. Do databázy nič neukladá. Na ochranu pred zneužitím si server najviac hodinu pamätá odtlačok IP adresy, z ktorého sa adresa nedá zistiť. E-maily sú uložené u poskytovateľa našej e-mailovej schránky a webu na Slovensku, ktorý ich pre nás spracúva ako sprostredkovateľ. Pri vrátení peňazí použijeme číslo objednávky v Google Play. Do správy prosím nepíš viac údajov o zdraví, než treba. Ak ich napíšeš, použijeme ich iba na odpoveď tebe.","requiredTitle":"Musíš údaje poskytnúť?","requiredText":"Nie, zákon ani zmluva ti to neukladajú. Bez súhlasu so spracúvaním údajov o zdraví však appka nemôže fungovať, lebo denník bez nich nevznikne. Všetko ostatné je dobrovoľné: meno, menštruačný cyklus, počasie podľa polohy aj prepojenie so zdravotnými appkami môžeš vynechať a appka funguje ďalej. Pri odstúpení od zmluvy alebo reklamácii potrebujeme tvoje meno a e-mail, a ak ho vieš, aj číslo objednávky, inak ich nevieme vybaviť."}`),terms:JSON.parse(`{"title":"Podmienky používania","version":"Verzia {version}","providerTitle":"Kto appku poskytuje","providerText":"Appku Vestie a predplatné Vestie+ poskytuje IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, IČO 47321547, DIČ 2023812813, IČ DPH SK2023812813 (registrácia podľa § 7a zákona o DPH, nie sme platiteľ DPH), zapísaná v Obchodnom registri Mestského súdu Bratislava III, oddiel Sro, vložka č. 90506/B. Kontakt: support@vestibularnamigrena.sk, tel. +421 902 811 486.\\nTieto podmienky upravujú používanie appky a predplatného Vestie+. Ako zaobchádzame s tvojimi údajmi, opisujú samostatné Zásady ochrany súkromia.","appTitle":"Čo appka je","appText":"Vestie je osobný denník. Zapisuješ si doň príznaky, epizódy, lieky, spánok a ďalšie údaje a appka z nich ukazuje prehľady, možné súvislosti a report, ktorý môžeš ukázať lekárovi. Základná verzia je zadarmo. Appka je určená pre ľudí od 16 rokov. Vestie+ si môže predplatiť plnoletý človek alebo neplnoletý so súhlasom zákonného zástupcu.","healthTitle":"Appka nie je zdravotnícka pomôcka","healthText":"Appka nediagnostikuje, nelieči, neodporúča lieky ani ich dávkovanie a nenahrádza lekára. Možné súvislosti vychádzajú iba z tvojich záznamov, nie z lekárskeho posúdenia, a môžu byť náhodné. Upozornenia na počasie vychádzajú iba z predpovede počasia a zo zmien, ktoré máš v appke zvolené. Nehovoria nič o tvojom zdraví. O liečbe sa vždy raď s lekárom. Pri náhlych, silných alebo nezvyčajných ťažkostiach vyhľadaj lekársku pomoc alebo volaj 155 či 112.","useTitle":"Ako môžeš appku používať","useText":"Appku môžeš používať pre svoju osobnú potrebu. Appka, jej texty a ilustrácie aj značky Vestie a Vestibulárna migréna sú chránené. Patria ich majiteľom a my ich používame s ich súhlasom. Nesmieš ich kopírovať, upravovať ani šíriť ďalej bez povolenia, okrem prípadov, ktoré dovoľuje zákon. Nesmieš obchádzať predplatné ani zasahovať do fungovania appky.","plusTitle":"Čo obsahuje Vestie+","plusText":"Vestie+ pridáva k bezplatnej verzii počasie a tlak vzduchu podľa približnej polohy, upozornenia na počasie, hľadač súvislostí, pokročilé štatistiky, prepojenie s aplikáciami zdravia (spánok, kroky a tréningy) a rozšírený report pre lekára. Aktuálny rozsah je opísaný v ponuke Vestie+ v appke. Funkcie, ktoré potrebujú internet alebo iné appky, fungujú iba vtedy, keď sú dostupné (pozri Služby iných poskytovateľov).\\nVestie+ funguje v telefónoch s Androidom 8.0 alebo novším. Počasie a tlak vzduchu potrebujú pripojenie na internet a povolenie približnej polohy, prepojenie so zdravím appku Health Connect. Appka nemá technickú ochranu proti kopírovaniu.","paymentTitle":"Cena, platba a obnovovanie","paymentText":"Vestie+ si predplácaš na mesiac alebo na rok. Cenu vrátane DPH vidíš v appke a v obchode ešte pred nákupom. Platbu vybavuje Google Play (na iPhone App Store) podľa svojich podmienok, tvoje platobné údaje nevidíme.\\nZmluva sa uzatvára na zvolené obdobie a na jeho konci sa predplatné samo obnoví o ďalšie rovnaké obdobie a znova zaplatí, kým ho nezrušíš. Cenu môžeme zmeniť. O zvýšení sa dozvieš vopred a nová cena sa ťa týka až vtedy, keď ju v Google Play (na iPhone v App Store) odsúhlasíš. Ak ju neodsúhlasíš, predplatné sa na konci aktuálneho obdobia skončí a nič ďalšie nezaplatíš. Ak sa platba nepodarí, obchod môže predplatné po opakovaných pokusoch ukončiť.\\nAk ponuka obsahuje skúšobnú dobu zadarmo, prvá platba prebehne až po jej skončení. Ak predplatné počas skúšobnej doby zrušíš, nezaplatíš nič. Skúšobnú dobu ponúka obchod iba raz na jeden účet, spolu pre oba plány. Promo kód môže dať skúšobnú dobu inej dĺžky, a to aj tomu, kto ju už mal. Platí dĺžka, ktorú ti Google Play ukáže pred potvrdením, a po jej skončení sa predplatné obnovuje a platí rovnako.","contractTitle":"Uzavretie zmluvy a jazyk","contractText":"Zmluvu o Vestie+ uzavrieš v nákupnom okne Google Play, keď potvrdíš predplatné. Pri promo kóde uplatnenom v Obchode Play ju uzavrieš potvrdením tam a potvrdenie od appky dostaneš po návrate do nej. Pred potvrdením môžeš plán zmeniť alebo nákup zrušiť. Potvrdenie objednávky ti pošle Google Play e-mailom. Hneď po nákupe ti appka ukáže potvrdenie s hlavnými podmienkami a lehotou na odstúpenie, ktoré si môžeš uložiť do súboru. Nájdeš ho aj neskôr cez Vestie+ → Potvrdenie predplatného. Tieto podmienky sú vždy v appke aj na webe vestibularnamigrena.sk/vestie/podmienky.\\nZmluvu uzatváraš v slovenčine, češtine alebo angličtine podľa jazyka appky a rozhodujúce je znenie v tomto jazyku.","cancelTitle":"Zrušenie predplatného","cancelText":"Predplatné zrušíš kedykoľvek v nastaveniach predplatných v obchode. Z appky sa tam dostaneš cez Vestie+ → Spravovať v Google Play. Odinštalovaním appky ani vymazaním údajov sa predplatné nezruší.\\nPo zrušení ti Vestie+ ostane do konca zaplateného obdobia alebo skúšobnej doby a ďalšia platba už neprebehne. Potom sa appka vráti do bezplatnej verzie a všetky tvoje záznamy ostanú v telefóne.","withdrawalTitle":"Odstúpenie od zmluvy a vrátenie peňazí","withdrawalText":"Ako spotrebiteľ môžeš od zmluvy o Vestie+ odstúpiť bez uvedenia dôvodu do 14 dní od jej uzavretia, teda od začiatku predplatného. Ak predplatné začína skúšobnou dobou, lehota zahŕňa aj ju: pri 7-dňovej skúšobnej dobe ti po prvej platbe ostáva ešte najmenej 7 dní. Pri dlhšej skúšobnej dobe z promo kódu môže lehota uplynúť ešte počas nej, predplatné však môžeš do konca skúšobnej doby kedykoľvek bezplatne zrušiť. Odstúpiť môžeš formulárom na vestibularnamigrena.sk/vestie/odstupenie, ktorý otvoríš aj z appky cez Vestie+ → Odstúpiť od zmluvy tu. Vyplníš meno a e-mail (číslo objednávky z potvrdenia od Google Play, ktoré sa začína GPA., iba ak ho vieš) a potvrdíš tlačidlom „Potvrdiť odstúpenie od zmluvy“. Oznámenie sa odošle hneď a na tvoj e-mail príde potvrdenie s jeho textom, dátumom a časom. Formulár funguje bez prihlásenia, aj keď appku už nemáš. Odstúpiť môžeš aj správou na support@vestibularnamigrena.sk alebo vzorovým formulárom nižšie; aj vtedy ti doručenie bezodkladne potvrdíme e-mailom. Lehota je dodržaná, ak oznámenie odošleš najneskôr v jej posledný deň. Ak odstúpiš počas skúšobnej doby, predplatné zrušíme a nič nezaplatíš. Ak už prebehla platba, vrátime ti celú sumu cez Google Play na rovnaký spôsob platby, najneskôr do 14 dní od doručenia tvojho oznámenia. Vestie+ môžeš používať hneď a aj tak dostaneš späť celú sumu, za dni používania nič nestrhávame. Vestie+ sa po odstúpení vypne.\\nPo uplynutí 14 dní sa za začaté obdobie peniaze nevracajú. Automatické obnovenie predplatného nie je nová zmluva, preto pri ňom nová lehota nevzniká. Výnimkou sú iba prípady podľa častí Zmeny appky a podmienok a Reklamácie a spory. Nezávisle od toho môže Google Play podľa svojich pravidiel vrátiť peniaze aj sám, napríklad pri žiadosti krátko po platbe.","formTitle":"Vzorový formulár na odstúpenie od zmluvy","formText":"Vyplň a pošli tento formulár iba vtedy, ak chceš od zmluvy odstúpiť.\\nKomu: IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, support@vestibularnamigrena.sk\\nTýmto oznamujem, že odstupujem od zmluvy o poskytnutí tejto služby: predplatné Vestie+\\nDátum objednania:\\nČíslo objednávky (GPA.):\\nMeno a priezvisko:\\nAdresa:\\nPodpis (iba ak sa formulár podáva v listinnej podobe):\\nDátum:","dataTitle":"Tvoje záznamy","dataText":"Tvoje záznamy sú iba v tvojom telefóne. Nemáme k nim prístup, preto ich nevieme obnoviť, preniesť ani vrátiť. O zálohu sa staráš ty (Profil → Záloha údajov). Ak zabudneš PIN alebo heslo k zálohe, údaje sa obnoviť nedajú.","servicesTitle":"Služby iných poskytovateľov","servicesText":"Počasie a tlak poskytuje OpenWeather, spánok, kroky a tréningy číta appka z Health Connect alebo Apple Zdravia a platby vybavuje Google Play alebo App Store. Ich dostupnosť ani presnosť neovplyvníme a predpoveď počasia sa môže mýliť. Keď služba nie je dostupná, appka ukáže posledné skutočné údaje s časom, odkedy sú, alebo povie, že údaje nemá. Odkazy na web a komunitu (Facebook, Instagram, Discord) vedú mimo appky, kde platia pravidlá danej služby.","liabilityTitle":"Zodpovednosť","liabilityText":"Appku pripravujeme starostlivo, no nevieme zaručiť, že bude vždy bez chýb a bez prerušenia. Ak Vestie+ nefunguje, ako má, máš práva podľa časti Reklamácie a spory. Za škodu zodpovedáme podľa zákona, nie však za stratu údajov, ktorú sme nespôsobili, napríklad pri strate telefónu bez zálohy. Appka nenahrádza lekára, preto rozhodnutia o liečbe vždy konzultuj s ním. Týmto nie sú dotknuté tvoje zákonné práva spotrebiteľa ani zodpovednosť za škodu spôsobenú úmyselne alebo na zdraví.","changesTitle":"Zmeny appky a podmienok","changesText":"Appku môžeme meniť a vylepšovať, ak je na to dôvod, napríklad bezpečnosť, zmena zákona, zmena služby iného poskytovateľa alebo lepšie fungovanie appky. Za zmenu nič nedoplácaš. Ak by zmena tvoj prístup k Vestie+ alebo jeho používanie viac než málo zhoršila alebo ak by sme Vestie+ ukončili, upozorníme ťa v appke vopred. Do 30 dní od upozornenia alebo od zmeny, podľa toho, čo nastane neskôr, môžeš zmluvu bezplatne ukončiť a vrátime ti peniaze za nevyužitú časť zaplateného obdobia. O zmenách týchto podmienok ťa upozorníme v appke. Ak s nimi nesúhlasíš, môžeš predplatné zrušiť a do konca zaplateného obdobia pre teba platia pôvodné podmienky.","complaintsTitle":"Reklamácie a spory","complaintsText":"Ak Vestie+ nefunguje, ako má, napíš na support@vestibularnamigrena.sk, čo sa deje. Prijatie reklamácie ti potvrdíme e-mailom, chybu odstránime bez zbytočného odkladu a reklamáciu vybavíme najneskôr do 30 dní. Výsledok ti pošleme e-mailom, a ak reklamáciu zamietneme, napíšeme aj dôvod. Ak chybu v primeranom čase neodstránime alebo je taká závažná, že nemožno čakať, máš nárok na primeranú zľavu alebo môžeš zmluvu ukončiť. Pri ukončení ti vrátime peniaze za obdobie, keď Vestie+ nefungovalo, aj za nevyužitú časť zaplateného obdobia, najneskôr do 14 dní od doručenia tvojho oznámenia. Práva z vád máš po celý čas, kým ti Vestie+ poskytujeme.\\nAktualizácie potrebné na to, aby Vestie+ fungovalo v súlade so zmluvou, sprístupníme v obchode. Ak si ich napriek upozorneniu nenainštaluješ, nezodpovedáme za chybu, ktorú by aktualizácia odstránila.\\nAk nie si spokojný/spokojná s vybavením alebo si myslíš, že sme porušili tvoje práva, môžeš nás na support@vestibularnamigrena.sk požiadať o nápravu. Ak tvoju žiadosť zamietneme alebo na ňu do 30 dní neodpovieme, môžeš podať návrh na alternatívne riešenie sporu Slovenskej obchodnej inšpekcii (soi.sk) alebo inému subjektu zo zoznamu Ministerstva hospodárstva SR (mhsr.sk). Dozor nad ochranou spotrebiteľa vykonáva Slovenská obchodná inšpekcia.","lawTitle":"Rozhodné právo","lawText":"Tieto podmienky sa riadia právom Slovenskej republiky. Ak žiješ v inej krajine Európskej únie, ostáva ti aj ochrana, ktorú ti dávajú záväzné predpisy tvojej krajiny."}`),dataDeletion:{title:`Vymazanie údajov`,version:`Verzia {version}`,appTitle:`Čoho sa to týka`,appText:`Vestie je denník pri vestibulárnej migréne a závratoch. Vydáva ho IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava. Appka nemá účet ani prihlásenie. Tvoje záznamy sú iba v tvojom telefóne a my k nim nemáme prístup, preto ich vymažeš priamo v appke.`,inAppTitle:`Vymazanie záznamov v appke`,inAppText:`1. Otvor Vestie a ťukni na ikonu profilu vpravo hore.
2. V časti Súkromie ťukni na Vymazať všetky dáta a potvrď.
Natrvalo sa vymažú všetky záznamy, nastavenia aj PIN v tomto telefóne. Rovnako to urobí Odvolať súhlas v tej istej časti alebo odinštalovanie appky. Zálohy a exporty, ktoré si uložil/a mimo appky, zmaž tam, kde sú uložené.`,emailTitle:`Vymazanie údajov, ktoré máme my`,emailText:`Ak si nám písal/a, napíš na support@vestibularnamigrena.sk, že chceš vymazať svoje údaje. Vymažeme tvoje e-maily a ostatné údaje o tebe, ktoré nemusíme uchovávať, a do jedného mesiaca ti to potvrdíme. Približnú polohu na počasie posiela appka priamo poskytovateľovi počasia OpenWeather, my ju nedostávame. Technické údaje o nákupe (diagnostiku) spracúva Google.`,keptTitle:`Čo uchovávame aj po žiadosti`,keptText:`Oznámenie o odstúpení od zmluvy a reklamáciu (meno, číslo objednávky, e-mail) uchovávame 3 roky, kým sa z nich dajú uplatniť nároky. Účtovné doklady k predplatnému Vestie+ uchovávame 10 rokov, ako ukladá zákon o účtovníctve. Potom ich vymažeme. Predplatné zrušíš a históriu nákupov spravuješ v Google Play.`,moreTitle:`Viac informácií`,moreText:`Podrobnosti sú v zásadách ochrany súkromia: https://www.vestibularnamigrena.sk/vestie/zasady/`},profileSetup:{title:`Vytvor si profil`,lead:`Profil existuje iba v tomto telefóne - bez e-mailu a hesla na internete. Prihlasovať sa budeš PIN kódom.`,pinTitle:`Prihlasovací PIN`,pinText:`V ďalšom kroku si nastavíš 6-miestny PIN. Budeš sa ním prihlasovať a zároveň zašifruje tvoje údaje v telefóne.`,nameLabel:`Ako ťa máme oslovovať?`,namePlaceholder:`Tvoje meno`,nameHint:`Nepovinné. Uvidíš ho v pozdrave na domovskej obrazovke.`,pinAlready:`PIN už máš nastavený. Zmeniť ho môžeš v Profile → Zabezpečenie.`},pin:{progress:`Zadané {n} z {total} číslic`,keypad:`Klávesnica na PIN`,delete:`Zmazať číslicu`,prompt:{current:`Zadaj svoj súčasný PIN`,new:`Zvoľ si 6-miestny PIN`,confirm:`Zopakuj PIN pre kontrolu`},title:{set:`Nastav si prihlasovací PIN`,change:`Zmena PIN-u`,disable:`Vypnutie PIN-u`},setLead:`Budeš sa ním prihlasovať a zároveň zašifruje tvoje údaje v telefóne. Ak ho zabudneš, údaje nie je možné obnoviť - my k nim nemáme prístup.`,checking:`Overujem…`,wrong:`Nesprávny PIN. Skús to znova.`,blocked:`Príliš veľa nesprávnych pokusov. Skús to znova o {time}.`,weak:`Tento PIN sa dá ľahko uhádnuť, napríklad dátum, rad čísel alebo opakujúce sa číslice. Zvoľ iný.`,mismatch:`PIN-y sa nezhodujú. Zvoľ si PIN znova.`,saving:`Šifrujem údaje…`,enabled:`PIN je nastavený, údaje sú zašifrované`,changed:`PIN bol zmenený`,disabled:`PIN je vypnutý`,blockedSeconds:`Príliš veľa nesprávnych pokusov. Skús to znova o {n} s.`,deviceError:`PIN sa teraz nepodarilo overiť. Skús to znova.`,keystoreError:`Telefón teraz nevedel PIN bezpečne uložiť, nič sa nezmenilo. Zopakuj nový PIN a skús to znova.`,storageError:`Zmenu sa nepodarilo uložiť do telefónu, nič sa nezmenilo. Uvoľni miesto v telefóne a skús to znova.`,unlockError:`Prihlásenie sa teraz nepodarilo. Skús to znova.`},lock:{title:`Prihlás sa`,lead:`Zadaj svoj PIN`,forgot:`Zabudnutý PIN?`,forgotTitle:`Zabudnutý PIN`,forgotText:`PIN nie je možné obnoviť - tvoje údaje sú zašifrované iba v tomto telefóne a my k nim nemáme kľúč. Môžeš ich iba vymazať a začať odznova.`,forgotConfirm:`Vymazať všetko a začať odznova`,moved:{title:`Údaje sú z iného telefónu`,text:`Keď je zapnutý PIN, údaje sa dajú otvoriť iba v telefóne, v ktorom vznikli. Po prenose do nového telefónu sa preto neotvoria ani so správnym PIN-om.`,backup:`Ak máš zálohu, začni odznova a po úvode ju obnov v Profile → Záloha údajov. Ak ešte máš starý telefón, vytvor zálohu v ňom. Údaje v ňom ostali tak, ako boli.`,action:`Začať odznova`,confirmTitle:`Začať odznova?`,confirmText:`Údaje prenesené z iného telefónu sa z tohto telefónu vymažú. Záznamy potom obnovíš zo zálohy.`,confirm:`Vymazať a začať odznova`}},security:{title:`Zabezpečenie`,pin:`Prihlasovanie PIN-om`,pinOnHint:`Údaje sú v telefóne zašifrované a appka ich bez PIN-u neotvorí.`,pinOffHint:`Bez PIN-u sa do appky dostane ktokoľvek s tvojím odomknutým telefónom.`,changePin:`Zmeniť PIN`,autoLock:`Automaticky odhlásiť`,autoLockOptions:{m0:`Hneď po odchode z appky`,m1:`Po 1 minúte`,m5:`Po 5 minútach`,m15:`Po 15 minútach`},biometrics:`Odomykanie tvárou alebo odtlačkom`,biometricsHint:`Dostupné v mobilnej aplikácii.`},privacy:{deviceOnly:`Záznamy sú iba v tomto telefóne`,deviceOnlyHint:`Appka záznamy o zdraví nikam neodosiela a my k záznamom v appke nemáme prístup.`,export:`Exportovať moje údaje`,exportHint:`Čitateľný súbor JSON so všetkými záznamami, napríklad na prenos inam. Nie je zašifrovaný.`,exportDone:`Súbor s údajmi je pripravený`,consent:`Súhlas so spracovaním údajov`,consentGiven:`Udelený {date}`,withdraw:`Odvolať súhlas`,withdrawTitle:`Odvolať súhlas?`,withdrawText:`Bez súhlasu appka nemôže uchovávať tvoje údaje o zdraví. Odvolaním sa natrvalo vymažú všetky údaje v tomto telefóne. Zálohy a exporty, ktoré máš uložené inde, a povolenia v nastaveniach telefónu ostávajú.`,withdrawConfirm:`Odvolať a vymazať údaje`,backupFirst:`Najprv urobiť zálohu`,plusNotCancelled:`Predplatné Vestie+ sa tým nezruší. Ak ho už nechceš, zruš ho v {store}, inak sa bude ďalej obnovovať.`,exportFailed:`Súbor sa nepodarilo vytvoriť. Skús to znova.`,importTitle:`Obnoviť údaje zo súboru?`,importText:`Všetky záznamy v tomto telefóne sa nahradia záznamami zo súboru. Predplatné a PIN sa nezmenia.`,importConfirm:`Obnoviť`,importDone:`Údaje sú obnovené`},backup:{title:`Záloha údajov`,profileHint:`Súbor chránený heslom. Z neho obnovíš záznamy, napríklad v novom telefóne.`,lead:`Appka nemá server, tvoje záznamy sú iba v tomto telefóne. Zálohu si ulož mimo neho, napríklad na Google Disk alebo do počítača. Keď telefón vymeníš alebo stratíš, obnovíš z nej všetky záznamy. Ak máš zapnutý PIN, priamy prenos do nového telefónu s Androidom nestačí, záznamy v ňom otvoríš iba zo zálohy.`,lastAt:`Posledná záloha: {date}`,never:`Zatiaľ si zálohu nevytvoril/a.`,createTitle:`Vytvoriť zálohu`,password:`Heslo k zálohe`,passwordHint:`Aspoň {n} znakov. Najľahšie si zapamätáš tri či štyri slová, ktoré spolu nesúvisia. Nepoužívaj svoj PIN ani heslo, ktoré máš inde.`,passwordRepeat:`Zopakuj heslo`,passwordWarning:`Heslo si zapamätaj alebo zapíš na bezpečné miesto. Bez neho sa záloha nedá otvoriť ani obnoviť a nikto ti ho nevie zistiť.`,create:`Vytvoriť zálohu`,creating:`Vytváram zálohu…`,created:`Záloha je hotová. Ulož si ju mimo telefónu.`,failed:`Zálohu sa nepodarilo vytvoriť. Skús to znova.`,fileName:`zaloha`,restoreTitle:`Obnoviť zo zálohy`,restore:`Vybrať súbor so zálohou`,restoreHint:`Napríklad v novom telefóne. Záznamy v tomto telefóne sa nahradia záznamami zo zálohy.`,restoreLead:`Záloha je zašifrovaná. Zadaj heslo, ktoré si k nej zvolil/a.`,restoreLeadDate:`Záloha z {date} je zašifrovaná. Zadaj heslo, ktoré si k nej zvolil/a.`,restoreSubmit:`Obnoviť`,reminderTitle:`Pripomienka`,reminder:`Pripomínať zálohu`,reminderHint:`Raz za mesiac sa na obrazovke Dnes ukáže krátka pripomienka.`,privacy:`Záloha sa sama nikam neodosiela. Kam ju uložíš, rozhoduješ ty. Je zašifrovaná heslom, ktoré poznáš iba ty.`,errors:{tooShort:`Heslo musí mať aspoň {n} znakov.`,mismatch:`Heslá sa nezhodujú.`,passwordRequired:`Zadaj heslo k zálohe.`,wrongPassword:`Nesprávne heslo alebo poškodený súbor.`,invalidFile:`Tento súbor sa nedá načítať. Vyber zálohu alebo export z appky.`,newerVersion:`Táto záloha je z novšej verzie appky. Aktualizuj appku a obnov ju znova.`,weak:`Toto heslo sa dá ľahko uhádnuť, napríklad bežné slovo, rok, rad čísel alebo opakovanie. Skús tri či štyri slová, ktoré spolu nesúvisia.`,tooLarge:`Súbor je príliš veľký na zálohu z appky. Vyber zálohu alebo export z appky.`},card:{title:`Zálohuj si svoje záznamy`,textNever:`Záznamy sú iba v tomto telefóne. Ak ho stratíš alebo vymeníš, bez zálohy o ne prídeš.`,textOld:`Posledná záloha je z {date}. Vytvor si novú, nech máš v bezpečí aj novšie záznamy.`,action:`Vytvoriť zálohu`,later:`Teraz nie`},cloudWarning:`Keď zálohu uložíš na Google Disk alebo ju pošleš e-mailom, chráni ju iba toto heslo. Kto súbor získa, môže ho skúšať uhádnuť koľkokrát chce.`},plural:{entries:{one:`{n} záznam`,few:`{n} záznamy`,other:`{n} záznamov`},times:{other:`{n}×`},days:{one:`{n} deň`,few:`{n} dni`,other:`{n} dní`},weeks:{one:`{n} týždeň`,few:`{n} týždne`,other:`{n} týždňov`},months:{one:`{n} mesiac`,few:`{n} mesiace`,other:`{n} mesiacov`},years:{one:`{n} rok`,few:`{n} roky`,other:`{n} rokov`},episodes:{one:`{n} epizóda`,few:`{n} epizódy`,other:`{n} epizód`},hardDays:{one:`{n} ťažší deň`,few:`{n} ťažšie dni`,other:`{n} ťažších dní`}},community:{title:`Komunita a podpora`,lead:`Nemusíš na to byť osamote. V našej komunite zdieľame vlastné skúsenosti, podržíme sa a odporúčame si špecialistov.`,facebook:`Facebook skupina`,facebookHint:`Skúsenosti, otázky a vzájomná podpora`,instagram:`Instagram`,instagramHint:`@vestibularnamigrena`,discord:`Discord`,discordHint:`Rozhovory s komunitou v reálnom čase`,webTitle:`Články na našom webe`,webText:`O diagnóze, liečbe a živote s vestibulárnou migrénou.`,webUrl:`www.vestibularnamigrena.sk`,external:`(otvorí sa mimo aplikácie)`,note:`Skúsenosti a odporúčania z komunity nenahrádzajú vyšetrenie a radu lekára.`,soon:`Čoskoro`},episodeTypes:{vestibular:`Vestibulárna epizóda`,migraine_headache:`Migréna s bolesťou hlavy`,migraine_no_headache:`Migréna bez bolesti hlavy`,other:`Iné`,unsure:`Neviem`},relief:{rest:`Oddych`,sleep:`Spánok`,dark_room:`Oddych v tmavej miestnosti`,hydration:`Pitie vody`,relaxation:`Relaxácia alebo meditácia`,cold_compress:`Studený obklad`,warm_compress:`Teplý obklad`,shower:`Sprcha`,food:`Jedlo`,other:`Iné`},impact:{work_study:`Práca alebo štúdium`,sleep:`Spánok`,daily_activities:`Bežné denné činnosti`,social:`Kontakt s rodinou a priateľmi`,movement:`Pohyb a fyzické aktivity`,rest:`Oddych a relaxácia`,other:`Iné`,none:`Epizóda ma výrazne neobmedzila`},episodeFlow:{typeTitle:`Aká to bola epizóda?`,typeLead:`Všetko v podrobnostiach je nepovinné. Čo nevieš, preskoč a doplň neskôr.`,intensity:`Celková intenzita`,symptomsTitle:`Aké príznaky sa objavili?`,symptomsLead:`Vyber jeden alebo viac. Silu každého zadáš v ďalšom kroku.`,date:`Dátum`,time:`Čas`,triggersTitle:`Čo ju mohlo spustiť?`,triggersLead:`Vyber všetko, čo sa ťa týka. Ide o možné súvislosti, nie potvrdené príčiny. Môžeš vybrať viac možností.`,customTrigger:`Vlastný spúšťač`,customTriggerPlaceholder:`Napíš, čo to bolo`,medsTitle:`Užil/a si počas epizódy liek?`,medsLead:`Označ lieky a kedy si ich užil/a. Užitie sa uloží aj do Liečby.`,medsLogged:`Už zaznamenané počas epizódy`,medsNone:`Zatiaľ nemáš pridané žiadne lieky.`,addMed:`Pridať liek`,medsWhen:`Kedy si ich užil/a`,medsOutside:`Čas musí byť počas epizódy.`,helped:`Pomohlo to?`,reliefTitle:`Čo ti prinieslo úľavu?`,summaryTitle:`Zhrnutie epizódy`,summaryLead:`Skontroluj, čo si vyplnil/a. Každú časť môžeš upraviť.`,summaryMissing:`Ešte môžeš doplniť`,save:`Uložiť epizódu`,saved:`Epizóda bola uložená`,edit:`Upraviť`,sections:{type:`Typ`,intensity:`Intenzita`,time:`Čas`,symptoms:`Príznaky`,triggers:`Možné spúšťače`,meds:`Lieky`,helped:`Pomohlo to?`,relief:`Úľava`,impact:`Obmedzenia`},reliefLead:`Môžeš vybrať viac možností.`,reliefOther:`Čo ešte ti pomohlo?`,reliefOtherPlaceholder:`Napíš, čo to bolo`,impactTitle:`Ako ťa epizóda obmedzila?`,impactLead:`V ktorých oblastiach každodenného života si pocítil/a jej vplyv?`,impactOther:`Čo ešte epizóda ovplyvnila?`,impactOtherPlaceholder:`Napíš, čo to bolo`},symptomInfo:{open:`Čo znamená {name}?`,close:`Rozumiem`,dizziness:`Pocit omámenia, neistoty alebo straty rovnováhy. Môžeš mať pocit, že sa ti zatočila hlava, cítiš sa na odpadnutie alebo nemáš istotu pri státí či chôdzi.`,vertigo:`Falošný pocit pohybu, hoci sa v skutočnosti nehýbeš. Môžeš mať pocit, že sa točíš ty, že sa otáča miestnosť alebo že sa okolité prostredie pohybuje.`,brain_fog:`Stav, pri ktorom máš problém sústrediť sa, jasne premýšľať alebo spracovávať informácie. Môžeš mať pocit, že ti to myslí pomalšie, ťažšie hľadáš slová alebo sa horšie orientuješ v myšlienkach.`,visual_sensitivity:`Zvýšená citlivosť na vizuálne podnety. Pohybujúce sa obrazy, rušné prostredie, vzory, davy ľudí alebo obrazovky môžu vyvolávať závrat, nevoľnosť alebo dezorientáciu.`,tinnitus:`Vnímanie zvuku v jednom alebo oboch ušiach, hoci v okolí nie je žiadny skutočný zdroj zvuku. Môže ísť o pískanie, hučanie, bzučanie alebo šumenie.`,rocking:`Pocit, akoby sa tvoje telo alebo okolie jemne hojdalo, kolísalo zo strany na stranu alebo pohybovalo dopredu a dozadu, podobne ako na lodi.`,floating:`Pocit, akoby si sa nadnášal/a, nemal/a pevný kontakt so zemou.`,unsteadiness:`Pocit neistoty pri státí alebo chôdzi, akoby si strácal/a rovnováhu, vychyľoval/a sa do strán alebo potreboval/a oporu pri pohybe.`},quickIntake:{title:`Ktorý liek si užil/a?`,lead:`Vyber liek. V ďalšom kroku zadáš čas a či ti pomohol.`,add:`Pridať nový liek`,empty:`Zatiaľ nemáš pridané žiadne lieky. Pridaj liek a potom zaznamenáš jeho užitie.`},plus:JSON.parse(`{"name":"Vestie+","lockedLabel":"Súčasť Vestie+","tryChip":"Vyskúšať","demoChip":"Ukážka","features":{"weather":{"title":"Počasie a tlak","text":"Počasie a atmosférický tlak sa automaticky zaznamenávajú podľa tvojej polohy."},"forecast":{"title":"Upozornenia na počasie","text":"Vopred ťa upozorní na predpovedané výraznejšie zmeny atmosférického tlaku, teploty alebo vlhkosti."},"finder":{"title":"Hľadač súvislostí","text":"Porovná dni s ťažkosťami a bez nich a ukáže možné súvislosti."},"stats":{"title":"Pokročilé štatistiky","text":"Sleduj dlhodobý vývoj, časy výskytu epizód a prehľad užívania liekov po mesiacoch."},"health":{"title":"Prepojenie s aplikáciami zdravia","text":"Automatické zaznamenávanie spánku, krokov a tréningov cez Health Connect vrátane údajov z podporovaných hodiniek.","textIos":"Automatické zaznamenávanie spánku, krokov a tréningov cez Apple Zdravie vrátane údajov z podporovaných hodiniek."},"report":{"title":"Rozšírený report pre lekára","text":"Rozšírený report s údajmi o počasí, atmosférickom tlaku, fyzickej aktivite a možných súvislostiach."}},"periods":{"d90":"90 dní","d180":"6 mesiacov","d365":"12 mesiacov"},"plans":{"yearly":{"name":"Ročne","per":"ročne","hint":"V prepočte {monthly} mesačne, {trial} zadarmo","hintNoTrial":"V prepočte {monthly} mesačne","badge":"Ušetríš {percent} %","cta":"Vyskúšať {trial} zadarmo","ctaNoTrial":"Predplatiť za {price} ročne","terms":"{trial} zadarmo, potom {price} ročne. Predplatné sa obnovuje automaticky. Ak ho v {store} zrušíš pred koncom skúšky, nič nezaplatíš.","termsNoTrial":"{price} ročne. Predplatné sa obnovuje automaticky, kým ho v {store} nezrušíš."},"monthly":{"name":"Mesačne","per":"mesačne","hint":"{trial} zadarmo, zrušíš kedykoľvek","hintNoTrial":"Zrušíš kedykoľvek","cta":"Vyskúšať {trial} zadarmo","ctaNoTrial":"Predplatiť za {price} mesačne","terms":"{trial} zadarmo, potom {price} mesačne. Predplatné sa obnovuje automaticky. Ak ho v {store} zrušíš pred koncom skúšky, nič nezaplatíš.","termsNoTrial":"{price} mesačne. Predplatné sa obnovuje automaticky, kým ho v {store} nezrušíš."}},"paywall":{"title":"Viac prehľadu vďaka rozšírenému sledovaniu","lead":"Vestie+ ti prináša sledovanie počasia a tlaku, upozornenia na zmeny počasia a porovnanie, ktoré ukáže možné súvislosti v tvojich záznamoch. Základný denník zostáva zadarmo.","choosePlan":"Vyber si predplatné","renewal":"Ceny sú vrátane DPH. Platbu vybaví {store}. Predplatné môžeš kedykoľvek zrušiť v nastaveniach {store}. Zrušenie platí ku koncu zaplateného obdobia alebo skúšobnej doby a Vestie+ ti dovtedy ostane.","withdrawal":"Od zmluvy môžeš odstúpiť bez uvedenia dôvodu do 14 dní od začiatku predplatného, aj keď začína skúšobnou dobou, a vrátime ti celú sumu. Odstúpiť môžeš z appky (Vestie+ → Odstúpiť od zmluvy tu) formulárom na našom webe. Podrobnosti sú v podmienkach používania.","acceptTerms":"Pokračovaním prijímaš {terms}.","acceptTermsLink":"podmienky používania","loadingPrices":"Načítavam ceny…","pricesFailed":"Ceny sa nepodarilo načítať. Skontroluj pripojenie na internet a skús to znova.","retryPrices":"Skúsiť znova","restored":"Predplatné už máš, Vestie+ je znova zapnuté.","freeTitle":"Základný denník ostáva zadarmo","freeText":"Záznamy príznakov a epizód, kalendár, prehľady, lieky, spánok aj report pre lekára. Keď predplatné skončí, tvoje záznamy ostanú tvoje.","demoNote":"V tomto náhľade sa nič neplatí.","restore":"Obnoviť nákup","redeem":"Mám promo kód","disclaimer":"Vestie+ nie je zdravotnícka pomôcka. Neposkytuje diagnózu ani liečbu a nenahrádza konzultáciu s lekárom.","notNow":"Teraz nie","nativeOnly":"Nákup bude dostupný v mobilnej appke.","nothingToRestore":"Nenašli sme žiadny nákup na obnovenie.","purchaseFailed":"Nákup sa nepodaril. Skús to znova neskôr.","purchasePending":"Platba sa ešte spracúva. Vestie+ sa zapne, keď ju obchod potvrdí.","provider":"Poskytovateľ: IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, IČO 47321547, support@vestibularnamigrena.sk.","verifyNeeded":"Predplatné Vestie+ sa už dlhšie nepodarilo overiť v {store}. Pripoj sa na internet a ťukni na Obnoviť nákup. Tvoje záznamy ostávajú."},"redeem":{"title":"Promo kód","single":"Kód na jedno použitie zadáš v {store}: ťukni na tlačidlo nižšie, zadaj kód a potvrď. Keď sa vrátiš do appky, Vestie+ sa zapne samo.","promo":"Kód akcie, napríklad z komunity, zadáš pri nákupe: vyber plán, pokračuj na nákup a v okne {store} ťukni na spôsob platby a potom na Uplatniť kód.","trial":"Aj s kódom ide o skúšku zadarmo, po ktorej sa predplatné obnovuje a platí. Jej dĺžku ti {store} ukáže pred potvrdením.","open":"Otvoriť {store}","preview":"V náhľade sa kód neuplatňuje. V appke sa otvorí {store}."},"manage":{"title":"Tvoje Vestie+","lead":"Všetko na jednom mieste. Každú funkciu môžeš kedykoľvek zapnúť alebo vypnúť.","welcomeTitle":"Vitaj vo Vestie+","welcomeLead":"Počasie a tlak si zapni ako prvé. Ostatné funkcie nájdeš v zozname.","features":"Funkcie","subscription":"Predplatné","trialUntil":"Skúšobná doba do {date}","since":"Aktívne od {date}","cancel":"Zrušiť predplatné","cancelHint":"Tvoje záznamy ostanú v telefóne.","cancelTitle":"Zrušiť Vestie+?","cancelText":"Funkcie Vestie+ sa uzamknú. Všetky záznamy vrátane zaznamenaného počasia a tlaku ti ostanú.","cancelConfirm":"Zrušiť predplatné","cancelled":"Vestie+ je zrušené","toToday":"Pokračovať na Domov","enableWeather":"Zapnúť počasie a tlak","manageStore":"Spravovať v Google Play","manageStoreHint":"Tu predplatné zmeníš alebo zrušíš. Tvoje záznamy ostanú v telefóne."},"change":{"row":"Prejsť na ročný plán","rowHint":"{price} ročne, v prepočte {monthly} mesačne","rowHintNoPrice":"Ročný plán vychádza lacnejšie","title":"Prejsť na ročný plán?","price":"Ročný plán za {price} ročne začne platiť hneď. Potom sa obnovuje raz za rok, kým ho nezrušíš.","noPrice":"Ročný plán začne platiť hneď. Cenu ti {store} ukáže pred potvrdením. Potom sa obnovuje raz za rok, kým ho nezrušíš.","billing":"Zaplatíš ho až v deň, keď by sa inak platil mesačný plán, takže nič neplatíš dvakrát. Skúšobná doba, ak ešte beží, ti ostáva.","confirm":"Zmenu potvrdíš v okne {store}. Appka ti potom ukáže potvrdenie ročného plánu s lehotou na odstúpenie.","continue":"Pokračovať","done":"Máš ročný plán","failed":"Plán sa nepodarilo zmeniť. Skús to znova.","ended":"Predplatné už skončilo. Plán si môžeš vybrať znova."},"withdraw":{"row":"Odstúpiť od zmluvy tu","rowHint":"Bez uvedenia dôvodu do {date}. Vrátime ti celú sumu.","rowHintTrial":"Bez uvedenia dôvodu do {date}. Počas skúšky nič nezaplatíš.","title":"Odstúpenie od zmluvy","lead":"Od zmluvy o predplatnom Vestie+ môžeš odstúpiť bez uvedenia dôvodu do {date}. Odstúpenie odošleš formulárom na našom webe, ktorý sa otvorí v prehliadači.","leadLate":"Lehota 14 dní na odstúpenie bez uvedenia dôvodu už uplynula. Ak si myslíš, že máš na odstúpenie nárok z iného dôvodu, môžeš použiť formulár alebo nám napísať.","note":"Appka pri tom nič neodosiela ani neukladá. Odstúpiť môžeš aj e-mailom na {address} alebo vzorovým formulárom z podmienok používania. Formulár je aj na vestibularnamigrena.sk/vestie/odstupenie, keby si appku už nemal/a.","demoNote":"V tomto náhľade sa formulár neotvára a nič sa neodosiela.","stepForm":"Vo formulári vyplň meno a e-mail. Číslo objednávky doplníme za teba, ak ho appka pozná.","stepConfirm":"Potvrď tlačidlom „Potvrdiť odstúpenie od zmluvy“. Oznámenie sa odošle hneď a potvrdenie s dátumom a časom ti príde e-mailom.","stepAfter":"Vrátime ti celú sumu cez Google Play do 14 dní a Vestie+ sa vypne. Tvoje záznamy ostanú v telefóne.","stepAfterTrial":"Si v skúšobnej dobe, preto predplatné zrušíme a nič nezaplatíš. Vestie+ sa potom vypne a tvoje záznamy ostanú v telefóne.","openForm":"Pokračovať na formulár","openFailed":"Formulár sa nepodarilo otvoriť. Napíš nám na {address}."},"confirmation":{"row":"Potvrdenie predplatného","rowHint":"Hlavné podmienky a lehota na odstúpenie","title":"Potvrdenie predplatného","lead":"Hlavné podmienky tvojej zmluvy o Vestie+. Appka si potvrdenie uložila v znení z dňa, keď vzniklo, a už ho nemení. Ulož si ho aj do súboru, nech ho máš aj po odinštalovaní appky.","plan":"Predplatné","price":"Cena","priceUnknown":"Podľa potvrdenia od {store}","started":"Začiatok","trialEnd":"Skúšobná doba do","order":"Číslo objednávky","withdrawUntil":"Odstúpiť možno do","providerTitle":"Poskytovateľ","providerText":"IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, IČO 47321547, DIČ 2023812813, IČ DPH SK2023812813 (registrácia podľa § 7a zákona o DPH, nie sme platiteľ DPH), zapísaná v Obchodnom registri Mestského súdu Bratislava III, oddiel Sro, vložka č. 90506/B. Kontakt: {email}, tel. +421 902 811 486.","renewalTitle":"Obnovovanie a zrušenie","renewalText":"Ceny sú vrátane DPH. Predplatné sa na konci každého obdobia samo obnoví a znova zaplatí, kým ho nezrušíš. Ak začína skúšobnou dobou, prvá platba prebehne až po jej skončení a ak ho zrušíš skôr, nezaplatíš nič. Zrušíš ho kedykoľvek v nastaveniach predplatných v {store} (Vestie+ → {manage}). Vestie+ ti potom ostane do konca zaplateného obdobia alebo skúšobnej doby.","withdrawalTitle":"Odstúpenie od zmluvy","withdrawalText":"Od zmluvy môžeš odstúpiť bez uvedenia dôvodu do {date}, teda do 14 dní od začiatku predplatného vrátane skúšobnej doby. Odstúpiť môžeš formulárom na vestibularnamigrena.sk/vestie/odstupenie (z appky cez Vestie+ → {row}), e-mailom na {email} alebo vzorovým formulárom nižšie. Ak odstúpiš počas skúšobnej doby, predplatné zrušíme a nič nezaplatíš. Ak už prebehla platba, vrátime ti celú sumu cez {store} najneskôr do 14 dní od doručenia oznámenia. Za dni, keď si Vestie+ používal/a, nič nestrhávame.","termsText":"Zmluva sa riadi podmienkami používania vo verzii {version}. Ich celé znenie z dňa, keď potvrdenie vzniklo, je súčasťou uloženého potvrdenia.","termsOpen":"Otvoriť podmienky používania","save":"Uložiť potvrdenie","saved":"Potvrdenie je uložené","saveFailed":"Potvrdenie sa nepodarilo uložiť. Skús to znova.","fileName":"plus-potvrdenie","created":"Vytvorené {time}","demoNote":"V tomto náhľade je predplatné iba ukážkové a nič sa neplatí.","snapshotNote":"Znenie uložené {time}"},"charts":{"legend":"Vysvetlivky grafu","showTable":"Zobraziť ako tabuľku"},"weather":{"hpa":"{value} hPa","temps":"{min} až {max} °C","changeShort":"{value} oproti predošlému dňu","conditions":{"clear":"Jasno","partly":"Polojasno","cloudy":"Oblačno","fog":"Hmla","rain":"Dážď","snow":"Sneh","storm":"Búrka"},"offLead":"Aplikácia bude každý deň zaznamenávať počasie a atmosférický tlak, aby si ich mal/a pri svojich záznamoch a mohol/mohla ich s nimi porovnať.","factRecord":"Od zapnutia sa zaznamenáva tlak, teplota, vlhkosť a počasie každého dňa. Zaznamenané dni ostávajú v telefóne. Dni pred zapnutím sa nedopĺňajú.","factLocation":"Pri každej aktualizácii sa spoločnosti OpenWeather Ltd. (Spojené kráľovstvo) odošle poloha zaokrúhlená na približne 10 km. Technicky pri tom vidí aj tvoju IP adresu a model telefónu s verziou systému.","factHealth":"Žiadne tvoje záznamy sa nikdy neodosielajú.","factOff":"Kedykoľvek to môžeš vypnúť.","enable":"Povoliť polohu a zapnúť","today":"Dnes","condition":"Počasie","temperature":"Teplota","humidity":"Vlhkosť","humidityValue":"Vlhkosť {value} %","forecastWord":"predpoveď","estimateWord":"odhad","episodeWord":"epizóda","chartTitle":"Tlak v čase","rangeDays":"{n} dní","chartLabel":"Graf barometrického tlaku za posledných {n} dní a predpoveď na najbližšie dni. Bodky označujú dni s epizódou.","legendPressure":"Tlak","legendForecast":"Predpoveď","legendEpisode":"Deň s epizódou","colDay":"Deň","colPressure":"Tlak","colChange":"Zmena","colEpisode":"Epizóda","forecastTitle":"Predpoveď na najbližšie dni","linkTitle":"Tlak a tvoje záznamy","linkText":"V Hľadači súvislostí si môžeš porovnať tlak so svojimi záznamami.","openFinder":"Otvoriť hľadač súvislostí","myLocation":"Podľa tvojej polohy","noData":"Pre dnešok zatiaľ nie sú údaje o počasí.","settings":"Nastavenia","updateLocation":"Aktualizovať teraz","turnOff":"Vypnúť počasie a tlak","turnOffHint":"Zaznamenané dni ostanú.","turnOffTitle":"Vypnúť počasie a tlak?","turnOffText":"Appka prestane zisťovať počasie a zabudne tvoju polohu. Dni, ktoré sa už zaznamenali, ostanú.","attribution":"Údaje o počasí poskytuje OpenWeather","disclaimer":"Údaje sú z meteorologických modelov pre tvoju približnú polohu a predpoveď sa môže líšiť od skutočnosti. Dni, keď si appku neotvoril/a, sú odhad z poslednej predpovede. Súvislosť s počasím nie je dôkazom príčiny.","loading":"Zisťujem počasie…","enabled":"Počasie a tlak sú zapnuté","errors":{"denied":"Bez povolenia polohy to nepôjde. Povoľ ju v nastaveniach telefónu alebo prehliadača.","unavailable":"Polohu sa nepodarilo zistiť. Skús to znova.","network":"Počasie sa nepodarilo načítať. Skontroluj pripojenie na internet.","setup":"Počasie v tejto verzii zatiaľ nie je nastavené. Skús to neskôr."},"episodeDay":"Počasie a aktivita v ten deň","updated":"Aktualizované {time}. Údaje sa obnovujú samy.","stale":"Bez pripojenia. Posledné údaje sú z {time}.","bands":{"low":"Nízky tlak","normal":"Bežný tlak","high":"Vyšší tlak","veryHigh":"Veľmi vysoký tlak"},"bandRanges":{"low":"menej ako 1000 hPa","normal":"1000 až 1020 hPa","high":"1021 až 1029 hPa","veryHigh":"1030 hPa a viac"},"bandTitle":"Čo znamenajú hodnoty tlaku","bandNow":"teraz","bandNote":"Hodnoty sú orientačné. Tlak je prepočítaný na hladinu mora rovnako ako v predpovediach počasia, preto sa dá porovnať aj vo vyššej nadmorskej výške. Okrem samotnej hodnoty appka ukazuje aj zmenu oproti predošlému dňu a hľadač súvislostí porovnáva dni, keď sa tlak zmenil o 6 hPa a viac."},"health":{"connected":"Prepojené","notConnected":"Neprepojené","stepsValue":"{value} krokov","lead":"Spánok, kroky a tréningy sa môžu načítavať priamo z telefónu cez Health Connect. Zapisujú tam aj hodinky ako Garmin, Samsung či Fitbit.","leadIos":"Spánok, kroky a tréningy sa môžu načítavať priamo z telefónu cez Apple Zdravie. Zapisujú tam aj hodinky ako Apple Watch či Garmin.","providers":{"apple_health":"Apple Zdravie","health_connect":"Health Connect"},"typesTitle":"Čo načítavať","types":{"sleep":"Spánok","steps":"Kroky","workouts":"Tréningy"},"privacy":"Údaje sa iba načítajú do tohto telefónu a nikam sa neodosielajú. Ručne zaznamenaný spánok sa neprepíše.","lastSync":"Naposledy načítané {time}","stepsToday":"Kroky dnes","sleepToday":"Spánok dnes v noci","stepsWeek":"Kroky za posledných 7 dní","sleepWeek":"Spánok za posledných 7 nocí (hodiny)","noValue":"bez záznamu","disconnect":"Odpojiť","disconnectTitle":"Odpojiť zdravotnú appku?","disconnectText":"Appka prestane načítavať nové údaje. To, čo sa už načítalo, ostane v tvojich záznamoch.","revokeHint":{"health_connect":"Appka zároveň zruší svoje povolenie na čítanie údajov v Health Connect.","apple_health":"Povolenie na čítanie údajov zrušíš v appke Zdravie v časti Zdieľanie."},"disconnectedToast":"Odpojené","openSettings":"Nastavenia","connectedToast":"Prepojené","connectTo":{"apple_health":"Prepojiť s Apple Zdravím","health_connect":"Prepojiť s Health Connect"},"browserOnly":"Webový prehliadač k týmto údajom nemá prístup. Prepojenie funguje iba v mobilnej appke, kde sa údaje po povolení načítavajú samy. V tomto náhľade preto nič neukazujeme, aby tu neboli vymyslené čísla.","errors":{"denied":"Bez povolenia sa údaje načítať nedajú. Povoľ ich v nastaveniach telefónu.","unavailable":"Zdravotná appka nie je v tomto telefóne dostupná. Na Androide si nainštaluj Health Connect."},"typesHint":"Pri tréningoch sa načíta iba druh a trvanie, napríklad bicykel, hokej alebo posilňovanie. Chôdza sa počíta v krokoch.","workouts":{"cycling":"Bicykel","running":"Beh","walking":"Chôdza","hiking":"Turistika","swimming":"Plávanie","strength":"Posilňovanie","hockey":"Hokej","soccer":"Futbal","basketball":"Basketbal","volleyball":"Volejbal","teamSport":"Kolektívny šport","tennis":"Tenis","racket":"Raketový šport","yoga":"Joga a strečing","dance":"Tanec","skiing":"Lyžovanie","skating":"Korčuľovanie","climbing":"Lezenie","rowing":"Veslovanie","cardio":"Kardio","combat":"Bojové športy","other":"Iná aktivita"},"workoutsWeek":"Tréningy za posledných 7 dní","workoutsNone":"Za posledných 7 dní tu nie je žiadny tréning."},"finder":{"ofDays":"{a} z {b}","percent":"{n} %","factors":{"pressure_drop":"Deň s poklesom tlaku o 6 hPa a viac","pressure_rise":"Deň s nárastom tlaku o 6 hPa a viac","humid":"Deň s vysokou vlhkosťou (85 % a viac)","temp_swing":"Deň so zmenou teploty o 8 °C a viac","short_sleep":"Noc kratšia ako 6 hodín","poor_sleep":"Noc so zlou kvalitou spánku","high_steps":"Deň s 12 000 krokmi a viac","low_steps":"Deň s menej ako 3 000 krokmi","period":"Obdobie okolo menštruácie","workout":"Deň s tréningom 30 min a viac"},"strength":{"strong":"Výraznejší rozdiel","possible":"Možná súvislosť","none":"Bez výrazného rozdielu","few":"Málo údajov"},"fewFactor":"Zatiaľ to nastalo {n}-krát, na porovnanie je to málo.","after":"Ťažší deň v ten deň alebo na druhý deň","otherDays":"V ostatných dňoch","lead":"Aplikácia porovnáva, ako často prišiel ťažší deň v deň, keď sa daný faktor objavil, alebo deň po ňom, a ako často, keď sa neobjavil. Za ťažší deň sa považuje deň s epizódou alebo príznakom s intenzitou aspoň {intensity}.","summary":"V tomto období je to {hard} z celkom {days}.","notEnough":"Zatiaľ máš zaznamenané {days} a {hard}. Na porovnanie treba aspoň 30 dní a 5 ťažších dní.","moreTitle":"Čo ešte porovnať","more":{"weather":"Zapni ich a porovnáme aj tlak, vlhkosť a teplotu.","health":"Prepoj ho a porovnáme aj kroky."},"loggedTitle":"Čo si sám/sama označil/a pri epizódach","loggedLead":"Tieto možné spúšťače zaznamenávaš iba pri epizódach, preto sa nedajú porovnať s dňami bez ťažkostí. Ukazujeme iba, koľkokrát si ich označil/a.","howTitle":"Ako to počítame","howText":"Pri každom faktore sa pozrieme, či prišiel ťažší deň v ten istý deň alebo na druhý deň (pri krokoch iba na druhý deň). Deň, v ktorý si nič nezaznamenal/a, berieme ako deň bez ťažkostí. Ak v nejaký deň chýba údaj o spánku alebo tlaku, pri porovnaní spánku či tlaku ten deň vynecháme. Rozdiel ukážeme, až keď je dosť veľký a dní na porovnanie je dosť. Aj tak môže ísť o náhodu, najmä pri označení „Možná súvislosť“.","disclaimer":"Možná súvislosť nie je dôkazom príčiny. Výsledok sa môže zmeniť s ďalšími záznamami. Ak chceš niečo zmeniť v liečbe, poraď sa s lekárom.","moreRecords":"Čím viac dní zaznamenáš, tým viac dní sa dá porovnať. Výsledky ber ako orientačné, najmä kým máš záznamov málo."},"forecast":{"today":"Dnes","tomorrow":"Zajtra","signals":{"pressure_drop":"Hlásia pokles tlaku o {amount} hPa.","pressure_rise":"Hlásia nárast tlaku o {amount} hPa.","humid":"Hlásia vysokú vlhkosť ({amount} %).","temp_swing":"Hlásia zmenu teploty o {amount} °C."},"levels":{"change":"Hlásia výraznú zmenu","calm":"Bez výrazných zmien"},"cardTitle":"Zmena počasia · {day}","factWeather":"Sleduj predpoveď atmosférického tlaku, vlhkosti a teploty na najbližšie dni.","factRecords":"Vyber si, na ktoré zmeny ťa má aplikácia upozorniť. Predvolený je pokles tlaku a výber môžeš kedykoľvek zmeniť.","factNotify":"Upozornenie dostaneš večer pred dňom, na ktorý sa predpovedá vybraná zmena.","factOff":"Upozornenia môžeš kedykoľvek vypnúť, ak ti nevyhovujú.","offLead":"Aplikácia ťa vopred upozorní na výrazné zmeny počasia očakávané na nasledujúci deň. Vyberieš si, na ktoré zmeny chceš byť upozornený/á.","disclaimer":"Upozornenia hlásia iba predpoveď počasia z meteorologických modelov pre tvoju približnú polohu a skutočnosť sa môže líšiť. Nehovoria nič o tom, ako sa budeš cítiť, a nie sú zdravotnou radou. Lieky ani liečbu podľa nich nemeň.","enable":"Zapnúť upozornenia na počasie","calmText":"Žiadna zo sledovaných zmien sa nehlási.","lead":"Výrazné zmeny počasia na dnes a najbližšie tri dni.","weatherOff":"Zapni počasie a tlak","weatherOffHint":"Upozornenia potrebujú predpoveď počasia.","notifyTitle":"Upozornenia","notify":"Upozorniť ma vopred","notifyHint":"Večer pred dňom s vybranou zmenou. Vychádza z predpovede pri poslednom otvorení appky.","notifyTime":"Kedy ma upozorniť","previewLabel":"Takto bude vyzerať upozornenie v telefóne:","disable":"Vypnúť upozornenia na počasie","staleForecast":"Predpoveď je staršia ako deň, preto na ňu teraz neupozorňujeme. Skontroluj pripojenie na internet.","nothingToNotify":"Podľa aktuálnej predpovede teraz nie je na čo upozorniť.","alertsTitle":"Na čo ma upozorniť","alerts":{"pressure_drop":"Pokles tlaku","pressure_rise":"Nárast tlaku","humid":"Vysoká vlhkosť","temp_swing":"Prudká zmena teploty"},"alertsNone":"Vyber aspoň jednu zmenu, inak appka nebude na nič upozorňovať."},"stats":{"empty":"Štatistiky sa skladajú z tvojich záznamov. Keď budeš mať zaznamenané príznaky alebo epizódy, uvidíš ich tu.","noCompare":"bez porovnania","same":"rovnako ako predtým","less":"o {value} menej","more":"o {value} viac","compareTitle":"Oproti predošlému obdobiu","compareLead":"Posledných {days} oproti rovnako dlhému obdobiu predtým.","symptomDaysValue":"dni s príznakmi: {n}","trendTitle":"Dni s príznakmi po mesiacoch","trendLabel":"Stĺpcový graf počtu dní s príznakmi za posledných 12 mesiacov.","colMonth":"Mesiac","rhythmTitle":"Kedy epizódy začínajú","rhythmLead":"Spolu {n} podľa dňa v týždni a časti dňa.","parts":{"morning":"Ráno","afternoon":"Popol.","evening":"Večer","night":"Noc"},"cycleStart":"Prvý deň menštruácie","cycleOffset":"Deň {n} od začiatku","cycleTitle":"Epizódy okolo menštruácie","cycleLead":"Z {n} zaznamenaných menštruácií. Ďalšiu menštruáciu appka nepredpovedá.","colCycleDay":"Deň","reliefTitle":"Čo si najčastejšie zaznamenal/a ako úľavu","impactTitle":"Čo epizódy najčastejšie obmedzili","medTitle":"Užívanie liekov po mesiacoch","medLead":"Koľkokrát si liek zaznamenal/a v jednotlivých mesiacoch zvoleného obdobia.","medSince":"Užívaš od {date}","medDisclaimer":"Je to iba prehľad tvojich záznamov, nie hodnotenie lieku. O liečbe sa rozhoduj so svojím lekárom.","medTotal":"Spolu {count}, naposledy {date}","colCount":"Počet"}}`),failure:{title:`Túto obrazovku sa nepodarilo zobraziť`,text:`Tvoje záznamy ostali uložené. Skús to znova. Ak to nepomôže, vytvor si zálohu alebo obnov údaje zo zálohy.`,retry:`Skúsiť znova`,backup:`Záloha a obnovenie`,home:`Na Domov`},notifications:{channelReminders:`Denná pripomienka`,channelForecast:`Zmeny počasia`,reminderBody:`Ako sa dnes máš? Zaznamenaj si, ako sa cítiš.`,denied:`Telefón upozornenia nepovolil. Zapneš ich v nastaveniach telefónu.`},about:{title:`O aplikácii`,row:`O aplikácii a licencie`,appVersion:`Verzia {version}`,publisherTitle:`Kto appku vydáva`,publisherText:`Vestie vydáva IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, IČO 47321547, DIČ 2023812813, IČ DPH SK2023812813 (registrácia podľa § 7a zákona o DPH, nie sme platiteľ DPH), zapísaná v Obchodnom registri Mestského súdu Bratislava III, oddiel Sro, vložka č. 90506/B.
Podpora a otázky o osobných údajoch: support@vestibularnamigrena.sk, tel. +421 902 811 486.`,medicalTitle:`Appka nie je zdravotnícka pomôcka`,medicalText:`Vestie je osobný denník. Nediagnostikuje, nelieči, nevylieči ani nepredchádza žiadnemu ochoreniu, neodporúča lieky ani ich dávkovanie a nenahrádza lekára. Pri náhlych, silných alebo nezvyčajných ťažkostiach vyhľadaj lekársku pomoc alebo volaj 155 či 112.`,weatherTitle:`Údaje o počasí`,weatherText:`Počasie a tlak vzduchu vo Vestie+ poskytuje OpenWeather (openweathermap.org).`,licensesTitle:`Licencie open-source`,licensesText:`Vestie používa tieto knižnice a písma. Ďakujeme ich autorom.
DM Sans a DM Serif Display - © The DM Sans Project Authors, © Google Inc., licencia SIL Open Font License 1.1 (openfontlicense.org)
Lucide - © Lucide Contributors, licencia ISC (lucide.dev/license)
Capacitor a jeho doplnky - © Ionic Team, licencia MIT (github.com/ionic-team/capacitor)
Capacitor Health a Native Purchases - © Capgo, Martin Donadieu, licencia MPL 2.0, pôvodný zdrojový kód na github.com/Cap-go, úpravy Vestie nižšie (Upravený zdrojový kód)
GSAP - © GreenSock, štandardná bezplatná licencia (gsap.com/standard-license)
fontsource - © Fontsource Authors, licencia MIT
Plné znenie licencií je na uvedených adresách.`,source:{link:`Upravený zdrojový kód (MPL 2.0)`,title:`Upravený zdrojový kód`,lead:`Doplnky Capacitor Health a Native Purchases od Capgo sú pod licenciou Mozilla Public License 2.0. Vestie v nich mení niekoľko riadkov. Tu sú tieto úpravy v plnom znení, ako rozdiel oproti pôvodnému zdrojovému kódu na github.com/Cap-go. Znenie licencie je na mozilla.org/MPL/2.0.`,codeLabel:`Úpravy v {name}`,loading:`Načítava sa.`,error:`Úpravy sa nepodarilo načítať. Skús to znova.`}},pinConfirm:{title:`Potvrď PIN-om`,export:`Export obsahuje všetky tvoje záznamy v čitateľnej podobe. Zadaj svoj PIN.`,backup:`Záloha obsahuje všetky tvoje záznamy. Zadaj svoj PIN.`,restore:`Obnova nahradí všetky záznamy v tomto telefóne. Zadaj svoj PIN.`,erase:`Vymazanie sa nedá vrátiť späť. Zadaj svoj PIN.`,autoLock:`Pri dlhšom čase ostane appka po odchode dlhšie odomknutá. Zadaj svoj PIN.`},damaged:{title:`Údaje sa nepodarilo otvoriť`,text:`Záznamy uložené v telefóne sa teraz nedajú prečítať. Appka ich nemení ani neprepíše.`,saveText:`Ulož si ich do súboru, aby sa nestratili. Podpora ti s nimi pomôže.`,support:`Ak sa to po opätovnom spustení opakuje, napíš nám na {email}.`,save:`Uložiť údaje do súboru`,retry:`Skúsiť znova`,fileName:`poskodene-udaje`,saved:`Súbor je pripravený.`,saveError:`Súbor sa nepodarilo uložiť. Skús to znova.`,movedText:`Údaje sú zašifrované kľúčom, ktorý je iba v telefóne, v ktorom vznikli. Po prenose do nového telefónu sa preto neotvoria.`,deviceTitle:`Údaje sa teraz nedajú otvoriť`,deviceText:`Telefón práve nesprístupnil kľúč, ktorým sú záznamy zašifrované. Záznamy ostávajú v telefóne a appka ich nemení. Skús to znova, prípadne telefón reštartuj.`},storageAlert:{text:`Posledné zmeny sa nepodarilo uložiť do telefónu. Uvoľni v telefóne miesto a urob si zálohu, aby sa záznamy nestratili.`,action:`Urobiť zálohu`},webPreview:{text:`Toto je náhľad appky v prehliadači. Údaje sa ukladajú iba v tomto prehliadači a nie sú chránené ako v appke v telefóne, preto sem nezadávaj skutočné zdravotné údaje.`}},cs:{app:{name:`Vestie`,logo:`Vestie - Vestibulárna migréna`},common:{continue:`Pokračovat`,skip:`Přeskočit`,back:`Zpět`,save:`Uložit`,cancel:`Zrušit`,close:`Zavřít`,yes:`Ano`,undo:`Vrátit`,optional:`nepovinné`,on:`Zapnuto`,off:`Vypnuto`,stepOf:`Krok {step} z {total}`},language:{title:`Vyber si jazyk`,sk:`Slovenčina`,cs:`Čeština`,en:`English`},welcome:{title:`Tvůj deník příznaků`,text:`Zaznamenávej příznaky, epizody, léky a spánek. Appka je seřadí do kalendáře a přehledů a připraví report, který můžeš ukázat lékaři.`,cta:`Začít`},goals:{title:`K čemu chceš aplikaci používat?`,lead:`Vyber, co je pro tebe důležité. Můžeš zvolit více možností nebo pokračovat bez výběru.`,options:{symptoms:`Zaznamenávat příznaky`,triggers:`Zaznamenávat možné spouštěče`,patterns:`Porozumět svým potížím`,doctor:`Připravit přehled pro lékaře`}},condition:{title:`Co chceš sledovat?`,lead:`Výběr slouží jen k přizpůsobení obsahu, nejde o diagnózu. Můžeš ho kdykoli změnit v Profilu.`,options:{vestibular_migraine:`Vestibulární migréna`,migraine:`Migréna`,other_vestibular:`Jiné vestibulární onemocnění`,unsure:`Nejsem si jistý/jistá`}},cycle:{title:`Chceš sledovat menstruační cyklus?`,lead:`Tato funkce je volitelná. Později ji můžeš zapnout nebo vypnout v nastavení.`,yes:`Ano`,no:`Ne`},medications:{title:`Chceš přidat své léky?`,lead:`Můžeš přidat léky, které užíváš preventivně nebo při akutních potížích. Tento krok můžeš vynechat a léky přidat později.`,add:`Přidat léky`,addAnother:`Přidat další lék`,added:`Přidané léky`,remove:`Odebrat lék {name}`,disclaimer:`Aplikace nedoporučuje dávkování ani nemění tvou léčbu.`,types:{preventive:`Preventivní`,acute:`Akutní`}},medForm:{title:`Nový lék`,name:`Název léku`,namePlaceholder:`Název z krabičky`,nameRequired:`Zadej název léku.`,type:`Typ léku`,dose:`Dávka`,dosePlaceholder:`např. 1 tableta`,frequency:`Frekvence`,frequencyPlaceholder:`Jak ti ho předepsal lékař`,note:`Poznámka`,submit:`Uložit lék`,saved:`Lék {name} byl přidán`,startDate:`Začátek užívání`,startDateHint:`Pomůže tobě i lékaři vidět, odkdy lék užíváš.`},reminders:{title:`Chceš si nastavit připomínku?`,lead:`Každý den ti v čase, který si zvolíš, připomeneme, abys zaznamenal/a své příznaky a to, jak se cítíš.`,yes:`Ano`,no:`Ne, zatím ne`,time:`Kdy ti ji máme připomenout?`,permission:`Telefon tě pak požádá o povolení posílat upozornění. Připomínku můžeš kdykoli vypnout v profilu.`},today:{greeting:`Ahoj`,greetingName:`Ahoj, {name}`,howAreYou:`Jak se dnes cítíš?`,noEntries:`Dnes zatím nemáš zaznamenané žádné příznaky.`,addSymptom:`Přidat příznak`,overview:`Dnes`,sleep:`Spánek`,meds:`Léky`,nothingYet:`Zatím nic`,entriesEmpty:`Zatím tu nic není. Příznak přidáš tlačítkem výše, epizodu spustíš uprostřed spodního menu.`,symptomsToday:`Dnes zaznamenané příznaky`,intakeTitle:`Lék`,logIntake:`Zaznamenat lék`,pressure:`Tlak`,steps:`Kroky`,turnOn:`Zapnout`,connect:`Propojit`,mobileOnly:`V mobilní appce`},episode:{title:`Epizoda`,statusOngoing:`Probíhá`,statusEnded:`Ukončená`,started:`Epizoda byla spuštěna`,startedAt:`Začátek`,endedAt:`Konec`,duration:`Trvání`,since:`od {time}`,lasting:`trvá {duration}`,detailsLater:`Podrobnosti můžeš doplnit teď nebo kdykoli později. Epizoda zůstane uložená, i když aplikaci zavřeš.`,addDetails:`Přidat podrobnosti`,finishLater:`Dokončit později`,end:`Ukončit epizodu`,endedToast:`Epizoda byla ukončena`,mistake:`Spuštěná omylem?`,cancel:`Zrušit epizodu`,cancelledToast:`Epizoda byla zrušena`,delete:`Smazat epizodu`,deleteTitle:`Smazat epizodu?`,deleteText:`Záznam se natrvalo odstraní z tohoto zařízení.`,deletedToast:`Epizoda byla smazána`,notFound:`Tato epizoda už neexistuje.`,linkedSymptoms:`Příznaky zaznamenané během epizody`,linkedIntakes:`Léky užité během epizody`,editDetails:`Upravit podrobnosti`,saveLater:`Uložit a doplnit později`,savedLater:`Epizoda je uložená. Podrobnosti doplníš kdykoli v jejím detailu.`,details:`Podrobnosti`},duration:{underMinute:`méně než minuta`,minutes:`{m} min`,hours:`{h} h`,hoursMinutes:`{h} h {m} min`},nav:{label:`Hlavní navigace`,today:`Domů`,calendar:`Kalendář`,insights:`Přehledy`,treatment:`Léčba`,profile:`Profil`,startEpisode:`Spustit epizodu`,stopEpisode:`Zastavit epizodu`},profile:{title:`Profil`,me:`Můj profil`,name:`Jméno`,namePlaceholder:`Nepovinné`,nameHint:`Použijeme ho jen k pozdravu na domovské obrazovce.`,language:`Jazyk`,tracking:`Sledování`,condition:`Co sleduji`,conditionNone:`Nevybráno`,cycle:`Menstruační cyklus`,reminders:`Denní připomínka`,reminderTime:`Čas připomínky`,display:`Zobrazení`,privacy:`Soukromí`,deleteAll:`Smazat všechna data`,deleteAllTitle:`Smazat všechna data?`,deleteAllText:`Odstraní se všechny záznamy, léky a nastavení v tomto zařízení. Tuto akci nelze vrátit. Zálohy a exporty, které máš uložené mimo appku, a oprávnění v nastavení telefonu zůstávají.`,deleteAllConfirm:`Ano, smazat`,saved:`Uloženo`,disclaimer:`Aplikace slouží k osobnímu zaznamenávání a není zdravotnickým prostředkem. Neposkytuje diagnózu ani léčbu a nenahrazuje konzultaci s lékařem. Při náhlých, silných nebo neobvyklých potížích vyhledej lékařskou pomoc nebo volej 155 či 112.`,integrations:`Propojení`,health:`Chytré hodinky a zdravotní údaje`,healthHint:`Spánek, kroky a tréninky z Health Connect, i z tvých hodinek.`,healthHintIos:`Spánek, kroky a tréninky z Apple Zdraví, i z tvých hodinek.`,logout:`Odhlásit se`,logoutNoPinTitle:`Nejdřív si nastav PIN`,logoutNoPinText:`Bez PINu by se do appky po odhlášení dostal kdokoli s tvým telefonem. Po nastavení PINu tě hned odhlásíme.`,logoutNoPinConfirm:`Nastavit PIN`,appearance:`Vzhled`,themes:{light:`Světlý`,dark:`Tmavý`,system:`Podle telefonu`},weatherHint:`Tlak a počasí podle polohy se zaznamenávají každý den.`,previewPlus:`Vestie+ zapnuto`,previewPlusHint:`Jen v testovací verzi, bez nákupu. Vypni a uvidíš aplikaci bez předplatného.`,plusActive:`Moje Vestie+`,plusTry:`Vyzkoušet Vestie+`,plusHint:`Počasí a tlak, upozornění na počasí, hledač souvislostí a další.`,help:`Pomoc`,reportBug:`Nahlásit chybu`,reportBugHint:`E-mail s verzí appky a telefonu, bez záznamů z deníku`},bugReport:{title:`Nahlásit chybu`,open:`Otevře se e-mail na {email}. Napiš do něj, co se stalo a co jsi právě dělal/a. Pomůže i snímek obrazovky.`,details:`Přibalíme jen verzi appky, systém a model telefonu ({details}). Záznamy z deníku ne. E-mail před odesláním uvidíš a můžeš ho upravit.`,health:`Prosím, nepiš do něj víc údajů o zdraví, než je nutné.`,confirm:`Otevřít e-mail`,subject:`{app} - chyba ({version})`,body:`Co se stalo:


Kde v appce a co jsem právě dělal/a:


Děje se to vždy, nebo jen někdy:


---
Verze appky: {version}
Systém: {system}
Telefon: {device}`},symptoms:{dizziness:`Závrať`,vertigo:`Vertigo`,rocking:`Houpání / kolébání`,floating:`Pocit vznášení`,unsteadiness:`Nestabilita / nejistota při chůzi`,nausea:`Nevolnost`,vomiting:`Zvracení`,light_sensitivity:`Citlivost na světlo`,sound_sensitivity:`Citlivost na zvuk`,visual_sensitivity:`Zraková citlivost`,tinnitus:`Tinnitus / pískání v uších`,ear_pressure:`Tlak v uších`,headache:`Bolest hlavy`,brain_fog:`Mozková mlha`,fatigue:`Únava`,unknown:`Neznámý příznak`},durations:{just_started:`Právě začaly`,under_1h:`Méně než 1 hodinu`,"1_3h":`1-3 hodiny`,"3_6h":`3-6 hodin`,"6_12h":`6-12 hodin`,over_12h:`Více než 12 hodin`,ongoing:`Stále přetrvávají`,moment:`Chvíli (sekundy až minuty)`},triggers:{poor_sleep:`Nekvalitní / krátký spánek`,stress:`Stres`,skipped_meal:`Vynechané jídlo`,dehydration:`Dehydratace`,caffeine:`Kofein`,alcohol:`Alkohol`,exertion:`Fyzická námaha`,illness:`Nemoc / infekce`,visual_stimulation:`Zraková stimulace`,screen_time:`Dlouhý čas u obrazovky`,weather_change:`Změna počasí`,menstrual_cycle:`Menstruační cyklus`,travel:`Cestování / pohyb`,unknown:`Vlastní spouštěč`,long_sleep:`Příliš dlouhý spánek`,bright_light:`Ostré světlo / sluneční záření`,strong_smells:`Silné pachy`,neck_pain:`Bolest nebo napětí krku`,allergy:`Alergie`},effects:{helped:`Pomohlo`,partly:`Částečně`,not_helped:`Nepomohlo`,unknown:`Nevím`},intensity:{none:`žádná`,mild:`mírná`,moderate:`střední`,severe:`silná`,notSet:`Nezadáno`,value:`{value} - {level}`,highest:`nejvyšší intenzita {value}`},log:{symptomsTitle:`Jaké příznaky zaznamenáváš?`,symptomsLead:`Vyber jeden nebo více příznaků.`,search:`Hledat příznak`,noMatch:`Hledání neodpovídá žádný příznak. Můžeš přidat vlastní.`,custom:`Vlastní příznak`,customPlaceholder:`Napiš název příznaku`,customAdd:`Přidat`,continueCount:`Pokračovat ({n})`,intensityTitle:`Jak silná je intenzita?`,intensityLead:`0 = žádná, 10 = nejhorší. Posuvník začíná na 5 - posuň ho podle toho, jak se cítíš. Kterýkoli příznak můžeš vynechat.`,clear:`Vynechat`,detailsTitle:`Jak dlouho tyto příznaky trvají?`,detailsLead:`Všechno na této obrazovce je nepovinné.`,when:`Kdy začaly`,date:`Datum`,time:`Čas`,note:`Poznámka`,linkEpisode:`Přiřadit k probíhající epizodě`,save:`Uložit záznam`,saved:`Záznam byl uložen`,whenToday:`Dnes v {time}`,whenOn:`{date} v {time}`,changeTime:`Změnit čas`,clearLabel:`Vynechat intenzitu: {name}`,restore:`Zadat intenzitu`},symptomLog:{title:`Příznaky`,duration:`Trvání`,note:`Poznámka`,episode:`Součást epizody`,edit:`Upravit záznam`,delete:`Smazat záznam`,deleteTitle:`Smazat záznam?`,deleteText:`Záznam se natrvalo odstraní z tohoto zařízení.`,deletedToast:`Záznam byl smazán`,notFound:`Tento záznam už neexistuje.`},treatment:{title:`Léčba`,lead:`Tvé léky, jejich užívání a jestli ti podle tebe pomohly.`,preventive:`Preventivní`,acute:`Akutní`,add:`Přidat lék`,empty:`Zatím nemáš přidané žádné léky.`,noneOfType:`Žádné léky v této skupině.`,lastTaken:`Naposledy {when}`,neverTaken:`Zatím bez záznamu užití`,disclaimer:`Aplikace nepředepisuje léky ani nenavrhuje změnu dávkování. O léčbě se rozhoduj se svým lékařem.`,type:`Typ`,dose:`Dávka`,frequency:`Frekvence`,note:`Poznámka`,logIntake:`Zaznamenat užití`,history:`Historie užití`,historyEmpty:`Zatím tu není žádné užití.`,taken:`Užito`,effectSummary:`Účinek podle tebe`,edit:`Upravit lék`,delete:`Odebrat lék`,deleteTitle:`Odebrat lék?`,deleteText:`Odebere se lék i celá historie jeho užití.`,deletedToast:`Lék byl odebrán`,notFound:`Tento lék už neexistuje.`,inEpisode:`během epizody`,effectMissing:`účinek nezadán`,showAll:`Zobrazit celou historii ({n})`,hint:`Klikni na lék a zaznamenáš jeho užití i to, jestli ti podle tebe pomohl.`},intake:{title:`Užití léku`,editTitle:`Upravit užití`,date:`Datum`,time:`Čas`,dose:`Dávka`,effect:`Pomohlo to?`,effectHint:`Pokud ještě nevíš, doplň to později.`,note:`Poznámka`,save:`Uložit užití`,saved:`Užití bylo uloženo`,delete:`Smazat užití`,deleteTitle:`Smazat užití?`,deleteText:`Záznam o užití se natrvalo odstraní.`,deletedToast:`Užití bylo smazáno`,notFound:`Tento záznam už neexistuje.`},calendar:{title:`Kalendář`,prev:`Předchozí měsíc`,next:`Následující měsíc`,backToday:`Dnes`,legend:`Vysvětlivky`,legendPeriod:`Menstruace`,dayEmpty:`V tento den nemáš žádné záznamy.`,addSymptom:`Přidat příznak`,periodMark:`Zaznamenat menstruaci v tento den`,summaryEntries:`počet záznamů {n}`,summaryPeriod:`menstruace`,summaryNone:`bez záznamů`,selected:`vybraný den`,today:`dnes`,legendEpisode:`Den s epizodou`,legendSymptoms:`Zaznamenané příznaky`,summaryEpisode:`epizoda`},insights:{title:`Přehledy`,periodLabel:`Období`,empty:`Přehled se skládá z tvých záznamů. Až budeš mít zaznamenané příznaky z více dní, uvidíš tu, co se opakuje.`,overview:`Souhrn`,symptomDays:`Dny s příznaky`,episodes:`Epizody`,avgIntensity:`Průměrná intenzita`,avgDuration:`Průměrné trvání epizody`,noValue:`nezadáno`,topSymptoms:`Nejčastější příznaky`,topSymptomsLead:`Počet záznamů, ve kterých se příznak objevil.`,topTriggers:`Nejčastější možné spouštěče`,triggersEmpty:`Zatím tu nejsou žádné možné spouštěče. Přibudou s podrobnostmi epizody.`,meds:`Léky`,medsEmpty:`V tomto období není zaznamenané žádné užití léku.`,interpretation:`Zaznamenaná souvislost není důkazem příčiny. Přehled počítá jen se zadanými údaji.`,report:`Vytvořit report pro lékaře`},report:{title:`Report pro lékaře`,lead:`Vyber období. Report shrne tvé záznamy do přehledu, který můžeš ukázat lékaři.`,custom:`Vlastní období`,from:`Od`,to:`Do`,create:`Vytvořit report`,invalidRange:`Datum „Od“ musí být dříve nebo ve stejný den jako „Do“.`,docTitle:`Zaznamenané příznaky a léčba`,period:`Období`,created:`Vytvořeno`,disclaimer:`Údaje zaznamenal uživatel v aplikaci Vestie. Aplikace není zdravotnický prostředek. Nejde o diagnózu, lékařský záznam ani doporučení léčby.`,fewData:`V tomto období je zaznamenáno málo údajů, přehled nemusí být reprezentativní.`,summary:`Souhrn`,symptoms:`Nejčastější příznaky`,triggers:`Zaznamenané možné spouštěče`,meds:`Léky a účinek podle uživatele`,sleep:`Spánek`,sleepNone:`V tomto období nebyl zaznamenán spánek.`,cycle:`Menstruační cyklus`,cycleDays:`Zaznamenané dny menstruace`,notes:`Poznámky`,timeline:`Časová osa`,colDate:`Datum a čas`,colEntry:`Záznam`,colDetail:`Podrobnosti`,none:`Bez záznamů.`,print:`Uložit jako PDF`,printHint:`V okně tisku zvol „Uložit jako PDF“.`,sleepQuality:`Kvalita spánku`,plusHint:`S Vestie+ přibude v reportu tlak při epizodách, možné souvislosti a aktivita.`,weather:`Počasí a tlak při epizodách`,weatherSummary:`Epizody ve dnech s poklesem tlaku o 6 hPa a více: {drops} z {total}.`,patterns:`Možné souvislosti podle záznamů`,patternsOther:`jinak {a} z {b}`,patternsNote:`Počet těžších dní po dni s daným faktorem. Jde o možné souvislosti ze záznamů uživatele za poslední rok, ne o důkaz příčiny.`,activity:`Aktivita`,avgSteps:`Průměrný počet kroků za den`,workoutDays:`Dny s tréninkem`,workoutDaysValue:`{a} z {b}`,workoutTypes:`Nejčastější tréninky`},sleep:{title:`Spánek`,formTitle:`Jak se ti spalo?`,lead:`Zaznamenej délku spánku. Kvalitu a poznámku můžeš vynechat.`,date:`Den probuzení`,duration:`Délka spánku`,hours:`Hodiny`,minutes:`Minuty`,durationRequired:`Zadej délku spánku.`,quality:`Kvalita spánku`,qualities:{good:`Dobrá`,fair:`Průměrná`,poor:`Špatná`},note:`Poznámka`,save:`Uložit spánek`,saved:`Spánek byl uložen`,add:`Zaznamenat spánek`,entry:`Spánek {duration}`,delete:`Smazat záznam spánku`,deleteTitle:`Smazat záznam spánku?`,deleteText:`Záznam se natrvalo odstraní z tohoto zařízení.`,deletedToast:`Záznam spánku byl smazán`,avg:`Průměrný spánek`,nights:`Zaznamenané noci`},consent:{title:`Tvé záznamy zůstávají v tvém telefonu`,lead:`Než začneš, podívej se, jak s tvými údaji zacházíme.`,updatedLead:`Zásady ochrany soukromí se změnily. Přečti si je a potvrď souhlas znovu, pak můžeš appku používat dál.`,factDevice:`Appka ukládá záznamy o zdraví jen do tohoto telefonu.`,factNoServer:`Appka nemá účet na internetu, záznamy o zdraví nikam neodesílá a nemá reklamy ani vlastní analytiku.`,factPin:`Přihlašovat se budeš PIN kódem. Dokud je PIN zapnutý, údaje jsou v telefonu zašifrované.`,factControl:`Údaje můžeš kdykoli exportovat do souboru nebo natrvalo smazat.`,health:`Souhlasím, aby IronPhysique s. r. o. jako správce appky Vestie zpracovávala v tomto telefonu údaje o mém zdraví, které do appky zapíšu nebo si nechám načíst (příznaky, epizody, léky, spánek, případně menstruační cyklus), pro účely mého osobního sledování. Souhlas mohu kdykoli odvolat v Profilu, údaje se tím smažou.`,age:`Je mi alespoň 16 let.`,policyLink:`Přečíst zásady ochrany soukromí`,termsNote:`Používáním appky přijímáš {terms}.`,termsLink:`podmínky používání`,submit:`Souhlasím a pokračuji`,decline:`Nesouhlasím`,declineTitle:`Bez souhlasu appka nemůže pokračovat`,declineText:`Tvé záznamy zůstávají v telefonu. Můžeš si je exportovat do souboru nebo je natrvalo smazat. Dokud nesouhlasíš, appka je jen uchovává a dál s nimi nepracuje.`,factNotMedical:`Vestie je osobní deník, ne zdravotnický prostředek. Nediagnostikuje, neléčí a nenahrazuje lékaře. Při náhlých, silných nebo neobvyklých potížích vyhledej lékařskou pomoc nebo volej 155 či 112.`},privacyPolicy:JSON.parse(`{"title":"Zásady ochrany soukromí","version":"Verze {version}","controllerTitle":"Kdo je správce","controllerText":"Správcem je IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, IČO 47321547. Kontakt pro dotazy k osobním údajům: support@vestibularnamigrena.sk, tel. +421 902 811 486.","dataTitle":"Jaké údaje appka zpracovává","dataText":"To, co do ní zadáš: co chceš sledovat (například vestibulární migrénu), příznaky a jejich intenzitu, epizody a jejich možné spouštěče, léky a to, jak hodnotíš jejich účinek, spánek, poznámky, volitelně menstruační cyklus a jméno k pozdravu. S Vestie+ i počasí a tlak vzduchu podle přibližné polohy a údaje ze zdravotních aplikací, pokud si to zapneš. Appka si v telefonu ukládá i nastavení, záznam o tvém souhlasu (čas a verzi zásad), stav předplatného s číslem objednávky a při zapnutém počasí poslední zaokrouhlenou polohu. Jde o údaje o zdraví, proto je chráníme zvlášť.","storageTitle":"Kde jsou tvé údaje","storageText":"Záznamy z appky jsou jen v tomto telefonu. Appka nemá server ani účet na internetu, záznamy o zdraví nikam neodesílá a nemá reklamy ani vlastní analytiku. Správce k záznamům v appce nemá přístup. Mimo telefon se dostanou jen tehdy, když to uděláš ty (export, záloha, report), nebo při záloze a přenosu celého telefonu, jak popisuje část Zálohování. Google Play může podle nastavení tvého telefonu sbírat souhrnné údaje o pádech appky. Z nich nedokážeme zjistit, o koho jde.","purposeTitle":"K čemu slouží","purposeText":"K tvému osobnímu sledování potíží a k přehledu nebo reportu, který můžeš ukázat lékaři. Report se vytvoří v telefonu a ty rozhodneš, komu ho dáš. Appka v telefonu ukazuje možné souvislosti v tvých záznamech, ale nedělá o tobě žádná automatizovaná rozhodnutí s právními ani podobně závažnými účinky.","legalTitle":"Na jakém základě","legalText":"Záznamy v appce včetně údajů o zdraví zpracováváme na základě tvého výslovného souhlasu (čl. 6 odst. 1 písm. a) a čl. 9 odst. 2 písm. a) GDPR). Platí to i pro spánek, kroky a tréninky, které si necháš načíst z Apple Zdraví nebo Health Connect. Souhlas můžeš kdykoli odvolat v Profilu, údaje se tím smažou. Odvolání nemá vliv na zákonnost zpracování před ním. Polohu pro počasí appka posílá na základě tvého souhlasu, který dáš zapnutím funkce a odvoláš jejím vypnutím (čl. 6 odst. 1 písm. a) GDPR). Údaje o předplatném Vestie+ (číslo objednávky, plán, data) zpracováváme, abychom splnili smlouvu s tebou (čl. 6 odst. 1 písm. b) GDPR), a účetní doklady proto, že nám to ukládá zákon (čl. 6 odst. 1 písm. c) GDPR). Na e-maily odpovídáme na základě oprávněného zájmu vyřídit tvůj dotaz (čl. 6 odst. 1 písm. f) GDPR). Oznámení o odstoupení od smlouvy a reklamace vyřizujeme, protože nám to ukládá zákon (čl. 6 odst. 1 písm. c) GDPR), a po vyřízení je uchováváme na základě oprávněného zájmu bránit se v případném sporu (čl. 6 odst. 1 písm. f) GDPR). Pokud nám v e-mailu sám/sama napíšeš něco o svém zdraví a k vyřízení to potřebujeme, zeptáme se tě na výslovný souhlas (čl. 9 odst. 2 písm. a) GDPR). Při reklamaci nebo odstoupení od smlouvy je zpracováváme i k prokazování, uplatňování nebo obhajobě právních nároků (čl. 9 odst. 2 písm. f) GDPR).","rightsTitle":"Tvá práva","rightsText":"Máš právo na přístup k údajům, jejich opravu a výmaz, omezení zpracování, přenositelnost, právo vznést námitku a právo kdykoli odvolat souhlas. Záznamy jsou jen v tvém telefonu a my k nim nemáme přístup, proto většinu práv uplatníš přímo v appce: údaje si prohlédneš, upravíš, exportuješ do souboru nebo natrvalo smažeš (Profil → Soukromí). S ostatním, například s e-maily, které jsi nám poslal/a, ti pomůžeme na support@vestibularnamigrena.sk. Máš také právo podat stížnost u Úřadu pro ochranu osobních údajů Slovenské republiky (dataprotection.gov.sk) nebo u dozorového úřadu v zemi EU, kde žiješ.","securityTitle":"Zabezpečení","securityText":"Při prvním spuštění si nastavíš 6místný PIN. Dokud je PIN zapnutý, záznamy jsou v telefonu uložené zašifrované (AES-256) a appka je bez PINu neotevře. V Androidu je šifrování navíc navázané na klíč uložený v zabezpečené části telefonu (Android Keystore), který se z telefonu nedá zkopírovat. Kopie údajů se proto mimo tvůj telefon nedá otevřít ani zkoušením PINů. Pokud PIN v Profilu vypneš, v Androidu zůstanou záznamy zašifrované klíčem telefonu, ale appku otevře kdokoli s tvým odemčeným telefonem. Na iPhonu jsou záznamy bez PINu uložené nezašifrované. Žádné zabezpečení není stoprocentní, proto si zvol PIN, který se nedá snadno uhodnout, a telefon měj chráněný i zámkem obrazovky. Čitelný export z Profilu zašifrovaný není, zašifrovaná je jen záloha chráněná heslem. Pokud PIN zapomeneš, údaje nelze obnovit.","backupTitle":"Zálohování","backupText":"Údaje jsou jen v telefonu a appka nemá server. V Androidu se nezálohují na Disk Google a při nastavování nového telefonu se nepřenesou: jsou zašifrované klíčem, který se z telefonu nedá zkopírovat, takže by se v novém telefonu stejně neotevřely. Na iPhonu jsou součástí zálohy celého telefonu v iCloudu nebo v počítači, pokud ji máš zapnutou. V Profilu si můžeš vytvořit zálohu chráněnou heslem, uložit ji, kam chceš, a v novém telefonu ji obnovit. Heslo k záloze neznáme, proto ho nedokážeme ani obnovit. Před výměnou telefonu si vytvoř zálohu. Bez ní se při ztrátě či výměně telefonu údaje ztratí.","ageTitle":"Věk","ageText":"Appka je určená pro lidi od 16 let.","changesTitle":"Změny zásad","changesText":"O změnách těchto zásad tě upozorníme přímo v appce. Při podstatné změně tě požádáme o nový souhlas. Starší znění ti na požádání pošleme.","weatherTitle":"Počasí a tlak (Vestie+)","weatherText":"Pokud si tuto funkci zapneš, appka při aktualizaci počasí (při otevření appky, nejvýše jednou za 3 hodiny, nebo když o ni požádáš) pošle poskytovateli počasí polohu zaokrouhlenou na přibližně 10 km, aby získala skutečné počasí a tlak vzduchu. Poskytovatelem je OpenWeather Ltd., 30 St Mary Axe, Londýn, Spojené království. Pro Spojené království má EU rozhodnutí o odpovídající ochraně osobních údajů. Poskytovatel přitom, jako při každém požadavku na internet, technicky vidí i tvou IP adresu a technické údaje, které telefon k požadavku připojí: model telefonu, verzi systému a prohlížeče, jazyk a název appky. Podle svých zásad ochrany soukromí (openweather.co.uk/privacy-policy) IP adresu ani polohu z těchto požadavků neukládá. Žádné tvé záznamy se neodesílají. Poslední zaokrouhlenou polohu si appka pamatuje v telefonu, dokud funkci nevypneš nebo dokud neskončí Vestie+. Funkci můžeš kdykoli vypnout.","healthTitle":"Propojení se zdravotními aplikacemi (Vestie+)","healthText":"Pokud propojíš Apple Zdraví nebo Health Connect, appka z nich jen čte vybrané údaje do tohoto telefonu: spánek (čas usnutí, probuzení a délku), kroky po dnech a tréninky (jen druh, čas a trvání). Při propojení načte i posledních 90 dní. Nic do nich nezapisuje a nikam je neodesílá. Tyto údaje nepoužíváme k reklamě, neprodáváme je a nikomu je neposkytujeme. Propojení můžeš kdykoli zrušit. To, co se už načetlo, zůstane v tvých záznamech, dokud to nesmažeš, a oprávnění odebereš v nastavení telefonu.","purchasesTitle":"Předplatné","purchasesText":"Platbu za Vestie+ vyřizuje Google Play nebo Apple jako samostatný správce podle svých podmínek a zásad a může přitom údaje zpracovávat i mimo EU. Tvé platební údaje nevidíme. Appka se od obchodu dozví, jestli je předplatné aktivní, kdy začalo, a číslo objednávky (GPA.), a uloží si to v telefonu. My vidíme v účtu vývojáře v Google Play údaje o objednávce, které nám zpřístupní obchod (zejména číslo objednávky, datum, částku a zemi), ne záznamy z appky. Používáme je k vrácení peněz a k účetnictví. Účetní doklady uchováváme 10 let, jak ukládá zákon o účetnictví, a vidí je náš účetní. Knihovna Google Play, přes kterou appka předplatné kupuje a ověřuje, přitom pošle Googlu i technické údaje o tom, jestli nákup a spojení fungují (diagnostika). Appka ji zapne jen při nabídce Vestie+, nákupu, obnovení nákupu a ověření předplatného. Není v nich nic o tvém zdraví.","linksTitle":"Odkazy na web a komunitu","linksText":"Appka obsahuje odkazy na web vestibularnamigrena.sk a na komunitu na Facebooku, Instagramu a Discordu. Nic jim neodesílá. Když odkaz otevřeš, opustíš appku a platí pravidla a zásady dané služby.","retentionTitle":"Jak dlouho","retentionText":"Záznamy jsou v telefonu, dokud je nesmažeš, neodvoláš souhlas nebo neodinstaluješ appku. Zálohu a exporty máš u sebe ty a sám/sama rozhoduješ, kdy je smažeš. Číslo objednávky si appka pamatuje, dokud je předplatné aktivní. Lhůty pro e-maily jsou v části Když nám napíšeš a pro účetní doklady v části Předplatné.","contactTitle":"Když nám napíšeš","contactText":"Pokud napíšeš na support@vestibularnamigrena.sk, zpracováváme tvou e-mailovou adresu a obsah zprávy jen proto, abychom ti odpověděli. Běžnou zprávu smažeme nejpozději 1 rok po vyřízení. Oznámení o odstoupení a reklamaci (jméno, číslo objednávky, e-mail) uchováváme 3 roky, dokud se z nich dají uplatnit nároky. Formulář pro odstoupení na našem webu (vestibularnamigrena.sk/vestie/odstupenie) pošle jméno, e-mail a číslo objednávky e-mailem nám a potvrzení tobě. Do databáze nic neukládá. K ochraně před zneužitím si server nejvýše hodinu pamatuje otisk IP adresy, ze kterého se adresa nedá zjistit. E-maily jsou uložené u poskytovatele naší e-mailové schránky a webu na Slovensku, který je pro nás zpracovává jako zpracovatel. Při vrácení peněz použijeme číslo objednávky v Google Play. Do zprávy prosím nepiš víc údajů o zdraví, než je nutné. Pokud je napíšeš, použijeme je jen k odpovědi tobě.","requiredTitle":"Musíš údaje poskytnout?","requiredText":"Ne, zákon ani smlouva ti to neukládají. Bez souhlasu se zpracováním údajů o zdraví však appka nemůže fungovat, protože deník bez nich nevznikne. Všechno ostatní je dobrovolné: jméno, menstruační cyklus, počasí podle polohy i propojení se zdravotními aplikacemi můžeš vynechat a appka funguje dál. Při odstoupení od smlouvy nebo reklamaci potřebujeme tvé jméno a e-mail, a pokud ho znáš, i číslo objednávky, jinak je nedokážeme vyřídit."}`),terms:JSON.parse(`{"title":"Podmínky používání","version":"Verze {version}","providerTitle":"Kdo appku poskytuje","providerText":"Appku Vestie a předplatné Vestie+ poskytuje IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, IČO 47321547, DIČ 2023812813, IČ DPH SK2023812813 (registrace podle § 7a slovenského zákona o DPH, nejsme plátcem DPH), zapsaná v obchodním rejstříku Městského soudu Bratislava III, oddíl Sro, vložka č. 90506/B. Kontakt: support@vestibularnamigrena.sk, tel. +421 902 811 486.\\nTyto podmínky upravují používání appky a předplatného Vestie+. Jak zacházíme s tvými údaji, popisují samostatné Zásady ochrany soukromí.","appTitle":"Co appka je","appText":"Vestie je osobní deník. Zapisuješ si do něj příznaky, epizody, léky, spánek a další údaje a appka z nich ukazuje přehledy, možné souvislosti a report, který můžeš ukázat lékaři. Základní verze je zdarma. Appka je určená pro lidi od 16 let. Vestie+ si může předplatit zletilý člověk nebo nezletilý se souhlasem zákonného zástupce.","healthTitle":"Appka není zdravotnický prostředek","healthText":"Appka nediagnostikuje, neléčí, nedoporučuje léky ani jejich dávkování a nenahrazuje lékaře. Možné souvislosti vycházejí jen z tvých záznamů, ne z lékařského posouzení, a mohou být náhodné. Upozornění na počasí vycházejí jen z předpovědi počasí a ze změn, které máš v appce zvolené. Neříkají nic o tvém zdraví. O léčbě se vždy raď s lékařem. Při náhlých, silných nebo neobvyklých potížích vyhledej lékařskou pomoc nebo volej 155 či 112.","useTitle":"Jak můžeš appku používat","useText":"Appku můžeš používat pro svou osobní potřebu. Appka, její texty a ilustrace i značky Vestie a Vestibulárna migréna jsou chráněné. Patří jejich vlastníkům a my je používáme s jejich souhlasem. Nesmíš je kopírovat, upravovat ani dál šířit bez povolení, kromě případů, které dovoluje zákon. Nesmíš obcházet předplatné ani zasahovat do fungování appky.","plusTitle":"Co obsahuje Vestie+","plusText":"Vestie+ přidává k bezplatné verzi počasí a tlak vzduchu podle přibližné polohy, upozornění na počasí, hledač souvislostí, pokročilé statistiky, propojení se zdravotními aplikacemi (spánek, kroky a tréninky) a rozšířený report pro lékaře. Aktuální rozsah je popsaný v nabídce Vestie+ v appce. Funkce, které potřebují internet nebo jiné aplikace, fungují jen tehdy, když jsou dostupné (viz Služby jiných poskytovatelů).\\nVestie+ funguje v telefonech s Androidem 8.0 nebo novějším. Počasí a tlak vzduchu potřebují připojení k internetu a povolení přibližné polohy, propojení se zdravím aplikaci Health Connect. Appka nemá technickou ochranu proti kopírování.","paymentTitle":"Cena, platba a obnovování","paymentText":"Vestie+ si předplácíš na měsíc nebo na rok. Cenu včetně DPH vidíš v appce a v obchodě ještě před nákupem. Platbu vyřizuje Google Play (na iPhonu App Store) podle svých podmínek, tvé platební údaje nevidíme.\\nSmlouva se uzavírá na zvolené období a na jeho konci se předplatné samo obnoví o další stejné období a znovu zaplatí, dokud ho nezrušíš. Cenu můžeme změnit. O zvýšení se dozvíš předem a nová cena se tě týká až tehdy, když ji v Google Play (na iPhonu v App Store) odsouhlasíš. Pokud ji neodsouhlasíš, předplatné na konci aktuálního období skončí a nic dalšího nezaplatíš. Pokud se platba nepodaří, obchod může předplatné po opakovaných pokusech ukončit.\\nPokud nabídka obsahuje zkušební dobu zdarma, první platba proběhne až po jejím skončení. Pokud předplatné během zkušební doby zrušíš, nezaplatíš nic. Zkušební dobu nabízí obchod jen jednou na jeden účet, společně pro oba plány. Promo kód může dát zkušební dobu jiné délky, a to i tomu, kdo ji už měl. Platí délka, kterou ti Google Play ukáže před potvrzením, a po jejím skončení se předplatné obnovuje a platí stejně.","contractTitle":"Uzavření smlouvy a jazyk","contractText":"Smlouvu o Vestie+ uzavřeš v nákupním okně Google Play, když potvrdíš předplatné. U promo kódu uplatněného v Obchodě Play ji uzavřeš potvrzením tam a potvrzení od appky dostaneš po návratu do ní. Před potvrzením můžeš plán změnit nebo nákup zrušit. Potvrzení objednávky ti pošle Google Play e-mailem. Hned po nákupu ti appka ukáže potvrzení s hlavními podmínkami a lhůtou pro odstoupení, které si můžeš uložit do souboru. Najdeš ho i později přes Vestie+ → Potvrzení předplatného. Tyto podmínky jsou vždy v appce i na webu vestibularnamigrena.sk/vestie/podmienky.\\nSmlouvu uzavíráš ve slovenštině, češtině nebo angličtině podle jazyka appky a rozhodující je znění v tomto jazyce.","cancelTitle":"Zrušení předplatného","cancelText":"Předplatné zrušíš kdykoli v nastavení předplatných v obchodě. Z appky se tam dostaneš přes Vestie+ → Spravovat v Google Play. Odinstalováním appky ani smazáním údajů se předplatné nezruší.\\nPo zrušení ti Vestie+ zůstane do konce zaplaceného období nebo zkušební doby a další platba už neproběhne. Pak se appka vrátí do bezplatné verze a všechny tvé záznamy zůstanou v telefonu.","withdrawalTitle":"Odstoupení od smlouvy a vrácení peněz","withdrawalText":"Jako spotřebitel můžeš od smlouvy o Vestie+ odstoupit bez udání důvodu do 14 dní od jejího uzavření, tedy od začátku předplatného. Pokud předplatné začíná zkušební dobou, lhůta zahrnuje i ji: při 7denní zkušební době ti po první platbě zbývá ještě nejméně 7 dní. Při delší zkušební době z promo kódu může lhůta uplynout ještě během ní, předplatné však můžeš do konce zkušební doby kdykoli bezplatně zrušit. Odstoupit můžeš formulářem na vestibularnamigrena.sk/vestie/odstupenie, který otevřeš i z appky přes Vestie+ → Odstoupit od smlouvy zde. Vyplníš jméno a e-mail (číslo objednávky z potvrzení od Google Play, které začíná GPA., jen pokud ho znáš) a potvrdíš tlačítkem „Potvrdiť odstúpenie od zmluvy“. Oznámení se odešle hned a na tvůj e-mail přijde potvrzení s jeho textem, datem a časem. Formulář funguje bez přihlášení, i když appku už nemáš. Odstoupit můžeš i zprávou na support@vestibularnamigrena.sk nebo vzorovým formulářem níže; i tehdy ti doručení bez zbytečného odkladu potvrdíme e-mailem. Lhůta je dodržena, pokud oznámení odešleš nejpozději v její poslední den. Pokud odstoupíš během zkušební doby, předplatné zrušíme a nic nezaplatíš. Pokud už proběhla platba, vrátíme ti celou částku přes Google Play stejným způsobem platby, nejpozději do 14 dní od doručení tvého oznámení. Vestie+ můžeš používat hned a přesto dostaneš zpět celou částku, za dny používání nic nestrháváme. Vestie+ se po odstoupení vypne.\\nPo uplynutí 14 dní se za započaté období peníze nevracejí. Automatické obnovení předplatného není nová smlouva, proto při něm nová lhůta nevzniká. Výjimkou jsou jen případy podle částí Změny appky a podmínek a Reklamace a spory. Nezávisle na tom může Google Play podle svých pravidel vrátit peníze i sám, například při žádosti krátce po platbě.","formTitle":"Vzorový formulář pro odstoupení od smlouvy","formText":"Vyplň a pošli tento formulář jen tehdy, pokud chceš od smlouvy odstoupit.\\nKomu: IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, support@vestibularnamigrena.sk\\nTímto oznamuji, že odstupuji od smlouvy o poskytnutí této služby: předplatné Vestie+\\nDatum objednání:\\nČíslo objednávky (GPA.):\\nJméno a příjmení:\\nAdresa:\\nPodpis (jen pokud se formulář podává v listinné podobě):\\nDatum:","dataTitle":"Tvé záznamy","dataText":"Tvé záznamy jsou jen v tvém telefonu. Nemáme k nim přístup, proto je nedokážeme obnovit, přenést ani vrátit. O zálohu se staráš ty (Profil → Záloha údajů). Pokud zapomeneš PIN nebo heslo k záloze, údaje obnovit nelze.","servicesTitle":"Služby jiných poskytovatelů","servicesText":"Počasí a tlak poskytuje OpenWeather, spánek, kroky a tréninky čte appka z Health Connect nebo Apple Zdraví a platby vyřizuje Google Play nebo App Store. Jejich dostupnost ani přesnost neovlivníme a předpověď počasí se může mýlit. Když služba není dostupná, appka ukáže poslední skutečné údaje s časem, odkdy jsou, nebo řekne, že údaje nemá. Odkazy na web a komunitu (Facebook, Instagram, Discord) vedou mimo appku, kde platí pravidla dané služby.","liabilityTitle":"Odpovědnost","liabilityText":"Appku připravujeme pečlivě, ale nemůžeme zaručit, že bude vždy bez chyb a bez přerušení. Pokud Vestie+ nefunguje, jak má, máš práva podle části Reklamace a spory. Za škodu odpovídáme podle zákona, ne však za ztrátu údajů, kterou jsme nezpůsobili, například při ztrátě telefonu bez zálohy. Appka nenahrazuje lékaře, proto rozhodnutí o léčbě vždy konzultuj s ním. Tím nejsou dotčena tvá zákonná práva spotřebitele ani odpovědnost za škodu způsobenou úmyslně nebo na zdraví.","changesTitle":"Změny appky a podmínek","changesText":"Appku můžeme měnit a vylepšovat, pokud je k tomu důvod, například bezpečnost, změna zákona, změna služby jiného poskytovatele nebo lepší fungování appky. Za změnu nic nedoplácíš. Pokud by změna tvůj přístup k Vestie+ nebo jeho používání více než nepatrně zhoršila nebo pokud bychom Vestie+ ukončili, upozorníme tě v appce předem. Do 30 dní od upozornění nebo od změny, podle toho, co nastane později, můžeš smlouvu bezplatně ukončit a vrátíme ti peníze za nevyužitou část zaplaceného období. O změnách těchto podmínek tě upozorníme v appce. Pokud s nimi nesouhlasíš, můžeš předplatné zrušit a do konce zaplaceného období pro tebe platí původní podmínky.","complaintsTitle":"Reklamace a spory","complaintsText":"Pokud Vestie+ nefunguje, jak má, napiš na support@vestibularnamigrena.sk, co se děje. Přijetí reklamace ti potvrdíme e-mailem, chybu odstraníme bez zbytečného odkladu a reklamaci vyřídíme nejpozději do 30 dní. Výsledek ti pošleme e-mailem, a pokud reklamaci zamítneme, napíšeme i důvod. Pokud chybu v přiměřené době neodstraníme nebo je tak závažná, že nelze čekat, máš nárok na přiměřenou slevu nebo můžeš smlouvu ukončit. Při ukončení ti vrátíme peníze za období, kdy Vestie+ nefungovalo, i za nevyužitou část zaplaceného období, nejpozději do 14 dní od doručení tvého oznámení. Práva z vad máš po celou dobu, kdy ti Vestie+ poskytujeme.\\nAktualizace potřebné k tomu, aby Vestie+ fungovalo v souladu se smlouvou, zpřístupníme v obchodě. Pokud si je navzdory upozornění nenainstaluješ, neodpovídáme za chybu, kterou by aktualizace odstranila.\\nPokud nejsi spokojený/spokojená s vyřízením nebo si myslíš, že jsme porušili tvá práva, můžeš nás na support@vestibularnamigrena.sk požádat o nápravu. Pokud tvou žádost zamítneme nebo na ni do 30 dní neodpovíme, můžeš podat návrh na alternativní řešení sporu Slovenské obchodní inspekci (soi.sk) nebo jinému subjektu ze seznamu Ministerstva hospodářství SR (mhsr.sk). Dozor nad ochranou spotřebitele vykonává Slovenská obchodní inspekce.","lawTitle":"Rozhodné právo","lawText":"Tyto podmínky se řídí právem Slovenské republiky. Pokud žiješ v jiné zemi Evropské unie, zůstává ti i ochrana, kterou ti dávají závazné předpisy tvé země."}`),dataDeletion:{title:`Smazání údajů`,version:`Verze {version}`,appTitle:`Čeho se to týká`,appText:`Vestie je deník pro vestibulární migrénu a závratě. Vydává ho IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava. Appka nemá účet ani přihlášení. Tvé záznamy jsou jen v tvém telefonu a my k nim nemáme přístup, proto je smažeš přímo v appce.`,inAppTitle:`Smazání záznamů v appce`,inAppText:`1. Otevři Vestie a ťukni na ikonu profilu vpravo nahoře.
2. V části Soukromí ťukni na Smazat všechna data a potvrď.
Natrvalo se smažou všechny záznamy, nastavení i PIN v tomto telefonu. Stejně to udělá Odvolat souhlas ve stejné části nebo odinstalování appky. Zálohy a exporty, které sis uložil/a mimo appku, smaž tam, kde jsou uložené.`,emailTitle:`Smazání údajů, které máme my`,emailText:`Pokud jsi nám psal/a, napiš na support@vestibularnamigrena.sk, že chceš smazat své údaje. Smažeme tvé e-maily a ostatní údaje o tobě, které nemusíme uchovávat, a do jednoho měsíce ti to potvrdíme. Přibližnou polohu pro počasí posílá appka přímo poskytovateli počasí OpenWeather, my ji nedostáváme. Technické údaje o nákupu (diagnostiku) zpracovává Google.`,keptTitle:`Co uchováváme i po žádosti`,keptText:`Oznámení o odstoupení od smlouvy a reklamaci (jméno, číslo objednávky, e-mail) uchováváme 3 roky, dokud se z nich dají uplatnit nároky. Účetní doklady k předplatnému Vestie+ uchováváme 10 let, jak ukládá zákon o účetnictví. Pak je smažeme. Předplatné zrušíš a historii nákupů spravuješ v Google Play.`,moreTitle:`Více informací`,moreText:`Podrobnosti jsou v zásadách ochrany soukromí: https://www.vestibularnamigrena.sk/vestie/zasady/`},profileSetup:{title:`Vytvoř si profil`,lead:`Profil existuje jen v tomto telefonu - bez e-mailu a hesla na internetu. Přihlašovat se budeš PIN kódem.`,pinTitle:`Přihlašovací PIN`,pinText:`V dalším kroku si nastavíš 6místný PIN. Budeš se jím přihlašovat a zároveň zašifruje tvé údaje v telefonu.`,nameLabel:`Jak ti máme říkat?`,namePlaceholder:`Tvé jméno`,nameHint:`Nepovinné. Uvidíš ho v pozdravu na domovské obrazovce.`,pinAlready:`PIN už máš nastavený. Změnit ho můžeš v Profil → Zabezpečení.`},pin:{progress:`Zadáno {n} z {total} číslic`,keypad:`Klávesnice pro PIN`,delete:`Smazat číslici`,prompt:{current:`Zadej svůj současný PIN`,new:`Zvol si 6místný PIN`,confirm:`Zopakuj PIN pro kontrolu`},title:{set:`Nastav si přihlašovací PIN`,change:`Změna PINu`,disable:`Vypnutí PINu`},setLead:`Budeš se jím přihlašovat a zároveň zašifruje tvé údaje v telefonu. Pokud ho zapomeneš, údaje nelze obnovit - my k nim nemáme přístup.`,checking:`Ověřuji…`,wrong:`Nesprávný PIN. Zkus to znovu.`,blocked:`Příliš mnoho nesprávných pokusů. Zkus to znovu za {time}.`,weak:`Tento PIN se dá snadno uhodnout, například datum, řada čísel nebo opakující se číslice. Zvol jiný.`,mismatch:`PINy se neshodují. Zvol si PIN znovu.`,saving:`Šifruji údaje…`,enabled:`PIN je nastavený, údaje jsou zašifrované`,changed:`PIN byl změněn`,disabled:`PIN je vypnutý`,blockedSeconds:`Příliš mnoho nesprávných pokusů. Zkus to znovu za {n} s.`,deviceError:`PIN se teď nepodařilo ověřit. Zkus to znovu.`,keystoreError:`Telefon teď nedokázal PIN bezpečně uložit, nic se nezměnilo. Zopakuj nový PIN a zkus to znovu.`,storageError:`Změnu se nepodařilo uložit do telefonu, nic se nezměnilo. Uvolni místo v telefonu a zkus to znovu.`,unlockError:`Přihlášení se teď nepodařilo. Zkus to znovu.`},lock:{title:`Přihlas se`,lead:`Zadej svůj PIN`,forgot:`Zapomenutý PIN?`,forgotTitle:`Zapomenutý PIN`,forgotText:`PIN nelze obnovit - tvé údaje jsou zašifrované jen v tomto telefonu a my k nim nemáme klíč. Můžeš je jen smazat a začít znovu.`,forgotConfirm:`Smazat vše a začít znovu`,moved:{title:`Údaje jsou z jiného telefonu`,text:`Když je zapnutý PIN, údaje se dají otevřít jen v telefonu, ve kterém vznikly. Po přenosu do nového telefonu se proto neotevřou ani se správným PINem.`,backup:`Pokud máš zálohu, začni znovu a po úvodu ji obnov v Profil → Záloha údajů. Pokud ještě máš starý telefon, vytvoř zálohu v něm. Údaje v něm zůstaly tak, jak byly.`,action:`Začít znovu`,confirmTitle:`Začít znovu?`,confirmText:`Údaje přenesené z jiného telefonu se z tohoto telefonu smažou. Záznamy pak obnovíš ze zálohy.`,confirm:`Smazat a začít znovu`}},security:{title:`Zabezpečení`,pin:`Přihlašování PINem`,pinOnHint:`Údaje jsou v telefonu zašifrované a appka je bez PINu neotevře.`,pinOffHint:`Bez PINu se do appky dostane kdokoli s tvým odemčeným telefonem.`,changePin:`Změnit PIN`,autoLock:`Automaticky odhlásit`,autoLockOptions:{m0:`Hned po odchodu z appky`,m1:`Po 1 minutě`,m5:`Po 5 minutách`,m15:`Po 15 minutách`},biometrics:`Odemykání obličejem nebo otiskem prstu`,biometricsHint:`Dostupné v mobilní aplikaci.`},privacy:{deviceOnly:`Záznamy jsou jen v tomto telefonu`,deviceOnlyHint:`Appka záznamy o zdraví nikam neodesílá a my k záznamům v appce nemáme přístup.`,export:`Exportovat moje údaje`,exportHint:`Čitelný soubor JSON se všemi záznamy, například pro přenos jinam. Není zašifrovaný.`,exportDone:`Soubor s údaji je připravený`,consent:`Souhlas se zpracováním údajů`,consentGiven:`Udělen {date}`,withdraw:`Odvolat souhlas`,withdrawTitle:`Odvolat souhlas?`,withdrawText:`Bez souhlasu appka nemůže uchovávat tvé údaje o zdraví. Odvoláním se natrvalo smažou všechny údaje v tomto telefonu. Zálohy a exporty, které máš uložené jinde, a oprávnění v nastavení telefonu zůstávají.`,withdrawConfirm:`Odvolat a smazat údaje`,backupFirst:`Nejdřív udělat zálohu`,plusNotCancelled:`Předplatné Vestie+ se tím nezruší. Pokud ho už nechceš, zruš ho v {store}, jinak se bude dál obnovovat.`,exportFailed:`Soubor se nepodařilo vytvořit. Zkus to znovu.`,importTitle:`Obnovit údaje ze souboru?`,importText:`Všechny záznamy v tomto telefonu se nahradí záznamy ze souboru. Předplatné a PIN se nezmění.`,importConfirm:`Obnovit`,importDone:`Údaje jsou obnovené`},backup:{title:`Záloha údajů`,profileHint:`Soubor chráněný heslem. Z něj obnovíš záznamy, například v novém telefonu.`,lead:`Appka nemá server, tvé záznamy jsou jen v tomto telefonu. Zálohu si ulož mimo něj, například na Disk Google nebo do počítače. Když telefon vyměníš nebo ztratíš, obnovíš z ní všechny záznamy. Pokud máš zapnutý PIN, přímý přenos do nového telefonu s Androidem nestačí, záznamy v něm otevřeš jen ze zálohy.`,lastAt:`Poslední záloha: {date}`,never:`Zatím sis zálohu nevytvořil/a.`,createTitle:`Vytvořit zálohu`,password:`Heslo k záloze`,passwordHint:`Alespoň {n} znaků. Nejsnáze si zapamatuješ tři nebo čtyři slova, která spolu nesouvisí. Nepoužívej svůj PIN ani heslo, které máš jinde.`,passwordRepeat:`Zopakuj heslo`,passwordWarning:`Heslo si zapamatuj nebo zapiš na bezpečné místo. Bez něj se záloha nedá otevřít ani obnovit a nikdo ti ho nedokáže zjistit.`,create:`Vytvořit zálohu`,creating:`Vytvářím zálohu…`,created:`Záloha je hotová. Ulož si ji mimo telefon.`,failed:`Zálohu se nepodařilo vytvořit. Zkus to znovu.`,fileName:`zaloha`,restoreTitle:`Obnovit ze zálohy`,restore:`Vybrat soubor se zálohou`,restoreHint:`Například v novém telefonu. Záznamy v tomto telefonu se nahradí záznamy ze zálohy.`,restoreLead:`Záloha je zašifrovaná. Zadej heslo, které sis k ní zvolil/a.`,restoreLeadDate:`Záloha z {date} je zašifrovaná. Zadej heslo, které sis k ní zvolil/a.`,restoreSubmit:`Obnovit`,reminderTitle:`Připomínka`,reminder:`Připomínat zálohu`,reminderHint:`Jednou za měsíc se na obrazovce Dnes ukáže krátká připomínka.`,privacy:`Záloha se sama nikam neodesílá. Kam ji uložíš, rozhoduješ ty. Je zašifrovaná heslem, které znáš jen ty.`,errors:{tooShort:`Heslo musí mít alespoň {n} znaků.`,mismatch:`Hesla se neshodují.`,passwordRequired:`Zadej heslo k záloze.`,wrongPassword:`Nesprávné heslo nebo poškozený soubor.`,invalidFile:`Tento soubor se nedá načíst. Vyber zálohu nebo export z appky.`,newerVersion:`Tato záloha je z novější verze appky. Aktualizuj appku a obnov ji znovu.`,weak:`Toto heslo se dá snadno uhodnout, například běžné slovo, rok, řada čísel nebo opakování. Zkus tři nebo čtyři slova, která spolu nesouvisí.`,tooLarge:`Soubor je příliš velký na zálohu z appky. Vyber zálohu nebo export z appky.`},card:{title:`Zálohuj si své záznamy`,textNever:`Záznamy jsou jen v tomto telefonu. Pokud ho ztratíš nebo vyměníš, bez zálohy o ně přijdeš.`,textOld:`Poslední záloha je z {date}. Vytvoř si novou, ať máš v bezpečí i novější záznamy.`,action:`Vytvořit zálohu`,later:`Teď ne`},cloudWarning:`Když zálohu uložíš na Google Disk nebo ji pošleš e-mailem, chrání ji jen toto heslo. Kdo soubor získá, může ho zkoušet uhodnout, kolikrát chce.`},plural:{entries:{one:`{n} záznam`,few:`{n} záznamy`,other:`{n} záznamů`},times:{other:`{n}×`},days:{one:`{n} den`,few:`{n} dny`,other:`{n} dní`},weeks:{one:`{n} týden`,few:`{n} týdny`,other:`{n} týdnů`},months:{one:`{n} měsíc`,few:`{n} měsíce`,other:`{n} měsíců`},years:{one:`{n} rok`,few:`{n} roky`,other:`{n} let`},episodes:{one:`{n} epizoda`,few:`{n} epizody`,other:`{n} epizod`},hardDays:{one:`{n} těžší den`,few:`{n} těžší dny`,other:`{n} těžších dní`}},community:{title:`Komunita a podpora`,lead:`Nemusíš na to být sám/sama. V naší komunitě sdílíme vlastní zkušenosti, podržíme se a doporučujeme si specialisty.`,facebook:`Facebooková skupina`,facebookHint:`Zkušenosti, otázky a vzájemná podpora`,instagram:`Instagram`,instagramHint:`@vestibularnamigrena`,discord:`Discord`,discordHint:`Rozhovory s komunitou v reálném čase`,webTitle:`Články na našem webu`,webText:`O diagnóze, léčbě a životě s vestibulární migrénou.`,webUrl:`www.vestibularnamigrena.sk`,external:`(otevře se mimo aplikaci)`,note:`Zkušenosti a doporučení z komunity nenahrazují vyšetření a radu lékaře.`,soon:`Brzy`},episodeTypes:{vestibular:`Vestibulární epizoda`,migraine_headache:`Migréna s bolestí hlavy`,migraine_no_headache:`Migréna bez bolesti hlavy`,other:`Jiné`,unsure:`Nevím`},relief:{rest:`Odpočinek`,sleep:`Spánek`,dark_room:`Odpočinek v tmavé místnosti`,hydration:`Pití vody`,relaxation:`Relaxace nebo meditace`,cold_compress:`Studený obklad`,warm_compress:`Teplý obklad`,shower:`Sprcha`,food:`Jídlo`,other:`Jiné`},impact:{work_study:`Práce nebo studium`,sleep:`Spánek`,daily_activities:`Běžné denní činnosti`,social:`Kontakt s rodinou a přáteli`,movement:`Pohyb a fyzické aktivity`,rest:`Odpočinek a relaxace`,other:`Jiné`,none:`Epizoda mě výrazně neomezila`},episodeFlow:{typeTitle:`Jaká to byla epizoda?`,typeLead:`Všechno v podrobnostech je nepovinné. Co nevíš, přeskoč a doplň později.`,intensity:`Celková intenzita`,symptomsTitle:`Jaké příznaky se objevily?`,symptomsLead:`Vyber jeden nebo více. Sílu každého zadáš v dalším kroku.`,date:`Datum`,time:`Čas`,triggersTitle:`Co ji mohlo spustit?`,triggersLead:`Vyber všechno, co se tě týká. Jde o možné souvislosti, ne potvrzené příčiny. Můžeš vybrat více možností.`,customTrigger:`Vlastní spouštěč`,customTriggerPlaceholder:`Napiš, co to bylo`,medsTitle:`Užil/a jsi během epizody lék?`,medsLead:`Označ léky a kdy jsi je užil/a. Užití se uloží i do Léčby.`,medsLogged:`Už zaznamenané během epizody`,medsNone:`Zatím nemáš přidané žádné léky.`,addMed:`Přidat lék`,medsWhen:`Kdy jsi je užil/a`,medsOutside:`Čas musí být během epizody.`,helped:`Pomohlo to?`,reliefTitle:`Co ti přineslo úlevu?`,summaryTitle:`Shrnutí epizody`,summaryLead:`Zkontroluj, co jsi vyplnil/a. Každou část můžeš upravit.`,summaryMissing:`Ještě můžeš doplnit`,save:`Uložit epizodu`,saved:`Epizoda byla uložena`,edit:`Upravit`,sections:{type:`Typ`,intensity:`Intenzita`,time:`Čas`,symptoms:`Příznaky`,triggers:`Možné spouštěče`,meds:`Léky`,helped:`Pomohlo to?`,relief:`Úleva`,impact:`Omezení`},reliefLead:`Můžeš vybrat více možností.`,reliefOther:`Co ti ještě pomohlo?`,reliefOtherPlaceholder:`Napiš, co to bylo`,impactTitle:`Jak tě epizoda omezila?`,impactLead:`Ve kterých oblastech každodenního života jsi pocítil/a její vliv?`,impactOther:`Co ještě epizoda ovlivnila?`,impactOtherPlaceholder:`Napiš, co to bylo`},symptomInfo:{open:`Co znamená {name}?`,close:`Rozumím`,dizziness:`Pocit omámení, nejistoty nebo ztráty rovnováhy. Můžeš mít pocit, že se ti zatočila hlava, cítíš se na omdlení nebo si nejsi jistý/jistá při stání či chůzi.`,vertigo:`Falešný pocit pohybu, i když se ve skutečnosti nehýbeš. Můžeš mít pocit, že se točíš ty, že se otáčí místnost nebo že se okolní prostředí pohybuje.`,brain_fog:`Stav, kdy máš problém soustředit se, jasně přemýšlet nebo zpracovávat informace. Můžeš mít pocit, že ti to myslí pomaleji, hůř hledáš slova nebo se hůř orientuješ v myšlenkách.`,visual_sensitivity:`Zvýšená citlivost na zrakové podněty. Pohybující se obrazy, rušné prostředí, vzory, davy lidí nebo obrazovky mohou vyvolávat závrať, nevolnost nebo dezorientaci.`,tinnitus:`Vnímání zvuku v jednom nebo obou uších, i když v okolí není žádný skutečný zdroj zvuku. Může jít o pískání, hučení, bzučení nebo šumění.`,rocking:`Pocit, jako by se tvé tělo nebo okolí jemně houpalo, kolébalo ze strany na stranu nebo pohybovalo dopředu a dozadu, podobně jako na lodi.`,floating:`Pocit, jako by ses vznášel/a a neměl/a pevný kontakt se zemí.`,unsteadiness:`Pocit nejistoty při stání nebo chůzi, jako bys ztrácel/a rovnováhu, vychyloval/a se do stran nebo potřeboval/a oporu při pohybu.`},quickIntake:{title:`Který lék jsi užil/a?`,lead:`Vyber lék. V dalším kroku zadáš čas a jestli ti pomohl.`,add:`Přidat nový lék`,empty:`Zatím nemáš přidané žádné léky. Přidej lék a pak zaznamenáš jeho užití.`},plus:JSON.parse(`{"name":"Vestie+","lockedLabel":"Součást Vestie+","tryChip":"Vyzkoušet","demoChip":"Ukázka","features":{"weather":{"title":"Počasí a tlak","text":"Počasí a atmosférický tlak se automaticky zaznamenávají podle tvé polohy."},"forecast":{"title":"Upozornění na počasí","text":"Předem tě upozorní na předpovídané výraznější změny atmosférického tlaku, teploty nebo vlhkosti."},"finder":{"title":"Hledač souvislostí","text":"Porovná dny s potížemi a bez nich a ukáže možné souvislosti."},"stats":{"title":"Pokročilé statistiky","text":"Sleduj dlouhodobý vývoj, časy výskytu epizod a přehled užívání léků po měsících."},"health":{"title":"Propojení se zdravotními aplikacemi","text":"Automatické zaznamenávání spánku, kroků a tréninků přes Health Connect včetně údajů z podporovaných hodinek.","textIos":"Automatické zaznamenávání spánku, kroků a tréninků přes Apple Zdraví včetně údajů z podporovaných hodinek."},"report":{"title":"Rozšířený report pro lékaře","text":"Rozšířený report s údaji o počasí, atmosférickém tlaku, fyzické aktivitě a možných souvislostech."}},"periods":{"d90":"90 dní","d180":"6 měsíců","d365":"12 měsíců"},"plans":{"yearly":{"name":"Ročně","per":"ročně","hint":"V přepočtu {monthly} měsíčně, {trial} zdarma","hintNoTrial":"V přepočtu {monthly} měsíčně","badge":"Ušetříš {percent} %","cta":"Vyzkoušet {trial} zdarma","ctaNoTrial":"Předplatit za {price} ročně","terms":"{trial} zdarma, pak {price} ročně. Předplatné se obnovuje automaticky. Pokud ho v {store} zrušíš před koncem zkušební doby, nic nezaplatíš.","termsNoTrial":"{price} ročně. Předplatné se obnovuje automaticky, dokud ho v {store} nezrušíš."},"monthly":{"name":"Měsíčně","per":"měsíčně","hint":"{trial} zdarma, zrušíš kdykoli","hintNoTrial":"Zrušíš kdykoli","cta":"Vyzkoušet {trial} zdarma","ctaNoTrial":"Předplatit za {price} měsíčně","terms":"{trial} zdarma, pak {price} měsíčně. Předplatné se obnovuje automaticky. Pokud ho v {store} zrušíš před koncem zkušební doby, nic nezaplatíš.","termsNoTrial":"{price} měsíčně. Předplatné se obnovuje automaticky, dokud ho v {store} nezrušíš."}},"paywall":{"title":"Více přehledu díky rozšířenému sledování","lead":"Vestie+ ti přináší sledování počasí a tlaku, upozornění na změny počasí a porovnání, které ukáže možné souvislosti v tvých záznamech. Základní deník zůstává zdarma.","choosePlan":"Vyber si předplatné","renewal":"Ceny jsou včetně DPH. Platbu vyřídí {store}. Předplatné můžeš kdykoli zrušit v nastavení {store}. Zrušení platí ke konci zaplaceného období nebo zkušební doby a Vestie+ ti do té doby zůstane.","withdrawal":"Od smlouvy můžeš odstoupit bez udání důvodu do 14 dní od začátku předplatného, i když začíná zkušební dobou, a vrátíme ti celou částku. Odstoupit můžeš z appky (Vestie+ → Odstoupit od smlouvy zde) formulářem na našem webu. Podrobnosti jsou v podmínkách používání.","acceptTerms":"Pokračováním přijímáš {terms}.","acceptTermsLink":"podmínky používání","loadingPrices":"Načítám ceny…","pricesFailed":"Ceny se nepodařilo načíst. Zkontroluj připojení k internetu a zkus to znovu.","retryPrices":"Zkusit znovu","restored":"Předplatné už máš, Vestie+ je znovu zapnuté.","freeTitle":"Základní deník zůstává zdarma","freeText":"Záznamy příznaků a epizod, kalendář, přehledy, léky, spánek i report pro lékaře. Když předplatné skončí, tvé záznamy zůstanou tvé.","demoNote":"V tomto náhledu se nic neplatí.","restore":"Obnovit nákup","redeem":"Mám promo kód","disclaimer":"Vestie+ není zdravotnický prostředek. Neposkytuje diagnózu ani léčbu a nenahrazuje konzultaci s lékařem.","notNow":"Teď ne","nativeOnly":"Nákup bude dostupný v mobilní appce.","nothingToRestore":"Nenašli jsme žádný nákup k obnovení.","purchaseFailed":"Nákup se nepodařil. Zkus to znovu později.","purchasePending":"Platba se ještě zpracovává. Vestie+ se zapne, až ji obchod potvrdí.","provider":"Poskytovatel: IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, IČO 47321547, support@vestibularnamigrena.sk.","verifyNeeded":"Předplatné Vestie+ se už delší dobu nepodařilo ověřit v {store}. Připoj se k internetu a ťukni na Obnovit nákup. Tvé záznamy zůstávají."},"redeem":{"title":"Promo kód","single":"Kód na jedno použití zadáš v {store}: ťukni na tlačítko níže, zadej kód a potvrď. Když se vrátíš do appky, Vestie+ se zapne samo.","promo":"Kód akce, například z komunity, zadáš při nákupu: vyber plán, pokračuj k nákupu a v okně {store} ťukni na způsob platby a pak na Uplatnit kód.","trial":"I s kódem jde o zkušební dobu zdarma, po které se předplatné obnovuje a platí. Její délku ti {store} ukáže před potvrzením.","open":"Otevřít {store}","preview":"V náhledu se kód neuplatňuje. V appce se otevře {store}."},"manage":{"title":"Tvoje Vestie+","lead":"Všechno na jednom místě. Každou funkci můžeš kdykoli zapnout nebo vypnout.","welcomeTitle":"Vítej ve Vestie+","welcomeLead":"Počasí a tlak si zapni jako první. Ostatní funkce najdeš v seznamu.","features":"Funkce","subscription":"Předplatné","trialUntil":"Zkušební doba do {date}","since":"Aktivní od {date}","cancel":"Zrušit předplatné","cancelHint":"Tvé záznamy zůstanou v telefonu.","cancelTitle":"Zrušit Vestie+?","cancelText":"Funkce Vestie+ se uzamknou. Všechny záznamy včetně zaznamenaného počasí a tlaku ti zůstanou.","cancelConfirm":"Zrušit předplatné","cancelled":"Vestie+ je zrušené","toToday":"Pokračovat na Domů","enableWeather":"Zapnout počasí a tlak","manageStore":"Spravovat v Google Play","manageStoreHint":"Tady předplatné změníš nebo zrušíš. Tvé záznamy zůstanou v telefonu."},"change":{"row":"Přejít na roční plán","rowHint":"{price} ročně, v přepočtu {monthly} měsíčně","rowHintNoPrice":"Roční plán vychází levněji","title":"Přejít na roční plán?","price":"Roční plán za {price} ročně začne platit hned. Pak se obnovuje jednou za rok, dokud ho nezrušíš.","noPrice":"Roční plán začne platit hned. Cenu ti {store} ukáže před potvrzením. Pak se obnovuje jednou za rok, dokud ho nezrušíš.","billing":"Zaplatíš ho až v den, kdy by se jinak platil měsíční plán, takže nic neplatíš dvakrát. Zkušební doba, pokud ještě běží, ti zůstává.","confirm":"Změnu potvrdíš v okně {store}. Appka ti pak ukáže potvrzení ročního plánu se lhůtou pro odstoupení.","continue":"Pokračovat","done":"Máš roční plán","failed":"Plán se nepodařilo změnit. Zkus to znovu.","ended":"Předplatné už skončilo. Plán si můžeš vybrat znovu."},"withdraw":{"row":"Odstoupit od smlouvy zde","rowHint":"Bez udání důvodu do {date}. Vrátíme ti celou částku.","rowHintTrial":"Bez udání důvodu do {date}. Během zkušební doby nic nezaplatíš.","title":"Odstoupení od smlouvy","lead":"Od smlouvy o předplatném Vestie+ můžeš odstoupit bez udání důvodu do {date}. Odstoupení odešleš formulářem na našem webu, který se otevře v prohlížeči.","leadLate":"Lhůta 14 dní pro odstoupení bez udání důvodu už uplynula. Pokud si myslíš, že máš na odstoupení nárok z jiného důvodu, můžeš použít formulář nebo nám napsat.","note":"Appka přitom nic neodesílá ani neukládá. Odstoupit můžeš i e-mailem na {address} nebo vzorovým formulářem z podmínek používání. Formulář je i na vestibularnamigrena.sk/vestie/odstupenie, kdybys appku už neměl/a.","demoNote":"V tomto náhledu se formulář neotevírá a nic se neodesílá.","stepForm":"Ve formuláři vyplň jméno a e-mail. Číslo objednávky doplníme za tebe, pokud ho appka zná.","stepConfirm":"Potvrď tlačítkem „Potvrdiť odstúpenie od zmluvy“. Oznámení se odešle hned a potvrzení s datem a časem ti přijde e-mailem.","stepAfter":"Vrátíme ti celou částku přes Google Play do 14 dní a Vestie+ se vypne. Tvé záznamy zůstanou v telefonu.","stepAfterTrial":"Jsi ve zkušební době, proto předplatné zrušíme a nic nezaplatíš. Vestie+ se pak vypne a tvé záznamy zůstanou v telefonu.","openForm":"Pokračovat na formulář","openFailed":"Formulář se nepodařilo otevřít. Napiš nám na {address}."},"confirmation":{"row":"Potvrzení předplatného","rowHint":"Hlavní podmínky a lhůta pro odstoupení","title":"Potvrzení předplatného","lead":"Hlavní podmínky tvé smlouvy o Vestie+. Appka si potvrzení uložila ve znění ze dne, kdy vzniklo, a už ho nemění. Ulož si ho i do souboru, ať ho máš i po odinstalování appky.","plan":"Předplatné","price":"Cena","priceUnknown":"Podle potvrzení od {store}","started":"Začátek","trialEnd":"Zkušební doba do","order":"Číslo objednávky","withdrawUntil":"Odstoupit lze do","providerTitle":"Poskytovatel","providerText":"IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, IČO 47321547, DIČ 2023812813, IČ DPH SK2023812813 (registrace podle § 7a slovenského zákona o DPH, nejsme plátcem DPH), zapsaná v obchodním rejstříku Městského soudu Bratislava III, oddíl Sro, vložka č. 90506/B. Kontakt: {email}, tel. +421 902 811 486.","renewalTitle":"Obnovování a zrušení","renewalText":"Ceny jsou včetně DPH. Předplatné se na konci každého období samo obnoví a znovu zaplatí, dokud ho nezrušíš. Pokud začíná zkušební dobou, první platba proběhne až po jejím skončení, a pokud ho zrušíš dřív, nezaplatíš nic. Zrušíš ho kdykoli v nastavení předplatných v {store} (Vestie+ → {manage}). Vestie+ ti pak zůstane do konce zaplaceného období nebo zkušební doby.","withdrawalTitle":"Odstoupení od smlouvy","withdrawalText":"Od smlouvy můžeš odstoupit bez udání důvodu do {date}, tedy do 14 dní od začátku předplatného včetně zkušební doby. Odstoupit můžeš formulářem na vestibularnamigrena.sk/vestie/odstupenie (z appky přes Vestie+ → {row}), e-mailem na {email} nebo vzorovým formulářem níže. Pokud odstoupíš během zkušební doby, předplatné zrušíme a nic nezaplatíš. Pokud už proběhla platba, vrátíme ti celou částku přes {store} nejpozději do 14 dní od doručení oznámení. Za dny, kdy jsi Vestie+ používal/a, nic nestrháváme.","termsText":"Smlouva se řídí podmínkami používání ve verzi {version}. Jejich celé znění ze dne, kdy potvrzení vzniklo, je součástí uloženého potvrzení.","termsOpen":"Otevřít podmínky používání","save":"Uložit potvrzení","saved":"Potvrzení je uložené","saveFailed":"Potvrzení se nepodařilo uložit. Zkus to znovu.","fileName":"plus-potvrzeni","created":"Vytvořeno {time}","demoNote":"V tomto náhledu je předplatné jen ukázkové a nic se neplatí.","snapshotNote":"Znění uložené {time}"},"charts":{"legend":"Vysvětlivky grafu","showTable":"Zobrazit jako tabulku"},"weather":{"hpa":"{value} hPa","temps":"{min} až {max} °C","changeShort":"{value} oproti předchozímu dni","conditions":{"clear":"Jasno","partly":"Polojasno","cloudy":"Oblačno","fog":"Mlha","rain":"Déšť","snow":"Sníh","storm":"Bouřka"},"offLead":"Aplikace bude každý den zaznamenávat počasí a atmosférický tlak, abys je měl/a u svých záznamů a mohl/a je s nimi porovnat.","factRecord":"Od zapnutí se zaznamenává tlak, teplota, vlhkost a počasí každého dne. Zaznamenané dny zůstávají v telefonu. Dny před zapnutím se nedoplňují.","factLocation":"Při každé aktualizaci se společnosti OpenWeather Ltd. (Spojené království) odešle poloha zaokrouhlená na přibližně 10 km. Technicky přitom vidí i tvou IP adresu a model telefonu s verzí systému.","factHealth":"Žádné tvé záznamy se nikdy neodesílají.","factOff":"Kdykoli to můžeš vypnout.","enable":"Povolit polohu a zapnout","today":"Dnes","condition":"Počasí","temperature":"Teplota","humidity":"Vlhkost","humidityValue":"Vlhkost {value} %","forecastWord":"předpověď","estimateWord":"odhad","episodeWord":"epizoda","chartTitle":"Tlak v čase","rangeDays":"{n} dní","chartLabel":"Graf barometrického tlaku za posledních {n} dní a předpověď na nejbližší dny. Tečky označují dny s epizodou.","legendPressure":"Tlak","legendForecast":"Předpověď","legendEpisode":"Den s epizodou","colDay":"Den","colPressure":"Tlak","colChange":"Změna","colEpisode":"Epizoda","forecastTitle":"Předpověď na nejbližší dny","linkTitle":"Tlak a tvé záznamy","linkText":"V Hledači souvislostí si můžeš porovnat tlak se svými záznamy.","openFinder":"Otevřít hledač souvislostí","myLocation":"Podle tvé polohy","noData":"Pro dnešek zatím nejsou údaje o počasí.","settings":"Nastavení","updateLocation":"Aktualizovat teď","turnOff":"Vypnout počasí a tlak","turnOffHint":"Zaznamenané dny zůstanou.","turnOffTitle":"Vypnout počasí a tlak?","turnOffText":"Appka přestane zjišťovat počasí a zapomene tvou polohu. Dny, které se už zaznamenaly, zůstanou.","attribution":"Údaje o počasí poskytuje OpenWeather","disclaimer":"Údaje jsou z meteorologických modelů pro tvou přibližnou polohu a předpověď se může lišit od skutečnosti. Dny, kdy jsi appku neotevřel/a, jsou odhad z poslední předpovědi. Souvislost s počasím není důkazem příčiny.","loading":"Zjišťuji počasí…","enabled":"Počasí a tlak jsou zapnuté","errors":{"denied":"Bez povolení polohy to nepůjde. Povol ji v nastavení telefonu nebo prohlížeče.","unavailable":"Polohu se nepodařilo zjistit. Zkus to znovu.","network":"Počasí se nepodařilo načíst. Zkontroluj připojení k internetu.","setup":"Počasí v této verzi zatím není nastavené. Zkus to později."},"episodeDay":"Počasí a aktivita v ten den","updated":"Aktualizováno {time}. Údaje se obnovují samy.","stale":"Bez připojení. Poslední údaje jsou z {time}.","bands":{"low":"Nízký tlak","normal":"Běžný tlak","high":"Vyšší tlak","veryHigh":"Velmi vysoký tlak"},"bandRanges":{"low":"méně než 1000 hPa","normal":"1000 až 1020 hPa","high":"1021 až 1029 hPa","veryHigh":"1030 hPa a více"},"bandTitle":"Co znamenají hodnoty tlaku","bandNow":"teď","bandNote":"Hodnoty jsou orientační. Tlak je přepočítaný na hladinu moře stejně jako v předpovědích počasí, proto se dá porovnat i ve vyšší nadmořské výšce. Kromě samotné hodnoty appka ukazuje i změnu oproti předchozímu dni a hledač souvislostí porovnává dny, kdy se tlak změnil o 6 hPa a více."},"health":{"connected":"Propojeno","notConnected":"Nepropojeno","stepsValue":"{value} kroků","lead":"Spánek, kroky a tréninky se mohou načítat přímo z telefonu přes Health Connect. Zapisují tam i hodinky jako Garmin, Samsung či Fitbit.","leadIos":"Spánek, kroky a tréninky se mohou načítat přímo z telefonu přes Apple Zdraví. Zapisují tam i hodinky jako Apple Watch či Garmin.","providers":{"apple_health":"Apple Zdraví","health_connect":"Health Connect"},"typesTitle":"Co načítat","types":{"sleep":"Spánek","steps":"Kroky","workouts":"Tréninky"},"privacy":"Údaje se jen načtou do tohoto telefonu a nikam se neodesílají. Ručně zaznamenaný spánek se nepřepíše.","lastSync":"Naposledy načteno {time}","stepsToday":"Kroky dnes","sleepToday":"Spánek dnes v noci","stepsWeek":"Kroky za posledních 7 dní","sleepWeek":"Spánek za posledních 7 nocí (hodiny)","noValue":"bez záznamu","disconnect":"Odpojit","disconnectTitle":"Odpojit zdravotní aplikaci?","disconnectText":"Appka přestane načítat nové údaje. To, co se už načetlo, zůstane v tvých záznamech.","revokeHint":{"health_connect":"Appka zároveň zruší své oprávnění ke čtení údajů v Health Connect.","apple_health":"Oprávnění ke čtení údajů zrušíš v aplikaci Zdraví v části Sdílení."},"disconnectedToast":"Odpojeno","openSettings":"Nastavení","connectedToast":"Propojeno","connectTo":{"apple_health":"Propojit s Apple Zdraví","health_connect":"Propojit s Health Connect"},"browserOnly":"Webový prohlížeč k těmto údajům nemá přístup. Propojení funguje jen v mobilní appce, kde se údaje po povolení načítají samy. V tomto náhledu proto nic neukazujeme, aby tu nebyla vymyšlená čísla.","errors":{"denied":"Bez povolení se údaje načíst nedají. Povol je v nastavení telefonu.","unavailable":"Zdravotní aplikace není v tomto telefonu dostupná. Na Androidu si nainstaluj Health Connect."},"typesHint":"U tréninků se načte jen druh a trvání, například kolo, hokej nebo posilování. Chůze se počítá v krocích.","workouts":{"cycling":"Kolo","running":"Běh","walking":"Chůze","hiking":"Turistika","swimming":"Plavání","strength":"Posilování","hockey":"Hokej","soccer":"Fotbal","basketball":"Basketbal","volleyball":"Volejbal","teamSport":"Kolektivní sport","tennis":"Tenis","racket":"Raketový sport","yoga":"Jóga a strečink","dance":"Tanec","skiing":"Lyžování","skating":"Bruslení","climbing":"Lezení","rowing":"Veslování","cardio":"Kardio","combat":"Bojové sporty","other":"Jiná aktivita"},"workoutsWeek":"Tréninky za posledních 7 dní","workoutsNone":"Za posledních 7 dní tu není žádný trénink."},"finder":{"ofDays":"{a} z {b}","percent":"{n} %","factors":{"pressure_drop":"Den s poklesem tlaku o 6 hPa a více","pressure_rise":"Den s nárůstem tlaku o 6 hPa a více","humid":"Den s vysokou vlhkostí (85 % a více)","temp_swing":"Den se změnou teploty o 8 °C a více","short_sleep":"Noc kratší než 6 hodin","poor_sleep":"Noc se špatnou kvalitou spánku","high_steps":"Den s 12 000 kroky a více","low_steps":"Den s méně než 3 000 kroky","period":"Období kolem menstruace","workout":"Den s tréninkem 30 min a více"},"strength":{"strong":"Výraznější rozdíl","possible":"Možná souvislost","none":"Bez výrazného rozdílu","few":"Málo údajů"},"fewFactor":"Zatím to nastalo {n}×, k porovnání je to málo.","after":"Těžší den v ten den nebo druhý den","otherDays":"V ostatních dnech","lead":"Aplikace porovnává, jak často přišel těžší den v den, kdy se daný faktor objevil, nebo den po něm, a jak často, když se neobjevil. Za těžší den se považuje den s epizodou nebo příznakem s intenzitou alespoň {intensity}.","summary":"V tomto období je to {hard} z celkem {days}.","notEnough":"Zatím máš zaznamenáno {days} a {hard}. K porovnání je potřeba alespoň 30 dní a 5 těžších dní.","moreTitle":"Co ještě porovnat","more":{"weather":"Zapni je a porovnáme i tlak, vlhkost a teplotu.","health":"Propoj ho a porovnáme i kroky."},"loggedTitle":"Co sis sám/sama označil/a u epizod","loggedLead":"Tyto možné spouštěče zaznamenáváš jen u epizod, proto se nedají porovnat se dny bez potíží. Ukazujeme jen, kolikrát sis je označil/a.","howTitle":"Jak to počítáme","howText":"U každého faktoru se podíváme, jestli přišel těžší den ve stejný den nebo den poté (u kroků jen den poté). Den, kdy sis nic nezaznamenal/a, bereme jako den bez potíží. Pokud v některý den chybí údaj o spánku nebo tlaku, při porovnání spánku či tlaku ten den vynecháme. Rozdíl ukážeme, až když je dost velký a dní k porovnání je dost. I tak může jít o náhodu, zejména u označení „Možná souvislost“.","disclaimer":"Možná souvislost není důkazem příčiny. Výsledek se může změnit s dalšími záznamy. Pokud chceš něco změnit v léčbě, poraď se s lékařem.","moreRecords":"Čím víc dní zaznamenáš, tím víc dní se dá porovnat. Výsledky ber jako orientační, zejména dokud máš záznamů málo."},"forecast":{"today":"Dnes","tomorrow":"Zítra","signals":{"pressure_drop":"Hlásí pokles tlaku o {amount} hPa.","pressure_rise":"Hlásí nárůst tlaku o {amount} hPa.","humid":"Hlásí vysokou vlhkost ({amount} %).","temp_swing":"Hlásí změnu teploty o {amount} °C."},"levels":{"change":"Hlásí výraznou změnu","calm":"Bez výrazných změn"},"cardTitle":"Změna počasí · {day}","factWeather":"Sleduj předpověď atmosférického tlaku, vlhkosti a teploty na nejbližší dny.","factRecords":"Vyber si, na které změny tě má aplikace upozornit. Výchozí je pokles tlaku a výběr můžeš kdykoli změnit.","factNotify":"Upozornění dostaneš večer před dnem, na který se předpovídá vybraná změna.","factOff":"Upozornění můžeš kdykoli vypnout, pokud ti nevyhovují.","offLead":"Aplikace tě předem upozorní na výrazné změny počasí očekávané na následující den. Vybereš si, na které změny chceš být upozorněn/a.","disclaimer":"Upozornění hlásí jen předpověď počasí z meteorologických modelů pro tvou přibližnou polohu a skutečnost se může lišit. Neříkají nic o tom, jak se budeš cítit, a nejsou zdravotní radou. Léky ani léčbu podle nich neměň.","enable":"Zapnout upozornění na počasí","calmText":"Žádná ze sledovaných změn se nehlásí.","lead":"Výrazné změny počasí na dnes a nejbližší tři dny.","weatherOff":"Zapni počasí a tlak","weatherOffHint":"Upozornění potřebují předpověď počasí.","notifyTitle":"Upozornění","notify":"Upozornit mě předem","notifyHint":"Večer před dnem s vybranou změnou. Vychází z předpovědi při posledním otevření appky.","notifyTime":"Kdy mě upozornit","previewLabel":"Takhle bude vypadat upozornění v telefonu:","disable":"Vypnout upozornění na počasí","staleForecast":"Předpověď je starší než den, proto na ni teď neupozorňujeme. Zkontroluj připojení k internetu.","nothingToNotify":"Podle aktuální předpovědi teď není na co upozornit.","alertsTitle":"Na co mě upozornit","alerts":{"pressure_drop":"Pokles tlaku","pressure_rise":"Nárůst tlaku","humid":"Vysoká vlhkost","temp_swing":"Prudká změna teploty"},"alertsNone":"Vyber alespoň jednu změnu, jinak appka nebude na nic upozorňovat."},"stats":{"empty":"Statistiky se skládají z tvých záznamů. Až budeš mít zaznamenané příznaky nebo epizody, uvidíš je tady.","noCompare":"bez porovnání","same":"stejně jako předtím","less":"o {value} méně","more":"o {value} více","compareTitle":"Oproti předchozímu období","compareLead":"Posledních {days} oproti stejně dlouhému období předtím.","symptomDaysValue":"dny s příznaky: {n}","trendTitle":"Dny s příznaky po měsících","trendLabel":"Sloupcový graf počtu dní s příznaky za posledních 12 měsíců.","colMonth":"Měsíc","rhythmTitle":"Kdy epizody začínají","rhythmLead":"Celkem {n} podle dne v týdnu a části dne.","parts":{"morning":"Ráno","afternoon":"Odpol.","evening":"Večer","night":"Noc"},"cycleStart":"První den menstruace","cycleOffset":"Den {n} od začátku","cycleTitle":"Epizody kolem menstruace","cycleLead":"Z {n} zaznamenaných menstruací. Další menstruaci appka nepředpovídá.","colCycleDay":"Den","reliefTitle":"Co sis nejčastěji zaznamenal/a jako úlevu","impactTitle":"Co epizody nejčastěji omezily","medTitle":"Užívání léků po měsících","medLead":"Kolikrát sis lék zaznamenal/a v jednotlivých měsících zvoleného období.","medSince":"Užíváš od {date}","medDisclaimer":"Je to jen přehled tvých záznamů, ne hodnocení léku. O léčbě se rozhoduj se svým lékařem.","medTotal":"Celkem {count}, naposledy {date}","colCount":"Počet"}}`),failure:{title:`Tuto obrazovku se nepodařilo zobrazit`,text:`Tvé záznamy zůstaly uložené. Zkus to znovu. Pokud to nepomůže, vytvoř si zálohu nebo obnov údaje ze zálohy.`,retry:`Zkusit znovu`,backup:`Záloha a obnovení`,home:`Na Domů`},notifications:{channelReminders:`Denní připomínka`,channelForecast:`Změny počasí`,reminderBody:`Jak se dnes máš? Zaznamenej si, jak se cítíš.`,denied:`Telefon upozornění nepovolil. Zapneš je v nastavení telefonu.`},about:{title:`O aplikaci`,row:`O aplikaci a licence`,appVersion:`Verze {version}`,publisherTitle:`Kdo appku vydává`,publisherText:`Vestie vydává IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, IČO 47321547, DIČ 2023812813, IČ DPH SK2023812813 (registrace podle § 7a slovenského zákona o DPH, nejsme plátcem DPH), zapsaná v obchodním rejstříku Městského soudu Bratislava III, oddíl Sro, vložka č. 90506/B.
Podpora a dotazy k osobním údajům: support@vestibularnamigrena.sk, tel. +421 902 811 486.`,medicalTitle:`Appka není zdravotnický prostředek`,medicalText:`Vestie je osobní deník. Nediagnostikuje, neléčí, nevyléčí ani nepředchází žádnému onemocnění, nedoporučuje léky ani jejich dávkování a nenahrazuje lékaře. Při náhlých, silných nebo neobvyklých potížích vyhledej lékařskou pomoc nebo volej 155 či 112.`,weatherTitle:`Údaje o počasí`,weatherText:`Počasí a tlak vzduchu ve Vestie+ poskytuje OpenWeather (openweathermap.org).`,licensesTitle:`Licence open source`,licensesText:`Vestie používá tyto knihovny a písma. Děkujeme jejich autorům.
DM Sans a DM Serif Display - © The DM Sans Project Authors, © Google Inc., licence SIL Open Font License 1.1 (openfontlicense.org)
Lucide - © Lucide Contributors, licence ISC (lucide.dev/license)
Capacitor a jeho doplňky - © Ionic Team, licence MIT (github.com/ionic-team/capacitor)
Capacitor Health a Native Purchases - © Capgo, Martin Donadieu, licence MPL 2.0, původní zdrojový kód na github.com/Cap-go, úpravy Vestie níže (Upravený zdrojový kód)
GSAP - © GreenSock, standardní bezplatná licence (gsap.com/standard-license)
fontsource - © Fontsource Authors, licence MIT
Plné znění licencí je na uvedených adresách.`,source:{link:`Upravený zdrojový kód (MPL 2.0)`,title:`Upravený zdrojový kód`,lead:`Doplňky Capacitor Health a Native Purchases od Capgo jsou pod licencí Mozilla Public License 2.0. Vestie v nich mění několik řádků. Tady jsou tyto úpravy v plném znění, jako rozdíl oproti původnímu zdrojovému kódu na github.com/Cap-go. Znění licence je na mozilla.org/MPL/2.0.`,codeLabel:`Úpravy v {name}`,loading:`Načítá se.`,error:`Úpravy se nepodařilo načíst. Zkus to znovu.`}},pinConfirm:{title:`Potvrď PINem`,export:`Export obsahuje všechny tvé záznamy v čitelné podobě. Zadej svůj PIN.`,backup:`Záloha obsahuje všechny tvé záznamy. Zadej svůj PIN.`,restore:`Obnova nahradí všechny záznamy v tomto telefonu. Zadej svůj PIN.`,erase:`Smazání nejde vrátit zpět. Zadej svůj PIN.`,autoLock:`Při delší době zůstane appka po odchodu déle odemčená. Zadej svůj PIN.`},damaged:{title:`Údaje se nepodařilo otevřít`,text:`Záznamy uložené v telefonu se teď nedají přečíst. Appka je nemění ani nepřepíše.`,saveText:`Ulož si je do souboru, aby se neztratily. Podpora ti s nimi pomůže.`,support:`Pokud se to po opětovném spuštění opakuje, napiš nám na {email}.`,save:`Uložit údaje do souboru`,retry:`Zkusit znovu`,fileName:`poskozene-udaje`,saved:`Soubor je připravený.`,saveError:`Soubor se nepodařilo uložit. Zkus to znovu.`,movedText:`Údaje jsou zašifrované klíčem, který je jen v telefonu, ve kterém vznikly. Po přenosu do nového telefonu se proto neotevřou.`,deviceTitle:`Údaje se teď nedají otevřít`,deviceText:`Telefon právě nezpřístupnil klíč, kterým jsou záznamy zašifrované. Záznamy zůstávají v telefonu a appka je nemění. Zkus to znovu, případně telefon restartuj.`},storageAlert:{text:`Poslední změny se nepodařilo uložit do telefonu. Uvolni v telefonu místo a udělej si zálohu, aby se záznamy neztratily.`,action:`Udělat zálohu`},webPreview:{text:`Toto je náhled appky v prohlížeči. Údaje se ukládají jen v tomto prohlížeči a nejsou chráněné jako v appce v telefonu, proto sem nezadávej skutečné zdravotní údaje.`}},en:{app:{name:`Vestie`,logo:`Vestie - Vestibular Migraine`},common:{continue:`Continue`,skip:`Skip`,back:`Back`,save:`Save`,cancel:`Cancel`,close:`Close`,yes:`Yes`,undo:`Undo`,optional:`optional`,on:`On`,off:`Off`,stepOf:`Step {step} of {total}`},language:{title:`Choose your language`,sk:`Slovenčina`,cs:`Čeština`,en:`English`},welcome:{title:`Your symptom diary`,text:`Log symptoms, episodes, medication and sleep. The app arranges them into a calendar and insights and prepares a report you can show your doctor.`,cta:`Get started`},goals:{title:`What do you want to use the app for?`,lead:`Choose what matters to you. You can pick several options or continue without choosing.`,options:{symptoms:`Log symptoms`,triggers:`Log possible triggers`,patterns:`Understand my difficulties`,doctor:`Prepare an overview for my doctor`}},condition:{title:`What would you like to track?`,lead:`This only tailors the content - it is not a diagnosis. You can change it at any time in Profile.`,options:{vestibular_migraine:`Vestibular migraine`,migraine:`Migraine`,other_vestibular:`Other vestibular condition`,unsure:`I'm not sure`}},cycle:{title:`Would you like to track your menstrual cycle?`,lead:`This feature is optional. You can turn it on or off later in settings.`,yes:`Yes`,no:`No`},medications:{title:`Would you like to add your medications?`,lead:`You can add medications you take preventively or for acute symptoms. You can skip this and add them later.`,add:`Add medications`,addAnother:`Add another medication`,added:`Added medications`,remove:`Remove medication {name}`,disclaimer:`The app does not recommend doses or change your treatment.`,types:{preventive:`Preventive`,acute:`Acute`}},medForm:{title:`New medication`,name:`Medication name`,namePlaceholder:`Name on the box`,nameRequired:`Please enter the medication name.`,type:`Type`,dose:`Dose`,dosePlaceholder:`e.g. 1 tablet`,frequency:`Frequency`,frequencyPlaceholder:`As prescribed by your doctor`,note:`Note`,submit:`Save medication`,saved:`{name} was added`,startDate:`Started taking`,startDateHint:`Helps you and your doctor see since when you take the medication.`},reminders:{title:`Would you like to set a reminder?`,lead:`Every day, at a time you choose, we'll remind you to log your symptoms and how you feel.`,yes:`Yes`,no:`No, not now`,time:`When should we remind you?`,permission:`Your phone will then ask for permission to send notifications. You can turn the reminder off in your profile at any time.`},today:{greeting:`Hello`,greetingName:`Hello, {name}`,howAreYou:`How are you feeling today?`,noEntries:`You haven't logged any symptoms today yet.`,addSymptom:`Add symptom`,overview:`Today`,sleep:`Sleep`,meds:`Medications`,nothingYet:`Nothing yet`,entriesEmpty:`Nothing here yet. Add a symptom with the button above, start an episode in the middle of the bottom menu.`,symptomsToday:`Symptoms logged today`,intakeTitle:`Medication`,logIntake:`Log medication`,pressure:`Pressure`,steps:`Steps`,turnOn:`Turn on`,connect:`Connect`,mobileOnly:`In the mobile app`},episode:{title:`Episode`,statusOngoing:`In progress`,statusEnded:`Ended`,started:`Episode started`,startedAt:`Started`,endedAt:`Ended`,duration:`Duration`,since:`since {time}`,lasting:`lasting {duration}`,detailsLater:`You can add details now or at any time later. The episode stays saved even if you close the app.`,addDetails:`Add details`,finishLater:`Finish later`,end:`End episode`,endedToast:`Episode ended`,mistake:`Started it by mistake?`,cancel:`Cancel episode`,cancelledToast:`Episode cancelled`,delete:`Delete episode`,deleteTitle:`Delete this episode?`,deleteText:`The entry will be permanently removed from this device.`,deletedToast:`Episode deleted`,notFound:`This episode no longer exists.`,linkedSymptoms:`Symptoms logged during the episode`,linkedIntakes:`Medications taken during the episode`,editDetails:`Edit details`,saveLater:`Save and finish later`,savedLater:`The episode is saved. You can add details any time in its detail view.`,details:`Details`},duration:{underMinute:`less than a minute`,minutes:`{m} min`,hours:`{h} h`,hoursMinutes:`{h} h {m} min`},nav:{label:`Main navigation`,today:`Today`,calendar:`Calendar`,insights:`Insights`,treatment:`Treatment`,profile:`Profile`,startEpisode:`Start episode`,stopEpisode:`Stop episode`},profile:{title:`Profile`,me:`My profile`,name:`Name`,namePlaceholder:`Optional`,nameHint:`Used only to greet you on the home screen.`,language:`Language`,tracking:`Tracking`,condition:`What I track`,conditionNone:`Not chosen`,cycle:`Menstrual cycle`,reminders:`Daily reminder`,reminderTime:`Reminder time`,display:`Display`,privacy:`Privacy`,deleteAll:`Delete all data`,deleteAllTitle:`Delete all data?`,deleteAllText:`All entries, medications and settings on this device will be removed. This cannot be undone. Backups and exports you saved outside the app and permissions in your phone's settings remain.`,deleteAllConfirm:`Yes, delete`,saved:`Saved`,disclaimer:`This app is for personal tracking and is not a medical device. It does not provide a diagnosis or treatment and does not replace consulting a doctor. If you have sudden, severe or unusual symptoms, seek medical help or call 155 or 112.`,integrations:`Connections`,health:`Smartwatch and health data`,healthHint:`Sleep, steps and workouts from Health Connect, including your watch.`,healthHintIos:`Sleep, steps and workouts from Apple Health, including your watch.`,logout:`Sign out`,logoutNoPinTitle:`Set a PIN first`,logoutNoPinText:`Without a PIN, anyone with your phone could open the app after you sign out. Once you set a PIN, we will sign you out right away.`,logoutNoPinConfirm:`Set a PIN`,appearance:`Appearance`,themes:{light:`Light`,dark:`Dark`,system:`Automatic`},weatherHint:`Pressure and weather for your location are recorded every day.`,previewPlus:`Vestie+ on`,previewPlusHint:`Test version only, no purchase. Turn off to see the app without a subscription.`,plusActive:`My Vestie+`,plusTry:`Try Vestie+`,plusHint:`Weather and pressure, weather alerts, pattern finder and more.`,help:`Help`,reportBug:`Report a bug`,reportBugHint:`An email with the app and phone version, no diary entries`},bugReport:{title:`Report a bug`,open:`This opens an email to {email}. Describe what happened and what you were doing. A screenshot helps too.`,details:`We only include the app version, system and phone model ({details}). No diary entries. You will see the email before sending and can edit it.`,health:`Please don’t include more health information than needed.`,confirm:`Open email`,subject:`{app} - bug ({version})`,body:`What happened:


Where in the app and what I was doing:


Does it happen every time or only sometimes:


---
App version: {version}
System: {system}
Phone: {device}`},symptoms:{dizziness:`Dizziness`,vertigo:`Vertigo`,rocking:`Rocking / swaying`,floating:`Floating sensation`,unsteadiness:`Unsteadiness when walking`,nausea:`Nausea`,vomiting:`Vomiting`,light_sensitivity:`Sensitivity to light`,sound_sensitivity:`Sensitivity to sound`,visual_sensitivity:`Visual sensitivity`,tinnitus:`Tinnitus / ringing in the ears`,ear_pressure:`Ear pressure`,headache:`Headache`,brain_fog:`Brain fog`,fatigue:`Fatigue`,unknown:`Unknown symptom`},durations:{just_started:`Just started`,under_1h:`Less than 1 hour`,"1_3h":`1-3 hours`,"3_6h":`3-6 hours`,"6_12h":`6-12 hours`,over_12h:`More than 12 hours`,ongoing:`Still ongoing`,moment:`A moment (seconds to minutes)`},triggers:{poor_sleep:`Poor / insufficient sleep`,stress:`Stress`,skipped_meal:`Skipped meal`,dehydration:`Dehydration`,caffeine:`Caffeine`,alcohol:`Alcohol`,exertion:`Physical exertion`,illness:`Illness / infection`,visual_stimulation:`Visual stimulation`,screen_time:`Extended screen time`,weather_change:`Weather change`,menstrual_cycle:`Menstrual cycle`,travel:`Travel / motion`,unknown:`Custom trigger`,long_sleep:`Too much sleep`,bright_light:`Bright light / sunlight`,strong_smells:`Strong smells`,neck_pain:`Neck pain or tension`,allergy:`Allergy`},effects:{helped:`Helped`,partly:`Partly`,not_helped:`Didn't help`,unknown:`Not sure`},intensity:{none:`none`,mild:`mild`,moderate:`moderate`,severe:`severe`,notSet:`Not set`,value:`{value} - {level}`,highest:`highest intensity {value}`},log:{symptomsTitle:`Which symptoms are you logging?`,symptomsLead:`Choose one or more symptoms.`,search:`Search symptoms`,noMatch:`No symptom matches your search. You can add your own.`,custom:`Custom symptom`,customPlaceholder:`Type the symptom name`,customAdd:`Add`,continueCount:`Continue ({n})`,intensityTitle:`How intense is it?`,intensityLead:`0 = none, 10 = worst. The slider starts at 5 - move it to match how you feel. You can skip any symptom.`,clear:`Skip`,detailsTitle:`How long have these symptoms lasted?`,detailsLead:`Everything on this screen is optional.`,when:`When they started`,date:`Date`,time:`Time`,note:`Note`,linkEpisode:`Add to the ongoing episode`,save:`Save entry`,saved:`Entry saved`,whenToday:`Today at {time}`,whenOn:`{date} at {time}`,changeTime:`Change time`,clearLabel:`Skip intensity: {name}`,restore:`Rate intensity`},symptomLog:{title:`Symptoms`,duration:`Duration`,note:`Note`,episode:`Part of an episode`,edit:`Edit entry`,delete:`Delete entry`,deleteTitle:`Delete this entry?`,deleteText:`The entry will be permanently removed from this device.`,deletedToast:`Entry deleted`,notFound:`This entry no longer exists.`},treatment:{title:`Treatment`,lead:`Your medications, when you take them and whether you felt they helped.`,preventive:`Preventive`,acute:`Acute`,add:`Add medication`,empty:`You haven't added any medications yet.`,noneOfType:`No medications in this group.`,lastTaken:`Last taken {when}`,neverTaken:`No intake logged yet`,disclaimer:`The app does not prescribe medications or suggest dose changes. Decide on treatment with your doctor.`,type:`Type`,dose:`Dose`,frequency:`Frequency`,note:`Note`,logIntake:`Log intake`,history:`Intake history`,historyEmpty:`You haven't logged any intake yet.`,taken:`Taken`,effectSummary:`Effect as you rated it`,edit:`Edit medication`,delete:`Remove medication`,deleteTitle:`Remove this medication?`,deleteText:`The medication and its whole intake history will be removed.`,deletedToast:`Medication removed`,notFound:`This medication no longer exists.`,inEpisode:`during an episode`,effectMissing:`effect not rated`,showAll:`Show full history ({n})`,hint:`Tap a medication to log when you take it and whether you felt it helped.`},intake:{title:`Medication intake`,editTitle:`Edit intake`,date:`Date`,time:`Time`,dose:`Dose`,effect:`Did it help?`,effectHint:`If you don't know yet, add it later.`,note:`Note`,save:`Save intake`,saved:`Intake saved`,delete:`Delete intake`,deleteTitle:`Delete this intake?`,deleteText:`The intake record will be permanently removed.`,deletedToast:`Intake deleted`,notFound:`This entry no longer exists.`},calendar:{title:`Calendar`,prev:`Previous month`,next:`Next month`,backToday:`Today`,legend:`Legend`,legendPeriod:`Period`,dayEmpty:`You have no entries on this day.`,addSymptom:`Add symptom`,periodMark:`Log period on this day`,summaryEntries:`{n} entries`,summaryPeriod:`period`,summaryNone:`no entries`,selected:`selected day`,today:`today`,legendEpisode:`Day with an episode`,legendSymptoms:`Symptoms logged`,summaryEpisode:`episode`},insights:{title:`Insights`,periodLabel:`Period`,empty:`Insights are built from your entries. Once you've logged symptoms on several days, you'll see here what keeps coming back.`,overview:`Summary`,symptomDays:`Days with symptoms`,episodes:`Episodes`,avgIntensity:`Average intensity`,avgDuration:`Average episode duration`,noValue:`not entered`,topSymptoms:`Most frequent symptoms`,topSymptomsLead:`Number of entries in which the symptom appeared.`,topTriggers:`Most frequent possible triggers`,triggersEmpty:`You haven't logged any possible triggers yet. They will come with episode details.`,meds:`Medications`,medsEmpty:`You didn't log any medication intake in this period.`,interpretation:`A recorded connection is not proof of a cause. The overview only uses data you entered.`,report:`Create a report for your doctor`},report:{title:`Report for your doctor`,lead:`Choose a period. The report summarises your entries so you can show them to your doctor.`,custom:`Custom period`,from:`From`,to:`To`,create:`Create report`,invalidRange:`The “From” date must be on or before the “To” date.`,docTitle:`Recorded symptoms and treatment`,period:`Period`,created:`Created`,disclaimer:`Data recorded by the user in the Vestie app. The app is not a medical device. This is not a diagnosis, a medical record or a treatment recommendation.`,fewData:`Few entries were recorded in this period, so the overview may not be representative.`,summary:`Summary`,symptoms:`Most frequent symptoms`,triggers:`Recorded possible triggers`,meds:`Medications and effect as rated by the user`,sleep:`Sleep`,sleepNone:`No sleep was recorded in this period.`,cycle:`Menstrual cycle`,cycleDays:`Recorded period days`,notes:`Notes`,timeline:`Timeline`,colDate:`Date and time`,colEntry:`Entry`,colDetail:`Details`,none:`No entries.`,print:`Save as PDF`,printHint:`In the print window, choose “Save as PDF”.`,sleepQuality:`Sleep quality`,plusHint:`With Vestie+ the report also shows pressure during episodes, possible patterns and activity.`,weather:`Weather and pressure during episodes`,weatherSummary:`Episodes on days when pressure dropped by 6 hPa or more: {drops} of {total}.`,patterns:`Possible patterns from the entries`,patternsOther:`otherwise {a} of {b}`,patternsNote:`Number of harder days after a day with this factor. These are possible patterns from the user's entries over the past year, not proof of a cause.`,activity:`Activity`,avgSteps:`Average steps per day`,workoutDays:`Days with a workout`,workoutDaysValue:`{a} of {b}`,workoutTypes:`Most frequent workouts`},sleep:{title:`Sleep`,formTitle:`How did you sleep?`,lead:`Log how long you slept. Quality and a note are optional.`,date:`Day you woke up`,duration:`Sleep duration`,hours:`Hours`,minutes:`Minutes`,durationRequired:`Please enter how long you slept.`,quality:`Sleep quality`,qualities:{good:`Good`,fair:`Fair`,poor:`Poor`},note:`Note`,save:`Save sleep`,saved:`Sleep saved`,add:`Log sleep`,entry:`Sleep {duration}`,delete:`Delete sleep entry`,deleteTitle:`Delete this sleep entry?`,deleteText:`The entry will be permanently removed from this device.`,deletedToast:`Sleep entry deleted`,avg:`Average sleep`,nights:`Nights recorded`},consent:{title:`Your entries stay on your phone`,lead:`Before you start, here is how we handle your data.`,updatedLead:`The privacy policy has changed. Please read it and confirm your consent again to keep using the app.`,factDevice:`The app stores your health entries only on this phone.`,factNoServer:`The app has no online account, sends no health entries anywhere and has no ads or analytics of its own.`,factPin:`You will sign in with a PIN. While the PIN is on, your data is encrypted on the phone.`,factControl:`You can export your data to a file or delete it permanently at any time.`,health:`I agree that IronPhysique s. r. o., as the controller of the Vestie app, processes on this phone the health data I enter or choose to import (symptoms, episodes, medications, sleep and, if I choose, my menstrual cycle) for my personal tracking. I can withdraw this consent at any time in Profile; my data will then be deleted.`,age:`I am at least 16 years old.`,policyLink:`Read the privacy policy`,termsNote:`By using the app, you accept the {terms}.`,termsLink:`terms of use`,submit:`Agree and continue`,decline:`I don't agree`,declineTitle:`The app can't continue without your consent`,declineText:`Your entries stay on your phone. You can export them to a file or delete them permanently. Until you agree, the app only keeps them and does nothing else with them.`,factNotMedical:`Vestie is a personal diary, not a medical device. It does not diagnose, treat or replace a doctor. If you have sudden, severe or unusual symptoms, seek medical help or call 155 or 112.`},privacyPolicy:JSON.parse(`{"title":"Privacy policy","version":"Version {version}","controllerTitle":"Who is the controller","controllerText":"The controller is IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, Slovakia, company ID 47321547. Contact for questions about personal data: support@vestibularnamigrena.sk, phone +421 902 811 486.","dataTitle":"What data the app processes","dataText":"What you enter: what you want to track (for example vestibular migraine), symptoms and their intensity, episodes and their possible triggers, medications and how you rate their effect, sleep, notes, optionally your menstrual cycle and a name for the greeting. With Vestie+ also weather and air pressure for your approximate location and data from health apps, if you turn them on. The app also stores on the phone your settings, a record of your consent (time and policy version), the subscription status with the order number and, when weather is on, your last rounded location. This is health data, so we protect it specially.","storageTitle":"Where your data is","storageText":"Entries from the app are only on this phone. The app has no server or online account, sends no health entries anywhere and has no ads or analytics of its own. The controller has no access to the entries in the app. They leave the phone only when you do it yourself (export, backup, report) or with a backup or transfer of the whole phone, as described under Backups. Depending on your phone's settings, Google Play may collect aggregated data about app crashes. We cannot tell from it who you are.","purposeTitle":"What it is for","purposeText":"For your personal tracking and for an overview or report you can show your doctor. The report is created on the phone and you decide who gets it. The app shows possible connections in your entries on the phone, but makes no automated decisions about you with legal or similarly significant effects.","legalTitle":"Legal basis","legalText":"We process the entries in the app, including health data, on the basis of your explicit consent (Art. 6(1)(a) and Art. 9(2)(a) GDPR). This also covers sleep, steps and workouts you choose to import from Apple Health or Health Connect. You can withdraw your consent at any time in your Profile; your data will then be deleted. Withdrawal does not affect the lawfulness of processing before it. The app sends your location for weather on the basis of your consent, which you give by turning the feature on and withdraw by turning it off (Art. 6(1)(a) GDPR). We process Vestie+ subscription data (order number, plan, dates) to perform our contract with you (Art. 6(1)(b) GDPR), and accounting records because the law requires us to (Art. 6(1)(c) GDPR). We answer e-mails on the basis of our legitimate interest in dealing with your request (Art. 6(1)(f) GDPR). We handle notices of withdrawal from the contract and complaints because the law requires us to (Art. 6(1)(c) GDPR), and after handling them we keep them on the basis of our legitimate interest in defending ourselves in a possible dispute (Art. 6(1)(f) GDPR). If you tell us something about your health in an email yourself and we need it to deal with your request, we will ask for your explicit consent (Art. 9(2)(a) GDPR). In a complaint or a withdrawal from the contract, we also process it to establish, exercise or defend legal claims (Art. 9(2)(f) GDPR).","rightsTitle":"Your rights","rightsText":"You have the right to access your data, to have it corrected and erased, to restrict its processing, to data portability, to object and to withdraw your consent at any time. Your entries exist only on your phone and we have no access to them, so you exercise most of these rights directly in the app: you can view, edit, export or permanently delete your data (Profile → Privacy). For anything else, for example e-mails you have sent us, we will help at support@vestibularnamigrena.sk. You also have the right to lodge a complaint with the Office for Personal Data Protection of the Slovak Republic (dataprotection.gov.sk) or with the data protection authority in the EU country where you live.","securityTitle":"Security","securityText":"On first launch you set a 6-digit PIN. While the PIN is on, your entries are stored encrypted on the phone (AES-256) and the app won't open them without the PIN. On Android, encryption is also tied to a key kept in a protected part of the phone (Android Keystore) that cannot be copied off the phone. A copy of your data therefore can't be opened outside your phone, not even by guessing PINs. If you turn the PIN off in Profile, on Android your entries stay encrypted with the phone's key, but anyone with your unlocked phone can open the app. On iPhone, entries without a PIN are stored unencrypted. No protection is 100% secure, so choose a PIN that isn't easy to guess and keep your phone protected with a screen lock as well. The readable export from Profile is not encrypted; only the password-protected backup is. If you forget the PIN, the data cannot be recovered.","backupTitle":"Backup","backupText":"Your data exists only on your phone and the app has no server. On Android it is not backed up to Google Drive and it is not transferred when you set up a new phone: it is encrypted with a key that cannot be copied off the phone, so it wouldn't open on the new phone anyway. On iPhone it is part of your whole-phone backup in iCloud or on your computer, if you have it turned on. In Profile you can create a password-protected backup, save it wherever you like and restore it on your new phone. We don't know your backup password, so we can't recover it either. Before you change phones, create a backup. Without one, your data is lost if you lose or change your phone.","ageTitle":"Age","ageText":"The app is intended for people aged 16 and over.","changesTitle":"Changes to this policy","changesText":"We will let you know about changes to this policy directly in the app. For a material change we will ask for your consent again. We will send you earlier versions on request.","weatherTitle":"Weather and pressure (Vestie+)","weatherText":"If you turn this feature on, when the weather is updated (when you open the app, at most once every 3 hours, or when you ask for it) the app sends your location, rounded to about 10 km, to the weather provider to get real weather and air pressure. The provider is OpenWeather Ltd., 30 St Mary Axe, London, United Kingdom. The EU has an adequacy decision for the United Kingdom. As with any internet request, the provider technically also sees your IP address and the technical details your phone adds to the request: phone model, system and browser version, language and app name. According to its privacy policy (openweather.co.uk/privacy-policy), it does not store the IP address or location from these requests. None of your entries are sent. The app remembers your last rounded location on the phone until you turn the feature off or Vestie+ ends. You can turn this off at any time.","healthTitle":"Health apps connection (Vestie+)","healthText":"If you connect Apple Health or Health Connect, the app only reads selected data from them into this phone: sleep (bedtime, wake time and duration), daily steps and workouts (type, time and duration only). When you connect, it also reads the last 90 days. It writes nothing to them and sends nothing anywhere. We do not use this data for advertising, sell it or share it with anyone. You can remove the connection at any time. What has already been read stays in your entries until you delete it, and you remove the permission in your phone's settings.","purchasesTitle":"Subscription","purchasesText":"Payment for Vestie+ is handled by Google Play or Apple as a separate controller under their own terms and policies, and they may process data outside the EU when doing so. We never see your payment details. The app learns from the store whether the subscription is active, when it started and the order number (GPA.), and stores this on the phone. In our Google Play developer account we see the order data the store makes available to us (mainly the order number, date, amount and country), not your entries from the app. We use it for refunds and accounting. We keep accounting records for 10 years, as required by the Accounting Act, and our accountant sees them. The Google Play library the app uses to buy and verify the subscription also sends Google technical data about whether the purchase and connection work (diagnostics). The app turns it on only for the Vestie+ offer, a purchase, restoring a purchase and verifying the subscription. It contains nothing about your health.","linksTitle":"Links to the website and community","linksText":"The app contains links to the vestibularnamigrena.sk website and to the community on Facebook, Instagram and Discord. It sends them nothing. When you open a link, you leave the app and the rules and policies of that service apply.","retentionTitle":"How long","retentionText":"Entries stay on the phone until you delete them, withdraw your consent or uninstall the app. You keep the backup and exports yourself and decide when to delete them. The app remembers the order number while the subscription is active. Periods for e-mails are under When you write to us and for accounting records under Subscription.","contactTitle":"When you write to us","contactText":"If you write to support@vestibularnamigrena.sk, we process your e-mail address and the content of your message only to reply to you. We delete an ordinary message no later than 1 year after dealing with it. We keep a notice of withdrawal or a complaint (name, order number, e-mail) for 3 years, while claims can still be made based on it. The withdrawal form on our website (vestibularnamigrena.sk/vestie/odstupenie) sends your name, e-mail and order number by e-mail to us and a confirmation to you. It stores nothing in a database. To prevent abuse, the server remembers for at most an hour a fingerprint of the IP address from which the address cannot be recovered. E-mails are stored with the provider of our mailbox and website in Slovakia, which processes them for us as a processor. For a refund we use the order number in Google Play. Please do not include more health information than necessary. If you do, we use it only to reply to you.","requiredTitle":"Do you have to provide data?","requiredText":"No. Neither the law nor a contract requires it. However, the app cannot work without your consent to the processing of health data, because there is no diary without it. Everything else is optional: you can skip your name, menstrual cycle, location-based weather and the health apps connection, and the app keeps working. For a withdrawal from the contract or a complaint we need your name and e-mail and, if you know it, the order number, otherwise we cannot handle it."}`),terms:JSON.parse(`{"title":"Terms of use","version":"Version {version}","providerTitle":"Who provides the app","providerText":"The Vestie app and the Vestie+ subscription are provided by IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, Slovakia, company ID 47321547, tax ID 2023812813, VAT ID SK2023812813 (registered under Section 7a of the Slovak VAT Act, not a VAT payer), registered in the Commercial Register of the Municipal Court Bratislava III, section Sro, file no. 90506/B. Contact: support@vestibularnamigrena.sk, phone +421 902 811 486.\\nThese terms govern the use of the app and the Vestie+ subscription. How we handle your data is described in the separate Privacy Policy.","appTitle":"What the app is","appText":"Vestie is a personal diary. You record symptoms, episodes, medications, sleep and other details, and the app shows overviews, possible patterns and a report you can show your doctor. The basic version is free. The app is intended for people aged 16 and over. Vestie+ can be subscribed to by an adult, or by a minor with the consent of a parent or legal guardian.","healthTitle":"The app is not a medical device","healthText":"The app does not diagnose, treat, or recommend medications or dosages, and it does not replace a doctor. Possible patterns are based only on your own entries, not on a medical assessment, and may be due to chance. Weather alerts are based only on the weather forecast and on the changes you have selected in the app. They say nothing about your health. Always talk to your doctor about treatment. If you have sudden, severe or unusual symptoms, seek medical help or call 155 or 112.","useTitle":"How you may use the app","useText":"You may use the app for your own personal needs. The app, its texts and illustrations, and the Vestie and Vestibulárna migréna brands are protected. They belong to their owners, and we use them with their permission. You may not copy, modify or distribute them without permission, except where the law allows. You may not get around the subscription or interfere with how the app works.","plusTitle":"What Vestie+ includes","plusText":"Vestie+ adds to the free version weather and air pressure based on your approximate location, weather alerts, the pattern finder, advanced statistics, the health apps connection (sleep, steps and workouts) and an extended report for your doctor. The current scope is described in the Vestie+ offer in the app. Features that need the internet or other apps only work when they are available (see Services of other providers).\\nVestie+ works on phones running Android 8.0 or later. Weather and air pressure need an internet connection and the approximate location permission; the health connection needs the Health Connect app. The app has no technical copy protection.","paymentTitle":"Price, payment and renewal","paymentText":"Vestie+ is a monthly or yearly subscription. You see the price including VAT in the app and in the store before you buy. Payment is handled by Google Play (App Store on iPhone) under its own terms; we never see your payment details.\\nThe contract is for the period you choose, and at its end the subscription renews for another period of the same length and is charged again automatically until you cancel it. We may change the price. You will learn about an increase in advance, and the new price applies to you only once you accept it in Google Play (App Store on iPhone). If you do not accept it, the subscription ends at the end of the current period and you pay nothing more. If a payment fails, the store may end the subscription after repeated attempts.\\nIf the offer includes a free trial, the first payment is taken only after the trial ends. If you cancel during the trial, you pay nothing. The store offers the trial only once per account, for both plans together. A promo code may give a trial of a different length, even to someone who has already had one. The length Google Play shows you before you confirm applies, and after it ends the subscription renews and is charged in the same way.","contractTitle":"Concluding the contract and language","contractText":"You conclude the Vestie+ contract in the Google Play purchase window when you confirm the subscription. With a promo code redeemed in the Play Store, you conclude it by confirming there, and the app shows you its confirmation when you come back to it. Before you confirm, you can change the plan or cancel the purchase. Google Play sends you the order confirmation by email. Right after the purchase, the app shows you a confirmation with the main terms and the withdrawal period, which you can save to a file. You can also find it later under Vestie+ → Subscription confirmation. These terms are always available in the app and on the web at vestibularnamigrena.sk/vestie/podmienky.\\nYou conclude the contract in Slovak, Czech or English, depending on the app language, and the version in that language is decisive.","cancelTitle":"Cancelling the subscription","cancelText":"You can cancel the subscription at any time in the store's subscription settings. From the app you get there via Vestie+ → Manage in Google Play. Uninstalling the app or deleting your data does not cancel the subscription.\\nAfter you cancel, you keep Vestie+ until the end of the paid period or the free trial and no further payment is taken. The app then returns to the free version and all your entries stay on your phone.","withdrawalTitle":"Right of withdrawal and refunds","withdrawalText":"As a consumer, you may withdraw from the Vestie+ contract without giving a reason within 14 days of concluding it, that is, from the start of the subscription. If the subscription starts with a free trial, the period includes the trial: with a 7-day trial, you still have at least 7 days after the first payment. With a longer trial from a promo code, the period may end during the trial, but you can cancel the subscription free of charge at any time before the trial ends. You can withdraw with the form at vestibularnamigrena.sk/vestie/odstupenie, which you can also open from the app under Vestie+ → Withdraw from the contract here. You enter your name and email (the order number from your Google Play receipt, which starts with GPA., only if you know it) and confirm with the “Confirm withdrawal from the contract” button. Your notice is sent immediately and a confirmation with its text, date and time is sent to your email. The form works without signing in, even if you no longer have the app. You can also withdraw by emailing support@vestibularnamigrena.sk or with the model form below; in that case too, we will confirm receipt by email without delay. The deadline is met if you send the notice on its last day at the latest. If you withdraw during the free trial, we will cancel the subscription and you will pay nothing. If a payment has already been made, we will refund the full amount through Google Play to the same payment method no later than 14 days after we receive your notice. You can use Vestie+ right away and you still get the full amount back; we do not deduct anything for the days you used it. Vestie+ is switched off after you withdraw.\\nAfter the 14 days, there are no refunds for a period that has already started. An automatic renewal is not a new contract, so it does not start a new withdrawal period. The only exceptions are described in Changes to the app and these terms and in Complaints and disputes. Independently of this, Google Play may refund a payment itself under its own rules, for example when asked shortly after the payment.","formTitle":"Model withdrawal form","formText":"Complete and return this form only if you wish to withdraw from the contract.\\nTo: IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, Slovakia, support@vestibularnamigrena.sk\\nI hereby give notice that I withdraw from my contract for the provision of the following service: Vestie+ subscription\\nOrdered on:\\nOrder number (GPA.):\\nName:\\nAddress:\\nSignature (only if this form is sent on paper):\\nDate:","dataTitle":"Your entries","dataText":"Your entries are stored only on your phone. We have no access to them, so we cannot restore, transfer or return them. Backups are up to you (Profile → Data backup). If you forget your PIN or your backup password, your data cannot be recovered.","servicesTitle":"Services of other providers","servicesText":"Weather and pressure come from OpenWeather, sleep, steps and workouts are read from Health Connect or Apple Health, and payments are handled by Google Play or the App Store. We cannot control their availability or accuracy, and weather forecasts can be wrong. When a service is unavailable, the app shows the last real data with the time it is from, or says it has no data. Links to the website and the community (Facebook, Instagram, Discord) lead outside the app, where that service's rules apply.","liabilityTitle":"Liability","liabilityText":"We build the app with care, but we cannot guarantee that it will always be free of errors or available without interruption. If Vestie+ does not work as it should, you have the rights described in Complaints and disputes. We are liable for damage as provided by law, but not for loss of data we did not cause, for example when you lose your phone without a backup. The app does not replace a doctor, so always discuss decisions about treatment with your doctor. This does not affect your statutory consumer rights or liability for damage caused intentionally or to health.","changesTitle":"Changes to the app and these terms","changesText":"We may change and improve the app when there is a reason to do so, for example security, a change in the law, a change in another provider's service, or making the app work better. You do not pay anything extra for a change. If a change would make your access to or use of Vestie+ more than slightly worse, or if we discontinued Vestie+, we will let you know in the app in advance. Within 30 days of that notice or of the change, whichever is later, you may end the contract free of charge and we will refund the unused part of the paid period. We will tell you about changes to these terms in the app. If you do not agree with them, you can cancel the subscription, and the original terms continue to apply to you until the end of the paid period.","complaintsTitle":"Complaints and disputes","complaintsText":"If Vestie+ does not work as it should, email support@vestibularnamigrena.sk and describe what is happening. We will confirm receipt of your complaint by email, fix the problem without undue delay and deal with the complaint within 30 days at the latest. We will email you the outcome and, if we reject the complaint, the reason. If we do not fix the problem within a reasonable time, or it is so serious that you cannot be expected to wait, you are entitled to an appropriate price reduction or you may end the contract. If you end it, we will refund you for the period when Vestie+ did not work and for the unused part of the paid period, no later than 14 days after we receive your notice. You have rights for defects for the whole time we provide Vestie+.\\nWe make updates needed to keep Vestie+ in line with the contract available in the store. If you do not install them despite being told to, we are not liable for a defect the update would have fixed.\\nIf you are not satisfied with how we dealt with it, or you believe we have breached your rights, you can ask us for redress at support@vestibularnamigrena.sk. If we reject your request or do not reply within 30 days, you can file a proposal for alternative dispute resolution with the Slovak Trade Inspection (Slovenská obchodná inšpekcia, soi.sk) or another body on the list kept by the Slovak Ministry of Economy (mhsr.sk). Consumer protection is supervised by the Slovak Trade Inspection.","lawTitle":"Governing law","lawText":"These terms are governed by the law of the Slovak Republic. If you live in another country of the European Union, you also keep the protection given to you by the mandatory laws of your country."}`),dataDeletion:{title:`Data deletion`,version:`Version {version}`,appTitle:`What this covers`,appText:`Vestie is a diary for vestibular migraine and dizziness, published by IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, Slovakia. The app has no account or sign-in. Your entries exist only on your phone and we have no access to them, so you delete them directly in the app.`,inAppTitle:`Deleting your entries in the app`,inAppText:`1. Open Vestie and tap the profile icon in the top right corner.
2. Under Privacy, tap Delete all data and confirm.
All entries, settings and the PIN on this phone are permanently deleted. Withdraw consent in the same section or uninstalling the app does the same. Delete any backups and exports you saved outside the app wherever you stored them.`,emailTitle:`Deleting data we hold`,emailText:`If you have written to us, email support@vestibularnamigrena.sk and say that you want your data deleted. We will delete your emails and any other data about you that we are not required to keep, and confirm it within one month. The app sends your approximate location for weather directly to the weather provider OpenWeather; we never receive it. Technical purchase data (diagnostics) is processed by Google.`,keptTitle:`What we keep after a request`,keptText:`We keep withdrawal notices and complaints (name, order number, email) for 3 years, while claims can still be made. We keep accounting records for the Vestie+ subscription for 10 years, as required by the Accounting Act. After that we delete them. You cancel the subscription and manage your purchase history in Google Play.`,moreTitle:`More information`,moreText:`Details are in the privacy policy: https://www.vestibularnamigrena.sk/vestie/zasady/`},profileSetup:{title:`Create your profile`,lead:`Your profile exists only on this phone - no online e-mail or password. You will sign in with a PIN.`,pinTitle:`Sign-in PIN`,pinText:`In the next step you will set a 6-digit PIN. You will use it to sign in and it also encrypts your data on the phone.`,nameLabel:`What should we call you?`,namePlaceholder:`Your name`,nameHint:`Optional. You will see it in the greeting on the home screen.`,pinAlready:`You already have a PIN. You can change it in Profile → Security.`},pin:{progress:`{n} of {total} digits entered`,keypad:`PIN keypad`,delete:`Delete digit`,prompt:{current:`Enter your current PIN`,new:`Choose a 6-digit PIN`,confirm:`Enter the PIN again to confirm`},title:{set:`Set your sign-in PIN`,change:`Change PIN`,disable:`Turn off PIN`},setLead:`You will use it to sign in and it also encrypts your data on the phone. If you forget it, the data cannot be recovered - we have no access to it.`,checking:`Checking…`,wrong:`Wrong PIN. Please try again.`,blocked:`Too many wrong attempts. Try again at {time}.`,weak:`This PIN is easy to guess, for example a date, a sequence or repeated digits. Please choose another one.`,mismatch:`The PINs don't match. Please choose your PIN again.`,saving:`Encrypting your data…`,enabled:`PIN set, your data is encrypted`,changed:`PIN changed`,disabled:`PIN turned off`,blockedSeconds:`Too many wrong attempts. Try again in {n} s.`,deviceError:`Your PIN couldn't be checked right now. Please try again.`,keystoreError:`Your phone couldn't store the PIN securely right now, so nothing has changed. Repeat the new PIN to try again.`,storageError:`The change couldn't be saved on your phone, so nothing has changed. Free up some space on your phone and try again.`,unlockError:`Signing in didn't work right now. Please try again.`},lock:{title:`Sign in`,lead:`Enter your PIN`,forgot:`Forgot your PIN?`,forgotTitle:`Forgotten PIN`,forgotText:`The PIN cannot be recovered - your data is encrypted only on this phone and we don't have the key. You can only delete it and start over.`,forgotConfirm:`Delete everything and start over`,moved:{title:`Your data comes from another phone`,text:`When the PIN is on, your data can only be opened on the phone where it was created. After a transfer to a new phone, it won't open even with the correct PIN.`,backup:`If you have a backup, start over and restore it after setup in Profile → Data backup. If you still have the old phone, create a backup there. Your data on it is unchanged.`,action:`Start over`,confirmTitle:`Start over?`,confirmText:`The data transferred from another phone will be deleted from this phone. You can then restore your entries from a backup.`,confirm:`Delete and start over`}},security:{title:`Security`,pin:`Sign in with PIN`,pinOnHint:`Your data is encrypted on the phone and the app won't open it without the PIN.`,pinOffHint:`Without a PIN, anyone with your unlocked phone can open the app.`,changePin:`Change PIN`,autoLock:`Sign out automatically`,autoLockOptions:{m0:`Right after leaving the app`,m1:`After 1 minute`,m5:`After 5 minutes`,m15:`After 15 minutes`},biometrics:`Unlock with face or fingerprint`,biometricsHint:`Available in the mobile app.`},privacy:{deviceOnly:`Your entries are only on this phone`,deviceOnlyHint:`The app sends no health entries anywhere and we have no access to the entries in the app.`,export:`Export my data`,exportHint:`A readable JSON file with all your entries, for example to move them elsewhere. It is not encrypted.`,exportDone:`Your data file is ready`,consent:`Consent to data processing`,consentGiven:`Given on {date}`,withdraw:`Withdraw consent`,withdrawTitle:`Withdraw consent?`,withdrawText:`Without consent the app cannot keep your health data. Withdrawing will permanently delete all data on this phone. Backups and exports you saved elsewhere and permissions in your phone's settings remain.`,withdrawConfirm:`Withdraw and delete data`,backupFirst:`Make a backup first`,plusNotCancelled:`This does not cancel your Vestie+ subscription. If you no longer want it, cancel it in {store}, otherwise it will keep renewing.`,exportFailed:`The file could not be created. Please try again.`,importTitle:`Restore data from this file?`,importText:`All records on this phone will be replaced by the records in the file. Your subscription and PIN stay the same.`,importConfirm:`Restore`,importDone:`Your data has been restored`},backup:{title:`Data backup`,profileHint:`A password-protected file you can restore your entries from, for example on a new phone.`,lead:`The app has no server; your entries exist only on this phone. Save a backup somewhere else, such as Google Drive or a computer. If you change or lose your phone, you can restore all your entries from it. If your PIN is on, a direct transfer to a new Android phone isn't enough; your entries will only open there from a backup.`,lastAt:`Last backup: {date}`,never:`You haven't created a backup yet.`,createTitle:`Create a backup`,password:`Backup password`,passwordHint:`At least {n} characters. Three or four unrelated words are easiest to remember. Don't use your PIN or a password you use elsewhere.`,passwordRepeat:`Repeat the password`,passwordWarning:`Remember the password or write it down somewhere safe. Without it the backup can't be opened or restored, and nobody can recover it for you.`,create:`Create backup`,creating:`Creating the backup…`,created:`The backup is ready. Save it somewhere other than this phone.`,failed:`The backup couldn't be created. Please try again.`,fileName:`backup`,restoreTitle:`Restore from a backup`,restore:`Choose a backup file`,restoreHint:`For example on a new phone. The entries on this phone will be replaced with the ones from the backup.`,restoreLead:`The backup is encrypted. Enter the password you chose for it.`,restoreLeadDate:`The backup from {date} is encrypted. Enter the password you chose for it.`,restoreSubmit:`Restore`,reminderTitle:`Reminder`,reminder:`Remind me to back up`,reminderHint:`Once a month, a short reminder appears on the Today screen.`,privacy:`The backup is never sent anywhere on its own. You decide where to save it. It is encrypted with a password only you know.`,errors:{tooShort:`The password must have at least {n} characters.`,mismatch:`The passwords don't match.`,passwordRequired:`Enter the backup password.`,wrongPassword:`Wrong password or a damaged file.`,invalidFile:`This file can't be read. Choose a backup or an export from the app.`,newerVersion:`This backup is from a newer version of the app. Update the app and restore it again.`,weak:`This password is easy to guess, for example a common word, a year, a sequence or a repetition. Try three or four unrelated words.`,tooLarge:`This file is too large to be a backup from the app. Choose a backup or an export from the app.`},card:{title:`Back up your entries`,textNever:`Your entries exist only on this phone. If you lose or change it, you'll lose them without a backup.`,textOld:`Your last backup is from {date}. Create a new one to keep your newer entries safe too.`,action:`Create backup`,later:`Not now`},cloudWarning:`If you save the backup to Google Drive or send it by email, only this password protects it. Anyone who gets the file can try to guess it as many times as they like.`},plural:{entries:{one:`{n} entry`,other:`{n} entries`},times:{other:`{n}×`},days:{one:`{n} day`,other:`{n} days`},weeks:{one:`{n} week`,other:`{n} weeks`},months:{one:`{n} month`,other:`{n} months`},years:{one:`{n} year`,other:`{n} years`},episodes:{one:`{n} episode`,other:`{n} episodes`},hardDays:{one:`{n} harder day`,other:`{n} harder days`}},community:{title:`Community & support`,lead:`You don't have to face it alone. In our community we share our own experiences, support each other and recommend specialists.`,facebook:`Facebook group`,facebookHint:`Experiences, questions and mutual support`,instagram:`Instagram`,instagramHint:`@vestibularnamigrena`,discord:`Discord`,discordHint:`Real-time conversations with the community`,webTitle:`Articles on our website`,webText:`About the diagnosis, treatment and living with vestibular migraine (in Slovak).`,webUrl:`www.vestibularnamigrena.sk`,external:`(opens outside the app)`,note:`Experiences and recommendations from the community don't replace a doctor's examination and advice.`,soon:`Coming soon`},episodeTypes:{vestibular:`Vestibular episode`,migraine_headache:`Migraine with headache`,migraine_no_headache:`Migraine without headache`,other:`Other`,unsure:`I don't know`},relief:{rest:`Rest`,sleep:`Sleep`,dark_room:`Resting in a dark room`,hydration:`Drinking water`,relaxation:`Relaxation or meditation`,cold_compress:`Cold compress`,warm_compress:`Warm compress`,shower:`Shower`,food:`Food`,other:`Other`},impact:{work_study:`Work or study`,sleep:`Sleep`,daily_activities:`Everyday activities`,social:`Contact with family and friends`,movement:`Movement and physical activity`,rest:`Rest and relaxation`,other:`Other`,none:`The episode didn't limit me much`},episodeFlow:{typeTitle:`What kind of episode was it?`,typeLead:`Every detail is optional. Skip what you don't know and add it later.`,intensity:`Overall intensity`,symptomsTitle:`Which symptoms appeared?`,symptomsLead:`Choose one or more. You'll rate each one in the next step.`,date:`Date`,time:`Time`,triggersTitle:`What might have triggered it?`,triggersLead:`Choose everything that applies. These are possible links, not confirmed causes. You can choose more than one.`,customTrigger:`Custom trigger`,customTriggerPlaceholder:`What was it?`,medsTitle:`Did you take any medication during the episode?`,medsLead:`Tick the medication and when you took it. It will also be saved in Treatment.`,medsLogged:`Already logged during the episode`,medsNone:`You haven't added any medication yet.`,addMed:`Add medication`,medsWhen:`When you took it`,medsOutside:`The time must be during the episode.`,helped:`Did it help?`,reliefTitle:`What brought you relief?`,summaryTitle:`Episode summary`,summaryLead:`Check what you filled in. You can edit any part.`,summaryMissing:`You can still add`,save:`Save episode`,saved:`The episode was saved`,edit:`Edit`,sections:{type:`Type`,intensity:`Intensity`,time:`Time`,symptoms:`Symptoms`,triggers:`Possible triggers`,meds:`Medication`,helped:`Did it help?`,relief:`Relief`,impact:`Limitations`},reliefLead:`You can choose more than one.`,reliefOther:`What else helped?`,reliefOtherPlaceholder:`Describe what it was`,impactTitle:`How did the episode limit you?`,impactLead:`Which areas of everyday life did it affect?`,impactOther:`What else did the episode affect?`,impactOtherPlaceholder:`Describe what it was`},symptomInfo:{open:`What does {name} mean?`,close:`Got it`,dizziness:`A feeling of lightheadedness, unsteadiness or loss of balance. You may feel your head is spinning, feel faint or feel unsure when standing or walking.`,vertigo:`A false sense of movement even though you aren't moving. You may feel that you are spinning, that the room is turning or that your surroundings are moving.`,brain_fog:`A state in which it is hard to concentrate, think clearly or process information. Your thinking may feel slower, words may be harder to find or your thoughts harder to follow.`,visual_sensitivity:`Increased sensitivity to visual stimuli. Moving images, busy environments, patterns, crowds or screens can trigger dizziness, nausea or disorientation.`,tinnitus:`Hearing a sound in one or both ears even though there is no real source of sound around you. It may be ringing, humming, buzzing or hissing.`,rocking:`A feeling as if your body or surroundings are gently rocking, swaying from side to side or moving back and forth, like on a boat.`,floating:`A feeling as if you are floating, without firm contact with the ground.`,unsteadiness:`A feeling of unsteadiness when standing or walking, as if you are losing your balance, drifting to the sides or need support to move.`},quickIntake:{title:`Which medication did you take?`,lead:`Choose a medication. Next you'll enter the time and whether it helped.`,add:`Add a new medication`,empty:`You haven't added any medication yet. Add one and then log taking it.`},plus:JSON.parse(`{"name":"Vestie+","lockedLabel":"Part of Vestie+","tryChip":"Try it","demoChip":"Sample","features":{"weather":{"title":"Weather and pressure","text":"Weather and atmospheric pressure are recorded automatically based on your location."},"forecast":{"title":"Weather alerts","text":"Alerts you in advance about forecast larger changes in atmospheric pressure, temperature or humidity."},"finder":{"title":"Pattern finder","text":"Compares days with and without symptoms and shows possible patterns."},"stats":{"title":"Advanced statistics","text":"Follow long-term trends, when episodes occur and an overview of medication use by month."},"health":{"title":"Health apps connection","text":"Automatic recording of sleep, steps and workouts through Health Connect, including data from supported watches.","textIos":"Automatic recording of sleep, steps and workouts through Apple Health, including data from supported watches."},"report":{"title":"Extended report for your doctor","text":"An extended report with weather, atmospheric pressure, physical activity and possible patterns."}},"periods":{"d90":"90 days","d180":"6 months","d365":"12 months"},"plans":{"yearly":{"name":"Yearly","per":"per year","hint":"Works out at {monthly} a month, {trial} free","hintNoTrial":"Works out at {monthly} a month","badge":"Save {percent}%","cta":"Try {trial} free","ctaNoTrial":"Subscribe for {price} a year","terms":"{trial} free, then {price} a year. The subscription renews automatically. Cancel it in {store} before the trial ends and you pay nothing.","termsNoTrial":"{price} a year. The subscription renews automatically until you cancel it in {store}."},"monthly":{"name":"Monthly","per":"per month","hint":"{trial} free, cancel any time","hintNoTrial":"Cancel any time","cta":"Try {trial} free","ctaNoTrial":"Subscribe for {price} a month","terms":"{trial} free, then {price} a month. The subscription renews automatically. Cancel it in {store} before the trial ends and you pay nothing.","termsNoTrial":"{price} a month. The subscription renews automatically until you cancel it in {store}."}},"paywall":{"title":"A clearer overview with extended tracking","lead":"Vestie+ brings you weather and pressure tracking, alerts about weather changes and a comparison that shows possible patterns in your entries. The basic diary stays free.","choosePlan":"Choose your subscription","renewal":"Prices include VAT. {store} handles the payment. You can cancel the subscription at any time in {store} settings. Cancellation takes effect at the end of the paid period or the free trial, and you keep Vestie+ until then.","withdrawal":"You can withdraw from the contract without giving a reason within 14 days of the start of the subscription, even if it starts with a free trial, and we will refund the full amount. You can withdraw from the app (Vestie+ → Withdraw from the contract here) with a form on our website. Details are in the terms of use.","acceptTerms":"By continuing, you accept the {terms}.","acceptTermsLink":"terms of use","loadingPrices":"Loading prices…","pricesFailed":"Prices could not be loaded. Check your internet connection and try again.","retryPrices":"Try again","restored":"You already have a subscription. Vestie+ is on again.","freeTitle":"The basic diary stays free","freeText":"Symptom and episode entries, calendar, insights, medications, sleep and the doctor's report. When a subscription ends, your entries stay yours.","demoNote":"Nothing is charged in this preview.","restore":"Restore purchase","redeem":"I have a promo code","disclaimer":"Vestie+ is not a medical device. It does not provide a diagnosis or treatment and does not replace seeing a doctor.","notNow":"Not now","nativeOnly":"Purchases will be available in the mobile app.","nothingToRestore":"We found no purchase to restore.","purchaseFailed":"The purchase did not go through. Please try again later.","purchasePending":"The payment is still processing. Vestie+ turns on once the store confirms it.","provider":"Provider: IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, Slovakia, company ID 47321547, support@vestibularnamigrena.sk.","verifyNeeded":"{store} hasn't confirmed your Vestie+ for a while. Connect to the internet and tap Restore purchase. Your entries stay safe."},"redeem":{"title":"Promo code","single":"Enter a single-use code in {store}: tap the button below, enter the code and confirm. When you come back to the app, Vestie+ turns on by itself.","promo":"Enter a promotion code, for example from the community, when you subscribe: choose a plan, continue to the purchase, and in the {store} window tap the payment method and then Redeem code.","trial":"Even with a code, it is a free trial after which the subscription renews and is charged. {store} shows you its length before you confirm.","open":"Open {store}","preview":"Codes cannot be redeemed in this preview. In the app, {store} opens."},"manage":{"title":"Your Vestie+","lead":"Everything in one place. You can turn any feature on or off at any time.","welcomeTitle":"Welcome to Vestie+","welcomeLead":"Turn on weather and pressure first. You will find the other features in the list.","features":"Features","subscription":"Subscription","trialUntil":"Free trial until {date}","since":"Active since {date}","cancel":"Cancel subscription","cancelHint":"Your entries stay on your phone.","cancelTitle":"Cancel Vestie+?","cancelText":"Vestie+ features will be locked. All your entries, including recorded weather and pressure, stay with you.","cancelConfirm":"Cancel subscription","cancelled":"Vestie+ is cancelled","toToday":"Continue to Home","enableWeather":"Turn on weather and pressure","manageStore":"Manage in Google Play","manageStoreHint":"Change or cancel your subscription here. Your records stay on your phone."},"change":{"row":"Switch to the yearly plan","rowHint":"{price} per year, works out at {monthly} a month","rowHintNoPrice":"The yearly plan costs less","title":"Switch to the yearly plan?","price":"The yearly plan for {price} per year starts right away. It then renews once a year until you cancel it.","noPrice":"The yearly plan starts right away. {store} shows you the price before you confirm. It then renews once a year until you cancel it.","billing":"You pay for it on the day your monthly plan would otherwise be charged, so you never pay twice. If your free trial is still running, you keep it.","confirm":"You confirm the change in the {store} window. The app then shows you the confirmation of the yearly plan with the withdrawal period.","continue":"Continue","done":"You now have the yearly plan","failed":"The plan could not be changed. Please try again.","ended":"Your subscription has already ended. You can choose a plan again."},"withdraw":{"row":"Withdraw from the contract here","rowHint":"No reason needed until {date}. We refund the full amount.","rowHintTrial":"No reason needed until {date}. During the trial you pay nothing.","title":"Withdrawal from the contract","lead":"You can withdraw from the Vestie+ subscription contract without giving a reason until {date}. You send the withdrawal with a form on our website, which opens in your browser.","leadLate":"The 14-day period for withdrawing without giving a reason has passed. If you believe you are entitled to withdraw for another reason, you can use the form or write to us.","note":"The app sends and stores nothing in the process. You can also withdraw by emailing {address} or with the model form in the terms of use. The form is also at vestibularnamigrena.sk/vestie/odstupenie, in case you no longer have the app.","demoNote":"In this preview the form does not open and nothing is sent.","stepForm":"In the form, enter your name and email. We fill in the order number for you if the app knows it.","stepConfirm":"Confirm with the “Confirm withdrawal from the contract” button. Your notice is sent immediately and you receive a confirmation with the date and time by email.","stepAfter":"We refund the full amount through Google Play within 14 days and Vestie+ is switched off. Your entries stay on your phone.","stepAfterTrial":"You are in the free trial, so we cancel the subscription and you pay nothing. Vestie+ is then switched off and your entries stay on your phone.","openForm":"Continue to the form","openFailed":"The form could not be opened. Write to us at {address}."},"confirmation":{"row":"Subscription confirmation","rowHint":"Main terms and withdrawal period","title":"Subscription confirmation","lead":"The main terms of your Vestie+ contract. The app stored this confirmation as it read on the day it was created and no longer changes it. Also save it to a file, so you still have it if you uninstall the app.","plan":"Subscription","price":"Price","priceUnknown":"As in your {store} receipt","started":"Start","trialEnd":"Free trial until","order":"Order number","withdrawUntil":"Withdrawal possible until","providerTitle":"Provider","providerText":"IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, Slovakia, company ID 47321547, tax ID 2023812813, VAT ID SK2023812813 (registered under Section 7a of the Slovak VAT Act, not a VAT payer), registered in the Commercial Register of the Municipal Court Bratislava III, section Sro, file no. 90506/B. Contact: {email}, phone +421 902 811 486.","renewalTitle":"Renewal and cancellation","renewalText":"Prices include VAT. The subscription renews and is charged automatically at the end of each period until you cancel it. If it starts with a free trial, the first payment is taken only after the trial ends, and if you cancel earlier, you pay nothing. You can cancel at any time in the subscription settings in {store} (Vestie+ → {manage}). You then keep Vestie+ until the end of the paid period or the free trial.","withdrawalTitle":"Withdrawal from the contract","withdrawalText":"You may withdraw from the contract without giving a reason until {date}, that is, within 14 days of the start of the subscription, including the free trial. You can withdraw with the form at vestibularnamigrena.sk/vestie/odstupenie (from the app under Vestie+ → {row}), by emailing {email}, or with the model form below. If you withdraw during the free trial, we will cancel the subscription and you will pay nothing. If a payment has already been made, we will refund the full amount through {store} no later than 14 days after we receive your notice. We do not deduct anything for the days you used Vestie+.","termsText":"The contract is governed by the terms of use, version {version}. Their full text as of the day the confirmation was created is part of the saved confirmation.","termsOpen":"Open the terms of use","save":"Save confirmation","saved":"Confirmation saved","saveFailed":"The confirmation could not be saved. Please try again.","fileName":"plus-confirmation","created":"Created {time}","demoNote":"In this preview, the subscription is only a demo and nothing is charged.","snapshotNote":"Text stored {time}"},"charts":{"legend":"Chart legend","showTable":"Show as a table"},"weather":{"hpa":"{value} hPa","temps":"{min} to {max} °C","changeShort":"{value} from the day before","conditions":{"clear":"Clear","partly":"Partly cloudy","cloudy":"Cloudy","fog":"Fog","rain":"Rain","snow":"Snow","storm":"Storm"},"offLead":"The app will record the weather and atmospheric pressure every day so you have them alongside your entries and can compare them.","factRecord":"From the moment you turn this on, pressure, temperature, humidity and weather are recorded for each day. Recorded days stay on your phone. Days before that are not filled in.","factLocation":"Each update sends OpenWeather Ltd. (United Kingdom) your location, rounded to about 10 km. Technically it also sees your IP address and your phone model and system version.","factHealth":"None of your entries are ever sent.","factOff":"You can turn this off at any time.","enable":"Allow location and turn on","today":"Today","condition":"Weather","temperature":"Temperature","humidity":"Humidity","humidityValue":"Humidity {value}%","forecastWord":"forecast","estimateWord":"estimate","episodeWord":"episode","chartTitle":"Pressure over time","rangeDays":"{n} days","chartLabel":"Chart of barometric pressure over the last {n} days and the forecast for the coming days. Dots mark days with an episode.","legendPressure":"Pressure","legendForecast":"Forecast","legendEpisode":"Day with an episode","colDay":"Day","colPressure":"Pressure","colChange":"Change","colEpisode":"Episode","forecastTitle":"Forecast for the coming days","linkTitle":"Pressure and your entries","linkText":"In the pattern finder you can compare pressure with your own entries.","openFinder":"Open pattern finder","myLocation":"For your location","noData":"There is no weather data for today yet.","settings":"Settings","updateLocation":"Update now","turnOff":"Turn off weather and pressure","turnOffHint":"Recorded days will stay.","turnOffTitle":"Turn off weather and pressure?","turnOffText":"The app will stop checking the weather and forget your location. Days already recorded will stay.","attribution":"Weather data provided by OpenWeather","disclaimer":"Data comes from weather models for your approximate location and forecasts can differ from reality. Days when you didn't open the app are an estimate from the latest forecast. A link with weather is not proof of a cause.","loading":"Checking the weather…","enabled":"Weather and pressure are on","errors":{"denied":"This won't work without location access. Allow it in your phone or browser settings.","unavailable":"We couldn't find your location. Please try again.","network":"We couldn't load the weather. Check your internet connection.","setup":"Weather isn't set up in this version yet. Please try again later."},"episodeDay":"Weather and activity that day","updated":"Updated {time}. Data refreshes by itself.","stale":"No connection. The latest data is from {time}.","bands":{"low":"Low pressure","normal":"Normal pressure","high":"Higher pressure","veryHigh":"Very high pressure"},"bandRanges":{"low":"below 1000 hPa","normal":"1000 to 1020 hPa","high":"1021 to 1029 hPa","veryHigh":"1030 hPa and above"},"bandTitle":"What the pressure values mean","bandNow":"now","bandNote":"The values are a rough guide. Pressure is converted to sea level, the same as in weather forecasts, so it can be compared at higher altitudes too. Besides the value itself, the app shows the change from the previous day, and the pattern finder compares days when pressure changed by 6 hPa or more."},"health":{"connected":"Connected","notConnected":"Not connected","stepsValue":"{value} steps","lead":"Sleep, steps and workouts can be read directly from your phone through Health Connect. Watches such as Garmin, Samsung or Fitbit write there too.","leadIos":"Sleep, steps and workouts can be read directly from your phone through Apple Health. Watches such as Apple Watch or Garmin write there too.","providers":{"apple_health":"Apple Health","health_connect":"Health Connect"},"typesTitle":"What to read","types":{"sleep":"Sleep","steps":"Steps","workouts":"Workouts"},"privacy":"Data is only read onto this phone and is not sent anywhere. Sleep you entered by hand is not overwritten.","lastSync":"Last read {time}","stepsToday":"Steps today","sleepToday":"Sleep last night","stepsWeek":"Steps over the last 7 days","sleepWeek":"Sleep over the last 7 nights (hours)","noValue":"no entry","disconnect":"Disconnect","disconnectTitle":"Disconnect the health app?","disconnectText":"The app will stop reading new data. What has already been read stays in your entries.","revokeHint":{"health_connect":"The app will also revoke its read access in Health Connect.","apple_health":"You can revoke read access in the Health app under Sharing."},"disconnectedToast":"Disconnected","openSettings":"Settings","connectedToast":"Connected","connectTo":{"apple_health":"Connect to Apple Health","health_connect":"Connect to Health Connect"},"browserOnly":"A web browser cannot access this data. The connection only works in the mobile app, where data is read automatically once you allow it. So this preview shows nothing here rather than made-up numbers.","errors":{"denied":"Data can't be read without permission. Allow it in your phone settings.","unavailable":"The health app isn't available on this phone. On Android, install Health Connect."},"typesHint":"For workouts, only the type and duration are read, for example cycling, hockey or strength training. Walking counts in steps.","workouts":{"cycling":"Cycling","running":"Running","walking":"Walking","hiking":"Hiking","swimming":"Swimming","strength":"Strength training","hockey":"Hockey","soccer":"Football","basketball":"Basketball","volleyball":"Volleyball","teamSport":"Team sport","tennis":"Tennis","racket":"Racket sport","yoga":"Yoga and stretching","dance":"Dance","skiing":"Skiing","skating":"Skating","climbing":"Climbing","rowing":"Rowing","cardio":"Cardio","combat":"Combat sports","other":"Other activity"},"workoutsWeek":"Workouts in the last 7 days","workoutsNone":"No workouts in the last 7 days."},"finder":{"ofDays":"{a} of {b}","percent":"{n}%","factors":{"pressure_drop":"Day with a pressure drop of 6 hPa or more","pressure_rise":"Day with a pressure rise of 6 hPa or more","humid":"Day with high humidity (85% or more)","temp_swing":"Day with a temperature change of 8 °C or more","short_sleep":"Night shorter than 6 hours","poor_sleep":"Night with poor sleep quality","high_steps":"Day with 12,000 steps or more","low_steps":"Day with fewer than 3,000 steps","period":"Days around your period","workout":"Day with a workout of 30 min or more"},"strength":{"strong":"Clearer difference","possible":"Possible pattern","none":"No clear difference","few":"Not enough data"},"fewFactor":"This has happened {n} times so far, which is too few to compare.","after":"Harder day that day or the next","otherDays":"On other days","lead":"The app compares how often a harder day came on the day a factor appeared or the day after, and how often when it did not appear. A harder day is a day with an episode or a symptom of intensity {intensity} or more.","summary":"In this period that's {hard} out of {days} in total.","notEnough":"So far you have {days} and {hard} recorded. Comparing needs at least 30 days and 5 harder days.","moreTitle":"What else to compare","more":{"weather":"Turn them on and we'll also compare pressure, humidity and temperature.","health":"Connect it and we'll also compare steps."},"loggedTitle":"What you marked during episodes","loggedLead":"You only record these possible triggers during episodes, so they can't be compared with days without symptoms. We only show how many times you marked them.","howTitle":"How we calculate this","howText":"For each factor we check whether a harder day came on the same day or the next day (for steps, only the next day). A day with no entries counts as a day without symptoms. If sleep or pressure data is missing for a day, we leave that day out when comparing sleep or pressure. We only show a difference once it is large enough and there are enough days to compare. Even then it may be chance, especially when labelled “Possible pattern”.","disclaimer":"A possible pattern is not proof of a cause. Results can change as you add entries. If you want to change anything about your treatment, talk to your doctor.","moreRecords":"The more days you record, the more days there are to compare. Treat the results as a rough guide, especially while you have only a few entries."},"forecast":{"today":"Today","tomorrow":"Tomorrow","signals":{"pressure_drop":"A pressure drop of {amount} hPa is forecast.","pressure_rise":"A pressure rise of {amount} hPa is forecast.","humid":"High humidity is forecast ({amount}%).","temp_swing":"A temperature change of {amount} °C is forecast."},"levels":{"change":"Notable change forecast","calm":"No major changes"},"cardTitle":"Weather change · {day}","factWeather":"Follow the forecast of atmospheric pressure, humidity and temperature for the coming days.","factRecords":"Choose which changes the app should alert you about. Pressure drop is preselected and you can change the selection at any time.","factNotify":"You get the alert in the evening before the day the chosen change is forecast for.","factOff":"You can turn the alerts off at any time if they do not suit you.","offLead":"The app alerts you in advance about notable weather changes expected the next day. You choose which changes you want to be alerted about.","disclaimer":"The alerts only report the weather forecast from meteorological models for your approximate location, and reality may differ. They say nothing about how you will feel and are not health advice. Don't change medication or treatment because of them.","enable":"Turn on weather alerts","calmText":"None of the changes we follow are forecast.","lead":"Notable weather changes for today and the next three days.","weatherOff":"Turn on weather and pressure","weatherOffHint":"Alerts need the weather forecast.","notifyTitle":"Notifications","notify":"Alert me ahead of time","notifyHint":"The evening before a day with a chosen change. Based on the forecast from when you last opened the app.","notifyTime":"When to alert me","previewLabel":"This is how the notification will look on your phone:","disable":"Turn off weather alerts","staleForecast":"The forecast is more than a day old, so we're not alerting from it right now. Check your internet connection.","nothingToNotify":"The current forecast gives nothing to alert you about right now.","alertsTitle":"What to alert me about","alerts":{"pressure_drop":"Pressure drop","pressure_rise":"Pressure rise","humid":"High humidity","temp_swing":"Sharp temperature change"},"alertsNone":"Choose at least one change, otherwise the app won't alert you about anything."},"stats":{"empty":"Statistics are built from your entries. Once you have recorded symptoms or episodes, you'll see them here.","noCompare":"no comparison","same":"same as before","less":"{value} less","more":"{value} more","compareTitle":"Compared with the previous period","compareLead":"The last {days} compared with the same length of time before.","symptomDaysValue":"days with symptoms: {n}","trendTitle":"Days with symptoms by month","trendLabel":"Column chart of the number of days with symptoms over the last 12 months.","colMonth":"Month","rhythmTitle":"When episodes start","rhythmLead":"{n} in total, by day of the week and part of the day.","parts":{"morning":"Morn.","afternoon":"Aft.","evening":"Eve.","night":"Night"},"cycleStart":"First day of your period","cycleOffset":"Day {n} from the start","cycleTitle":"Episodes around your period","cycleLead":"From {n} recorded periods. The app does not predict your next period.","colCycleDay":"Day","reliefTitle":"What you most often recorded as relief","impactTitle":"What episodes limited most often","medTitle":"Medication use by month","medLead":"How many times you logged each medication in each month of the chosen period.","medSince":"Taking since {date}","medDisclaimer":"This is only an overview of your records, not an assessment of the medication. Make treatment decisions with your doctor.","medTotal":"{count} in total, last on {date}","colCount":"Count"}}`),failure:{title:`This screen couldn't be shown`,text:`Your entries are still saved. Try again. If that doesn't help, create a backup or restore your data from a backup.`,retry:`Try again`,backup:`Backup and restore`,home:`Go to Home`},notifications:{channelReminders:`Daily reminder`,channelForecast:`Weather changes`,reminderBody:`How are you today? Note down how you feel.`,denied:`Your phone did not allow notifications. You can turn them on in the phone settings.`},about:{title:`About`,row:`About and licences`,appVersion:`Version {version}`,publisherTitle:`Who publishes the app`,publisherText:`Vestie is published by IronPhysique s. r. o., Rovniankova 1691/24, 851 02 Bratislava, Slovakia, company ID 47321547, tax ID 2023812813, VAT ID SK2023812813 (registered under Section 7a of the Slovak VAT Act, not a VAT payer), registered in the Commercial Register of the Municipal Court Bratislava III, section Sro, file no. 90506/B.
Support and questions about personal data: support@vestibularnamigrena.sk, phone +421 902 811 486.`,medicalTitle:`The app is not a medical device`,medicalText:`Vestie is a personal diary. It does not diagnose, treat, cure or prevent any disease, does not recommend medications or dosages and does not replace a doctor. If you have sudden, severe or unusual symptoms, seek medical help or call 155 or 112.`,weatherTitle:`Weather data`,weatherText:`Weather and air pressure in Vestie+ are provided by OpenWeather (openweathermap.org).`,licensesTitle:`Open-source licences`,licensesText:`Vestie uses these libraries and fonts. Thank you to their authors.
DM Sans and DM Serif Display - © The DM Sans Project Authors, © Google Inc., SIL Open Font License 1.1 (openfontlicense.org)
Lucide - © Lucide Contributors, ISC licence (lucide.dev/license)
Capacitor and its plugins - © Ionic Team, MIT licence (github.com/ionic-team/capacitor)
Capacitor Health and Native Purchases - © Capgo, Martin Donadieu, MPL 2.0 licence, original source code at github.com/Cap-go, Vestie changes below (Modified source code)
GSAP - © GreenSock, standard no-charge licence (gsap.com/standard-license)
fontsource - © Fontsource Authors, MIT licence
The full licence texts are at the addresses given.`,source:{link:`Modified source code (MPL 2.0)`,title:`Modified source code`,lead:`The Capacitor Health and Native Purchases plugins by Capgo are licensed under the Mozilla Public License 2.0. Vestie changes a few lines in them. Here are these changes in full, as a diff against the original source code at github.com/Cap-go. The licence text is at mozilla.org/MPL/2.0.`,codeLabel:`Changes in {name}`,loading:`Loading.`,error:`The changes couldn't be loaded. Please try again.`}},pinConfirm:{title:`Confirm with your PIN`,export:`The export contains all your entries in readable form. Enter your PIN.`,backup:`The backup contains all your entries. Enter your PIN.`,restore:`Restoring replaces all entries on this phone. Enter your PIN.`,erase:`Deleting can't be undone. Enter your PIN.`,autoLock:`With a longer time, the app stays unlocked longer after you leave it. Enter your PIN.`},damaged:{title:`Your data couldn't be opened`,text:`The entries stored on your phone can't be read right now. The app won't change or overwrite them.`,saveText:`Save them to a file so they aren't lost. Our support can help you with them.`,support:`If this keeps happening after you restart the app, write to us at {email}.`,save:`Save data to a file`,retry:`Try again`,fileName:`damaged-data`,saved:`The file is ready.`,saveError:`The file couldn't be saved. Please try again.`,movedText:`Your data is encrypted with a key that exists only on the phone where it was created. After a transfer to a new phone, it won't open.`,deviceTitle:`Your data can't be opened right now`,deviceText:`Your phone didn't provide the key your entries are encrypted with. Your entries stay on the phone and the app won't change them. Try again, or restart your phone.`},storageAlert:{text:`Your latest changes couldn't be saved on your phone. Free up some space and create a backup so your entries aren't lost.`,action:`Create a backup`},webPreview:{text:`This is a preview of the app in your browser. Data is stored only in this browser and isn't protected the way it is in the phone app, so don't enter real health data here.`}}},ka=[`sk`,`cs`,`en`],Aa={sk:`sk-SK`,cs:`cs-CZ`,en:`en-GB`},ja=`sk`;function Ma(e){ja=Oa[e]?e:`sk`,document.documentElement.lang=ja}var Na=()=>Aa[ja];function Pa(e,t){return t.split(`.`).reduce((e,t)=>e?.[t],e)}function Fa(e,t){return t?e.replace(/\{(\w+)\}/g,(e,n)=>t[n]??``):e}function Ia(e,t,n){let r=Pa(Oa[e],t)??Pa(Oa.sk,t);return typeof r==`string`?Fa(r,n):(console.warn(`[i18n] Chýba preklad: ${t}`),t)}var L=(e,t)=>Ia(ja,e,t);function R(e,t){let n=new Intl.PluralRules(Na()).select(t),r=Pa(Oa[ja],e)??{};return Fa(r[n]??r.other??e,{n:t})}function La(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function Ra(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var za={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},Ba={duration:.5,overwrite:!1,delay:0},Va,Ha,z,Ua=1e8,B=1/Ua,Wa=Math.PI*2,Ga=Wa/4,Ka=0,qa=Math.sqrt,Ja=Math.cos,Ya=Math.sin,Xa=function(e){return typeof e==`string`},Za=function(e){return typeof e==`function`},Qa=function(e){return typeof e==`number`},$a=function(e){return e===void 0},eo=function(e){return typeof e==`object`},to=function(e){return e!==!1},no=function(){return typeof window<`u`},ro=function(e){return Za(e)||Xa(e)},io=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},ao=Array.isArray,oo=/random\([^)]+\)/g,so=/,\s*/g,co=/(?:-?\.?\d|\.)+/gi,lo=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,uo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,fo=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,po=/[+-]=-?[.\d]+/,mo=/[^,'"\[\]\s]+/gi,ho=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,V,go,_o,vo,yo={},bo={},xo,So=function(e){return(bo=$o(e,yo))&&gl},Co=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},wo=function(e,t){return!t&&console.warn(e)},To=function(e,t){return e&&(yo[e]=t)&&bo&&(bo[e]=t)||yo},Eo=function(){return 0},Do={suppressEvents:!0,isStart:!0,kill:!1},Oo={suppressEvents:!0,kill:!1},ko={suppressEvents:!0},Ao={},jo=[],Mo={},No,Po={},Fo={},Io=30,Lo=[],Ro=``,zo=function(e){var t=e[0],n,r;if(eo(t)||Za(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=Lo.length;r--&&!Lo[r].targetTest(t););n=Lo[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Ec(e[r],n)))||e.splice(r,1);return e},Bo=function(e){return e._gsap||zo(Is(e))[0]._gsap},Vo=function(e,t,n){return(n=e[t])&&Za(n)?e[t]():$a(n)&&e.getAttribute&&e.getAttribute(t)||n},Ho=function(e,t){return(e=e.split(`,`)).forEach(t)||e},Uo=function(e){return Math.round(e*1e5)/1e5||0},H=function(e){return Math.round(e*1e7)/1e7||0},Wo=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},Go=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Ko=function(){var e=jo.length,t=jo.slice(0),n,r;for(Mo={},jo.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},qo=function(e){return!!(e._initted||e._startAt||e.add)},Jo=function(e,t,n,r){jo.length&&!Ha&&Ko(),e.render(t,n,r||!!(Ha&&t<0&&qo(e))),jo.length&&!Ha&&Ko()},Yo=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(mo).length<2?t:Xa(e)?e.trim():e},Xo=function(e){return e},Zo=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Qo=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},$o=function(e,t){for(var n in t)e[n]=t[n];return e},es=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=eo(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},ts=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},ns=function(e){var t=e.parent||V,n=e.keyframes?Qo(ao(e.keyframes)):Zo;if(to(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},rs=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},is=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},as=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},os=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},ss=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},cs=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},ls=function(e,t,n,r){return e._startAt&&(Ha?e._startAt.revert(Oo):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},us=function e(t){return!t||t._ts&&e(t.parent)},ds=function(e){return e._repeat?fs(e._tTime,e=e.duration()+e._rDelay)*e:0},fs=function(e,t){var n=Math.floor(e=H(e/t));return e&&n===e?n-1:n},ps=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},ms=function(e){return e._end=H(e._start+(e._tDur/Math.abs(e._ts||e._rts||B)||0))},hs=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=H(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),ms(e),n._dirty||ss(n,e)),e},gs=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=ps(e.rawTime(),t),(!t._dur||As(0,t.totalDuration(),n)-t._tTime>B)&&t.render(n,!0)),ss(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-B}},_s=function(e,t,n,r){return t.parent&&os(t),t._start=H((Qa(n)?n:n||e!==V?Ds(e,n,t):e._time)+t._delay),t._end=H(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),is(e,t,`_first`,`_last`,e._sort?`_start`:0),xs(t)||(e._recent=t),r||gs(e,t),e._ts<0&&hs(e,e._tTime),e},vs=function(e,t){return(yo.ScrollTrigger||Co(`scrollTrigger`,t))&&yo.ScrollTrigger.create(t,e)},ys=function(e,t,n,r,i){if(Fc(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!Ha&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&No!==pc.frame)return jo.push(e),e._lazy=[i,r],1},bs=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},xs=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},Ss=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&bs(e)&&(e._initted||!xs(e))||(e._ts<0||e._dp._ts<0)&&!xs(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=As(0,e._tDur,t),l=fs(s,o),e._yoyo&&l&1&&(a=1-a),l!==fs(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||Ha||r||e._zTime===B||!t&&e._zTime){if(!e._initted&&ys(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?B:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&ls(e,t,n,!0),e._onUpdate&&!n&&$s(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&$s(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&os(e,1),!n&&!Ha&&($s(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},Cs=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},ws=function(e,t,n,r){var i=e._repeat,a=H(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:H(a*(i+1)+e._rDelay*i):a,o>0&&!r&&hs(e,e._tTime=e._tDur*o),e.parent&&ms(e),n||ss(e.parent,e),e},Ts=function(e){return e instanceof Oc?ss(e):ws(e,e._dur)},Es={_start:0,endTime:Eo,totalDuration:Eo},Ds=function e(t,n,r){var i=t.labels,a=t._recent||Es,o=t.duration()>=Ua?a.endTime(!1):t._dur,s,c,l;return Xa(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(ao(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},Os=function(e,t,n){var r=Qa(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=to(s.vars.inherit)&&s.parent;a.immediateRender=to(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new Hc(t[0],a,t[i+1])},ks=function(e,t){return e||e===0?t(e):t},As=function(e,t,n){return n<e?e:n>t?t:n},js=function(e,t){return!Xa(e)||!(t=ho.exec(e))?``:t[1]},Ms=function(e,t,n){return ks(n,function(n){return As(e,t,n)})},Ns=[].slice,Ps=function(e,t){return e&&eo(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&eo(e[0]))&&!e.nodeType&&e!==go},Fs=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return Xa(e)&&!t||Ps(e,1)?(r=n).push.apply(r,Is(e)):n.push(e)})||n},Is=function(e,t,n){return z&&!t&&z.selector?z.selector(e):Xa(e)&&!n&&(_o||!mc())?Ns.call((t||vo).querySelectorAll(e),0):ao(e)?Fs(e,n):Ps(e)?Ns.call(e,0):e?[e]:[]},Ls=function(e){return e=Is(e)[0]||wo(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return Is(t,n.querySelectorAll?n:n===e?wo(`Invalid scope`)||vo.createElement(`div`):e)}},Rs=function(e){return e.sort(function(){return .5-Math.random()})},zs=function(e){if(Za(e))return e;var t=eo(e)?e:{each:e},n=xc(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return Xa(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(S=t.grid===`auto`?0:(t.grid||[1,Ua])[1],!S){for(b=-Ua;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===Ua?0:s?f*u/S-.5:r/S|0,b=0,x=Ua,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):qa(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&Rs(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=js(t.amount||t.each)||0,n=n&&f<0?bc(n):n}return f=(p[e]-p.min)/p.max||0,H(p.b+(n?n(f):f)*p.v)+p.u}},Bs=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=H(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(Qa(n)?0:js(n))}},Vs=function(e,t){var n=ao(e),r,i;return!n&&eo(e)&&(r=n=e.radius||Ua,e.values?(e=Is(e.values),(i=!Qa(e[0]))&&(r*=r)):e=Bs(e.increment)),ks(t,n?Za(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=Ua,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||Qa(t)?s:s+js(t)}:Bs(e))},Hs=function(e,t,n,r){return ks(ao(e)?!t:n===!0?!!(n=0):!r,function(){return ao(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},Us=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},Ws=function(e,t){return function(n){return e(parseFloat(n))+(t||js(n))}},Gs=function(e,t,n){return Xs(e,t,0,1,n)},Ks=function(e,t,n){return ks(n,function(n){return e[~~t(n)]})},qs=function e(t,n,r){var i=n-t;return ao(t)?Ks(t,e(0,t.length),n):ks(r,function(e){return(i+(e-t)%i)%i+t})},Js=function e(t,n,r){var i=n-t,a=i*2;return ao(t)?Ks(t,e(0,t.length-1),n):ks(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},Ys=function(e){return e.replace(oo,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(so);return Hs(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},Xs=function(e,t,n,r,i){var a=t-e,o=r-n;return ks(i,function(t){return n+((t-e)/a*o||0)})},Zs=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=Xa(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(ao(t)&&!ao(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=$o(ao(t)?[]:{},t));if(!u){for(c in n)Ac.call(s,t,c,`get`,n[c]);a=function(e){return Zc(e,s)||(o?t.p:t)}}}return ks(r,a)},Qs=function(e,t,n){var r=e.labels,i=Ua,a,o,s;for(a in r)o=r[a]-t,o<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},$s=function(e,t,n){var r=e.vars,i=r[t],a=z,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&jo.length&&Ko(),o&&(z=o),l=s?i.apply(c,s):i.call(c),z=a,l},ec=function(e){return os(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Ha),e.progress()<1&&$s(e,`onInterrupt`),e},tc,nc=[],rc=function(e){if(e){if(e=!e.name&&e.default||e,no()||e.headless){var t=e.name,n=Za(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:Eo,render:Zc,add:Ac,kill:$c,modifier:Qc,rawVars:0},a={targetTest:0,get:0,getSetter:qc,aliases:{},register:0};if(mc(),e!==r){if(Po[t])return;Zo(r,Zo(ts(e,i),a)),$o(r.prototype,$o(i,ts(e,a))),Po[r.prop=t]=r,e.targetTest&&(Lo.push(r),Ao[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}To(t,r),e.register&&e.register(gl,r,nl)}else nc.push(e)}},U=255,ic={aqua:[0,U,U],lime:[0,U,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,U],navy:[0,0,128],white:[U,U,U],olive:[128,128,0],yellow:[U,U,0],orange:[U,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[U,0,0],pink:[U,192,203],cyan:[0,U,U],transparent:[U,U,U,0]},ac=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*U+.5|0},oc=function(e,t,n){var r=e?Qa(e)?[e>>16,e>>8&U,e&U]:0:ic.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),ic[e])r=ic[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&U,r&U,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&U,e&U]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(co),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=ac(s+1/3,i,a),r[1]=ac(s,i,a),r[2]=ac(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(lo),n&&r.length<4&&(r[3]=1),r}else r=e.match(co)||ic.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/U,a=r[1]/U,o=r[2]/U,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},sc=function(e){var t=[],n=[],r=-1;return e.split(lc).forEach(function(e){var i=e.match(uo)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},cc=function(e,t,n){var r=``,i=(e+r).match(lc),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=oc(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=sc(e),s=n.c,s.join(r)!==l.c.join(r)))for(c=e.replace(lc,`1`).split(uo),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(lc),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},lc=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in ic)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),uc=/hsl[a]?\(/,dc=function(e){var t=e.join(` `),n;if(lc.lastIndex=0,lc.test(t))return n=uc.test(t),e[1]=cc(e[1],n),e[0]=cc(e[0],n,sc(e[1])),!0},fc,pc=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,_=y-o,(_>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?4:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){xo&&(!_o&&no()&&(go=_o=window,vo=go.document||{},yo.gsap=gl,(go.gsapVersions||(go.gsapVersions=[])).push(gl.version),So(bo||go.GreenSockGlobals||!go.gsap&&go||{}),nc.forEach(rc)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},fc=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),fc=0,l=Eo},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),mc(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s},d}(),mc=function(){return!fc&&pc.wake()},W={},hc=/^[\d.\-M][\d.\-,\s]/,gc=/["']/g,_c=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(gc,``).trim():+c,r=s.substr(o+1).trim();return t},vc=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},yc=function(e){var t=(e+``).split(`(`),n=W[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[_c(t[1])]:vc(e).split(`,`).map(Yo)):W._CE&&hc.test(e)?W._CE(``,e):n},bc=function(e){return function(t){return 1-e(1-t)}},xc=function(e,t){return e&&(Za(e)?e:W[e]||yc(e))||t},Sc=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return Ho(e,function(e){for(var t in W[e]=yo[e]=i,W[a=e.toLowerCase()]=n,i)W[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=W[e+`.`+t]=i[t]}),i},Cc=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},wc=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/Wa*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*Ya((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:Cc(s);return a=Wa/a,c.config=function(n,r){return e(t,n,r)},c},Tc=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:Cc(r);return i.config=function(n){return e(t,n)},i};Ho(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;Sc(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),W.Linear.easeNone=W.none=W.Linear.easeIn,Sc(`Elastic`,wc(`in`),wc(`out`),wc()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};Sc(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),Sc(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),Sc(`Circ`,function(e){return-(qa(1-e*e)-1)}),Sc(`Sine`,function(e){return e===1?1:-Ja(e*Ga)+1}),Sc(`Back`,Tc(`in`),Tc(`out`),Tc()),W.SteppedEase=W.steps=yo.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-B;return function(e){return((r*As(0,a,e)|0)+i)*n}}},Ba.ease=W[`quad.out`],Ho(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return Ro+=e+`,`+e+`Params,`});var Ec=function(e,t){this.id=Ka++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Vo,this.set=t?t.getSetter:qc},Dc=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,ws(this,+e.duration,1,1),this.data=e.data,z&&(this._ctx=z,z.data.push(this)),fc||pc.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,ws(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(mc(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(hs(this,e),!n._dp||n.parent||gs(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&_s(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===B||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),Jo(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+ds(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+ds(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?fs(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-B?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?ps(this.parent._time,this):this._tTime;return this._rts=+e||0,this._ts=this._ps||e===-B?0:this._rts,this.totalTime(As(-Math.abs(this._delay),this.totalDuration(),n),t!==!1),ms(this),cs(this)},t.paused=function(e){return arguments.length?(this._ps!==e&&(this._ps=e,e?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(mc(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==B&&(this._tTime-=B)))),this):this._ps},t.startTime=function(e){if(arguments.length){this._start=H(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&_s(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(to(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ps(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=ko);var t=Ha;return Ha=e,qo(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),Ha=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,Ts(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,Ts(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(Ds(this,e),to(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,to(t)),this._dur||(this._zTime=-B),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-B:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-B,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-B)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=Za(e)?e:Xo,a=function(){var e=t.then;t.then=null,n&&n(),Za(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){ec(this)},e}();Zo(Dc.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-B,_prom:0,_ps:!1,_rts:1});var Oc=function(e){Ra(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=to(t.sortChildren),V&&_s(t.parent||V,La(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&vs(La(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return Os(0,arguments,this),this},n.from=function(e,t,n){return Os(1,arguments,this),this},n.fromTo=function(e,t,n,r){return Os(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,ns(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new Hc(e,t,Ds(this,n),1),this},n.call=function(e,t,n){return _s(this,Hc.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new Hc(e,n,Ds(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,ns(n).immediateRender=to(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,ns(r).immediateRender=to(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:H(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==V&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=H(o%f),o===i?(d=this._repeat,c=a):(_=H(o/f),d=~~_,d&&d===_&&(c=a,d--),c>a&&(c=a)),_=fs(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:H(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&$s(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=Cs(this,H(r),H(c)),m&&(o-=c-(c=m._start))),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&($s(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-B);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||Ha&&qo(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-B:B);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-B)._zTime=c>=r?1:-1,this._ts))return this._start=g,ms(this),this.render(e,t,n);this._onUpdate&&!t&&$s(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g===this._start||Math.abs(h)!==Math.abs(this._ts))&&(this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&os(this,1),!t&&!(e<0&&!r)&&(o||r||!i)&&($s(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(Qa(t)||(t=Ds(this,t,e)),!(e instanceof Dc)){if(ao(e))return e.forEach(function(e){return n.add(e,t)}),this;if(Xa(e))return this.addLabel(e,t);if(Za(e))e=Hc.delayedCall(0,e);else return this}return this===e?this:_s(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-Ua);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof Hc?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return Xa(e)?this.removeLabel(e):Za(e)?this.killTweensOf(e):(e.parent===this&&as(this,e),e===this._recent&&(this._recent=this._last),ss(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=H(pc.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=Ds(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=Hc.delayedCall(0,t||Eo,n);return r.data=`isPause`,this._hasPause=1,_s(this,r,Ds(this,e))},n.removePause=function(e){var t=this._first;for(e=Ds(this,e);t;)t._start===e&&t.data===`isPause`&&os(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)Nc!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=Is(e),i=this._first,a=Qa(t),o;i;)i instanceof Hc?Go(i._targets,r)&&(a?(!Nc||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=Ds(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=Hc.to(n,Zo({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||B,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&ws(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,Zo({startAt:{time:Ds(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),Qs(this,Ds(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),Qs(this,Ds(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+B)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=H(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return ss(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),ss(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=Ua,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),o=r._start,o>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,_s(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=H(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;ws(n,n===V&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(V._ts&&(Jo(V,ps(e,V)),No=pc.frame),pc.frame>=Io){Io+=za.autoSleep||120;var t=V._first;if((!t||!t._ts)&&za.autoSleep&&pc._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||pc.sleep()}}},t}(Dc);Zo(Oc.prototype,{_lock:0,_hasPause:0,_forcing:0});var kc=function(e,t,n,r,i,a,o){var s=new nl(this._pt,e,t,0,1,Xc,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=Ys(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(fo)||[];u=fo.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?Wo(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=fo.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(po.test(r)||g)&&(s.e=0),this._pt=s,s},Ac=function(e,t,n,r,i,a,o,s,c,l){Za(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?Za(u)?c?e[t.indexOf(`set`)||!Za(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=Za(u)?c?Gc:Wc:Uc,p;if(Xa(r)&&(~r.indexOf(`random(`)&&(r=Ys(r)),r.charAt(1)===`=`&&(p=Wo(d,r)+(js(d)||0),(p||p===0)&&(r=p))),!l||d!==r||Pc)return!isNaN(d*r)&&r!==``?(p=new nl(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?Yc:Jc,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&Co(t,r),kc.call(this,e,t,d,r,f,s||za.stringFilter,c))},jc=function(e,t,n,r,i){if(Za(e)&&(e=zc(e,i,t,n,r)),!eo(e)||e.style&&e.nodeType||ao(e)||io(e))return Xa(e)?zc(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=zc(e[o],i,t,n,r);return a},Mc=function(e,t,n,r,i,a){var o,s,c,l;if(Po[e]&&(o=new Po[e]).init(i,o.rawVars?t[e]:jc(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new nl(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==tc))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},Nc,Pc,Fc=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!Va,b=t.timeline,x=i.easeReverse||d,S,C,w,T,E,ee,te,ne,re,ie,ae,D,oe;if(b&&(!f||!a)&&(a=`none`),t._ease=xc(a,Ba.ease),t._rEase=x&&(xc(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(ne=g[0]?Bo(g[0]).harness:0,D=ne&&i[ne.prop],S=ts(i,Ao),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?Oo:Do),h._lazy=0),o){if(os(t._startAt=Hc.set(g,Zo({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&to(c),startAt:null,delay:0,onUpdate:l&&function(){return $s(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(Ha||!s&&!p)&&t._startAt.revert(Oo),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),w=Zo({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&to(c),immediateRender:s,stagger:0,parent:_},S),D&&(w[ne.prop]=D),os(t._startAt=Hc.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(Ha?t._startAt.revert(Oo):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,B,B);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&to(c)||c&&!m,C=0;C<g.length;C++){if(E=g[C],te=E._gsap||zo(g)[C]._gsap,t._ptLookup[C]=ie={},Mo[te.id]&&jo.length&&Ko(),ae=v===g?C:v.indexOf(E),ne&&(re=new ne).init(E,D||S,t,ae,v)!==!1&&(t._pt=T=new nl(t._pt,E,re.name,0,1,re.render,re,0,re.priority),re._props.forEach(function(e){ie[e]=T}),re.priority&&(ee=1)),!ne||D)for(w in S)Po[w]&&(re=Mc(w,S,t,ae,E,v))?re.priority&&(ee=1):ie[w]=T=Ac.call(t,E,w,`get`,S[w],ae,v,0,i.stringFilter);t._op&&t._op[C]&&t.kill(E,t._op[C]),y&&t._pt&&(Nc=t,V.killTweensOf(E,ie,t.globalTime(n)),oe=!t.parent,Nc=0),t._pt&&c&&(Mo[te.id]=1)}ee&&tl(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!oe,f&&n<=0&&b.render(Ua,!0,!0)},Ic=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return Pc=1,e.vars[t]=`+=0`,Fc(e,o),Pc=0,s?wo(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=Uo(n)+js(u.e)),u.b&&(u.b=l.s+js(u.b))},Lc=function(e,t){var n=e[0]?Bo(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=$o({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},Rc=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(ao(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},zc=function(e,t,n,r,i){return Za(e)?e.call(t,n,r,i):Xa(e)&&~e.indexOf(`random(`)?Ys(e):e},Bc=Ro+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,Vc={};Ho(Bc+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return Vc[e]=1});var Hc=function(e){Ra(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:ns(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||V,g=(ao(t)||io(t)?Qa(t[0]):`length`in n)?[t]:Is(t),_,v,y,b,x,S,C,w;if(a._targets=g.length?zo(g):wo(`GSAP target `+t+` not found. https://gsap.com`,!za.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||ro(s)||ro(c)){n=a.vars;var T=n.easeReverse||n.yoyoEase;if(_=a.timeline=new Oc({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g}),_.kill(),_.parent=_._dp=La(a),_._start=0,u||ro(s)||ro(c)){if(b=g.length,C=u&&zs(u),eo(u))for(x in u)~Bc.indexOf(x)&&(w||={},w[x]=u[x]);for(v=0;v<b;v++)y=ts(n,Vc),y.stagger=0,T&&(y.easeReverse=T),w&&$o(y,w),S=g[v],y.duration=+zc(s,La(a),v,S,g),y.delay=(+zc(c,La(a),v,S,g)||0)-a._delay,!u&&b===1&&y.delay&&(a._delay=c=y.delay,a._start+=c,y.delay=0),_.to(S,y,C?C(v,S,g):0),_._ease=W.none;_.duration()?s=c=0:a.timeline=0}else if(f){ns(Zo(_.vars.defaults,{ease:`none`})),_._ease=xc(f.ease||n.ease||`none`);var E=0,ee,te,ne;if(ao(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(x in y={},f)x===`ease`||x===`easeEach`||Rc(x,f[x],y,f.easeEach);for(x in y)for(ee=y[x].sort(function(e,t){return e.t-t.t}),E=0,v=0;v<ee.length;v++)te=ee[v],ne={ease:te.e,duration:(te.t-(v?ee[v-1].t:0))/100*s},ne[x]=te.v,_.to(g,ne,E),E+=ne.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!Va&&(Nc=La(a),V.killTweensOf(g),Nc=0),_s(h,La(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===H(h._time)&&to(l)&&us(La(a))&&h.data!==`nested`)&&(a._tTime=-B,a.render(Math.max(0,-c)||0)),m&&vs(La(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-B&&!o?i:e<B?0:e,c,l,u,d,f,p,m,h;if(!a)Ss(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=H(s%d),s===i?(u=this._repeat,c=a):(f=H(s/d),u=~~f,u&&u===f?(c=a,u--):c>a&&(c=a)),p=this._yoyo&&u&1,p&&(c=a-c),f=fs(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(H(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(ys(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&($s(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&ls(this,e,t,n),$s(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&$s(this,`onRepeat`),(s===this._tDur||!s)&&this._tTime===s&&(o&&!this._onUpdate&&ls(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&os(this,1),!t&&(!o||r)&&(s||r||p)&&($s(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return(!t||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){fc||pc.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||Fc(this,a),o=this._ease(a/this._dur),Ic(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(hs(this,0),this.parent||is(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?ec(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Ha),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,Nc&&Nc.vars.overwrite!==!0)._first||ec(this),this.parent&&n!==this.timeline.totalDuration()&&ws(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?Is(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&rs(r,i))return t===`all`&&(this._pt=0),ec(this);for(s=this._op=this._op||[],t!==`all`&&(Xa(t)&&(d={},Ho(t,function(e){return d[e]=1}),t=d),t=Lc(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)f=c&&c[d],f&&((!(`kill`in f.d)||f.d.kill(d)===!0)&&as(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&ec(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return Os(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return Os(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return V.killTweensOf(e,t,n)},t}(Dc);Zo(Hc.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),Ho(`staggerTo,staggerFrom,staggerFromTo`,function(e){Hc[e]=function(){var t=new Oc,n=Ns.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var Uc=function(e,t,n){return e[t]=n},Wc=function(e,t,n){return e[t](n)},Gc=function(e,t,n,r){return e[t](r.fp,n)},Kc=function(e,t,n){return e.setAttribute(t,n)},qc=function(e,t){return Za(e[t])?Wc:$a(e[t])&&e.setAttribute?Kc:Uc},Jc=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Yc=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Xc=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},Zc=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Qc=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},$c=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?as(this,t,`_pt`):t.dep||(n=1),t=r;return!n},el=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},tl=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},nl=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||Jc,this.d=o||this,this.set=s||Uc,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=el,this.m=e,this.mt=n,this.tween=t},e}();Ho(Ro+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return Ao[e]=1}),yo.TweenMax=yo.TweenLite=Hc,yo.TimelineLite=yo.TimelineMax=Oc,V=new Oc({sortChildren:!1,defaults:Ba,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),za.stringFilter=dc;var rl=[],il={},al=[],ol=0,sl=0,cl=function(e){return(il[e]||al).map(function(e){return e()})},ll=function(){var e=Date.now(),t=[];e-ol>2&&(cl(`matchMediaInit`),rl.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)i=go.matchMedia(n[a]).matches,i&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),cl(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),ol=e,cl(`matchMedia`))},ul=function(){function e(e,t){this.selector=t&&Ls(t),this.data=[],this._r=[],this.isReverted=!1,this.id=sl++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){Za(e)&&(n=t,t=e,e=Za);var r=this,i=function(){var e=z,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=Ls(n)),z=r,a=t.apply(r,arguments),Za(a)&&r._r.push(a),z=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===Za?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=z;z=null,e(this),z=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof Hc&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)i=n.data[r],i.data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)i=n.data[r],i instanceof Oc?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof Hc)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t)for(var r=rl.length;r--;)rl[r].id===this.id&&rl.splice(r,1)},t.revert=function(e){this.kill(e||{})},e}(),dl=function(){function e(e){this.contexts=[],this.scope=e,z&&z.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){eo(e)||(e={matches:e});var r=new ul(0,n||this.scope),i=r.conditions={},a,o,s;for(o in z&&!r.selector&&(r.selector=z.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=go.matchMedia(e[o]),a&&(rl.indexOf(r)<0&&rl.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(ll):a.addEventListener(`change`,ll)));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),fl={registerPlugin:function(){[...arguments].forEach(function(e){return rc(e)})},timeline:function(e){return new Oc(e)},getTweensOf:function(e,t){return V.getTweensOf(e,t)},getProperty:function(e,t,n,r){Xa(e)&&(e=Is(e)[0]);var i=Bo(e||{}).get,a=n?Xo:Yo;return n===`native`&&(n=``),e&&(t?a((Po[t]&&Po[t].get||i)(e,t,n,r)):function(t,n,r){return a((Po[t]&&Po[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if(e=Is(e),e.length>1){var r=e.map(function(e){return gl.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=Po[t],o=Bo(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;tc._pt=0,r.init(e,n?t+n:t,tc,0,[e]),r.render(1,r),tc._pt&&Zc(1,tc)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=gl.to(e,Zo((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return V.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=xc(e.ease,Ba.ease)),es(Ba,e||{})},config:function(e){return es(za,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!Po[e]&&!yo[e]&&wo(t+` effect requires `+e+` plugin.`)}),Fo[t]=function(e,t,r){return n(Is(e),Zo(t||{},i),r)},a&&(Oc.prototype[t]=function(e,n,r){return this.add(Fo[t](e,eo(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){W[e]=xc(t)},parseEase:function(e,t){return arguments.length?xc(e,t):W},getById:function(e){return V.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Oc(e),r,i;for(n.smoothChildTiming=to(e.smoothChildTiming),V.remove(n),n._dp=0,n._time=n._tTime=V._time,r=V._first;r;)i=r._next,(t||!(!r._dur&&r instanceof Hc&&r.vars.onComplete===r._targets[0]))&&_s(n,r,r._start-r._delay),r=i;return _s(V,n,0),n},context:function(e,t){return e?new ul(e,t):z},matchMedia:function(e){return new dl(e)},matchMediaRefresh:function(){return rl.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||ll()},addEventListener:function(e,t){var n=il[e]||(il[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=il[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:qs,wrapYoyo:Js,distribute:zs,random:Hs,snap:Vs,normalize:Gs,getUnit:js,clamp:Ms,splitColor:oc,toArray:Is,selector:Ls,mapRange:Xs,pipe:Us,unitize:Ws,interpolate:Zs,shuffle:Rs},install:So,effects:Fo,ticker:pc,updateRoot:Oc.updateRoot,plugins:Po,globalTimeline:V,core:{PropTween:nl,globals:To,Tween:Hc,Timeline:Oc,Animation:Dc,getCache:Bo,_removeLinkedListItem:as,reverting:function(){return Ha},context:function(e){return e&&z&&(z.data.push(e),e._ctx=z),z},suppressOverwrites:function(e){return Va=e}}};Ho(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return fl[e]=Hc[e]}),pc.add(Oc.updateRoot),tc=fl.to({},{duration:0});var pl=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},ml=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=pl(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},hl=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(Xa(n)&&(r={},Ho(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}ml(e,n)}}}},gl=fl.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)Ha?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},hl(`roundProps`,Bs),hl(`modifiers`),hl(`snap`,Vs))||fl;Hc.version=Oc.version=gl.version=`3.15.0`,xo=1,no()&&mc(),W.Power0,W.Power1,W.Power2,W.Power3,W.Power4,W.Linear,W.Quad,W.Cubic,W.Quart,W.Quint,W.Strong,W.Elastic,W.Back,W.SteppedEase,W.Bounce,W.Sine,W.Expo,W.Circ;var _l,vl,yl,bl,xl,Sl,Cl,wl=function(){return typeof window<`u`},Tl={},El=180/Math.PI,Dl=Math.PI/180,Ol=Math.atan2,kl=1e8,Al=/([A-Z])/g,jl=/(left|right|width|margin|padding|x)/i,Ml=/[\s,\(]\S/,Nl={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},Pl=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Fl=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Il=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Ll=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Rl=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},zl=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Bl=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},Vl=function(e,t,n){return e.style[t]=n},Hl=function(e,t,n){return e.style.setProperty(t,n)},Ul=function(e,t,n){return e._gsap[t]=n},Wl=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Gl=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},Kl=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},G=`transform`,ql=G+`Origin`,Jl=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in Tl&&a){if(this.tfm=this.tfm||{},t!==`transform`)t=Nl[t]||t,~t.indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=pu(i,e)}):this.tfm[t]=o.x?o[t]:pu(i,t),t===ql&&(this.tfm.zOrigin=o.zOrigin);else return Nl.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(G)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(ql,n,``)),t=G}(a||n)&&this.props.push(t,n,a[t])},Yl=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},Xl=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(Al,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),i=Cl(),(!i||!i.isStart)&&!n[G]&&(Yl(n),r.zOrigin&&n[ql]&&(n[ql]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Zl=function(e,t){var n={target:e,props:[],revert:Xl,save:Jl};return e._gsap||gl.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},Ql,$l=function(e,t){var n=vl.createElementNS?vl.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):vl.createElement(e);return n&&n.style?n:vl.createElement(e)},eu=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(Al,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,nu(n)||n,1)||``},tu=`O,Moz,ms,Ms,Webkit`.split(`,`),nu=function(e,t,n){var r=(t||xl).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(tu[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?tu[i]:``)+e},ru=function(){wl()&&window.document&&(_l=window,vl=_l.document,yl=vl.documentElement,xl=$l(`div`)||{style:{}},$l(`div`),G=nu(G),ql=G+`Origin`,xl.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,Ql=!!nu(`perspective`),Cl=gl.core.reverting,bl=1)},iu=function(e){var t=e.ownerSVGElement,n=$l(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),yl.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),yl.removeChild(n),i},au=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},ou=function(e){var t,n;try{t=e.getBBox()}catch{t=iu(e),n=1}return t&&(t.width||t.height)||n||(t=iu(e)),t&&!t.width&&!t.x&&!t.y?{x:+au(e,[`x`,`cx`,`x1`])||0,y:+au(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},su=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!ou(e))},cu=function(e,t){if(t){var n=e.style,r;t in Tl&&t!==ql&&(t=G),n.removeProperty?(r=t.substr(0,2),(r===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(Al,`-$1`).toLowerCase())):n.removeAttribute(t)}},lu=function(e,t,n,r,i,a){var o=new nl(e._pt,t,n,0,1,a?Bl:zl);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},uu={deg:1,rad:1,turn:1},du={grid:1,flex:1},fu=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=xl.style,c=jl.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=100,f=i===`px`,p=i===`%`,m,h,g,_;if(i===o||!a||uu[i]||uu[o])return a;if(o!==`px`&&!f&&(a=e(t,n,r,`px`)),_=t.getCTM&&su(t),(p||o===`%`)&&(Tl[n]||~n.indexOf(`adius`)))return m=_?t.getBBox()[c?`width`:`height`]:t[u],Uo(p?a/m*d:a/100*m);if(s[c?`width`:`height`]=d+(f?o:i),h=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,_&&(h=(t.ownerSVGElement||{}).parentNode),(!h||h===vl||!h.appendChild)&&(h=vl.body),g=h._gsap,g&&p&&g.width&&c&&g.time===pc.time&&!g.uncache)return Uo(a/g.width*d);if(p&&(n===`height`||n===`width`)){var v=t.style[n];t.style[n]=d+i,m=t[u],v?t.style[n]=v:cu(t,n)}else(p||o===`%`)&&!du[eu(h,`display`)]&&(s.position=eu(t,`position`)),h===t&&(s.position=`static`),h.appendChild(xl),m=xl[u],h.removeChild(xl),s.position=`absolute`;return c&&p&&(g=Bo(h),g.time=pc.time,g.width=h[u]),Uo(f?m*a/d:m&&a?d/m*a:0)},pu=function(e,t,n,r){var i;return bl||ru(),t in Nl&&t!==`transform`&&(t=Nl[t],~t.indexOf(`,`)&&(t=t.split(`,`)[0])),Tl[t]&&t!==`transform`?(i=Tu(e,r),i=t===`transformOrigin`?i.svg?i.origin:Eu(eu(e,ql))+` `+i.zOrigin+`px`:i[t]):(i=e.style[t],(!i||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=vu[t]&&vu[t](e,t,n)||eu(e,t)||Vo(e,t)||+(t===`opacity`))),n&&!~(i+``).trim().indexOf(` `)?fu(e,t,i,n)+n:i},mu=function(e,t,n,r){if(!n||n===`none`){var i=nu(t,e,1),a=i&&eu(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=eu(e,`borderTopColor`))}var o=new nl(this._pt,e.style,t,0,1,Xc),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y,b;if(o.b=n,o.e=r,n+=``,r+=``,r.substring(0,6)===`var(--`&&(r=eu(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=eu(e,t)||r,m?e.style[t]=m:cu(e,t)),l=[n,r],dc(l),n=l[0],r=l[1],d=n.match(uo)||[],b=r.match(uo)||[],b.length){for(;u=uo.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=Wo(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=uo.lastIndex-v.length,v||(v=v||za.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=fu(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?Bl:zl;return po.test(r)&&(o.e=0),this._pt=o,o},hu={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},gu=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=hu[n]||n,t[1]=hu[r]||r,t.join(` `)},_u=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],Tl[o]&&(s=1,o=o===`transformOrigin`?ql:G),cu(n,o);s&&(cu(n,G),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,Tu(n,1),a.uncache=1,Yl(r)))}},vu={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new nl(e._pt,t,n,0,0,_u);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},yu=[1,0,0,1,0,0],bu={},xu=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},Su=function(e){var t=eu(e,G);return xu(t)?yu:t.substr(7).match(lo).map(Uo)},Cu=function(e,t){var n=e._gsap||Bo(e),r=e.style,i=Su(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,i=[s.a,s.b,s.c,s.d,s.e,s.f],i.join(`,`)===`1,0,0,1,0,0`?yu:i):(i===yu&&!e.offsetParent&&e!==yl&&!n.svg&&(s=r.display,r.display=`block`,a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,yl.appendChild(e)),i=Su(e),s?r.display=s:cu(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):yl.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},wu=function(e,t,n,r,i,a){var o=e._gsap,s=i||Cu(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==yu&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=ou(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[ql]=`0px 0px`,a&&(lu(a,o,`xOrigin`,c,y),lu(a,o,`yOrigin`,l,b),lu(a,o,`xOffset`,u,o.xOffset),lu(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},Tu=function(e,t){var n=e._gsap||new Ec(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=`px`,o=`deg`,s=getComputedStyle(e),c=eu(e,ql)||`0`,l=u=d=m=h=g=_=v=y=0,u,d,f=p=1,p,m,h,g,_,v,y,b,x,S,C,w,T,E,ee,te,ne,re,ie,ae,D,oe,se,ce,le,ue,de,fe;return n.svg=!!(e.getCTM&&su(e)),s.translate&&((s.translate!==`none`||s.scale!==`none`||s.rotate!==`none`)&&(r[G]=(s.translate===`none`?``:`translate3d(`+(s.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(s.rotate===`none`?``:`rotate(`+s.rotate+`) `)+(s.scale===`none`?``:`scale(`+s.scale.split(` `).join(`,`)+`) `)+(s[G]===`none`?``:s[G])),r.scale=r.rotate=r.translate=`none`),S=Cu(e,n.svg),n.svg&&(n.uncache?(D=e.getBBox(),c=n.xOrigin-D.x+`px `+(n.yOrigin-D.y)+`px`,ae=``):ae=!t&&e.getAttribute(`data-svg-origin`),wu(e,ae||c,!!ae||n.originIsAbsolute,n.smooth!==!1,S)),b=n.xOrigin||0,x=n.yOrigin||0,S!==yu&&(E=S[0],ee=S[1],te=S[2],ne=S[3],l=re=S[4],u=ie=S[5],S.length===6?(f=Math.sqrt(E*E+ee*ee),p=Math.sqrt(ne*ne+te*te),m=E||ee?Ol(ee,E)*El:0,_=te||ne?Ol(te,ne)*El+m:0,_&&(p*=Math.abs(Math.cos(_*Dl))),n.svg&&(l-=b-(b*E+x*te),u-=x-(b*ee+x*ne))):(fe=S[6],ue=S[7],se=S[8],ce=S[9],le=S[10],de=S[11],l=S[12],u=S[13],d=S[14],C=Ol(fe,le),h=C*El,C&&(w=Math.cos(-C),T=Math.sin(-C),ae=re*w+se*T,D=ie*w+ce*T,oe=fe*w+le*T,se=re*-T+se*w,ce=ie*-T+ce*w,le=fe*-T+le*w,de=ue*-T+de*w,re=ae,ie=D,fe=oe),C=Ol(-te,le),g=C*El,C&&(w=Math.cos(-C),T=Math.sin(-C),ae=E*w-se*T,D=ee*w-ce*T,oe=te*w-le*T,de=ne*T+de*w,E=ae,ee=D,te=oe),C=Ol(ee,E),m=C*El,C&&(w=Math.cos(C),T=Math.sin(C),ae=E*w+ee*T,D=re*w+ie*T,ee=ee*w-E*T,ie=ie*w-re*T,E=ae,re=D),h&&Math.abs(h)+Math.abs(m)>359.9&&(h=m=0,g=180-g),f=Uo(Math.sqrt(E*E+ee*ee+te*te)),p=Uo(Math.sqrt(ie*ie+fe*fe)),C=Ol(re,ie),_=Math.abs(C)>2e-4?C*El:0,y=de?1/(de<0?-de:de):0),n.svg&&(ae=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!xu(eu(e,G)),ae&&e.setAttribute(`transform`,ae))),Math.abs(_)>90&&Math.abs(_)<270&&(i?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,_+=_<=0?180:-180)),t||=n.uncache,n.x=l-((n.xPercent=l&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=Uo(f),n.scaleY=Uo(p),n.rotation=Uo(m)+o,n.rotationX=Uo(h)+o,n.rotationY=Uo(g)+o,n.skewX=_+o,n.skewY=v+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(` `)[2])||!t&&n.zOrigin||0)&&(r[ql]=Eu(c)),n.xOffset=n.yOffset=0,n.force3D=za.force3D,n.renderTransform=n.svg?Nu:Ql?Mu:Ou,n.uncache=0,n},Eu=function(e){return(e=e.split(` `))[0]+` `+e[1]},Du=function(e,t,n){var r=js(t);return Uo(parseFloat(t)+parseFloat(fu(e,`x`,n+`px`,r)))+r},Ou=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,Mu(e,t)},ku=`0deg`,Au=`0px`,ju=`) `,Mu=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==ku||l!==ku)){var x=parseFloat(l)*Dl,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*Dl,w=Math.cos(x),a=Du(_,a,S*w*-v),o=Du(_,o,-Math.sin(x)*-v),s=Du(_,s,C*w*-v+v)}h!==Au&&(y+=`perspective(`+h+ju),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==Au||o!==Au||s!==Au)&&(y+=s!==Au||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+ju),c!==ku&&(y+=`rotate(`+c+ju),l!==ku&&(y+=`rotateY(`+l+ju),u!==ku&&(y+=`rotateX(`+u+ju),(d!==ku||f!==ku)&&(y+=`skew(`+d+`, `+f+ju),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+ju),_.style[G]=y||`translate(0, 0)`},Nu=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=Dl,c*=Dl,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=Dl,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=Uo(b),x=Uo(x),S=Uo(S),C=Uo(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=fu(f,`x`,a,`px`),y=fu(f,`y`,o,`px`)),(p||m||h||g)&&(v=Uo(v+p-(p*b+m*S)+h),y=Uo(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=Uo(v+r/100*w.width),y=Uo(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[G]=w)},Pu=function(e,t,n,r,i){var a=360,o=Xa(i),s=parseFloat(i)*(o&&~i.indexOf(`rad`)?El:1)-r,c=r+s+`deg`,l,u;return o&&(l=i.split(`_`)[1],l===`short`&&(s%=a,s!==s%(a/2)&&(s+=s<0?a:-a)),l===`cw`&&s<0?s=(s+a*kl)%a-~~(s/a)*a:l===`ccw`&&s>0&&(s=(s-a*kl)%a-~~(s/a)*a)),e._pt=u=new nl(e._pt,t,n,r,s,Fl),u.e=c,u.u=`deg`,e._props.push(n),u},Fu=function(e,t){for(var n in t)e[n]=t[n];return e},Iu=function(e,t,n){var r=Fu({},n._gsap),i=`perspective,force3D,transformOrigin,svgOrigin`,a=n.style,o,s,c,l,u,d,f,p;for(s in r.svg?(c=n.getAttribute(`transform`),n.setAttribute(`transform`,``),a[G]=t,o=Tu(n,1),cu(n,G),n.setAttribute(`transform`,c)):(c=getComputedStyle(n)[G],a[G]=t,o=Tu(n,1),a[G]=c),Tl)c=r[s],l=o[s],c!==l&&i.indexOf(s)<0&&(f=js(c),p=js(l),u=f===p?parseFloat(c):fu(n,s,c,p),d=parseFloat(l),e._pt=new nl(e._pt,o,s,u,d-u,Pl),e._pt.u=p||0,e._props.push(s));Fu(o,r)};Ho(`padding,margin,Width,Radius`,function(e,t){var n=`Top`,r=`Right`,i=`Bottom`,a=`Left`,o=(t<3?[n,r,i,a]:[n+a,n+r,i+r,i+a]).map(function(n){return t<2?e+n:`border`+n+e});vu[t>1?`border`+e:e]=function(e,t,n,r,i){var a,s;if(arguments.length<4)return a=o.map(function(t){return pu(e,t,n)}),s=a.join(` `),s.split(a[0]).length===5?a[0]:s;a=(r+``).split(` `),s={},o.forEach(function(e,t){return s[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,s,i)}});var Lu={name:`css`,register:ru,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;for(m in bl||ru(),this.styles=this.styles||Zl(e),C=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(Po[m]&&Mc(m,t,n,r,e,i)))){if(f=typeof l,p=vu[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=Ys(l)),p)p(this,e,m,l,n)&&(S=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,lc.lastIndex=0,lc.test(c)||(h=js(c),g=js(l),g?h!==g&&(c=fu(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),C.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],Xa(c)&&~c.indexOf(`random(`)&&(c=Ys(c)),js(c+``)||c===`auto`||(c+=za.units[m]||js(pu(e,m))||``),(c+``).charAt(1)===`=`&&(c=pu(e,m))):c=pu(e,m),d=parseFloat(c),_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2),_&&(l=l.substr(2)),u=parseFloat(l),m in Nl&&(m===`autoAlpha`&&(d===1&&pu(e,`visibility`)===`hidden`&&u&&(d=0),C.push(`visibility`,0,o.visibility),lu(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&(m=Nl[m],~m.indexOf(`,`)&&(m=m.split(`,`)[0]))),v=m in Tl,v){if(this.styles.save(m),w=l,f===`string`&&l.substring(0,6)===`var(--`){if(l=eu(e,l.substring(4,l.indexOf(`)`))),l.substring(0,5)===`calc(`){var T=e.style.perspective;e.style.perspective=l,l=eu(e,`perspective`),T?e.style.perspective=T:cu(e,`perspective`)}u=parseFloat(l)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||Tu(e,t.parseTransform),x=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new nl(this._pt,o,G,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new nl(this._pt,b,`scaleY`,b.scaleY,(_?Wo(b.scaleY,_+u):u)-b.scaleY||0,Pl),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){C.push(ql,0,o[ql]),l=gu(l),b.svg?wu(e,l,0,x,0,this):(g=parseFloat(l.split(` `)[2])||0,g!==b.zOrigin&&lu(this,b,`zOrigin`,b.zOrigin,g),lu(this,o,m,Eu(c),Eu(l)));continue}else if(m===`svgOrigin`){wu(e,l,1,x,0,this);continue}else if(m in bu){Pu(this,b,m,d,_?Wo(d,_+l):l);continue}else if(m===`smoothOrigin`){lu(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){Iu(this,l,e);continue}}else m in o||(m=nu(m)||m);if(v||(u||u===0)&&(d||d===0)&&!Ml.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=js(l)||(m in za.units?za.units[m]:h),h!==g&&(d=fu(e,m,c,g)),this._pt=new nl(this._pt,v?b:o,m,d,(_?Wo(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?Rl:Pl),this._pt.u=g||0,v&&w!==l?(this._pt.b=c,this._pt.e=w,this._pt.r=Ll):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=Il);else if(m in o)mu.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){Co(m,l);continue}v||(m in o?C.push(m,0,o[m]):typeof e[m]==`function`?C.push(m,2,e[m]()):C.push(m,1,c||e[m])),a.push(m)}}S&&tl(this)},render:function(e,t){if(t.tween._time||!Cl())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:pu,aliases:Nl,getSetter:function(e,t,n){var r=Nl[t];return r&&r.indexOf(`,`)<0&&(t=r),t in Tl&&t!==ql&&(e._gsap.x||pu(e,`x`))?n&&Sl===n?t===`scale`?Wl:Ul:(Sl=n||{})&&(t===`scale`?Gl:Kl):e.style&&!$a(e.style[t])?Vl:~t.indexOf(`-`)?Hl:qc(e,t)},core:{_removeProperty:cu,_getMatrix:Cu}};gl.utils.checkPrefix=nu,gl.core.getStyleSaver=Zl,(function(e,t,n,r){var i=Ho(e+`,`+t+`,`+n,function(e){Tl[e]=1});Ho(t,function(e){za.units[e]=`deg`,bu[e]=1}),Nl[i[13]]=e+`,`+t,Ho(r,function(e){var t=e.split(`:`);Nl[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),Ho(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){za.units[e]=`px`}),gl.registerPlugin(Lu);var Ru=gl.registerPlugin(Lu)||gl;Ru.core.Tween,Ru.defaults({duration:.32,ease:`power2.out`});var zu=window.matchMedia(`(prefers-reduced-motion: reduce)`),Bu=()=>!zu.matches;function Vu(){document.documentElement.classList.toggle(`reduce-motion`,!Bu())}zu.addEventListener(`change`,Vu);var Hu=[`.language`,`.welcome`,`.step-options`,`.options`,`.med-list`,`.section`,`.tiles`,`.entries`,`.coming`,`.episode-started`,`.profile-section`,`.form-stack`,`.stack`,`.intensity-list`,`.sym-rows`].join(`,`);function Uu(e){let t=[];for(let n of e.children)n.matches(`legend, .visually-hidden`)||(n.matches(Hu)?t.push(...Uu(n)):t.push(n));return t}var Wu=0,Gu=null;function Ku(e){let t=e.querySelector(`.screen`);if(!t)return;let n=t.querySelectorAll(`.progress__seg.is-done`),r=t.querySelector(`.tabbar__item[aria-current]`),i=Wu,a=Gu;if(Wu=n.length,Gu=r?.getAttribute(`href`)??null,!Bu())return;let o=t.querySelector(`.screen__body`),s=o?Uu(o):[];Ru.from(s,{opacity:0,y:10,duration:.4,stagger:Math.min(.05,.4/Math.max(s.length,1)),clearProps:`transform,opacity`});let c=t.querySelectorAll(`.screen__footer > *`);c.length&&Ru.from(c,{opacity:0,delay:.12,stagger:.05,clearProps:`opacity`}),n.length>i&&Ru.from([...n].slice(i),{scaleX:0,transformOrigin:`left center`,duration:.45,ease:`power2.inOut`,clearProps:`transform`}),r&&a!==Gu&&Ru.from(r.querySelector(`.tabbar__icon`),{scaleX:.5,autoAlpha:0,duration:.28,clearProps:`all`});let l=t.querySelector(`.episode-started .icon-badge`);l&&Ru.from(l,{scale:.7,duration:.5,ease:`back.out(1.4)`,clearProps:`transform`})}function qu(e){if(!Bu()||!e.checked)return;let t=e.closest(`.option`)?.querySelector(`.option__control`);t&&Ru.fromTo(t,{scale:.75},{scale:1,duration:.3,ease:`back.out(2)`,clearProps:`transform`})}function Ju(e){Bu()&&e&&Ru.from(e,{autoAlpha:0,y:-6,duration:.3,clearProps:`transform,opacity,visibility`})}function Yu(e){return!Bu()||!e?Promise.resolve():new Promise(t=>{Ru.to(e,{autoAlpha:0,scale:.98,duration:.22,ease:`power1.in`,onComplete:t})})}function Xu(e){Bu()&&Ru.from(e,{autoAlpha:0,y:12,duration:.28,clearProps:`transform,opacity,visibility`})}function Zu(e,t){if(!Bu())return t();Ru.to(e,{autoAlpha:0,y:8,duration:.2,ease:`power1.in`,onComplete:t})}function Qu(e){Bu()&&Ru.fromTo(e,{opacity:0,y:8,scale:.97},{opacity:1,y:0,scale:1,duration:.25,clearProps:`transform,opacity`})}var $u=[`light`,`dark`,`system`],ed=window.matchMedia(`(prefers-color-scheme: dark)`),td=`system`;function nd(e=td){td=$u.includes(e)?e:`system`;let t=td===`system`?ed.matches?`dark`:`light`:td;document.documentElement.dataset.theme=t;let n=getComputedStyle(document.documentElement).getPropertyValue(`--color-bg`).trim();document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,n)}ed.addEventListener(`change`,()=>{td===`system`&&nd()});var rd=new Set;function id(e){rd.add(e)}function ad(){for(let e of rd)try{e()}catch(e){console.error(`[forget] Rozpracované údaje sa nepodarilo vymazať`,e)}}var od={permission:12e4,share:6e4,picker:3e5,print:3e5,purchase:3e5},sd=e=>Math.max(0,...e.map(e=>od[e]??0)),cd=(e,t)=>Math.max((e??1)*6e4,t);function ld(e,t,n){if(!e)return!1;let r=n-e;return r<0||r>=t}var ud=null,dd=new Set,fd=()=>sd([...dd].map(e=>e.kind));async function pd(e,t=`permission`){let n={kind:t},r=Xn();dd.add(n);try{let t=await e();if(Xn()!==r)throw Object.assign(Error(`locked`),{code:`locked`});return t}finally{dd.delete(n)}}var md=e=>e?.code===`locked`,hd=null,gd=[`moved`,`device`],_d=()=>!!hd,vd=()=>hd?.raw??null,yd=()=>hd?.reason??null;function bd(e,t){console.error(`[session] Uložené údaje sa nepodarilo otvoriť`,t);let n=gd.includes(t?.code)?t.code:`damaged`;hd={raw:typeof e==`string`&&e?e:null,reason:n},Ut(),qn(null),Ma(Kt()??xd(hd.raw)??`sk`),nd(qt()??`system`),Vu()}function xd(e){try{let t=JSON.parse(e)?.settings?.language;return ka.includes(t)?t:null}catch{return null}}function Sd(e){try{return JSON.stringify(e)}catch{return null}}function Cd(e){try{qn(e)}catch(t){bd(Sd(e),t);return}Ma(F().language??Kt()??`sk`),nd(F().theme),Vu(),tr()&&Ta()}async function wd(){if(Wt()){Ma(Kt()??`sk`),nd(qt()??`system`),Vu();return}let e;try{e=await bn()}catch(e){bd(e?.raw,e);return}Cd(e)}var Td=()=>Gt()||_d();function Ed(e){Wt()&&(ud=e&&e!==`/lock`&&e!==`/damaged`?e:ud,hd=null,Dn(),Jn(),ad())}function Dd(){Ed(`/today`),o(`/lock`,{replace:!0})}function Od(e){e&&e!==`/lock`&&(ud=e)}function kd(){let e=ud??`/today`;return ud=null,e}function Ad(){nr(),Ta(),o(`/today`,{replace:!0})}var jd=`openweather`,Md=`643a83902695d6996a8b0ea69776c634`,Nd=`https://api.openweathermap.org/data/2.5/weather`,Pd=`https://api.openweathermap.org/data/2.5/forecast`,Fd=6,Id=108e5,Ld=864e5,Rd=e=>Math.round(e*10)/10;function zd(e){return e>=200&&e<300?`storm`:e>=600&&e<700?`snow`:e>=700&&e<800?`fog`:e===800?`clear`:e===801||e===802?`partly`:e>802?`cloudy`:`rain`}var Bd=[`clear`,`partly`,`cloudy`,`fog`,`rain`,`snow`,`storm`],Vd=(e,t=k())=>!!e.forecast&&e.date<t,Hd=({latitude:e,longitude:t})=>({lat:Rd(e),lon:Rd(t)});async function Ud({ask:e=!0}={}){return st()?Hd(await(e?pd(()=>ct({ask:e})):ct({ask:e}))):new Promise((e,t)=>{navigator.geolocation?navigator.geolocation.getCurrentPosition(({coords:t})=>e(Hd(t)),e=>t(Error(e.code===e.PERMISSION_DENIED?`denied`:`unavailable`)),{enableHighAccuracy:!1,maximumAge:6e5,timeout:15e3}):t(Error(`unavailable`))})}async function Wd({lat:e,lon:t}){try{if(m.isNativePlatform()||(await navigator.permissions?.query({name:`geolocation`}))?.state===`granted`)return await Ud({ask:!1})}catch{}return{lat:e,lon:t}}var Gd=e=>e.reduce((e,t)=>e+t,0)/e.length,Kd=e=>Math.round(e*10)/10,qd=(e,t)=>({pressure:e.main?.sea_level??e.main?.pressure??null,temp:e.main?.temp??null,humidity:e.main?.humidity??null,precipitation:(e.rain?.[t]??0)+(e.snow?.[t]??0),condition:e.weather?.[0]?.id==null?null:zd(e.weather[0].id)});function Jd(e,t,n=k()){let r=t.city?.timezone??e.timezone??0,i=new Map([[n,[qd(e,`1h`)]]]);for(let e of t.list){let t=new Date((e.dt+r)*1e3).toISOString().slice(0,10);t>=n&&i.set(t,[...i.get(t)??[],qd(e,`3h`)])}let a=[];for(let[e,t]of i){let r=t.filter(e=>e.pressure!=null&&e.temp!=null&&e.condition!=null);if(!r.length||e>n&&r.length<Fd)continue;let i=r.map(e=>e.temp),o=r.map(e=>e.humidity).filter(e=>e!=null);a.push({date:e,pressure:Kd(Gd(r.map(e=>e.pressure))),pressureChange:null,tempMin:Math.round(Math.min(...i)),tempMax:Math.round(Math.max(...i)),humidity:o.length?Math.round(Gd(o)):null,precipitation:Kd(r.reduce((e,t)=>e+t.precipitation,0)),condition:e===n?r[0].condition:r.map(e=>e.condition).sort((e,t)=>Bd.indexOf(t)-Bd.indexOf(e))[0],forecast:e>n,source:jd})}return a}async function Yd(e,t){let n=await fetch(`${e}?${new URLSearchParams(t)}`,{referrerPolicy:`no-referrer`,credentials:`omit`});if(n.status===401)throw Error(`setup`);if(!n.ok)throw Error(`network`);return n.json()}function Xd(e,t){let n=[...e].sort((e,t)=>e.date.localeCompare(t.date));return n.map((e,r)=>{let i=r?n[r-1]:null,a=i&&k(j(A(i.date),1))===e.date?i.pressure:t(e.date);return{...e,pressureChange:a==null?null:Kd(e.pressure-a)}})}async function Zd({lat:e,lon:t}){let n={lat:String(e),lon:String(t),units:`metric`,appid:Md},[r,i]=await Promise.all([Yd(Nd,n),Yd(Pd,n)]),a=k(),o=Jd(r,i,a),s=oi(a),c=o.find(e=>e.date===a);return s&&c&&(c.tempMin=Math.min(c.tempMin,s.tempMin),c.tempMax=Math.max(c.tempMax,s.tempMax)),Xd(o,e=>oi(k(j(A(e),-1)))?.pressure??null)}async function Qd(){let e=await Ud();return{position:e,days:await Zd(e)}}async function $d(){let e=F().weather;if(!e.enabled||e.lat==null||e.updatedAt&&Date.now()-new Date(e.updatedAt).getTime()<Id)return!1;let t=Xn();try{let n=await Wd(e),r=await Zd(n);return t===Xn()&&(li(r,n),!0)}catch{return!1}}function ef(){let{enabled:e,updatedAt:t}=F().weather;return e&&!!t&&Date.now()-new Date(t).getTime()<Ld}var tf=h(`Health`,{web:()=>D(()=>import(`./web-C-5Fyfmg.js`).then(e=>new e.HealthWeb),[],import.meta.url)}),nf=[`sleep`,`steps`,`workouts`],rf={sleep:`sleep`,steps:`steps`,workouts:`workouts`},af=new Map(Object.entries({cycling:[`cycling`,`bikingStationary`,`handCycling`],running:[`running`,`runningTreadmill`,`trackAndField`],walking:[`walking`],hiking:[`hiking`,`snowshoeing`],swimming:[`swimming`,`swimmingPool`,`swimmingOpenWater`,`waterFitness`,`waterPolo`],strength:`strengthTraining.traditionalStrengthTraining.functionalStrengthTraining.weightlifting.crossTraining.coreTraining.calisthenics.bootCamp.highIntensityIntervalTraining.exerciseClass.backExtension.barbellShoulderPress.benchPress.benchSitUp.burpee.crunch.deadlift.dumbbellCurlLeftArm.dumbbellCurlRightArm.dumbbellFrontRaise.dumbbellLateralRaise.dumbbellTricepsExtensionLeftArm.dumbbellTricepsExtensionRightArm.dumbbellTricepsExtensionTwoArm.jumpingJack.latPullDown.lunge.plank.forwardTwist.upperTwist`.split(`.`),hockey:[`hockey`,`iceHockey`,`rollerHockey`],soccer:[`soccer`],basketball:[`basketball`],volleyball:[`volleyball`],teamSport:[`americanFootball`,`australianFootball`,`baseball`,`cricket`,`handball`,`lacrosse`,`rugby`,`softball`],tennis:[`tennis`],racket:[`badminton`,`pickleball`,`racquetball`,`squash`,`tableTennis`],yoga:[`yoga`,`pilates`,`flexibility`,`stretching`,`mindAndBody`,`taiChi`,`barre`],dance:[`dance`,`dancing`,`cardioDance`,`socialDance`],skiing:[`skiing`,`downhillSkiing`,`crossCountrySkiing`,`snowboarding`,`snowSports`],skating:[`skating`,`iceSkating`,`skatingSports`],climbing:[`climbing`,`rockClimbing`],rowing:[`rowing`,`rowingMachine`,`paddling`,`paddleSports`],cardio:[`elliptical`,`stairClimbing`,`stairClimbingMachine`,`stairs`,`stepTraining`,`mixedCardio`,`jumpRope`],combat:[`boxing`,`kickboxing`,`martialArts`,`wrestling`,`fencing`]}).flatMap(([e,t])=>t.map(t=>[t,e]))),of=e=>af.get(e)??`other`,sf=1e3,cf=90,lf=7,uf=9e5,df=[`awake`,`inBed`],ff=()=>m.isNativePlatform(),pf=()=>m.getPlatform()===`ios`?`apple_health`:`health_connect`,mf=()=>m.getPlatform()===`android`,hf=()=>pd(()=>tf.openHealthConnectSettings()).catch(e=>console.error(`[health] Nastavenia sa nepodarilo otvoriť`,e));async function gf(){if(!mf())return!1;try{return await tf.revokeAllPermissions(),!0}catch(e){return console.error(`[health] Povolenia v Health Connect sa nepodarilo zrušiť`,e),!1}}function _f(e){let t=new Map;for(let n of e){let e=(n.stages?.length?n.stages.map(e=>({state:e.stage,minutes:e.durationMinutes})):[{state:n.sleepState,minutes:n.value}]).filter(e=>!df.includes(e.state)).reduce((e,t)=>e+t.minutes,0);if(e<=0)continue;let r=k(n.endDate),i=n.sourceId??n.sourceName??`unknown`;t.has(r)||t.set(r,new Map);let a=t.get(r).get(i)??{minutes:0,bedtime:n.startDate,wakeTime:n.endDate};a.minutes+=e,n.startDate<a.bedtime&&(a.bedtime=n.startDate),n.endDate>a.wakeTime&&(a.wakeTime=n.endDate),t.get(r).set(i,a)}return[...t].map(([e,t])=>({date:e,...[...t.values()].sort((e,t)=>t.minutes-e.minutes)[0]}))}var vf=({startDate:e})=>new Date(new Date(e).getTime()+432e5);async function yf(e,t){let n=new Date,r=j(n,-t);r.setHours(0,0,0,0);let i={startDate:r.toISOString(),endDate:n.toISOString()},a=pf(),o=new Map,s=e=>(o.has(e)||o.set(e,{date:e,source:a,externalId:null}),o.get(e));if(e.includes(`steps`)){let{samples:e}=await tf.queryAggregated({dataType:`steps`,...i,bucket:`day`,aggregation:`sum`});for(let t of e)s(k(vf(t))).steps=Math.round(t.value)}if(e.includes(`workouts`)){for(let e of Ln(k(r),k(n)))s(e).workouts=[];let e,t=0;do{let n=await tf.queryWorkouts({...i,limit:200,ascending:!0,...e?{anchor:e}:{}});for(let e of n.workouts){let t=Math.round(e.duration/60);t<1||s(k(e.startDate)).workouts.push({type:of(e.workoutType),minutes:t,startedAt:e.startDate})}t+=n.workouts.length,e=n.anchor}while(e&&t<sf)}let c=[];if(e.includes(`sleep`)){let{samples:e}=await tf.readSamples({dataType:`sleep`,...i,limit:t*40,ascending:!0});c=_f(e).map(e=>({date:e.date,minutes:Math.round(e.minutes),bedtime:e.bedtime,wakeTime:e.wakeTime,source:a,externalId:`${a}-${e.date}`}))}return{sleepLogs:c,healthDays:[...o.values()]}}async function bf(e){let{available:t}=await tf.isAvailable();if(!t)throw Error(`unavailable`);let n=await pd(()=>tf.requestAuthorization({read:e.map(e=>rf[e]),write:[],requestHistoryAccess:!0})),r=e.filter(e=>n.readAuthorized?.includes(rf[e]));if(!r.length)throw Error(`denied`);di({provider:pf(),types:r}),mi(await yf(r,cf))}async function xf(e){if(!(await pd(()=>tf.requestAuthorization({read:[rf[e]],write:[],requestHistoryAccess:!0}))).readAuthorized?.includes(rf[e]))throw Error(`denied`);pi([...new Set([...F().health.types,e])]),mi(await yf([e],cf))}async function Sf(){let{connected:e,types:t,lastSyncAt:n}=F().health;if(!ff()||!e||n&&Date.now()-new Date(n).getTime()<uf)return!1;let r=Xn();try{let e=await yf(t,lf);return r===Xn()&&(mi(e),!0)}catch{return!1}}var Cf;(function(e){e[e.Sunday=1]=`Sunday`,e[e.Monday=2]=`Monday`,e[e.Tuesday=3]=`Tuesday`,e[e.Wednesday=4]=`Wednesday`,e[e.Thursday=5]=`Thursday`,e[e.Friday=6]=`Friday`,e[e.Saturday=7]=`Saturday`})(Cf||={});var wf=h(`LocalNotifications`,{web:()=>D(()=>import(`./web-DCIoNCBe.js`).then(e=>new e.LocalNotificationsWeb),[],import.meta.url)});function Tf(e){return{from:k(j(new Date,-(e-1))),to:k()}}function Ef(e){let t=new Map;for(let n of e)t.set(n,(t.get(n)??0)+1);return[...t].map(([e,t])=>({key:e,count:t})).sort((e,t)=>t.count-e.count)}var Df=e=>e.length?e.reduce((e,t)=>e+t,0)/e.length:null;function Of({from:e,to:t}){let{symptomLogs:n,episodes:r,medicationIntakes:i,medications:a,cycleEntries:o,sleepLogs:s}=gi(),c=s.filter(n=>n.date>=e&&n.date<=t).sort((e,t)=>e.date.localeCompare(t.date)),l=n=>{let r=k(n);return r>=e&&r<=t},u=n.filter(e=>l(e.occurredAt)).sort((e,t)=>e.occurredAt.localeCompare(t.occurredAt)),d=r.filter(e=>l(e.startedAt)).sort((e,t)=>e.startedAt.localeCompare(t.startedAt)),f=i.filter(e=>l(e.takenAt)).sort((e,t)=>e.takenAt.localeCompare(t.takenAt)),p=new Set([...u.map(e=>k(e.occurredAt)),...d.map(e=>k(e.startedAt))]),m=[...u.map(Cr),...d.map(e=>e.intensity)].filter(e=>e!=null),h=d.filter(e=>e.endedAt).map(e=>(new Date(e.endedAt)-new Date(e.startedAt))/6e4),g=a.map(e=>{let t=f.filter(t=>t.medicationId===e.id);return{medication:e,count:t.length,effects:Ef(t.map(e=>e.effect).filter(Boolean))}}).filter(e=>e.count>0).sort((e,t)=>t.count-e.count);return{from:e,to:t,logs:u,episodes:d,intakes:f,recordCount:u.length+d.length,symptomDays:p.size,episodeCount:d.length,avgIntensity:Df(m),avgDurationMinutes:Df(h),symptoms:Ef([...u.flatMap(e=>e.symptoms.map(e=>e.key)),...d.flatMap(e=>(e.symptoms??[]).map(e=>e.key??e))]),triggers:Ef(d.flatMap(e=>(e.triggers??[]).map(e=>e.key??e))),meds:g,periodDays:o.filter(n=>n.type===`period`&&n.date>=e&&n.date<=t).length,sleeps:c,avgSleepMinutes:Df(c.map(e=>e.minutes)),sleepQuality:Ef(c.map(e=>e.quality).filter(Boolean))}}var kf=85,Af=8,jf=3e3,Mf=12e3,Nf=30,Pf=5,Ff=10,If=30,Lf=5,Rf=[90,180,365],zf=[90,180,365],Bf=[{key:`pressure_drop`,group:`weather`,icon:`trendingDown`,lags:[0,1],test:e=>e.pressureChange==null?null:e.pressureChange<=-6},{key:`pressure_rise`,group:`weather`,icon:`trendingUp`,lags:[0,1],test:e=>e.pressureChange==null?null:e.pressureChange>=6},{key:`humid`,group:`weather`,icon:`droplets`,lags:[0,1],test:e=>e.humidity==null?null:e.humidity>=kf},{key:`temp_swing`,group:`weather`,icon:`thermometer`,lags:[0,1],test:e=>e.tempChange==null?null:Math.abs(e.tempChange)>=Af},{key:`short_sleep`,group:`sleep`,icon:`bed`,lags:[0,1],test:e=>e.sleep==null?null:e.sleep<360},{key:`poor_sleep`,group:`sleep`,icon:`moon`,lags:[0,1],test:e=>e.sleepQuality==null?null:e.sleepQuality===`poor`},{key:`high_steps`,group:`health`,icon:`dumbbell`,lags:[1],test:e=>e.steps==null?null:e.steps>=Mf},{key:`low_steps`,group:`health`,icon:`footprints`,lags:[1],test:e=>e.steps==null?null:e.steps<jf},{key:`workout`,group:`workouts`,icon:`dumbbell`,lags:[0,1],test:e=>e.workoutMinutes==null?null:e.workoutMinutes>=Nf},{key:`period`,group:`cycle`,icon:`droplet`,lags:[0,1],test:e=>!!e.periodWindow}];function Vf(){let{weather:e,health:t,cycleTracking:n}=F();return{weather:e.enabled,sleep:!0,health:t.connected&&t.types.includes(`steps`),workouts:t.connected&&t.types.includes(`workouts`),cycle:n===!0}}function Hf(){let{episodes:e,symptomLogs:t,sleepLogs:n,healthDays:r,weatherDays:i,cycleEntries:a}=gi(),o=new Map,s=e=>(o.has(e)||o.set(e,{date:e,hard:!1,record:!1}),o.get(e));for(let t of e){let e=s(k(t.startedAt));e.hard=!0,e.record=!0}for(let e of t){let t=s(k(e.occurredAt));t.record=!0,(Cr(e)??0)>=5&&(t.hard=!0)}for(let e of n){let t=s(e.date);t.sleep=e.minutes,t.sleepQuality=e.quality??null,e.source===`manual`&&(t.record=!0)}for(let e of r){let t=s(e.date);t.steps=e.steps??null,t.workoutMinutes=e.workouts==null?null:e.workouts.filter(e=>e.type!==`walking`).reduce((e,t)=>e+t.minutes,0)}for(let e of i){let t=s(e.date);t.pressureChange=e.pressureChange,t.humidity=e.humidity,t.tempMax=e.tempMax}for(let e of o.values()){let t=o.get(k(j(A(e.date),-1)));e.tempChange=e.tempMax!=null&&t?.tempMax!=null?e.tempMax-t.tempMax:null}for(let e of a)if(e.type===`period`)for(let t=-2;t<=2;t++)s(k(j(A(e.date),t))).periodWindow=!0;return o}var Uf=[0];function Wf(e){for(let t=Uf.length;t<=e;t++)Uf[t]=Uf[t-1]+Math.log(t);return Uf[e]}var Gf=(e,t)=>Wf(e)-Wf(t)-Wf(e-t);function Kf(e,t,n,r){let i=t+r,a=e+n,o=0;for(let n=e;n<=Math.min(t,a);n++)o+=Math.exp(Gf(a,n)+Gf(i-a,t-n)-Gf(i,t));return o}function qf(e,t,n,r){let i=0,a=0,o=0,s=0;for(let c of t){let t=e.test(c);if(t==null)continue;let l=e.lags.map(e=>k(j(A(c.date),e)));if(l.at(-1)>r)continue;let u=l.some(e=>n.get(e)?.hard);t?(i++,u&&a++):(o++,u&&s++)}let c=i?a/i:0,l=o?s/o:0,u=c-l,d=`none`;if(i<Pf||o<Ff)d=`few`;else{let e=Kf(a,i,s,o);u>=.15&&c>=l*1.5&&e<.05?d=`strong`:u>=.08&&c>=l*1.25&&e<.2&&(d=`possible`)}return{key:e.key,group:e.group,icon:e.icon,withDays:i,withHard:a,withoutDays:o,withoutHard:s,rateWith:c,rateWithout:l,difference:u,strength:d}}var Jf={strong:0,possible:1,none:2,few:3};function Yf({days:e=180,now:t=new Date}={}){let n=k(t),r=k(j(t,-(e-1))),i=Hf(),a=[...i.values()].filter(e=>e.record).map(e=>e.date).sort()[0],o=a&&a>r?a:r,s=a?Ln(o,n).map(e=>i.get(e)??{date:e,hard:!1}):[],c=s.length,l=s.filter(e=>e.hard).length,u=Vf(),d=Bf.filter(e=>u[e.group]).map(e=>qf(e,s,i,n)).filter(e=>e.withDays>0).sort((e,t)=>Jf[e.strength]-Jf[t.strength]||t.difference-e.difference),{episodes:f}=gi(),p=f.filter(e=>k(e.startedAt)>=o);return{period:e,trackedDays:c,hardDays:l,enough:c>=If&&l>=Lf,factors:d,logged:Ef(p.flatMap(e=>(e.triggers??[]).map(e=>e.key??e)))}}var Xf=[`pressure_drop`,`pressure_rise`,`humid`,`temp_swing`];function Zf(e,{days:t,weather:n,alerts:r}){if(!n)return[];let i=t.get(e)??{},a=[];return i.pressureChange!=null&&i.pressureChange<=-6&&a.push({key:`pressure_drop`,amount:Math.round(-i.pressureChange)}),i.pressureChange!=null&&i.pressureChange>=6&&a.push({key:`pressure_rise`,amount:Math.round(i.pressureChange)}),i.humidity!=null&&i.humidity>=kf&&a.push({key:`humid`,amount:i.humidity}),i.tempChange!=null&&Math.abs(i.tempChange)>=Af&&a.push({key:`temp_swing`,amount:Math.abs(i.tempChange)}),a.filter(e=>r.includes(e.key))}function Qf({now:e=new Date}={}){let t=Hf(),n=ef(),r=F().forecast.alerts??[],i=[0,1,2,3].map(i=>{let a=k(j(e,i)),o=Zf(a,{days:t,weather:n,alerts:r});return{date:a,offset:i,signals:o,level:o.length?`change`:`calm`}});return{days:i,next:i.find(e=>e.offset>0&&e.level===`change`)??null}}function $f(e,t=new Date){let n=Tf(e),r=j(t,-e),i={from:k(j(r,-(e-1))),to:k(r)};return{current:Of(n),previous:Of(i)}}function ep(e=12,t=new Date){let n=[];for(let r=e-1;r>=0;r--){let e=new Date(t.getFullYear(),t.getMonth()-r,1),i=new Date(t.getFullYear(),t.getMonth()-r+1,0),a=Of({from:k(e),to:k(i)});n.push({month:e,symptomDays:a.symptomDays,episodes:a.episodeCount})}return n}var tp=[`morning`,`afternoon`,`evening`,`night`],np=e=>e>=5&&e<12?0:e>=12&&e<17?1:e>=17&&e<22?2:3;function rp({from:e,to:t}){let n=Array.from({length:7},()=>[0,0,0,0]),r=0;for(let i of gi().episodes){let a=k(i.startedAt);if(a<e||a>t)continue;let o=new Date(i.startedAt);n[(o.getDay()+6)%7][np(o.getHours())]++,r++}return{grid:n,total:r}}function ip({from:e,to:t},n=[-3,7]){let{cycleEntries:r,episodes:i}=gi(),a=new Set(r.filter(e=>e.type===`period`).map(e=>e.date)),o=[...a].filter(e=>!a.has(k(j(A(e),-1)))).map(e=>A(e).getTime()),s=new Map;for(let e=n[0];e<=n[1];e++)s.set(e,0);let c=0;for(let n of i){let r=k(n.startedAt);if(r<e||r>t)continue;let i=A(r).getTime();for(let e of o){let t=Math.round((i-e)/864e5);if(s.has(t)){s.set(t,s.get(t)+1),c++;break}}}return{items:[...s].map(([e,t])=>({offset:e,count:t})),total:c,starts:o.length}}function ap({from:e,to:t}){let n=gi().episodes.filter(n=>{let r=k(n.startedAt);return r>=e&&r<=t});return{relief:Ef(n.flatMap(e=>e.relief??[])),impact:Ef(n.flatMap(e=>e.impact??[]).filter(e=>e!==`none`))}}function op({from:e,to:t}){let{medications:n,medicationIntakes:r}=gi(),i=A(e),a=A(t),o=[];for(let e=new Date(i.getFullYear(),i.getMonth(),1);e<=a;e=new Date(e.getFullYear(),e.getMonth()+1,1))o.push(e);let s=e=>{let t=A(e);return(t.getFullYear()-o[0].getFullYear())*12+t.getMonth()-o[0].getMonth()};return n.map(n=>{let i=r.filter(e=>e.medicationId===n.id).map(e=>k(e.takenAt)).filter(n=>n>=e&&n<=t).sort();if(!i.length)return null;let a=o.map(()=>0);for(let e of i)a[s(e)]++;return{medication:n,total:i.length,last:i.at(-1),months:o.map((e,t)=>({month:e,count:a[t]}))}}).filter(Boolean).sort((e,t)=>t.total-e.total)}function sp({from:e,to:t}){let{weatherDays:n,episodes:r}=gi(),i=new Set(r.map(e=>k(e.startedAt)));return n.filter(n=>n.date>=e&&n.date<=t).sort((e,t)=>e.date.localeCompare(t.date)).map(e=>({...e,episode:i.has(e.date),estimated:Vd(e)}))}function cp({from:e,to:t}){let{episodes:n,weatherDays:r,healthDays:i}=gi(),a=new Map(r.map(e=>[e.date,e])),o=n.filter(n=>{let r=k(n.startedAt);return r>=e&&r<=t}).sort((e,t)=>e.startedAt.localeCompare(t.startedAt)).map(e=>({episode:e,weather:a.get(k(e.startedAt))??null})).filter(e=>e.weather),s=i.filter(n=>n.date>=e&&n.date<=t),c=e=>e.length?e.reduce((e,t)=>e+t,0)/e.length:null,l=s.filter(e=>e.workouts!=null),u=e=>e.workouts.filter(e=>e.type!==`walking`);return{rows:o,drops:o.filter(e=>e.weather.pressureChange!=null&&e.weather.pressureChange<=-6).length,avgSteps:c(s.map(e=>e.steps).filter(e=>e!=null)),workoutTracked:l.length,workoutDays:l.filter(e=>u(e).length).length,workoutTypes:Ef(l.flatMap(e=>u(e).map(e=>e.type))).slice(0,3)}}var lp=class{constructor(e){this.value=e}toString(){return this.value}},up={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},dp=e=>String(e).replace(/[&<>"']/g,e=>up[e]),fp=e=>new lp(String(e??``));function pp(e){return e==null||e===!1||e===!0?``:e instanceof lp?e.value:Array.isArray(e)?e.map(pp).join(``):dp(e)}function K(e,...t){let n=e[0];for(let r=0;r<t.length;r++)n+=pp(t[r])+e[r+1];return new lp(n)}var mp={activity:`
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
`};Object.keys(mp);function q(e,{size:t=24,label:n,strokeWidth:r=1.75}={}){let i=mp[e];if(!i)return console.warn(`[icons] Neznáma ikona: ${e}`),fp(``);let a=n?`role="img" aria-label="${dp(n)}"`:`aria-hidden="true" focusable="false"`;return fp(i.trim().replace(`<svg`,`<svg ${a}`).replace(`class="lucide`,`class="icon lucide`).replace(`width="24"`,`width="${t}"`).replace(`height="24"`,`height="${t}"`).replace(`stroke-width="2"`,`stroke-width="${r}"`))}var hp=(e,t)=>t==null||t===!1?``:K` ${fp(e)}="${t}"`,gp=(e,t)=>t?fp(` ${e}`):``;function _p(e={}){return fp(Object.entries(e).map(([e,t])=>` data-${e}="${dp(t)}"`).join(``))}function J({header:e=``,body:t,footer:n=``,nav:r=``,variant:i=``,form:a=!1}){let o=K`
    ${e}
    <div class="screen__body">${t}</div>
    ${n?K`<div class="screen__footer">${n}</div>`:``}
    ${r}`;return a?K`<form class="screen ${i}" novalidate>${o}</form>`:K`<div class="screen ${i}">${o}</div>`}var vp=(e,t,{header:n}={})=>J({variant:n?``:`screen--tab`,header:n,body:t,nav:Sp(e)});function Y({back:e,backAction:t,step:n,total:r}={}){return K`
    <header class="screen__header">
      ${e||t?K`<button type="button" class="icon-btn" data-action="${t??`back`}"${hp(`data-fallback`,e)} aria-label="${L(`common.back`)}">
            ${q(`chevronLeft`)}
          </button>`:K`<span class="topbar__spacer"></span>`}
      ${n?K`<div class="progress">
            <span class="visually-hidden">${L(`common.stepOf`,{step:n,total:r})}</span>
            ${Array.from({length:r},(e,t)=>K`<span class="progress__seg ${t<n?`is-done`:``}" aria-hidden="true"></span>`)}
          </div>`:K`<span class="progress"></span>`}
      <span class="topbar__spacer"></span>
    </header>`}var yp=[{key:`today`,path:`/today`,icon:`home`},{key:`calendar`,path:`/calendar`,icon:`calendar`},{key:`insights`,path:`/insights`,icon:`chart`},{key:`treatment`,path:`/treatment`,icon:`pill`}],bp=(e,t)=>K`
  <a class="tabbar__item" href="#${e.path}" data-replace${e.key===t?fp(` aria-current="page"`):``}>
    <span class="tabbar__icon">${q(e.icon)}</span>
    ${L(`nav.${e.key}`)}
  </a>`;function xp(){let e=Mr();return e?K`
      <button type="button" class="tabbar__fab tabbar__fab--live" data-action="stopEpisode" data-id="${e.id}">
        <span class="tabbar__fab-circle" aria-hidden="true">${q(`stop`,{size:24,strokeWidth:2.5})}</span>
        <span class="tabbar__fab-label">${L(`nav.stopEpisode`)}</span>
      </button>`:K`
    <button type="button" class="tabbar__fab" data-action="startEpisode">
      <span class="tabbar__fab-circle" aria-hidden="true">${q(`play`,{size:28,strokeWidth:2.5})}</span>
      <span class="tabbar__fab-label">${L(`nav.startEpisode`)}</span>
    </button>`}function Sp(e){let[t,n,r,i]=yp;return K`
    <nav class="tabbar" aria-label="${L(`nav.label`)}">
      ${bp(t,e)}${bp(n,e)}${xp()}${bp(r,e)}${bp(i,e)}
    </nav>`}var Cp=()=>K`<a href="#/profile" class="icon-btn" aria-label="${L(`nav.profile`)}">${q(`user`)}</a>`,wp=e=>K`
  <header class="tab-title">
    <h1 class="screen-title" tabindex="-1">${e}</h1>
    ${Cp()}
  </header>`;function X({label:e,variant:t=`primary`,action:n,type:r=`button`,iconName:i,block:a=!1,compact:o=!1,disabled:s=!1,data:c,id:l}){return K`<button type="${r}" class="${[`btn`,`btn--${t}`,a&&`btn--block`,o&&`btn--compact`].filter(Boolean).join(` `)}"${hp(`id`,l)}${hp(`data-action`,n)}${_p(c)}${gp(`disabled`,s)}>
    ${i?q(i,{size:20}):``}<span>${e}</span>
  </button>`}var Tp=e=>e?``:K`<p class="info-note web-preview-note">${q(`info`,{size:20})}<span>${L(`webPreview.text`)}</span></p>`;function Ep({name:e,type:t=`radio`,options:n,selected:r,legend:i}){let a=new Set([].concat(r??[]));return K`
    <fieldset class="options">
      ${i?K`<legend class="visually-hidden">${i}</legend>`:``}
      ${n.map(n=>K`
          <label class="option option--${t}">
            <input type="${t}" name="${e}" value="${n.value}" id="${e}-${n.value}"${gp(`checked`,a.has(n.value))} />
            <span class="option__control">${q(`check`,{size:16,strokeWidth:3})}</span>
            <span class="option__label">${n.label}</span>
          </label>`)}
    </fieldset>`}function Dp({name:e,options:t,selected:n,legend:r}){return K`
    <fieldset class="segmented">
      ${r?K`<legend class="visually-hidden">${r}</legend>`:``}
      ${t.map(t=>K`
          <label class="segmented__item">
            <input type="radio" name="${e}" value="${t.value}" id="${e}-${t.value}"${gp(`checked`,t.value===n)} />
            <span>${t.label}</span>
          </label>`)}
    </fieldset>`}function Z({label:e,name:t,type:n=`text`,value:r=``,placeholder:i,hint:a,optional:o=!1,required:s=!1,multiline:c=!1,autocomplete:l=`off`,maxlength:u=120}){let d=`f-${t}`,f=[a&&`${d}-hint`,`${d}-error`].filter(Boolean).join(` `),p=c?K`<textarea class="field__input" id="${d}" name="${t}"${hp(`placeholder`,i)} maxlength="1000" aria-describedby="${f}">${r}</textarea>`:K`<input class="field__input" id="${d}" name="${t}" type="${n}" value="${r}"${hp(`placeholder`,i)}${hp(`autocomplete`,l)}${n===`text`?hp(`maxlength`,u):``}${gp(`required`,s)} aria-describedby="${f}" />`;return K`
    <div class="field">
      <label class="field__label" for="${d}">
        ${e}${o?K` <span class="field__optional">(${L(`common.optional`)})</span>`:``}
      </label>
      ${p}
      ${a?K`<p class="field__hint" id="${d}-hint">${a}</p>`:``}
      <p class="field__error" id="${d}-error" hidden></p>
    </div>`}function Op(e,t,n){let r=e.querySelector(`#f-${t}`),i=e.querySelector(`#f-${t}-error`);i&&(i.textContent=n,i.hidden=!1),r?.setAttribute(`aria-invalid`,`true`),r?.focus()}function kp(e){if(e?.getAttribute?.(`aria-invalid`)!==`true`)return;e.removeAttribute(`aria-invalid`);let t=document.getElementById(`${e.id}-error`);t&&(t.hidden=!0)}function Ap({name:e,label:t,hint:n,checked:r,iconName:i}){return K`
    <label class="list__row list__row--switch" for="f-${e}">
      ${i?q(i):``}
      <span class="list__text">
        <span class="list__label">${t}</span>
        ${n?K`<span class="list__hint" id="f-${e}-hint">${n}</span>`:``}
      </span>
      <input class="switch" type="checkbox" role="switch" id="f-${e}" name="${e}"${gp(`checked`,r)}${n?K` aria-describedby="f-${e}-hint"`:``} />
    </label>`}var jp=(e,{live:t=!1,neutral:n=!1}={})=>K`<span class="chip ${t?`chip--live`:``} ${n?`chip--neutral`:``}">${e}</span>`;function Mp(e,t,{href:n,label:r}){let[i,a=``]=e.split(`{${t}}`);return K`${i}<a href="${n}">${r}</a>${a}`}var Np=(e,{large:t=!1}={})=>K`<span class="icon-badge ${t?`icon-badge--lg`:``}">${q(e,{size:t?34:22})}</span>`,Pp=e=>e.charAt(0).toLocaleUpperCase(Na())+e.slice(1);function Fp(e=new Date){return Pp(new Intl.DateTimeFormat(Na(),{weekday:`long`,day:`numeric`,month:`long`,year:`numeric`}).format(e))}function Ip(e){return new Intl.DateTimeFormat(Na(),{hour:`2-digit`,minute:`2-digit`}).format(new Date(e))}function Lp(e){let t=new Date(e),n=new Date;return t.toDateString()===n.toDateString()?Ip(t):new Intl.DateTimeFormat(Na(),{day:`numeric`,month:`numeric`,hour:`2-digit`,minute:`2-digit`}).format(t)}function Rp(e){return new Intl.DateTimeFormat(Na(),{day:`numeric`,month:`short`,year:`numeric`,hour:`2-digit`,minute:`2-digit`}).format(new Date(e))}function zp(e){return new Intl.DateTimeFormat(Na(),{day:`numeric`,month:`numeric`,year:`numeric`}).format(new Date(e))}function Bp(e){return Pp(new Intl.DateTimeFormat(Na(),{month:`long`,year:`numeric`}).format(e))}function Vp(e){return new Intl.NumberFormat(Na(),{minimumFractionDigits:1,maximumFractionDigits:1}).format(e)}function Hp(e,t){return new Intl.NumberFormat(Na(),{style:`currency`,currency:t}).format(e)}function Up(e){return Wp(0,Math.round(e)*6e4)}function Wp(e,t=new Date){let n=Math.max(0,Math.floor((new Date(t)-new Date(e))/6e4));if(n<1)return L(`duration.underMinute`);if(n<60)return L(`duration.minutes`,{m:n});let r=Math.floor(n/60),i=n%60;return i?L(`duration.hoursMinutes`,{h:r,m:i}):L(`duration.hours`,{h:r})}var Gp=e=>e.price??Hp(e.amount,e.currency),Kp=[`weather`,`forecast`,`finder`,`stats`,`health`,`report`],qp={weather:`gauge`,forecast:`bellRing`,finder:`search`,stats:`chart`,health:`watch`,report:`fileText`},Jp={clear:`sun`,partly:`cloudSun`,cloudy:`cloud`,fog:`cloudFog`,rain:`cloudRain`,snow:`snowflake`,storm:`cloudLightning`},Yp=e=>e.charAt(0).toLocaleUpperCase(Na())+e.slice(1);function Xp(e){let t=Math.round(e);return t>0?`+${t}`:t<0?`−${Math.abs(t)}`:`0`}var Zp=e=>L(`plus.weather.hpa`,{value:Math.round(e)}),Qp=[{key:`low`,below:1e3},{key:`normal`,below:1021},{key:`high`,below:1030},{key:`veryHigh`,below:1/0}],$p=e=>Qp.find(t=>Math.round(e)<t.below).key,em=e=>L(`plus.weather.hpa`,{value:Xp(e)}),tm=e=>L(`plus.weather.temps`,{min:e.tempMin,max:e.tempMax}),nm=e=>L(`plus.weather.conditions.${e}`),rm=e=>new Intl.NumberFormat(Na()).format(Math.round(e)),im=e=>Yp(new Intl.DateTimeFormat(Na(),{weekday:`long`}).format(e)),am=e=>new Intl.DateTimeFormat(Na(),{day:`numeric`,month:`numeric`}).format(e);function om(e){return e===k()?L(`plus.forecast.today`):e===k(j(new Date,1))?L(`plus.forecast.tomorrow`):im(A(e))}var sm=e=>pf()===`apple_health`?`${e}Ios`:e,cm=e=>L(e===`health`?sm(`plus.features.health.text`):`plus.features.${e}.text`);function lm(e,{status:t}={}){let n=I(),r=e===`report`?`#/report`:`#/plus/${e}`;return K`
    <a class="list__row" href="${n?r:`#/plus?from=${e}`}">
      ${q(qp[e])}
      <span class="list__text">
        <span class="list__label">${L(`plus.features.${e}.title`)}</span>
        ${n?``:K`<span class="list__hint">${cm(e)}</span>`}
      </span>
      ${n&&t?K`<span class="list__value">${t}</span>`:``}
      ${n?``:q(`lock`,{size:18,label:L(`plus.lockedLabel`)})}
      ${q(`chevronRight`,{size:20})}
    </a>`}function um(e){let{weather:t,forecast:n,health:r}=F();return e===`weather`?L(t.enabled?`common.on`:`common.off`):e===`forecast`?L(n.enabled?`common.on`:`common.off`):e===`health`?L(r.connected?`plus.health.connected`:`plus.health.notConnected`):``}function dm(){return K`
    <section class="section" aria-labelledby="plus-title">
      <h2 class="section-title plus-title" id="plus-title">${L(`plus.name`)}${I()?``:jp(L(`plus.tryChip`))}</h2>
      <div class="list">${[`forecast`,`finder`,`stats`,`weather`].map(e=>lm(e,{status:um(e)}))}</div>
    </section>`}function fm(e){if(!I())return``;let{weather:t,health:n}=F(),r=t.enabled?oi(e):null,i=n.connected?ui(e):null,a=i?.steps!=null||i?.workouts?.length?i:null;return!r&&!a?``:K`
    <ul class="day-context">
      ${r?K`<li>
            ${q(Jp[r.condition]??`cloud`,{size:20})}
            <span>${[Zp(r.pressure),r.pressureChange==null?``:L(`plus.weather.changeShort`,{value:em(r.pressureChange)}),nm(r.condition),tm(r),Vd(r)?L(`plus.weather.estimateWord`):``].filter(Boolean).join(` · `)}</span>
          </li>`:``}
      ${a?.steps==null?``:K`<li>${q(`footprints`,{size:20})}<span>${L(`plus.health.stepsValue`,{value:rm(a.steps)})}</span></li>`}
      ${a?.workouts?.length?K`<li>${q(`dumbbell`,{size:20})}<span>${a.workouts.map(pm).join(`, `)}</span></li>`:``}
    </ul>`}var pm=e=>`${L(`plus.health.workouts.${e.type}`)} ${Up(e.minutes)}`,mm=e=>L(`plus.forecast.signals.${e.key}`,{amount:e.amount}),hm=e=>e.signals[0];function gm(e){return K`<span class="level level--${e}">${q(e===`calm`?`check`:`bellRing`,{size:16})}${L(`plus.forecast.levels.${e}`)}</span>`}function _m(){if(!I()||!F().forecast.enabled)return``;let{next:e}=Qf();if(!e)return``;let t=hm(e);return K`
    <a class="card forecast-card forecast-card--${e.level}" href="#/plus/forecast">
      <span class="forecast-card__head">
        <span class="forecast-card__title">${L(`plus.forecast.cardTitle`,{day:om(e.date)})}</span>
        ${gm(e.level)}
      </span>
      <span class="forecast-card__text">${mm(t)}</span>
    </a>`}var vm=1,ym=[2,3],bm=`reminders`,xm=`forecast-private`,Sm=[`forecast`],Cm=3,wm=0,Tm=e=>{let[t,n]=e.split(`:`).map(Number);return{hour:t,minute:n}};async function Em(){if(!He())return!0;let{display:e}=await wf.checkPermissions();return e===`granted`||(await pd(()=>wf.requestPermissions())).display===`granted`}async function Dm(){return(await wf.checkPermissions()).display===`granted`}async function Om(){await wf.createChannel({id:bm,name:L(`notifications.channelReminders`),importance:Cm}),await wf.createChannel({id:xm,name:L(`notifications.channelForecast`),importance:Cm,visibility:wm}),await Promise.all(Sm.map(e=>wf.deleteChannel({id:e}).catch(()=>{})))}async function km(){if(He())try{await wf.cancel({notifications:[{id:vm}]});let{reminder:e}=F();if(!e.enabled||!await Dm())return;await Om(),await wf.schedule({notifications:[{id:vm,channelId:bm,title:L(`app.name`),body:L(`notifications.reminderBody`),isExactNotification:!1,schedule:{on:Tm(e.time),allowWhileIdle:!0}}]})}catch(e){console.error(`[notifications] Pripomienku sa nepodarilo naplánovať`,e)}}function Am(){let{hour:e,minute:t}=Tm(F().forecast.time),n=new Date;return Qf().days.filter(e=>(e.offset===1||e.offset===2)&&e.level===`change`).map(n=>{let r=j(A(n.date),-1);return r.setHours(e,t,0,0),{day:n,at:r}}).filter(({at:e})=>e>n).map(({day:e,at:t})=>({id:ym[e.offset-1],channelId:xm,title:L(`plus.forecast.cardTitle`,{day:L(`plus.forecast.tomorrow`)}),body:mm(hm(e)),isExactNotification:!1,schedule:{at:t,allowWhileIdle:!0}}))}async function jm(){if(He())try{await wf.cancel({notifications:ym.map(e=>({id:e}))});let{forecast:e,weather:t}=F();if(!I()||!e.enabled||!e.notify||!t.enabled||!ef()||!await Dm())return;let n=Am();if(!n.length)return;await Om(),await wf.schedule({notifications:n})}catch(e){console.error(`[notifications] Upozornenie sa nepodarilo naplánovať`,e)}}var Mm=()=>Promise.all([km(),jm()]);async function Nm(){if(He())try{await wf.cancel({notifications:[vm,...ym].map(e=>({id:e}))})}catch(e){console.error(`[notifications] Upozornenia sa nepodarilo zrušiť`,e)}}function Q(e,{actionLabel:t,onAction:n,duration:r}={}){let i=document.getElementById(`toast-region`),a=document.createElement(`div`);a.className=`toast`;let o=document.createElement(`span`);o.textContent=e,a.append(o);let s=setTimeout(c,r??(t?6e3:3500));function c(){clearTimeout(s),Zu(a,()=>a.remove())}if(t){let e=document.createElement(`button`);e.type=`button`,e.className=`toast__action`,e.textContent=t,e.addEventListener(`click`,()=>{c(),n?.()}),a.append(e)}i.replaceChildren(a),Xu(a)}function Pm({title:e,text:t,closeLabel:n=L(`common.close`)}){let r=document.getElementById(`dialog`);return r.setAttribute(`aria-labelledby`,`dialog-title`),r.innerHTML=String(K`
    <h2 class="dialog__title" id="dialog-title">${e}</h2>
    ${t?K`<p class="dialog__text">${t}</p>`:``}
    <form method="dialog" class="dialog__actions">
      <button class="btn btn--primary btn--block" value="close" autofocus>${n}</button>
    </form>`),new Promise(e=>{let t=!1,n=()=>{t||(t=!0,e())};r.querySelector(`form`).addEventListener(`submit`,n),r.addEventListener(`close`,n,{once:!0}),r.showModal(),Qu(r)})}function Fm({title:e,text:t,choices:n,cancelLabel:r=L(`common.cancel`)}){let i=document.getElementById(`dialog`),a=[t].flat().filter(Boolean);i.setAttribute(`aria-labelledby`,`dialog-title`),i.innerHTML=String(K`
    <h2 class="dialog__title" id="dialog-title">${e}</h2>
    ${a.map(e=>K`<p class="dialog__text">${e}</p>`)}
    <form method="dialog" class="dialog__actions">
      ${n.map(({value:e,label:t,variant:n=`primary`})=>K`<button class="btn btn--${n} btn--block" value="${e}">${t}</button>`)}
      <button class="btn btn--ghost btn--block" value="cancel" autofocus>${r}</button>
    </form>`);let o=n.map(e=>e.value),s=e=>o.includes(e)?e:null;return new Promise(e=>{let t=!1,n=n=>{t||(t=!0,e(n))};i.returnValue=``,i.querySelector(`form`).addEventListener(`submit`,e=>n(s(e.submitter?.value))),i.addEventListener(`close`,()=>n(s(i.returnValue)),{once:!0}),i.showModal(),Qu(i)})}async function Im({title:e,text:t,confirmLabel:n,cancelLabel:r}){return await Fm({title:e,text:t,choices:[{value:`confirm`,label:n}],cancelLabel:r})===`confirm`}var Lm=`<?xml version="1.0" encoding="UTF-8"?>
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
</svg>`,Rm=(e,t)=>[...Lm.matchAll(RegExp(`<path class="${e}" d="([^"]+)"`,`g`))].map(e=>`<path class="logo__${t}" d="${e[1]}"/>`).join(``),zm=Rm(`cls-1`,`mark`),Bm=Rm(`cls-2`,`word`),Vm=Lm.match(/viewBox="([^"]+)"/)[1];function Hm({large:e=!1}={}){return K`
    <div class="logo ${e?`logo--large`:``}" role="img" aria-label="${L(`app.logo`)}">
      <span class="logo__name">${L(`app.name`)}</span>
      ${fp(`<svg class="logo__svg" viewBox="${Vm}" aria-hidden="true" focusable="false">${zm}${Bm}</svg>`)}
    </div>`}function Um({symbol:e,size:t=280}={}){return K`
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
      ${fp(e?String(q(e,{size:64,strokeWidth:1.4})).replace(`<svg`,`<svg x="108" y="86"`):`
      <circle cx="140" cy="118" r="34" fill="var(--color-coral-soft)" opacity="0.55" />
      <circle cx="140" cy="118" r="18" fill="var(--color-coral)" opacity="0.5" />`)}
    </svg>`}var Wm={render(){let e=ka.map(e=>({lang:e,text:Ia(e,`language.title`)})).filter((e,t,n)=>n.findIndex(t=>t.text===e.text)===t);return J({variant:`screen--language`,body:K`
        <div class="language">
          ${Hm({large:!0})}
          ${Um({size:220})}
          <h1 class="screen-title language__title" tabindex="-1">
            ${e.map(({lang:e,text:t},n)=>K`<span${n?K` class="language__alt"`:``} lang="${e}">${t}</span>`)}
          </h1>
          <div class="stack">
            ${ka.map(e=>K`
                <button type="button" class="choice" data-action="choose" data-lang="${e}" lang="${e}">
                  <span class="choice__badge" aria-hidden="true">${e.toUpperCase()}</span>
                  <span>${Ia(e,`language.${e}`)}</span>
                  <span class="choice__end">${q(`chevronRight`)}</span>
                </button>`)}
          </div>
        </div>`})},actions:{choose(e){let{lang:t}=e.dataset;Ma(t),er({language:t}),o(`/start/welcome`)}}},Gm={render(){return J({variant:`screen--welcome`,header:Y({back:`/start/language`}),body:K`
        <div class="welcome">
          ${Hm()}
          <h1 class="screen-title welcome__title" tabindex="-1">${L(`welcome.title`)}</h1>
          <p class="screen-lead">${L(`welcome.text`)}</p>
          ${Um()}
        </div>`,footer:X({label:L(`welcome.cta`),action:`start`,block:!0})})},actions:{start(){o(`/start/privacy`)}}},Km=[`/start/privacy`,`/start/profile`,`/start/goals`,`/start/condition`,`/start/cycle`,`/start/medications`,`/start/reminders`];function qm(e){let t=Km.indexOf(e);return{step:t+1,total:Km.length,prev:Km[t-1]??`/start/welcome`,next:Km[t+1]??`/today`}}var Jm=`/start/goals`,Ym=[`symptoms`,`triggers`,`patterns`,`doctor`],Xm={render(){let{step:e,total:t,prev:n}=qm(Jm);return J({form:!0,header:Y({back:n,step:e,total:t}),body:K`
        <h1 class="screen-title" tabindex="-1">${L(`goals.title`)}</h1>
        <p class="screen-lead">${L(`goals.lead`)}</p>
        <div class="step-options">
          ${Ep({name:`goals`,type:`checkbox`,legend:L(`goals.title`),options:Ym.map(e=>({value:e,label:L(`goals.options.${e}`)})),selected:F().goals})}
        </div>`,footer:K`
        ${X({label:L(`common.continue`),type:`submit`,block:!0})}
        ${X({label:L(`common.skip`),variant:`ghost`,action:`skip`,block:!0})}`})},onSubmit(e){er({goals:new FormData(e).getAll(`goals`)}),o(qm(Jm).next)},actions:{skip(){o(qm(Jm).next)}}},Zm=`/start/condition`,Qm=[`vestibular_migraine`,`migraine`,`other_vestibular`,`unsure`];function $m({edit:e}){return{render(){let{step:t,total:n,prev:r}=qm(Zm);return J({form:!0,header:Y(e?{back:`/profile`}:{back:r,step:t,total:n}),body:K`
          <h1 class="screen-title" tabindex="-1">${L(`condition.title`)}</h1>
          <p class="screen-lead">${L(`condition.lead`)}</p>
          <div class="step-options">
            ${Ep({name:`condition`,legend:L(`condition.title`),options:Qm.map(e=>({value:e,label:L(`condition.options.${e}`)})),selected:F().condition??`vestibular_migraine`})}
          </div>`,footer:e?X({label:L(`common.save`),type:`submit`,block:!0}):K`
          ${X({label:L(`common.continue`),type:`submit`,block:!0})}
          ${X({label:L(`common.skip`),variant:`ghost`,action:`skip`,block:!0})}`})},onSubmit(t){if(er({condition:new FormData(t).get(`condition`)}),!e)return o(qm(Zm).next);Q(L(`profile.saved`)),o(`/profile`,{replace:!0})},actions:{skip(){o(qm(Zm).next)}}}}var eh=$m({edit:!1}),th=$m({edit:!0}),nh=`/start/cycle`;function rh(){let{cycleTracking:e}=F();return e===!0?`yes`:e===!1?`no`:null}var ih={render(){let{step:e,total:t,prev:n}=qm(nh),r=rh();return J({form:!0,header:Y({back:n,step:e,total:t}),body:K`
        <h1 class="screen-title" tabindex="-1">${L(`cycle.title`)}</h1>
        <p class="screen-lead">${L(`cycle.lead`)}</p>
        <div class="step-options">
          ${Ep({name:`cycle`,legend:L(`cycle.title`),options:[{value:`yes`,label:L(`cycle.yes`)},{value:`no`,label:L(`cycle.no`)}],selected:r})}
        </div>`,footer:K`
        ${X({label:L(`common.continue`),type:`submit`,block:!0,id:`cycle-continue`,disabled:!r})}
        ${X({label:L(`common.skip`),variant:`ghost`,action:`skip`,block:!0})}`})},onChange(e){e.name===`cycle`&&(document.getElementById(`cycle-continue`).disabled=!1)},onSubmit(e){let t=new FormData(e).get(`cycle`);t&&(er({cycleTracking:t===`yes`}),o(qm(nh).next))},actions:{skip(){o(qm(nh).next)}}},ah=`/start/medications`;function oh(e){return[L(`medications.types.${e.type}`),e.dose,e.frequency].filter(Boolean).join(` · `)}var sh={render(){let{step:e,total:t,prev:n}=qm(ah),r=rr(),i=r.length>0;return J({header:Y({back:n,step:e,total:t}),body:K`
        <h1 class="screen-title" tabindex="-1">${L(`medications.title`)}</h1>
        <p class="screen-lead">${L(`medications.lead`)}</p>
        ${i?K`
              <h2 class="visually-hidden">${L(`medications.added`)}</h2>
              <ul class="med-list">
                ${r.map(e=>K`
                    <li class="med">
                      <span class="med__main">
                        <span class="med__name">${e.name}</span>
                        <span class="med__meta">${oh(e)}</span>
                      </span>
                      <button type="button" class="icon-btn" data-action="remove" data-id="${e.id}"
                        aria-label="${L(`medications.remove`,{name:e.name})}">
                        ${q(`x`,{size:20})}
                      </button>
                    </li>`)}
              </ul>`:Um({symbol:`pill`,size:240})}
        <p class="disclaimer">${q(`info`,{size:20})}<span>${L(`medications.disclaimer`)}</span></p>`,footer:i?K`
            ${X({label:L(`common.continue`),action:`next`,block:!0})}
            ${X({label:L(`medications.addAnother`),variant:`secondary`,action:`add`,iconName:`plus`,block:!0})}`:K`
            ${X({label:L(`medications.add`),action:`add`,iconName:`plus`,block:!0})}
            ${X({label:L(`common.skip`),variant:`ghost`,action:`next`,block:!0})}`})},actions:{add(){o(`/start/medications/new`)},async remove(e,t){e.disabled=!0,await Yu(e.closest(`.med`)),cr(e.dataset.id),t.rerender()},next(){o(qm(ah).next)}}},ch=`/start/reminders`,lh={render(){let{step:e,total:t,prev:n}=qm(ch),{reminder:r}=F();return J({form:!0,header:Y({back:n,step:e,total:t}),body:K`
        <h1 class="screen-title" tabindex="-1">${L(`reminders.title`)}</h1>
        <p class="screen-lead">${L(`reminders.lead`)}</p>
        ${Um({symbol:`bell`,size:180})}
        <div class="step-options">
          ${Ep({name:`reminder`,legend:L(`reminders.title`),options:[{value:`yes`,label:L(`reminders.yes`)},{value:`no`,label:L(`reminders.no`)}],selected:r.enabled?`yes`:null})}
        </div>
        <!-- Zobrazí sa iba pri „Áno“ (CSS :has), bez prekresľovania obrazovky -->
        <div class="reminder-extra">
          ${Z({label:L(`reminders.time`),name:`time`,type:`time`,value:r.time})}
          <p class="field__hint">${L(`reminders.permission`)}</p>
        </div>`,footer:X({label:L(`common.continue`),type:`submit`,block:!0})})},onChange(e){e.name===`reminder`&&e.value===`yes`&&Ju(document.querySelector(`.reminder-extra`))},async onSubmit(e){let t=new FormData(e),n=t.get(`reminder`)===`yes`,r=String(t.get(`time`)||F().reminder.time);er({reminder:{enabled:n&&await Em(),time:r}}),km(),Ad()}},uh={name:``,type:`preventive`,dose:``,frequency:``,note:``,startDate:``};function dh({returnTo:e}){let t=t=>typeof e==`function`?e(t):e;return{render(e){let n=e.params.id?ir(e.params.id):null,r={...uh,...n??{}};return J({form:!0,header:Y({back:t(e)}),body:K`
          <h1 class="screen-title" tabindex="-1">${L(n?`treatment.edit`:`medForm.title`)}</h1>
          <div class="form-stack">
            ${Z({label:L(`medForm.name`),name:`name`,value:r.name,placeholder:L(`medForm.namePlaceholder`),required:!0})}
            <div class="field">
              <span class="field__label" aria-hidden="true">${L(`medForm.type`)}</span>
              ${Dp({name:`type`,legend:L(`medForm.type`),selected:r.type,options:[{value:`preventive`,label:L(`medications.types.preventive`)},{value:`acute`,label:L(`medications.types.acute`)}]})}
            </div>
            ${Z({label:L(`medForm.dose`),name:`dose`,value:r.dose,placeholder:L(`medForm.dosePlaceholder`),optional:!0})}
            ${Z({label:L(`medForm.frequency`),name:`frequency`,value:r.frequency,placeholder:L(`medForm.frequencyPlaceholder`),optional:!0})}
            ${Z({label:L(`medForm.startDate`),name:`startDate`,type:`date`,value:r.startDate??``,optional:!0,hint:L(`medForm.startDateHint`)})}
            ${Z({label:L(`medForm.note`),name:`note`,value:r.note,multiline:!0,optional:!0})}
            <p class="disclaimer">${L(`medications.disclaimer`)}</p>
          </div>`,footer:X({label:L(`medForm.submit`),type:`submit`,block:!0})})},onSubmit(e,n){let r=new FormData(e),i=String(r.get(`name`)??``).trim();if(!i){Op(e,`name`,L(`medForm.nameRequired`));return}let a={name:i,type:r.get(`type`),dose:String(r.get(`dose`)??``),frequency:String(r.get(`frequency`)??``),note:String(r.get(`note`)??``),startDate:String(r.get(`startDate`)??``)||null};n.params.id&&ir(n.params.id)?(sr(n.params.id,a),Q(L(`profile.saved`))):Q(L(`medForm.saved`,{name:or(a).name})),c(t(n))}}}var fh=[{key:`dizziness`,icon:`orbit`,info:!0},{key:`vertigo`,icon:`rotate3d`,info:!0},{key:`rocking`,icon:`sailboat`,info:!0},{key:`floating`,icon:`cloud`,info:!0},{key:`unsteadiness`,icon:`footprints`,info:!0},{key:`nausea`,icon:`waves`},{key:`vomiting`,icon:`droplets`},{key:`light_sensitivity`,icon:`sun`},{key:`sound_sensitivity`,icon:`volume`},{key:`visual_sensitivity`,icon:`eye`,info:!0},{key:`tinnitus`,icon:`audioWave`,info:!0},{key:`ear_pressure`,icon:`ear`},{key:`headache`,icon:`zap`},{key:`brain_fog`,icon:`cloudFog`,info:!0},{key:`fatigue`,icon:`battery`}],ph=[`moment`,`under_1h`,`1_3h`,`3_6h`,`6_12h`,`over_12h`],mh=[`vestibular`,`migraine_headache`,`other`,`unsure`],hh=[`poor_sleep`,`long_sleep`,`stress`,`skipped_meal`,`dehydration`,`caffeine`,`alcohol`,`exertion`,`illness`,`visual_stimulation`,`bright_light`,`strong_smells`,`screen_time`,`neck_pain`,`weather_change`,`menstrual_cycle`,`allergy`,`travel`],gh={poor_sleep:`bed`,long_sleep:`moon`,stress:`brain`,skipped_meal:`utensils`,dehydration:`glassWater`,caffeine:`coffee`,alcohol:`wine`,exertion:`dumbbell`,illness:`thermometer`,visual_stimulation:`eye`,bright_light:`sun`,strong_smells:`wind`,screen_time:`monitor`,neck_pain:`bone`,weather_change:`cloud`,menstrual_cycle:`droplet`,allergy:`flower`,travel:`car`},_h=[[`volume`,[`hluk`,`hluc`,`hlasn`,`krik`,`kric`,`zvuk`,`rachot`,`noise`,`noisy`,`loud`,`sound`]],[`music`,[`hudb`,`koncert`,`disko`,`festival`,`music`,`concert`]],[`shoppingBag`,[`nakup`,`obchod`,`supermarket`,`hypermarket`,`regal`,`trh`,`shop`,`mall`,`store`,`market`]],[`airVent`,[`klima`,`ventil`,`prievan`,`pruvan`,`vetrak`,`aircon`,`draft`,`draught`,`fan`]],[`users`,[`porad`,`stretnut`,`schodz`,`schuz`,`meeting`,`dav`,`davy`,`davu`,`ludi`,`lidi`,`navstev`,`oslav`,`party`,`crowd`,`people`,`visit`]],[`briefcase`,[`prac`,`kancel`,`zamestn`,`skusk`,`zkousk`,`skol`,`work`,`office`,`job`,`exam`,`school`,`deadline`]],[`bus`,[`autobus`,`bus`,`elektrick`,`tramvaj`,`vlak`,`metro`,`mhd`,`train`,`tram`,`subway`]],[`car`,[`auto`,`jazd`,`jizd`,`sofer`,`riaden`,`rizen`,`car`,`drive`,`driving`]],[`plane`,[`let`,`lety`,`letu`,`lietad`,`letadl`,`letisk`,`letist`,`plane`,`flight`,`flying`,`airport`]],[`sailboat`,[`lod`,`plavb`,`trajekt`,`boat`,`ship`,`ferry`,`cruise`]],[`thermometerSun`,[`horuc`,`horko`,`teplo`,`sauna`,`heat`,`hot`]],[`thermometer`,[`zima`,`chlad`,`mraz`,`cold`,`freez`]],[`sun`,[`slnk`,`slnec`,`slunc`,`svetl`,`svetel`,`sun`,`sunl`,`light`]],[`cloud`,[`pocas`,`dazd`,`dest`,`burk`,`bour`,`vietor`,`vetr`,`vitr`,`front`,`rain`,`storm`,`wind`,`weather`]],[`smartphone`,[`mobil`,`telefon`,`phone`,`mobile`]],[`monitor`,[`pocitac`,`notebook`,`laptop`,`obrazov`,`monitor`,`televiz`,`kino`,`film`,`serial`,`hra`,`hry`,`hier`,`her`,`hranie`,`tv`,`computer`,`screen`,`cinema`,`movie`,`game`]],[`coffee`,[`kava`,`kavu`,`caj`,`coffee`,`tea`,`espresso`]],[`wine`,[`alkohol`,`vino`,`pivo`,`alcohol`,`wine`,`beer`,`drink`]],[`glassWater`,[`voda`,`vody`,`vodu`,`pitn`,`pitie`,`smad`,`zizen`,`water`,`thirst`]],[`utensils`,[`jedl`,`jidl`,`obed`,`hlad`,`cokolad`,`syr`,`cukor`,`cukr`,`sladk`,`food`,`meal`,`hunger`,`chocolate`,`cheese`,`sugar`]],[`dumbbell`,[`cvic`,`posil`,`fitk`,`fitness`,`beh`,`behan`,`sport`,`trening`,`gym`,`run`,`running`,`workout`,`exercise`]],[`cigarette`,[`cigaret`,`dym`,`fajc`,`kour`,`smoke`,`smoking`]],[`wind`,[`vona`,`vone`,`parfum`,`zapach`,`smrad`,`pach`,`chemi`,`farb`,`smell`,`perfume`,`odour`,`odor`,`paint`]],[`flower`,[`pel`,`pyl`,`alerg`,`kvet`,`pollen`]],[`brain`,[`hadk`,`konflikt`,`nerv`,`uzkost`,`panik`,`strach`,`argument`,`fight`,`anxiety`,`panic`,`worry`]],[`moon`,[`noc`,`nocn`,`nespav`,`budeni`,`zobud`,`night`,`insomnia`]],[`bed`,[`spanok`,`spank`,`spanek`,`spat`,`sleep`,`nap`]],[`pill`,[`liek`,`lek`,`leky`,`tablet`,`pill`,`medication`,`medicine`]],[`droplet`,[`hormon`,`ovulac`,`menstru`,`period`]]],vh=(e,t)=>e.length<=3?t===e:t.startsWith(e);function yh(e){let t=String(e).normalize(`NFD`).replace(/\p{Diacritic}/gu,``).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);for(let e of t){let t=_h.find(([,t])=>t.some(t=>vh(t,e)));if(t)return t[0]}return null}var bh=[`rest`,`sleep`,`dark_room`,`hydration`,`relaxation`,`cold_compress`,`warm_compress`,`shower`,`food`,`other`],xh=[`work_study`,`sleep`,`daily_activities`,`social`,`movement`,`rest`,`other`,`none`],Sh=[`helped`,`partly`,`not_helped`,`unknown`];function Ch(e){return e==null?null:e===0?`none`:e<=3?`mild`:e<=6?`moderate`:`severe`}var wh=`custom:`,Th=e=>e.startsWith(wh),Eh=e=>e.startsWith(wh);function Dh(e){return Th(e)?Tr(e)?.label??L(`symptoms.unknown`):L(`symptoms.${e}`)}var Oh=e=>fh.find(t=>t.key===e)?.icon??`sparkles`;function kh(e){return e==null?L(`intensity.notSet`):L(`intensity.value`,{value:e,level:L(`intensity.${Ch(e)}`)})}function Ah(e){return e.symptoms.map(e=>e.intensity==null?Dh(e.key):`${Dh(e.key)} ${e.intensity}`).join(`, `)}var jh=e=>L(`durations.${e}`),Mh=e=>L(`effects.${e}`);function Nh(e){return Eh(e)?kr(e)?.label??L(`triggers.unknown`):L(`triggers.${e}`)}function Ph(e){return Eh(e)?yh(kr(e)?.label??``)??`sparkles`:gh[e]??`sparkles`}var Fh=e=>L(`episodeTypes.${e}`),Ih=e=>L(`relief.${e}`),Lh=e=>L(`impact.${e}`),Rh=e=>L(`sleep.qualities.${e}`);function zh({href:e,iconName:t,title:n,meta:r,badge:i}){return K`
    <li>
      <a class="entry" href="${e}">
        ${q(t)}
        <span class="entry__main">
          <span class="entry__title">${n}${i??``}</span>
          <span class="entry__meta">${r}</span>
        </span>
        ${q(`chevronRight`,{size:20})}
      </a>
    </li>`}function Bh(e){return zh({href:`#/episode/${e.id}`,iconName:`timer`,title:L(`episode.title`),badge:e.endedAt?``:jp(L(`episode.statusOngoing`),{live:!0}),meta:e.endedAt?`${Lp(e.startedAt)} - ${Ip(e.endedAt)} · ${Wp(e.startedAt,e.endedAt)}`:L(`episode.since`,{time:Lp(e.startedAt)})})}function Vh(e){let t=Cr(e);return zh({href:`#/symptom/${e.id}`,iconName:`activity`,title:Ah(e),meta:[Ip(e.occurredAt),t==null?``:L(`intensity.highest`,{value:kh(t)})].filter(Boolean).join(` · `)})}function Hh(e){let t=ir(e.medicationId);return zh({href:`#/intake/${e.id}`,iconName:`pill`,title:[t?.name??L(`today.intakeTitle`),e.dose].filter(Boolean).join(` `),meta:[Ip(e.takenAt),e.effect?Mh(e.effect):``].filter(Boolean).join(` · `)})}function Uh(e){return zh({href:`#/sleep?date=${e.date}`,iconName:`bed`,title:L(`sleep.entry`,{duration:Up(e.minutes)}),meta:[e.quality?Rh(e.quality):L(`sleep.title`),e.source&&e.source!==`manual`?L(`plus.health.providers.${e.source}`):``].filter(Boolean).join(` · `)})}function Wh({episodes:e=[],symptomLogs:t=[],intakes:n=[],sleep:r=null}){return K`<ul class="entries">${[...e.map(e=>({at:e.startedAt,render:()=>Bh(e)})),...t.map(e=>({at:e.occurredAt,render:()=>Vh(e)})),...n.map(e=>({at:e.takenAt,render:()=>Hh(e)})),...r?[{at:r.wakeTime??jn(r.date,`06:00`),render:()=>Uh(r)}]:[]].sort((e,t)=>t.at.localeCompare(e.at)).map(e=>e.render())}</ul>`}var Gh=`vestie-backup`,Kh=5e6,qh=30,Jh=14;async function Yh(e){let t=await Ce(gi(),e);return JSON.stringify({format:Gh,version:1,createdAt:new Date().toISOString(),...t},null,2)}var Xh=e=>e?.format===Gh&&typeof e.kdf?.salt==`string`&&Number.isInteger(e.kdf?.iterations)&&e.kdf.iterations>0&&e.kdf.iterations<=Kh&&typeof e.cipher?.iv==`string`&&typeof e.cipher?.data==`string`;function Zh(e){let t;try{t=JSON.parse(e)}catch{return null}return Xh(t)?{kind:`encrypted`,backup:t,createdAt:t.createdAt??null}:Oi(t)?{kind:`newer`}:ki(t)?{kind:`plain`,records:t}:null}async function Qh(e,t){try{let n=await we(e,t);return Oi(n)?`newer`:ki(n)?n:null}catch{return null}}function $h(){let{episodes:e,symptomLogs:t,sleepLogs:n}=gi(),r=[...e.map(e=>e.startedAt),...t.map(e=>e.occurredAt),...n.map(e=>`${e.date}T12:00:00`)].map(e=>new Date(e).getTime()).filter(Number.isFinite);return r.length?r.reduce((e,t)=>t<e?t:e):null}function eg(e=new Date){let{remind:t,lastAt:n,snoozedUntil:r}=F().backup;if(!t||r&&new Date(r)>e)return!1;if(n)return j(new Date(n),qh)<=e;let i=$h();return i!=null&&j(new Date(i),Jh)<=e}var tg=null;id(()=>{tg=null});function ng({logId:e=null,date:t=null}={}){let n=e?vr(e):null,r=n?new Date(n.occurredAt):new Date;return tg={id:n?.id??null,symptoms:n?n.symptoms.map(e=>({...e,pending:!1})):[],vertigoType:n?.vertigoType??null,duration:n?.duration??null,note:n?.note??``,date:n?k(r):t??k(r),time:An(r),episodeId:n?.episodeId??null,linkEpisode:!n||!!n.episodeId},tg}var rg=()=>tg;function ig(){tg=null}function ag(){return[`/log/symptoms`,`/log/intensity`,`/log/details`]}function og(e){let t=ag(),n=t.indexOf(e);return{step:n+1,total:t.length,prev:t[n-1]??null,next:t[n+1]??null}}var sg=e=>e.intensity??(e.pending?5:null);function cg(e,t){e.intensity=t,e.pending=!1}function lg(e){e.pending&&cg(e,5)}function ug({index:e,label:t,value:n,iconName:r}){let i=`int-${e}`;return K`
    <div class="intensity ${n==null?`is-unset`:``}" data-index="${e}">
      <div class="intensity__head">
        ${r?K`<span class="intensity__icon">${q(r,{size:22})}</span>`:``}
        <label class="intensity__label" for="${i}">${t}</label>
      </div>
      <output class="intensity__value" for="${i}">${kh(n)}</output>
      <input class="range" type="range" id="${i}" data-index="${e}" min="0" max="10" step="1"
        value="${n??5}" aria-valuetext="${kh(n)}" />
      <div class="intensity__scale" aria-hidden="true"><span>0</span><span>5</span><span>10</span></div>
      <!-- Vynechať a späť zadať: jedno z dvoch tlačidiel je vždy viditeľné -->
      <div class="intensity__actions">
        <button type="button" class="pill-btn" data-action="clear" data-index="${e}" aria-label="${L(`log.clearLabel`,{name:t})}"${n==null?K` hidden`:``}>
          ${q(`x`,{size:16,strokeWidth:2.25})}${L(`log.clear`)}
        </button>
        <button type="button" class="pill-btn pill-btn--accent" data-action="restore" data-index="${e}"${n==null?``:K` hidden`}>
          ${q(`plus`,{size:16,strokeWidth:2.25})}${L(`log.restore`)}
        </button>
      </div>
    </div>`}function dg(e,t){let n=document.querySelector(`.intensity[data-index="${e}"]`),r=t==null;n.classList.toggle(`is-unset`,r),n.querySelector(`.intensity__value`).textContent=kh(t),n.querySelector(`[data-action="clear"]`).hidden=r,n.querySelector(`[data-action="restore"]`).hidden=!r;let i=n.querySelector(`input[type="range"]`);i.setAttribute(`aria-valuetext`,kh(t)),r&&(i.value=5)}var fg=e=>e.normalize(`NFD`).replace(/\p{Diacritic}/gu,``).toLowerCase();function pg(){return[...fh.map(e=>({key:e.key,icon:e.icon,label:Dh(e.key),info:!!e.info})),...wr().map(e=>({key:e.key,icon:`sparkles`,label:e.label}))]}function mg(){return[...hh.map(e=>({key:e,icon:Ph(e),label:Nh(e)})),...Or().map(e=>({key:e.key,icon:Ph(e.key),label:e.label}))]}function hg({name:e,legend:t,items:n,selected:r,search:i=!1}){return K`
    <fieldset class="sym-grid">
      <legend class="visually-hidden">${t}</legend>
      ${n.map(t=>K`
          <div class="sym-cell ${t.info?`sym-cell--info`:``}"${i?K` data-search="${fg(t.label)}"`:``}>
            <label class="sym-tile">
              <input type="checkbox" name="${e}" value="${t.key}" id="${e}-${t.key}"${r.includes(t.key)?K` checked`:``} />
              <span class="sym-tile__icon">${q(t.icon,{size:22})}</span>
              <span class="sym-tile__label">${t.label}</span>
              <span class="sym-tile__check">${q(`check`,{size:14,strokeWidth:3})}</span>
            </label>
            ${t.info?K`<button type="button" class="sym-tile__info" data-action="symptomInfo" data-key="${t.key}"
                  aria-label="${L(`symptomInfo.open`,{name:t.label})}">${q(`info`,{size:20})}</button>`:``}
          </div>`)}
    </fieldset>`}var gg={symptomInfo(e){let{key:t}=e.dataset;Pm({title:Dh(t),text:L(`symptomInfo.${t}`),closeLabel:L(`symptomInfo.close`)}).then(()=>e.focus())}};function _g(e){let{startedAt:t,endedAt:n}=e,r=n?Mn(t,n)?Ip(n):Lp(n):L(`episode.statusOngoing`);return`${Lp(t)} - ${r} · ${Wp(t,n??new Date)}`}function vg(e=[],t,n){let r=e.filter(e=>e!==`other`).map(t);return e.includes(`other`)&&r.push(n?.trim()||t(`other`)),r.length?r.join(`, `):null}function yg(e){let t=Lr(e.id);return t.length?t.map(e=>[ir(e.medicationId)?.name,e.dose,Ip(e.takenAt)].filter(Boolean).join(` · `)).join(`, `):null}function bg(e,{withTime:t=!0}={}){return[{key:`type`,step:`type`,value:e.type?Fh(e.type):null},{key:`intensity`,step:`type`,value:e.intensity==null?null:kh(e.intensity)},t&&{key:`time`,value:_g(e)},{key:`symptoms`,step:`symptoms`,value:e.symptoms?.length?Ah(e):null},{key:`triggers`,step:`triggers`,value:(e.triggers??[]).map(Nh).join(`, `)||null},{key:`meds`,step:`meds`,value:yg(e)},{key:`helped`,step:`meds`,value:e.helped?Mh(e.helped):null},{key:`relief`,step:`relief`,value:vg(e.relief,Ih,e.reliefOther)},{key:`impact`,step:`impact`,value:vg(e.impact,Lh,e.impactOther)}].filter(Boolean)}var xg=e=>bg(e,{withTime:!1}).some(e=>e.value);function Sg(e,{editable:t=!1}={}){return t?K`
      <ul class="summary-list">
        ${e.map(e=>{let t=L(`episodeFlow.sections.${e.key}`);return e.step?K`
            <li>
              <button type="button" class="summary-row summary-row--edit" data-action="edit" data-step="${e.step}">
                <span class="summary-row__text">
                  <span class="summary-row__label">${t}</span>
                  <span class="summary-row__value">${e.value}</span>
                </span>
                <span class="summary-row__edit" aria-hidden="true">${q(`pencil`,{size:18})}</span>
                <span class="visually-hidden">${L(`episodeFlow.edit`)}</span>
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
            <dt class="summary-row__label">${L(`episodeFlow.sections.${e.key}`)}</dt>
            <dd class="summary-row__value">${e.value}</dd>
          </div>`)}
    </dl>`}var $=null;id(()=>{$=null});function Cg(e){let t=new Date(e.startedAt),n=e.endedAt&&new Date(e.endedAt)?t:new Date;return{episodeId:e.id,type:e.type??null,overall:{intensity:e.intensity??null,pending:e.intensity==null&&!xg(e)},symptoms:(e.symptoms??[]).map(e=>({...e,pending:!1})),triggers:[...e.triggers??[]],medIds:[],medDate:k(n),medTime:An(n),helped:e.helped??null,relief:[...e.relief??[]],reliefOther:e.reliefOther??``,impact:[...e.impact??[]],impactOther:e.impactOther??``}}function wg(e){return $=Cg(e),`/episode/${e.id}/details/${xg(e)?`summary`:`type`}`}function Tg(){return[`type`,`symptoms`,...$.symptoms.length?[`intensity`]:[],`triggers`,`meds`,`relief`,`impact`,`summary`]}var Eg=(e,t,n)=>n?[...new Set([...e,t])]:e.filter(e=>e!==t);function Dg(e,t){return Op(document.querySelector(`.screen`),e,t),!1}function Og(e){let t=new Date(e);return t.setSeconds(0,0),t}function kg(){let e=$.episodeId;Ir(e,{type:$.type,intensity:$.overall.intensity,symptoms:$.symptoms.map(({key:e,intensity:t})=>({key:e,intensity:t})),triggers:[...$.triggers],helped:$.helped,relief:[...$.relief],reliefOther:$.relief.includes(`other`)?$.reliefOther.trim():``,impact:[...$.impact],impactOther:$.impact.includes(`other`)?$.impactOther.trim():``})}function Ag(){let e=jr($.episodeId),t=new Date(e.startedAt).getTime(),n=e.endedAt?new Date(e.endedAt).getTime():Date.now(),r=new Date(Math.min(Math.max(new Date(jn($.medDate,$.medTime)).getTime(),t),n)).toISOString();for(let e of rr().filter(e=>$.medIds.includes(e.id)))mr({medicationId:e.id,takenAt:r,dose:e.dose,effect:$.helped});$.medIds=[];let i=Lr($.episodeId);if($.helped)for(let e of i.filter(e=>!e.effect))hr(e.id,{effect:$.helped});Ir($.episodeId,{medicationIntakeIds:i.map(e=>e.id)})}var jg=(e,t,n)=>K`
  <div class="field-row">
    ${Z({label:L(`episodeFlow.date`),name:`${e}Date`,type:`date`,value:t})}
    ${Z({label:L(`episodeFlow.time`),name:`${e}Time`,type:`time`,value:n})}
  </div>`;function Mg(e){let t=Ar(e);return t&&($.triggers=Eg($.triggers,t.key,!0)),t}var Ng=(e,t,n)=>K`
  <div class="form-section" id="${e}-wrap"${t.includes(`other`)?``:K` hidden`}>
    ${Z({label:L(`episodeFlow.${e}`),name:e,value:n,placeholder:L(`episodeFlow.${e}Placeholder`),maxlength:80})}
  </div>`,Pg={type:{title:()=>L(`episodeFlow.typeTitle`),lead:()=>L(`episodeFlow.typeLead`),body:()=>K`
      <div class="step-options">
        ${Ep({name:`episodeType`,legend:L(`episodeFlow.sections.type`),options:[...mh,...$.type&&!mh.includes($.type)?[$.type]:[]].map(e=>({value:e,label:Fh(e)})),selected:$.type})}
      </div>
      <div class="intensity-list form-section">
        ${ug({index:`overall`,label:L(`episodeFlow.intensity`),value:sg($.overall)})}
      </div>`,onChange(e){e.name===`episodeType`&&($.type=e.value)},confirm:()=>lg($.overall)},symptoms:{title:()=>L(`episodeFlow.symptomsTitle`),lead:()=>L(`episodeFlow.symptomsLead`),body:()=>K`
      ${hg({name:`symptom`,legend:L(`episodeFlow.symptomsTitle`),items:pg(),selected:$.symptoms.map(e=>e.key)})}
      <form class="custom-add" data-form="custom">
        <label class="field__label" for="custom-symptom">${L(`log.custom`)}</label>
        <div class="custom-add__row">
          <input class="field__input" id="custom-symptom" name="custom" maxlength="40" autocomplete="off"
            placeholder="${L(`log.customPlaceholder`)}" />
          <button type="submit" class="btn btn--secondary btn--compact">${q(`plus`,{size:20})}<span>${L(`log.customAdd`)}</span></button>
        </div>
      </form>`,onChange(e){e.name===`symptom`&&(e.checked?$.symptoms.push({key:e.value,intensity:null,pending:!0}):$.symptoms=$.symptoms.filter(t=>t.key!==e.value))}},intensity:{title:()=>L(`log.intensityTitle`),lead:()=>L(`log.intensityLead`),body:()=>K`
      <div class="intensity-list">
        ${$.symptoms.map((e,t)=>ug({index:t,label:Dh(e.key),value:sg(e),iconName:Oh(e.key)}))}
      </div>`,confirm:()=>$.symptoms.forEach(lg)},triggers:{title:()=>L(`episodeFlow.triggersTitle`),lead:()=>L(`episodeFlow.triggersLead`),body:()=>K`
      ${hg({name:`trigger`,legend:L(`episodeFlow.triggersTitle`),items:mg(),selected:$.triggers})}
      <form class="custom-add" data-form="customTrigger">
        <label class="field__label" for="custom-trigger">${L(`episodeFlow.customTrigger`)}</label>
        <div class="custom-add__row">
          <input class="field__input" id="custom-trigger" name="custom" maxlength="60" autocomplete="off"
            placeholder="${L(`episodeFlow.customTriggerPlaceholder`)}" />
          <button type="submit" class="btn btn--secondary btn--compact">${q(`plus`,{size:20})}<span>${L(`log.customAdd`)}</span></button>
        </div>
      </form>`,onChange(e){e.name===`trigger`&&($.triggers=Eg($.triggers,e.value,e.checked))},beforeLeave(){let e=document.getElementById(`custom-trigger`);e?.value.trim()&&Mg(e.value)}},meds:{title:()=>L(`episodeFlow.medsTitle`),lead:()=>L(`episodeFlow.medsLead`),body:()=>{let e=rr(),t=Lr($.episodeId);return K`
        ${t.length?K`<section class="form-section" aria-labelledby="meds-logged">
              <h2 class="section-title" id="meds-logged">${L(`episodeFlow.medsLogged`)}</h2>
              ${Wh({intakes:t})}
            </section>`:``}
        ${e.length?K`
              <div class="step-options">
                ${Ep({name:`med`,type:`checkbox`,legend:L(`episodeFlow.medsTitle`),options:e.map(e=>({value:e.id,label:[e.name,e.dose].filter(Boolean).join(` · `)})),selected:$.medIds})}
              </div>
              <fieldset class="form-section" id="med-when"${$.medIds.length?``:K` hidden`}>
                <legend class="section-title">${L(`episodeFlow.medsWhen`)}</legend>
                ${jg(`med`,$.medDate,$.medTime)}
              </fieldset>`:K`<p class="empty form-section">${L(`episodeFlow.medsNone`)}</p>`}
        <div class="form-section">
          ${X({label:L(`episodeFlow.addMed`),iconName:`plus`,variant:`secondary`,action:`addMed`,block:!0})}
        </div>
        ${e.length||t.length?K`<fieldset class="form-section">
              <legend class="section-title">${L(`episodeFlow.helped`)}</legend>
              ${Ep({name:`helped`,legend:L(`episodeFlow.helped`),options:Sh.map(e=>({value:e,label:Mh(e)})),selected:$.helped})}
            </fieldset>`:``}`},onChange(e){e.name===`med`&&($.medIds=Eg($.medIds,e.value,e.checked),document.getElementById(`med-when`).hidden=!$.medIds.length),e.name===`helped`&&($.helped=e.value),[`medDate`,`medTime`].includes(e.name)&&e.value&&($[e.name]=e.value)},validate(){if(!$.medIds.length)return!0;let e=jr($.episodeId),t=new Date(jn($.medDate,$.medTime));return t>=Og(e.startedAt)&&t<=Og(e.endedAt??new Date)||Dg(`medTime`,L(`episodeFlow.medsOutside`))},afterCommit:Ag},relief:{title:()=>L(`episodeFlow.reliefTitle`),lead:()=>L(`episodeFlow.reliefLead`),body:()=>K`
      <div class="step-options">
        ${Ep({name:`relief`,type:`checkbox`,legend:L(`episodeFlow.reliefTitle`),options:bh.map(e=>({value:e,label:Ih(e)})),selected:$.relief})}
      </div>
      ${Ng(`reliefOther`,$.relief,$.reliefOther)}`,onChange(e){e.name===`relief`&&($.relief=Eg($.relief,e.value,e.checked),e.value===`other`&&(document.getElementById(`reliefOther-wrap`).hidden=!e.checked))},onInput(e){e.name===`reliefOther`&&($.reliefOther=e.value)}},impact:{title:()=>L(`episodeFlow.impactTitle`),lead:()=>L(`episodeFlow.impactLead`),body:()=>K`
      <div class="step-options">
        ${Ep({name:`impact`,type:`checkbox`,legend:L(`episodeFlow.impactTitle`),options:xh.map(e=>({value:e,label:Lh(e)})),selected:$.impact})}
      </div>
      ${Ng(`impactOther`,$.impact,$.impactOther)}`,onChange(e){if(e.name!==`impact`)return;$.impact=Eg($.impact,e.value,e.checked);let t=$.impact.filter(e=>e!==`none`);if(e.checked&&(e.value===`none`?t.length:$.impact.includes(`none`))){$.impact=e.value===`none`?[`none`]:t;for(let e of document.querySelectorAll(`input[name="impact"]`))e.checked=$.impact.includes(e.value)}document.getElementById(`impactOther-wrap`).hidden=!$.impact.includes(`other`)},onInput(e){e.name===`impactOther`&&($.impactOther=e.value)}},summary:{title:()=>L(`episodeFlow.summaryTitle`),lead:()=>L(`episodeFlow.summaryLead`),body:e=>{let t=bg(e),n=t.filter(e=>!e.value);return K`
        <div class="summary-status">
          ${e.endedAt?jp(L(`episode.statusEnded`),{neutral:!0}):jp(L(`episode.statusOngoing`),{live:!0})}
        </div>
        ${Sg(t.filter(e=>e.value),{editable:!0})}
        ${n.length?K`<section class="summary-missing" aria-labelledby="missing-title">
              <h2 class="section-title" id="missing-title">${L(`episodeFlow.summaryMissing`)}</h2>
              <div class="summary-missing__list">
                ${n.map(e=>K`<button type="button" class="chip-btn" data-action="edit" data-step="${e.step}">
                    ${q(`plus`,{size:16})}${L(`episodeFlow.sections.${e.key}`)}
                  </button>`)}
              </div>
            </section>`:``}`}}};function Fg(){return J({header:Y({back:`/today`}),body:K`<h1 class="screen-title" tabindex="-1">${L(`episode.title`)}</h1>
      <p class="screen-lead">${L(`episode.notFound`)}</p>`})}var Ig=e=>Pg[e.params.step]&&Tg().includes(e.params.step)?e.params.step:`type`;function Lg(e){let t=Pg[Ig(e)];return t.beforeLeave?.(),t.validate&&!t.validate()?!1:(kg(),t.afterCommit?.(),!0)}var Rg=(e,t)=>`/episode/${e.params.id}/details/${t}`,zg=e=>e===`overall`?$.overall:$.symptoms[Number(e)],Bg={render(e){let t=jr(e.params.id);if(!t)return Fg();(!$||$.episodeId!==t.id)&&($=Cg(t));let n=Ig(e),r=Pg[n],i=Tg();return J({header:Y({backAction:`prevStep`,step:i.indexOf(n)+1,total:i.length}),body:K`
        <h1 class="screen-title" tabindex="-1">${r.title(t)}</h1>
        ${r.lead?K`<p class="screen-lead">${r.lead(t)}</p>`:``}
        ${r.body(t)}`,footer:n===`summary`?X({label:L(`episodeFlow.save`),iconName:`check`,action:`save`,block:!0}):K`
              ${X({label:L(`common.continue`),action:`next`,block:!0})}
              ${X({label:L(`episode.saveLater`),variant:`ghost`,action:`later`,block:!0})}`})},onChange(e,t){if(e.type===`range`)return this.onInput(e,t);Pg[Ig(t)].onChange?.(e)},onInput(e,t){if(e.type===`range`){let t=Number(e.value);cg(zg(e.dataset.index),t),dg(e.dataset.index,t)}else Pg[Ig(t)].onInput?.(e)},onSubmit(e,t){if(e.dataset.form===`customTrigger`){Mg(e.elements.custom.value)&&t.rerender();return}if(e.dataset.form!==`custom`)return;let n=Er(e.elements.custom.value);n&&($.symptoms.some(e=>e.key===n.key)||$.symptoms.push({key:n.key,intensity:null,pending:!0}),t.rerender())},actions:{...gg,clear(e){let{index:t}=e.dataset;cg(zg(t),null),dg(t,null),document.querySelector(`[data-action="restore"][data-index="${t}"]`).focus()},restore(e){let{index:t}=e.dataset;cg(zg(t),5),dg(t,5),document.getElementById(`int-${t}`).focus()},next(e,t){if(Pg[Ig(t)].confirm?.(),!Lg(t))return;let n=Tg(),r=n[n.indexOf(Ig(t))+1],i=t.query.from===`summary`,a=i&&r!==`intensity`?`summary`:r;o(`${Rg(t,a)}${i&&a!==`summary`?`?from=summary`:``}`,{replace:!0})},prevStep(e,t){if(!Lg(t))return;let n=Tg(),r=n.indexOf(Ig(t));t.query.from===`summary`?o(Rg(t,`summary`),{replace:!0}):o(r>0?Rg(t,n[r-1]):`/episode/${t.params.id}`,{replace:!0})},later(e,t){Lg(t)&&($=null,o(`/today`,{replace:!0}),Q(L(`episode.savedLater`)))},save(){kg(),$=null,o(`/today`,{replace:!0}),Q(L(`episodeFlow.saved`))},edit(e,t){o(`${Rg(t,e.dataset.step)}?from=summary`,{replace:!0})},addMed(e,t){Lg(t)&&o(`/treatment/new`)}}};function Vg(e){return K`
    <section class="card card--accent episode-live" aria-labelledby="live-title">
      <div class="episode-live__head">
        ${jp(L(`episode.statusOngoing`),{live:!0})}
        <span class="muted small">${L(`episode.since`,{time:Lp(e.startedAt)})}</span>
      </div>
      <div>
        <h2 class="card__title" id="live-title">${L(`episode.title`)}</h2>
        <p class="muted">${L(`episode.lasting`,{duration:Wp(e.startedAt)})}</p>
      </div>
      <div class="btn-row">
        ${X({label:L(`episode.addDetails`),variant:`secondary`,action:`details`,compact:!0})}
        ${X({label:L(`episode.end`),variant:`secondary`,action:`endEpisode`,data:{id:e.id},compact:!0})}
      </div>
    </section>`}function Hg(e,t,n,{href:r,add:i,empty:a=!1}={}){let o=K`
    <span class="tile__label">${q(e,{size:18})}${t}</span>
    <span class="tile__value${a?` tile__value--empty`:``}">${n}</span>`;return r?K`<a class="tile tile--link" href="${r}">${o}</a>`:i?K`
    <div class="tile tile--with-add">
      ${o}
      <a class="tile__add" href="${i.href}" aria-label="${i.label}" title="${i.label}">${q(`plus`,{size:22,strokeWidth:2.25})}</a>
    </div>`:K`<div class="tile">${o}</div>`}var Ug=(e,t,n)=>Hg(e,t,K`<span class="tile__lock">${q(`lock`,{size:14})}${L(`plus.name`)}</span>`,{href:`#/plus?from=${n}`});function Wg(){let e=L(`today.pressure`),t=L(`today.steps`);if(!I())return[Ug(`gauge`,e,`weather`),Ug(`footprints`,t,`health`)];let{weather:n,health:r}=F(),i=n.enabled?oi(k()):null,a=r.connected&&r.types.includes(`steps`)?ui(k()):null;return[i?Hg(`gauge`,e,[Zp(i.pressure),i.pressureChange==null?``:em(i.pressureChange)].filter(Boolean).join(` · `),{href:`#/plus/weather`}):Hg(`gauge`,e,L(`today.turnOn`),{href:`#/plus/weather`,empty:!0}),a?.steps==null?Hg(`footprints`,t,ff()?L(`today.connect`):L(`today.mobileOnly`),{href:`#/plus/health`,empty:!0}):Hg(`footprints`,t,rm(a.steps),{href:`#/plus/health`})]}function Gg(e){let t=new Map;for(let n of e)for(let e of n.symptoms){let n=t.get(e.key);t.set(e.key,n==null?e.intensity:Math.max(n,e.intensity??n))}return K`
    <ul class="sym-chips" aria-label="${L(`today.symptomsToday`)}">
      ${[...t].map(([e,t])=>K`<li class="sym-chip">${Dh(e)}${t==null?``:K` <strong>${t}</strong>`}</li>`)}
    </ul>`}function Kg(){if(!eg())return``;let{lastAt:e}=F().backup;return K`
    <section class="card backup-card" aria-labelledby="backup-title">
      <div class="backup-card__head">
        ${q(`backup`,{size:22})}
        <h2 class="card__title" id="backup-title">${L(`backup.card.title`)}</h2>
      </div>
      <p class="muted">${e?L(`backup.card.textOld`,{date:zp(e)}):L(`backup.card.textNever`)}</p>
      <div class="btn-row">
        ${X({label:L(`backup.card.action`),variant:`secondary`,action:`openBackup`,compact:!0})}
        ${X({label:L(`backup.card.later`),variant:`ghost`,action:`snoozeBackup`,compact:!0})}
      </div>
    </section>`}function qg(){let e=K`<span class="visually-hidden">${L(`community.external`)}</span>`,t=(t,n)=>{let r=K`
      ${q(n)}
      <span class="list__text">
        <span class="list__label">${L(`community.${t}`)}</span>
        <span class="list__hint">${L(`community.${t}Hint`)}</span>
      </span>`;return Ee[t]?K`
      <a class="list__row" href="${Ee[t]}" target="_blank" rel="noopener noreferrer">
        ${r}
        <span class="community__ext">${q(`externalLink`,{size:18})}</span>
        ${e}
      </a>`:K`<div class="list__row">${r}${jp(L(`community.soon`),{neutral:!0})}</div>`};return K`
    <section class="section" aria-labelledby="community-title">
      <h2 class="section-title" id="community-title">${L(`community.title`)}</h2>
      <p class="community__lead">${L(`community.lead`)}</p>
      <div class="list">${t(`facebook`,`users`)}${t(`instagram`,`camera`)}${t(`discord`,`messages`)}</div>
      <div class="community-web">
        <h3 class="community-web__title">${L(`community.webTitle`)}</h3>
        <p class="muted">${L(`community.webText`)}</p>
        <a class="community-web__link" href="${Ee.web}" target="_blank" rel="noopener noreferrer">
          ${L(`community.webUrl`)}${q(`externalLink`,{size:18})}${e}
        </a>
      </div>
      <p class="disclaimer">${q(`info`,{size:20})}<span>${L(`community.note`)}</span></p>
    </section>`}var Jg={render(){let{name:e}=F(),t=vi(),n=Mr(),r=t.episodes.length+t.symptomLogs.length+t.intakes.length>0||!!t.sleep,i=t.sleep?[Up(t.sleep.minutes),t.sleep.quality?Rh(t.sleep.quality):``].filter(Boolean).join(` · `):``,a=`#/sleep?date=${k()}`,o=L(`today.nothingYet`);return vp(`today`,K`
      <header class="today-header">
        <h1 class="screen-title today-title" tabindex="-1">
          ${e?L(`today.greetingName`,{name:e}):L(`today.greeting`)}
        </h1>
        ${Cp()}
        <p class="today-date">${Fp()}</p>
      </header>

      ${n?Vg(n):``}

      <section class="card feeling" aria-labelledby="feeling-title">
        <h2 class="card__title" id="feeling-title">${L(`today.howAreYou`)}</h2>
        ${t.symptomLogs.length?Gg(t.symptomLogs):K`${Um({size:150})}<p class="muted">${L(`today.noEntries`)}</p>`}
        <div class="btn-row">
          ${X({label:L(`today.addSymptom`),iconName:`plus`,action:`addSymptom`,compact:!0})}
        </div>
      </section>

      ${n?``:_m()}

      <section class="section" aria-labelledby="overview-title">
        <h2 class="section-title" id="overview-title">${L(`today.overview`)}</h2>
        <div class="tiles tiles--grid">
          ${t.sleep?Hg(`bed`,L(`today.sleep`),i,{href:a}):Hg(`bed`,L(`today.sleep`),o,{empty:!0,add:{href:a,label:L(`sleep.add`)}})}
          ${Hg(`pill`,L(`today.meds`),t.intakes.length?R(`plural.entries`,t.intakes.length):o,{empty:!t.intakes.length,add:{href:`#/medication-intake`,label:L(`today.logIntake`)}})}
          ${Wg()}
        </div>
        ${r?Wh(t):K`<p class="empty">${L(`today.entriesEmpty`)}</p>`}
      </section>

      ${n?``:Kg()}

      ${qg()}`)},mount(e,t){if(!Mr())return null;let n=setInterval(()=>t.rerender(),3e4);return()=>clearInterval(n)},actions:{addSymptom(){ng(),o(`/log/symptoms`)},details(){o(wg(Mr()))},openBackup(){o(`/backup`)},async snoozeBackup(e,t){await Yu(e.closest(`.backup-card`)),Bi(14),t.rerender()},async endEpisode(e,t){let{id:n}=e.dataset;e.disabled=!0,await Yu(e.closest(`.episode-live`)),Fr(n),t.rerender(),Q(L(`episode.endedToast`),{actionLabel:L(`common.undo`),onAction:()=>{Rr(n),t.rerender()}})}}};function Yg(){return J({header:Y({back:`/today`}),body:K`<h1 class="screen-title" tabindex="-1">${L(`episode.title`)}</h1>
      <p class="screen-lead">${L(`episode.notFound`)}</p>`})}function Xg(e){return J({variant:`screen--center`,header:Y({back:`/today`}),body:K`
      <div class="episode-started">
        ${Np(`timer`,{large:!0})}
        <h1 class="screen-title" tabindex="-1">${L(`episode.started`)}</h1>
        <p class="big-time">
          <span class="big-time__label">${L(`episode.startedAt`)}</span>
          <time datetime="${e.startedAt}">${Ip(e.startedAt)}</time>
        </p>
        <p class="muted">${L(`episode.detailsLater`)}</p>
      </div>`,footer:K`
      ${X({label:L(`episode.addDetails`),action:`addDetails`,block:!0})}
      ${X({label:L(`episode.finishLater`),variant:`outline`,action:`finishLater`,block:!0})}
      <p class="mistake">
        <span>${L(`episode.mistake`)}</span>
        <button type="button" class="link-btn" data-action="cancelNew">${L(`episode.cancel`)}</button>
      </p>`})}function Zg(e){let t=yr(e.id),n=ur().filter(t=>t.episodeId===e.id);return K`
    ${t.length?K`<section class="section"><h2 class="section-title">${L(`episode.linkedSymptoms`)}</h2>${Wh({symptomLogs:t})}</section>`:``}
    ${n.length?K`<section class="section"><h2 class="section-title">${L(`episode.linkedIntakes`)}</h2>${Wh({intakes:n})}</section>`:``}`}function Qg(e){let t=!e.endedAt,n=xg(e),r=bg(e,{withTime:!1}).filter(e=>e.value);return J({header:Y({back:`/today`}),body:K`
      <div class="episode-head">
        <h1 class="screen-title" tabindex="-1">${L(`episode.title`)}</h1>
        ${t?jp(L(`episode.statusOngoing`),{live:!0}):jp(L(`episode.statusEnded`),{neutral:!0})}
      </div>
      <p class="screen-lead">${Fp(new Date(e.startedAt))}</p>
      <dl class="facts">
        <div class="fact">
          <dt>${L(`episode.startedAt`)}</dt>
          <dd>${Ip(e.startedAt)}</dd>
        </div>
        <div class="fact">
          <dt>${L(`episode.endedAt`)}</dt>
          <dd>${t?`—`:Ip(e.endedAt)}</dd>
        </div>
        <div class="fact">
          <dt>${L(`episode.duration`)}</dt>
          <dd>${Wp(e.startedAt,e.endedAt??new Date)}</dd>
        </div>
      </dl>
      ${n?K`<section class="section" aria-labelledby="details-title">
            <h2 class="section-title" id="details-title">${L(`episode.details`)}</h2>
            ${Sg(r)}
          </section>`:``}
      ${fm(k(e.startedAt))?K`<section class="section" aria-labelledby="context-title">
            <h2 class="section-title" id="context-title">${L(`plus.weather.episodeDay`)}</h2>
            ${fm(k(e.startedAt))}
          </section>`:``}
      ${Zg(e)}`,footer:K`
      ${t?X({label:L(`episode.end`),action:`end`,block:!0}):``}
      ${X({label:L(n?`episode.editDetails`:`episode.addDetails`),variant:t?`secondary`:`primary`,action:`addDetails`,block:!0})}
      ${t||n?``:X({label:L(`episode.saveLater`),variant:`secondary`,action:`saveLater`,block:!0})}
      ${X({label:L(`episode.delete`),variant:`danger`,action:`delete`,block:!0})}`})}var $g={render(e){let t=jr(e.params.id);return t?e.query.new===`1`&&!t.endedAt?Xg(t):Qg(t):Yg()},actions:{addDetails(e,t){o(wg(jr(t.params.id)),{replace:t.query.new===`1`})},saveLater(){o(`/today`,{replace:!0}),Q(L(`episode.savedLater`))},finishLater(){o(`/today`,{replace:!0})},cancelNew(e,t){let n=zr(t.params.id);o(`/today`,{replace:!0}),Q(L(`episode.cancelledToast`),{actionLabel:L(`common.undo`),onAction:()=>{Br(n),t.rerender()}})},end(e,t){let{id:n}=t.params;Fr(n),t.rerender(),Q(L(`episode.endedToast`),{actionLabel:L(`common.undo`),onAction:()=>{Rr(n),t.rerender()}})},async delete(e,t){if(!await Im({title:L(`episode.deleteTitle`),text:L(`episode.deleteText`),confirmLabel:L(`episode.delete`)}))return;let n=zr(t.params.id);c(`/today`),Q(L(`episode.deletedToast`),{actionLabel:L(`common.undo`),onAction:()=>{Br(n),t.rerender()}})}}};function e_(e){return K`
    <li>
      <a class="entry" href="#/treatment/${e.id}/intake" data-replace>
        <span class="entry__main">
          <span class="entry__title">${[e.name,e.dose].filter(Boolean).join(` · `)}</span>
          ${e.frequency?K`<span class="entry__meta">${e.frequency}</span>`:``}
        </span>
        ${q(`chevronRight`,{size:20})}
      </a>
    </li>`}function t_(e,t){let n=t.filter(t=>t.type===e);return n.length?K`
    <section class="section" aria-labelledby="pick-${e}">
      <h2 class="section-title" id="pick-${e}">${L(`treatment.${e}`)}</h2>
      <ul class="entries">${n.map(e_)}</ul>
    </section>`:``}var n_={render(){let e=rr();return J({header:Y({back:`/today`}),body:K`
        <h1 class="screen-title" tabindex="-1">${L(`quickIntake.title`)}</h1>
        ${e.length?K`<p class="screen-lead">${L(`quickIntake.lead`)}</p>${t_(`acute`,e)}${t_(`preventive`,e)}`:K`<p class="screen-lead">${L(`quickIntake.empty`)}</p>`}`,footer:X({label:L(`quickIntake.add`),iconName:`plus`,variant:e.length?`secondary`:`primary`,action:`add`,block:!0})})},actions:{add(){o(`/treatment/new`)}}};function r_(){return K`
    <div class="pin">
      <div class="pin__dots" id="pin-dots" role="img" aria-label="${L(`pin.progress`,{n:0,total:6})}">
        ${Array.from({length:6},()=>K`<span class="pin__dot"></span>`)}
      </div>
      <p class="pin__status" id="pin-status" role="status" aria-live="polite"></p>
      <div class="pinpad" role="group" aria-label="${L(`pin.keypad`)}">
        ${[1,2,3,4,5,6,7,8,9].map(e=>K`<button type="button" class="pinpad__key" data-action="pinDigit" data-digit="${e}">${e}</button>`)}
        <span></span>
        <button type="button" class="pinpad__key" data-action="pinDigit" data-digit="0">0</button>
        <button type="button" class="pinpad__key pinpad__key--icon" data-action="pinBackspace" aria-label="${L(`pin.delete`)}">
          ${q(`delete`,{size:26})}
        </button>
      </div>
    </div>`}function i_({onComplete:e}){let t=``,n=!1;function r(){let e=document.getElementById(`pin-dots`);e&&([...e.children].forEach((e,n)=>e.classList.toggle(`is-filled`,n<t.length)),e.setAttribute(`aria-label`,L(`pin.progress`,{n:t.length,total:6})))}let i={async digit(a){if(!(n||t.length>=6)&&(t+=a,r(),t.length===6)){let a=t;n=!0,i.setDisabled(!0);try{await e(a)}finally{n=!1,t=``,r(),i.setDisabled(!1)}}},backspace(){n||(t=t.slice(0,-1),r())},status(e,{error:t=!1}={}){let n=document.getElementById(`pin-status`);n&&(n.textContent=e??``,n.classList.toggle(`pin__status--error`,t))},setDisabled(e){document.querySelectorAll(`.pinpad__key`).forEach(t=>{t.disabled=e})},listenToKeyboard(){let e=e=>{/^[0-9]$/.test(e.key)?i.digit(e.key):e.key===`Backspace`&&i.backspace()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)}};return i}function a_(e,t){let n=Math.ceil((e-Date.now())/1e3);return n<=120?L(`pin.blockedSeconds`,{n:Math.max(n,1)}):L(`pin.blocked`,{time:t(e)})}async function o_(e){e.open&&(await new Promise(t=>{e.addEventListener(`close`,t,{once:!0}),setTimeout(t,300)}),e.open&&e.close())}function s_(e){return e?.blockedUntil?a_(e.blockedUntil,Ip):e?.code===`device`||e?.code===`moved`?L(`pin.deviceError`):e?.code===`wrong`?L(`pin.wrong`):(console.error(`[pin] Overenie PIN-u sa nepodarilo`,e),L(`pin.unlockError`))}async function c_({text:e}={}){if(!Wt())return!0;let t=document.getElementById(`dialog`);return await o_(t),t.setAttribute(`aria-labelledby`,`dialog-title`),t.innerHTML=String(K`
    <h2 class="dialog__title" id="dialog-title">${L(`pinConfirm.title`)}</h2>
    ${e?K`<p class="dialog__text">${e}</p>`:``}
    ${r_()}
    <div class="dialog__actions">
      <button type="button" class="btn btn--ghost btn--block" data-pin-cancel>${L(`common.cancel`)}</button>
    </div>`),new Promise(e=>{let n=!1,r=!1,i=null,a=()=>{},o=ot(),s=r=>{n||(n=!0,clearInterval(i),a(),o(),t.removeEventListener(`click`,u),t.removeEventListener(`close`,d),t.open&&t.close(),e(r))},c=i_({onComplete:async e=>{c.status(L(`pin.checking`));try{await Cn(e)}catch(e){c.status(s_(e),{error:!0});return}s(!0)}}),l=async()=>{await Qt();let e=Yt(),t=e>Date.now();t?(c.setDisabled(!0),c.status(a_(e,Ip),{error:!0})):r&&(c.setDisabled(!1),c.status(``)),r=t};function u(e){let t=e.target.closest(`[data-action]`);e.target.closest(`[data-pin-cancel]`)?s(!1):t?.dataset.action===`pinDigit`&&Yt()<=Date.now()?c.digit(t.dataset.digit):t?.dataset.action===`pinBackspace`&&c.backspace()}t.addEventListener(`click`,u);let d=()=>{t.open||s(!1)};t.addEventListener(`close`,d),t.returnValue=``,t.showModal(),Qu(t),a=c.listenToKeyboard(),l(),i=setInterval(l,1e3)})}async function l_(){return await c_({text:L(`pinConfirm.export`)})?pd(()=>ft(`${k()}.json`,JSON.stringify(gi(),null,2)),`share`):!1}async function u_({title:e,text:t,confirmLabel:n,offerBackup:r=!0}){let i=await Fm({title:e,text:[t,I()&&!F().plus.simulated?L(`privacy.plusNotCancelled`,{store:aa()}):``],choices:[{value:`erase`,label:n},...r?[{value:`backup`,label:L(`privacy.backupFirst`),variant:`outline`}]:[]]});return i===`backup`&&o(`/backup`),i!==`erase`||!await c_({text:L(`pinConfirm.erase`)})?!1:(Nm(),pt(),gf(),Vi(),Vu(),o(`/start/language`,{replace:!0}),!0)}function d_(e=navigator.userAgent){let t=(e.match(/\(([^)]*)\)/)?.[1]??``).split(`;`).map(e=>e.trim()).filter(Boolean),n=t.findIndex(e=>/^Android\b/.test(e));if(n>=0){let e=(t[n+1]??``).replace(/\s*Build\/.*$/,``);return{system:t[n],device:e&&e!==`wv`&&e!==`K`?e:``}}let r=e.match(/(iPhone|iPad)[^)]*?OS ([\d_]+)/);return r?{system:`iOS ${r[2].replace(/_/g,`.`)}`,device:r[1]}:{system:t[0]??``,device:``}}async function f_(){let e=await Ue().catch(()=>``),{system:t,device:n}=d_();return{version:e,system:t,device:n}}function p_({version:e,system:t,device:n}){let r=L(`app.name`),i=L(`bugReport.subject`,{app:r,version:e}),a=L(`bugReport.body`,{app:r,version:e,system:t||`–`,device:n||`–`}).replace(/\r?\n/g,`\r
`);return`mailto:${Te}?subject=${encodeURIComponent(i)}&body=${encodeURIComponent(a)}`}var m_=[0,1,5,15];function h_(e){let t=Wt();return K`
    <section class="profile-section" aria-labelledby="security-title">
      <h2 id="security-title">${L(`security.title`)}</h2>
      <div class="list">
        ${Ap({name:`appLock`,label:L(`security.pin`),hint:L(t?`security.pinOnHint`:`security.pinOffHint`),checked:t,iconName:`lock`})}
        ${t?K`
              <a class="list__row" href="#/security/pin?mode=change">
                ${q(`keyRound`)}<span class="list__label">${L(`security.changePin`)}</span>${q(`chevronRight`,{size:20})}
              </a>
              <div class="list__field">
                <label class="field__label" for="f-autoLock">${L(`security.autoLock`)}</label>
                <select class="field__input" id="f-autoLock" name="autoLock">
                  ${m_.map(t=>K`<option value="${t}"${t===(e.autoLockMinutes??1)?K` selected`:``}>
                      ${L(`security.autoLockOptions.m${t}`)}
                    </option>`)}
                </select>
              </div>`:``}
        ${He()?``:K`<label class="list__row list__row--switch is-disabled" for="f-biometrics">
              ${q(`scanFace`)}
              <span class="list__text">
                <span class="list__label">${L(`security.biometrics`)}</span>
                <span class="list__hint" id="f-biometrics-hint">${L(`security.biometricsHint`)}</span>
              </span>
              <input class="switch" type="checkbox" role="switch" id="f-biometrics" disabled aria-describedby="f-biometrics-hint" />
            </label>`}
      </div>
      ${Tp(He())}
    </section>`}var g_={render(){let e=F();return vp(`profile`,K`
      <h1 class="screen-title" tabindex="-1">${L(`profile.title`)}</h1>

      <section class="profile-section" aria-labelledby="plus-title">
        <h2 id="plus-title">${L(`plus.name`)}</h2>
        <div class="list">
          <a class="list__row" href="#/plus">
            ${q(`sparkles`)}
            <span class="list__text">
              <span class="list__label">${L(I()?`profile.plusActive`:`profile.plusTry`)}</span>
              <span class="list__hint">${ti()?L(`plus.manage.trialUntil`,{date:zp(ti())}):L(`profile.plusHint`)}</span>
            </span>
            ${q(`chevronRight`,{size:20})}
          </a>
          ${Ap({name:`previewPlus`,label:L(`profile.previewPlus`),hint:L(`profile.previewPlusHint`),checked:I(),iconName:`lock`})}
        </div>
      </section>

      <section class="profile-section" aria-labelledby="me-title">
        <h2 id="me-title">${L(`profile.me`)}</h2>
        ${Z({label:L(`profile.name`),name:`name`,value:e.name,placeholder:L(`profile.namePlaceholder`),hint:L(`profile.nameHint`),autocomplete:`given-name`,maxlength:40})}
      </section>

      <section class="profile-section" aria-labelledby="lang-title">
        <h2 id="lang-title">${L(`profile.language`)}</h2>
        <label class="visually-hidden" for="f-language">${L(`profile.language`)}</label>
        <select class="field__input" id="f-language" name="language">
          ${ka.map(t=>K`<option value="${t}" lang="${t}"${t===e.language?K` selected`:``}>${Ia(t,`language.${t}`)}</option>`)}
        </select>
      </section>

      <section class="profile-section" aria-labelledby="tracking-title">
        <h2 id="tracking-title">${L(`profile.tracking`)}</h2>
        <div class="list">
          <a class="list__row" href="#/profile/condition">
            ${q(`activity`)}
            <span class="list__text">
              <span class="list__label">${L(`profile.condition`)}</span>
              <span class="list__hint">${e.condition?L(`condition.options.${e.condition}`):L(`profile.conditionNone`)}</span>
            </span>
            ${q(`chevronRight`,{size:20})}
          </a>
          ${Ap({name:`cycleTracking`,label:L(`profile.cycle`),checked:e.cycleTracking===!0,iconName:`calendar`})}
          ${Ap({name:`reminderEnabled`,label:L(`profile.reminders`),checked:e.reminder.enabled,iconName:`bell`})}
          ${e.reminder.enabled?K`<div class="list__field">
                ${Z({label:L(`profile.reminderTime`),name:`reminderTime`,type:`time`,value:e.reminder.time})}
              </div>`:``}
        </div>
      </section>

      <section class="profile-section" aria-labelledby="display-title">
        <h2 id="display-title">${L(`profile.display`)}</h2>
        <div class="list">
          <div class="list__field list__field--first">
            <span class="field__label" aria-hidden="true">${L(`profile.appearance`)}</span>
            ${Dp({name:`theme`,legend:L(`profile.appearance`),selected:e.theme??`system`,options:$u.map(e=>({value:e,label:L(`profile.themes.${e}`)}))})}
          </div>
        </div>
      </section>

      <section class="profile-section" aria-labelledby="integrations-title">
        <h2 id="integrations-title">${L(`profile.integrations`)}</h2>
        <div class="list">
          <a class="list__row" href="${I()?`#/plus/health`:`#/plus?from=health`}">
            ${q(`watch`)}
            <span class="list__text">
              <span class="list__label">${L(`profile.health`)}</span>
              <span class="list__hint">${L(sm(`profile.healthHint`))}</span>
            </span>
            ${I()?``:q(`lock`,{size:18,label:L(`plus.lockedLabel`)})}
            ${q(`chevronRight`,{size:20})}
          </a>
          <a class="list__row" href="${I()?`#/plus/weather`:`#/plus?from=weather`}">
            ${q(`gauge`)}
            <span class="list__text">
              <span class="list__label">${L(`plus.features.weather.title`)}</span>
              <span class="list__hint">${L(`profile.weatherHint`)}</span>
            </span>
            ${I()?``:q(`lock`,{size:18,label:L(`plus.lockedLabel`)})}
            ${q(`chevronRight`,{size:20})}
          </a>
        </div>
      </section>

      ${h_(e)}

      <section class="profile-section" aria-labelledby="privacy-title">
        <h2 id="privacy-title">${L(`profile.privacy`)}</h2>
        <div class="list">
          <div class="list__row">
            ${q(`smartphone`)}
            <span class="list__text">
              <span class="list__label">${L(`privacy.deviceOnly`)}</span>
              <span class="list__hint">${L(`privacy.deviceOnlyHint`)}</span>
            </span>
          </div>
          <a class="list__row" href="#/backup">
            ${q(`backup`)}
            <span class="list__text">
              <span class="list__label">${L(`backup.title`)}</span>
              <span class="list__hint">${e.backup.lastAt?L(`backup.lastAt`,{date:zp(e.backup.lastAt)}):L(`backup.profileHint`)}</span>
            </span>
            ${q(`chevronRight`,{size:20})}
          </a>
          <button type="button" class="list__row" data-action="exportData">
            ${q(`download`)}
            <span class="list__text">
              <span class="list__label">${L(`privacy.export`)}</span>
              <span class="list__hint">${L(`privacy.exportHint`)}</span>
            </span>
          </button>
          <a class="list__row" href="#/privacy-policy">
            ${q(`fileText`)}
            <span class="list__label">${L(`privacyPolicy.title`)}</span>
            ${q(`chevronRight`,{size:20})}
          </a>
          <a class="list__row" href="#/terms">
            ${q(`fileText`)}
            <span class="list__label">${L(`terms.title`)}</span>
            ${q(`chevronRight`,{size:20})}
          </a>
          <a class="list__row" href="#/about">
            ${q(`info`)}
            <span class="list__label">${L(`about.row`)}</span>
            ${q(`chevronRight`,{size:20})}
          </a>
          <div class="list__row list__row--stacked">
            ${q(`shield`)}
            <span class="list__text">
              <span class="list__label">${L(`privacy.consent`)}</span>
              ${e.consent?.healthDataAt?K`<span class="list__hint">${L(`privacy.consentGiven`,{date:zp(e.consent.healthDataAt)})}</span>`:``}
              <button type="button" class="link-btn list__action" data-action="withdrawConsent">${L(`privacy.withdraw`)}</button>
            </span>
          </div>
          <button type="button" class="list__row list__row--danger" data-action="deleteAll">
            ${q(`trash`)}
            <span class="list__label">${L(`profile.deleteAll`)}</span>
          </button>
        </div>
      </section>

      <section class="profile-section" aria-labelledby="help-title">
        <h2 id="help-title">${L(`profile.help`)}</h2>
        <div class="list">
          <button type="button" class="list__row" data-action="reportBug">
            ${q(`bug`)}
            <span class="list__text">
              <span class="list__label">${L(`profile.reportBug`)}</span>
              <span class="list__hint">${L(`profile.reportBugHint`)}</span>
            </span>
          </button>
        </div>
      </section>

      <div class="section">
        ${X({label:L(`profile.logout`),variant:`outline`,iconName:`logOut`,action:`logout`,block:!0})}
      </div>

      <p class="disclaimer">${q(`info`,{size:20})}<span>${L(`profile.disclaimer`)}</span></p>`,{header:Y({back:`/today`})})},async onChange(e,t){let{reminder:n}=F();switch(e.name){case`previewPlus`:Ea(e.checked),t.rerender();break;case`name`:er({name:e.value.trim(),nameSetAt:e.value.trim()?new Date().toISOString():null}),Q(L(`profile.saved`));break;case`language`:Ma(e.value),er({language:e.value}),Jt({language:e.value}),Mm(),t.rerender();break;case`theme`:er({theme:e.value}),Jt({theme:e.value}),nd(e.value);break;case`appLock`:o(`/security/pin?mode=${e.checked?`set`:`disable`}`);break;case`autoLock`:{let n=Number(e.value);if(n>(F().autoLockMinutes??1)&&!await c_({text:L(`pinConfirm.autoLock`)})){t.rerender();break}er({autoLockMinutes:n}),Q(L(`profile.saved`));break}case`cycleTracking`:er({cycleTracking:e.checked});break;case`reminderEnabled`:{let r=e.checked&&await Em();e.checked&&!r&&Q(L(`notifications.denied`)),er({reminder:{...n,enabled:r}}),km(),t.rerender(),r&&Ju(document.querySelector(`.list__field`));break}case`reminderTime`:e.value&&(er({reminder:{...n,time:e.value}}),km())}},actions:{async exportData(e,t){try{if(!await l_())return;Ri(),t.rerender(),Q(L(`privacy.exportDone`))}catch(e){if(md(e))return;console.error(`[profile] Export sa nepodaril`,e),Q(L(`privacy.exportFailed`))}},async logout(){Wt()?Dd():await Im({title:L(`profile.logoutNoPinTitle`),text:L(`profile.logoutNoPinText`),confirmLabel:L(`profile.logoutNoPinConfirm`)})&&o(`/security/pin?mode=set&logout=1`)},async reportBug(){let e=await f_();await Im({title:L(`bugReport.title`),text:[L(`bugReport.open`,{email:`support@vestibularnamigrena.sk`}),L(`bugReport.details`,{details:[e.version,e.system,e.device].filter(Boolean).join(`, `)}),L(`bugReport.health`)],confirmLabel:L(`bugReport.confirm`),cancelLabel:L(`common.close`)})&&(window.location.href=p_(e))},withdrawConsent(){return u_({title:L(`privacy.withdrawTitle`),text:L(`privacy.withdrawText`),confirmLabel:L(`privacy.withdrawConfirm`)})},deleteAll(){return u_({title:L(`profile.deleteAllTitle`),text:L(`profile.deleteAllText`),confirmLabel:L(`profile.deleteAllConfirm`)})}}},__=6,v_=`password.passwort.heslo.hesla.heslicko.tajne.secret.admin.login.welcome.vitajte.vitaj.letmein.iloveyou.milujem.miluju.laska.zlaticko.princezna.princess.monkey.dragon.football.futbal.hokej.sunshine.superman.batman.master.shadow.qwerty.qwertz.ahoj.hello.google.android.iphone.samsung.telefon.mobil.vestie.vestibularna.vestibular.migrena.migrene.migraine.zaloha.zalohy.backup.zaznamy.dennik`.split(`.`),y_=[`1234567890`,`abcdefghijklmnopqrstuvwxyz`,`qwertyuiop`,`qwertzuiop`,`asdfghjkl`,`yxcvbnm`,`zxcvbnm`],b_=[...y_,...y_.map(e=>[...e].reverse().join(``))],x_=e=>e.normalize(`NFD`).replace(/\p{M}/gu,``).toLowerCase();function S_(e){let t=``,n=0;for(;n<e.length;){let r=n;for(let t=n+3;t<=e.length;t+=1){let i=e.slice(n,t);if(b_.some(e=>e.includes(i)))r=t;else break}r>n?n=r:t+=e[n++]}return t}function C_(e){let t=x_(e);for(let e of v_)t=t.replaceAll(e,` `);return t=t.replace(/(19|20)\d\d/g,` `),t=t.replace(/[\s\p{P}\p{S}]+/gu,` `),t=t.split(` `).map(e=>S_(e).replace(/(.+?)\1+/g,`$1`)).join(``),t}function w_(e){return[...e].length<12?`tooShort`:new Set(x_(e)).size<5||[...C_(e)].length<__?`weak`:null}var T_=null;id(()=>{T_=null});function E_(){let{lastAt:e,remind:t}=F().backup;return J({header:Y({back:`/profile`}),form:!0,body:K`
      <h1 class="screen-title" tabindex="-1">${L(`backup.title`)}</h1>
      <p class="screen-lead">${L(`backup.lead`)}</p>
      <p class="backup-status">
        ${q(e?`check`:`info`,{size:20})}
        <span>${e?L(`backup.lastAt`,{date:zp(e)}):L(`backup.never`)}</span>
      </p>

      <section class="section" aria-labelledby="create-title">
        <h2 class="section-title" id="create-title">${L(`backup.createTitle`)}</h2>
        ${Z({label:L(`backup.password`),name:`password`,type:`password`,autocomplete:`new-password`,hint:L(`backup.passwordHint`,{n:12})})}
        ${Z({label:L(`backup.passwordRepeat`),name:`passwordRepeat`,type:`password`,autocomplete:`new-password`})}
        <p class="info-note">${q(`info`,{size:20})}<span>${L(`backup.passwordWarning`)}</span></p>
        <p class="info-note">${q(`shield`,{size:20})}<span>${L(`backup.cloudWarning`)}</span></p>
        <div class="section-sm">${X({label:L(`backup.create`),iconName:`fileLock`,type:`submit`,block:!0,id:`backup-create`})}</div>
      </section>

      <section class="section" aria-labelledby="restore-title">
        <h2 class="section-title" id="restore-title">${L(`backup.restoreTitle`)}</h2>
        <div class="list">
          <button type="button" class="list__row" data-action="pickBackup">
            ${q(`upload`)}
            <span class="list__text">
              <span class="list__label">${L(`backup.restore`)}</span>
              <span class="list__hint">${L(`backup.restoreHint`)}</span>
            </span>
          </button>
        </div>
      </section>

      <section class="section" aria-labelledby="remind-title">
        <h2 class="section-title" id="remind-title">${L(`backup.reminderTitle`)}</h2>
        <div class="list">${Ap({name:`remind`,label:L(`backup.reminder`),hint:L(`backup.reminderHint`),checked:t,iconName:`bell`})}</div>
      </section>

      <p class="disclaimer">${q(`shield`,{size:20})}<span>${L(`backup.privacy`)}</span></p>`})}function D_(){return J({header:Y({backAction:`cancelRestore`}),form:!0,body:K`
      <h1 class="screen-title" tabindex="-1">${L(`backup.restoreTitle`)}</h1>
      <p class="screen-lead">${T_.createdAt?L(`backup.restoreLeadDate`,{date:zp(T_.createdAt)}):L(`backup.restoreLead`)}</p>
      ${Z({label:L(`backup.password`),name:`restorePassword`,type:`password`,autocomplete:`current-password`})}
      <p class="info-note">${q(`info`,{size:20})}<span>${L(`privacy.importText`)}</span></p>`,footer:K`
      ${X({label:L(`backup.restoreSubmit`),iconName:`upload`,type:`submit`,block:!0,id:`backup-restore`})}
      ${X({label:L(`common.cancel`),variant:`ghost`,action:`cancelRestore`,block:!0})}`})}function O_(e){try{Li(e)}catch(e){console.error(`[backup] Zálohu sa nepodarilo obnoviť`,e),Q(L(`backup.errors.invalidFile`));return}T_=null,Mm(),Q(L(`privacy.importDone`)),o(`/today`,{replace:!0})}async function k_(e,t){let n=new FormData(e),r=String(n.get(`password`)??``),i=w_(r);if(i){Op(e,`password`,L(`backup.errors.${i}`,{n:12}));return}if(r!==String(n.get(`passwordRepeat`)??``)){Op(e,`passwordRepeat`,L(`backup.errors.mismatch`));return}if(!await c_({text:L(`pinConfirm.backup`)}))return;let a=e.querySelector(`#backup-create`);a.disabled=!0,Q(L(`backup.creating`));try{let e=await Yh(r);if(!await pd(()=>ft(`${L(`backup.fileName`)}-${k()}.json`,e),`share`)){a.disabled=!1;return}Ri(),t.rerender(),Q(L(`backup.created`))}catch(e){if(md(e))return;console.error(`[backup] Zálohu sa nepodarilo vytvoriť`,e),a.disabled=!1,Q(L(`backup.failed`))}}async function A_(e){let t=String(new FormData(e).get(`restorePassword`)??``);if(!t){Op(e,`restorePassword`,L(`backup.errors.passwordRequired`));return}let n=e.querySelector(`#backup-restore`);n.disabled=!0;let r=null;try{r=await Qh(T_.backup,t)}catch(e){console.error(`[backup] Zálohu sa nepodarilo odomknúť`,e)}finally{n.disabled=!1}!r||r===`newer`?Op(e,`restorePassword`,L(r?`backup.errors.newerVersion`:`backup.errors.wrongPassword`)):await Im({title:L(`privacy.importTitle`),text:L(`privacy.importText`),confirmLabel:L(`privacy.importConfirm`)})&&O_(r)}var j_={render(e){return e.query.restore||(T_=null),T_?D_():E_()},onSubmit(e,t){return T_?A_(e):k_(e,t)},onChange(e){e.name===`remind`&&zi(e.checked)},actions:{async pickBackup(e,t){if(!await c_({text:L(`pinConfirm.restore`)}))return;let n=null;try{let e=await pd(()=>mt(`application/json,.json`),`picker`);if(!e)return;if(e.size>20971520){Q(L(`backup.errors.tooLarge`));return}n=Zh(await e.text())}catch(e){if(md(e))return;console.error(`[backup] Súbor zálohy sa nepodarilo prečítať`,e)}!n||n.kind===`newer`?Q(L(n?`backup.errors.newerVersion`:`backup.errors.invalidFile`)):n.kind===`plain`?await Im({title:L(`privacy.importTitle`),text:L(`privacy.importText`),confirmLabel:L(`privacy.importConfirm`)})&&O_(n.records):(T_=n,s(`/backup?restore=1`),t.rerender(),document.getElementById(`f-restorePassword`)?.focus())},cancelRestore(e,t){T_=null,s(`/backup`),t.rerender()}}},M_=`/log/symptoms`;function N_(){let e=rg().symptoms.length,t=document.getElementById(`log-continue`);t.disabled=e===0,t.querySelector(`span`).textContent=e?L(`log.continueCount`,{n:e}):L(`common.continue`)}var P_={render(){let e=rg(),{step:t,total:n}=og(M_),r=e.symptoms.map(e=>e.key),i=r.length;return J({header:Y({back:`/today`,step:t,total:n}),body:K`
        <h1 class="screen-title" tabindex="-1">${L(`log.symptomsTitle`)}</h1>
        <p class="screen-lead">${L(`log.symptomsLead`)}</p>

        <div class="search">
          ${q(`search`,{size:20})}
          <input class="field__input search__input" type="search" id="symptom-search" autocomplete="off"
            placeholder="${L(`log.search`)}" aria-label="${L(`log.search`)}" />
        </div>

        ${hg({name:`symptom`,legend:L(`log.symptomsTitle`),items:pg(),selected:r,search:!0})}
        <p class="empty" id="sym-empty" hidden>${L(`log.noMatch`)}</p>

        <form class="custom-add" data-form="custom">
          <label class="field__label" for="custom-symptom">${L(`log.custom`)}</label>
          <div class="custom-add__row">
            <input class="field__input" id="custom-symptom" name="custom" maxlength="40" autocomplete="off"
              placeholder="${L(`log.customPlaceholder`)}" />
            <button type="submit" class="btn btn--secondary btn--compact">${q(`plus`,{size:20})}<span>${L(`log.customAdd`)}</span></button>
          </div>
        </form>`,footer:X({label:i?L(`log.continueCount`,{n:i}):L(`common.continue`),action:`next`,id:`log-continue`,disabled:i===0,block:!0})})},onInput(e){if(e.id!==`symptom-search`)return;let t=fg(e.value.trim()),n=0;for(let e of document.querySelectorAll(`.sym-cell`)){let r=!t||e.dataset.search.includes(t);e.hidden=!r,r&&(n+=1)}document.getElementById(`sym-empty`).hidden=n>0},onChange(e){if(e.name!==`symptom`)return;let t=rg();e.checked?t.symptoms.push({key:e.value,intensity:null,pending:!0}):t.symptoms=t.symptoms.filter(t=>t.key!==e.value),N_()},onSubmit(e,t){if(e.dataset.form!==`custom`)return;let n=Er(e.elements.custom.value);if(!n)return;let r=rg();r.symptoms.some(e=>e.key===n.key)||r.symptoms.push({key:n.key,intensity:null,pending:!0}),t.rerender(),document.getElementById(`custom-symptom`).value=``},actions:{...gg,next(){rg().symptoms.length&&o(og(M_).next,{replace:!0})}}},F_=`/log/intensity`,I_={render(){let{symptoms:e}=rg(),{step:t,total:n}=og(F_);return J({header:Y({backAction:`prevStep`,step:t,total:n}),body:K`
        <h1 class="screen-title" tabindex="-1">${L(`log.intensityTitle`)}</h1>
        <p class="screen-lead">${L(`log.intensityLead`)}</p>
        <div class="intensity-list">
          ${e.map((e,t)=>ug({index:t,label:Dh(e.key),value:sg(e),iconName:Oh(e.key)}))}
        </div>`,footer:K`
        ${X({label:L(`common.continue`),action:`next`,block:!0})}
        ${X({label:L(`common.skip`),variant:`ghost`,action:`skip`,block:!0})}`})},onInput(e){if(e.type!==`range`)return;let t=Number(e.dataset.index);cg(rg().symptoms[t],Number(e.value)),dg(t,Number(e.value))},onChange(e){this.onInput(e)},actions:{clear(e){let t=Number(e.dataset.index);cg(rg().symptoms[t],null),dg(t,null),document.querySelector(`[data-action="restore"][data-index="${t}"]`).focus()},restore(e){let t=Number(e.dataset.index);cg(rg().symptoms[t],5),dg(t,5),document.getElementById(`int-${t}`).focus()},next(){rg().symptoms.forEach(lg),o(og(F_).next,{replace:!0})},skip(){for(let e of rg().symptoms)cg(e,null);o(og(F_).next,{replace:!0})},prevStep(){o(og(F_).prev,{replace:!0})}}},L_=`/log/details`;function R_(e){return e.episodeId?jr(e.episodeId):Nn(e.date)?Mr():null}function z_(e){return Nn(A(e.date))?L(`log.whenToday`,{time:e.time}):L(`log.whenOn`,{date:Fp(A(e.date)),time:e.time})}var B_={render(){let e=rg(),{step:t,total:n}=og(L_),r=R_(e);return J({header:Y({backAction:`prevStep`,step:t,total:n}),body:K`
        <h1 class="screen-title" tabindex="-1">${L(`log.detailsTitle`)}</h1>
        <p class="screen-lead">${L(`log.detailsLead`)}</p>
        <div class="step-options">
          ${Ep({name:`duration`,legend:L(`log.detailsTitle`),options:ph.map(e=>({value:e,label:jh(e)})),selected:e.duration})}
        </div>

        <fieldset class="form-section">
          <legend class="section-title">${L(`log.when`)}</legend>
          <!-- Čas je predvyplnený (teraz alebo deň z kalendára); polia sa ukážu až na požiadanie -->
          <div class="when-summary"${e.editTime?K` hidden`:``}>
            <span>${z_(e)}</span>
            <button type="button" class="link-btn" data-action="changeTime" aria-controls="when-fields">${L(`log.changeTime`)}</button>
          </div>
          <div class="field-row" id="when-fields"${e.editTime?``:K` hidden`}>
            <div class="field">
              <label class="field__label" for="f-date">${L(`log.date`)}</label>
              <input class="field__input" type="date" id="f-date" name="date" value="${e.date}" max="${k()}" required />
            </div>
            <div class="field">
              <label class="field__label" for="f-time">${L(`log.time`)}</label>
              <input class="field__input" type="time" id="f-time" name="time" value="${e.time}" required />
            </div>
          </div>
          ${r?Ep({name:`linkEpisode`,type:`checkbox`,legend:L(`log.linkEpisode`),options:[{value:`yes`,label:`${L(`log.linkEpisode`)} (${L(`episode.since`,{time:Ip(r.startedAt)})})`}],selected:e.linkEpisode?`yes`:null}):``}
        </fieldset>

        <div class="form-section">
          ${Z({label:L(`log.note`),name:`note`,value:e.note,multiline:!0,optional:!0})}
        </div>`,footer:X({label:L(`log.save`),action:`save`,iconName:`check`,block:!0})})},onChange(e){let t=rg();e.name===`duration`&&(t.duration=e.value),e.name===`date`&&e.value&&(t.date=e.value),e.name===`time`&&e.value&&(t.time=e.value),e.name===`linkEpisode`&&(t.linkEpisode=e.checked)},onInput(e){e.name===`note`&&(rg().note=e.value)},actions:{changeTime(){rg().editTime=!0,document.querySelector(`.when-summary`).hidden=!0,document.getElementById(`when-fields`).hidden=!1,document.getElementById(`f-date`).focus()},save(){let e=rg(),t=R_(e);br({id:e.id,occurredAt:jn(e.date,e.time),symptoms:e.symptoms,vertigoType:e.vertigoType,duration:e.duration,note:e.note,episodeId:t&&e.linkEpisode?t.id:null}),ig(),c(`/today`),Q(L(`log.saved`))},prevStep(){o(og(L_).prev,{replace:!0})}}};function V_(e){return K`
    <ul class="sym-rows">
      ${e.symptoms.map(e=>K`
          <li class="sym-row">
            <span class="icon-badge">${q(Oh(e.key),{size:22})}</span>
            <span class="sym-row__label">${Dh(e.key)}</span>
            <span class="sym-row__value ${e.intensity==null?`muted`:``}">${kh(e.intensity)}</span>
          </li>`)}
    </ul>`}var H_={render(e){let t=vr(e.params.id);if(!t)return J({header:Y({back:`/today`}),body:K`<h1 class="screen-title" tabindex="-1">${L(`symptomLog.title`)}</h1>
          <p class="screen-lead">${L(`symptomLog.notFound`)}</p>`});let n=t.episodeId?jr(t.episodeId):null;return J({header:Y({back:`/today`}),body:K`
        <h1 class="screen-title" tabindex="-1">${L(`symptomLog.title`)}</h1>
        <p class="screen-lead">${Fp(new Date(t.occurredAt))} · ${Ip(t.occurredAt)}</p>
        ${V_(t)}
        <dl class="facts">
          ${t.duration?K`<div class="fact"><dt>${L(`symptomLog.duration`)}</dt><dd>${jh(t.duration)}</dd></div>`:``}
          ${n?K`<div class="fact"><dt>${L(`symptomLog.episode`)}</dt>
                <dd><a href="#/episode/${n.id}">${L(`episode.since`,{time:Ip(n.startedAt)})}</a></dd></div>`:``}
        </dl>
        ${t.note?K`<h2 class="section-title section">${L(`symptomLog.note`)}</h2><p class="note-text">${t.note}</p>`:``}`,footer:K`
        ${X({label:L(`symptomLog.edit`),variant:`secondary`,iconName:`pencil`,action:`edit`,block:!0})}
        ${X({label:L(`symptomLog.delete`),variant:`danger`,action:`delete`,block:!0})}`})},actions:{edit(e,t){ng({logId:t.params.id}),o(`/log/symptoms`)},async delete(e,t){if(!await Im({title:L(`symptomLog.deleteTitle`),text:L(`symptomLog.deleteText`),confirmLabel:L(`symptomLog.delete`)}))return;let n=xr(t.params.id);c(`/today`),Q(L(`symptomLog.deletedToast`),{actionLabel:L(`common.undo`),onAction:()=>{Sr(n),t.rerender()}})}}};function U_(e){let t=ur(e.id)[0];return K`
    <li>
      <a class="entry" href="#/treatment/${e.id}">
        <span class="entry__main">
          <span class="entry__title">${[e.name,e.dose].filter(Boolean).join(` · `)}</span>
          <span class="entry__meta">
            ${[e.frequency,t?L(`treatment.lastTaken`,{when:Lp(t.takenAt)}):L(`treatment.neverTaken`)].filter(Boolean).join(` · `)}
          </span>
        </span>
        ${q(`chevronRight`,{size:20})}
      </a>
    </li>`}function W_(e,t){let n=t.filter(t=>t.type===e);return K`
    <section class="section" aria-labelledby="group-${e}">
      <h2 class="section-title" id="group-${e}">${L(`treatment.${e}`)}</h2>
      ${n.length?K`<ul class="entries">${n.map(U_)}</ul>`:K`<p class="empty">${L(`treatment.noneOfType`)}</p>`}
    </section>`}var G_={render(){let e=rr();return vp(`treatment`,K`
        ${wp(L(`treatment.title`))}
        <p class="screen-lead">${L(`treatment.lead`)}</p>
        ${e.length?K`<p class="treatment-hint">${L(`treatment.hint`)}</p>`:``}
        ${e.length?K`${W_(`preventive`,e)}${W_(`acute`,e)}`:K`<p class="empty section">${L(`treatment.empty`)}</p>`}
        <div class="section">
          ${X({label:L(`treatment.add`),iconName:`plus`,variant:e.length?`secondary`:`primary`,action:`add`,block:!0})}
        </div>
        <p class="disclaimer">${q(`info`,{size:20})}<span>${L(`treatment.disclaimer`)}</span></p>`)},actions:{add(){o(`/treatment/new`)}}},K_=20,q_=(e,t)=>t?K`<div class="fact"><dt>${e}</dt><dd>${t}</dd></div>`:``;function J_(e){let t=[e.dose,e.effect?Mh(e.effect):L(`treatment.effectMissing`),e.episodeId?L(`treatment.inEpisode`):``].filter(Boolean);return K`
    <li>
      <a class="entry" href="#/intake/${e.id}">
        <span class="entry__main">
          <span class="entry__title">${Rp(e.takenAt)}</span>
          <span class="entry__meta">${t.join(` · `)}</span>
        </span>
        ${q(`chevronRight`,{size:20})}
      </a>
    </li>`}var Y_={render(e){let t=ir(e.params.id);if(!t)return J({header:Y({back:`/treatment`}),body:K`<h1 class="screen-title" tabindex="-1">${L(`treatment.title`)}</h1>
          <p class="screen-lead">${L(`treatment.notFound`)}</p>`});let n=ur(t.id),r=e.query.all===`1`,i=Sh.map(e=>({key:e,count:n.filter(t=>t.effect===e).length})).filter(e=>e.count);return J({header:Y({back:`/treatment`}),body:K`
        <div class="episode-head">
          <h1 class="screen-title" tabindex="-1">${t.name}</h1>
          ${jp(L(`medications.types.${t.type}`),{neutral:!0})}
        </div>
        <dl class="facts">
          ${q_(L(`treatment.dose`),t.dose)}
          ${q_(L(`treatment.frequency`),t.frequency)}
          ${q_(L(`treatment.taken`),R(`plural.times`,n.length))}
        </dl>
        ${t.note?K`<p class="note-text section-sm">${t.note}</p>`:``}

        ${i.length?K`<section class="section" aria-labelledby="effect-title">
              <h2 class="section-title" id="effect-title">${L(`treatment.effectSummary`)}</h2>
              <ul class="sym-chips sym-chips--start">
                ${i.map(e=>K`<li class="sym-chip">${Mh(e.key)} <strong>${R(`plural.times`,e.count)}</strong></li>`)}
              </ul>
            </section>`:``}

        <section class="section" aria-labelledby="history-title">
          <h2 class="section-title" id="history-title">${L(`treatment.history`)}</h2>
          ${n.length?K`<ul class="entries">${(r?n:n.slice(0,K_)).map(J_)}</ul>
                ${!r&&n.length>K_?K`<button type="button" class="link-btn section-sm" id="show-all" data-action="showAll">
                      ${L(`treatment.showAll`,{n:n.length})}
                    </button>`:``}`:K`<p class="empty">${L(`treatment.historyEmpty`)}</p>`}
        </section>

        <div class="list section">
          <a class="list__row" href="#/treatment/${t.id}/edit">
            ${q(`pencil`)}<span class="list__label">${L(`treatment.edit`)}</span>${q(`chevronRight`,{size:20})}
          </a>
          <button type="button" class="list__row list__row--danger" data-action="delete">
            ${q(`trash`)}<span class="list__label">${L(`treatment.delete`)}</span>
          </button>
        </div>
        <p class="disclaimer">${q(`info`,{size:20})}<span>${L(`treatment.disclaimer`)}</span></p>`,footer:X({label:L(`treatment.logIntake`),iconName:`plus`,action:`logIntake`,block:!0})})},actions:{showAll(e,t){s(`/treatment/${t.params.id}?all=1`),t.rerender()},logIntake(e,t){o(`/treatment/${t.params.id}/intake`)},async delete(e,t){if(!await Im({title:L(`treatment.deleteTitle`),text:L(`treatment.deleteText`),confirmLabel:L(`treatment.delete`)}))return;let n=cr(t.params.id);c(`/treatment`),Q(L(`treatment.deletedToast`),{actionLabel:L(`common.undo`),onAction:()=>{lr(n),t.rerender()}})}}};function X_(e,t){if(t===`edit`){let t=dr(e.params.id);return{intake:t,medication:t?ir(t.medicationId):null}}return{intake:null,medication:ir(e.params.id)}}function Z_({mode:e}){return{render(t){let{intake:n,medication:r}=X_(t,e),i=r?`/treatment/${r.id}`:`/treatment`;if(!r||e===`edit`&&!n)return J({header:Y({back:i}),body:K`<h1 class="screen-title" tabindex="-1">${L(`intake.title`)}</h1>
            <p class="screen-lead">${L(`intake.notFound`)}</p>`});let a=n?new Date(n.takenAt):new Date,o=n?k(a):t.query.date??k(a);return J({form:!0,header:Y({back:i}),body:K`
          <h1 class="screen-title" tabindex="-1">${L(n?`intake.editTitle`:`intake.title`)}</h1>
          <p class="screen-lead">${[r.name,r.dose].filter(Boolean).join(` · `)}</p>
          <div class="form-stack">
            <div class="field-row">
              ${Z({label:L(`intake.date`),name:`date`,type:`date`,value:o})}
              ${Z({label:L(`intake.time`),name:`time`,type:`time`,value:An(a)})}
            </div>
            ${Z({label:L(`intake.dose`),name:`dose`,value:n?.dose??r.dose,optional:!0})}
            <fieldset class="form-section form-section--tight">
              <legend class="field__label">${L(`intake.effect`)}</legend>
              <p class="field__hint">${L(`intake.effectHint`)}</p>
              ${Ep({name:`effect`,legend:L(`intake.effect`),options:Sh.map(e=>({value:e,label:Mh(e)})),selected:n?.effect})}
            </fieldset>
            ${Z({label:L(`intake.note`),name:`note`,value:n?.note??``,multiline:!0,optional:!0})}
          </div>`,footer:K`
          ${X({label:L(`intake.save`),type:`submit`,iconName:`check`,block:!0})}
          ${n?X({label:L(`intake.delete`),variant:`danger`,action:`delete`,block:!0}):``}`})},onSubmit(t,n){let{intake:r,medication:i}=X_(n,e);if(!i)return;let a=new FormData(t),o=String(a.get(`date`)||k()),s={medicationId:i.id,takenAt:jn(o,String(a.get(`time`)||An())),dose:String(a.get(`dose`)??``),effect:a.get(`effect`),note:String(a.get(`note`)??``)};r?hr(r.id,s):mr(s),Q(L(`intake.saved`)),c(`/treatment/${i.id}`)},actions:{async delete(t,n){let{intake:r,medication:i}=X_(n,e);if(!await Im({title:L(`intake.deleteTitle`),text:L(`intake.deleteText`),confirmLabel:L(`intake.delete`)}))return;let a=gr(r.id);c(`/treatment/${i.id}`),Q(L(`intake.deletedToast`),{actionLabel:L(`common.undo`),onAction:()=>{_r(a),n.rerender()}})}}}}function Q_(e){let t=_i(e);return{entries:t,count:t.symptomLogs.length+t.episodes.length,episode:t.episodes.length>0,symptoms:t.symptomLogs.length>0,period:t.period}}function $_(){let e=new Date(2024,0,1),t=new Intl.DateTimeFormat(Na(),{weekday:`short`});return Array.from({length:7},(n,r)=>{let i=t.format(j(e,r)).replace(`.`,``);return i.charAt(0).toLocaleUpperCase(Na())+i.slice(1)})}function ev(e,t,{isToday:n,isSelected:r}){let i=[Fp(A(e))];return n&&i.push(L(`calendar.today`)),t.episode&&i.push(L(`calendar.summaryEpisode`)),t.count&&i.push(L(`calendar.summaryEntries`,{n:t.count})),t.period&&i.push(L(`calendar.summaryPeriod`)),!t.count&&!t.period&&i.push(L(`calendar.summaryNone`)),r&&i.push(L(`calendar.selected`)),i.join(`, `)}function tv(e,{inMonth:t,selectedKey:n,todayKey:r,cycleOn:i}){let a=Q_(e),o=e===r,s=e===n;return K`
    <button type="button" class="${[`cal-day`,t?``:`cal-day--outside`,a.episode?`cal-day--episode`:``,o?`cal-day--today`:``,s?`cal-day--selected`:``].filter(Boolean).join(` `)}" id="day-${e}" data-action="selectDay" data-day="${e}"
      aria-label="${ev(e,a,{isToday:o,isSelected:s})}"${s?K` aria-pressed="true"`:K` aria-pressed="false"`}>
      <span class="cal-day__num" aria-hidden="true">${Number(e.slice(8))}</span>
      <span class="cal-day__marks" aria-hidden="true">${a.symptoms?K`<span class="cal-dot"></span>`:``}</span>
      ${i&&a.period?K`<span class="cal-period" aria-hidden="true"></span>`:``}
    </button>`}function nv(e,t,n){let r=Fn(e),i=(r.getDay()+6)%7,a=j(r,-i),o=k(),s=Math.ceil((i+new Date(r.getFullYear(),r.getMonth()+1,0).getDate())/7),c=Array.from({length:s*7},(e,t)=>k(j(a,t)));return K`
    <div class="cal">
      <div class="cal-weekdays" aria-hidden="true">${$_().map(e=>K`<span>${e}</span>`)}</div>
      <div class="cal-grid">
        ${c.map(r=>tv(r,{inMonth:r.startsWith(e),selectedKey:t,todayKey:o,cycleOn:n}))}
      </div>
    </div>`}function rv(e,t){let{entries:n,count:r}=Q_(e),i=r+n.intakes.length>0||!!n.sleep,a=e>k();return K`
    <section class="section cal-detail" aria-labelledby="day-title">
      <h2 class="section-title" id="day-title">${Fp(A(e))}</h2>
      ${fm(e)}
      ${i?Wh(n):K`<p class="empty">${L(`calendar.dayEmpty`)}</p>`}
      ${t?K`<div class="list cal-period-toggle">
            <label class="list__row list__row--switch" for="f-period">
              ${q(`droplet`)}
              <span class="list__label">${L(`calendar.periodMark`)}</span>
              <input class="switch" type="checkbox" role="switch" id="f-period" name="period" data-day="${e}"${n.period?K` checked`:``} />
            </label>
          </div>`:``}
      ${a?``:K`<div class="cal-detail__actions">
            ${X({label:L(`calendar.addSymptom`),iconName:`plus`,variant:`secondary`,action:`addSymptom`,data:{day:e},block:!0})}
            ${n.sleep?``:X({label:L(`sleep.add`),iconName:`bed`,variant:`secondary`,action:`addSleep`,data:{day:e},block:!0})}
          </div>`}
    </section>`}var iv={render(e){let t=k(),n=e.query.day??t,r=e.query.month??n.slice(0,7),i=F().cycleTracking===!0,a=r===Pn();return vp(`calendar`,K`
        ${wp(L(`calendar.title`))}
        <div class="cal-head">
          <button type="button" class="icon-btn" id="cal-prev" data-action="month" data-month="${In(r,-1)}" aria-label="${L(`calendar.prev`)}">
            ${q(`chevronLeft`)}
          </button>
          <h2 class="cal-head__title" aria-live="polite">${Bp(Fn(r))}</h2>
          <button type="button" class="icon-btn" id="cal-next" data-action="month" data-month="${In(r,1)}" aria-label="${L(`calendar.next`)}">
            ${q(`chevronRight`)}
          </button>
        </div>
        ${a?``:K`<button type="button" class="link-btn cal-today-link" data-action="goToday">${L(`calendar.backToday`)}</button>`}
        ${nv(r,n,i)}
        <ul class="cal-legend" aria-label="${L(`calendar.legend`)}">
          <li><span class="cal-legend__mark cal-legend__mark--episode" aria-hidden="true"></span>${L(`calendar.legendEpisode`)}</li>
          <li><span class="cal-legend__mark" aria-hidden="true"><span class="cal-dot"></span></span>${L(`calendar.legendSymptoms`)}</li>
          ${i?K`<li><span class="cal-legend__mark" aria-hidden="true"><span class="cal-period cal-period--legend"></span></span>${L(`calendar.legendPeriod`)}</li>`:``}
        </ul>
        ${rv(n,i)}`)},onChange(e,t){e.name===`period`&&(Hr(e.dataset.day),t.rerender())},actions:{month(e,t){let n=t.query.day;s(`/calendar?month=${e.dataset.month}${n?`&day=${n}`:``}`),t.rerender()},goToday(e,t){s(`/calendar`),t.rerender(),document.getElementById(`day-${k()}`)?.focus()},selectDay(e,t){let n=e.dataset.day;s(`/calendar?month=${n.slice(0,7)}&day=${n}`),t.rerender(),document.getElementById(`day-title`)?.scrollIntoView({block:`nearest`})},addSymptom(e){ng({date:e.dataset.day}),o(`/log/symptoms`)},addSleep(e){o(`/sleep?date=${e.dataset.day}`)}}},av=[30,60,90];function ov(e,t){let n=Math.max(...e.map(e=>e.count),1);return K`
    <ul class="bars">
      ${e.map(e=>K`
          <li class="bars__row">
            <span class="bars__label">${t(e.key)}</span>
            <span class="bars__value">${R(`plural.times`,e.count)}</span>
            <span class="bars__track" aria-hidden="true"><span class="bars__fill" style="width:${Math.max(e.count/n*100,4)}%"></span></span>
          </li>`)}
    </ul>`}var sv=(e,t,{empty:n=!1}={})=>K`
  <div class="stat">
    <span class="stat__value ${n?`stat__value--empty`:``}">${t}</span>
    <span class="stat__label">${e}</span>
  </div>`,cv={render(e){let t=av.includes(Number(e.query.days))?Number(e.query.days):30,n=Of(Tf(t)),r=L(`insights.noValue`),i=K`
      ${wp(L(`insights.title`))}
      <div class="insights-period">
        ${Dp({name:`days`,legend:L(`insights.periodLabel`),selected:String(t),options:av.map(e=>({value:String(e),label:R(`plural.days`,e)}))})}
      </div>`;return!n.recordCount&&!n.intakes.length&&!n.sleeps.length?vp(`insights`,K`${i}
          <div class="coming">
            ${Um({symbol:`chart`,size:200})}
            <p class="muted">${L(`insights.empty`)}</p>
          </div>
          ${X({label:L(`insights.report`),iconName:`fileText`,variant:`secondary`,action:`report`,block:!0})}
          ${dm()}`):vp(`insights`,K`${i}
        <section class="section" aria-labelledby="ov-title">
          <h2 class="section-title" id="ov-title">${L(`insights.overview`)}</h2>
          <div class="stats">
            ${sv(L(`insights.symptomDays`),n.symptomDays)}
            ${sv(L(`insights.episodes`),n.episodeCount)}
            ${sv(L(`insights.avgIntensity`),n.avgIntensity==null?r:Vp(n.avgIntensity),{empty:n.avgIntensity==null})}
            ${sv(L(`insights.avgDuration`),n.avgDurationMinutes==null?r:Up(n.avgDurationMinutes),{empty:n.avgDurationMinutes==null})}
          </div>
        </section>

        ${dm()}

        <section class="section" aria-labelledby="sym-title">
          <h2 class="section-title" id="sym-title">${L(`insights.topSymptoms`)}</h2>
          <p class="muted small">${L(`insights.topSymptomsLead`)}</p>
          ${n.symptoms.length?ov(n.symptoms.slice(0,6),Dh):K`<p class="muted">${L(`insights.empty`)}</p>`}
        </section>

        <section class="section" aria-labelledby="trig-title">
          <h2 class="section-title" id="trig-title">${L(`insights.topTriggers`)}</h2>
          ${n.triggers.length?ov(n.triggers.slice(0,6),Nh):K`<p class="muted">${L(`insights.triggersEmpty`)}</p>`}
        </section>

        <section class="section" aria-labelledby="sleep-title">
          <h2 class="section-title" id="sleep-title">${L(`sleep.title`)}</h2>
          ${n.sleeps.length?K`<div class="stats">
                  ${sv(L(`sleep.avg`),Up(n.avgSleepMinutes))}
                  ${sv(L(`sleep.nights`),n.sleeps.length)}
                </div>
                ${n.sleepQuality.length?ov(n.sleepQuality,Rh):``}`:K`<p class="muted">${L(`report.sleepNone`)}</p>`}
        </section>

        <section class="section" aria-labelledby="meds-title">
          <h2 class="section-title" id="meds-title">${L(`insights.meds`)}</h2>
          ${n.meds.length?K`<ul class="med-stats">
                ${n.meds.map(e=>K`
                    <li class="med-stats__row">
                      <a href="#/treatment/${e.medication.id}" class="med-stats__name">${e.medication.name}</a>
                      <span class="med-stats__count">${R(`plural.times`,e.count)}</span>
                      ${e.effects.length?K`<span class="med-stats__effects">${e.effects.map(e=>`${Mh(e.key)} ${R(`plural.times`,e.count)}`).join(` · `)}</span>`:``}
                    </li>`)}
              </ul>`:K`<p class="muted">${L(`insights.medsEmpty`)}</p>`}
        </section>

        <p class="disclaimer">${q(`info`,{size:20})}<span>${L(`insights.interpretation`)}</span></p>
        <div class="section">
          ${X({label:L(`insights.report`),iconName:`fileText`,action:`report`,block:!0})}
        </div>`)},onChange(e,t){e.name===`days`&&(s(`/insights?days=${e.value}`),t.rerender())},actions:{report(e,t){o(`/report?days=${t.query.days??30}`)}}},lv={render(e){let t=av.includes(Number(e.query.days))?String(e.query.days):`30`,n=Tf(30);return J({form:!0,header:Y({back:`/insights`}),body:K`
        <h1 class="screen-title" tabindex="-1">${L(`report.title`)}</h1>
        <p class="screen-lead">${L(`report.lead`)}</p>
        <div class="step-options">
          ${Ep({name:`range`,legend:L(`report.period`),options:[...av.map(e=>({value:String(e),label:R(`plural.days`,e)})),{value:`custom`,label:L(`report.custom`)}],selected:t})}
        </div>
        <!-- Zobrazí sa iba pri „Vlastné obdobie“ (CSS :has) -->
        <div class="report-custom field-row">
          ${Z({label:L(`report.from`),name:`from`,type:`date`,value:n.from})}
          ${Z({label:L(`report.to`),name:`to`,type:`date`,value:n.to})}
        </div>
        ${I()?``:K`<a class="report-plus-hint" href="#/plus?from=report">
              ${q(`lock`,{size:16})}<span>${L(`report.plusHint`)}</span>
            </a>`}`,footer:X({label:L(`report.create`),type:`submit`,iconName:`fileText`,block:!0})})},onSubmit(e){let t=new FormData(e),n=t.get(`range`),r,i;if(n===`custom`){if(r=String(t.get(`from`)||``),i=String(t.get(`to`)||k()),!r||r>i){Op(e,`from`,L(`report.invalidRange`));return}}else({from:r,to:i}=Tf(Number(n)));o(`/report/view?from=${r}&to=${i}`)}},uv=5,dv=[`meds`,`helped`];function fv({from:e,to:t}){if(!I())return``;let{weather:n,health:r}=F(),i=cp({from:e,to:t}),a=Yf({days:365}),o=a.enough?a.factors.filter(e=>e.strength===`strong`||e.strength===`possible`):[];return K`
    ${n.enabled&&i.rows.length?K`<section>
          <h3>${L(`report.weather`)}</h3>
          <p>${L(`report.weatherSummary`,{drops:i.drops,total:i.rows.length})}</p>
          <table class="report-table">
            <thead><tr><th>${L(`plus.weather.colDay`)}</th><th>${L(`plus.weather.colPressure`)}</th><th>${L(`plus.weather.colChange`)}</th><th>${L(`plus.weather.condition`)}</th></tr></thead>
            <tbody>
              ${i.rows.map(e=>K`<tr>
                  <td>${zp(e.episode.startedAt)}</td>
                  <td>${Zp(e.weather.pressure)}${Vd(e.weather)?` (${L(`plus.weather.estimateWord`)})`:``}</td>
                  <td>${e.weather.pressureChange==null?`–`:em(e.weather.pressureChange)}</td>
                  <td>${nm(e.weather.condition)}</td>
                </tr>`)}
            </tbody>
          </table>
          <p class="report-sub">${L(`plus.weather.attribution`)}</p>
        </section>`:``}
    ${o.length?K`<section>
          <h3>${L(`report.patterns`)}</h3>
          <table class="report-table">
            <tbody>
              ${o.map(e=>K`<tr>
                  <td>${L(`plus.finder.factors.${e.key}`)}</td>
                  <td class="num">${L(`plus.finder.ofDays`,{a:e.withHard,b:e.withDays})}</td>
                  <td class="num">${L(`report.patternsOther`,{a:e.withoutHard,b:e.withoutDays})}</td>
                </tr>`)}
            </tbody>
          </table>
          <p class="report-sub">${L(`report.patternsNote`)}</p>
        </section>`:``}
    ${r.connected&&(i.avgSteps!=null||i.workoutTracked)?K`<section>
          <h3>${L(`report.activity`)}</h3>
          <table class="report-table">
            <tbody>
              ${i.avgSteps==null?``:K`<tr><td>${L(`report.avgSteps`)}</td><td class="num">${rm(i.avgSteps)}</td></tr>`}
              ${i.workoutTracked?K`<tr><td>${L(`report.workoutDays`)}</td><td class="num">${L(`report.workoutDaysValue`,{a:i.workoutDays,b:i.workoutTracked})}</td></tr>`:``}
              ${i.workoutTypes.length?K`<tr><td>${L(`report.workoutTypes`)}</td><td>${i.workoutTypes.map(e=>`${L(`plus.health.workouts.${e.key}`)} ${R(`plural.times`,e.count)}`).join(`, `)}</td></tr>`:``}
            </tbody>
          </table>
        </section>`:``}`}function pv(e,t){return e.length?K`
    <table class="report-table">
      <tbody>
        ${e.map(e=>K`<tr><td>${t(e.key)}</td><td class="num">${R(`plural.times`,e.count)}</td></tr>`)}
      </tbody>
    </table>`:K`<p class="report-none">${L(`report.none`)}</p>`}function mv(e){let t=[...e.logs.map(e=>{let t=Cr(e);return{at:e.occurredAt,entry:L(`symptomLog.title`),detail:[Ah(e),t==null?``:L(`intensity.highest`,{value:kh(t)}),e.duration?jh(e.duration):``].filter(Boolean).join(` · `)}}),...e.episodes.map(e=>({at:e.startedAt,entry:L(`episode.title`),detail:[e.endedAt?`${Rp(e.startedAt)} - ${Mn(e.startedAt,e.endedAt)?Ip(e.endedAt):Rp(e.endedAt)}`:L(`episode.statusOngoing`),...bg(e,{withTime:!1}).filter(e=>e.value&&!dv.includes(e.key)).map(e=>`${L(`episodeFlow.sections.${e.key}`)}: ${e.value}`)].join(` · `)})),...e.intakes.filter(e=>ir(e.medicationId)?.type===`acute`||e.effect||e.episodeId).map(e=>({at:e.takenAt,entry:ir(e.medicationId)?.name??L(`today.intakeTitle`),detail:[e.dose,e.effect?Mh(e.effect):``].filter(Boolean).join(` · `)})),...e.sleeps.map(e=>({at:e.wakeTime??jn(e.date,`06:00`),dateOnly:!0,entry:L(`sleep.title`),detail:[Up(e.minutes),e.quality?Rh(e.quality):``].filter(Boolean).join(` · `)}))].sort((e,t)=>e.at.localeCompare(t.at));return t.length?K`
    <table class="report-table report-table--timeline">
      <thead><tr><th>${L(`report.colDate`)}</th><th>${L(`report.colEntry`)}</th><th>${L(`report.colDetail`)}</th></tr></thead>
      <tbody>${t.map(e=>K`<tr><td>${e.dateOnly?zp(e.at):Rp(e.at)}</td><td>${e.entry}</td><td>${e.detail}</td></tr>`)}</tbody>
    </table>`:K`<p class="report-none">${L(`report.none`)}</p>`}var hv={render(e){let t=e.query.from??k(),n=e.query.to??k(),r=Of({from:t,to:n}),i=F().cycleTracking===!0,a=[...r.logs.filter(e=>e.note).map(e=>({at:e.occurredAt,note:e.note})),...r.episodes.filter(e=>e.note?.trim()).map(e=>({at:e.startedAt,note:e.note}))].sort((e,t)=>e.at.localeCompare(t.at)),o=L(`insights.noValue`);return J({variant:`screen--report`,header:Y({back:`/insights`}),body:K`
        <h1 class="visually-hidden" tabindex="-1">${L(`report.title`)}</h1>
        <p class="report-hint">${L(`report.printHint`)}</p>
        <article class="report-doc">
          <header class="report-doc__head">
            <p class="report-doc__app">${L(`app.name`)}</p>
            <h2 class="report-doc__title screen-title" tabindex="-1">${L(`report.docTitle`)}</h2>
            <dl class="report-meta">
              <div><dt>${L(`report.period`)}</dt><dd>${zp(A(t))} - ${zp(A(n))}</dd></div>
              <div><dt>${L(`report.created`)}</dt><dd>${zp(new Date)}</dd></div>
            </dl>
            <p class="report-disclaimer">${L(`report.disclaimer`)}</p>
            ${r.recordCount<uv?K`<p class="report-warning">${L(`report.fewData`)}</p>`:``}
          </header>

          <section>
            <h3>${L(`report.summary`)}</h3>
            <table class="report-table">
              <tbody>
                <tr><td>${L(`insights.symptomDays`)}</td><td class="num">${r.symptomDays}</td></tr>
                <tr><td>${L(`insights.episodes`)}</td><td class="num">${r.episodeCount}</td></tr>
                <tr><td>${L(`insights.avgIntensity`)}</td><td class="num">${r.avgIntensity==null?o:Vp(r.avgIntensity)}</td></tr>
                <tr><td>${L(`insights.avgDuration`)}</td><td class="num">${r.avgDurationMinutes==null?o:Up(r.avgDurationMinutes)}</td></tr>
              </tbody>
            </table>
          </section>

          <section>
            <h3>${L(`report.symptoms`)}</h3>
            ${pv(r.symptoms,Dh)}
          </section>

          <section>
            <h3>${L(`report.triggers`)}</h3>
            ${pv(r.triggers,Nh)}
          </section>

          <section>
            <h3>${L(`report.meds`)}</h3>
            ${r.meds.length?K`<table class="report-table">
                  <tbody>
                    ${r.meds.map(e=>K`<tr>
                        <td>${[e.medication.name,e.medication.dose].filter(Boolean).join(` `)}<br /><span class="report-sub">${L(`medications.types.${e.medication.type}`)}</span></td>
                        <td class="num">${R(`plural.times`,e.count)}</td>
                        <td>${e.effects.map(e=>`${Mh(e.key)} ${R(`plural.times`,e.count)}`).join(`, `)||L(`treatment.effectMissing`)}</td>
                      </tr>`)}
                  </tbody>
                </table>`:K`<p class="report-none">${L(`report.none`)}</p>`}
          </section>

          <section>
            <h3>${L(`report.sleep`)}</h3>
            ${r.sleeps.length?K`<table class="report-table">
                  <tbody>
                    <tr><td>${L(`sleep.avg`)}</td><td class="num">${Up(r.avgSleepMinutes)}</td></tr>
                    <tr><td>${L(`sleep.nights`)}</td><td class="num">${r.sleeps.length}</td></tr>
                    ${r.sleepQuality.map(e=>K`<tr><td>${L(`report.sleepQuality`)}: ${Rh(e.key)}</td><td class="num">${R(`plural.times`,e.count)}</td></tr>`)}
                  </tbody>
                </table>`:K`<p class="report-none">${L(`report.sleepNone`)}</p>`}
          </section>

          ${i?K`<section>
                <h3>${L(`report.cycle`)}</h3>
                <p>${L(`report.cycleDays`)}: <strong>${r.periodDays}</strong></p>
              </section>`:``}

          ${fv({from:t,to:n})}

          ${a.length?K`<section>
                <h3>${L(`report.notes`)}</h3>
                <ul class="report-notes">
                  ${a.map(e=>K`<li><strong>${Rp(e.at)}:</strong> ${e.note}</li>`)}
                </ul>
              </section>`:``}

          <section>
            <h3>${L(`report.timeline`)}</h3>
            ${mv(r)}
          </section>
        </article>`,footer:X({label:L(`report.print`),iconName:`printer`,action:`print`,block:!0})})},actions:{print(){pd(()=>ut(`${L(`app.name`)} ${k()}`),`print`).catch(e=>console.error(`[report] Tlač sa nepodarila`,e))}}},gv=[`good`,`fair`,`poor`],_v=Array.from({length:17},(e,t)=>t),vv=Array.from({length:12},(e,t)=>t*5);function yv({name:e,label:t,values:n,selected:r,suffix:i=``}){return K`
    <div class="field">
      <label class="field__label" for="f-${e}">${t}</label>
      <select class="field__input" id="f-${e}" name="${e}" aria-describedby="f-${e}-error">
        ${n.map(e=>K`<option value="${e}"${e===r?K` selected`:``}>${e}${i}</option>`)}
      </select>
    </div>`}var bv={render(e){let t=e.query.date??k(),n=Ur(t),r=n?Math.floor(n.minutes/60):7,i=n?Math.min(55,Math.round(n.minutes%60/5)*5):0;return J({form:!0,header:Y({back:`/today`}),body:K`
        <h1 class="screen-title" tabindex="-1">${L(`sleep.formTitle`)}</h1>
        <p class="screen-lead">${L(`sleep.lead`)}</p>
        <div class="form-stack">
          ${Z({label:L(`sleep.date`),name:`date`,type:`date`,value:t})}
          <fieldset class="form-section form-section--tight">
            <legend class="field__label">${L(`sleep.duration`)}</legend>
            <div class="field-row">
              ${yv({name:`hours`,label:L(`sleep.hours`),values:_v,selected:r,suffix:` h`})}
              ${yv({name:`minutes`,label:L(`sleep.minutes`),values:vv,selected:i,suffix:` min`})}
            </div>
            <p class="field__error" id="f-hours-error" hidden></p>
          </fieldset>
          <fieldset class="form-section form-section--tight">
            <legend class="field__label">${L(`sleep.quality`)} <span class="field__optional">(${L(`common.optional`)})</span></legend>
            ${Ep({name:`quality`,legend:L(`sleep.quality`),options:gv.map(e=>({value:e,label:L(`sleep.qualities.${e}`)})),selected:n?.quality})}
          </fieldset>
          ${Z({label:L(`sleep.note`),name:`note`,value:n?.note??``,multiline:!0,optional:!0})}
        </div>`,footer:K`
        ${X({label:L(`sleep.save`),type:`submit`,iconName:`check`,block:!0})}
        ${n?X({label:L(`sleep.delete`),variant:`danger`,action:`delete`,block:!0}):``}`})},onSubmit(e){let t=new FormData(e),n=Number(t.get(`hours`))*60+Number(t.get(`minutes`));n<=0?Op(e,`hours`,L(`sleep.durationRequired`)):(Wr({date:String(t.get(`date`)||k()),minutes:n,quality:t.get(`quality`),note:String(t.get(`note`)??``)}),Q(L(`sleep.saved`)),c(`/today`))},actions:{async delete(e,t){let n=t.query.date??k();if(!await Im({title:L(`sleep.deleteTitle`),text:L(`sleep.deleteText`),confirmLabel:L(`sleep.delete`)}))return;let r=Gr(n);c(`/today`),Q(L(`sleep.deletedToast`),{actionLabel:L(`common.undo`),onAction:()=>{Kr(r),t.rerender()}})}}},xv=`2026-12-06`,Sv=[`controller`,`data`,`storage`,`weather`,`health`,`purchases`,`links`,`purpose`,`legal`,`required`,`retention`,`rights`,`contact`,`security`,`backup`,`age`,`changes`],Cv=`2026-11-27`,wv=[`publisher`,`medical`,`weather`,`licenses`],Tv=[`provider`,`app`,`health`,`use`,`plus`,`payment`,`contract`,`cancel`,`withdrawal`,`form`,`data`,`services`,`liability`,`changes`,`complaints`,`law`];function Ev(){let e=F().consent;return!!e?.healthDataAt&&e.policyVersion===`2026-12-06`}var Dv=[[`smartphone`,`consent.factDevice`],[`shield`,`consent.factNoServer`],[`lock`,`consent.factPin`],[`download`,`consent.factControl`],[`info`,`consent.factNotMedical`]];function Ov(){let e=document.querySelectorAll(`input[name="consent"]:checked`).length;document.getElementById(`consent-submit`).disabled=e<2}function kv({onboarding:e}){let t=`/start/privacy`;return{render(){let n=Ev(),r=!n&&!!F().consent?.healthDataAt,i=e?qm(t):null;return J({form:!0,header:e?Y({back:i.prev,step:i.step,total:i.total}):``,variant:e?``:`screen--tab`,body:K`
          <h1 class="screen-title" tabindex="-1">${L(`consent.title`)}</h1>
          <p class="screen-lead">${L(r?`consent.updatedLead`:`consent.lead`)}</p>
          ${Tp(He())}
          <ul class="facts-list">
            ${Dv.filter(([,t])=>e||Wt()||t!==`consent.factPin`).map(([e,t])=>K`<li>${q(e,{size:22})}<span>${L(t)}</span></li>`)}
          </ul>
          <div class="step-options">
            ${Ep({name:`consent`,type:`checkbox`,legend:L(`consent.title`),options:[{value:`health`,label:L(`consent.health`)},{value:`age`,label:L(`consent.age`)}],selected:n?[`health`,`age`]:[]})}
          </div>
          <p class="section-sm"><a href="#/privacy-policy">${L(`consent.policyLink`)}</a></p>
          <!-- Podmienky sa prijímajú používaním appky, oddelene od súhlasu so spracúvaním údajov o zdraví (ten má vlastné políčko). -->
          <p class="muted small section-sm">${Mp(L(`consent.termsNote`),`terms`,{href:`#/terms`,label:L(`consent.termsLink`)})}</p>`,footer:K`
          ${X({label:L(`consent.submit`),type:`submit`,id:`consent-submit`,disabled:!n,block:!0})}
          ${e?``:X({label:L(`consent.decline`),variant:`ghost`,action:`decline`,block:!0})}`})},actions:{async decline(){let e=await Fm({title:L(`consent.declineTitle`),text:L(`consent.declineText`),choices:[{value:`export`,label:L(`privacy.export`)},{value:`erase`,label:L(`profile.deleteAll`),variant:`outline`}]});if(e===`export`)try{await l_()&&Q(L(`privacy.exportDone`))}catch(e){if(md(e))return;console.error(`[consent] Export sa nepodaril`,e),Q(L(`privacy.exportFailed`))}e===`erase`&&await u_({title:L(`profile.deleteAllTitle`),text:L(`profile.deleteAllText`),confirmLabel:L(`profile.deleteAllConfirm`),offerBackup:!1})}},onChange(e){e.name===`consent`&&Ov()},onSubmit(n){let r=new FormData(n).getAll(`consent`);if(!r.includes(`health`)||!r.includes(`age`))return;let i=new Date().toISOString();er({consent:{healthDataAt:i,ageConfirmedAt:i,policyVersion:xv}}),o(e?qm(t).next:`/today`,{replace:!e})}}}var Av=null;function jv({key:e,sections:t,version:n,showAppVersion:r=!1,links:i=[]}){return{render(){return J({header:Y({back:`/profile`}),body:K`
          <h1 class="screen-title" tabindex="-1">${L(`${e}.title`)}</h1>
          ${n?K`<p class="screen-lead">${L(`${e}.version`,{version:n})}</p>`:``}
          ${r?K`<p class="screen-lead" id="app-version">${Av?L(`about.appVersion`,{version:Av}):``}</p>`:``}
          <div class="policy">
            ${t.map(t=>K`
                <section>
                  <h2 class="section-title">${L(`${e}.${t}Title`)}</h2>
                  <p>${L(`${e}.${t}Text`)}</p>
                </section>`)}
          </div>
          ${i.map(({label:e,path:t})=>X({label:L(e),variant:`secondary`,action:`openLink`,data:{path:t},block:!0}))}`})},actions:{openLink(e){o(e.dataset.path)}},mount(e){r&&!Av&&Ue().then(t=>{Av=t;let n=e.querySelector(`#app-version`);n&&(n.textContent=L(`about.appVersion`,{version:t}))}).catch(e=>console.error(`[about] Verziu sa nepodarilo zistiť`,e))}}}var Mv=Object.assign({"../../patches/@capgo+capacitor-health+8.11.13.patch":()=>D(()=>import(`./@capgo_capacitor-health_8.11.13-CiPxoZjL.js`).then(e=>e.default),[],import.meta.url),"../../patches/@capgo+native-purchases+8.9.6.patch":()=>D(()=>import(`./@capgo_native-purchases_8.9.6-CbZaeNHU.js`).then(e=>e.default),[],import.meta.url)});function Nv(e){let t=e.split(`/`).pop().replace(/\.patch$/,``),n=/^(@[^+]+)\+(.+)\+([^+]+)$/.exec(t);return n?`${n[1]}/${n[2]} ${n[3]}`:t}var Pv=null,Fv={render(){return J({header:Y({back:`/about`}),body:K`
        <h1 class="screen-title" tabindex="-1">${L(`about.source.title`)}</h1>
        <p class="screen-lead">${L(`about.source.lead`)}</p>
        <div class="source" id="source">
          ${Pv?Pv.map(({name:e,text:t})=>K`
                  <section>
                    <h2 class="section-title">${e}</h2>
                    <pre class="source__code" tabindex="0" aria-label="${L(`about.source.codeLabel`,{name:e})}"><code>${t}</code></pre>
                  </section>`):K`<p>${L(`about.source.loading`)}</p>`}
        </div>`})},mount(e,t){Pv||Promise.all(Object.entries(Mv).map(async([e,t])=>({name:Nv(e),text:await t()}))).then(e=>{Pv=e.sort((e,t)=>e.name.localeCompare(t.name)),r().path===`/about/source`&&t.rerender()}).catch(t=>{console.error(`[source] Úpravy sa nepodarilo načítať`,t);let n=r().path===`/about/source`?e.querySelector(`#source`):null;n&&(n.textContent=L(`about.source.error`))})}},Iv=`/start/profile`,Lv={render(){let{step:e,total:t,prev:n}=qm(Iv);return J({form:!0,header:Y({back:n,step:e,total:t}),body:K`
        <h1 class="screen-title" tabindex="-1">${L(`profileSetup.title`)}</h1>
        <p class="screen-lead">${L(`profileSetup.lead`)}</p>
        <div class="form-stack">
          ${Z({label:L(`profileSetup.nameLabel`),name:`name`,value:F().name,placeholder:L(`profileSetup.namePlaceholder`),hint:L(`profileSetup.nameHint`),autocomplete:`given-name`,maxlength:40})}
          <div class="card card--accent pin-offer">
            <div class="pin-offer__head">${q(`lock`,{size:22})}<h2 class="card__title">${L(`profileSetup.pinTitle`)}</h2></div>
            <p class="muted">${L(Wt()?`profileSetup.pinAlready`:`profileSetup.pinText`)}</p>
          </div>
        </div>`,footer:X({label:L(`common.continue`),type:`submit`,block:!0})})},onSubmit(e){let t=String(new FormData(e).get(`name`)??``).trim();er({name:t,nameSetAt:t?new Date().toISOString():null});let n=qm(Iv).next;Wt()?o(n):o(`/security/pin?mode=set&next=${encodeURIComponent(n)}`)}},Rv=new Set(`147258.258369.369258.147369.369147.258147.852741.741852.852963.963852.963741.741963.159753.159357.357159.357951.951753.753951.159951.753357.147963.369741.789456.456123.321654.654987.987456.789123.123789.147852.258456.852456.456852.123654.654123.321456.987321.135790.135791.246810.975310.112358.314159.271828.142857`.split(`.`)),zv=e=>e>=1&&e<=31,Bv=e=>e>=1&&e<=12,Vv=e=>e>=1930&&e<=2039;function Hv(e){let[t,n,r]=[e.slice(0,2),e.slice(2,4),e.slice(4)].map(Number);return zv(t)&&Bv(n)||Bv(t)&&zv(n)||Bv(n)&&zv(r)||Bv(t)&&Vv(Number(e.slice(2)))||Vv(Number(e.slice(0,4)))&&Bv(r)||zv(Number(e[0]))&&Bv(Number(e[1]))&&Vv(Number(e.slice(2)))}function Uv(e){if(Rv.has(e)||new Set(e).size<=2||/^(\d{3})\1$/.test(e)||/^(\d)\1(\d)\2(\d)\3$/.test(e)||/^(\d)(\d)(\d)\3\2\1$/.test(e))return!0;let t=[...e].slice(1).map((t,n)=>(Number(t)-Number(e[n])+10)%10);return t.every(e=>e===1)||t.every(e=>e===9)?!0:Hv(e)}function Wv(e,t){let n=[`set`,`change`,`disable`].includes(e)?e:`set`;return t?n===`set`?`change`:n:n===`disable`?null:`set`}var Gv={set:`new`,change:`current`,disable:`current`},Kv=null;id(()=>{Kv&&(Kv.first=null)});var qv=null;function Jv(){return L(`pin.prompt.${Kv.step}`)}function Yv(){let e=document.querySelector(`.pin-setup__prompt`);e&&(e.textContent=Jv())}function Xv(e){return e?.blockedUntil?a_(e.blockedUntil,Ip):e?.code===`device`||e?.code===`moved`?L(`pin.deviceError`):e?.code===`storage`?L(`pin.storageError`):e?.code===`wrong`?L(`pin.wrong`):(console.error(`[pin] Overenie PIN-u sa nepodarilo`,e),L(`pin.unlockError`))}function Zv(e){return e?.blockedUntil?a_(e.blockedUntil,Ip):e?.code===`keystore`?L(`pin.keystoreError`):e?.code===`storage`?L(`pin.storageError`):L(`pin.deviceError`)}var Qv=e=>Wv(e,Wt()),$v={render(e){let t=Qv(e.query.mode)??`disable`;return Kv={mode:t,step:Gv[t],first:null,nothingToDo:Qv(e.query.mode)===null},J({variant:`screen--pin`,header:Y({back:e.query.next?`/start/profile`:`/profile`}),body:K`
        <h1 class="screen-title" tabindex="-1">${L(`pin.title.${t}`)}</h1>
        ${t===`set`?K`<p class="screen-lead">${L(`pin.setLead`)}</p>`:``}
        <p class="pin-setup__prompt">${Jv()}</p>
        ${r_()}`})},mount(e,t){if(Kv.nothingToDo){queueMicrotask(()=>c(`/profile`));return}qv=i_({onComplete:async e=>{if(qv.status(``),Kv.step===`current`){qv.status(L(`pin.checking`));try{await Cn(e)}catch(e){qv.status(Xv(e),{error:!0});return}if(Kv.mode===`disable`){qv.status(L(`pin.saving`));try{await En(gi())}catch(e){console.error(`[pin] PIN sa nepodarilo vypnúť`,e),qv.status(Xv(e),{error:!0});return}Q(L(`pin.disabled`)),c(`/profile`);return}Kv.step=`new`,qv.status(``),Yv()}else if(Kv.step===`new`){if(Uv(e)){qv.status(L(`pin.weak`),{error:!0});return}Kv.first=e,Kv.step=`confirm`,Yv()}else if(e!==Kv.first)Kv.step=`new`,Kv.first=null,Yv(),qv.status(L(`pin.mismatch`),{error:!0});else{qv.status(L(`pin.saving`));try{Kv.mode===`set`?await wn(e,gi(),{language:F().language,theme:F().theme}):await Tn(e)}catch(e){console.error(`[pin] PIN sa nepodarilo uložiť`,e),qv.status(Zv(e),{error:!0});return}Q(L(Kv.mode===`set`?`pin.enabled`:`pin.changed`)),t.query.logout?Dd():t.query.next?o(t.query.next,{replace:!0}):c(`/profile`)}}});let n=ot(),r=qv.listenToKeyboard();return()=>{r(),n()}},actions:{pinDigit(e){qv?.digit(e.dataset.digit)},pinBackspace(){qv?.backspace()}}},ey=null,ty=!1;function ny(){let e=Yt();return e>Date.now()&&(ey.setDisabled(!0),ey.status(a_(e,Ip),{error:!0}),!0)}function ry(){ty=!0;let e=document.querySelector(`.lock__pin`),t=document.querySelector(`.lock__moved`);e&&t&&(e.hidden=!0,t.hidden=!1,t.querySelector(`h1`)?.focus())}function iy(){Nm(),pt(),gf(),Jn(),On(),o(`/start/language`,{replace:!0})}var ay={render(){return J({variant:`screen--pin screen--lock`,body:K`
        <div class="lock">
          ${Hm()}
          <div class="lock__pin">
            <h1 class="screen-title lock__title" tabindex="-1">${L(`lock.title`)}</h1>
            <p class="pin-setup__prompt">${L(`lock.lead`)}</p>
            ${r_()}
            <button type="button" class="link-btn lock__forgot" data-action="forgot">${L(`lock.forgot`)}</button>
          </div>
          <div class="lock__moved" hidden>
            <h1 class="screen-title lock__title" tabindex="-1">${L(`lock.moved.title`)}</h1>
            <p class="lock__text">${L(`lock.moved.text`)}</p>
            <p class="info-note">${q(`info`,{size:20})}<span>${L(`lock.moved.backup`)}</span></p>
            <div class="lock__actions">${X({label:L(`lock.moved.action`),variant:`secondary`,action:`movedStartOver`,block:!0})}</div>
          </div>
        </div>`})},mount(){ty=!1,ey=i_({onComplete:async e=>{ey.status(L(`pin.checking`));try{let t=await Sn(e);ey.status(``),Cd(t),o(kd(),{replace:!0})}catch(e){e?.code===`damaged`?(ey.status(``),bd(e.raw,e),o(`/damaged`,{replace:!0})):e?.code===`moved`?(ey.status(``),ry()):e?.code===`device`?ey.status(L(`pin.deviceError`),{error:!0}):e?.code===`blocked`||e?.blockedUntil?ey.status(a_(e.blockedUntil,Ip),{error:!0}):e?.code===`wrong`?ey.status(L(`pin.wrong`),{error:!0}):(console.error(`[lock] Odomknutie sa nepodarilo`,e),ey.status(L(`pin.unlockError`),{error:!0}))}}}),mn().then(e=>{e&&ry()});let e=ny(),t=async()=>{await Qt();let t=ny();!t&&e&&(ey.setDisabled(!1),ey.status(``)),e=t};t();let n=setInterval(t,1e3),r=ey.listenToKeyboard(),i=ot();return()=>{clearInterval(n),r(),i()}},actions:{pinDigit(e){!ty&&Yt()<=Date.now()&&ey?.digit(e.dataset.digit)},pinBackspace(){ey?.backspace()},async forgot(){await Im({title:L(`lock.forgotTitle`),text:L(`lock.forgotText`),confirmLabel:L(`lock.forgotConfirm`)})&&iy()},async movedStartOver(){await Im({title:L(`lock.moved.confirmTitle`),text:L(`lock.moved.confirmText`),confirmLabel:L(`lock.moved.confirm`)})&&iy()}}},oy=()=>K`<p class="info-note">${q(`info`,{size:20})}<span>${L(`damaged.support`,{email:Te})}</span></p>`;function sy(){return J({body:K`
      <h1 class="screen-title" tabindex="-1">${L(`lock.moved.title`)}</h1>
      <p class="screen-lead">${L(`damaged.movedText`)}</p>
      <p class="info-note">${q(`info`,{size:20})}<span>${L(`lock.moved.backup`)}</span></p>`,footer:X({label:L(`lock.moved.action`),variant:`secondary`,action:`startOverDamaged`,block:!0})})}function cy(){return J({body:K`
      <h1 class="screen-title" tabindex="-1">${L(`damaged.deviceTitle`)}</h1>
      <p class="screen-lead">${L(`damaged.deviceText`)}</p>
      ${oy()}`,footer:X({label:L(`damaged.retry`),action:`retryDamaged`,block:!0})})}var ly={render(){let e=yd();if(e===`moved`)return sy();if(e===`device`)return cy();let t=vd();return J({body:K`
        <h1 class="screen-title" tabindex="-1">${L(`damaged.title`)}</h1>
        <p class="screen-lead">${L(`damaged.text`)}</p>
        ${t?K`<p class="screen-lead">${L(`damaged.saveText`)}</p>`:``}
        ${oy()}`,footer:K`
        ${t?X({label:L(`damaged.save`),iconName:`download`,action:`saveDamaged`,block:!0}):``}
        ${X({label:L(`damaged.retry`),variant:t?`secondary`:`primary`,action:`retryDamaged`,block:!0})}`})},actions:{async saveDamaged(){let e=vd();if(e)try{await pd(()=>ft(`${L(`damaged.fileName`)}-${k()}.json`,e),`share`)&&Q(L(`damaged.saved`))}catch(e){if(md(e))return;console.error(`[damaged] Údaje sa nepodarilo uložiť do súboru`,e),Q(L(`damaged.saveError`))}},retryDamaged(){window.location.reload()},async startOverDamaged(){yd()===`moved`&&await Im({title:L(`lock.moved.confirmTitle`),text:L(`lock.moved.confirmText`),confirmLabel:L(`lock.moved.confirm`)})&&(Nm(),pt(),gf(),await On(),window.location.reload())}}},uy=Yi[0],dy=`idle`;function fy(e){let t=e?.trial?e.trialPeriod:null;return t?R(`plural.${t.unit}s`,t.count):null}function py(e){let t=da()?.[e];if(!t)return L(dy===`failed`?`plus.paywall.retryPrices`:`plus.paywall.loadingPrices`);let n=fy(t);return n?L(`plus.plans.${e}.cta`,{trial:n}):L(`plus.plans.${e}.ctaNoTrial`,{price:Gp(t)})}function my(e){let t=da()?.[e];if(!t)return dy===`failed`?L(`plus.paywall.pricesFailed`):``;let n=fy(t);return L(`plus.plans.${e}.${n?`terms`:`termsNoTrial`}`,{trial:n,price:Gp(t),store:aa()})}function hy(e){let t=da()?.[e];if(t?.amount==null)return``;let n=e===`yearly`?Hp(t.amount/12,t.currency):null,r=fy(t);return L(`plus.plans.${e}.${r?`hint`:`hintNoTrial`}`,{monthly:n,trial:r})}function gy(){let{yearly:e,monthly:t}=da()??{};if(!e?.amount||!t?.amount||e.currency!==t.currency)return null;let n=Math.floor((1-e.amount/(t.amount*12))*100);return n>0?n:null}function _y(e,t){let n=da()?.[e],r=e===`yearly`?gy():null;return K`
    <label class="option option--radio plan">
      <input type="radio" name="plan" value="${e}" id="plan-${e}"${t?K` checked`:``} />
      <span class="option__control">${q(`check`,{size:16,strokeWidth:3})}</span>
      <span class="plan__text">
        <span class="plan__name">${L(`plus.plans.${e}.name`)}${r?jp(L(`plus.plans.yearly.badge`,{percent:r})):``}</span>
        <span class="plan__hint">${hy(e)}</span>
      </span>
      <!-- Pri sume je vždy obdobie, aby ročná cena nevyzerala ako mesačná (pravidlá Google Play o predplatnom). -->
      <span class="plan__price">${n?K`${Gp(n)}<span class="plan__per">${L(`plus.plans.${e}.per`)}</span>`:``}</span>
    </label>`}function vy(e){let t=Kp.includes(e.query.from)?e.query.from:null,n=t?[t,...Kp.filter(e=>e!==t)]:Kp;return J({variant:`screen--paywall`,form:!0,header:Y({back:`/today`}),body:K`
      <p class="plus-mark" aria-hidden="true">${L(`app.name`)}<span>+</span></p>
      <h1 class="screen-title" tabindex="-1">${L(`plus.paywall.title`)}</h1>
      <p class="screen-lead">${L(`plus.paywall.lead`)}</p>
      ${Xr()?K`<p class="info-note">${q(`info`,{size:20})}<span>${L(`plus.paywall.verifyNeeded`,{store:aa()})}</span></p>`:``}

      <ul class="plus-features">
        ${n.map(e=>K`
            <li class="plus-feature">
              ${Np(qp[e])}
              <span>
                <strong>${L(`plus.features.${e}.title`)}</strong>
                <span class="plus-feature__text">${cm(e)}</span>
              </span>
            </li>`)}
      </ul>

      <section class="section" aria-labelledby="plans-title">
        <h2 class="section-title" id="plans-title">${L(`plus.paywall.choosePlan`)}</h2>
        <fieldset class="options">
          <legend class="visually-hidden">${L(`plus.paywall.choosePlan`)}</legend>
          ${Yi.map(e=>_y(e,e===uy))}
        </fieldset>
        <p class="plus-note">${L(`plus.paywall.renewal`,{store:aa()})}</p>
        <!-- Poučenie o odstúpení pred nákupom (§ 15 zákona č. 108/2024 Z. z.), podrobnosti sú v podmienkach. -->
        <p class="plus-note">${L(`plus.paywall.withdrawal`)}</p>
        <!-- Kto predáva, má byť vidno ešte pred nákupom (§ 15), nielen v podmienkach. -->
        <p class="plus-note">${L(`plus.paywall.provider`)}</p>
      </section>

      <section class="plus-free" aria-labelledby="free-title">
        <h2 class="section-title" id="free-title">${L(`plus.paywall.freeTitle`)}</h2>
        <p class="muted">${L(`plus.paywall.freeText`)}</p>
      </section>

      ${K`<p class="plus-demo">${jp(L(`plus.demoChip`),{neutral:!0})}<span>${L(`plus.paywall.demoNote`)}</span></p>`}

      <div class="plus-links">
        <button type="button" class="link-btn" data-action="restore">${L(`plus.paywall.restore`)}</button>
        ${xa()?K`<button type="button" class="link-btn" data-action="redeem">${L(`plus.paywall.redeem`)}</button>`:``}
        <a class="link-btn" href="#/terms">${L(`terms.title`)}</a>
        <a class="link-btn" href="#/privacy-policy">${L(`privacyPolicy.title`)}</a>
      </div>
      <p class="disclaimer">${q(`info`,{size:20})}<span>${L(`plus.paywall.disclaimer`)}</span></p>`,footer:K`
      <p class="plus-terms" id="plus-terms" aria-live="polite">${my(uy)}</p>
      <!-- Podmienky zaväzujú, keď ich človek pred nákupom môže vidieť a vie, že platia. Zaškrtávanie netreba. -->
      <p class="plus-terms">${Mp(L(`plus.paywall.acceptTerms`),`terms`,{href:`#/terms`,label:L(`plus.paywall.acceptTermsLink`)})}</p>
      ${X({label:py(uy),action:da()||dy!==`failed`?`buy`:`retryPrices`,id:`plus-buy`,block:!0,disabled:!da()&&dy!==`failed`})}
      ${X({label:L(`plus.paywall.notNow`),variant:`ghost`,action:`notNow`,block:!0})}`})}function yy(){let e=da()?.yearly;return e?.amount==null?L(`plus.change.rowHintNoPrice`):L(`plus.change.rowHint`,{price:Gp(e),monthly:Hp(e.amount/12,e.currency)})}function by(e){let{plus:t}=F(),n=e.query.welcome===`1`;return J({header:Y({back:`/profile`}),body:K`
      <h1 class="screen-title" tabindex="-1">${L(n?`plus.manage.welcomeTitle`:`plus.manage.title`)}</h1>
      <p class="screen-lead">${L(n?`plus.manage.welcomeLead`:`plus.manage.lead`)}</p>

      <section class="section" aria-labelledby="features-title">
        <h2 class="section-title" id="features-title">${L(`plus.manage.features`)}</h2>
        <div class="list">${Kp.map(e=>lm(e,{status:um(e)}))}</div>
      </section>

      <!-- APK pre klientku (PLUS_UNLOCKED) predplatné nemá, preto ani časť o ňom. -->
      ${K`<section class="section" aria-labelledby="sub-title">
        <h2 class="section-title" id="sub-title">${L(`plus.manage.subscription`)}</h2>
        <div class="list">
          <div class="list__row">
            ${q(`sparkles`)}
            <span class="list__text">
              <!-- Plán je známy iba z nákupu v tomto telefóne; po obnovení nákupu ho obchod neprezradí. -->
              <span class="list__label">${t.plan?L(`plus.plans.${t.plan}.name`):L(`plus.name`)}${t.plan&&da()?.[t.plan]?` · ${Gp(da()[t.plan])}`:``}</span>
              <span class="list__hint">${ti()?L(`plus.manage.trialUntil`,{date:zp(ti())}):L(`plus.manage.since`,{date:zp(t.startedAt)})}</span>
            </span>
            ${t.simulated?jp(L(`plus.demoChip`),{neutral:!0}):``}
          </div>
          <!-- Iba pri mesačnom pláne kúpenom v tomto telefóne; pri obnovenom nákupe appka plán nepozná (purchases.js). -->
          ${ha()?K`<button type="button" class="list__row" data-action="switchYearly">
                ${q(`calendar`)}
                <span class="list__text">
                  <span class="list__label">${L(`plus.change.row`)}</span>
                  <span class="list__hint">${yy()}</span>
                </span>
                ${q(`chevronRight`,{size:20})}
              </button>`:``}
          <button type="button" class="list__row" data-action="cancel">
            ${q(`x`)}
            <span class="list__text">
              <span class="list__label">${L(ia()?`plus.manage.manageStore`:`plus.manage.cancel`)}</span>
              <span class="list__hint">${L(ia()?`plus.manage.manageStoreHint`:`plus.manage.cancelHint`)}</span>
            </span>
          </button>
          <!-- Funkcia na odstúpenie od zmluvy musí byť zreteľne a nepretržite dostupná počas celej lehoty (§ 20a zákona č. 108/2024 Z. z.). -->
          ${ni()?K`<a class="list__row" href="#/plus/withdraw">
                ${q(`undo`)}
                <span class="list__text">
                  <span class="list__label">${L(`plus.withdraw.row`)}</span>
                  <span class="list__hint">${L(ti()?`plus.withdraw.rowHintTrial`:`plus.withdraw.rowHint`,{date:zp(ni())})}</span>
                </span>
                ${q(`chevronRight`,{size:20})}
              </a>`:``}
          <a class="list__row" href="#/plus/confirmation">
            ${q(`fileText`)}
            <span class="list__text">
              <span class="list__label">${L(`plus.confirmation.row`)}</span>
              <span class="list__hint">${L(`plus.confirmation.rowHint`)}</span>
            </span>
            ${q(`chevronRight`,{size:20})}
          </a>
        </div>
      </section>`}
      <p class="disclaimer">${q(`info`,{size:20})}<span>${L(`plus.paywall.disclaimer`)}</span></p>`,footer:n?K`
          ${F().weather.enabled?``:X({label:L(`plus.manage.enableWeather`),iconName:`mapPin`,action:`toWeather`,block:!0})}
          ${X({label:L(`plus.manage.toToday`),variant:F().weather.enabled?`primary`:`ghost`,action:`toToday`,block:!0})}`:``})}var xy={render(e){return I()?by(e):vy(e)},mount(e,t){I()&&!ha()||!ia()||oa()||dy!==`idle`||(dy=`loading`,fa().then(e=>{dy=e?`idle`:`failed`,r().path===`/plus`&&t.rerender()}))},onChange(e){if(e.name!==`plan`)return;uy=e.value;let t=document.querySelector(`#plus-buy span`);t&&(t.textContent=py(e.value));let n=document.getElementById(`plus-terms`);n&&(n.textContent=my(e.value))},actions:{async buy(){let e=document.querySelector(`input[name="plan"]:checked`)?.value??Yi[0];if(!da()?.[e])return;let t=await ma(e);t===`done`?o(`/plus/confirmation?welcome=1`,{replace:!0}):t===`restored`?(Q(L(`plus.paywall.restored`)),o(`/plus`,{replace:!0})):t===`unavailable`?Q(L(`plus.paywall.nativeOnly`)):t===`pending`?Q(L(`plus.paywall.purchasePending`)):t===`failed`&&Q(L(`plus.paywall.purchaseFailed`))},notNow(){c(`/today`)},retryPrices(e,t){dy=`idle`,t.rerender()},async restore(e,t){await ba()?t.rerender():Q(L(`plus.paywall.nothingToRestore`))},async redeem(){let e=aa();await Im({title:L(`plus.redeem.title`),text:[L(`plus.redeem.single`,{store:e}),L(`plus.redeem.promo`,{store:e}),L(`plus.redeem.trial`,{store:e})],confirmLabel:L(`plus.redeem.open`,{store:e}),cancelLabel:L(`common.close`)})&&!Sa()&&Q(L(`plus.redeem.preview`,{store:e}))},async switchYearly(e,t){let n=aa();ia()&&!oa()&&await fa();let r=da()?.yearly;if(!await Im({title:L(`plus.change.title`),text:[r?L(`plus.change.price`,{price:Gp(r)}):L(`plus.change.noPrice`,{store:n}),L(`plus.change.billing`),L(`plus.change.confirm`,{store:n})],confirmLabel:L(`plus.change.continue`)}))return;let i=await ga(`yearly`);i===`done`?(Q(L(`plus.change.done`)),o(`/plus/confirmation`)):i===`ended`?(Q(L(`plus.change.ended`)),t.rerender()):i===`pending`?Q(L(`plus.paywall.purchasePending`)):i===`unavailable`?Q(L(`plus.paywall.nativeOnly`)):i===`failed`&&Q(L(`plus.change.failed`))},toToday(){o(`/today`,{replace:!0})},toWeather(){o(`/plus/weather`,{replace:!0})},async cancel(e,t){ia()?await wa():await Im({title:L(`plus.manage.cancelTitle`),text:L(`plus.manage.cancelText`),confirmLabel:L(`plus.manage.cancelConfirm`)})&&(Da(),t.rerender(),Q(L(`plus.manage.cancelled`)))}}},Sy=327,Cy=190,wy={top:12,right:8,bottom:26,left:42};function Ty({points:e,todayKey:t,label:n,legend:r,table:i}){let a=e.map(e=>e.pressure),o=Math.floor(Math.min(...a)/5)*5,s=Math.ceil(Math.max(...a)/5)*5,c=s-o>30?10:5,l=[];for(let e=o;e<=s;e+=c)l.push(e);let u=Sy-wy.left-wy.right,d=Cy-wy.top-wy.bottom,f=e=>Date.parse(`${e.date}T00:00:00Z`)/864e5,p=e.map(t=>({...t,index:f(t)-f(e[0])})),m=Math.max(p[p.length-1].index,1),h=e=>wy.left+e/m*u,g=e=>wy.top+(1-(e-o)/Math.max(s-o,1))*d,_=e=>e.map((t,n)=>{let r=`${h(t.index).toFixed(1)} ${g(t.pressure).toFixed(1)}`;return n&&t.index-e[n-1].index===1?`L${r}`:`M${r} L${r}`}).join(` `),v=Math.max(p.findIndex(e=>e.date===t),0),y=p.slice(0,v+1),b=p.slice(v),x=p[v],S=x.index,C=u/m,w=[0,v,e.length-1].filter((e,t,n)=>n.indexOf(e)===t&&(e===v||Math.abs(p[e].index-S)*C>44));return K`
    <div class="chart">
      <p class="chart__readout" aria-live="polite">${x.readout}</p>
      <svg class="chart__svg" viewBox="0 0 ${Sy} ${Cy}" role="img" aria-label="${n}">
        ${l.map(e=>K`
            <line class="chart__grid" x1="${wy.left}" x2="${Sy-wy.right}" y1="${g(e).toFixed(1)}" y2="${g(e).toFixed(1)}"></line>
            <text class="chart__tick" x="${wy.left-6}" y="${(g(e)+4).toFixed(1)}" text-anchor="end">${e}</text>`)}
        ${w.map(t=>K`<text class="chart__tick" x="${h(p[t].index).toFixed(1)}" y="${182}" text-anchor="${t===0?`start`:t===e.length-1?`end`:`middle`}">${p[t].tickLabel}</text>`)}
        <line class="chart__today" x1="${h(S).toFixed(1)}" x2="${h(S).toFixed(1)}" y1="${wy.top}" y2="${Cy-wy.bottom}"></line>
        <path class="chart__line" d="${_(y)}"></path>
        ${b.length>1?K`<path class="chart__line chart__line--forecast" d="${_(b)}"></path>`:``}
        ${p.filter(e=>e.episode).map(e=>K`<circle class="chart__dot" cx="${h(e.index).toFixed(1)}" cy="${g(e.pressure).toFixed(1)}" r="5"></circle>`)}
        <line class="chart__cross" x1="${h(S).toFixed(1)}" x2="${h(S).toFixed(1)}" y1="${wy.top}" y2="${Cy-wy.bottom}"></line>
        <circle class="chart__selected" cx="${h(S).toFixed(1)}" cy="${g(x.pressure).toFixed(1)}" r="5"></circle>
        ${p.map(e=>K`<rect class="chart__hit" x="${(h(e.index)-C/2).toFixed(1)}" y="0" width="${C.toFixed(1)}" height="${Cy-wy.bottom}"
            data-readout="${e.readout}" data-x="${h(e.index).toFixed(1)}" data-y="${g(e.pressure).toFixed(1)}"></rect>`)}
      </svg>
      <ul class="chart__legend" aria-label="${L(`plus.charts.legend`)}">
        ${r.map(e=>K`<li><span class="chart__key chart__key--${e.key}" aria-hidden="true"></span>${e.label}</li>`)}
      </ul>
      ${i}
    </div>`}function Ey({items:e,label:t,table:n,selected:r=e.length-1}){let i=Math.max(...e.map(e=>e.value),1),a=e.findIndex(e=>e.value===i);return K`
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
    </div>`}function Dy({head:e,rows:t}){return K`
    <details class="chart__table">
      <summary>${L(`plus.charts.showTable`)}</summary>
      <table class="data-table">
        <thead><tr>${e.map(e=>K`<th scope="col">${e}</th>`)}</tr></thead>
        <tbody>${t.map(e=>K`<tr>${e.map(e=>K`<td>${e}</td>`)}</tr>`)}</tbody>
      </table>
    </details>`}function Oy({grid:e,rowLabels:t,colLabels:n,label:r}){let i=Math.max(...e.flat(),1),a=e=>e===0?0:Math.ceil(e/i*3);return K`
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
    </div>`}function ky(e){let t=t=>{let n=document.elementFromPoint(t.clientX,t.clientY)?.closest?.(`[data-readout]`);if(!n||!e.contains(n))return;let r=n.closest(`.chart`);if(r.querySelector(`.chart__readout`).textContent=n.dataset.readout,n.matches(`.cols__col`)){r.querySelector(`.cols__col.is-selected`)?.classList.remove(`is-selected`),n.classList.add(`is-selected`);return}let i=r.querySelector(`.chart__cross`),a=r.querySelector(`.chart__selected`);i.setAttribute(`x1`,n.dataset.x),i.setAttribute(`x2`,n.dataset.x),a.setAttribute(`cx`,n.dataset.x),a.setAttribute(`cy`,n.dataset.y)};return e.addEventListener(`pointermove`,t),e.addEventListener(`click`,t),()=>{e.removeEventListener(`pointermove`,t),e.removeEventListener(`click`,t)}}var Ay=new URL(`openweather-logo-DYDLtN4d.png`,import.meta.url).href,jy=new URL(`openweather-logo-negative-ajDAZS8x.png`,import.meta.url).href,My=[14,30,90],Ny=`https://openweathermap.org/`;function Py(){return J({header:Y({back:`/plus`}),body:K`
      ${Np(`gauge`,{large:!0})}
      <h1 class="screen-title plus-after-badge" tabindex="-1">${L(`plus.features.weather.title`)}</h1>
      <p class="screen-lead">${L(`plus.weather.offLead`)}</p>
      <ul class="facts-list">${[[`gauge`,`plus.weather.factRecord`],[`mapPin`,`plus.weather.factLocation`],[`shield`,`plus.weather.factHealth`],[`x`,`plus.weather.factOff`]].map(([e,t])=>K`<li>${q(e,{size:22})}<span>${L(t)}</span></li>`)}</ul>
      <p class="section-sm"><a href="#/privacy-policy">${L(`consent.policyLink`)}</a></p>`,footer:X({label:L(`plus.weather.enable`),iconName:`mapPin`,action:`useLocation`,id:`weather-enable`,block:!0})})}function Fy(e){let t=e.pressureChange,n=t==null||Math.abs(t)<1?`minus`:t<0?`arrowDown`:`arrowUp`;return K`
    <section class="card weather-now" aria-labelledby="now-title">
      <h2 class="visually-hidden" id="now-title">${L(`plus.weather.today`)}</h2>
      <div class="weather-now__main">
        <span class="weather-now__pressure">${Zp(e.pressure)}</span>
        ${t==null?``:K`<span class="weather-now__change">${q(n,{size:18})}${L(`plus.weather.changeShort`,{value:em(t)})}</span>`}
      </div>
      <p class="weather-now__band">${L(`plus.weather.bands.${$p(e.pressure)}`)}</p>
      <dl class="weather-now__facts">
        <div><dt>${q(Jp[e.condition]??`cloud`,{size:18})}<span class="visually-hidden">${L(`plus.weather.condition`)}</span></dt><dd>${nm(e.condition)}</dd></div>
        <div><dt>${q(`thermometer`,{size:18})}<span class="visually-hidden">${L(`plus.weather.temperature`)}</span></dt><dd>${tm(e)}</dd></div>
        ${e.humidity==null?``:K`<div><dt>${q(`droplets`,{size:18})}<span class="visually-hidden">${L(`plus.weather.humidity`)}</span></dt><dd>${L(`plus.weather.humidityValue`,{value:e.humidity})}</dd></div>`}
      </dl>
    </section>`}function Iy(e){return K`
    <details class="pressure-scale">
      <summary>${L(`plus.weather.bandTitle`)}</summary>
      <ul class="pressure-scale__list">
        ${Qp.map(({key:t})=>K`
            <li class="pressure-scale__row${t===e?` is-current`:``}">
              <span class="pressure-scale__label">
                ${L(`plus.weather.bands.${t}`)}
                ${t===e?K`<span class="pressure-scale__now">${L(`plus.weather.bandNow`)}</span>`:``}
              </span>
              <span class="pressure-scale__range">${L(`plus.weather.bandRanges.${t}`)}</span>
            </li>`)}
      </ul>
      <p class="muted small">${L(`plus.weather.bandNote`)}</p>
    </details>`}function Ly(e){let t=k(),n=sp({from:k(j(new Date,-(e-1))),to:k(j(new Date,7))});if(n.length<2)return``;let r=e=>[e.date===t?L(`plus.forecast.today`):`${om(e.date)} ${am(A(e.date))}`,Zp(e.pressure),e.pressureChange==null?``:L(`plus.weather.changeShort`,{value:em(e.pressureChange)}),e.date>t?L(`plus.weather.forecastWord`):``,e.estimated?L(`plus.weather.estimateWord`):``,e.episode?L(`plus.weather.episodeWord`):``].filter(Boolean).join(` · `),i=n.map(e=>({date:e.date,pressure:e.pressure,episode:e.episode,tickLabel:e.date===t?L(`plus.forecast.today`):am(A(e.date)),readout:r(e)}));return K`
    <section class="section" aria-labelledby="chart-title">
      <h2 class="section-title" id="chart-title">${L(`plus.weather.chartTitle`)}</h2>
      ${Dp({name:`range`,legend:L(`insights.periodLabel`),selected:String(e),options:My.map(e=>({value:String(e),label:L(`plus.weather.rangeDays`,{n:e})}))})}
      ${Ty({points:i,todayKey:t,label:L(`plus.weather.chartLabel`,{n:e}),legend:[{key:`line`,label:L(`plus.weather.legendPressure`)},{key:`forecast`,label:L(`plus.weather.legendForecast`)},{key:`dot`,label:L(`plus.weather.legendEpisode`)}],table:Dy({head:[L(`plus.weather.colDay`),L(`plus.weather.colPressure`),L(`plus.weather.colChange`),L(`plus.weather.colEpisode`)],rows:n.map(e=>[am(A(e.date)),e.estimated?`${Zp(e.pressure)} (${L(`plus.weather.estimateWord`)})`:Zp(e.pressure),e.pressureChange==null?`–`:em(e.pressureChange),e.episode?L(`common.yes`):`–`])})})}
    </section>`}function Ry(){let e=[1,2,3,4,5,6,7].map(e=>oi(k(j(new Date,e)))).filter(Boolean);return e.length?K`
    <section class="section" aria-labelledby="fc-title">
      <h2 class="section-title" id="fc-title">${L(`plus.weather.forecastTitle`)}</h2>
      <ul class="weather-days">
        ${e.map(e=>K`
            <li class="weather-day">
              ${q(Jp[e.condition]??`cloud`,{size:22})}
              <span class="weather-day__main">
                <span class="weather-day__name">${om(e.date)}</span>
                <span class="weather-day__meta">${nm(e.condition)} · ${tm(e)}</span>
              </span>
              <span class="weather-day__pressure">
                <span>${Zp(e.pressure)}</span>
                ${e.pressureChange==null?``:K`<span class="weather-day__change">${em(e.pressureChange)}</span>`}
              </span>
            </li>`)}
      </ul>
    </section>`:``}function zy(){return K`
    <section class="section" aria-labelledby="link-title">
      <h2 class="section-title" id="link-title">${L(`plus.weather.linkTitle`)}</h2>
      <p class="muted">${L(`plus.weather.linkText`)}</p>
      <div class="section-sm">${X({label:L(`plus.weather.openFinder`),iconName:`search`,variant:`secondary`,action:`openFinder`,block:!0})}</div>
    </section>`}function By(e){let t=F().weather,n=My.includes(Number(e.query.range))?Number(e.query.range):14,r=oi(k());return J({header:Y({back:`/plus`}),body:K`
      <h1 class="screen-title" tabindex="-1">${L(`plus.features.weather.title`)}</h1>
      <p class="weather-place">${q(`mapPin`,{size:18})}<span>${L(`plus.weather.myLocation`)}</span></p>
      <p class="muted small">${L(ef()?`plus.weather.updated`:`plus.weather.stale`,{time:Lp(t.updatedAt)})}</p>
      ${r?Fy(r):K`<p class="empty section-sm">${L(`plus.weather.noData`)}</p>`}
      ${Iy(r?$p(r.pressure):null)}
      ${Ly(n)}
      ${Ry()}
      ${zy()}

      <section class="section" aria-labelledby="ws-title">
        <h2 class="section-title" id="ws-title">${L(`plus.weather.settings`)}</h2>
        <div class="list">
          <button type="button" class="list__row" data-action="useLocation">
            ${q(`refresh`)}
            <span class="list__text">
              <span class="list__label">${L(`plus.weather.updateLocation`)}</span>
              <span class="list__hint">${L(`plus.weather.factLocation`)}</span>
            </span>
          </button>
          <button type="button" class="list__row list__row--danger" data-action="turnOff">
            ${q(`x`)}
            <span class="list__text">
              <span class="list__label">${L(`plus.weather.turnOff`)}</span>
              <span class="list__hint">${L(`plus.weather.turnOffHint`)}</span>
            </span>
          </button>
        </div>
      </section>
      <p class="plus-source">
        <a class="weather-source" href="${Ny}" target="_blank" rel="noopener noreferrer">
          <img class="weather-source__logo weather-source__logo--light" src="${Ay}" alt="" width="196" height="84">
          <img class="weather-source__logo weather-source__logo--dark" src="${jy}" alt="" width="197" height="84">
          <span>${L(`plus.weather.attribution`)}</span>
        </a>
      </p>
      <p class="disclaimer">${q(`info`,{size:20})}<span>${L(`plus.weather.disclaimer`)}</span></p>`})}var Vy={render(e){return F().weather.enabled?By(e):Py()},mount(e){return ky(e)},onChange(e,t){e.name===`range`&&(s(`/plus/weather?range=${e.value}`),t.rerender())},actions:{async useLocation(e,t){e.disabled=!0,Q(L(`plus.weather.loading`));try{let{position:e,days:n}=await Qd();F().weather.enabled||si({source:jd,...e}),li(n,e),t.rerender(),Q(L(`plus.weather.enabled`))}catch(t){e.disabled=!1,Q(L(`plus.weather.errors.${[`denied`,`unavailable`,`setup`].includes(t.message)?t.message:`network`}`))}},openFinder(){o(`/plus/finder`)},async turnOff(e,t){await Im({title:L(`plus.weather.turnOffTitle`),text:L(`plus.weather.turnOffText`),confirmLabel:L(`plus.weather.turnOff`)})&&(ci(),jm(),t.rerender())}}},Hy={sleep:`bed`,steps:`footprints`,workouts:`dumbbell`};function Uy(){return J({header:Y({back:`/plus`}),body:K`
      ${Np(`watch`,{large:!0})}
      <h1 class="screen-title plus-after-badge" tabindex="-1">${L(`plus.features.health.title`)}</h1>
      <p class="screen-lead">${L(sm(`plus.health.lead`))}</p>
      <p class="plus-free section-sm">${L(`plus.health.browserOnly`)}</p>
      <p class="disclaimer">${q(`shield`,{size:20})}<span>${L(`plus.health.privacy`)}</span></p>`})}function Wy(){return J({form:!0,header:Y({back:`/plus`}),body:K`
      ${Np(`watch`,{large:!0})}
      <h1 class="screen-title plus-after-badge" tabindex="-1">${L(`plus.features.health.title`)}</h1>
      <p class="screen-lead">${L(sm(`plus.health.lead`))}</p>
      <section class="section" aria-labelledby="types-title">
        <h2 class="section-title" id="types-title">${L(`plus.health.typesTitle`)}</h2>
        <div class="list">
          ${nf.map(e=>Ap({name:`type-${e}`,label:L(`plus.health.types.${e}`),checked:!0,iconName:Hy[e]}))}
        </div>
        <p class="muted small section-sm">${L(`plus.health.typesHint`)}</p>
      </section>
      <p class="disclaimer">${q(`shield`,{size:20})}<span>${L(`plus.health.privacy`)}</span></p>`,footer:X({label:L(`plus.health.connectTo.${pf()}`),iconName:`watch`,action:`connect`,id:`health-connect`,block:!0})})}function Gy(e){return Array.from({length:e},(t,n)=>k(j(new Date,-(e-1-n))))}function Ky(){let{health:e}=F(),t=k(),n=ui(t),r=Ur(t),i=Gy(7),a=t=>e.types.includes(t),o=e=>`${om(e)} ${am(A(e))}`,s=L(`plus.health.noValue`),c=i.map(e=>{let t=ui(e)?.steps??null;return{label:im(A(e)).slice(0,2),value:t??0,display:t==null?``:rm(t),readout:`${o(e)} · ${t==null?s:L(`plus.health.stepsValue`,{value:rm(t)})}`}}),l=i.map(e=>{let t=Ur(e)?.minutes??0;return{label:im(A(e)).slice(0,2),value:t,display:t?Vp(t/60):``,readout:`${o(e)} · ${t?Up(t):s}`}}),u=[...i].reverse().map(e=>({date:e,workouts:ui(e)?.workouts??[]})).filter(e=>e.workouts.length);return J({header:Y({back:`/plus`}),body:K`
      <h1 class="screen-title" tabindex="-1">${L(`plus.features.health.title`)}</h1>
      <p class="weather-place">${q(`watch`,{size:18})}<span>${L(`plus.health.providers.${e.provider}`)}</span></p>
      ${e.lastSyncAt?K`<p class="muted small">${L(`plus.health.lastSync`,{time:Lp(e.lastSyncAt)})}</p>`:``}

      <div class="stats section-sm">
        ${a(`steps`)?K`<div class="stat"><span class="stat__value">${n?.steps==null?`–`:rm(n.steps)}</span><span class="stat__label">${L(`plus.health.stepsToday`)}</span></div>`:``}
        ${a(`sleep`)?K`<div class="stat"><span class="stat__value">${r?Up(r.minutes):`–`}</span><span class="stat__label">${L(`plus.health.sleepToday`)}</span></div>`:``}
      </div>

      ${a(`steps`)?K`<section class="section" aria-labelledby="steps-title">
            <h2 class="section-title" id="steps-title">${L(`plus.health.stepsWeek`)}</h2>
            ${Ey({items:c,label:L(`plus.health.stepsWeek`),table:Dy({head:[L(`plus.weather.colDay`),L(`plus.health.types.steps`)],rows:c.map(e=>[e.readout.split(` · `)[0],e.display||s])})})}
          </section>`:``}
      ${a(`sleep`)?K`<section class="section" aria-labelledby="sleep-title">
            <h2 class="section-title" id="sleep-title">${L(`plus.health.sleepWeek`)}</h2>
            ${Ey({items:l,label:L(`plus.health.sleepWeek`),table:Dy({head:[L(`plus.weather.colDay`),L(`plus.health.types.sleep`)],rows:l.map(e=>e.readout.split(` · `))})})}
          </section>`:``}
      ${a(`workouts`)?K`<section class="section" aria-labelledby="workouts-title">
            <h2 class="section-title" id="workouts-title">${L(`plus.health.workoutsWeek`)}</h2>
            ${u.length?K`<ul class="day-context">
                  ${u.map(e=>K`<li>${q(`dumbbell`,{size:20})}<span><strong>${o(e.date)}</strong> · ${e.workouts.map(pm).join(`, `)}</span></li>`)}
                </ul>`:K`<p class="muted small">${L(`plus.health.workoutsNone`)}</p>`}
          </section>`:``}

      <section class="section" aria-labelledby="types-title">
        <h2 class="section-title" id="types-title">${L(`plus.health.typesTitle`)}</h2>
        <div class="list">
          ${nf.map(t=>Ap({name:`type-${t}`,label:L(`plus.health.types.${t}`),checked:e.types.includes(t),iconName:Hy[t]}))}
        </div>
        <p class="muted small section-sm">${L(`plus.health.typesHint`)}</p>
      </section>

      <p class="disclaimer">${q(`shield`,{size:20})}<span>${L(`plus.health.privacy`)}</span></p>
      <div class="section">${X({label:L(`plus.health.disconnect`),variant:`outline`,iconName:`x`,action:`disconnect`,block:!0})}</div>`})}var qy={render(){return ff()?F().health.connected?Ky():Wy():Uy()},mount(e){return ky(e)},async onChange(e,t){if(!e.name?.startsWith(`type-`)||!F().health.connected)return;let n=e.name.slice(5),{types:r}=F().health;if(!e.checked)pi(r.filter(e=>e!==n)),t.rerender();else{e.disabled=!0;try{await xf(n)}catch(e){md(e)||Q(L(`plus.health.errors.denied`))}t.rerender()}},actions:{async connect(e,t){let n=nf.filter(e=>document.getElementById(`f-type-${e}`)?.checked);e.disabled=!0;try{await bf(n),t.rerender(),Q(L(`plus.health.connectedToast`))}catch(t){if(e.disabled=!1,md(t))return;Q(L(t.message===`unavailable`?`plus.health.errors.unavailable`:`plus.health.errors.denied`))}},async disconnect(e,t){if(!await Im({title:L(`plus.health.disconnectTitle`),text:[L(`plus.health.disconnectText`),L(`plus.health.revokeHint.${pf()}`)],confirmLabel:L(`plus.health.disconnect`)}))return;fi(),t.rerender();let n=await gf(),r=mf()&&!n;Q(L(`plus.health.disconnectedToast`),r?{actionLabel:L(`plus.health.openSettings`),onAction:hf}:{})}}},Jy=e=>Math.round(e*100);function Yy(e,t,n,r,i){return K`
    <div class="compare__row">
      <span class="compare__label">${e}</span>
      <span class="compare__value">${L(`plus.finder.ofDays`,{a:t,b:n})} · ${L(`plus.finder.percent`,{n:Jy(r)})}</span>
      <span class="bars__track" aria-hidden="true"><span class="bars__fill compare__fill--${i}" style="width:${Math.max(r*100,2)}%"></span></span>
    </div>`}function Xy(e){return K`
    <li class="finder-factor">
      <div class="finder-factor__head">
        ${q(e.icon,{size:22})}
        <h3 class="finder-factor__title">${L(`plus.finder.factors.${e.key}`)}</h3>
        <span class="strength strength--${e.strength}">${L(`plus.finder.strength.${e.strength}`)}</span>
      </div>
      ${e.strength===`few`?K`<p class="muted small">${L(`plus.finder.fewFactor`,{n:e.withDays})}</p>`:K`<div class="compare">
            ${Yy(L(`plus.finder.after`),e.withHard,e.withDays,e.rateWith,`with`)}
            ${Yy(L(`plus.finder.otherDays`),e.withoutHard,e.withoutDays,e.rateWithout,`without`)}
          </div>`}
    </li>`}var Zy={render(e){let t=Rf.includes(Number(e.query.days))?Number(e.query.days):180,n=Yf({days:t}),{weather:r,health:i}=F(),a=[r.enabled?null:{key:`weather`,href:`#/plus/weather`},i.connected?null:{key:`health`,href:`#/plus/health`}].filter(Boolean);return J({header:Y({back:`/insights`}),body:K`
        <h1 class="screen-title" tabindex="-1">${L(`plus.features.finder.title`)}</h1>
        <p class="screen-lead">${L(`plus.finder.lead`,{intensity:5})}</p>
        <p class="info-note">${q(`info`,{size:20})}<span>${L(`plus.finder.moreRecords`)}</span></p>
        <div class="insights-period">
          ${Dp({name:`days`,legend:L(`insights.periodLabel`),selected:String(t),options:Rf.map(e=>({value:String(e),label:L(`plus.periods.d${e}`)}))})}
        </div>

        ${n.enough?K`
              <p class="plus-summary">${L(`plus.finder.summary`,{hard:R(`plural.hardDays`,n.hardDays),days:R(`plural.days`,n.trackedDays)})}</p>
              <ul class="finder-factors">${n.factors.map(Xy)}</ul>`:K`
              <div class="coming">
                ${q(`search`,{size:40})}
                <p class="muted">${L(`plus.finder.notEnough`,{days:R(`plural.days`,n.trackedDays),hard:R(`plural.hardDays`,n.hardDays)})}</p>
              </div>`}

        ${a.length?K`<section class="section" aria-labelledby="more-title">
              <h2 class="section-title" id="more-title">${L(`plus.finder.moreTitle`)}</h2>
              <div class="list">
                ${a.map(e=>K`
                    <a class="list__row" href="${e.href}">
                      ${q(e.key===`weather`?`gauge`:`watch`)}
                      <span class="list__text">
                        <span class="list__label">${L(`plus.features.${e.key}.title`)}</span>
                        <span class="list__hint">${L(`plus.finder.more.${e.key}`)}</span>
                      </span>
                      ${q(`chevronRight`,{size:20})}
                    </a>`)}
              </div>
            </section>`:``}

        ${n.logged.length?K`<section class="section" aria-labelledby="logged-title">
              <h2 class="section-title" id="logged-title">${L(`plus.finder.loggedTitle`)}</h2>
              <p class="muted small">${L(`plus.finder.loggedLead`)}</p>
              ${ov(n.logged.slice(0,6),Nh)}
            </section>`:``}

        <section class="section" aria-labelledby="how-title">
          <h2 class="section-title" id="how-title">${L(`plus.finder.howTitle`)}</h2>
          <p class="muted small">${L(`plus.finder.howText`)}</p>
        </section>

        <p class="disclaimer">${q(`info`,{size:20})}<span>${L(`plus.finder.disclaimer`)}</span></p>`})},onChange(e,t){e.name===`days`&&(s(`/plus/finder?days=${e.value}`),t.rerender())}};async function Qy(){let e=await Em();return e||Q(L(`notifications.denied`)),e}function $y(){return J({header:Y({back:`/plus`}),body:K`
      ${Np(`bellRing`,{large:!0})}
      <h1 class="screen-title plus-after-badge" tabindex="-1">${L(`plus.features.forecast.title`)}</h1>
      <p class="screen-lead">${L(`plus.forecast.offLead`)}</p>
      <ul class="facts-list">${[[`gauge`,`plus.forecast.factWeather`],[`check`,`plus.forecast.factRecords`],[`bellRing`,`plus.forecast.factNotify`],[`x`,`plus.forecast.factOff`]].map(([e,t])=>K`<li>${q(e,{size:22})}<span>${L(t)}</span></li>`)}</ul>
      <p class="disclaimer">${q(`info`,{size:20})}<span>${L(`plus.forecast.disclaimer`)}</span></p>`,footer:X({label:L(`plus.forecast.enable`),iconName:`bellRing`,action:`enable`,block:!0})})}function eb(e){return K`
    <li class="outlook-day">
      <div class="outlook-day__head">
        <span class="outlook-day__name">${om(e.date)}<span class="outlook-day__date">${am(A(e.date))}</span></span>
        ${gm(e.level)}
      </div>
      ${e.signals.length?K`<ul class="outlook-signals">
            ${e.signals.slice(0,2).map(e=>K`<li><strong>${mm(e)}</strong></li>`)}
          </ul>`:K`<p class="muted small">${L(`plus.forecast.calmText`)}</p>`}
    </li>`}function tb(e){return K`
    <section class="section" aria-labelledby="alerts-title">
      <h2 class="section-title" id="alerts-title">${L(`plus.forecast.alertsTitle`)}</h2>
      ${Ep({name:`alerts`,type:`checkbox`,legend:L(`plus.forecast.alertsTitle`),options:Xf.map(e=>({value:e,label:L(`plus.forecast.alerts.${e}`)})),selected:e})}
      ${e.length?``:K`<p class="plus-summary">${L(`plus.forecast.alertsNone`)}</p>`}
    </section>`}function nb(){let{forecast:e,weather:t}=F(),n=Qf(),r=n.next,i=r?hm(r):null;return J({header:Y({back:`/plus`}),body:K`
      <h1 class="screen-title" tabindex="-1">${L(`plus.features.forecast.title`)}</h1>
      <p class="screen-lead">${L(`plus.forecast.lead`)}</p>

      ${t.enabled?``:K`<a class="list section-sm plus-prompt" href="#/plus/weather">
            <span class="list__row">
              ${q(`gauge`)}
              <span class="list__text">
                <span class="list__label">${L(`plus.forecast.weatherOff`)}</span>
                <span class="list__hint">${L(`plus.forecast.weatherOffHint`)}</span>
              </span>
              ${q(`chevronRight`,{size:20})}
            </span>
          </a>`}
      ${t.enabled&&!ef()?K`<p class="plus-summary">${L(`plus.forecast.staleForecast`)}</p>`:``}

      <ul class="outlook-days">${n.days.map(eb)}</ul>

      ${tb(e.alerts)}

      <section class="section" aria-labelledby="notify-title">
        <h2 class="section-title" id="notify-title">${L(`plus.forecast.notifyTitle`)}</h2>
        <div class="list">
          ${Ap({name:`notify`,label:L(`plus.forecast.notify`),hint:L(`plus.forecast.notifyHint`),checked:e.notify,iconName:`bell`})}
          ${e.notify?K`<div class="list__field">${Z({label:L(`plus.forecast.notifyTime`),name:`notifyTime`,type:`time`,value:e.time})}</div>`:``}
        </div>
        ${e.notify&&!i&&e.alerts.length?K`<p class="plus-summary">${L(`plus.forecast.nothingToNotify`)}</p>`:``}
        ${e.notify&&i?K`<div class="notif-preview">
              <p class="notif-preview__label">${L(`plus.forecast.previewLabel`)}</p>
              <div class="notif">
                <span class="notif__head">${q(`bellRing`,{size:18})}<strong>${L(`app.name`)}</strong><span>${e.time}</span></span>
                <strong class="notif__title">${L(`plus.forecast.cardTitle`,{day:om(r.date)})}</strong>
                <span>${mm(i)}</span>
              </div>
            </div>`:``}
      </section>

      <p class="disclaimer">${q(`info`,{size:20})}<span>${L(`plus.forecast.disclaimer`)}</span></p>
      <div class="section">${X({label:L(`plus.forecast.disable`),variant:`outline`,iconName:`x`,action:`disable`,block:!0})}</div>`})}var rb={render(){return F().forecast.enabled?nb():$y()},async onChange(e,t){if(e.name===`alerts`){let e=new Set([...document.querySelectorAll(`input[name="alerts"]:checked`)].map(e=>e.value));hi({alerts:Xf.filter(t=>e.has(t))}),jm(),t.rerender()}if(e.name===`notify`){let n=e.checked&&await Qy();hi({notify:n}),jm(),t.rerender(),n&&Ju(document.querySelector(`.notif-preview`))}e.name===`notifyTime`&&e.value&&(hi({time:e.value}),jm(),t.rerender())},actions:{async enable(e,t){hi({enabled:!0,notify:F().forecast.notify&&await Qy()}),jm(),t.rerender(),F().weather.enabled||Q(L(`plus.forecast.weatherOff`))},disable(){hi({enabled:!1}),jm(),o(`/plus`,{replace:!0})}}};function ib(e,t,n){if(e==null||t==null)return L(`plus.stats.noCompare`);let r=e-t;return Math.abs(r)<.05?L(`plus.stats.same`):L(r<0?`plus.stats.less`:`plus.stats.more`,{value:n(Math.abs(r))})}function ab(e){let{current:t,previous:n}=$f(e),r=e=>String(Math.round(e)),i=[{key:`symptomDays`,now:t.symptomDays,before:n.symptomDays,format:r},{key:`episodes`,now:t.episodeCount,before:n.episodeCount,format:r},{key:`avgIntensity`,now:t.avgIntensity,before:n.avgIntensity,format:Vp},{key:`avgDuration`,now:t.avgDurationMinutes,before:n.avgDurationMinutes,format:Up}];return K`
    <section class="section" aria-labelledby="cmp-title">
      <h2 class="section-title" id="cmp-title">${L(`plus.stats.compareTitle`)}</h2>
      <p class="muted small">${L(`plus.stats.compareLead`,{days:R(`plural.days`,e)})}</p>
      <ul class="compare-list">
        ${i.map(e=>{let t=e.now==null||e.before==null||Math.abs(e.now-e.before)<.05?`minus`:e.now<e.before?`arrowDown`:`arrowUp`;return K`
            <li class="compare-item">
              <span class="compare-item__label">${L(`insights.${e.key}`)}</span>
              <span class="compare-item__value${e.now==null?` compare-item__value--empty`:``}">${e.now==null?L(`insights.noValue`):e.format(e.now)}</span>
              <span class="compare-item__trend">${q(t,{size:16})}${ib(e.now,e.before,e.format)}</span>
            </li>`})}
      </ul>
    </section>`}function ob(){let e=ep(12),t=new Intl.DateTimeFormat(Na(),{month:`narrow`}),n=e.map(e=>({label:t.format(e.month),value:e.symptomDays,readout:`${Bp(e.month)} · ${L(`plus.stats.symptomDaysValue`,{n:e.symptomDays})} · ${R(`plural.episodes`,e.episodes)}`}));return K`
    <section class="section" aria-labelledby="trend-title">
      <h2 class="section-title" id="trend-title">${L(`plus.stats.trendTitle`)}</h2>
      ${Ey({items:n,label:L(`plus.stats.trendLabel`),table:Dy({head:[L(`plus.stats.colMonth`),L(`insights.symptomDays`),L(`insights.episodes`)],rows:e.map(e=>[Bp(e.month),e.symptomDays,e.episodes])})})}
    </section>`}function sb(e){let{grid:t,total:n}=rp(e);if(n<3)return``;let r=new Date(2024,0,1),i=new Intl.DateTimeFormat(Na(),{weekday:`short`}),a=Array.from({length:7},(e,t)=>{let n=i.format(j(r,t)).replace(`.`,``);return n.charAt(0).toLocaleUpperCase(Na())+n.slice(1)});return K`
    <section class="section" aria-labelledby="rhythm-title">
      <h2 class="section-title" id="rhythm-title">${L(`plus.stats.rhythmTitle`)}</h2>
      <p class="muted small">${L(`plus.stats.rhythmLead`,{n:R(`plural.episodes`,n)})}</p>
      ${Oy({grid:t,rowLabels:a,colLabels:tp.map(e=>L(`plus.stats.parts.${e}`)),label:L(`plus.stats.rhythmTitle`)})}
    </section>`}function cb(e){if(F().cycleTracking!==!0)return``;let{items:t,total:n,starts:r}=ip(e);if(n<3||r<2)return``;let i=e=>e===0?L(`plus.stats.cycleStart`):L(`plus.stats.cycleOffset`,{n:e>0?`+${e}`:`−${Math.abs(e)}`}),a=t.map(e=>({label:e.offset===0?`1.`:e.offset>0?`+${e.offset}`:`−${Math.abs(e.offset)}`,value:e.count,readout:`${i(e.offset)} · ${R(`plural.episodes`,e.count)}`}));return K`
    <section class="section" aria-labelledby="cycle-title">
      <h2 class="section-title" id="cycle-title">${L(`plus.stats.cycleTitle`)}</h2>
      <p class="muted small">${L(`plus.stats.cycleLead`,{n:r})}</p>
      ${Ey({items:a,selected:t.findIndex(e=>e.offset===0),label:L(`plus.stats.cycleTitle`),table:Dy({head:[L(`plus.stats.colCycleDay`),L(`insights.episodes`)],rows:t.map(e=>[i(e.offset),e.count])})})}
    </section>`}function lb(e){let{relief:t,impact:n}=ap(e);return K`
    ${t.length?K`<section class="section" aria-labelledby="relief-title">
          <h2 class="section-title" id="relief-title">${L(`plus.stats.reliefTitle`)}</h2>
          ${ov(t.slice(0,5),Ih)}
        </section>`:``}
    ${n.length?K`<section class="section" aria-labelledby="impact-title">
          <h2 class="section-title" id="impact-title">${L(`plus.stats.impactTitle`)}</h2>
          ${ov(n.slice(0,5),Lh)}
        </section>`:``}`}function ub(e){let t=op(e);if(!t.length)return``;let n=new Intl.DateTimeFormat(Na(),{month:`narrow`}),r=e=>zp(A(e));return K`
    <section class="section" aria-labelledby="med-title">
      <h2 class="section-title" id="med-title">${L(`plus.stats.medTitle`)}</h2>
      <p class="muted small">${L(`plus.stats.medLead`)}</p>
      <ul class="med-timeline">
        ${t.map(e=>{let t=e.months.map(e=>({label:n.format(e.month),value:e.count,display:String(e.count),readout:`${Bp(e.month)} · ${R(`plural.times`,e.count)}`})),i=[e.medication.startDate?L(`plus.stats.medSince`,{date:r(e.medication.startDate)}):``,L(`plus.stats.medTotal`,{count:R(`plural.times`,e.total),date:r(e.last)})].filter(Boolean);return K`
            <li class="med-timeline__item">
              <span class="med-timeline__name">${e.medication.name}</span>
              <span class="muted small">${i.join(` · `)}</span>
              ${Ey({items:t,label:`${L(`plus.stats.medTitle`)} · ${e.medication.name}`,table:Dy({head:[L(`plus.stats.colMonth`),L(`plus.stats.colCount`)],rows:e.months.map(e=>[Bp(e.month),e.count])})})}
            </li>`})}
      </ul>
      <p class="disclaimer">${q(`info`,{size:20})}<span>${L(`plus.stats.medDisclaimer`)}</span></p>
    </section>`}var db={render(e){let t=zf.includes(Number(e.query.days))?Number(e.query.days):180,n=Tf(t);return Of(Tf(365)).recordCount?J({header:Y({back:`/insights`}),body:K`
        <h1 class="screen-title" tabindex="-1">${L(`plus.features.stats.title`)}</h1>
        <div class="insights-period">
          ${Dp({name:`days`,legend:L(`insights.periodLabel`),selected:String(t),options:zf.map(e=>({value:String(e),label:L(`plus.periods.d${e}`)}))})}
        </div>
        ${ab(t)}
        ${ob()}
        ${sb(n)}
        ${cb(n)}
        ${lb(n)}
        ${ub(n)}
        <p class="disclaimer">${q(`info`,{size:20})}<span>${L(`insights.interpretation`)}</span></p>`}):J({header:Y({back:`/insights`}),body:K`
          <h1 class="screen-title" tabindex="-1">${L(`plus.features.stats.title`)}</h1>
          <div class="coming">
            ${q(`chart`,{size:40})}
            <p class="muted">${L(`plus.stats.empty`)}</p>
          </div>`})},mount(e){return ky(e)},onChange(e,t){e.name===`days`&&(s(`/plus/stats?days=${e.value}`),t.rerender())}},fb={render(){let e=ni(),t=[`plus.withdraw.stepForm`,`plus.withdraw.stepConfirm`,ti()?`plus.withdraw.stepAfterTrial`:`plus.withdraw.stepAfter`];return J({header:Y({back:`/plus`}),body:K`
        <h1 class="screen-title" tabindex="-1">${L(`plus.withdraw.title`)}</h1>
        <p class="screen-lead">${e?L(`plus.withdraw.lead`,{date:zp(e)}):L(`plus.withdraw.leadLate`)}</p>
        <ol class="steps-list">
          ${t.map(e=>K`<li>${L(e)}</li>`)}
        </ol>
        <p class="info-note">${q(`info`,{size:20})}<span>${L(`plus.withdraw.note`,{address:Te})}</span></p>`,footer:K`
        ${X({label:L(`plus.withdraw.openForm`),iconName:`externalLink`,action:`openForm`,block:!0,id:`withdraw-open`})}
        ${X({label:L(`common.cancel`),variant:`ghost`,action:`cancel`,block:!0})}`})},actions:{async openForm(){Q(L(`plus.withdraw.demoNote`))},cancel(){o(`/plus`,{replace:!0})}}},pb=!1,mb=!1;function hb(){let{plus:e}=F();e.active&&!e.confirmation&&(!ia()||oa()||mb)&&ai({text:vb(),termsVersion:Cv})}function gb(){let{plus:e}=F(),t=e.plan?da()?.[e.plan]:null,n=e.trialEndsAt,r=ri();return[[L(`plus.confirmation.plan`),e.plan?`${L(`plus.name`)} · ${L(`plus.plans.${e.plan}.name`)}`:L(`plus.name`)],[L(`plus.confirmation.price`),t?`${Gp(t)} ${L(`plus.plans.${e.plan}.per`)}`:L(`plus.confirmation.priceUnknown`,{store:aa()})],e.startedAt&&[L(`plus.confirmation.started`),zp(e.startedAt)],n&&[L(`plus.confirmation.trialEnd`),zp(n)],e.orderId&&[L(`plus.confirmation.order`),e.orderId],r&&[L(`plus.confirmation.withdrawUntil`),zp(r)]].filter(Boolean)}function _b(){let e=aa(),t=ri();return[[L(`plus.confirmation.providerTitle`),L(`plus.confirmation.providerText`,{email:Te})],[L(`plus.confirmation.renewalTitle`),L(`plus.confirmation.renewalText`,{store:e,manage:L(`plus.manage.manageStore`)})],[L(`plus.confirmation.withdrawalTitle`),L(`plus.confirmation.withdrawalText`,{date:t?zp(t):``,row:L(`plus.withdraw.row`),email:Te,store:e})],[L(`terms.formTitle`),L(`terms.formText`)]]}function vb(){let e=e=>e.toLocaleUpperCase(),t=`${L(`terms.title`)} (${L(`terms.version`,{version:Cv})})`;return[`${L(`plus.confirmation.title`)} - ${L(`plus.name`)}`,L(`plus.confirmation.created`,{time:Rp(new Date)}),L(`plus.confirmation.demoNote`),``,...gb().map(([e,t])=>`${e}: ${t}`),..._b().flatMap(([t,n])=>[``,e(t),n]),``,``,e(t),...Tv.flatMap(t=>[``,e(L(`terms.${t}Title`)),L(`terms.${t}Text`)]),``].filter(e=>e!==null).join(`
`)}n(`/start/language`,Wm),n(`/start/welcome`,Gm),n(`/start/privacy`,kv({onboarding:!0})),n(`/start/goals`,Xm),n(`/start/condition`,eh),n(`/profile/condition`,th),n(`/start/cycle`,ih),n(`/start/medications`,sh),n(`/start/medications/new`,dh({returnTo:`/start/medications`})),n(`/start/reminders`,lh),n(`/start/profile`,Lv),n(`/consent`,kv({onboarding:!1})),n(`/privacy-policy`,jv({key:`privacyPolicy`,sections:Sv,version:xv})),n(`/terms`,jv({key:`terms`,sections:Tv,version:Cv})),n(`/about`,jv({key:`about`,sections:wv,showAppVersion:!0,links:[{label:`about.source.link`,path:`/about/source`}]})),n(`/about/source`,Fv),n(`/security/pin`,$v),n(`/lock`,ay),n(`/damaged`,ly),n(`/today`,Jg),n(`/episode/:id`,$g),n(`/episode/:id/details/:step`,Bg),n(`/log/symptoms`,P_),n(`/log/intensity`,I_),n(`/log/details`,B_),n(`/symptom/:id`,H_),n(`/calendar`,iv),n(`/insights`,cv),n(`/report`,lv),n(`/report/view`,hv),n(`/sleep`,bv),n(`/treatment`,G_),n(`/treatment/new`,dh({returnTo:`/treatment`})),n(`/treatment/:id`,Y_),n(`/treatment/:id/edit`,dh({returnTo:e=>`/treatment/${e.params.id}`})),n(`/treatment/:id/intake`,Z_({mode:`new`})),n(`/intake/:id`,Z_({mode:`edit`})),n(`/medication-intake`,n_),n(`/profile`,g_),n(`/backup`,j_),n(`/plus`,xy),n(`/plus/weather`,Vy),n(`/plus/health`,qy),n(`/plus/finder`,Zy),n(`/plus/forecast`,rb),n(`/plus/stats`,db),n(`/plus/withdraw`,fb),n(`/plus/confirmation`,{render(e){let t=e.query.welcome===`1`,n=`/plus?welcome=1`,r=F().plus.confirmation;return J({header:Y({back:t?n:`/plus`}),body:K`
        <h1 class="screen-title" tabindex="-1">${L(`plus.confirmation.title`)}</h1>
        <p class="screen-lead">${L(`plus.confirmation.lead`)}</p>
        ${r?K`<p class="muted small">${L(`plus.confirmation.snapshotNote`,{time:Rp(new Date(r.savedAt))})}</p>`:``}
        ${F().plus.simulated?K`<p class="plus-demo">${jp(L(`plus.demoChip`),{neutral:!0})}<span>${L(`plus.confirmation.demoNote`)}</span></p>`:``}
        <dl class="facts">
          ${gb().map(([e,t])=>K`<div class="fact"><dt>${e}</dt><dd>${t}</dd></div>`)}
        </dl>
        <div class="policy">
          ${_b().map(([e,t],n)=>K`
              <section>
                <h2 class="section-title">${e}</h2>
                <p class="${n===3?`withdraw-text`:``}">${t}</p>
              </section>`)}
          <section>
            <h2 class="section-title">${L(`terms.title`)}</h2>
            <p>${L(`plus.confirmation.termsText`,{version:r?.termsVersion??`2026-11-27`})}</p>
            <p><a href="#/terms">${L(`plus.confirmation.termsOpen`)}</a></p>
          </section>
        </div>`,footer:K`
        ${X({label:L(`plus.confirmation.save`),variant:t?`secondary`:`primary`,iconName:`download`,action:`save`,block:!0})}
        ${t?X({label:L(`common.continue`),action:`continue`,data:{to:n},block:!0}):``}`})},mount(e,t){hb(),!(!ia()||oa()||pb)&&(pb=!0,fa().then(e=>{mb=!0,hb(),e&&r().path===`/plus/confirmation`&&t.rerender()}))},actions:{async save(){try{let e=`${L(`plus.confirmation.fileName`)}-${k()}.txt`;await pd(()=>ft(e,F().plus.confirmation?.text??vb(),`text/plain;charset=utf-8`),`share`)&&Q(L(`plus.confirmation.saved`))}catch(e){if(md(e))return;console.error(`[confirmation] Potvrdenie sa nepodarilo uložiť`,e),Q(L(`plus.confirmation.saveFailed`))}},continue(e){o(e.dataset.to,{replace:!0})}}});var yb=[`/privacy-policy`,`/terms`,`/security/pin`],bb=[`/consent`,`/privacy-policy`,`/terms`];function xb(e){return Td()?_d()?e===`/damaged`?null:`/damaged`:e===`/lock`||e===`/damaged`?`/today`:F().language?tr()?e===`/`||e.startsWith(`/start/`)?`/today`:Ev()?e.startsWith(`/log/`)&&!rg()?`/today`:e.startsWith(`/plus/`)&&!I()?`/plus?from=${e.split(`/`)[2]}`:null:bb.includes(e)?null:`/consent`:e.startsWith(`/start/`)||yb.includes(e)?null:`/start/welcome`:e===`/start/language`?null:`/start/language`:(Od(e),e===`/lock`?null:`/lock`)}var Sb=document.getElementById(`app`),Cb=null,wb={render:()=>J({body:K`
        <h1 class="screen-title" tabindex="-1">${L(`failure.title`)}</h1>
        <p class="screen-lead">${L(`failure.text`)}</p>`,footer:K`
        ${X({label:L(`failure.retry`),action:`retry`,block:!0})}
        ${X({label:L(`failure.backup`),variant:`secondary`,action:`toBackup`,block:!0})}
        ${X({label:L(`failure.home`),variant:`ghost`,action:`toHome`,block:!0})}`}),actions:{retry:()=>Tb(),toBackup:()=>r().path===`/backup`?Tb():o(`/backup`),toHome:()=>r().path===`/today`?Tb():o(`/today`,{replace:!0})}};function Tb({navigation:e=!0}={}){let{path:t,query:n}=r(),i=xb(t);if(i)return o(i,{replace:!0});let s=a(t);if(!s)return o(`/today`,{replace:!0});let c=e?null:document.activeElement?.id,l=e?0:Sb.querySelector(`.screen__body`)?.scrollTop??0;Cb?.cleanup?.();let u=document.getElementById(`dialog`);e&&u.open&&u.close();let d={params:s.params,query:n,rerender:()=>Tb({navigation:!1})},f=s.screen,p;try{p=String(f.render(d))}catch(e){console.error(`[main] Obrazovku ${t} sa nepodarilo vykresliť`,e),f=wb,p=String(f.render(d))}Sb.innerHTML=p,Cb={screen:f,ctx:d,cleanup:f.mount?.(Sb,d)};let m=Sb.querySelector(`.screen__body`);Eb(),m&&(m.scrollTop=l),e?(Sb.querySelector(`.screen-title`)?.focus({preventScroll:!0}),Ku(Sb)):c&&document.getElementById(c)?.focus({preventScroll:!0}),e&&Ab()}function Eb(){let e=Sb.querySelector(`.screen__body`),t=Sb.querySelector(`.storage-alert`),n=r().path;if(!(e&&Pt()&&Td()&&!_d()&&n!==`/lock`)){t?.remove();return}if(t)return;let i=tr()&&Ev()&&n!==`/backup`;e.insertAdjacentHTML(`afterbegin`,String(K`
      <div class="storage-alert" role="alert">
        ${q(`info`,{size:20})}
        <div class="storage-alert__content">
          <p>${L(`storageAlert.text`)}</p>
          ${i?K`<button type="button" class="link-btn storage-alert__action" data-action="storageBackup">${L(`storageAlert.action`)}</button>`:``}
        </div>
      </div>`))}Ft(()=>Eb());var Db=[`/today`,`/calendar`,`/profile`,`/plus`,`/plus/weather`,`/plus/health`,`/plus/forecast`],Ob=!1,kb=!1;async function Ab(){if(Ob||!Td()||_d()||!tr()||!Ev())return;Ob=!0;let e=!1,t=!1,n=!1;try{e=await ya(),I()&&([t,n]=await Promise.all([$d(),Sf()]))}catch(e){console.error(`[main] Aktuálne údaje sa nepodarilo obnoviť`,e)}finally{Ob=!1}Td()&&((!kb||e||t)&&(kb=!0,Mm()),e&&Ca()?o(`/plus/confirmation?welcome=1`,{replace:!0}):(e||t||n)&&Db.includes(r().path)&&Tb({navigation:!1}))}var jb={back:e=>c(e.dataset.fallback||`/today`),storageBackup:()=>o(`/backup`),startEpisode:()=>{o(`/episode/${Nr().id}?new=1`)},stopEpisode:(e,t)=>{let{id:n}=e.dataset;Fr(n),t.rerender(),Q(L(`episode.endedToast`),{actionLabel:L(`common.undo`),onAction:()=>{Rr(n),t.rerender()}})}};Sb.addEventListener(`click`,e=>{let t=e.target.closest(`a[target="_blank"]`);if(t&&He()){e.preventDefault(),lt(t.href);return}let n=e.target.closest(`a[href^="#/"]`);if(n){e.preventDefault(),o(n.getAttribute(`href`).slice(1),{replace:n.hasAttribute(`data-replace`)});return}let r=e.target.closest(`[data-action]`);if(!r||!Cb)return;let i=Cb.screen.actions?.[r.dataset.action]??jb[r.dataset.action];i&&(e.preventDefault(),i(r,Cb.ctx,e))}),Sb.addEventListener(`submit`,e=>{e.preventDefault(),Cb?.screen.onSubmit?.(e.target,Cb.ctx,e)}),Sb.addEventListener(`change`,e=>{e.target.matches(`.option input`)&&qu(e.target),Cb?.screen.onChange?.(e.target,Cb.ctx,e)}),Sb.addEventListener(`input`,e=>{kp(e.target),Cb?.screen.onInput?.(e.target,Cb.ctx,e)});var Mb=0,Nb=0,Pb=null;function Fb(){clearTimeout(Pb),Mb=0,Ed(r().path),pt(),o(`/lock`,{replace:!0})}function Ib(e){if(e&&Ab(),!Wt()||!Td())clearTimeout(Pb),Mb=0;else if(e)clearTimeout(Pb),ld(Mb,Nb,Date.now())?Fb():Mb=0;else{if(Mb)return;Mb=Date.now(),Nb=cd(F().autoLockMinutes,fd()),Nb===0?Fb():Pb=setTimeout(()=>Mb&&Td()&&Fb(),Nb)}}document.addEventListener(`visibilitychange`,()=>Ib(!document.hidden));var Lb=[`/today`,`/lock`,`/damaged`,`/consent`,`/start/language`];function Rb(){let e=document.getElementById(`dialog`);e.open?e.close():Lb.includes(r().path)?Me.exitApp():c(`/today`)}He()&&(Me.addListener(`appStateChange`,({isActive:e})=>Ib(e)),Me.addListener(`backButton`,Rb));async function zb(){await Bt(),await wd(),history.state||history.replaceState({index:0},``,location.href),l(()=>Tb()),pt()}zb();export{g as n,C as r,Re as t};