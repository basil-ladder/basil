(()=>{function e(e,t,n,r){Object.defineProperty(e,t,{get:n,set:r,enumerable:!0,configurable:!0})}var t=globalThis,n={},r={},a=t.parcelRequire9829;null==a&&((a=function(e){if(e in n)return n[e].exports;if(e in r){var t=r[e];delete r[e];var a={id:e,exports:{}};return n[e]=a,t.call(a.exports,a,a.exports),a.exports}var s=Error("Cannot find module '"+e+"'");throw s.code="MODULE_NOT_FOUND",s}).register=function(e,t){r[e]=t},t.parcelRequire9829=a);var s=a.register;s("aPsVO",function(t,n){e(t.exports,"html",()=>i),e(t.exports,"render",()=>a("cFPH9").render);/**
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
 */var r=a("iUyab"),s=a("eDnSP");a("iYB8H"),a("ixdbG"),a("gIbhF"),a("3jJxF"),a("cFPH9"),a("jZRBD"),a("lUGvn"),a("8AGqo"),"undefined"!=typeof window&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");let i=(e,...t)=>new s.TemplateResult(e,t,"html",r.defaultTemplateProcessor)}),s("iUyab",function(t,n){e(t.exports,"defaultTemplateProcessor",()=>s);/**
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
 */var r=a("3jJxF");let s=new class{handleAttributeExpressions(e,t,n,a){let s=t[0];return"."===s?new r.PropertyCommitter(e,t.slice(1),n).parts:"@"===s?[new r.EventPart(e,t.slice(1),a.eventContext)]:"?"===s?[new r.BooleanAttributePart(e,t.slice(1),n)]:new r.AttributeCommitter(e,t,n).parts}handleTextExpression(e){return new r.NodePart(e)}}}),s("3jJxF",function(t,n){e(t.exports,"AttributeCommitter",()=>p),e(t.exports,"NodePart",()=>m),e(t.exports,"BooleanAttributePart",()=>f),e(t.exports,"PropertyCommitter",()=>g),e(t.exports,"EventPart",()=>_);/**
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
 */var r=a("iYB8H"),s=a("ixdbG"),i=a("gIbhF"),o=a("lUGvn"),l=a("eDnSP"),c=a("8AGqo");let d=e=>null===e||!("object"==typeof e||"function"==typeof e),u=e=>Array.isArray(e)||!!(e&&e[Symbol.iterator]);class p{constructor(e,t,n){this.dirty=!0,this.element=e,this.name=t,this.strings=n,this.parts=[];for(let e=0;e<n.length-1;e++)this.parts[e]=this._createPart()}_createPart(){return new h(this)}_getValue(){let e=this.strings,t=e.length-1,n=this.parts;if(1===t&&""===e[0]&&""===e[1]){let e=n[0].value;if("symbol"==typeof e)return String(e);if("string"==typeof e||!u(e))return e}let r="";for(let a=0;a<t;a++){r+=e[a];let t=n[a];if(void 0!==t){let e=t.value;if(d(e)||!u(e))r+="string"==typeof e?e:String(e);else for(let t of e)r+="string"==typeof t?t:String(t)}}return r+e[t]}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}}class h{constructor(e){this.value=void 0,this.committer=e}setValue(e){e===i.noChange||d(e)&&e===this.value||(this.value=e,(0,r.isDirective)(e)||(this.committer.dirty=!0))}commit(){for(;(0,r.isDirective)(this.value);){let e=this.value;this.value=i.noChange,e(this)}this.value!==i.noChange&&this.committer.commit()}}class m{constructor(e){this.value=void 0,this.__pendingValue=void 0,this.options=e}appendInto(e){this.startNode=e.appendChild((0,c.createMarker)()),this.endNode=e.appendChild((0,c.createMarker)())}insertAfterNode(e){this.startNode=e,this.endNode=e.nextSibling}appendIntoPart(e){e.__insert(this.startNode=(0,c.createMarker)()),e.__insert(this.endNode=(0,c.createMarker)())}insertAfterPart(e){e.__insert(this.startNode=(0,c.createMarker)()),this.endNode=e.endNode,e.endNode=this.startNode}setValue(e){this.__pendingValue=e}commit(){if(null===this.startNode.parentNode)return;for(;(0,r.isDirective)(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=i.noChange,e(this)}let e=this.__pendingValue;e!==i.noChange&&(d(e)?e!==this.value&&this.__commitText(e):e instanceof l.TemplateResult?this.__commitTemplateResult(e):e instanceof Node?this.__commitNode(e):u(e)?this.__commitIterable(e):e===i.nothing?(this.value=i.nothing,this.clear()):this.__commitText(e))}__insert(e){this.endNode.parentNode.insertBefore(e,this.endNode)}__commitNode(e){this.value!==e&&(this.clear(),this.__insert(e),this.value=e)}__commitText(e){let t=this.startNode.nextSibling,n="string"==typeof(e=null==e?"":e)?e:String(e);t===this.endNode.previousSibling&&3===t.nodeType?t.data=n:this.__commitNode(document.createTextNode(n)),this.value=e}__commitTemplateResult(e){let t=this.options.templateFactory(e);if(this.value instanceof o.TemplateInstance&&this.value.template===t)this.value.update(e.values);else{let n=new o.TemplateInstance(t,e.processor,this.options),r=n._clone();n.update(e.values),this.__commitNode(r),this.value=n}}__commitIterable(e){let t;Array.isArray(this.value)||(this.value=[],this.clear());let n=this.value,r=0;for(let a of e)void 0===(t=n[r])&&(t=new m(this.options),n.push(t),0===r?t.appendIntoPart(this):t.insertAfterPart(n[r-1])),t.setValue(a),t.commit(),r++;r<n.length&&(n.length=r,this.clear(t&&t.endNode))}clear(e=this.startNode){(0,s.removeNodes)(this.startNode.parentNode,e.nextSibling,this.endNode)}}class f{constructor(e,t,n){if(this.value=void 0,this.__pendingValue=void 0,2!==n.length||""!==n[0]||""!==n[1])throw Error("Boolean attributes can only contain a single expression");this.element=e,this.name=t,this.strings=n}setValue(e){this.__pendingValue=e}commit(){for(;(0,r.isDirective)(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=i.noChange,e(this)}if(this.__pendingValue===i.noChange)return;let e=!!this.__pendingValue;this.value!==e&&(e?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=e),this.__pendingValue=i.noChange}}class g extends p{constructor(e,t,n){super(e,t,n),this.single=2===n.length&&""===n[0]&&""===n[1]}_createPart(){return new v(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}}class v extends h{}let x=!1;(()=>{try{let e={get capture(){return x=!0,!1}};window.addEventListener("test",e,e),window.removeEventListener("test",e,e)}catch(e){}})();class _{constructor(e,t,n){this.value=void 0,this.__pendingValue=void 0,this.element=e,this.eventName=t,this.eventContext=n,this.__boundHandleEvent=e=>this.handleEvent(e)}setValue(e){this.__pendingValue=e}commit(){for(;(0,r.isDirective)(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=i.noChange,e(this)}if(this.__pendingValue===i.noChange)return;let e=this.__pendingValue,t=this.value,n=null==e||null!=t&&(e.capture!==t.capture||e.once!==t.once||e.passive!==t.passive),a=null!=e&&(null==t||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),a&&(this.__options=b(e),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=e,this.__pendingValue=i.noChange}handleEvent(e){"function"==typeof this.value?this.value.call(this.eventContext||this.element,e):this.value.handleEvent(e)}}let b=e=>e&&(x?{capture:e.capture,passive:e.passive,once:e.once}:e.capture)}),s("iYB8H",function(t,n){e(t.exports,"isDirective",()=>a);/**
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
 */let r=new WeakMap,a=e=>"function"==typeof e&&r.has(e)}),s("ixdbG",function(t,n){e(t.exports,"isCEPolyfill",()=>r),e(t.exports,"reparentNodes",()=>a),e(t.exports,"removeNodes",()=>s);/**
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
 */let r="undefined"!=typeof window&&null!=window.customElements&&void 0!==window.customElements.polyfillWrapFlushCallback,a=(e,t,n=null,r=null)=>{for(;t!==n;){let n=t.nextSibling;e.insertBefore(t,r),t=n}},s=(e,t,n=null)=>{for(;t!==n;){let n=t.nextSibling;e.removeChild(t),t=n}}}),s("gIbhF",function(t,n){e(t.exports,"noChange",()=>r),e(t.exports,"nothing",()=>a);/**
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
 */let r={},a={}}),s("lUGvn",function(t,n){e(t.exports,"TemplateInstance",()=>i);/**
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
 */var r=a("ixdbG"),s=a("8AGqo");class i{constructor(e,t,n){this.__parts=[],this.template=e,this.processor=t,this.options=n}update(e){let t=0;for(let n of this.__parts)void 0!==n&&n.setValue(e[t]),t++;for(let e of this.__parts)void 0!==e&&e.commit()}_clone(){let e;let t=r.isCEPolyfill?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),n=[],a=this.template.parts,i=document.createTreeWalker(t,133,null,!1),o=0,l=0,c=i.nextNode();for(;o<a.length;){if(e=a[o],!(0,s.isTemplatePartActive)(e)){this.__parts.push(void 0),o++;continue}for(;l<e.index;)l++,"TEMPLATE"===c.nodeName&&(n.push(c),i.currentNode=c.content),null===(c=i.nextNode())&&(i.currentNode=n.pop(),c=i.nextNode());if("node"===e.type){let e=this.processor.handleTextExpression(this.options);e.insertAfterNode(c.previousSibling),this.__parts.push(e)}else this.__parts.push(...this.processor.handleAttributeExpressions(c,e.name,e.strings,this.options));o++}return r.isCEPolyfill&&(document.adoptNode(t),customElements.upgrade(t)),t}}}),s("8AGqo",function(t,n){e(t.exports,"marker",()=>r),e(t.exports,"nodeMarker",()=>a),e(t.exports,"boundAttributeSuffix",()=>i),e(t.exports,"Template",()=>o),e(t.exports,"lastAttributeNameRegex",()=>u),e(t.exports,"createMarker",()=>d),e(t.exports,"isTemplatePartActive",()=>c);/**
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
 */let r=`{{lit-${String(Math.random()).slice(2)}}}`,a=`<!--${r}-->`,s=RegExp(`${r}|${a}`),i="$lit$";class o{constructor(e,t){this.parts=[],this.element=t;let n=[],a=[],o=document.createTreeWalker(t.content,133,null,!1),c=0,p=-1,h=0,{strings:m,values:{length:f}}=e;for(;h<f;){let e=o.nextNode();if(null===e){o.currentNode=a.pop();continue}if(p++,1===e.nodeType){if(e.hasAttributes()){let t=e.attributes,{length:n}=t,r=0;for(let e=0;e<n;e++)l(t[e].name,i)&&r++;for(;r-- >0;){let t=u.exec(m[h])[2],n=t.toLowerCase()+i,r=e.getAttribute(n);e.removeAttribute(n);let a=r.split(s);this.parts.push({type:"attribute",index:p,name:t,strings:a}),h+=a.length-1}}"TEMPLATE"===e.tagName&&(a.push(e),o.currentNode=e.content)}else if(3===e.nodeType){let t=e.data;if(t.indexOf(r)>=0){let r=e.parentNode,a=t.split(s),o=a.length-1;for(let t=0;t<o;t++){let n;let s=a[t];if(""===s)n=d();else{let e=u.exec(s);null!==e&&l(e[2],i)&&(s=s.slice(0,e.index)+e[1]+e[2].slice(0,-i.length)+e[3]),n=document.createTextNode(s)}r.insertBefore(n,e),this.parts.push({type:"node",index:++p})}""===a[o]?(r.insertBefore(d(),e),n.push(e)):e.data=a[o],h+=o}}else if(8===e.nodeType){if(e.data===r){let t=e.parentNode;(null===e.previousSibling||p===c)&&(p++,t.insertBefore(d(),e)),c=p,this.parts.push({type:"node",index:p}),null===e.nextSibling?e.data="":(n.push(e),p--),h++}else{let t=-1;for(;-1!==(t=e.data.indexOf(r,t+1));)this.parts.push({type:"node",index:-1}),h++}}}for(let e of n)e.parentNode.removeChild(e)}}let l=(e,t)=>{let n=e.length-t.length;return n>=0&&e.slice(n)===t},c=e=>-1!==e.index,d=()=>document.createComment(""),u=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/}),s("eDnSP",function(t,n){e(t.exports,"TemplateResult",()=>l),e(t.exports,"SVGTemplateResult",()=>c);/**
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
 */var r=a("ixdbG"),s=a("8AGqo");let i=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:e=>e}),o=` ${s.marker} `;class l{constructor(e,t,n,r){this.strings=e,this.values=t,this.type=n,this.processor=r}getHTML(){let e=this.strings.length-1,t="",n=!1;for(let r=0;r<e;r++){let e=this.strings[r],a=e.lastIndexOf("<!--");n=(a>-1||n)&&-1===e.indexOf("-->",a+1);let i=(0,s.lastAttributeNameRegex).exec(e);null===i?t+=e+(n?o:s.nodeMarker):t+=e.substr(0,i.index)+i[1]+i[2]+s.boundAttributeSuffix+i[3]+s.marker}return t+this.strings[e]}getTemplateElement(){let e=document.createElement("template"),t=this.getHTML();return void 0!==i&&(t=i.createHTML(t)),e.innerHTML=t,e}}class c extends l{getHTML(){return`<svg>${super.getHTML()}</svg>`}getTemplateElement(){let e=super.getTemplateElement(),t=e.content,n=t.firstChild;return t.removeChild(n),(0,r.reparentNodes)(t,n.firstChild),e}}}),s("cFPH9",function(t,n){e(t.exports,"render",()=>l);/**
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
 */var r=a("ixdbG"),s=a("3jJxF"),i=a("jZRBD");let o=new WeakMap,l=(e,t,n)=>{let a=o.get(t);void 0===a&&((0,r.removeNodes)(t,t.firstChild),o.set(t,a=new s.NodePart(Object.assign({templateFactory:i.templateFactory},n))),a.appendInto(t)),a.setValue(e),a.commit()}}),s("jZRBD",function(t,n){e(t.exports,"templateFactory",()=>s);/**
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
 */var r=a("8AGqo");function s(e){let t=i.get(e.type);void 0===t&&(t={stringsArray:new WeakMap,keyString:new Map},i.set(e.type,t));let n=t.stringsArray.get(e.strings);if(void 0!==n)return n;let a=e.strings.join(r.marker);return void 0===(n=t.keyString.get(a))&&(n=new r.Template(e,e.getTemplateElement()),t.keyString.set(a,n)),t.stringsArray.set(e.strings,n),n}let i=new Map}),s("j0c9z",function(t,n){let r;e(t.exports,"default",()=>w);var s=a("aPsVO"),i=a("cFPH9"),o=a("dncJr"),l=a("4JBNb");let c=Array.from({length:14},(e,t)=>o.dataBaseUrl+"stats/games_block_"+t+".json"),d=new Intl.DateTimeFormat(void 0,{weekday:"short",hour:"numeric",minute:"2-digit"}),u=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"}),p=e=>(0,s.html)`
<td class="bot ${(0,o.racecol)(e.race)}">
    <div>
        <span class="rank ${(0,o.rankcol)(e.rank)}">${e.rank}</span>
        <a class="name${e.winner?" winner":""}" href="/bot.html?bot=${encodeURIComponent(e.name)}" title=${e.name+" ("+(0,o.racename)(e.race)+")"}>${e.name}</a>
        ${e.randomBot?(0,o.raceDice)("Random race, played "+(0,o.racename)(e.race)):""}
        ${e.crashed?(0,s.html)`<span class="crashed" title="Crashed">${(0,o.icon)("car-crash")}</span>`:""}
    </div>
</td>`,h=(e,t,n)=>e?(0,s.html)`<span title=${n}>${(0,o.icon)(t)}</span>`:"",m=e=>{let[t,n]=e.botB.winner?[e.botB,e.botA]:[e.botA,e.botB],r=new Date(1e3*e.timestamp),a=(t.crashed&&!n.crashed?n:t).replayUrl;return(0,s.html)`
<tr>
    ${p(t)}
    ${p(n)}
    <td class="map" title=${e.map}>${e.map}</td>
    <td class="ended" title=${u.format(r)}>${d.format(r)}</td>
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
        ${e.validGame?(0,s.html)`
        <a href=${"https://dgant.github.io/openbw-replay-viewer/?rep="+encodeURIComponent(a)} target="_blank" aria-label="Watch replay"
            @pointerenter=${e=>(0,l.showPreview)(e,a)} @pointerleave=${l.hidePreview} @click=${l.hidePreview}>${(0,o.icon)("eye")}</a>
        <a href=${a} title="Download replay">${(0,o.icon)("download")}</a>`:""}
    </td>
</tr>`},f=(e,t,n)=>(0,s.html)`
<div class="game-filters">
    <input type="search" placeholder="Search bot" .value=${t.search}
        @input=${e=>n({search:e.target.value})}>
    <select @change=${e=>n({map:e.target.value})}>
        <option value="">All maps</option>
        ${e.map(e=>(0,s.html)`<option ?selected=${e===t.map}>${e}</option>`)}
    </select>
</div>`,g=(e,t,n,r,a)=>{let i=n.search.trim().toLowerCase(),o=e.filter(e=>(!n.map||e.map===n.map)&&(!i||e.botA.name.toLowerCase().includes(i)||e.botB.name.toLowerCase().includes(i))),l=o.length-n.rows;return(0,s.html)`
${a?"":f(t,n,r)}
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
    <tbody>${o.slice(0,n.rows).map(m)}</tbody>
</table>
${0===o.length?(0,s.html)`<p class="no-games">No games match.</p>`:""}
${l>0?(0,s.html)`
<button class="show-more" @click=${()=>r({rows:n.rows+500})}>Show ${Math.min(500,l)} more of ${o.length} games</button>`:""}`};function v(e){let{results:t,maps:n,bots:r}=e;return t.map(e=>{let[t,a]=[e.botA,e.botB].map(e=>{let t=r[e.botIndex];return{name:t.name,winner:e.winner,crashed:e.crashed,race:e.race||t.race,randomBot:e.race&&e.race!==t.race,rank:t.rank}}),s=n[e.mapIndex],i=e.gameEvents&&e.gameEvents.reduce((e,t)=>((e[t.unit]=e[t.unit]||{})[t.event]=t.amount,e),{})||{};return t.replayUrl=o.dataBaseUrl+"bots/"+t.name+"/"+t.name+" vs "+a.name+" "+s+" "+e.gameHash+".rep",a.replayUrl=o.dataBaseUrl+"bots/"+a.name+"/"+a.name+" vs "+t.name+" "+s+" "+e.gameHash+".rep",{botA:t,botB:a,timestamp:e.endedAt,gameTime:e.frameCount?(0,o.formatMinutes)(e.frameCount/24):void 0,notPlayed:!e.frameCount,validGame:!e.invalidGame&&!e.realTimeout,realTimeout:e.realTimeout,frameTimeout:e.frameTimeout,map:s,nukes:i[14]&&i[14][6],mm:(i[0]?i[0][2]:0)+(i[34]?i[34][2]:0),cruisercarrier:(i[72]?i[72][2]:0)+(i[12]?i[12][2]:0),arbiter:i[71]&&i[71][2],lurkers:i[103]&&i[103][2],queens:i[45]&&i[45][2],guardians:i[44]&&i[44][2],defilers:i[46]&&i[46][2]}})}let x=document.querySelector("#srcRef");async function _(e){let t=await fetch(e,{cache:"no-cache"});if(!t.ok)throw Error(e+": HTTP "+t.status);return(await t.json()).games}async function b(){let e=await Promise.allSettled(c.map(_)),t=e.filter(e=>"rejected"===e.status);if(t.forEach(e=>console.error(e.reason)),t.length===e.length)throw Error("No game file could be loaded");return{blocks:e.filter(e=>"fulfilled"===e.status).map(e=>e.value),incomplete:t.length>0}}x&&(0,i.render)((0,s.html)`Source files, 12 hours each: ${c.map((e,t)=>(0,s.html)`<a href=${e}>${t}</a> `)}`,x);var w=function({filter:e,hideFilters:t,initialRows:n=100}={}){let a=document.querySelector("#gamesTable");(r=r||b()).then(({blocks:r,incomplete:o})=>{let l=Date.now()/1e3-604800,c=r.flatMap(v).filter(e=>e.timestamp>=l).sort((e,t)=>t.timestamp-e.timestamp);e&&(c=e(c));let d=[...new Set(c.map(e=>e.map))].sort(),u={search:"",map:"",rows:n},p=e=>{Object.assign(u,e),(0,i.render)((0,s.html)`
${o?(0,s.html)`<p class="no-games">Some games could not be loaded. Reload the page to try again.</p>`:""}
${g(c,d,u,p,t)}`,a)};p({})}).catch(e=>{console.error(e),(0,i.render)((0,s.html)`<p class="no-games">Could not load the games. Please try again later.</p>`,a)})}}),s("dncJr",function(t,n){e(t.exports,"dataBaseUrl",()=>s),e(t.exports,"racecol",()=>i),e(t.exports,"racename",()=>o),e(t.exports,"rankcol",()=>l),e(t.exports,"icon",()=>c),e(t.exports,"raceDice",()=>d),e(t.exports,"formatMinutes",()=>u),e(t.exports,"isRecentUpdate",()=>p),e(t.exports,"prepareRankingBot",()=>h),e(t.exports,"rankValue",()=>f),e(t.exports,"sortByRank",()=>g);var r=a("aPsVO");let s="https://data.basil-ladder.net/";function i(e){switch(e){case"PROTOSS":case"P":return"race_protoss";case"ZERG":case"Z":return"race_zerg";case"TERRAN":case"T":return"race_terran";case"RANDOM":case"R":return"race_random";default:return"race_unknown"}}function o(e){switch(e){case"PROTOSS":case"P":return"Protoss";case"ZERG":case"Z":return"Zerg";case"TERRAN":case"T":return"Terran";case"RANDOM":case"R":return"Random";default:return"Unknown"}}function l(e){return"rank_"+e.toLowerCase()}let c=(e,t)=>(0,r.html)`<svg class="icon ${t||""}" aria-hidden="true"><use href="/assets/icons.svg#${e}"></use></svg>`,d=e=>(0,r.html)`<span class="race-dice" title=${e}>${c("dice")}</span>`;function u(e){let t=Math.round(e);return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")}function p(e){return e.enabled&&e.lastUpdated&&Date.now()-e.lastUpdated<432e6}function h(e){"UNRANKED"===e.rank&&(e.rank="U"),"UNRANKED"===e.previousRank&&(e.previousRank="U");let t=e.wonInWindow+e.lostInWindow;return e.win7=t>0?e.wonInWindow/t:null,e.lastUpdated=e.lastUpdated>0?new Date(1e3*e.lastUpdated):null,e}let m={S:0,A:1,B:2,C:3,D:4,E:5,F:6};function f(e){return e in m?m[e]:99999}function g(e){e.sort((e,t)=>{if(e.enabled!==t.enabled)return e.enabled?-1:1;let n=e.won+e.lost,r=t.won+t.lost;return n<30&&r>=30?1:r<30&&n>=30?-1:f(e.rank)!==f(t.rank)?f(e.rank)-f(t.rank):e.rating!==t.rating?t.rating-e.rating:e.win7!==t.win7?(t.win7??-1)-(e.win7??-1):t.won-e.won})}}),s("4JBNb",function(t,n){e(t.exports,"hidePreview",()=>i),e(t.exports,"showPreview",()=>o);var r=a("dncJr");let s=()=>{},i=()=>s();function o(e,t){if(i(),"mouse"!==e.pointerType)return;let n=e.currentTarget,a=setTimeout(()=>(function(e,t){let n=document.createElement("div");n.className="replay-preview",n.setAttribute("aria-hidden","true");let a=document.createElement("canvas"),i=[0,1].map(()=>{let e=document.createElement("div");return e.className="units",e}),o=document.createElement("div");o.className="caption";let d=document.createElement("span");d.className="clock",d.textContent="Loading…",o.append(d),n.append(i[0],a,i[1],o);let{left:u,top:p}=e.getBoundingClientRect();n.style.right=document.documentElement.clientWidth-u+8+"px",n.style.top=Math.max(8,Math.min(p-146,window.innerHeight-292-8))+"px",document.body.append(n);let h=!1,m=()=>{};s=()=>{h=!0,m(),n.remove()};let f=e=>{console.error(e),o.replaceChildren("No preview available")};import("/assets/preview/preview.js").then(({playPreview:e})=>{h||(m=e(a,t,{onStart:([e,t])=>{o.prepend(l(e)),o.append(l(t))},onUnits:e=>i.forEach((t,n)=>(function(e,{supply:t,workers:n,units:r}){let a=document.createElement("strong");a.textContent=t,e.replaceChildren(a,...[n,...r].map(c))})(t,e[n])),onTime:e=>d.textContent=(0,r.formatMinutes)(Math.floor(e)),onError:f}))}).catch(f)})(n,t),200);s=()=>clearTimeout(a)}function l({name:e,color:t}){let n=document.createElement("span");return n.className="player",n.textContent=e,n.style.setProperty("--player-color",t),n}function c(e){let t=document.createElement("div");if(!e)return t;let n=document.createElement("img");return n.src=e.icon,n.alt="",t.append(n,e.count),t}});var i=a("aPsVO"),o=a("cFPH9"),l=a("j0c9z");(0,l.default)();let c=(0,i.html)`<button class="lucky" @click=${function(){(0,l.default)({hideFilters:!0,filter:e=>(function(e){for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1)),r=e[t];e[t]=e[n],e[n]=r}return e})(e.filter(e=>!e.botA.crashed&&!e.botB.crashed&&!e.realTimeout)).slice(0,10).map(e=>{if(e.botA.winner=!1,e.botB.winner=!1,.5>Math.random()){let t=e.botA;e.botA=e.botB,e.botB=t}return e})})}}>I'm feeling lucky</button>`;(0,o.render)(c,document.querySelector("#luckyButton"))})();
//# sourceMappingURL=lastgames.js.map
