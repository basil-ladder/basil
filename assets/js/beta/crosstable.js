(()=>{function e(e,t,n,s){Object.defineProperty(e,t,{get:n,set:s,enumerable:!0,configurable:!0})}var t=globalThis,n={},s={},r=t.parcelRequire9829;null==r&&((r=function(e){if(e in n)return n[e].exports;if(e in s){var t=s[e];delete s[e];var r={id:e,exports:{}};return n[e]=r,t.call(r.exports,r,r.exports),r.exports}var i=Error("Cannot find module '"+e+"'");throw i.code="MODULE_NOT_FOUND",i}).register=function(e,t){s[e]=t},t.parcelRequire9829=r);var i=r.register;i("aPsVO",function(t,n){e(t.exports,"html",()=>a),e(t.exports,"render",()=>r("cFPH9").render);/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */var s=r("iUyab"),i=r("eDnSP");r("iYB8H"),r("ixdbG"),r("gIbhF"),r("3jJxF"),r("cFPH9"),r("jZRBD"),r("lUGvn"),r("8AGqo"),"undefined"!=typeof window&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");let a=(e,...t)=>new i.TemplateResult(e,t,"html",s.defaultTemplateProcessor)}),i("iUyab",function(t,n){e(t.exports,"defaultTemplateProcessor",()=>i);/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */var s=r("3jJxF");let i=new class{handleAttributeExpressions(e,t,n,r){let i=t[0];return"."===i?new s.PropertyCommitter(e,t.slice(1),n).parts:"@"===i?[new s.EventPart(e,t.slice(1),r.eventContext)]:"?"===i?[new s.BooleanAttributePart(e,t.slice(1),n)]:new s.AttributeCommitter(e,t,n).parts}handleTextExpression(e){return new s.NodePart(e)}}}),i("3jJxF",function(t,n){e(t.exports,"AttributeCommitter",()=>u),e(t.exports,"NodePart",()=>m),e(t.exports,"BooleanAttributePart",()=>g),e(t.exports,"PropertyCommitter",()=>f),e(t.exports,"EventPart",()=>_);/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */var s=r("iYB8H"),i=r("ixdbG"),a=r("gIbhF"),o=r("lUGvn"),l=r("eDnSP"),d=r("8AGqo");let c=e=>null===e||!("object"==typeof e||"function"==typeof e),h=e=>Array.isArray(e)||!!(e&&e[Symbol.iterator]);class u{constructor(e,t,n){this.dirty=!0,this.element=e,this.name=t,this.strings=n,this.parts=[];for(let e=0;e<n.length-1;e++)this.parts[e]=this._createPart()}_createPart(){return new p(this)}_getValue(){let e=this.strings,t=e.length-1,n=this.parts;if(1===t&&""===e[0]&&""===e[1]){let e=n[0].value;if("symbol"==typeof e)return String(e);if("string"==typeof e||!h(e))return e}let s="";for(let r=0;r<t;r++){s+=e[r];let t=n[r];if(void 0!==t){let e=t.value;if(c(e)||!h(e))s+="string"==typeof e?e:String(e);else for(let t of e)s+="string"==typeof t?t:String(t)}}return s+e[t]}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}}class p{constructor(e){this.value=void 0,this.committer=e}setValue(e){e===a.noChange||c(e)&&e===this.value||(this.value=e,(0,s.isDirective)(e)||(this.committer.dirty=!0))}commit(){for(;(0,s.isDirective)(this.value);){let e=this.value;this.value=a.noChange,e(this)}this.value!==a.noChange&&this.committer.commit()}}class m{constructor(e){this.value=void 0,this.__pendingValue=void 0,this.options=e}appendInto(e){this.startNode=e.appendChild((0,d.createMarker)()),this.endNode=e.appendChild((0,d.createMarker)())}insertAfterNode(e){this.startNode=e,this.endNode=e.nextSibling}appendIntoPart(e){e.__insert(this.startNode=(0,d.createMarker)()),e.__insert(this.endNode=(0,d.createMarker)())}insertAfterPart(e){e.__insert(this.startNode=(0,d.createMarker)()),this.endNode=e.endNode,e.endNode=this.startNode}setValue(e){this.__pendingValue=e}commit(){if(null===this.startNode.parentNode)return;for(;(0,s.isDirective)(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=a.noChange,e(this)}let e=this.__pendingValue;e!==a.noChange&&(c(e)?e!==this.value&&this.__commitText(e):e instanceof l.TemplateResult?this.__commitTemplateResult(e):e instanceof Node?this.__commitNode(e):h(e)?this.__commitIterable(e):e===a.nothing?(this.value=a.nothing,this.clear()):this.__commitText(e))}__insert(e){this.endNode.parentNode.insertBefore(e,this.endNode)}__commitNode(e){this.value!==e&&(this.clear(),this.__insert(e),this.value=e)}__commitText(e){let t=this.startNode.nextSibling,n="string"==typeof(e=null==e?"":e)?e:String(e);t===this.endNode.previousSibling&&3===t.nodeType?t.data=n:this.__commitNode(document.createTextNode(n)),this.value=e}__commitTemplateResult(e){let t=this.options.templateFactory(e);if(this.value instanceof o.TemplateInstance&&this.value.template===t)this.value.update(e.values);else{let n=new o.TemplateInstance(t,e.processor,this.options),s=n._clone();n.update(e.values),this.__commitNode(s),this.value=n}}__commitIterable(e){let t;Array.isArray(this.value)||(this.value=[],this.clear());let n=this.value,s=0;for(let r of e)void 0===(t=n[s])&&(t=new m(this.options),n.push(t),0===s?t.appendIntoPart(this):t.insertAfterPart(n[s-1])),t.setValue(r),t.commit(),s++;s<n.length&&(n.length=s,this.clear(t&&t.endNode))}clear(e=this.startNode){(0,i.removeNodes)(this.startNode.parentNode,e.nextSibling,this.endNode)}}class g{constructor(e,t,n){if(this.value=void 0,this.__pendingValue=void 0,2!==n.length||""!==n[0]||""!==n[1])throw Error("Boolean attributes can only contain a single expression");this.element=e,this.name=t,this.strings=n}setValue(e){this.__pendingValue=e}commit(){for(;(0,s.isDirective)(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=a.noChange,e(this)}if(this.__pendingValue===a.noChange)return;let e=!!this.__pendingValue;this.value!==e&&(e?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=e),this.__pendingValue=a.noChange}}class f extends u{constructor(e,t,n){super(e,t,n),this.single=2===n.length&&""===n[0]&&""===n[1]}_createPart(){return new v(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}}class v extends p{}let x=!1;(()=>{try{let e={get capture(){return x=!0,!1}};window.addEventListener("test",e,e),window.removeEventListener("test",e,e)}catch(e){}})();class _{constructor(e,t,n){this.value=void 0,this.__pendingValue=void 0,this.element=e,this.eventName=t,this.eventContext=n,this.__boundHandleEvent=e=>this.handleEvent(e)}setValue(e){this.__pendingValue=e}commit(){for(;(0,s.isDirective)(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=a.noChange,e(this)}if(this.__pendingValue===a.noChange)return;let e=this.__pendingValue,t=this.value,n=null==e||null!=t&&(e.capture!==t.capture||e.once!==t.once||e.passive!==t.passive),r=null!=e&&(null==t||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),r&&(this.__options=b(e),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=e,this.__pendingValue=a.noChange}handleEvent(e){"function"==typeof this.value?this.value.call(this.eventContext||this.element,e):this.value.handleEvent(e)}}let b=e=>e&&(x?{capture:e.capture,passive:e.passive,once:e.once}:e.capture)}),i("iYB8H",function(t,n){e(t.exports,"isDirective",()=>r);/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */let s=new WeakMap,r=e=>"function"==typeof e&&s.has(e)}),i("ixdbG",function(t,n){e(t.exports,"isCEPolyfill",()=>s),e(t.exports,"reparentNodes",()=>r),e(t.exports,"removeNodes",()=>i);/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */let s="undefined"!=typeof window&&null!=window.customElements&&void 0!==window.customElements.polyfillWrapFlushCallback,r=(e,t,n=null,s=null)=>{for(;t!==n;){let n=t.nextSibling;e.insertBefore(t,s),t=n}},i=(e,t,n=null)=>{for(;t!==n;){let n=t.nextSibling;e.removeChild(t),t=n}}}),i("gIbhF",function(t,n){e(t.exports,"noChange",()=>s),e(t.exports,"nothing",()=>r);/**
 * @license
 * Copyright (c) 2018 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */let s={},r={}}),i("lUGvn",function(t,n){e(t.exports,"TemplateInstance",()=>a);/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */var s=r("ixdbG"),i=r("8AGqo");class a{constructor(e,t,n){this.__parts=[],this.template=e,this.processor=t,this.options=n}update(e){let t=0;for(let n of this.__parts)void 0!==n&&n.setValue(e[t]),t++;for(let e of this.__parts)void 0!==e&&e.commit()}_clone(){let e;let t=s.isCEPolyfill?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),n=[],r=this.template.parts,a=document.createTreeWalker(t,133,null,!1),o=0,l=0,d=a.nextNode();for(;o<r.length;){if(e=r[o],!(0,i.isTemplatePartActive)(e)){this.__parts.push(void 0),o++;continue}for(;l<e.index;)l++,"TEMPLATE"===d.nodeName&&(n.push(d),a.currentNode=d.content),null===(d=a.nextNode())&&(a.currentNode=n.pop(),d=a.nextNode());if("node"===e.type){let e=this.processor.handleTextExpression(this.options);e.insertAfterNode(d.previousSibling),this.__parts.push(e)}else this.__parts.push(...this.processor.handleAttributeExpressions(d,e.name,e.strings,this.options));o++}return s.isCEPolyfill&&(document.adoptNode(t),customElements.upgrade(t)),t}}}),i("8AGqo",function(t,n){e(t.exports,"marker",()=>s),e(t.exports,"nodeMarker",()=>r),e(t.exports,"boundAttributeSuffix",()=>a),e(t.exports,"Template",()=>o),e(t.exports,"lastAttributeNameRegex",()=>h),e(t.exports,"createMarker",()=>c),e(t.exports,"isTemplatePartActive",()=>d);/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */let s=`{{lit-${String(Math.random()).slice(2)}}}`,r=`<!--${s}-->`,i=RegExp(`${s}|${r}`),a="$lit$";class o{constructor(e,t){this.parts=[],this.element=t;let n=[],r=[],o=document.createTreeWalker(t.content,133,null,!1),d=0,u=-1,p=0,{strings:m,values:{length:g}}=e;for(;p<g;){let e=o.nextNode();if(null===e){o.currentNode=r.pop();continue}if(u++,1===e.nodeType){if(e.hasAttributes()){let t=e.attributes,{length:n}=t,s=0;for(let e=0;e<n;e++)l(t[e].name,a)&&s++;for(;s-- >0;){let t=h.exec(m[p])[2],n=t.toLowerCase()+a,s=e.getAttribute(n);e.removeAttribute(n);let r=s.split(i);this.parts.push({type:"attribute",index:u,name:t,strings:r}),p+=r.length-1}}"TEMPLATE"===e.tagName&&(r.push(e),o.currentNode=e.content)}else if(3===e.nodeType){let t=e.data;if(t.indexOf(s)>=0){let s=e.parentNode,r=t.split(i),o=r.length-1;for(let t=0;t<o;t++){let n;let i=r[t];if(""===i)n=c();else{let e=h.exec(i);null!==e&&l(e[2],a)&&(i=i.slice(0,e.index)+e[1]+e[2].slice(0,-a.length)+e[3]),n=document.createTextNode(i)}s.insertBefore(n,e),this.parts.push({type:"node",index:++u})}""===r[o]?(s.insertBefore(c(),e),n.push(e)):e.data=r[o],p+=o}}else if(8===e.nodeType){if(e.data===s){let t=e.parentNode;(null===e.previousSibling||u===d)&&(u++,t.insertBefore(c(),e)),d=u,this.parts.push({type:"node",index:u}),null===e.nextSibling?e.data="":(n.push(e),u--),p++}else{let t=-1;for(;-1!==(t=e.data.indexOf(s,t+1));)this.parts.push({type:"node",index:-1}),p++}}}for(let e of n)e.parentNode.removeChild(e)}}let l=(e,t)=>{let n=e.length-t.length;return n>=0&&e.slice(n)===t},d=e=>-1!==e.index,c=()=>document.createComment(""),h=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/}),i("eDnSP",function(t,n){e(t.exports,"TemplateResult",()=>l),e(t.exports,"SVGTemplateResult",()=>d);/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */var s=r("ixdbG"),i=r("8AGqo");let a=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:e=>e}),o=` ${i.marker} `;class l{constructor(e,t,n,s){this.strings=e,this.values=t,this.type=n,this.processor=s}getHTML(){let e=this.strings.length-1,t="",n=!1;for(let s=0;s<e;s++){let e=this.strings[s],r=e.lastIndexOf("<!--");n=(r>-1||n)&&-1===e.indexOf("-->",r+1);let a=(0,i.lastAttributeNameRegex).exec(e);null===a?t+=e+(n?o:i.nodeMarker):t+=e.substr(0,a.index)+a[1]+a[2]+i.boundAttributeSuffix+a[3]+i.marker}return t+this.strings[e]}getTemplateElement(){let e=document.createElement("template"),t=this.getHTML();return void 0!==a&&(t=a.createHTML(t)),e.innerHTML=t,e}}class d extends l{getHTML(){return`<svg>${super.getHTML()}</svg>`}getTemplateElement(){let e=super.getTemplateElement(),t=e.content,n=t.firstChild;return t.removeChild(n),(0,s.reparentNodes)(t,n.firstChild),e}}}),i("cFPH9",function(t,n){e(t.exports,"render",()=>l);/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */var s=r("ixdbG"),i=r("3jJxF"),a=r("jZRBD");let o=new WeakMap,l=(e,t,n)=>{let r=o.get(t);void 0===r&&((0,s.removeNodes)(t,t.firstChild),o.set(t,r=new i.NodePart(Object.assign({templateFactory:a.templateFactory},n))),r.appendInto(t)),r.setValue(e),r.commit()}}),i("jZRBD",function(t,n){e(t.exports,"templateFactory",()=>i);/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */var s=r("8AGqo");function i(e){let t=a.get(e.type);void 0===t&&(t={stringsArray:new WeakMap,keyString:new Map},a.set(e.type,t));let n=t.stringsArray.get(e.strings);if(void 0!==n)return n;let r=e.strings.join(s.marker);return void 0===(n=t.keyString.get(r))&&(n=new s.Template(e,e.getTemplateElement()),t.keyString.set(r,n)),t.stringsArray.set(e.strings,n),n}let a=new Map}),i("45wDp",function(t,n){e(t.exports,"dataBaseUrl",()=>i),e(t.exports,"racecol",()=>a),e(t.exports,"racename",()=>o),e(t.exports,"rankcol",()=>l),e(t.exports,"icon",()=>d),e(t.exports,"raceDice",()=>c),e(t.exports,"formatMinutes",()=>h),e(t.exports,"isRecentUpdate",()=>u),e(t.exports,"prepareRankingBot",()=>p),e(t.exports,"rankValue",()=>g),e(t.exports,"sortByRank",()=>f);var s=r("aPsVO");let i="https://data.basil-ladder.net/";function a(e){switch(e){case"PROTOSS":case"P":return"race_protoss";case"ZERG":case"Z":return"race_zerg";case"TERRAN":case"T":return"race_terran";case"RANDOM":case"R":return"race_random";default:return"race_unknown"}}function o(e){switch(e){case"PROTOSS":case"P":return"Protoss";case"ZERG":case"Z":return"Zerg";case"TERRAN":case"T":return"Terran";case"RANDOM":case"R":return"Random";default:return"Unknown"}}function l(e){return"rank_"+e.toLowerCase()}let d=(e,t)=>(0,s.html)`<svg class="icon ${t||""}" aria-hidden="true"><use href="/assets/icons.svg#${e}"></use></svg>`,c=e=>(0,s.html)`<span class="race-dice" title=${e}>${d("dice")}</span>`;function h(e){let t=Math.round(e);return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")}function u(e){return e.enabled&&e.lastUpdated&&Date.now()-e.lastUpdated<432e6}function p(e){"UNRANKED"===e.rank&&(e.rank="U"),"UNRANKED"===e.previousRank&&(e.previousRank="U");let t=e.wonInWindow+e.lostInWindow;return e.win7=t>0?e.wonInWindow/t:null,e.lastUpdated=e.lastUpdated>0?new Date(1e3*e.lastUpdated):null,e}let m={S:0,A:1,B:2,C:3,D:4,E:5,F:6};function g(e){return e in m?m[e]:99999}function f(e){e.sort((e,t)=>{if(e.enabled!==t.enabled)return e.enabled?-1:1;let n=e.won+e.lost,s=t.won+t.lost;return n<30&&s>=30?1:s<30&&n>=30?-1:g(e.rank)!==g(t.rank)?g(e.rank)-g(t.rank):e.rating!==t.rating?t.rating-e.rating:e.win7!==t.win7?(t.win7??-1)-(e.win7??-1):t.won-e.won})}});var a=r("aPsVO"),o=r("cFPH9"),l=r("45wDp");let d=document.getElementById("crosstableControls"),c=document.getElementById("crosstable"),h=[[7,"7 days"],[30,"30 days"],[90,"90 days"],[180,"180 days"],[null,"All"]],u=new URLSearchParams(location.search),p=new Set(u.getAll("bot")),m=Number(u.get("range")),g={range:h.some(([e])=>e&&e===m)?m:null,enabledOnly:!0,minElo:"",maxElo:""},f=new Map,v=e=>String(e).replace(/[&<>"]/g,e=>"&#"+e.charCodeAt(0)+";");function x(e,t){let n="dark"===document.documentElement.getAttribute("data-theme"),s='<table class="crosstable-grid" style="--cols: '+t.length+'"><thead><tr><th class="corner">Bot</th><th class="elo">ELO</th>';for(let e of t)s+='<th class="colhead '+(0,l.racecol)(e.race)+'"><div>'+v(e.name)+"</div></th>";return s+="</tr></thead><tbody>",t.forEach((r,i)=>{for(let a of(s+='<tr><th class="rowhead '+(0,l.racecol)(r.race)+'"><div><span class="pos">'+(i+1)+'</span><a href="/bot.html?bot='+encodeURIComponent(r.name)+'" title="'+v(r.name)+'">'+v(r.name)+'</a></div></th><th class="elo">'+(r.rating||"")+"</th>",t)){let t=e.botinfos[r.i].vsBotIdxWon[a.i],i=e.botinfos[a.i].vsBotIdxWon[r.i];r===a?s+='<td class="self"></td>':t+i===0?s+="<td></td>":s+='<td style="background:'+function(e,t,n){let s;let r=e+1,i=t+1,a=Math.min(1,i/r*(i/r)),o=Math.min(1,r/i*(r/i));if(n){let[e,t]=r>=i?[[51,133,255],a]:[[255,153,51],o];s=e.map((e,n)=>e*(1-t)+[160,160,170][n]*t)}else s=[255*a,255*o,255*Math.min(o,a)].map(Math.ceil);let l=n?[26,26,46]:[255,255,255];return"rgb("+s.map((e,t)=>Math.round(.8*e+.2*l[t])).join(",")+")"}(t,i,n)+'">'+t+"–"+i+"</td>"}s+="</tr>"}),s+"</tbody></table>"}let _=null;function b(){let e=g.range;(f.has(e)||f.set(e,fetch(l.dataBaseUrl+"stats/botVsBot"+(e?"_"+e:"")+".json").then(e=>{if(!e.ok)throw Error(e.status);return e.json()})),f.get(e)).then(t=>{if(g.range!==e)return;let n=function(e){let t=Number(g.minElo)||0,n=Number(g.maxElo)||1/0,s=p.size?e=>p.has(e.name):e=>(!g.enabledOnly||e.enabled)&&(!e.rating||e.rating>=t&&e.rating<=n);return e.botinfos.map((e,t)=>({name:e.name,race:e.race,rating:e.rating,enabled:e.enabled,i:t})).filter(s).sort((e,t)=>t.enabled-e.enabled||t.rating-e.rating)}(t);_={data:t,bots:n},c.innerHTML=n.length?x(t,n):'<p class="no-games">No bot matches.</p>',T()}).catch(e=>{console.error(e),c.innerHTML='<p class="no-games">Could not load the crosstable. Please try again later.</p>'})}function y(e){Object.assign(g,e),w(),b()}function w(){(0,o.render)((0,a.html)`
<div class="crosstable-controls">
    <span class="presets">${h.map(([e,t])=>(0,a.html)`
        <button class=${g.range===e?"active":""} @click=${()=>y({range:e})}>${t}</button>`)}
    </span>
    ${p.size?(0,a.html)`<span>Selected bots only. <a href="/crosstable.html">Show all bots</a></span>`:(0,a.html)`
    <label><input type="checkbox" .checked=${g.enabledOnly} @change=${e=>y({enabledOnly:e.target.checked})}> Enabled only</label>
    <label>ELO <input type="number" inputmode="numeric" placeholder="min" .value=${g.minElo}
        @change=${e=>y({minElo:e.target.value})}></label>
    <label>– <input type="number" inputmode="numeric" placeholder="max" .value=${g.maxElo}
        @change=${e=>y({maxElo:e.target.value})}></label>`}
</div>`,d)}let N=[];c.addEventListener("mouseover",e=>{let t=e.target.closest("td");if(N.forEach(e=>e.classList.remove("hl")),N=[],!t||!_)return;let n=t.parentElement,s=t.cellIndex,r=_.bots[n.sectionRowIndex],i=_.bots[s-2];(N=[n.cells[0],c.querySelector("thead tr").cells[s]]).forEach(e=>e.classList.add("hl")),t.title||r===i||(t.title=r.name+" vs "+i.name+(t.textContent?": "+t.textContent:": no games"))}),c.addEventListener("mouseleave",()=>{N.forEach(e=>e.classList.remove("hl")),N=[]});let E=window.matchMedia("(pointer: fine)");function T(){c.style.marginLeft="",c.style.width="";let e=c.getBoundingClientRect();c.scrollWidth>c.clientWidth&&(c.style.marginLeft=-e.left+"px",c.style.width=document.documentElement.clientWidth+"px"),c.style.maxHeight=E.matches?Math.max(320,window.innerHeight-(e.top+window.scrollY))+"px":""}window.addEventListener("resize",T),T(),window.basilUpdateChartsTheme=()=>{_&&(c.innerHTML=x(_.data,_.bots))},w(),b()})();
//# sourceMappingURL=crosstable.js.map
