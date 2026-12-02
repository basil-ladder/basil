(()=>{function e(e,t,n,r){Object.defineProperty(e,t,{get:n,set:r,enumerable:!0,configurable:!0})}var t=globalThis,n={},r={},s=t.parcelRequire9829;null==s&&((s=function(e){if(e in n)return n[e].exports;if(e in r){var t=r[e];delete r[e];var s={id:e,exports:{}};return n[e]=s,t.call(s.exports,s,s.exports),s.exports}var a=Error("Cannot find module '"+e+"'");throw a.code="MODULE_NOT_FOUND",a}).register=function(e,t){r[e]=t},t.parcelRequire9829=s);var a=s.register;a("aPsVO",function(t,n){e(t.exports,"html",()=>i),e(t.exports,"render",()=>s("cFPH9").render);/**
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
 */var r=s("iUyab"),a=s("eDnSP");s("iYB8H"),s("ixdbG"),s("gIbhF"),s("3jJxF"),s("cFPH9"),s("jZRBD"),s("lUGvn"),s("8AGqo"),"undefined"!=typeof window&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");let i=(e,...t)=>new a.TemplateResult(e,t,"html",r.defaultTemplateProcessor)}),a("iUyab",function(t,n){e(t.exports,"defaultTemplateProcessor",()=>a);/**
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
 */var r=s("3jJxF");let a=new class{handleAttributeExpressions(e,t,n,s){let a=t[0];return"."===a?new r.PropertyCommitter(e,t.slice(1),n).parts:"@"===a?[new r.EventPart(e,t.slice(1),s.eventContext)]:"?"===a?[new r.BooleanAttributePart(e,t.slice(1),n)]:new r.AttributeCommitter(e,t,n).parts}handleTextExpression(e){return new r.NodePart(e)}}}),a("3jJxF",function(t,n){e(t.exports,"AttributeCommitter",()=>h),e(t.exports,"NodePart",()=>m),e(t.exports,"BooleanAttributePart",()=>g),e(t.exports,"PropertyCommitter",()=>f),e(t.exports,"EventPart",()=>_);/**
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
 */var r=s("iYB8H"),a=s("ixdbG"),i=s("gIbhF"),o=s("lUGvn"),l=s("eDnSP"),c=s("8AGqo");let d=e=>null===e||!("object"==typeof e||"function"==typeof e),u=e=>Array.isArray(e)||!!(e&&e[Symbol.iterator]);class h{constructor(e,t,n){this.dirty=!0,this.element=e,this.name=t,this.strings=n,this.parts=[];for(let e=0;e<n.length-1;e++)this.parts[e]=this._createPart()}_createPart(){return new p(this)}_getValue(){let e=this.strings,t=e.length-1,n=this.parts;if(1===t&&""===e[0]&&""===e[1]){let e=n[0].value;if("symbol"==typeof e)return String(e);if("string"==typeof e||!u(e))return e}let r="";for(let s=0;s<t;s++){r+=e[s];let t=n[s];if(void 0!==t){let e=t.value;if(d(e)||!u(e))r+="string"==typeof e?e:String(e);else for(let t of e)r+="string"==typeof t?t:String(t)}}return r+e[t]}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}}class p{constructor(e){this.value=void 0,this.committer=e}setValue(e){e===i.noChange||d(e)&&e===this.value||(this.value=e,(0,r.isDirective)(e)||(this.committer.dirty=!0))}commit(){for(;(0,r.isDirective)(this.value);){let e=this.value;this.value=i.noChange,e(this)}this.value!==i.noChange&&this.committer.commit()}}class m{constructor(e){this.value=void 0,this.__pendingValue=void 0,this.options=e}appendInto(e){this.startNode=e.appendChild((0,c.createMarker)()),this.endNode=e.appendChild((0,c.createMarker)())}insertAfterNode(e){this.startNode=e,this.endNode=e.nextSibling}appendIntoPart(e){e.__insert(this.startNode=(0,c.createMarker)()),e.__insert(this.endNode=(0,c.createMarker)())}insertAfterPart(e){e.__insert(this.startNode=(0,c.createMarker)()),this.endNode=e.endNode,e.endNode=this.startNode}setValue(e){this.__pendingValue=e}commit(){if(null===this.startNode.parentNode)return;for(;(0,r.isDirective)(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=i.noChange,e(this)}let e=this.__pendingValue;e!==i.noChange&&(d(e)?e!==this.value&&this.__commitText(e):e instanceof l.TemplateResult?this.__commitTemplateResult(e):e instanceof Node?this.__commitNode(e):u(e)?this.__commitIterable(e):e===i.nothing?(this.value=i.nothing,this.clear()):this.__commitText(e))}__insert(e){this.endNode.parentNode.insertBefore(e,this.endNode)}__commitNode(e){this.value!==e&&(this.clear(),this.__insert(e),this.value=e)}__commitText(e){let t=this.startNode.nextSibling,n="string"==typeof(e=null==e?"":e)?e:String(e);t===this.endNode.previousSibling&&3===t.nodeType?t.data=n:this.__commitNode(document.createTextNode(n)),this.value=e}__commitTemplateResult(e){let t=this.options.templateFactory(e);if(this.value instanceof o.TemplateInstance&&this.value.template===t)this.value.update(e.values);else{let n=new o.TemplateInstance(t,e.processor,this.options),r=n._clone();n.update(e.values),this.__commitNode(r),this.value=n}}__commitIterable(e){let t;Array.isArray(this.value)||(this.value=[],this.clear());let n=this.value,r=0;for(let s of e)void 0===(t=n[r])&&(t=new m(this.options),n.push(t),0===r?t.appendIntoPart(this):t.insertAfterPart(n[r-1])),t.setValue(s),t.commit(),r++;r<n.length&&(n.length=r,this.clear(t&&t.endNode))}clear(e=this.startNode){(0,a.removeNodes)(this.startNode.parentNode,e.nextSibling,this.endNode)}}class g{constructor(e,t,n){if(this.value=void 0,this.__pendingValue=void 0,2!==n.length||""!==n[0]||""!==n[1])throw Error("Boolean attributes can only contain a single expression");this.element=e,this.name=t,this.strings=n}setValue(e){this.__pendingValue=e}commit(){for(;(0,r.isDirective)(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=i.noChange,e(this)}if(this.__pendingValue===i.noChange)return;let e=!!this.__pendingValue;this.value!==e&&(e?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=e),this.__pendingValue=i.noChange}}class f extends h{constructor(e,t,n){super(e,t,n),this.single=2===n.length&&""===n[0]&&""===n[1]}_createPart(){return new v(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}}class v extends p{}let x=!1;(()=>{try{let e={get capture(){return x=!0,!1}};window.addEventListener("test",e,e),window.removeEventListener("test",e,e)}catch(e){}})();class _{constructor(e,t,n){this.value=void 0,this.__pendingValue=void 0,this.element=e,this.eventName=t,this.eventContext=n,this.__boundHandleEvent=e=>this.handleEvent(e)}setValue(e){this.__pendingValue=e}commit(){for(;(0,r.isDirective)(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=i.noChange,e(this)}if(this.__pendingValue===i.noChange)return;let e=this.__pendingValue,t=this.value,n=null==e||null!=t&&(e.capture!==t.capture||e.once!==t.once||e.passive!==t.passive),s=null!=e&&(null==t||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),s&&(this.__options=b(e),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=e,this.__pendingValue=i.noChange}handleEvent(e){"function"==typeof this.value?this.value.call(this.eventContext||this.element,e):this.value.handleEvent(e)}}let b=e=>e&&(x?{capture:e.capture,passive:e.passive,once:e.once}:e.capture)}),a("iYB8H",function(t,n){e(t.exports,"isDirective",()=>s);/**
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
 */let r=new WeakMap,s=e=>"function"==typeof e&&r.has(e)}),a("ixdbG",function(t,n){e(t.exports,"isCEPolyfill",()=>r),e(t.exports,"reparentNodes",()=>s),e(t.exports,"removeNodes",()=>a);/**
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
 */let r="undefined"!=typeof window&&null!=window.customElements&&void 0!==window.customElements.polyfillWrapFlushCallback,s=(e,t,n=null,r=null)=>{for(;t!==n;){let n=t.nextSibling;e.insertBefore(t,r),t=n}},a=(e,t,n=null)=>{for(;t!==n;){let n=t.nextSibling;e.removeChild(t),t=n}}}),a("gIbhF",function(t,n){e(t.exports,"noChange",()=>r),e(t.exports,"nothing",()=>s);/**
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
 */let r={},s={}}),a("lUGvn",function(t,n){e(t.exports,"TemplateInstance",()=>i);/**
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
 */var r=s("ixdbG"),a=s("8AGqo");class i{constructor(e,t,n){this.__parts=[],this.template=e,this.processor=t,this.options=n}update(e){let t=0;for(let n of this.__parts)void 0!==n&&n.setValue(e[t]),t++;for(let e of this.__parts)void 0!==e&&e.commit()}_clone(){let e;let t=r.isCEPolyfill?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),n=[],s=this.template.parts,i=document.createTreeWalker(t,133,null,!1),o=0,l=0,c=i.nextNode();for(;o<s.length;){if(e=s[o],!(0,a.isTemplatePartActive)(e)){this.__parts.push(void 0),o++;continue}for(;l<e.index;)l++,"TEMPLATE"===c.nodeName&&(n.push(c),i.currentNode=c.content),null===(c=i.nextNode())&&(i.currentNode=n.pop(),c=i.nextNode());if("node"===e.type){let e=this.processor.handleTextExpression(this.options);e.insertAfterNode(c.previousSibling),this.__parts.push(e)}else this.__parts.push(...this.processor.handleAttributeExpressions(c,e.name,e.strings,this.options));o++}return r.isCEPolyfill&&(document.adoptNode(t),customElements.upgrade(t)),t}}}),a("8AGqo",function(t,n){e(t.exports,"marker",()=>r),e(t.exports,"nodeMarker",()=>s),e(t.exports,"boundAttributeSuffix",()=>i),e(t.exports,"Template",()=>o),e(t.exports,"lastAttributeNameRegex",()=>u),e(t.exports,"createMarker",()=>d),e(t.exports,"isTemplatePartActive",()=>c);/**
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
 */let r=`{{lit-${String(Math.random()).slice(2)}}}`,s=`<!--${r}-->`,a=RegExp(`${r}|${s}`),i="$lit$";class o{constructor(e,t){this.parts=[],this.element=t;let n=[],s=[],o=document.createTreeWalker(t.content,133,null,!1),c=0,h=-1,p=0,{strings:m,values:{length:g}}=e;for(;p<g;){let e=o.nextNode();if(null===e){o.currentNode=s.pop();continue}if(h++,1===e.nodeType){if(e.hasAttributes()){let t=e.attributes,{length:n}=t,r=0;for(let e=0;e<n;e++)l(t[e].name,i)&&r++;for(;r-- >0;){let t=u.exec(m[p])[2],n=t.toLowerCase()+i,r=e.getAttribute(n);e.removeAttribute(n);let s=r.split(a);this.parts.push({type:"attribute",index:h,name:t,strings:s}),p+=s.length-1}}"TEMPLATE"===e.tagName&&(s.push(e),o.currentNode=e.content)}else if(3===e.nodeType){let t=e.data;if(t.indexOf(r)>=0){let r=e.parentNode,s=t.split(a),o=s.length-1;for(let t=0;t<o;t++){let n;let a=s[t];if(""===a)n=d();else{let e=u.exec(a);null!==e&&l(e[2],i)&&(a=a.slice(0,e.index)+e[1]+e[2].slice(0,-i.length)+e[3]),n=document.createTextNode(a)}r.insertBefore(n,e),this.parts.push({type:"node",index:++h})}""===s[o]?(r.insertBefore(d(),e),n.push(e)):e.data=s[o],p+=o}}else if(8===e.nodeType){if(e.data===r){let t=e.parentNode;(null===e.previousSibling||h===c)&&(h++,t.insertBefore(d(),e)),c=h,this.parts.push({type:"node",index:h}),null===e.nextSibling?e.data="":(n.push(e),h--),p++}else{let t=-1;for(;-1!==(t=e.data.indexOf(r,t+1));)this.parts.push({type:"node",index:-1}),p++}}}for(let e of n)e.parentNode.removeChild(e)}}let l=(e,t)=>{let n=e.length-t.length;return n>=0&&e.slice(n)===t},c=e=>-1!==e.index,d=()=>document.createComment(""),u=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/}),a("eDnSP",function(t,n){e(t.exports,"TemplateResult",()=>l),e(t.exports,"SVGTemplateResult",()=>c);/**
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
 */var r=s("ixdbG"),a=s("8AGqo");let i=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:e=>e}),o=` ${a.marker} `;class l{constructor(e,t,n,r){this.strings=e,this.values=t,this.type=n,this.processor=r}getHTML(){let e=this.strings.length-1,t="",n=!1;for(let r=0;r<e;r++){let e=this.strings[r],s=e.lastIndexOf("<!--");n=(s>-1||n)&&-1===e.indexOf("-->",s+1);let i=(0,a.lastAttributeNameRegex).exec(e);null===i?t+=e+(n?o:a.nodeMarker):t+=e.substr(0,i.index)+i[1]+i[2]+a.boundAttributeSuffix+i[3]+a.marker}return t+this.strings[e]}getTemplateElement(){let e=document.createElement("template"),t=this.getHTML();return void 0!==i&&(t=i.createHTML(t)),e.innerHTML=t,e}}class c extends l{getHTML(){return`<svg>${super.getHTML()}</svg>`}getTemplateElement(){let e=super.getTemplateElement(),t=e.content,n=t.firstChild;return t.removeChild(n),(0,r.reparentNodes)(t,n.firstChild),e}}}),a("cFPH9",function(t,n){e(t.exports,"render",()=>l);/**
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
 */var r=s("ixdbG"),a=s("3jJxF"),i=s("jZRBD");let o=new WeakMap,l=(e,t,n)=>{let s=o.get(t);void 0===s&&((0,r.removeNodes)(t,t.firstChild),o.set(t,s=new a.NodePart(Object.assign({templateFactory:i.templateFactory},n))),s.appendInto(t)),s.setValue(e),s.commit()}}),a("jZRBD",function(t,n){e(t.exports,"templateFactory",()=>a);/**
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
 */var r=s("8AGqo");function a(e){let t=i.get(e.type);void 0===t&&(t={stringsArray:new WeakMap,keyString:new Map},i.set(e.type,t));let n=t.stringsArray.get(e.strings);if(void 0!==n)return n;let s=e.strings.join(r.marker);return void 0===(n=t.keyString.get(s))&&(n=new r.Template(e,e.getTemplateElement()),t.keyString.set(s,n)),t.stringsArray.set(e.strings,n),n}let i=new Map}),a("j0c9z",function(t,n){let r;e(t.exports,"default",()=>b);var a=s("aPsVO"),i=s("cFPH9"),o=s("dncJr");let l=Array.from({length:14},(e,t)=>o.dataBaseUrl+"stats/games_block_"+t+".json"),c=new Intl.DateTimeFormat(void 0,{weekday:"short",hour:"numeric",minute:"2-digit"}),d=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"}),u=e=>(0,a.html)`
<td class="bot ${(0,o.racecol)(e.race)}">
    <div>
        <span class="rank ${(0,o.rankcol)(e.rank)}">${e.rank}</span>
        <a class="name${e.winner?" winner":""}" href="/bot.html?bot=${encodeURIComponent(e.name)}" title=${e.name+" ("+(0,o.racename)(e.race)+")"}>${e.name}</a>
        ${e.randomBot?(0,o.raceDice)("Random race, played "+(0,o.racename)(e.race)):""}
        ${e.crashed?(0,a.html)`<span class="crashed" title="Crashed">${(0,o.icon)("car-crash")}</span>`:""}
    </div>
</td>`,h=(e,t,n)=>e?(0,a.html)`<span title=${n}>${(0,o.icon)(t)}</span>`:"",p=e=>{let[t,n]=e.botB.winner?[e.botB,e.botA]:[e.botA,e.botB],r=new Date(1e3*e.timestamp),s=(t.crashed&&!n.crashed?n:t).replayUrl;return(0,a.html)`
<tr>
    ${u(t)}
    ${u(n)}
    <td class="map" title=${e.map}>${e.map}</td>
    <td class="ended" title=${d.format(r)}>${c.format(r)}</td>
    <td class="time">
        <span class="badges">
            ${h(e.notPlayed,"poo-storm","Did not start: a bot crashed early")}
            ${h(e.realTimeout,"fish","Timed out (real time)")}
            ${h(e.frameTimeout,"stopwatch","Timed out (in-game)")}
            ${h(e.nukes>1,"radiation",e.nukes+" nukes")}
            ${h(e.mm>=400,"biohazard",e.mm+" Marines + Medics")}
            ${h(e.cruisercarrier>=20,"fighter-jet",e.cruisercarrier+" Battlecruisers + Carriers")}
            ${h(e.arbiter>=10,"user-secret",e.arbiter+" Arbiters")}
            ${h(e.lurkers>=100,"spider",e.lurkers+" Lurkers")}
            ${h(e.queens>=80,"chess-queen",e.queens+" Queens")}
            ${h(e.guardians>=10,"pastafarianism",e.guardians+" Guardians")}
            ${h(e.defilers>=10,"smog",e.defilers+" Defilers")}
        </span>
        <span class="duration" title="Game length">${(0,o.icon)("hourglass-half")}</span>${e.gameTime||"–"}
    </td>
    <td class="actions">
        ${e.validGame?(0,a.html)`
        <a href=${"https://dgant.github.io/openbw-replay-viewer/?rep="+encodeURIComponent(s)} target="_blank" title="Watch replay">${(0,o.icon)("eye")}</a>
        <a href=${s} title="Download replay">${(0,o.icon)("download")}</a>`:""}
    </td>
</tr>`},m=(e,t,n)=>(0,a.html)`
<div class="game-filters">
    <input type="search" placeholder="Search bot" .value=${t.search}
        @input=${e=>n({search:e.target.value})}>
    <select @change=${e=>n({map:e.target.value})}>
        <option value="">All maps</option>
        ${e.map(e=>(0,a.html)`<option ?selected=${e===t.map}>${e}</option>`)}
    </select>
</div>`,g=(e,t,n,r,s)=>{let i=n.search.trim().toLowerCase(),o=e.filter(e=>(!n.map||e.map===n.map)&&(!i||e.botA.name.toLowerCase().includes(i)||e.botB.name.toLowerCase().includes(i))),l=o.length-n.rows;return(0,a.html)`
${s?"":m(t,n,r)}
<table class="games">
    <thead>
        <tr>
            <th colspan="2">Bots</th>
            <th>Map</th>
            <th class="ended">Ended</th>
            <th class="time">Time</th>
            <th class="actions"><span class="sr-only">Replay</span></th>
        </tr>
    </thead>
    <tbody>${o.slice(0,n.rows).map(p)}</tbody>
</table>
${0===o.length?(0,a.html)`<p class="no-games">No games match.</p>`:""}
${l>0?(0,a.html)`
<button class="show-more" @click=${()=>r({rows:n.rows+500})}>Show ${Math.min(500,l)} more of ${o.length} games</button>`:""}`};function f(e){let{results:t,maps:n,bots:r}=e;return t.map(e=>{let[t,s]=[e.botA,e.botB].map(e=>{let t=r[e.botIndex];return{name:t.name,winner:e.winner,crashed:e.crashed,race:e.race||t.race,randomBot:e.race&&e.race!==t.race,rank:t.rank}}),a=n[e.mapIndex],i=e.gameEvents&&e.gameEvents.reduce((e,t)=>((e[t.unit]=e[t.unit]||{})[t.event]=t.amount,e),{})||{};return t.replayUrl=o.dataBaseUrl+"bots/"+t.name+"/"+t.name+" vs "+s.name+" "+a+" "+e.gameHash+".rep",s.replayUrl=o.dataBaseUrl+"bots/"+s.name+"/"+s.name+" vs "+t.name+" "+a+" "+e.gameHash+".rep",{botA:t,botB:s,timestamp:e.endedAt,gameTime:e.frameCount?(0,o.formatMinutes)(e.frameCount/24):void 0,notPlayed:!e.frameCount,validGame:!e.invalidGame&&!e.realTimeout,realTimeout:e.realTimeout,frameTimeout:e.frameTimeout,map:a,nukes:i[14]&&i[14][6],mm:(i[0]?i[0][2]:0)+(i[34]?i[34][2]:0),cruisercarrier:(i[72]?i[72][2]:0)+(i[12]?i[12][2]:0),arbiter:i[71]&&i[71][2],lurkers:i[103]&&i[103][2],queens:i[45]&&i[45][2],guardians:i[44]&&i[44][2],defilers:i[46]&&i[46][2]}})}let v=document.querySelector("#srcRef");async function x(e){let t=await fetch(e,{cache:"no-cache"});if(!t.ok)throw Error(e+": HTTP "+t.status);return(await t.json()).games}async function _(){let e=await Promise.allSettled(l.map(x)),t=e.filter(e=>"rejected"===e.status);if(t.forEach(e=>console.error(e.reason)),t.length===e.length)throw Error("No game file could be loaded");return{blocks:e.filter(e=>"fulfilled"===e.status).map(e=>e.value),incomplete:t.length>0}}v&&(0,i.render)((0,a.html)`Source files, 12 hours each: ${l.map((e,t)=>(0,a.html)`<a href=${e}>${t}</a> `)}`,v);var b=function({filter:e,hideFilters:t,initialRows:n=100}={}){let s=document.querySelector("#gamesTable");(r=r||_()).then(({blocks:r,incomplete:o})=>{let l=Date.now()/1e3-604800,c=r.flatMap(f).filter(e=>e.timestamp>=l).sort((e,t)=>t.timestamp-e.timestamp);e&&(c=e(c));let d=[...new Set(c.map(e=>e.map))].sort(),u={search:"",map:"",rows:n},h=e=>{Object.assign(u,e),(0,i.render)((0,a.html)`
${o?(0,a.html)`<p class="no-games">Some games could not be loaded. Reload the page to try again.</p>`:""}
${g(c,d,u,h,t)}`,s)};h({})}).catch(e=>{console.error(e),(0,i.render)((0,a.html)`<p class="no-games">Could not load the games. Please try again later.</p>`,s)})}}),a("dncJr",function(t,n){e(t.exports,"dataBaseUrl",()=>a),e(t.exports,"racecol",()=>i),e(t.exports,"racename",()=>o),e(t.exports,"rankcol",()=>l),e(t.exports,"icon",()=>c),e(t.exports,"raceDice",()=>d),e(t.exports,"formatMinutes",()=>u),e(t.exports,"isRecentUpdate",()=>h),e(t.exports,"prepareRankingBot",()=>p),e(t.exports,"rankValue",()=>g),e(t.exports,"sortByRank",()=>f);var r=s("aPsVO");let a="https://data.basil-ladder.net/";function i(e){switch(e){case"PROTOSS":case"P":return"race_protoss";case"ZERG":case"Z":return"race_zerg";case"TERRAN":case"T":return"race_terran";case"RANDOM":case"R":return"race_random";default:return"race_unknown"}}function o(e){switch(e){case"PROTOSS":case"P":return"Protoss";case"ZERG":case"Z":return"Zerg";case"TERRAN":case"T":return"Terran";case"RANDOM":case"R":return"Random";default:return"Unknown"}}function l(e){return"rank_"+e.toLowerCase()}let c=(e,t)=>(0,r.html)`<svg class="icon ${t||""}" aria-hidden="true"><use href="/assets/icons.svg#${e}"></use></svg>`,d=e=>(0,r.html)`<span class="race-dice" title=${e}>${c("dice")}</span>`;function u(e){let t=Math.round(e);return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")}function h(e){return e.enabled&&e.lastUpdated&&Date.now()-e.lastUpdated<432e6}function p(e){"UNRANKED"===e.rank&&(e.rank="U"),"UNRANKED"===e.previousRank&&(e.previousRank="U");let t=e.wonInWindow+e.lostInWindow;return e.win7=t>0?e.wonInWindow/t:null,e.lastUpdated=e.lastUpdated>0?new Date(1e3*e.lastUpdated):null,e}let m={S:0,A:1,B:2,C:3,D:4,E:5,F:6};function g(e){return e in m?m[e]:99999}function f(e){e.sort((e,t)=>{if(e.enabled!==t.enabled)return e.enabled?-1:1;let n=e.won+e.lost,r=t.won+t.lost;return n<30&&r>=30?1:r<30&&n>=30?-1:g(e.rank)!==g(t.rank)?g(e.rank)-g(t.rank):e.rating!==t.rating?t.rating-e.rating:e.win7!==t.win7?(t.win7??-1)-(e.win7??-1):t.won-e.won})}});var i=s("aPsVO"),o=s("cFPH9"),l=s("j0c9z");(0,l.default)();let c=(0,i.html)`<button class="lucky" @click=${function(){(0,l.default)({hideFilters:!0,filter:e=>(function(e){for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1)),r=e[t];e[t]=e[n],e[n]=r}return e})(e.filter(e=>!e.botA.crashed&&!e.botB.crashed&&!e.realTimeout)).slice(0,10).map(e=>{if(e.botA.winner=!1,e.botB.winner=!1,.5>Math.random()){let t=e.botA;e.botA=e.botB,e.botB=t}return e})})}}>I'm feeling lucky</button>`;(0,o.render)(c,document.querySelector("#luckyButton"))})();
//# sourceMappingURL=lastgames.js.map
