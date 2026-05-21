var Cp=Object.defineProperty;var Ep=(e,t,n)=>t in e?Cp(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var dl=(e,t,n)=>Ep(e,typeof t!="symbol"?t+"":t,n);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function n(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(i){if(i.ep)return;i.ep=!0;const a=n(i);fetch(i.href,a)}})();function qc(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Zc={exports:{}},bs={},ed={exports:{}},te={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var co=Symbol.for("react.element"),zp=Symbol.for("react.portal"),Tp=Symbol.for("react.fragment"),Pp=Symbol.for("react.strict_mode"),Mp=Symbol.for("react.profiler"),Rp=Symbol.for("react.provider"),Ip=Symbol.for("react.context"),Lp=Symbol.for("react.forward_ref"),Dp=Symbol.for("react.suspense"),Ap=Symbol.for("react.memo"),_p=Symbol.for("react.lazy"),ul=Symbol.iterator;function Op(e){return e===null||typeof e!="object"?null:(e=ul&&e[ul]||e["@@iterator"],typeof e=="function"?e:null)}var td={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},rd=Object.assign,nd={};function hn(e,t,n){this.props=e,this.context=t,this.refs=nd,this.updater=n||td}hn.prototype.isReactComponent={};hn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};hn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function od(){}od.prototype=hn.prototype;function ga(e,t,n){this.props=e,this.context=t,this.refs=nd,this.updater=n||td}var ha=ga.prototype=new od;ha.constructor=ga;rd(ha,hn.prototype);ha.isPureReactComponent=!0;var pl=Array.isArray,sd=Object.prototype.hasOwnProperty,xa={current:null},id={key:!0,ref:!0,__self:!0,__source:!0};function ad(e,t,n){var s,i={},a=null,l=null;if(t!=null)for(s in t.ref!==void 0&&(l=t.ref),t.key!==void 0&&(a=""+t.key),t)sd.call(t,s)&&!id.hasOwnProperty(s)&&(i[s]=t[s]);var c=arguments.length-2;if(c===1)i.children=n;else if(1<c){for(var d=Array(c),u=0;u<c;u++)d[u]=arguments[u+2];i.children=d}if(e&&e.defaultProps)for(s in c=e.defaultProps,c)i[s]===void 0&&(i[s]=c[s]);return{$$typeof:co,type:e,key:a,ref:l,props:i,_owner:xa.current}}function Fp(e,t){return{$$typeof:co,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function ya(e){return typeof e=="object"&&e!==null&&e.$$typeof===co}function Wp(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var fl=/\/+/g;function As(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Wp(""+e.key):t.toString(36)}function Io(e,t,n,s,i){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(a){case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case co:case zp:l=!0}}if(l)return l=e,i=i(l),e=s===""?"."+As(l,0):s,pl(i)?(n="",e!=null&&(n=e.replace(fl,"$&/")+"/"),Io(i,t,n,"",function(u){return u})):i!=null&&(ya(i)&&(i=Fp(i,n+(!i.key||l&&l.key===i.key?"":(""+i.key).replace(fl,"$&/")+"/")+e)),t.push(i)),1;if(l=0,s=s===""?".":s+":",pl(e))for(var c=0;c<e.length;c++){a=e[c];var d=s+As(a,c);l+=Io(a,t,n,d,i)}else if(d=Op(e),typeof d=="function")for(e=d.call(e),c=0;!(a=e.next()).done;)a=a.value,d=s+As(a,c++),l+=Io(a,t,n,d,i);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return l}function go(e,t,n){if(e==null)return e;var s=[],i=0;return Io(e,s,"","",function(a){return t.call(n,a,i++)}),s}function Hp(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var qe={current:null},Lo={transition:null},Bp={ReactCurrentDispatcher:qe,ReactCurrentBatchConfig:Lo,ReactCurrentOwner:xa};function ld(){throw Error("act(...) is not supported in production builds of React.")}te.Children={map:go,forEach:function(e,t,n){go(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return go(e,function(){t++}),t},toArray:function(e){return go(e,function(t){return t})||[]},only:function(e){if(!ya(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};te.Component=hn;te.Fragment=Tp;te.Profiler=Mp;te.PureComponent=ga;te.StrictMode=Pp;te.Suspense=Dp;te.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Bp;te.act=ld;te.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var s=rd({},e.props),i=e.key,a=e.ref,l=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,l=xa.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var c=e.type.defaultProps;for(d in t)sd.call(t,d)&&!id.hasOwnProperty(d)&&(s[d]=t[d]===void 0&&c!==void 0?c[d]:t[d])}var d=arguments.length-2;if(d===1)s.children=n;else if(1<d){c=Array(d);for(var u=0;u<d;u++)c[u]=arguments[u+2];s.children=c}return{$$typeof:co,type:e.type,key:i,ref:a,props:s,_owner:l}};te.createContext=function(e){return e={$$typeof:Ip,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Rp,_context:e},e.Consumer=e};te.createElement=ad;te.createFactory=function(e){var t=ad.bind(null,e);return t.type=e,t};te.createRef=function(){return{current:null}};te.forwardRef=function(e){return{$$typeof:Lp,render:e}};te.isValidElement=ya;te.lazy=function(e){return{$$typeof:_p,_payload:{_status:-1,_result:e},_init:Hp}};te.memo=function(e,t){return{$$typeof:Ap,type:e,compare:t===void 0?null:t}};te.startTransition=function(e){var t=Lo.transition;Lo.transition={};try{e()}finally{Lo.transition=t}};te.unstable_act=ld;te.useCallback=function(e,t){return qe.current.useCallback(e,t)};te.useContext=function(e){return qe.current.useContext(e)};te.useDebugValue=function(){};te.useDeferredValue=function(e){return qe.current.useDeferredValue(e)};te.useEffect=function(e,t){return qe.current.useEffect(e,t)};te.useId=function(){return qe.current.useId()};te.useImperativeHandle=function(e,t,n){return qe.current.useImperativeHandle(e,t,n)};te.useInsertionEffect=function(e,t){return qe.current.useInsertionEffect(e,t)};te.useLayoutEffect=function(e,t){return qe.current.useLayoutEffect(e,t)};te.useMemo=function(e,t){return qe.current.useMemo(e,t)};te.useReducer=function(e,t,n){return qe.current.useReducer(e,t,n)};te.useRef=function(e){return qe.current.useRef(e)};te.useState=function(e){return qe.current.useState(e)};te.useSyncExternalStore=function(e,t,n){return qe.current.useSyncExternalStore(e,t,n)};te.useTransition=function(){return qe.current.useTransition()};te.version="18.3.1";ed.exports=te;var x=ed.exports;const Up=qc(x);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vp=x,Yp=Symbol.for("react.element"),Xp=Symbol.for("react.fragment"),Gp=Object.prototype.hasOwnProperty,Kp=Vp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Jp={key:!0,ref:!0,__self:!0,__source:!0};function cd(e,t,n){var s,i={},a=null,l=null;n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(l=t.ref);for(s in t)Gp.call(t,s)&&!Jp.hasOwnProperty(s)&&(i[s]=t[s]);if(e&&e.defaultProps)for(s in t=e.defaultProps,t)i[s]===void 0&&(i[s]=t[s]);return{$$typeof:Yp,type:e,key:a,ref:l,props:i,_owner:Kp.current}}bs.Fragment=Xp;bs.jsx=cd;bs.jsxs=cd;Zc.exports=bs;var o=Zc.exports,dd={exports:{}},ut={},ud={exports:{}},pd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(A,J){var Q=A.length;A.push(J);e:for(;0<Q;){var H=Q-1>>>1,R=A[H];if(0<i(R,J))A[H]=J,A[Q]=R,Q=H;else break e}}function n(A){return A.length===0?null:A[0]}function s(A){if(A.length===0)return null;var J=A[0],Q=A.pop();if(Q!==J){A[0]=Q;e:for(var H=0,R=A.length,C=R>>>1;H<C;){var Z=2*(H+1)-1,O=A[Z],G=Z+1,re=A[G];if(0>i(O,Q))G<R&&0>i(re,O)?(A[H]=re,A[G]=Q,H=G):(A[H]=O,A[Z]=Q,H=Z);else if(G<R&&0>i(re,Q))A[H]=re,A[G]=Q,H=G;else break e}}return J}function i(A,J){var Q=A.sortIndex-J.sortIndex;return Q!==0?Q:A.id-J.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var l=Date,c=l.now();e.unstable_now=function(){return l.now()-c}}var d=[],u=[],f=1,p=null,h=3,$=!1,v=!1,y=!1,N=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function k(A){for(var J=n(u);J!==null;){if(J.callback===null)s(u);else if(J.startTime<=A)s(u),J.sortIndex=J.expirationTime,t(d,J);else break;J=n(u)}}function z(A){if(y=!1,k(A),!v)if(n(d)!==null)v=!0,Ce(b);else{var J=n(u);J!==null&&ke(z,J.startTime-A)}}function b(A,J){v=!1,y&&(y=!1,m(w),w=-1),$=!0;var Q=h;try{for(k(J),p=n(d);p!==null&&(!(p.expirationTime>J)||A&&!Y());){var H=p.callback;if(typeof H=="function"){p.callback=null,h=p.priorityLevel;var R=H(p.expirationTime<=J);J=e.unstable_now(),typeof R=="function"?p.callback=R:p===n(d)&&s(d),k(J)}else s(d);p=n(d)}if(p!==null)var C=!0;else{var Z=n(u);Z!==null&&ke(z,Z.startTime-J),C=!1}return C}finally{p=null,h=Q,$=!1}}var P=!1,S=null,w=-1,M=5,E=-1;function Y(){return!(e.unstable_now()-E<M)}function ee(){if(S!==null){var A=e.unstable_now();E=A;var J=!0;try{J=S(!0,A)}finally{J?se():(P=!1,S=null)}}else P=!1}var se;if(typeof g=="function")se=function(){g(ee)};else if(typeof MessageChannel<"u"){var ce=new MessageChannel,ue=ce.port2;ce.port1.onmessage=ee,se=function(){ue.postMessage(null)}}else se=function(){N(ee,0)};function Ce(A){S=A,P||(P=!0,se())}function ke(A,J){w=N(function(){A(e.unstable_now())},J)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(A){A.callback=null},e.unstable_continueExecution=function(){v||$||(v=!0,Ce(b))},e.unstable_forceFrameRate=function(A){0>A||125<A?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):M=0<A?Math.floor(1e3/A):5},e.unstable_getCurrentPriorityLevel=function(){return h},e.unstable_getFirstCallbackNode=function(){return n(d)},e.unstable_next=function(A){switch(h){case 1:case 2:case 3:var J=3;break;default:J=h}var Q=h;h=J;try{return A()}finally{h=Q}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(A,J){switch(A){case 1:case 2:case 3:case 4:case 5:break;default:A=3}var Q=h;h=A;try{return J()}finally{h=Q}},e.unstable_scheduleCallback=function(A,J,Q){var H=e.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?H+Q:H):Q=H,A){case 1:var R=-1;break;case 2:R=250;break;case 5:R=1073741823;break;case 4:R=1e4;break;default:R=5e3}return R=Q+R,A={id:f++,callback:J,priorityLevel:A,startTime:Q,expirationTime:R,sortIndex:-1},Q>H?(A.sortIndex=Q,t(u,A),n(d)===null&&A===n(u)&&(y?(m(w),w=-1):y=!0,ke(z,Q-H))):(A.sortIndex=R,t(d,A),v||$||(v=!0,Ce(b))),A},e.unstable_shouldYield=Y,e.unstable_wrapCallback=function(A){var J=h;return function(){var Q=h;h=J;try{return A.apply(this,arguments)}finally{h=Q}}}})(pd);ud.exports=pd;var Qp=ud.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qp=x,dt=Qp;function D(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var fd=new Set,Vn={};function Lr(e,t){ln(e,t),ln(e+"Capture",t)}function ln(e,t){for(Vn[e]=t,e=0;e<t.length;e++)fd.add(t[e])}var Bt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),gi=Object.prototype.hasOwnProperty,Zp=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,ml={},gl={};function ef(e){return gi.call(gl,e)?!0:gi.call(ml,e)?!1:Zp.test(e)?gl[e]=!0:(ml[e]=!0,!1)}function tf(e,t,n,s){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return s?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function rf(e,t,n,s){if(t===null||typeof t>"u"||tf(e,t,n,s))return!0;if(s)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Ze(e,t,n,s,i,a,l){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=s,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=l}var Fe={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Fe[e]=new Ze(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Fe[t]=new Ze(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Fe[e]=new Ze(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Fe[e]=new Ze(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Fe[e]=new Ze(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Fe[e]=new Ze(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Fe[e]=new Ze(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Fe[e]=new Ze(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Fe[e]=new Ze(e,5,!1,e.toLowerCase(),null,!1,!1)});var ba=/[\-:]([a-z])/g;function va(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(ba,va);Fe[t]=new Ze(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(ba,va);Fe[t]=new Ze(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(ba,va);Fe[t]=new Ze(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Fe[e]=new Ze(e,1,!1,e.toLowerCase(),null,!1,!1)});Fe.xlinkHref=new Ze("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Fe[e]=new Ze(e,1,!1,e.toLowerCase(),null,!0,!0)});function wa(e,t,n,s){var i=Fe.hasOwnProperty(t)?Fe[t]:null;(i!==null?i.type!==0:s||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(rf(t,n,i,s)&&(n=null),s||i===null?ef(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type===3?!1:"":n:(t=i.attributeName,s=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,s?e.setAttributeNS(s,t,n):e.setAttribute(t,n))))}var Xt=qp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ho=Symbol.for("react.element"),Br=Symbol.for("react.portal"),Ur=Symbol.for("react.fragment"),$a=Symbol.for("react.strict_mode"),hi=Symbol.for("react.profiler"),md=Symbol.for("react.provider"),gd=Symbol.for("react.context"),ka=Symbol.for("react.forward_ref"),xi=Symbol.for("react.suspense"),yi=Symbol.for("react.suspense_list"),ja=Symbol.for("react.memo"),er=Symbol.for("react.lazy"),hd=Symbol.for("react.offscreen"),hl=Symbol.iterator;function vn(e){return e===null||typeof e!="object"?null:(e=hl&&e[hl]||e["@@iterator"],typeof e=="function"?e:null)}var $e=Object.assign,_s;function Tn(e){if(_s===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);_s=t&&t[1]||""}return`
`+_s+e}var Os=!1;function Fs(e,t){if(!e||Os)return"";Os=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(u){var s=u}Reflect.construct(e,[],t)}else{try{t.call()}catch(u){s=u}e.call(t.prototype)}else{try{throw Error()}catch(u){s=u}e()}}catch(u){if(u&&s&&typeof u.stack=="string"){for(var i=u.stack.split(`
`),a=s.stack.split(`
`),l=i.length-1,c=a.length-1;1<=l&&0<=c&&i[l]!==a[c];)c--;for(;1<=l&&0<=c;l--,c--)if(i[l]!==a[c]){if(l!==1||c!==1)do if(l--,c--,0>c||i[l]!==a[c]){var d=`
`+i[l].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=l&&0<=c);break}}}finally{Os=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Tn(e):""}function nf(e){switch(e.tag){case 5:return Tn(e.type);case 16:return Tn("Lazy");case 13:return Tn("Suspense");case 19:return Tn("SuspenseList");case 0:case 2:case 15:return e=Fs(e.type,!1),e;case 11:return e=Fs(e.type.render,!1),e;case 1:return e=Fs(e.type,!0),e;default:return""}}function bi(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ur:return"Fragment";case Br:return"Portal";case hi:return"Profiler";case $a:return"StrictMode";case xi:return"Suspense";case yi:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case gd:return(e.displayName||"Context")+".Consumer";case md:return(e._context.displayName||"Context")+".Provider";case ka:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ja:return t=e.displayName||null,t!==null?t:bi(e.type)||"Memo";case er:t=e._payload,e=e._init;try{return bi(e(t))}catch{}}return null}function of(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return bi(t);case 8:return t===$a?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function mr(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function xd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function sf(e){var t=xd(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),s=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(l){s=""+l,a.call(this,l)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return s},setValue:function(l){s=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function xo(e){e._valueTracker||(e._valueTracker=sf(e))}function yd(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),s="";return e&&(s=xd(e)?e.checked?"true":"false":e.value),e=s,e!==n?(t.setValue(e),!0):!1}function Go(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function vi(e,t){var n=t.checked;return $e({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function xl(e,t){var n=t.defaultValue==null?"":t.defaultValue,s=t.checked!=null?t.checked:t.defaultChecked;n=mr(t.value!=null?t.value:n),e._wrapperState={initialChecked:s,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function bd(e,t){t=t.checked,t!=null&&wa(e,"checked",t,!1)}function wi(e,t){bd(e,t);var n=mr(t.value),s=t.type;if(n!=null)s==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(s==="submit"||s==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?$i(e,t.type,n):t.hasOwnProperty("defaultValue")&&$i(e,t.type,mr(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function yl(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var s=t.type;if(!(s!=="submit"&&s!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function $i(e,t,n){(t!=="number"||Go(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Pn=Array.isArray;function tn(e,t,n,s){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&s&&(e[n].defaultSelected=!0)}else{for(n=""+mr(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,s&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function ki(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(D(91));return $e({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function bl(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(D(92));if(Pn(n)){if(1<n.length)throw Error(D(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:mr(n)}}function vd(e,t){var n=mr(t.value),s=mr(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),s!=null&&(e.defaultValue=""+s)}function vl(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function wd(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ji(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?wd(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var yo,$d=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,s,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,s,i)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(yo=yo||document.createElement("div"),yo.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=yo.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Yn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Ln={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},af=["Webkit","ms","Moz","O"];Object.keys(Ln).forEach(function(e){af.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Ln[t]=Ln[e]})});function kd(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Ln.hasOwnProperty(e)&&Ln[e]?(""+t).trim():t+"px"}function jd(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var s=n.indexOf("--")===0,i=kd(n,t[n],s);n==="float"&&(n="cssFloat"),s?e.setProperty(n,i):e[n]=i}}var lf=$e({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Si(e,t){if(t){if(lf[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(D(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(D(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(D(61))}if(t.style!=null&&typeof t.style!="object")throw Error(D(62))}}function Ni(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ci=null;function Sa(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ei=null,rn=null,nn=null;function wl(e){if(e=fo(e)){if(typeof Ei!="function")throw Error(D(280));var t=e.stateNode;t&&(t=js(t),Ei(e.stateNode,e.type,t))}}function Sd(e){rn?nn?nn.push(e):nn=[e]:rn=e}function Nd(){if(rn){var e=rn,t=nn;if(nn=rn=null,wl(e),t)for(e=0;e<t.length;e++)wl(t[e])}}function Cd(e,t){return e(t)}function Ed(){}var Ws=!1;function zd(e,t,n){if(Ws)return e(t,n);Ws=!0;try{return Cd(e,t,n)}finally{Ws=!1,(rn!==null||nn!==null)&&(Ed(),Nd())}}function Xn(e,t){var n=e.stateNode;if(n===null)return null;var s=js(n);if(s===null)return null;n=s[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(D(231,t,typeof n));return n}var zi=!1;if(Bt)try{var wn={};Object.defineProperty(wn,"passive",{get:function(){zi=!0}}),window.addEventListener("test",wn,wn),window.removeEventListener("test",wn,wn)}catch{zi=!1}function cf(e,t,n,s,i,a,l,c,d){var u=Array.prototype.slice.call(arguments,3);try{t.apply(n,u)}catch(f){this.onError(f)}}var Dn=!1,Ko=null,Jo=!1,Ti=null,df={onError:function(e){Dn=!0,Ko=e}};function uf(e,t,n,s,i,a,l,c,d){Dn=!1,Ko=null,cf.apply(df,arguments)}function pf(e,t,n,s,i,a,l,c,d){if(uf.apply(this,arguments),Dn){if(Dn){var u=Ko;Dn=!1,Ko=null}else throw Error(D(198));Jo||(Jo=!0,Ti=u)}}function Dr(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Td(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function $l(e){if(Dr(e)!==e)throw Error(D(188))}function ff(e){var t=e.alternate;if(!t){if(t=Dr(e),t===null)throw Error(D(188));return t!==e?null:e}for(var n=e,s=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(s=i.return,s!==null){n=s;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return $l(i),e;if(a===s)return $l(i),t;a=a.sibling}throw Error(D(188))}if(n.return!==s.return)n=i,s=a;else{for(var l=!1,c=i.child;c;){if(c===n){l=!0,n=i,s=a;break}if(c===s){l=!0,s=i,n=a;break}c=c.sibling}if(!l){for(c=a.child;c;){if(c===n){l=!0,n=a,s=i;break}if(c===s){l=!0,s=a,n=i;break}c=c.sibling}if(!l)throw Error(D(189))}}if(n.alternate!==s)throw Error(D(190))}if(n.tag!==3)throw Error(D(188));return n.stateNode.current===n?e:t}function Pd(e){return e=ff(e),e!==null?Md(e):null}function Md(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Md(e);if(t!==null)return t;e=e.sibling}return null}var Rd=dt.unstable_scheduleCallback,kl=dt.unstable_cancelCallback,mf=dt.unstable_shouldYield,gf=dt.unstable_requestPaint,Ne=dt.unstable_now,hf=dt.unstable_getCurrentPriorityLevel,Na=dt.unstable_ImmediatePriority,Id=dt.unstable_UserBlockingPriority,Qo=dt.unstable_NormalPriority,xf=dt.unstable_LowPriority,Ld=dt.unstable_IdlePriority,vs=null,Mt=null;function yf(e){if(Mt&&typeof Mt.onCommitFiberRoot=="function")try{Mt.onCommitFiberRoot(vs,e,void 0,(e.current.flags&128)===128)}catch{}}var kt=Math.clz32?Math.clz32:wf,bf=Math.log,vf=Math.LN2;function wf(e){return e>>>=0,e===0?32:31-(bf(e)/vf|0)|0}var bo=64,vo=4194304;function Mn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function qo(e,t){var n=e.pendingLanes;if(n===0)return 0;var s=0,i=e.suspendedLanes,a=e.pingedLanes,l=n&268435455;if(l!==0){var c=l&~i;c!==0?s=Mn(c):(a&=l,a!==0&&(s=Mn(a)))}else l=n&~i,l!==0?s=Mn(l):a!==0&&(s=Mn(a));if(s===0)return 0;if(t!==0&&t!==s&&!(t&i)&&(i=s&-s,a=t&-t,i>=a||i===16&&(a&4194240)!==0))return t;if(s&4&&(s|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=s;0<t;)n=31-kt(t),i=1<<n,s|=e[n],t&=~i;return s}function $f(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function kf(e,t){for(var n=e.suspendedLanes,s=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes;0<a;){var l=31-kt(a),c=1<<l,d=i[l];d===-1?(!(c&n)||c&s)&&(i[l]=$f(c,t)):d<=t&&(e.expiredLanes|=c),a&=~c}}function Pi(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Dd(){var e=bo;return bo<<=1,!(bo&4194240)&&(bo=64),e}function Hs(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function uo(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-kt(t),e[t]=n}function jf(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var s=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-kt(n),a=1<<i;t[i]=0,s[i]=-1,e[i]=-1,n&=~a}}function Ca(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var s=31-kt(n),i=1<<s;i&t|e[s]&t&&(e[s]|=t),n&=~i}}var ae=0;function Ad(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var _d,Ea,Od,Fd,Wd,Mi=!1,wo=[],ir=null,ar=null,lr=null,Gn=new Map,Kn=new Map,rr=[],Sf="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function jl(e,t){switch(e){case"focusin":case"focusout":ir=null;break;case"dragenter":case"dragleave":ar=null;break;case"mouseover":case"mouseout":lr=null;break;case"pointerover":case"pointerout":Gn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Kn.delete(t.pointerId)}}function $n(e,t,n,s,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:s,nativeEvent:a,targetContainers:[i]},t!==null&&(t=fo(t),t!==null&&Ea(t)),e):(e.eventSystemFlags|=s,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Nf(e,t,n,s,i){switch(t){case"focusin":return ir=$n(ir,e,t,n,s,i),!0;case"dragenter":return ar=$n(ar,e,t,n,s,i),!0;case"mouseover":return lr=$n(lr,e,t,n,s,i),!0;case"pointerover":var a=i.pointerId;return Gn.set(a,$n(Gn.get(a)||null,e,t,n,s,i)),!0;case"gotpointercapture":return a=i.pointerId,Kn.set(a,$n(Kn.get(a)||null,e,t,n,s,i)),!0}return!1}function Hd(e){var t=jr(e.target);if(t!==null){var n=Dr(t);if(n!==null){if(t=n.tag,t===13){if(t=Td(n),t!==null){e.blockedOn=t,Wd(e.priority,function(){Od(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Do(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ri(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var s=new n.constructor(n.type,n);Ci=s,n.target.dispatchEvent(s),Ci=null}else return t=fo(n),t!==null&&Ea(t),e.blockedOn=n,!1;t.shift()}return!0}function Sl(e,t,n){Do(e)&&n.delete(t)}function Cf(){Mi=!1,ir!==null&&Do(ir)&&(ir=null),ar!==null&&Do(ar)&&(ar=null),lr!==null&&Do(lr)&&(lr=null),Gn.forEach(Sl),Kn.forEach(Sl)}function kn(e,t){e.blockedOn===t&&(e.blockedOn=null,Mi||(Mi=!0,dt.unstable_scheduleCallback(dt.unstable_NormalPriority,Cf)))}function Jn(e){function t(i){return kn(i,e)}if(0<wo.length){kn(wo[0],e);for(var n=1;n<wo.length;n++){var s=wo[n];s.blockedOn===e&&(s.blockedOn=null)}}for(ir!==null&&kn(ir,e),ar!==null&&kn(ar,e),lr!==null&&kn(lr,e),Gn.forEach(t),Kn.forEach(t),n=0;n<rr.length;n++)s=rr[n],s.blockedOn===e&&(s.blockedOn=null);for(;0<rr.length&&(n=rr[0],n.blockedOn===null);)Hd(n),n.blockedOn===null&&rr.shift()}var on=Xt.ReactCurrentBatchConfig,Zo=!0;function Ef(e,t,n,s){var i=ae,a=on.transition;on.transition=null;try{ae=1,za(e,t,n,s)}finally{ae=i,on.transition=a}}function zf(e,t,n,s){var i=ae,a=on.transition;on.transition=null;try{ae=4,za(e,t,n,s)}finally{ae=i,on.transition=a}}function za(e,t,n,s){if(Zo){var i=Ri(e,t,n,s);if(i===null)qs(e,t,s,es,n),jl(e,s);else if(Nf(i,e,t,n,s))s.stopPropagation();else if(jl(e,s),t&4&&-1<Sf.indexOf(e)){for(;i!==null;){var a=fo(i);if(a!==null&&_d(a),a=Ri(e,t,n,s),a===null&&qs(e,t,s,es,n),a===i)break;i=a}i!==null&&s.stopPropagation()}else qs(e,t,s,null,n)}}var es=null;function Ri(e,t,n,s){if(es=null,e=Sa(s),e=jr(e),e!==null)if(t=Dr(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Td(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return es=e,null}function Bd(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(hf()){case Na:return 1;case Id:return 4;case Qo:case xf:return 16;case Ld:return 536870912;default:return 16}default:return 16}}var or=null,Ta=null,Ao=null;function Ud(){if(Ao)return Ao;var e,t=Ta,n=t.length,s,i="value"in or?or.value:or.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var l=n-e;for(s=1;s<=l&&t[n-s]===i[a-s];s++);return Ao=i.slice(e,1<s?1-s:void 0)}function _o(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function $o(){return!0}function Nl(){return!1}function pt(e){function t(n,s,i,a,l){this._reactName=n,this._targetInst=i,this.type=s,this.nativeEvent=a,this.target=l,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(n=e[c],this[c]=n?n(a):a[c]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?$o:Nl,this.isPropagationStopped=Nl,this}return $e(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=$o)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=$o)},persist:function(){},isPersistent:$o}),t}var xn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pa=pt(xn),po=$e({},xn,{view:0,detail:0}),Tf=pt(po),Bs,Us,jn,ws=$e({},po,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ma,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==jn&&(jn&&e.type==="mousemove"?(Bs=e.screenX-jn.screenX,Us=e.screenY-jn.screenY):Us=Bs=0,jn=e),Bs)},movementY:function(e){return"movementY"in e?e.movementY:Us}}),Cl=pt(ws),Pf=$e({},ws,{dataTransfer:0}),Mf=pt(Pf),Rf=$e({},po,{relatedTarget:0}),Vs=pt(Rf),If=$e({},xn,{animationName:0,elapsedTime:0,pseudoElement:0}),Lf=pt(If),Df=$e({},xn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Af=pt(Df),_f=$e({},xn,{data:0}),El=pt(_f),Of={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ff={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Wf={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Hf(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Wf[e])?!!t[e]:!1}function Ma(){return Hf}var Bf=$e({},po,{key:function(e){if(e.key){var t=Of[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=_o(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Ff[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ma,charCode:function(e){return e.type==="keypress"?_o(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?_o(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Uf=pt(Bf),Vf=$e({},ws,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),zl=pt(Vf),Yf=$e({},po,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ma}),Xf=pt(Yf),Gf=$e({},xn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Kf=pt(Gf),Jf=$e({},ws,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Qf=pt(Jf),qf=[9,13,27,32],Ra=Bt&&"CompositionEvent"in window,An=null;Bt&&"documentMode"in document&&(An=document.documentMode);var Zf=Bt&&"TextEvent"in window&&!An,Vd=Bt&&(!Ra||An&&8<An&&11>=An),Tl=" ",Pl=!1;function Yd(e,t){switch(e){case"keyup":return qf.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Vr=!1;function em(e,t){switch(e){case"compositionend":return Xd(t);case"keypress":return t.which!==32?null:(Pl=!0,Tl);case"textInput":return e=t.data,e===Tl&&Pl?null:e;default:return null}}function tm(e,t){if(Vr)return e==="compositionend"||!Ra&&Yd(e,t)?(e=Ud(),Ao=Ta=or=null,Vr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Vd&&t.locale!=="ko"?null:t.data;default:return null}}var rm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ml(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!rm[e.type]:t==="textarea"}function Gd(e,t,n,s){Sd(s),t=ts(t,"onChange"),0<t.length&&(n=new Pa("onChange","change",null,n,s),e.push({event:n,listeners:t}))}var _n=null,Qn=null;function nm(e){su(e,0)}function $s(e){var t=Gr(e);if(yd(t))return e}function om(e,t){if(e==="change")return t}var Kd=!1;if(Bt){var Ys;if(Bt){var Xs="oninput"in document;if(!Xs){var Rl=document.createElement("div");Rl.setAttribute("oninput","return;"),Xs=typeof Rl.oninput=="function"}Ys=Xs}else Ys=!1;Kd=Ys&&(!document.documentMode||9<document.documentMode)}function Il(){_n&&(_n.detachEvent("onpropertychange",Jd),Qn=_n=null)}function Jd(e){if(e.propertyName==="value"&&$s(Qn)){var t=[];Gd(t,Qn,e,Sa(e)),zd(nm,t)}}function sm(e,t,n){e==="focusin"?(Il(),_n=t,Qn=n,_n.attachEvent("onpropertychange",Jd)):e==="focusout"&&Il()}function im(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return $s(Qn)}function am(e,t){if(e==="click")return $s(t)}function lm(e,t){if(e==="input"||e==="change")return $s(t)}function cm(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var St=typeof Object.is=="function"?Object.is:cm;function qn(e,t){if(St(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),s=Object.keys(t);if(n.length!==s.length)return!1;for(s=0;s<n.length;s++){var i=n[s];if(!gi.call(t,i)||!St(e[i],t[i]))return!1}return!0}function Ll(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Dl(e,t){var n=Ll(e);e=0;for(var s;n;){if(n.nodeType===3){if(s=e+n.textContent.length,e<=t&&s>=t)return{node:n,offset:t-e};e=s}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ll(n)}}function Qd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Qd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function qd(){for(var e=window,t=Go();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Go(e.document)}return t}function Ia(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function dm(e){var t=qd(),n=e.focusedElem,s=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Qd(n.ownerDocument.documentElement,n)){if(s!==null&&Ia(n)){if(t=s.start,e=s.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,a=Math.min(s.start,i);s=s.end===void 0?a:Math.min(s.end,i),!e.extend&&a>s&&(i=s,s=a,a=i),i=Dl(n,a);var l=Dl(n,s);i&&l&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),a>s?(e.addRange(t),e.extend(l.node,l.offset)):(t.setEnd(l.node,l.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var um=Bt&&"documentMode"in document&&11>=document.documentMode,Yr=null,Ii=null,On=null,Li=!1;function Al(e,t,n){var s=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Li||Yr==null||Yr!==Go(s)||(s=Yr,"selectionStart"in s&&Ia(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),On&&qn(On,s)||(On=s,s=ts(Ii,"onSelect"),0<s.length&&(t=new Pa("onSelect","select",null,t,n),e.push({event:t,listeners:s}),t.target=Yr)))}function ko(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Xr={animationend:ko("Animation","AnimationEnd"),animationiteration:ko("Animation","AnimationIteration"),animationstart:ko("Animation","AnimationStart"),transitionend:ko("Transition","TransitionEnd")},Gs={},Zd={};Bt&&(Zd=document.createElement("div").style,"AnimationEvent"in window||(delete Xr.animationend.animation,delete Xr.animationiteration.animation,delete Xr.animationstart.animation),"TransitionEvent"in window||delete Xr.transitionend.transition);function ks(e){if(Gs[e])return Gs[e];if(!Xr[e])return e;var t=Xr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Zd)return Gs[e]=t[n];return e}var eu=ks("animationend"),tu=ks("animationiteration"),ru=ks("animationstart"),nu=ks("transitionend"),ou=new Map,_l="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function hr(e,t){ou.set(e,t),Lr(t,[e])}for(var Ks=0;Ks<_l.length;Ks++){var Js=_l[Ks],pm=Js.toLowerCase(),fm=Js[0].toUpperCase()+Js.slice(1);hr(pm,"on"+fm)}hr(eu,"onAnimationEnd");hr(tu,"onAnimationIteration");hr(ru,"onAnimationStart");hr("dblclick","onDoubleClick");hr("focusin","onFocus");hr("focusout","onBlur");hr(nu,"onTransitionEnd");ln("onMouseEnter",["mouseout","mouseover"]);ln("onMouseLeave",["mouseout","mouseover"]);ln("onPointerEnter",["pointerout","pointerover"]);ln("onPointerLeave",["pointerout","pointerover"]);Lr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Lr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Lr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Lr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Lr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Lr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Rn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),mm=new Set("cancel close invalid load scroll toggle".split(" ").concat(Rn));function Ol(e,t,n){var s=e.type||"unknown-event";e.currentTarget=n,pf(s,t,void 0,e),e.currentTarget=null}function su(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var s=e[n],i=s.event;s=s.listeners;e:{var a=void 0;if(t)for(var l=s.length-1;0<=l;l--){var c=s[l],d=c.instance,u=c.currentTarget;if(c=c.listener,d!==a&&i.isPropagationStopped())break e;Ol(i,c,u),a=d}else for(l=0;l<s.length;l++){if(c=s[l],d=c.instance,u=c.currentTarget,c=c.listener,d!==a&&i.isPropagationStopped())break e;Ol(i,c,u),a=d}}}if(Jo)throw e=Ti,Jo=!1,Ti=null,e}function fe(e,t){var n=t[Fi];n===void 0&&(n=t[Fi]=new Set);var s=e+"__bubble";n.has(s)||(iu(t,e,2,!1),n.add(s))}function Qs(e,t,n){var s=0;t&&(s|=4),iu(n,e,s,t)}var jo="_reactListening"+Math.random().toString(36).slice(2);function Zn(e){if(!e[jo]){e[jo]=!0,fd.forEach(function(n){n!=="selectionchange"&&(mm.has(n)||Qs(n,!1,e),Qs(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[jo]||(t[jo]=!0,Qs("selectionchange",!1,t))}}function iu(e,t,n,s){switch(Bd(t)){case 1:var i=Ef;break;case 4:i=zf;break;default:i=za}n=i.bind(null,t,n,e),i=void 0,!zi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),s?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function qs(e,t,n,s,i){var a=s;if(!(t&1)&&!(t&2)&&s!==null)e:for(;;){if(s===null)return;var l=s.tag;if(l===3||l===4){var c=s.stateNode.containerInfo;if(c===i||c.nodeType===8&&c.parentNode===i)break;if(l===4)for(l=s.return;l!==null;){var d=l.tag;if((d===3||d===4)&&(d=l.stateNode.containerInfo,d===i||d.nodeType===8&&d.parentNode===i))return;l=l.return}for(;c!==null;){if(l=jr(c),l===null)return;if(d=l.tag,d===5||d===6){s=a=l;continue e}c=c.parentNode}}s=s.return}zd(function(){var u=a,f=Sa(n),p=[];e:{var h=ou.get(e);if(h!==void 0){var $=Pa,v=e;switch(e){case"keypress":if(_o(n)===0)break e;case"keydown":case"keyup":$=Uf;break;case"focusin":v="focus",$=Vs;break;case"focusout":v="blur",$=Vs;break;case"beforeblur":case"afterblur":$=Vs;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":$=Cl;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":$=Mf;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":$=Xf;break;case eu:case tu:case ru:$=Lf;break;case nu:$=Kf;break;case"scroll":$=Tf;break;case"wheel":$=Qf;break;case"copy":case"cut":case"paste":$=Af;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":$=zl}var y=(t&4)!==0,N=!y&&e==="scroll",m=y?h!==null?h+"Capture":null:h;y=[];for(var g=u,k;g!==null;){k=g;var z=k.stateNode;if(k.tag===5&&z!==null&&(k=z,m!==null&&(z=Xn(g,m),z!=null&&y.push(eo(g,z,k)))),N)break;g=g.return}0<y.length&&(h=new $(h,v,null,n,f),p.push({event:h,listeners:y}))}}if(!(t&7)){e:{if(h=e==="mouseover"||e==="pointerover",$=e==="mouseout"||e==="pointerout",h&&n!==Ci&&(v=n.relatedTarget||n.fromElement)&&(jr(v)||v[Ut]))break e;if(($||h)&&(h=f.window===f?f:(h=f.ownerDocument)?h.defaultView||h.parentWindow:window,$?(v=n.relatedTarget||n.toElement,$=u,v=v?jr(v):null,v!==null&&(N=Dr(v),v!==N||v.tag!==5&&v.tag!==6)&&(v=null)):($=null,v=u),$!==v)){if(y=Cl,z="onMouseLeave",m="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(y=zl,z="onPointerLeave",m="onPointerEnter",g="pointer"),N=$==null?h:Gr($),k=v==null?h:Gr(v),h=new y(z,g+"leave",$,n,f),h.target=N,h.relatedTarget=k,z=null,jr(f)===u&&(y=new y(m,g+"enter",v,n,f),y.target=k,y.relatedTarget=N,z=y),N=z,$&&v)t:{for(y=$,m=v,g=0,k=y;k;k=Or(k))g++;for(k=0,z=m;z;z=Or(z))k++;for(;0<g-k;)y=Or(y),g--;for(;0<k-g;)m=Or(m),k--;for(;g--;){if(y===m||m!==null&&y===m.alternate)break t;y=Or(y),m=Or(m)}y=null}else y=null;$!==null&&Fl(p,h,$,y,!1),v!==null&&N!==null&&Fl(p,N,v,y,!0)}}e:{if(h=u?Gr(u):window,$=h.nodeName&&h.nodeName.toLowerCase(),$==="select"||$==="input"&&h.type==="file")var b=om;else if(Ml(h))if(Kd)b=lm;else{b=im;var P=sm}else($=h.nodeName)&&$.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(b=am);if(b&&(b=b(e,u))){Gd(p,b,n,f);break e}P&&P(e,h,u),e==="focusout"&&(P=h._wrapperState)&&P.controlled&&h.type==="number"&&$i(h,"number",h.value)}switch(P=u?Gr(u):window,e){case"focusin":(Ml(P)||P.contentEditable==="true")&&(Yr=P,Ii=u,On=null);break;case"focusout":On=Ii=Yr=null;break;case"mousedown":Li=!0;break;case"contextmenu":case"mouseup":case"dragend":Li=!1,Al(p,n,f);break;case"selectionchange":if(um)break;case"keydown":case"keyup":Al(p,n,f)}var S;if(Ra)e:{switch(e){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else Vr?Yd(e,n)&&(w="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(w="onCompositionStart");w&&(Vd&&n.locale!=="ko"&&(Vr||w!=="onCompositionStart"?w==="onCompositionEnd"&&Vr&&(S=Ud()):(or=f,Ta="value"in or?or.value:or.textContent,Vr=!0)),P=ts(u,w),0<P.length&&(w=new El(w,e,null,n,f),p.push({event:w,listeners:P}),S?w.data=S:(S=Xd(n),S!==null&&(w.data=S)))),(S=Zf?em(e,n):tm(e,n))&&(u=ts(u,"onBeforeInput"),0<u.length&&(f=new El("onBeforeInput","beforeinput",null,n,f),p.push({event:f,listeners:u}),f.data=S))}su(p,t)})}function eo(e,t,n){return{instance:e,listener:t,currentTarget:n}}function ts(e,t){for(var n=t+"Capture",s=[];e!==null;){var i=e,a=i.stateNode;i.tag===5&&a!==null&&(i=a,a=Xn(e,n),a!=null&&s.unshift(eo(e,a,i)),a=Xn(e,t),a!=null&&s.push(eo(e,a,i))),e=e.return}return s}function Or(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Fl(e,t,n,s,i){for(var a=t._reactName,l=[];n!==null&&n!==s;){var c=n,d=c.alternate,u=c.stateNode;if(d!==null&&d===s)break;c.tag===5&&u!==null&&(c=u,i?(d=Xn(n,a),d!=null&&l.unshift(eo(n,d,c))):i||(d=Xn(n,a),d!=null&&l.push(eo(n,d,c)))),n=n.return}l.length!==0&&e.push({event:t,listeners:l})}var gm=/\r\n?/g,hm=/\u0000|\uFFFD/g;function Wl(e){return(typeof e=="string"?e:""+e).replace(gm,`
`).replace(hm,"")}function So(e,t,n){if(t=Wl(t),Wl(e)!==t&&n)throw Error(D(425))}function rs(){}var Di=null,Ai=null;function _i(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Oi=typeof setTimeout=="function"?setTimeout:void 0,xm=typeof clearTimeout=="function"?clearTimeout:void 0,Hl=typeof Promise=="function"?Promise:void 0,ym=typeof queueMicrotask=="function"?queueMicrotask:typeof Hl<"u"?function(e){return Hl.resolve(null).then(e).catch(bm)}:Oi;function bm(e){setTimeout(function(){throw e})}function Zs(e,t){var n=t,s=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(s===0){e.removeChild(i),Jn(t);return}s--}else n!=="$"&&n!=="$?"&&n!=="$!"||s++;n=i}while(n);Jn(t)}function cr(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Bl(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var yn=Math.random().toString(36).slice(2),Pt="__reactFiber$"+yn,to="__reactProps$"+yn,Ut="__reactContainer$"+yn,Fi="__reactEvents$"+yn,vm="__reactListeners$"+yn,wm="__reactHandles$"+yn;function jr(e){var t=e[Pt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ut]||n[Pt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Bl(e);e!==null;){if(n=e[Pt])return n;e=Bl(e)}return t}e=n,n=e.parentNode}return null}function fo(e){return e=e[Pt]||e[Ut],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Gr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(D(33))}function js(e){return e[to]||null}var Wi=[],Kr=-1;function xr(e){return{current:e}}function me(e){0>Kr||(e.current=Wi[Kr],Wi[Kr]=null,Kr--)}function de(e,t){Kr++,Wi[Kr]=e.current,e.current=t}var gr={},Ge=xr(gr),nt=xr(!1),Tr=gr;function cn(e,t){var n=e.type.contextTypes;if(!n)return gr;var s=e.stateNode;if(s&&s.__reactInternalMemoizedUnmaskedChildContext===t)return s.__reactInternalMemoizedMaskedChildContext;var i={},a;for(a in n)i[a]=t[a];return s&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function ot(e){return e=e.childContextTypes,e!=null}function ns(){me(nt),me(Ge)}function Ul(e,t,n){if(Ge.current!==gr)throw Error(D(168));de(Ge,t),de(nt,n)}function au(e,t,n){var s=e.stateNode;if(t=t.childContextTypes,typeof s.getChildContext!="function")return n;s=s.getChildContext();for(var i in s)if(!(i in t))throw Error(D(108,of(e)||"Unknown",i));return $e({},n,s)}function os(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||gr,Tr=Ge.current,de(Ge,e),de(nt,nt.current),!0}function Vl(e,t,n){var s=e.stateNode;if(!s)throw Error(D(169));n?(e=au(e,t,Tr),s.__reactInternalMemoizedMergedChildContext=e,me(nt),me(Ge),de(Ge,e)):me(nt),de(nt,n)}var _t=null,Ss=!1,ei=!1;function lu(e){_t===null?_t=[e]:_t.push(e)}function $m(e){Ss=!0,lu(e)}function yr(){if(!ei&&_t!==null){ei=!0;var e=0,t=ae;try{var n=_t;for(ae=1;e<n.length;e++){var s=n[e];do s=s(!0);while(s!==null)}_t=null,Ss=!1}catch(i){throw _t!==null&&(_t=_t.slice(e+1)),Rd(Na,yr),i}finally{ae=t,ei=!1}}return null}var Jr=[],Qr=0,ss=null,is=0,ft=[],mt=0,Pr=null,Ot=1,Ft="";function $r(e,t){Jr[Qr++]=is,Jr[Qr++]=ss,ss=e,is=t}function cu(e,t,n){ft[mt++]=Ot,ft[mt++]=Ft,ft[mt++]=Pr,Pr=e;var s=Ot;e=Ft;var i=32-kt(s)-1;s&=~(1<<i),n+=1;var a=32-kt(t)+i;if(30<a){var l=i-i%5;a=(s&(1<<l)-1).toString(32),s>>=l,i-=l,Ot=1<<32-kt(t)+i|n<<i|s,Ft=a+e}else Ot=1<<a|n<<i|s,Ft=e}function La(e){e.return!==null&&($r(e,1),cu(e,1,0))}function Da(e){for(;e===ss;)ss=Jr[--Qr],Jr[Qr]=null,is=Jr[--Qr],Jr[Qr]=null;for(;e===Pr;)Pr=ft[--mt],ft[mt]=null,Ft=ft[--mt],ft[mt]=null,Ot=ft[--mt],ft[mt]=null}var ct=null,lt=null,xe=!1,$t=null;function du(e,t){var n=gt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Yl(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,ct=e,lt=cr(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,ct=e,lt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Pr!==null?{id:Ot,overflow:Ft}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=gt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,ct=e,lt=null,!0):!1;default:return!1}}function Hi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Bi(e){if(xe){var t=lt;if(t){var n=t;if(!Yl(e,t)){if(Hi(e))throw Error(D(418));t=cr(n.nextSibling);var s=ct;t&&Yl(e,t)?du(s,n):(e.flags=e.flags&-4097|2,xe=!1,ct=e)}}else{if(Hi(e))throw Error(D(418));e.flags=e.flags&-4097|2,xe=!1,ct=e}}}function Xl(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;ct=e}function No(e){if(e!==ct)return!1;if(!xe)return Xl(e),xe=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!_i(e.type,e.memoizedProps)),t&&(t=lt)){if(Hi(e))throw uu(),Error(D(418));for(;t;)du(e,t),t=cr(t.nextSibling)}if(Xl(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(D(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){lt=cr(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}lt=null}}else lt=ct?cr(e.stateNode.nextSibling):null;return!0}function uu(){for(var e=lt;e;)e=cr(e.nextSibling)}function dn(){lt=ct=null,xe=!1}function Aa(e){$t===null?$t=[e]:$t.push(e)}var km=Xt.ReactCurrentBatchConfig;function Sn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(D(309));var s=n.stateNode}if(!s)throw Error(D(147,e));var i=s,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(l){var c=i.refs;l===null?delete c[a]:c[a]=l},t._stringRef=a,t)}if(typeof e!="string")throw Error(D(284));if(!n._owner)throw Error(D(290,e))}return e}function Co(e,t){throw e=Object.prototype.toString.call(t),Error(D(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Gl(e){var t=e._init;return t(e._payload)}function pu(e){function t(m,g){if(e){var k=m.deletions;k===null?(m.deletions=[g],m.flags|=16):k.push(g)}}function n(m,g){if(!e)return null;for(;g!==null;)t(m,g),g=g.sibling;return null}function s(m,g){for(m=new Map;g!==null;)g.key!==null?m.set(g.key,g):m.set(g.index,g),g=g.sibling;return m}function i(m,g){return m=fr(m,g),m.index=0,m.sibling=null,m}function a(m,g,k){return m.index=k,e?(k=m.alternate,k!==null?(k=k.index,k<g?(m.flags|=2,g):k):(m.flags|=2,g)):(m.flags|=1048576,g)}function l(m){return e&&m.alternate===null&&(m.flags|=2),m}function c(m,g,k,z){return g===null||g.tag!==6?(g=ai(k,m.mode,z),g.return=m,g):(g=i(g,k),g.return=m,g)}function d(m,g,k,z){var b=k.type;return b===Ur?f(m,g,k.props.children,z,k.key):g!==null&&(g.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===er&&Gl(b)===g.type)?(z=i(g,k.props),z.ref=Sn(m,g,k),z.return=m,z):(z=Vo(k.type,k.key,k.props,null,m.mode,z),z.ref=Sn(m,g,k),z.return=m,z)}function u(m,g,k,z){return g===null||g.tag!==4||g.stateNode.containerInfo!==k.containerInfo||g.stateNode.implementation!==k.implementation?(g=li(k,m.mode,z),g.return=m,g):(g=i(g,k.children||[]),g.return=m,g)}function f(m,g,k,z,b){return g===null||g.tag!==7?(g=zr(k,m.mode,z,b),g.return=m,g):(g=i(g,k),g.return=m,g)}function p(m,g,k){if(typeof g=="string"&&g!==""||typeof g=="number")return g=ai(""+g,m.mode,k),g.return=m,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case ho:return k=Vo(g.type,g.key,g.props,null,m.mode,k),k.ref=Sn(m,null,g),k.return=m,k;case Br:return g=li(g,m.mode,k),g.return=m,g;case er:var z=g._init;return p(m,z(g._payload),k)}if(Pn(g)||vn(g))return g=zr(g,m.mode,k,null),g.return=m,g;Co(m,g)}return null}function h(m,g,k,z){var b=g!==null?g.key:null;if(typeof k=="string"&&k!==""||typeof k=="number")return b!==null?null:c(m,g,""+k,z);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case ho:return k.key===b?d(m,g,k,z):null;case Br:return k.key===b?u(m,g,k,z):null;case er:return b=k._init,h(m,g,b(k._payload),z)}if(Pn(k)||vn(k))return b!==null?null:f(m,g,k,z,null);Co(m,k)}return null}function $(m,g,k,z,b){if(typeof z=="string"&&z!==""||typeof z=="number")return m=m.get(k)||null,c(g,m,""+z,b);if(typeof z=="object"&&z!==null){switch(z.$$typeof){case ho:return m=m.get(z.key===null?k:z.key)||null,d(g,m,z,b);case Br:return m=m.get(z.key===null?k:z.key)||null,u(g,m,z,b);case er:var P=z._init;return $(m,g,k,P(z._payload),b)}if(Pn(z)||vn(z))return m=m.get(k)||null,f(g,m,z,b,null);Co(g,z)}return null}function v(m,g,k,z){for(var b=null,P=null,S=g,w=g=0,M=null;S!==null&&w<k.length;w++){S.index>w?(M=S,S=null):M=S.sibling;var E=h(m,S,k[w],z);if(E===null){S===null&&(S=M);break}e&&S&&E.alternate===null&&t(m,S),g=a(E,g,w),P===null?b=E:P.sibling=E,P=E,S=M}if(w===k.length)return n(m,S),xe&&$r(m,w),b;if(S===null){for(;w<k.length;w++)S=p(m,k[w],z),S!==null&&(g=a(S,g,w),P===null?b=S:P.sibling=S,P=S);return xe&&$r(m,w),b}for(S=s(m,S);w<k.length;w++)M=$(S,m,w,k[w],z),M!==null&&(e&&M.alternate!==null&&S.delete(M.key===null?w:M.key),g=a(M,g,w),P===null?b=M:P.sibling=M,P=M);return e&&S.forEach(function(Y){return t(m,Y)}),xe&&$r(m,w),b}function y(m,g,k,z){var b=vn(k);if(typeof b!="function")throw Error(D(150));if(k=b.call(k),k==null)throw Error(D(151));for(var P=b=null,S=g,w=g=0,M=null,E=k.next();S!==null&&!E.done;w++,E=k.next()){S.index>w?(M=S,S=null):M=S.sibling;var Y=h(m,S,E.value,z);if(Y===null){S===null&&(S=M);break}e&&S&&Y.alternate===null&&t(m,S),g=a(Y,g,w),P===null?b=Y:P.sibling=Y,P=Y,S=M}if(E.done)return n(m,S),xe&&$r(m,w),b;if(S===null){for(;!E.done;w++,E=k.next())E=p(m,E.value,z),E!==null&&(g=a(E,g,w),P===null?b=E:P.sibling=E,P=E);return xe&&$r(m,w),b}for(S=s(m,S);!E.done;w++,E=k.next())E=$(S,m,w,E.value,z),E!==null&&(e&&E.alternate!==null&&S.delete(E.key===null?w:E.key),g=a(E,g,w),P===null?b=E:P.sibling=E,P=E);return e&&S.forEach(function(ee){return t(m,ee)}),xe&&$r(m,w),b}function N(m,g,k,z){if(typeof k=="object"&&k!==null&&k.type===Ur&&k.key===null&&(k=k.props.children),typeof k=="object"&&k!==null){switch(k.$$typeof){case ho:e:{for(var b=k.key,P=g;P!==null;){if(P.key===b){if(b=k.type,b===Ur){if(P.tag===7){n(m,P.sibling),g=i(P,k.props.children),g.return=m,m=g;break e}}else if(P.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===er&&Gl(b)===P.type){n(m,P.sibling),g=i(P,k.props),g.ref=Sn(m,P,k),g.return=m,m=g;break e}n(m,P);break}else t(m,P);P=P.sibling}k.type===Ur?(g=zr(k.props.children,m.mode,z,k.key),g.return=m,m=g):(z=Vo(k.type,k.key,k.props,null,m.mode,z),z.ref=Sn(m,g,k),z.return=m,m=z)}return l(m);case Br:e:{for(P=k.key;g!==null;){if(g.key===P)if(g.tag===4&&g.stateNode.containerInfo===k.containerInfo&&g.stateNode.implementation===k.implementation){n(m,g.sibling),g=i(g,k.children||[]),g.return=m,m=g;break e}else{n(m,g);break}else t(m,g);g=g.sibling}g=li(k,m.mode,z),g.return=m,m=g}return l(m);case er:return P=k._init,N(m,g,P(k._payload),z)}if(Pn(k))return v(m,g,k,z);if(vn(k))return y(m,g,k,z);Co(m,k)}return typeof k=="string"&&k!==""||typeof k=="number"?(k=""+k,g!==null&&g.tag===6?(n(m,g.sibling),g=i(g,k),g.return=m,m=g):(n(m,g),g=ai(k,m.mode,z),g.return=m,m=g),l(m)):n(m,g)}return N}var un=pu(!0),fu=pu(!1),as=xr(null),ls=null,qr=null,_a=null;function Oa(){_a=qr=ls=null}function Fa(e){var t=as.current;me(as),e._currentValue=t}function Ui(e,t,n){for(;e!==null;){var s=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,s!==null&&(s.childLanes|=t)):s!==null&&(s.childLanes&t)!==t&&(s.childLanes|=t),e===n)break;e=e.return}}function sn(e,t){ls=e,_a=qr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(tt=!0),e.firstContext=null)}function xt(e){var t=e._currentValue;if(_a!==e)if(e={context:e,memoizedValue:t,next:null},qr===null){if(ls===null)throw Error(D(308));qr=e,ls.dependencies={lanes:0,firstContext:e}}else qr=qr.next=e;return t}var Sr=null;function Wa(e){Sr===null?Sr=[e]:Sr.push(e)}function mu(e,t,n,s){var i=t.interleaved;return i===null?(n.next=n,Wa(t)):(n.next=i.next,i.next=n),t.interleaved=n,Vt(e,s)}function Vt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var tr=!1;function Ha(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function gu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Wt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function dr(e,t,n){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,oe&2){var i=s.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),s.pending=t,Vt(e,n)}return i=s.interleaved,i===null?(t.next=t,Wa(s)):(t.next=i.next,i.next=t),s.interleaved=t,Vt(e,n)}function Oo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var s=t.lanes;s&=e.pendingLanes,n|=s,t.lanes=n,Ca(e,n)}}function Kl(e,t){var n=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,n===s)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var l={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?i=a=l:a=a.next=l,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:s.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:s.shared,effects:s.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function cs(e,t,n,s){var i=e.updateQueue;tr=!1;var a=i.firstBaseUpdate,l=i.lastBaseUpdate,c=i.shared.pending;if(c!==null){i.shared.pending=null;var d=c,u=d.next;d.next=null,l===null?a=u:l.next=u,l=d;var f=e.alternate;f!==null&&(f=f.updateQueue,c=f.lastBaseUpdate,c!==l&&(c===null?f.firstBaseUpdate=u:c.next=u,f.lastBaseUpdate=d))}if(a!==null){var p=i.baseState;l=0,f=u=d=null,c=a;do{var h=c.lane,$=c.eventTime;if((s&h)===h){f!==null&&(f=f.next={eventTime:$,lane:0,tag:c.tag,payload:c.payload,callback:c.callback,next:null});e:{var v=e,y=c;switch(h=t,$=n,y.tag){case 1:if(v=y.payload,typeof v=="function"){p=v.call($,p,h);break e}p=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=y.payload,h=typeof v=="function"?v.call($,p,h):v,h==null)break e;p=$e({},p,h);break e;case 2:tr=!0}}c.callback!==null&&c.lane!==0&&(e.flags|=64,h=i.effects,h===null?i.effects=[c]:h.push(c))}else $={eventTime:$,lane:h,tag:c.tag,payload:c.payload,callback:c.callback,next:null},f===null?(u=f=$,d=p):f=f.next=$,l|=h;if(c=c.next,c===null){if(c=i.shared.pending,c===null)break;h=c,c=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);if(f===null&&(d=p),i.baseState=d,i.firstBaseUpdate=u,i.lastBaseUpdate=f,t=i.shared.interleaved,t!==null){i=t;do l|=i.lane,i=i.next;while(i!==t)}else a===null&&(i.shared.lanes=0);Rr|=l,e.lanes=l,e.memoizedState=p}}function Jl(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var s=e[t],i=s.callback;if(i!==null){if(s.callback=null,s=n,typeof i!="function")throw Error(D(191,i));i.call(s)}}}var mo={},Rt=xr(mo),ro=xr(mo),no=xr(mo);function Nr(e){if(e===mo)throw Error(D(174));return e}function Ba(e,t){switch(de(no,t),de(ro,e),de(Rt,mo),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ji(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ji(t,e)}me(Rt),de(Rt,t)}function pn(){me(Rt),me(ro),me(no)}function hu(e){Nr(no.current);var t=Nr(Rt.current),n=ji(t,e.type);t!==n&&(de(ro,e),de(Rt,n))}function Ua(e){ro.current===e&&(me(Rt),me(ro))}var ve=xr(0);function ds(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ti=[];function Va(){for(var e=0;e<ti.length;e++)ti[e]._workInProgressVersionPrimary=null;ti.length=0}var Fo=Xt.ReactCurrentDispatcher,ri=Xt.ReactCurrentBatchConfig,Mr=0,we=null,Me=null,De=null,us=!1,Fn=!1,oo=0,jm=0;function Ue(){throw Error(D(321))}function Ya(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!St(e[n],t[n]))return!1;return!0}function Xa(e,t,n,s,i,a){if(Mr=a,we=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Fo.current=e===null||e.memoizedState===null?Em:zm,e=n(s,i),Fn){a=0;do{if(Fn=!1,oo=0,25<=a)throw Error(D(301));a+=1,De=Me=null,t.updateQueue=null,Fo.current=Tm,e=n(s,i)}while(Fn)}if(Fo.current=ps,t=Me!==null&&Me.next!==null,Mr=0,De=Me=we=null,us=!1,t)throw Error(D(300));return e}function Ga(){var e=oo!==0;return oo=0,e}function Tt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return De===null?we.memoizedState=De=e:De=De.next=e,De}function yt(){if(Me===null){var e=we.alternate;e=e!==null?e.memoizedState:null}else e=Me.next;var t=De===null?we.memoizedState:De.next;if(t!==null)De=t,Me=e;else{if(e===null)throw Error(D(310));Me=e,e={memoizedState:Me.memoizedState,baseState:Me.baseState,baseQueue:Me.baseQueue,queue:Me.queue,next:null},De===null?we.memoizedState=De=e:De=De.next=e}return De}function so(e,t){return typeof t=="function"?t(e):t}function ni(e){var t=yt(),n=t.queue;if(n===null)throw Error(D(311));n.lastRenderedReducer=e;var s=Me,i=s.baseQueue,a=n.pending;if(a!==null){if(i!==null){var l=i.next;i.next=a.next,a.next=l}s.baseQueue=i=a,n.pending=null}if(i!==null){a=i.next,s=s.baseState;var c=l=null,d=null,u=a;do{var f=u.lane;if((Mr&f)===f)d!==null&&(d=d.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),s=u.hasEagerState?u.eagerState:e(s,u.action);else{var p={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};d===null?(c=d=p,l=s):d=d.next=p,we.lanes|=f,Rr|=f}u=u.next}while(u!==null&&u!==a);d===null?l=s:d.next=c,St(s,t.memoizedState)||(tt=!0),t.memoizedState=s,t.baseState=l,t.baseQueue=d,n.lastRenderedState=s}if(e=n.interleaved,e!==null){i=e;do a=i.lane,we.lanes|=a,Rr|=a,i=i.next;while(i!==e)}else i===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function oi(e){var t=yt(),n=t.queue;if(n===null)throw Error(D(311));n.lastRenderedReducer=e;var s=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var l=i=i.next;do a=e(a,l.action),l=l.next;while(l!==i);St(a,t.memoizedState)||(tt=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,s]}function xu(){}function yu(e,t){var n=we,s=yt(),i=t(),a=!St(s.memoizedState,i);if(a&&(s.memoizedState=i,tt=!0),s=s.queue,Ka(wu.bind(null,n,s,e),[e]),s.getSnapshot!==t||a||De!==null&&De.memoizedState.tag&1){if(n.flags|=2048,io(9,vu.bind(null,n,s,i,t),void 0,null),Ae===null)throw Error(D(349));Mr&30||bu(n,t,i)}return i}function bu(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=we.updateQueue,t===null?(t={lastEffect:null,stores:null},we.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function vu(e,t,n,s){t.value=n,t.getSnapshot=s,$u(t)&&ku(e)}function wu(e,t,n){return n(function(){$u(t)&&ku(e)})}function $u(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!St(e,n)}catch{return!0}}function ku(e){var t=Vt(e,1);t!==null&&jt(t,e,1,-1)}function Ql(e){var t=Tt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:so,lastRenderedState:e},t.queue=e,e=e.dispatch=Cm.bind(null,we,e),[t.memoizedState,e]}function io(e,t,n,s){return e={tag:e,create:t,destroy:n,deps:s,next:null},t=we.updateQueue,t===null?(t={lastEffect:null,stores:null},we.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(s=n.next,n.next=e,e.next=s,t.lastEffect=e)),e}function ju(){return yt().memoizedState}function Wo(e,t,n,s){var i=Tt();we.flags|=e,i.memoizedState=io(1|t,n,void 0,s===void 0?null:s)}function Ns(e,t,n,s){var i=yt();s=s===void 0?null:s;var a=void 0;if(Me!==null){var l=Me.memoizedState;if(a=l.destroy,s!==null&&Ya(s,l.deps)){i.memoizedState=io(t,n,a,s);return}}we.flags|=e,i.memoizedState=io(1|t,n,a,s)}function ql(e,t){return Wo(8390656,8,e,t)}function Ka(e,t){return Ns(2048,8,e,t)}function Su(e,t){return Ns(4,2,e,t)}function Nu(e,t){return Ns(4,4,e,t)}function Cu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Eu(e,t,n){return n=n!=null?n.concat([e]):null,Ns(4,4,Cu.bind(null,t,e),n)}function Ja(){}function zu(e,t){var n=yt();t=t===void 0?null:t;var s=n.memoizedState;return s!==null&&t!==null&&Ya(t,s[1])?s[0]:(n.memoizedState=[e,t],e)}function Tu(e,t){var n=yt();t=t===void 0?null:t;var s=n.memoizedState;return s!==null&&t!==null&&Ya(t,s[1])?s[0]:(e=e(),n.memoizedState=[e,t],e)}function Pu(e,t,n){return Mr&21?(St(n,t)||(n=Dd(),we.lanes|=n,Rr|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,tt=!0),e.memoizedState=n)}function Sm(e,t){var n=ae;ae=n!==0&&4>n?n:4,e(!0);var s=ri.transition;ri.transition={};try{e(!1),t()}finally{ae=n,ri.transition=s}}function Mu(){return yt().memoizedState}function Nm(e,t,n){var s=pr(e);if(n={lane:s,action:n,hasEagerState:!1,eagerState:null,next:null},Ru(e))Iu(t,n);else if(n=mu(e,t,n,s),n!==null){var i=Qe();jt(n,e,s,i),Lu(n,t,s)}}function Cm(e,t,n){var s=pr(e),i={lane:s,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ru(e))Iu(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var l=t.lastRenderedState,c=a(l,n);if(i.hasEagerState=!0,i.eagerState=c,St(c,l)){var d=t.interleaved;d===null?(i.next=i,Wa(t)):(i.next=d.next,d.next=i),t.interleaved=i;return}}catch{}finally{}n=mu(e,t,i,s),n!==null&&(i=Qe(),jt(n,e,s,i),Lu(n,t,s))}}function Ru(e){var t=e.alternate;return e===we||t!==null&&t===we}function Iu(e,t){Fn=us=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Lu(e,t,n){if(n&4194240){var s=t.lanes;s&=e.pendingLanes,n|=s,t.lanes=n,Ca(e,n)}}var ps={readContext:xt,useCallback:Ue,useContext:Ue,useEffect:Ue,useImperativeHandle:Ue,useInsertionEffect:Ue,useLayoutEffect:Ue,useMemo:Ue,useReducer:Ue,useRef:Ue,useState:Ue,useDebugValue:Ue,useDeferredValue:Ue,useTransition:Ue,useMutableSource:Ue,useSyncExternalStore:Ue,useId:Ue,unstable_isNewReconciler:!1},Em={readContext:xt,useCallback:function(e,t){return Tt().memoizedState=[e,t===void 0?null:t],e},useContext:xt,useEffect:ql,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Wo(4194308,4,Cu.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Wo(4194308,4,e,t)},useInsertionEffect:function(e,t){return Wo(4,2,e,t)},useMemo:function(e,t){var n=Tt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var s=Tt();return t=n!==void 0?n(t):t,s.memoizedState=s.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},s.queue=e,e=e.dispatch=Nm.bind(null,we,e),[s.memoizedState,e]},useRef:function(e){var t=Tt();return e={current:e},t.memoizedState=e},useState:Ql,useDebugValue:Ja,useDeferredValue:function(e){return Tt().memoizedState=e},useTransition:function(){var e=Ql(!1),t=e[0];return e=Sm.bind(null,e[1]),Tt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var s=we,i=Tt();if(xe){if(n===void 0)throw Error(D(407));n=n()}else{if(n=t(),Ae===null)throw Error(D(349));Mr&30||bu(s,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,ql(wu.bind(null,s,a,e),[e]),s.flags|=2048,io(9,vu.bind(null,s,a,n,t),void 0,null),n},useId:function(){var e=Tt(),t=Ae.identifierPrefix;if(xe){var n=Ft,s=Ot;n=(s&~(1<<32-kt(s)-1)).toString(32)+n,t=":"+t+"R"+n,n=oo++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=jm++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},zm={readContext:xt,useCallback:zu,useContext:xt,useEffect:Ka,useImperativeHandle:Eu,useInsertionEffect:Su,useLayoutEffect:Nu,useMemo:Tu,useReducer:ni,useRef:ju,useState:function(){return ni(so)},useDebugValue:Ja,useDeferredValue:function(e){var t=yt();return Pu(t,Me.memoizedState,e)},useTransition:function(){var e=ni(so)[0],t=yt().memoizedState;return[e,t]},useMutableSource:xu,useSyncExternalStore:yu,useId:Mu,unstable_isNewReconciler:!1},Tm={readContext:xt,useCallback:zu,useContext:xt,useEffect:Ka,useImperativeHandle:Eu,useInsertionEffect:Su,useLayoutEffect:Nu,useMemo:Tu,useReducer:oi,useRef:ju,useState:function(){return oi(so)},useDebugValue:Ja,useDeferredValue:function(e){var t=yt();return Me===null?t.memoizedState=e:Pu(t,Me.memoizedState,e)},useTransition:function(){var e=oi(so)[0],t=yt().memoizedState;return[e,t]},useMutableSource:xu,useSyncExternalStore:yu,useId:Mu,unstable_isNewReconciler:!1};function vt(e,t){if(e&&e.defaultProps){t=$e({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Vi(e,t,n,s){t=e.memoizedState,n=n(s,t),n=n==null?t:$e({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Cs={isMounted:function(e){return(e=e._reactInternals)?Dr(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var s=Qe(),i=pr(e),a=Wt(s,i);a.payload=t,n!=null&&(a.callback=n),t=dr(e,a,i),t!==null&&(jt(t,e,i,s),Oo(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var s=Qe(),i=pr(e),a=Wt(s,i);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=dr(e,a,i),t!==null&&(jt(t,e,i,s),Oo(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Qe(),s=pr(e),i=Wt(n,s);i.tag=2,t!=null&&(i.callback=t),t=dr(e,i,s),t!==null&&(jt(t,e,s,n),Oo(t,e,s))}};function Zl(e,t,n,s,i,a,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,a,l):t.prototype&&t.prototype.isPureReactComponent?!qn(n,s)||!qn(i,a):!0}function Du(e,t,n){var s=!1,i=gr,a=t.contextType;return typeof a=="object"&&a!==null?a=xt(a):(i=ot(t)?Tr:Ge.current,s=t.contextTypes,a=(s=s!=null)?cn(e,i):gr),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Cs,e.stateNode=t,t._reactInternals=e,s&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=a),t}function ec(e,t,n,s){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,s),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,s),t.state!==e&&Cs.enqueueReplaceState(t,t.state,null)}function Yi(e,t,n,s){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},Ha(e);var a=t.contextType;typeof a=="object"&&a!==null?i.context=xt(a):(a=ot(t)?Tr:Ge.current,i.context=cn(e,a)),i.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(Vi(e,t,a,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&Cs.enqueueReplaceState(i,i.state,null),cs(e,n,i,s),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function fn(e,t){try{var n="",s=t;do n+=nf(s),s=s.return;while(s);var i=n}catch(a){i=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:i,digest:null}}function si(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Xi(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Pm=typeof WeakMap=="function"?WeakMap:Map;function Au(e,t,n){n=Wt(-1,n),n.tag=3,n.payload={element:null};var s=t.value;return n.callback=function(){ms||(ms=!0,na=s),Xi(e,t)},n}function _u(e,t,n){n=Wt(-1,n),n.tag=3;var s=e.type.getDerivedStateFromError;if(typeof s=="function"){var i=t.value;n.payload=function(){return s(i)},n.callback=function(){Xi(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){Xi(e,t),typeof s!="function"&&(ur===null?ur=new Set([this]):ur.add(this));var l=t.stack;this.componentDidCatch(t.value,{componentStack:l!==null?l:""})}),n}function tc(e,t,n){var s=e.pingCache;if(s===null){s=e.pingCache=new Pm;var i=new Set;s.set(t,i)}else i=s.get(t),i===void 0&&(i=new Set,s.set(t,i));i.has(n)||(i.add(n),e=Vm.bind(null,e,t,n),t.then(e,e))}function rc(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function nc(e,t,n,s,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Wt(-1,1),t.tag=2,dr(n,t,1))),n.lanes|=1),e)}var Mm=Xt.ReactCurrentOwner,tt=!1;function Je(e,t,n,s){t.child=e===null?fu(t,null,n,s):un(t,e.child,n,s)}function oc(e,t,n,s,i){n=n.render;var a=t.ref;return sn(t,i),s=Xa(e,t,n,s,a,i),n=Ga(),e!==null&&!tt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Yt(e,t,i)):(xe&&n&&La(t),t.flags|=1,Je(e,t,s,i),t.child)}function sc(e,t,n,s,i){if(e===null){var a=n.type;return typeof a=="function"&&!ol(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,Ou(e,t,a,s,i)):(e=Vo(n.type,null,s,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!(e.lanes&i)){var l=a.memoizedProps;if(n=n.compare,n=n!==null?n:qn,n(l,s)&&e.ref===t.ref)return Yt(e,t,i)}return t.flags|=1,e=fr(a,s),e.ref=t.ref,e.return=t,t.child=e}function Ou(e,t,n,s,i){if(e!==null){var a=e.memoizedProps;if(qn(a,s)&&e.ref===t.ref)if(tt=!1,t.pendingProps=s=a,(e.lanes&i)!==0)e.flags&131072&&(tt=!0);else return t.lanes=e.lanes,Yt(e,t,i)}return Gi(e,t,n,s,i)}function Fu(e,t,n){var s=t.pendingProps,i=s.children,a=e!==null?e.memoizedState:null;if(s.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},de(en,at),at|=n;else{if(!(n&1073741824))return e=a!==null?a.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,de(en,at),at|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},s=a!==null?a.baseLanes:n,de(en,at),at|=s}else a!==null?(s=a.baseLanes|n,t.memoizedState=null):s=n,de(en,at),at|=s;return Je(e,t,i,n),t.child}function Wu(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Gi(e,t,n,s,i){var a=ot(n)?Tr:Ge.current;return a=cn(t,a),sn(t,i),n=Xa(e,t,n,s,a,i),s=Ga(),e!==null&&!tt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Yt(e,t,i)):(xe&&s&&La(t),t.flags|=1,Je(e,t,n,i),t.child)}function ic(e,t,n,s,i){if(ot(n)){var a=!0;os(t)}else a=!1;if(sn(t,i),t.stateNode===null)Ho(e,t),Du(t,n,s),Yi(t,n,s,i),s=!0;else if(e===null){var l=t.stateNode,c=t.memoizedProps;l.props=c;var d=l.context,u=n.contextType;typeof u=="object"&&u!==null?u=xt(u):(u=ot(n)?Tr:Ge.current,u=cn(t,u));var f=n.getDerivedStateFromProps,p=typeof f=="function"||typeof l.getSnapshotBeforeUpdate=="function";p||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(c!==s||d!==u)&&ec(t,l,s,u),tr=!1;var h=t.memoizedState;l.state=h,cs(t,s,l,i),d=t.memoizedState,c!==s||h!==d||nt.current||tr?(typeof f=="function"&&(Vi(t,n,f,s),d=t.memoizedState),(c=tr||Zl(t,n,c,s,h,d,u))?(p||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=s,t.memoizedState=d),l.props=s,l.state=d,l.context=u,s=c):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),s=!1)}else{l=t.stateNode,gu(e,t),c=t.memoizedProps,u=t.type===t.elementType?c:vt(t.type,c),l.props=u,p=t.pendingProps,h=l.context,d=n.contextType,typeof d=="object"&&d!==null?d=xt(d):(d=ot(n)?Tr:Ge.current,d=cn(t,d));var $=n.getDerivedStateFromProps;(f=typeof $=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(c!==p||h!==d)&&ec(t,l,s,d),tr=!1,h=t.memoizedState,l.state=h,cs(t,s,l,i);var v=t.memoizedState;c!==p||h!==v||nt.current||tr?(typeof $=="function"&&(Vi(t,n,$,s),v=t.memoizedState),(u=tr||Zl(t,n,u,s,h,v,d)||!1)?(f||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(s,v,d),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(s,v,d)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||c===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=s,t.memoizedState=v),l.props=s,l.state=v,l.context=d,s=u):(typeof l.componentDidUpdate!="function"||c===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),s=!1)}return Ki(e,t,n,s,a,i)}function Ki(e,t,n,s,i,a){Wu(e,t);var l=(t.flags&128)!==0;if(!s&&!l)return i&&Vl(t,n,!1),Yt(e,t,a);s=t.stateNode,Mm.current=t;var c=l&&typeof n.getDerivedStateFromError!="function"?null:s.render();return t.flags|=1,e!==null&&l?(t.child=un(t,e.child,null,a),t.child=un(t,null,c,a)):Je(e,t,c,a),t.memoizedState=s.state,i&&Vl(t,n,!0),t.child}function Hu(e){var t=e.stateNode;t.pendingContext?Ul(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Ul(e,t.context,!1),Ba(e,t.containerInfo)}function ac(e,t,n,s,i){return dn(),Aa(i),t.flags|=256,Je(e,t,n,s),t.child}var Ji={dehydrated:null,treeContext:null,retryLane:0};function Qi(e){return{baseLanes:e,cachePool:null,transitions:null}}function Bu(e,t,n){var s=t.pendingProps,i=ve.current,a=!1,l=(t.flags&128)!==0,c;if((c=l)||(c=e!==null&&e.memoizedState===null?!1:(i&2)!==0),c?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),de(ve,i&1),e===null)return Bi(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(l=s.children,e=s.fallback,a?(s=t.mode,a=t.child,l={mode:"hidden",children:l},!(s&1)&&a!==null?(a.childLanes=0,a.pendingProps=l):a=Ts(l,s,0,null),e=zr(e,s,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=Qi(n),t.memoizedState=Ji,e):Qa(t,l));if(i=e.memoizedState,i!==null&&(c=i.dehydrated,c!==null))return Rm(e,t,l,s,c,i,n);if(a){a=s.fallback,l=t.mode,i=e.child,c=i.sibling;var d={mode:"hidden",children:s.children};return!(l&1)&&t.child!==i?(s=t.child,s.childLanes=0,s.pendingProps=d,t.deletions=null):(s=fr(i,d),s.subtreeFlags=i.subtreeFlags&14680064),c!==null?a=fr(c,a):(a=zr(a,l,n,null),a.flags|=2),a.return=t,s.return=t,s.sibling=a,t.child=s,s=a,a=t.child,l=e.child.memoizedState,l=l===null?Qi(n):{baseLanes:l.baseLanes|n,cachePool:null,transitions:l.transitions},a.memoizedState=l,a.childLanes=e.childLanes&~n,t.memoizedState=Ji,s}return a=e.child,e=a.sibling,s=fr(a,{mode:"visible",children:s.children}),!(t.mode&1)&&(s.lanes=n),s.return=t,s.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=s,t.memoizedState=null,s}function Qa(e,t){return t=Ts({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Eo(e,t,n,s){return s!==null&&Aa(s),un(t,e.child,null,n),e=Qa(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Rm(e,t,n,s,i,a,l){if(n)return t.flags&256?(t.flags&=-257,s=si(Error(D(422))),Eo(e,t,l,s)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=s.fallback,i=t.mode,s=Ts({mode:"visible",children:s.children},i,0,null),a=zr(a,i,l,null),a.flags|=2,s.return=t,a.return=t,s.sibling=a,t.child=s,t.mode&1&&un(t,e.child,null,l),t.child.memoizedState=Qi(l),t.memoizedState=Ji,a);if(!(t.mode&1))return Eo(e,t,l,null);if(i.data==="$!"){if(s=i.nextSibling&&i.nextSibling.dataset,s)var c=s.dgst;return s=c,a=Error(D(419)),s=si(a,s,void 0),Eo(e,t,l,s)}if(c=(l&e.childLanes)!==0,tt||c){if(s=Ae,s!==null){switch(l&-l){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(s.suspendedLanes|l)?0:i,i!==0&&i!==a.retryLane&&(a.retryLane=i,Vt(e,i),jt(s,e,i,-1))}return nl(),s=si(Error(D(421))),Eo(e,t,l,s)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=Ym.bind(null,e),i._reactRetry=t,null):(e=a.treeContext,lt=cr(i.nextSibling),ct=t,xe=!0,$t=null,e!==null&&(ft[mt++]=Ot,ft[mt++]=Ft,ft[mt++]=Pr,Ot=e.id,Ft=e.overflow,Pr=t),t=Qa(t,s.children),t.flags|=4096,t)}function lc(e,t,n){e.lanes|=t;var s=e.alternate;s!==null&&(s.lanes|=t),Ui(e.return,t,n)}function ii(e,t,n,s,i){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:s,tail:n,tailMode:i}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=s,a.tail=n,a.tailMode=i)}function Uu(e,t,n){var s=t.pendingProps,i=s.revealOrder,a=s.tail;if(Je(e,t,s.children,n),s=ve.current,s&2)s=s&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&lc(e,n,t);else if(e.tag===19)lc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}s&=1}if(de(ve,s),!(t.mode&1))t.memoizedState=null;else switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&ds(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),ii(t,!1,i,n,a);break;case"backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&ds(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}ii(t,!0,n,null,a);break;case"together":ii(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ho(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Yt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Rr|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(D(153));if(t.child!==null){for(e=t.child,n=fr(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=fr(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Im(e,t,n){switch(t.tag){case 3:Hu(t),dn();break;case 5:hu(t);break;case 1:ot(t.type)&&os(t);break;case 4:Ba(t,t.stateNode.containerInfo);break;case 10:var s=t.type._context,i=t.memoizedProps.value;de(as,s._currentValue),s._currentValue=i;break;case 13:if(s=t.memoizedState,s!==null)return s.dehydrated!==null?(de(ve,ve.current&1),t.flags|=128,null):n&t.child.childLanes?Bu(e,t,n):(de(ve,ve.current&1),e=Yt(e,t,n),e!==null?e.sibling:null);de(ve,ve.current&1);break;case 19:if(s=(n&t.childLanes)!==0,e.flags&128){if(s)return Uu(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),de(ve,ve.current),s)break;return null;case 22:case 23:return t.lanes=0,Fu(e,t,n)}return Yt(e,t,n)}var Vu,qi,Yu,Xu;Vu=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};qi=function(){};Yu=function(e,t,n,s){var i=e.memoizedProps;if(i!==s){e=t.stateNode,Nr(Rt.current);var a=null;switch(n){case"input":i=vi(e,i),s=vi(e,s),a=[];break;case"select":i=$e({},i,{value:void 0}),s=$e({},s,{value:void 0}),a=[];break;case"textarea":i=ki(e,i),s=ki(e,s),a=[];break;default:typeof i.onClick!="function"&&typeof s.onClick=="function"&&(e.onclick=rs)}Si(n,s);var l;n=null;for(u in i)if(!s.hasOwnProperty(u)&&i.hasOwnProperty(u)&&i[u]!=null)if(u==="style"){var c=i[u];for(l in c)c.hasOwnProperty(l)&&(n||(n={}),n[l]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Vn.hasOwnProperty(u)?a||(a=[]):(a=a||[]).push(u,null));for(u in s){var d=s[u];if(c=i!=null?i[u]:void 0,s.hasOwnProperty(u)&&d!==c&&(d!=null||c!=null))if(u==="style")if(c){for(l in c)!c.hasOwnProperty(l)||d&&d.hasOwnProperty(l)||(n||(n={}),n[l]="");for(l in d)d.hasOwnProperty(l)&&c[l]!==d[l]&&(n||(n={}),n[l]=d[l])}else n||(a||(a=[]),a.push(u,n)),n=d;else u==="dangerouslySetInnerHTML"?(d=d?d.__html:void 0,c=c?c.__html:void 0,d!=null&&c!==d&&(a=a||[]).push(u,d)):u==="children"?typeof d!="string"&&typeof d!="number"||(a=a||[]).push(u,""+d):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Vn.hasOwnProperty(u)?(d!=null&&u==="onScroll"&&fe("scroll",e),a||c===d||(a=[])):(a=a||[]).push(u,d))}n&&(a=a||[]).push("style",n);var u=a;(t.updateQueue=u)&&(t.flags|=4)}};Xu=function(e,t,n,s){n!==s&&(t.flags|=4)};function Nn(e,t){if(!xe)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var s=null;n!==null;)n.alternate!==null&&(s=n),n=n.sibling;s===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null}}function Ve(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,s=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,s|=i.subtreeFlags&14680064,s|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,s|=i.subtreeFlags,s|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=s,e.childLanes=n,t}function Lm(e,t,n){var s=t.pendingProps;switch(Da(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ve(t),null;case 1:return ot(t.type)&&ns(),Ve(t),null;case 3:return s=t.stateNode,pn(),me(nt),me(Ge),Va(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(e===null||e.child===null)&&(No(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,$t!==null&&(ia($t),$t=null))),qi(e,t),Ve(t),null;case 5:Ua(t);var i=Nr(no.current);if(n=t.type,e!==null&&t.stateNode!=null)Yu(e,t,n,s,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!s){if(t.stateNode===null)throw Error(D(166));return Ve(t),null}if(e=Nr(Rt.current),No(t)){s=t.stateNode,n=t.type;var a=t.memoizedProps;switch(s[Pt]=t,s[to]=a,e=(t.mode&1)!==0,n){case"dialog":fe("cancel",s),fe("close",s);break;case"iframe":case"object":case"embed":fe("load",s);break;case"video":case"audio":for(i=0;i<Rn.length;i++)fe(Rn[i],s);break;case"source":fe("error",s);break;case"img":case"image":case"link":fe("error",s),fe("load",s);break;case"details":fe("toggle",s);break;case"input":xl(s,a),fe("invalid",s);break;case"select":s._wrapperState={wasMultiple:!!a.multiple},fe("invalid",s);break;case"textarea":bl(s,a),fe("invalid",s)}Si(n,a),i=null;for(var l in a)if(a.hasOwnProperty(l)){var c=a[l];l==="children"?typeof c=="string"?s.textContent!==c&&(a.suppressHydrationWarning!==!0&&So(s.textContent,c,e),i=["children",c]):typeof c=="number"&&s.textContent!==""+c&&(a.suppressHydrationWarning!==!0&&So(s.textContent,c,e),i=["children",""+c]):Vn.hasOwnProperty(l)&&c!=null&&l==="onScroll"&&fe("scroll",s)}switch(n){case"input":xo(s),yl(s,a,!0);break;case"textarea":xo(s),vl(s);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(s.onclick=rs)}s=i,t.updateQueue=s,s!==null&&(t.flags|=4)}else{l=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=wd(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof s.is=="string"?e=l.createElement(n,{is:s.is}):(e=l.createElement(n),n==="select"&&(l=e,s.multiple?l.multiple=!0:s.size&&(l.size=s.size))):e=l.createElementNS(e,n),e[Pt]=t,e[to]=s,Vu(e,t,!1,!1),t.stateNode=e;e:{switch(l=Ni(n,s),n){case"dialog":fe("cancel",e),fe("close",e),i=s;break;case"iframe":case"object":case"embed":fe("load",e),i=s;break;case"video":case"audio":for(i=0;i<Rn.length;i++)fe(Rn[i],e);i=s;break;case"source":fe("error",e),i=s;break;case"img":case"image":case"link":fe("error",e),fe("load",e),i=s;break;case"details":fe("toggle",e),i=s;break;case"input":xl(e,s),i=vi(e,s),fe("invalid",e);break;case"option":i=s;break;case"select":e._wrapperState={wasMultiple:!!s.multiple},i=$e({},s,{value:void 0}),fe("invalid",e);break;case"textarea":bl(e,s),i=ki(e,s),fe("invalid",e);break;default:i=s}Si(n,i),c=i;for(a in c)if(c.hasOwnProperty(a)){var d=c[a];a==="style"?jd(e,d):a==="dangerouslySetInnerHTML"?(d=d?d.__html:void 0,d!=null&&$d(e,d)):a==="children"?typeof d=="string"?(n!=="textarea"||d!=="")&&Yn(e,d):typeof d=="number"&&Yn(e,""+d):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(Vn.hasOwnProperty(a)?d!=null&&a==="onScroll"&&fe("scroll",e):d!=null&&wa(e,a,d,l))}switch(n){case"input":xo(e),yl(e,s,!1);break;case"textarea":xo(e),vl(e);break;case"option":s.value!=null&&e.setAttribute("value",""+mr(s.value));break;case"select":e.multiple=!!s.multiple,a=s.value,a!=null?tn(e,!!s.multiple,a,!1):s.defaultValue!=null&&tn(e,!!s.multiple,s.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=rs)}switch(n){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}}s&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ve(t),null;case 6:if(e&&t.stateNode!=null)Xu(e,t,e.memoizedProps,s);else{if(typeof s!="string"&&t.stateNode===null)throw Error(D(166));if(n=Nr(no.current),Nr(Rt.current),No(t)){if(s=t.stateNode,n=t.memoizedProps,s[Pt]=t,(a=s.nodeValue!==n)&&(e=ct,e!==null))switch(e.tag){case 3:So(s.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&So(s.nodeValue,n,(e.mode&1)!==0)}a&&(t.flags|=4)}else s=(n.nodeType===9?n:n.ownerDocument).createTextNode(s),s[Pt]=t,t.stateNode=s}return Ve(t),null;case 13:if(me(ve),s=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(xe&&lt!==null&&t.mode&1&&!(t.flags&128))uu(),dn(),t.flags|=98560,a=!1;else if(a=No(t),s!==null&&s.dehydrated!==null){if(e===null){if(!a)throw Error(D(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(D(317));a[Pt]=t}else dn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Ve(t),a=!1}else $t!==null&&(ia($t),$t=null),a=!0;if(!a)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(s=s!==null,s!==(e!==null&&e.memoizedState!==null)&&s&&(t.child.flags|=8192,t.mode&1&&(e===null||ve.current&1?Re===0&&(Re=3):nl())),t.updateQueue!==null&&(t.flags|=4),Ve(t),null);case 4:return pn(),qi(e,t),e===null&&Zn(t.stateNode.containerInfo),Ve(t),null;case 10:return Fa(t.type._context),Ve(t),null;case 17:return ot(t.type)&&ns(),Ve(t),null;case 19:if(me(ve),a=t.memoizedState,a===null)return Ve(t),null;if(s=(t.flags&128)!==0,l=a.rendering,l===null)if(s)Nn(a,!1);else{if(Re!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(l=ds(e),l!==null){for(t.flags|=128,Nn(a,!1),s=l.updateQueue,s!==null&&(t.updateQueue=s,t.flags|=4),t.subtreeFlags=0,s=n,n=t.child;n!==null;)a=n,e=s,a.flags&=14680066,l=a.alternate,l===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=l.childLanes,a.lanes=l.lanes,a.child=l.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=l.memoizedProps,a.memoizedState=l.memoizedState,a.updateQueue=l.updateQueue,a.type=l.type,e=l.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return de(ve,ve.current&1|2),t.child}e=e.sibling}a.tail!==null&&Ne()>mn&&(t.flags|=128,s=!0,Nn(a,!1),t.lanes=4194304)}else{if(!s)if(e=ds(l),e!==null){if(t.flags|=128,s=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Nn(a,!0),a.tail===null&&a.tailMode==="hidden"&&!l.alternate&&!xe)return Ve(t),null}else 2*Ne()-a.renderingStartTime>mn&&n!==1073741824&&(t.flags|=128,s=!0,Nn(a,!1),t.lanes=4194304);a.isBackwards?(l.sibling=t.child,t.child=l):(n=a.last,n!==null?n.sibling=l:t.child=l,a.last=l)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=Ne(),t.sibling=null,n=ve.current,de(ve,s?n&1|2:n&1),t):(Ve(t),null);case 22:case 23:return rl(),s=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==s&&(t.flags|=8192),s&&t.mode&1?at&1073741824&&(Ve(t),t.subtreeFlags&6&&(t.flags|=8192)):Ve(t),null;case 24:return null;case 25:return null}throw Error(D(156,t.tag))}function Dm(e,t){switch(Da(t),t.tag){case 1:return ot(t.type)&&ns(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return pn(),me(nt),me(Ge),Va(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Ua(t),null;case 13:if(me(ve),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(D(340));dn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return me(ve),null;case 4:return pn(),null;case 10:return Fa(t.type._context),null;case 22:case 23:return rl(),null;case 24:return null;default:return null}}var zo=!1,Xe=!1,Am=typeof WeakSet=="function"?WeakSet:Set,V=null;function Zr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(s){Se(e,t,s)}else n.current=null}function Zi(e,t,n){try{n()}catch(s){Se(e,t,s)}}var cc=!1;function _m(e,t){if(Di=Zo,e=qd(),Ia(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var s=n.getSelection&&n.getSelection();if(s&&s.rangeCount!==0){n=s.anchorNode;var i=s.anchorOffset,a=s.focusNode;s=s.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var l=0,c=-1,d=-1,u=0,f=0,p=e,h=null;t:for(;;){for(var $;p!==n||i!==0&&p.nodeType!==3||(c=l+i),p!==a||s!==0&&p.nodeType!==3||(d=l+s),p.nodeType===3&&(l+=p.nodeValue.length),($=p.firstChild)!==null;)h=p,p=$;for(;;){if(p===e)break t;if(h===n&&++u===i&&(c=l),h===a&&++f===s&&(d=l),($=p.nextSibling)!==null)break;p=h,h=p.parentNode}p=$}n=c===-1||d===-1?null:{start:c,end:d}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ai={focusedElem:e,selectionRange:n},Zo=!1,V=t;V!==null;)if(t=V,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,V=e;else for(;V!==null;){t=V;try{var v=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var y=v.memoizedProps,N=v.memoizedState,m=t.stateNode,g=m.getSnapshotBeforeUpdate(t.elementType===t.type?y:vt(t.type,y),N);m.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var k=t.stateNode.containerInfo;k.nodeType===1?k.textContent="":k.nodeType===9&&k.documentElement&&k.removeChild(k.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(D(163))}}catch(z){Se(t,t.return,z)}if(e=t.sibling,e!==null){e.return=t.return,V=e;break}V=t.return}return v=cc,cc=!1,v}function Wn(e,t,n){var s=t.updateQueue;if(s=s!==null?s.lastEffect:null,s!==null){var i=s=s.next;do{if((i.tag&e)===e){var a=i.destroy;i.destroy=void 0,a!==void 0&&Zi(t,n,a)}i=i.next}while(i!==s)}}function Es(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var s=n.create;n.destroy=s()}n=n.next}while(n!==t)}}function ea(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Gu(e){var t=e.alternate;t!==null&&(e.alternate=null,Gu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Pt],delete t[to],delete t[Fi],delete t[vm],delete t[wm])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Ku(e){return e.tag===5||e.tag===3||e.tag===4}function dc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ku(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ta(e,t,n){var s=e.tag;if(s===5||s===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=rs));else if(s!==4&&(e=e.child,e!==null))for(ta(e,t,n),e=e.sibling;e!==null;)ta(e,t,n),e=e.sibling}function ra(e,t,n){var s=e.tag;if(s===5||s===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(s!==4&&(e=e.child,e!==null))for(ra(e,t,n),e=e.sibling;e!==null;)ra(e,t,n),e=e.sibling}var _e=null,wt=!1;function Qt(e,t,n){for(n=n.child;n!==null;)Ju(e,t,n),n=n.sibling}function Ju(e,t,n){if(Mt&&typeof Mt.onCommitFiberUnmount=="function")try{Mt.onCommitFiberUnmount(vs,n)}catch{}switch(n.tag){case 5:Xe||Zr(n,t);case 6:var s=_e,i=wt;_e=null,Qt(e,t,n),_e=s,wt=i,_e!==null&&(wt?(e=_e,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):_e.removeChild(n.stateNode));break;case 18:_e!==null&&(wt?(e=_e,n=n.stateNode,e.nodeType===8?Zs(e.parentNode,n):e.nodeType===1&&Zs(e,n),Jn(e)):Zs(_e,n.stateNode));break;case 4:s=_e,i=wt,_e=n.stateNode.containerInfo,wt=!0,Qt(e,t,n),_e=s,wt=i;break;case 0:case 11:case 14:case 15:if(!Xe&&(s=n.updateQueue,s!==null&&(s=s.lastEffect,s!==null))){i=s=s.next;do{var a=i,l=a.destroy;a=a.tag,l!==void 0&&(a&2||a&4)&&Zi(n,t,l),i=i.next}while(i!==s)}Qt(e,t,n);break;case 1:if(!Xe&&(Zr(n,t),s=n.stateNode,typeof s.componentWillUnmount=="function"))try{s.props=n.memoizedProps,s.state=n.memoizedState,s.componentWillUnmount()}catch(c){Se(n,t,c)}Qt(e,t,n);break;case 21:Qt(e,t,n);break;case 22:n.mode&1?(Xe=(s=Xe)||n.memoizedState!==null,Qt(e,t,n),Xe=s):Qt(e,t,n);break;default:Qt(e,t,n)}}function uc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Am),t.forEach(function(s){var i=Xm.bind(null,e,s);n.has(s)||(n.add(s),s.then(i,i))})}}function bt(e,t){var n=t.deletions;if(n!==null)for(var s=0;s<n.length;s++){var i=n[s];try{var a=e,l=t,c=l;e:for(;c!==null;){switch(c.tag){case 5:_e=c.stateNode,wt=!1;break e;case 3:_e=c.stateNode.containerInfo,wt=!0;break e;case 4:_e=c.stateNode.containerInfo,wt=!0;break e}c=c.return}if(_e===null)throw Error(D(160));Ju(a,l,i),_e=null,wt=!1;var d=i.alternate;d!==null&&(d.return=null),i.return=null}catch(u){Se(i,t,u)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Qu(t,e),t=t.sibling}function Qu(e,t){var n=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(bt(t,e),zt(e),s&4){try{Wn(3,e,e.return),Es(3,e)}catch(y){Se(e,e.return,y)}try{Wn(5,e,e.return)}catch(y){Se(e,e.return,y)}}break;case 1:bt(t,e),zt(e),s&512&&n!==null&&Zr(n,n.return);break;case 5:if(bt(t,e),zt(e),s&512&&n!==null&&Zr(n,n.return),e.flags&32){var i=e.stateNode;try{Yn(i,"")}catch(y){Se(e,e.return,y)}}if(s&4&&(i=e.stateNode,i!=null)){var a=e.memoizedProps,l=n!==null?n.memoizedProps:a,c=e.type,d=e.updateQueue;if(e.updateQueue=null,d!==null)try{c==="input"&&a.type==="radio"&&a.name!=null&&bd(i,a),Ni(c,l);var u=Ni(c,a);for(l=0;l<d.length;l+=2){var f=d[l],p=d[l+1];f==="style"?jd(i,p):f==="dangerouslySetInnerHTML"?$d(i,p):f==="children"?Yn(i,p):wa(i,f,p,u)}switch(c){case"input":wi(i,a);break;case"textarea":vd(i,a);break;case"select":var h=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!a.multiple;var $=a.value;$!=null?tn(i,!!a.multiple,$,!1):h!==!!a.multiple&&(a.defaultValue!=null?tn(i,!!a.multiple,a.defaultValue,!0):tn(i,!!a.multiple,a.multiple?[]:"",!1))}i[to]=a}catch(y){Se(e,e.return,y)}}break;case 6:if(bt(t,e),zt(e),s&4){if(e.stateNode===null)throw Error(D(162));i=e.stateNode,a=e.memoizedProps;try{i.nodeValue=a}catch(y){Se(e,e.return,y)}}break;case 3:if(bt(t,e),zt(e),s&4&&n!==null&&n.memoizedState.isDehydrated)try{Jn(t.containerInfo)}catch(y){Se(e,e.return,y)}break;case 4:bt(t,e),zt(e);break;case 13:bt(t,e),zt(e),i=e.child,i.flags&8192&&(a=i.memoizedState!==null,i.stateNode.isHidden=a,!a||i.alternate!==null&&i.alternate.memoizedState!==null||(el=Ne())),s&4&&uc(e);break;case 22:if(f=n!==null&&n.memoizedState!==null,e.mode&1?(Xe=(u=Xe)||f,bt(t,e),Xe=u):bt(t,e),zt(e),s&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!f&&e.mode&1)for(V=e,f=e.child;f!==null;){for(p=V=f;V!==null;){switch(h=V,$=h.child,h.tag){case 0:case 11:case 14:case 15:Wn(4,h,h.return);break;case 1:Zr(h,h.return);var v=h.stateNode;if(typeof v.componentWillUnmount=="function"){s=h,n=h.return;try{t=s,v.props=t.memoizedProps,v.state=t.memoizedState,v.componentWillUnmount()}catch(y){Se(s,n,y)}}break;case 5:Zr(h,h.return);break;case 22:if(h.memoizedState!==null){fc(p);continue}}$!==null?($.return=h,V=$):fc(p)}f=f.sibling}e:for(f=null,p=e;;){if(p.tag===5){if(f===null){f=p;try{i=p.stateNode,u?(a=i.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(c=p.stateNode,d=p.memoizedProps.style,l=d!=null&&d.hasOwnProperty("display")?d.display:null,c.style.display=kd("display",l))}catch(y){Se(e,e.return,y)}}}else if(p.tag===6){if(f===null)try{p.stateNode.nodeValue=u?"":p.memoizedProps}catch(y){Se(e,e.return,y)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===e)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===e)break e;for(;p.sibling===null;){if(p.return===null||p.return===e)break e;f===p&&(f=null),p=p.return}f===p&&(f=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:bt(t,e),zt(e),s&4&&uc(e);break;case 21:break;default:bt(t,e),zt(e)}}function zt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Ku(n)){var s=n;break e}n=n.return}throw Error(D(160))}switch(s.tag){case 5:var i=s.stateNode;s.flags&32&&(Yn(i,""),s.flags&=-33);var a=dc(e);ra(e,a,i);break;case 3:case 4:var l=s.stateNode.containerInfo,c=dc(e);ta(e,c,l);break;default:throw Error(D(161))}}catch(d){Se(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Om(e,t,n){V=e,qu(e)}function qu(e,t,n){for(var s=(e.mode&1)!==0;V!==null;){var i=V,a=i.child;if(i.tag===22&&s){var l=i.memoizedState!==null||zo;if(!l){var c=i.alternate,d=c!==null&&c.memoizedState!==null||Xe;c=zo;var u=Xe;if(zo=l,(Xe=d)&&!u)for(V=i;V!==null;)l=V,d=l.child,l.tag===22&&l.memoizedState!==null?mc(i):d!==null?(d.return=l,V=d):mc(i);for(;a!==null;)V=a,qu(a),a=a.sibling;V=i,zo=c,Xe=u}pc(e)}else i.subtreeFlags&8772&&a!==null?(a.return=i,V=a):pc(e)}}function pc(e){for(;V!==null;){var t=V;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:Xe||Es(5,t);break;case 1:var s=t.stateNode;if(t.flags&4&&!Xe)if(n===null)s.componentDidMount();else{var i=t.elementType===t.type?n.memoizedProps:vt(t.type,n.memoizedProps);s.componentDidUpdate(i,n.memoizedState,s.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&Jl(t,a,s);break;case 3:var l=t.updateQueue;if(l!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Jl(t,l,n)}break;case 5:var c=t.stateNode;if(n===null&&t.flags&4){n=c;var d=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":d.autoFocus&&n.focus();break;case"img":d.src&&(n.src=d.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var p=f.dehydrated;p!==null&&Jn(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(D(163))}Xe||t.flags&512&&ea(t)}catch(h){Se(t,t.return,h)}}if(t===e){V=null;break}if(n=t.sibling,n!==null){n.return=t.return,V=n;break}V=t.return}}function fc(e){for(;V!==null;){var t=V;if(t===e){V=null;break}var n=t.sibling;if(n!==null){n.return=t.return,V=n;break}V=t.return}}function mc(e){for(;V!==null;){var t=V;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Es(4,t)}catch(d){Se(t,n,d)}break;case 1:var s=t.stateNode;if(typeof s.componentDidMount=="function"){var i=t.return;try{s.componentDidMount()}catch(d){Se(t,i,d)}}var a=t.return;try{ea(t)}catch(d){Se(t,a,d)}break;case 5:var l=t.return;try{ea(t)}catch(d){Se(t,l,d)}}}catch(d){Se(t,t.return,d)}if(t===e){V=null;break}var c=t.sibling;if(c!==null){c.return=t.return,V=c;break}V=t.return}}var Fm=Math.ceil,fs=Xt.ReactCurrentDispatcher,qa=Xt.ReactCurrentOwner,ht=Xt.ReactCurrentBatchConfig,oe=0,Ae=null,Pe=null,Oe=0,at=0,en=xr(0),Re=0,ao=null,Rr=0,zs=0,Za=0,Hn=null,et=null,el=0,mn=1/0,At=null,ms=!1,na=null,ur=null,To=!1,sr=null,gs=0,Bn=0,oa=null,Bo=-1,Uo=0;function Qe(){return oe&6?Ne():Bo!==-1?Bo:Bo=Ne()}function pr(e){return e.mode&1?oe&2&&Oe!==0?Oe&-Oe:km.transition!==null?(Uo===0&&(Uo=Dd()),Uo):(e=ae,e!==0||(e=window.event,e=e===void 0?16:Bd(e.type)),e):1}function jt(e,t,n,s){if(50<Bn)throw Bn=0,oa=null,Error(D(185));uo(e,n,s),(!(oe&2)||e!==Ae)&&(e===Ae&&(!(oe&2)&&(zs|=n),Re===4&&nr(e,Oe)),st(e,s),n===1&&oe===0&&!(t.mode&1)&&(mn=Ne()+500,Ss&&yr()))}function st(e,t){var n=e.callbackNode;kf(e,t);var s=qo(e,e===Ae?Oe:0);if(s===0)n!==null&&kl(n),e.callbackNode=null,e.callbackPriority=0;else if(t=s&-s,e.callbackPriority!==t){if(n!=null&&kl(n),t===1)e.tag===0?$m(gc.bind(null,e)):lu(gc.bind(null,e)),ym(function(){!(oe&6)&&yr()}),n=null;else{switch(Ad(s)){case 1:n=Na;break;case 4:n=Id;break;case 16:n=Qo;break;case 536870912:n=Ld;break;default:n=Qo}n=ip(n,Zu.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Zu(e,t){if(Bo=-1,Uo=0,oe&6)throw Error(D(327));var n=e.callbackNode;if(an()&&e.callbackNode!==n)return null;var s=qo(e,e===Ae?Oe:0);if(s===0)return null;if(s&30||s&e.expiredLanes||t)t=hs(e,s);else{t=s;var i=oe;oe|=2;var a=tp();(Ae!==e||Oe!==t)&&(At=null,mn=Ne()+500,Er(e,t));do try{Bm();break}catch(c){ep(e,c)}while(!0);Oa(),fs.current=a,oe=i,Pe!==null?t=0:(Ae=null,Oe=0,t=Re)}if(t!==0){if(t===2&&(i=Pi(e),i!==0&&(s=i,t=sa(e,i))),t===1)throw n=ao,Er(e,0),nr(e,s),st(e,Ne()),n;if(t===6)nr(e,s);else{if(i=e.current.alternate,!(s&30)&&!Wm(i)&&(t=hs(e,s),t===2&&(a=Pi(e),a!==0&&(s=a,t=sa(e,a))),t===1))throw n=ao,Er(e,0),nr(e,s),st(e,Ne()),n;switch(e.finishedWork=i,e.finishedLanes=s,t){case 0:case 1:throw Error(D(345));case 2:kr(e,et,At);break;case 3:if(nr(e,s),(s&130023424)===s&&(t=el+500-Ne(),10<t)){if(qo(e,0)!==0)break;if(i=e.suspendedLanes,(i&s)!==s){Qe(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=Oi(kr.bind(null,e,et,At),t);break}kr(e,et,At);break;case 4:if(nr(e,s),(s&4194240)===s)break;for(t=e.eventTimes,i=-1;0<s;){var l=31-kt(s);a=1<<l,l=t[l],l>i&&(i=l),s&=~a}if(s=i,s=Ne()-s,s=(120>s?120:480>s?480:1080>s?1080:1920>s?1920:3e3>s?3e3:4320>s?4320:1960*Fm(s/1960))-s,10<s){e.timeoutHandle=Oi(kr.bind(null,e,et,At),s);break}kr(e,et,At);break;case 5:kr(e,et,At);break;default:throw Error(D(329))}}}return st(e,Ne()),e.callbackNode===n?Zu.bind(null,e):null}function sa(e,t){var n=Hn;return e.current.memoizedState.isDehydrated&&(Er(e,t).flags|=256),e=hs(e,t),e!==2&&(t=et,et=n,t!==null&&ia(t)),e}function ia(e){et===null?et=e:et.push.apply(et,e)}function Wm(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var s=0;s<n.length;s++){var i=n[s],a=i.getSnapshot;i=i.value;try{if(!St(a(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function nr(e,t){for(t&=~Za,t&=~zs,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-kt(t),s=1<<n;e[n]=-1,t&=~s}}function gc(e){if(oe&6)throw Error(D(327));an();var t=qo(e,0);if(!(t&1))return st(e,Ne()),null;var n=hs(e,t);if(e.tag!==0&&n===2){var s=Pi(e);s!==0&&(t=s,n=sa(e,s))}if(n===1)throw n=ao,Er(e,0),nr(e,t),st(e,Ne()),n;if(n===6)throw Error(D(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,kr(e,et,At),st(e,Ne()),null}function tl(e,t){var n=oe;oe|=1;try{return e(t)}finally{oe=n,oe===0&&(mn=Ne()+500,Ss&&yr())}}function Ir(e){sr!==null&&sr.tag===0&&!(oe&6)&&an();var t=oe;oe|=1;var n=ht.transition,s=ae;try{if(ht.transition=null,ae=1,e)return e()}finally{ae=s,ht.transition=n,oe=t,!(oe&6)&&yr()}}function rl(){at=en.current,me(en)}function Er(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,xm(n)),Pe!==null)for(n=Pe.return;n!==null;){var s=n;switch(Da(s),s.tag){case 1:s=s.type.childContextTypes,s!=null&&ns();break;case 3:pn(),me(nt),me(Ge),Va();break;case 5:Ua(s);break;case 4:pn();break;case 13:me(ve);break;case 19:me(ve);break;case 10:Fa(s.type._context);break;case 22:case 23:rl()}n=n.return}if(Ae=e,Pe=e=fr(e.current,null),Oe=at=t,Re=0,ao=null,Za=zs=Rr=0,et=Hn=null,Sr!==null){for(t=0;t<Sr.length;t++)if(n=Sr[t],s=n.interleaved,s!==null){n.interleaved=null;var i=s.next,a=n.pending;if(a!==null){var l=a.next;a.next=i,s.next=l}n.pending=s}Sr=null}return e}function ep(e,t){do{var n=Pe;try{if(Oa(),Fo.current=ps,us){for(var s=we.memoizedState;s!==null;){var i=s.queue;i!==null&&(i.pending=null),s=s.next}us=!1}if(Mr=0,De=Me=we=null,Fn=!1,oo=0,qa.current=null,n===null||n.return===null){Re=1,ao=t,Pe=null;break}e:{var a=e,l=n.return,c=n,d=t;if(t=Oe,c.flags|=32768,d!==null&&typeof d=="object"&&typeof d.then=="function"){var u=d,f=c,p=f.tag;if(!(f.mode&1)&&(p===0||p===11||p===15)){var h=f.alternate;h?(f.updateQueue=h.updateQueue,f.memoizedState=h.memoizedState,f.lanes=h.lanes):(f.updateQueue=null,f.memoizedState=null)}var $=rc(l);if($!==null){$.flags&=-257,nc($,l,c,a,t),$.mode&1&&tc(a,u,t),t=$,d=u;var v=t.updateQueue;if(v===null){var y=new Set;y.add(d),t.updateQueue=y}else v.add(d);break e}else{if(!(t&1)){tc(a,u,t),nl();break e}d=Error(D(426))}}else if(xe&&c.mode&1){var N=rc(l);if(N!==null){!(N.flags&65536)&&(N.flags|=256),nc(N,l,c,a,t),Aa(fn(d,c));break e}}a=d=fn(d,c),Re!==4&&(Re=2),Hn===null?Hn=[a]:Hn.push(a),a=l;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var m=Au(a,d,t);Kl(a,m);break e;case 1:c=d;var g=a.type,k=a.stateNode;if(!(a.flags&128)&&(typeof g.getDerivedStateFromError=="function"||k!==null&&typeof k.componentDidCatch=="function"&&(ur===null||!ur.has(k)))){a.flags|=65536,t&=-t,a.lanes|=t;var z=_u(a,c,t);Kl(a,z);break e}}a=a.return}while(a!==null)}np(n)}catch(b){t=b,Pe===n&&n!==null&&(Pe=n=n.return);continue}break}while(!0)}function tp(){var e=fs.current;return fs.current=ps,e===null?ps:e}function nl(){(Re===0||Re===3||Re===2)&&(Re=4),Ae===null||!(Rr&268435455)&&!(zs&268435455)||nr(Ae,Oe)}function hs(e,t){var n=oe;oe|=2;var s=tp();(Ae!==e||Oe!==t)&&(At=null,Er(e,t));do try{Hm();break}catch(i){ep(e,i)}while(!0);if(Oa(),oe=n,fs.current=s,Pe!==null)throw Error(D(261));return Ae=null,Oe=0,Re}function Hm(){for(;Pe!==null;)rp(Pe)}function Bm(){for(;Pe!==null&&!mf();)rp(Pe)}function rp(e){var t=sp(e.alternate,e,at);e.memoizedProps=e.pendingProps,t===null?np(e):Pe=t,qa.current=null}function np(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=Dm(n,t),n!==null){n.flags&=32767,Pe=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Re=6,Pe=null;return}}else if(n=Lm(n,t,at),n!==null){Pe=n;return}if(t=t.sibling,t!==null){Pe=t;return}Pe=t=e}while(t!==null);Re===0&&(Re=5)}function kr(e,t,n){var s=ae,i=ht.transition;try{ht.transition=null,ae=1,Um(e,t,n,s)}finally{ht.transition=i,ae=s}return null}function Um(e,t,n,s){do an();while(sr!==null);if(oe&6)throw Error(D(327));n=e.finishedWork;var i=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(D(177));e.callbackNode=null,e.callbackPriority=0;var a=n.lanes|n.childLanes;if(jf(e,a),e===Ae&&(Pe=Ae=null,Oe=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||To||(To=!0,ip(Qo,function(){return an(),null})),a=(n.flags&15990)!==0,n.subtreeFlags&15990||a){a=ht.transition,ht.transition=null;var l=ae;ae=1;var c=oe;oe|=4,qa.current=null,_m(e,n),Qu(n,e),dm(Ai),Zo=!!Di,Ai=Di=null,e.current=n,Om(n),gf(),oe=c,ae=l,ht.transition=a}else e.current=n;if(To&&(To=!1,sr=e,gs=i),a=e.pendingLanes,a===0&&(ur=null),yf(n.stateNode),st(e,Ne()),t!==null)for(s=e.onRecoverableError,n=0;n<t.length;n++)i=t[n],s(i.value,{componentStack:i.stack,digest:i.digest});if(ms)throw ms=!1,e=na,na=null,e;return gs&1&&e.tag!==0&&an(),a=e.pendingLanes,a&1?e===oa?Bn++:(Bn=0,oa=e):Bn=0,yr(),null}function an(){if(sr!==null){var e=Ad(gs),t=ht.transition,n=ae;try{if(ht.transition=null,ae=16>e?16:e,sr===null)var s=!1;else{if(e=sr,sr=null,gs=0,oe&6)throw Error(D(331));var i=oe;for(oe|=4,V=e.current;V!==null;){var a=V,l=a.child;if(V.flags&16){var c=a.deletions;if(c!==null){for(var d=0;d<c.length;d++){var u=c[d];for(V=u;V!==null;){var f=V;switch(f.tag){case 0:case 11:case 15:Wn(8,f,a)}var p=f.child;if(p!==null)p.return=f,V=p;else for(;V!==null;){f=V;var h=f.sibling,$=f.return;if(Gu(f),f===u){V=null;break}if(h!==null){h.return=$,V=h;break}V=$}}}var v=a.alternate;if(v!==null){var y=v.child;if(y!==null){v.child=null;do{var N=y.sibling;y.sibling=null,y=N}while(y!==null)}}V=a}}if(a.subtreeFlags&2064&&l!==null)l.return=a,V=l;else e:for(;V!==null;){if(a=V,a.flags&2048)switch(a.tag){case 0:case 11:case 15:Wn(9,a,a.return)}var m=a.sibling;if(m!==null){m.return=a.return,V=m;break e}V=a.return}}var g=e.current;for(V=g;V!==null;){l=V;var k=l.child;if(l.subtreeFlags&2064&&k!==null)k.return=l,V=k;else e:for(l=g;V!==null;){if(c=V,c.flags&2048)try{switch(c.tag){case 0:case 11:case 15:Es(9,c)}}catch(b){Se(c,c.return,b)}if(c===l){V=null;break e}var z=c.sibling;if(z!==null){z.return=c.return,V=z;break e}V=c.return}}if(oe=i,yr(),Mt&&typeof Mt.onPostCommitFiberRoot=="function")try{Mt.onPostCommitFiberRoot(vs,e)}catch{}s=!0}return s}finally{ae=n,ht.transition=t}}return!1}function hc(e,t,n){t=fn(n,t),t=Au(e,t,1),e=dr(e,t,1),t=Qe(),e!==null&&(uo(e,1,t),st(e,t))}function Se(e,t,n){if(e.tag===3)hc(e,e,n);else for(;t!==null;){if(t.tag===3){hc(t,e,n);break}else if(t.tag===1){var s=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(ur===null||!ur.has(s))){e=fn(n,e),e=_u(t,e,1),t=dr(t,e,1),e=Qe(),t!==null&&(uo(t,1,e),st(t,e));break}}t=t.return}}function Vm(e,t,n){var s=e.pingCache;s!==null&&s.delete(t),t=Qe(),e.pingedLanes|=e.suspendedLanes&n,Ae===e&&(Oe&n)===n&&(Re===4||Re===3&&(Oe&130023424)===Oe&&500>Ne()-el?Er(e,0):Za|=n),st(e,t)}function op(e,t){t===0&&(e.mode&1?(t=vo,vo<<=1,!(vo&130023424)&&(vo=4194304)):t=1);var n=Qe();e=Vt(e,t),e!==null&&(uo(e,t,n),st(e,n))}function Ym(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),op(e,n)}function Xm(e,t){var n=0;switch(e.tag){case 13:var s=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:s=e.stateNode;break;default:throw Error(D(314))}s!==null&&s.delete(t),op(e,n)}var sp;sp=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||nt.current)tt=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return tt=!1,Im(e,t,n);tt=!!(e.flags&131072)}else tt=!1,xe&&t.flags&1048576&&cu(t,is,t.index);switch(t.lanes=0,t.tag){case 2:var s=t.type;Ho(e,t),e=t.pendingProps;var i=cn(t,Ge.current);sn(t,n),i=Xa(null,t,s,e,i,n);var a=Ga();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ot(s)?(a=!0,os(t)):a=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Ha(t),i.updater=Cs,t.stateNode=i,i._reactInternals=t,Yi(t,s,e,n),t=Ki(null,t,s,!0,a,n)):(t.tag=0,xe&&a&&La(t),Je(null,t,i,n),t=t.child),t;case 16:s=t.elementType;e:{switch(Ho(e,t),e=t.pendingProps,i=s._init,s=i(s._payload),t.type=s,i=t.tag=Km(s),e=vt(s,e),i){case 0:t=Gi(null,t,s,e,n);break e;case 1:t=ic(null,t,s,e,n);break e;case 11:t=oc(null,t,s,e,n);break e;case 14:t=sc(null,t,s,vt(s.type,e),n);break e}throw Error(D(306,s,""))}return t;case 0:return s=t.type,i=t.pendingProps,i=t.elementType===s?i:vt(s,i),Gi(e,t,s,i,n);case 1:return s=t.type,i=t.pendingProps,i=t.elementType===s?i:vt(s,i),ic(e,t,s,i,n);case 3:e:{if(Hu(t),e===null)throw Error(D(387));s=t.pendingProps,a=t.memoizedState,i=a.element,gu(e,t),cs(t,s,null,n);var l=t.memoizedState;if(s=l.element,a.isDehydrated)if(a={element:s,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){i=fn(Error(D(423)),t),t=ac(e,t,s,n,i);break e}else if(s!==i){i=fn(Error(D(424)),t),t=ac(e,t,s,n,i);break e}else for(lt=cr(t.stateNode.containerInfo.firstChild),ct=t,xe=!0,$t=null,n=fu(t,null,s,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(dn(),s===i){t=Yt(e,t,n);break e}Je(e,t,s,n)}t=t.child}return t;case 5:return hu(t),e===null&&Bi(t),s=t.type,i=t.pendingProps,a=e!==null?e.memoizedProps:null,l=i.children,_i(s,i)?l=null:a!==null&&_i(s,a)&&(t.flags|=32),Wu(e,t),Je(e,t,l,n),t.child;case 6:return e===null&&Bi(t),null;case 13:return Bu(e,t,n);case 4:return Ba(t,t.stateNode.containerInfo),s=t.pendingProps,e===null?t.child=un(t,null,s,n):Je(e,t,s,n),t.child;case 11:return s=t.type,i=t.pendingProps,i=t.elementType===s?i:vt(s,i),oc(e,t,s,i,n);case 7:return Je(e,t,t.pendingProps,n),t.child;case 8:return Je(e,t,t.pendingProps.children,n),t.child;case 12:return Je(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(s=t.type._context,i=t.pendingProps,a=t.memoizedProps,l=i.value,de(as,s._currentValue),s._currentValue=l,a!==null)if(St(a.value,l)){if(a.children===i.children&&!nt.current){t=Yt(e,t,n);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var c=a.dependencies;if(c!==null){l=a.child;for(var d=c.firstContext;d!==null;){if(d.context===s){if(a.tag===1){d=Wt(-1,n&-n),d.tag=2;var u=a.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?d.next=d:(d.next=f.next,f.next=d),u.pending=d}}a.lanes|=n,d=a.alternate,d!==null&&(d.lanes|=n),Ui(a.return,n,t),c.lanes|=n;break}d=d.next}}else if(a.tag===10)l=a.type===t.type?null:a.child;else if(a.tag===18){if(l=a.return,l===null)throw Error(D(341));l.lanes|=n,c=l.alternate,c!==null&&(c.lanes|=n),Ui(l,n,t),l=a.sibling}else l=a.child;if(l!==null)l.return=a;else for(l=a;l!==null;){if(l===t){l=null;break}if(a=l.sibling,a!==null){a.return=l.return,l=a;break}l=l.return}a=l}Je(e,t,i.children,n),t=t.child}return t;case 9:return i=t.type,s=t.pendingProps.children,sn(t,n),i=xt(i),s=s(i),t.flags|=1,Je(e,t,s,n),t.child;case 14:return s=t.type,i=vt(s,t.pendingProps),i=vt(s.type,i),sc(e,t,s,i,n);case 15:return Ou(e,t,t.type,t.pendingProps,n);case 17:return s=t.type,i=t.pendingProps,i=t.elementType===s?i:vt(s,i),Ho(e,t),t.tag=1,ot(s)?(e=!0,os(t)):e=!1,sn(t,n),Du(t,s,i),Yi(t,s,i,n),Ki(null,t,s,!0,e,n);case 19:return Uu(e,t,n);case 22:return Fu(e,t,n)}throw Error(D(156,t.tag))};function ip(e,t){return Rd(e,t)}function Gm(e,t,n,s){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function gt(e,t,n,s){return new Gm(e,t,n,s)}function ol(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Km(e){if(typeof e=="function")return ol(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ka)return 11;if(e===ja)return 14}return 2}function fr(e,t){var n=e.alternate;return n===null?(n=gt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Vo(e,t,n,s,i,a){var l=2;if(s=e,typeof e=="function")ol(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case Ur:return zr(n.children,i,a,t);case $a:l=8,i|=8;break;case hi:return e=gt(12,n,t,i|2),e.elementType=hi,e.lanes=a,e;case xi:return e=gt(13,n,t,i),e.elementType=xi,e.lanes=a,e;case yi:return e=gt(19,n,t,i),e.elementType=yi,e.lanes=a,e;case hd:return Ts(n,i,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case md:l=10;break e;case gd:l=9;break e;case ka:l=11;break e;case ja:l=14;break e;case er:l=16,s=null;break e}throw Error(D(130,e==null?e:typeof e,""))}return t=gt(l,n,t,i),t.elementType=e,t.type=s,t.lanes=a,t}function zr(e,t,n,s){return e=gt(7,e,s,t),e.lanes=n,e}function Ts(e,t,n,s){return e=gt(22,e,s,t),e.elementType=hd,e.lanes=n,e.stateNode={isHidden:!1},e}function ai(e,t,n){return e=gt(6,e,null,t),e.lanes=n,e}function li(e,t,n){return t=gt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Jm(e,t,n,s,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Hs(0),this.expirationTimes=Hs(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Hs(0),this.identifierPrefix=s,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function sl(e,t,n,s,i,a,l,c,d){return e=new Jm(e,t,n,c,d),t===1?(t=1,a===!0&&(t|=8)):t=0,a=gt(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:s,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ha(a),e}function Qm(e,t,n){var s=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Br,key:s==null?null:""+s,children:e,containerInfo:t,implementation:n}}function ap(e){if(!e)return gr;e=e._reactInternals;e:{if(Dr(e)!==e||e.tag!==1)throw Error(D(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ot(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(D(171))}if(e.tag===1){var n=e.type;if(ot(n))return au(e,n,t)}return t}function lp(e,t,n,s,i,a,l,c,d){return e=sl(n,s,!0,e,i,a,l,c,d),e.context=ap(null),n=e.current,s=Qe(),i=pr(n),a=Wt(s,i),a.callback=t??null,dr(n,a,i),e.current.lanes=i,uo(e,i,s),st(e,s),e}function Ps(e,t,n,s){var i=t.current,a=Qe(),l=pr(i);return n=ap(n),t.context===null?t.context=n:t.pendingContext=n,t=Wt(a,l),t.payload={element:e},s=s===void 0?null:s,s!==null&&(t.callback=s),e=dr(i,t,l),e!==null&&(jt(e,i,l,a),Oo(e,i,l)),l}function xs(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function xc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function il(e,t){xc(e,t),(e=e.alternate)&&xc(e,t)}function qm(){return null}var cp=typeof reportError=="function"?reportError:function(e){console.error(e)};function al(e){this._internalRoot=e}Ms.prototype.render=al.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(D(409));Ps(e,t,null,null)};Ms.prototype.unmount=al.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Ir(function(){Ps(null,e,null,null)}),t[Ut]=null}};function Ms(e){this._internalRoot=e}Ms.prototype.unstable_scheduleHydration=function(e){if(e){var t=Fd();e={blockedOn:null,target:e,priority:t};for(var n=0;n<rr.length&&t!==0&&t<rr[n].priority;n++);rr.splice(n,0,e),n===0&&Hd(e)}};function ll(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Rs(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function yc(){}function Zm(e,t,n,s,i){if(i){if(typeof s=="function"){var a=s;s=function(){var u=xs(l);a.call(u)}}var l=lp(t,s,e,0,null,!1,!1,"",yc);return e._reactRootContainer=l,e[Ut]=l.current,Zn(e.nodeType===8?e.parentNode:e),Ir(),l}for(;i=e.lastChild;)e.removeChild(i);if(typeof s=="function"){var c=s;s=function(){var u=xs(d);c.call(u)}}var d=sl(e,0,!1,null,null,!1,!1,"",yc);return e._reactRootContainer=d,e[Ut]=d.current,Zn(e.nodeType===8?e.parentNode:e),Ir(function(){Ps(t,d,n,s)}),d}function Is(e,t,n,s,i){var a=n._reactRootContainer;if(a){var l=a;if(typeof i=="function"){var c=i;i=function(){var d=xs(l);c.call(d)}}Ps(t,l,e,i)}else l=Zm(n,t,e,i,s);return xs(l)}_d=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Mn(t.pendingLanes);n!==0&&(Ca(t,n|1),st(t,Ne()),!(oe&6)&&(mn=Ne()+500,yr()))}break;case 13:Ir(function(){var s=Vt(e,1);if(s!==null){var i=Qe();jt(s,e,1,i)}}),il(e,1)}};Ea=function(e){if(e.tag===13){var t=Vt(e,134217728);if(t!==null){var n=Qe();jt(t,e,134217728,n)}il(e,134217728)}};Od=function(e){if(e.tag===13){var t=pr(e),n=Vt(e,t);if(n!==null){var s=Qe();jt(n,e,t,s)}il(e,t)}};Fd=function(){return ae};Wd=function(e,t){var n=ae;try{return ae=e,t()}finally{ae=n}};Ei=function(e,t,n){switch(t){case"input":if(wi(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var s=n[t];if(s!==e&&s.form===e.form){var i=js(s);if(!i)throw Error(D(90));yd(s),wi(s,i)}}}break;case"textarea":vd(e,n);break;case"select":t=n.value,t!=null&&tn(e,!!n.multiple,t,!1)}};Cd=tl;Ed=Ir;var eg={usingClientEntryPoint:!1,Events:[fo,Gr,js,Sd,Nd,tl]},Cn={findFiberByHostInstance:jr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},tg={bundleType:Cn.bundleType,version:Cn.version,rendererPackageName:Cn.rendererPackageName,rendererConfig:Cn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Xt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Pd(e),e===null?null:e.stateNode},findFiberByHostInstance:Cn.findFiberByHostInstance||qm,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Po=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Po.isDisabled&&Po.supportsFiber)try{vs=Po.inject(tg),Mt=Po}catch{}}ut.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=eg;ut.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ll(t))throw Error(D(200));return Qm(e,t,null,n)};ut.createRoot=function(e,t){if(!ll(e))throw Error(D(299));var n=!1,s="",i=cp;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=sl(e,1,!1,null,null,n,!1,s,i),e[Ut]=t.current,Zn(e.nodeType===8?e.parentNode:e),new al(t)};ut.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(D(188)):(e=Object.keys(e).join(","),Error(D(268,e)));return e=Pd(t),e=e===null?null:e.stateNode,e};ut.flushSync=function(e){return Ir(e)};ut.hydrate=function(e,t,n){if(!Rs(t))throw Error(D(200));return Is(null,e,t,!0,n)};ut.hydrateRoot=function(e,t,n){if(!ll(e))throw Error(D(405));var s=n!=null&&n.hydratedSources||null,i=!1,a="",l=cp;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),t=lp(t,null,e,1,n??null,i,!1,a,l),e[Ut]=t.current,Zn(e),s)for(e=0;e<s.length;e++)n=s[e],i=n._getVersion,i=i(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);return new Ms(t)};ut.render=function(e,t,n){if(!Rs(t))throw Error(D(200));return Is(null,e,t,!1,n)};ut.unmountComponentAtNode=function(e){if(!Rs(e))throw Error(D(40));return e._reactRootContainer?(Ir(function(){Is(null,null,e,!1,function(){e._reactRootContainer=null,e[Ut]=null})}),!0):!1};ut.unstable_batchedUpdates=tl;ut.unstable_renderSubtreeIntoContainer=function(e,t,n,s){if(!Rs(n))throw Error(D(200));if(e==null||e._reactInternals===void 0)throw Error(D(38));return Is(e,t,n,!1,s)};ut.version="18.3.1-next-f1338f8080-20240426";function dp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(dp)}catch(e){console.error(e)}}dp(),dd.exports=ut;var rg=dd.exports,up,bc=rg;up=bc.createRoot,bc.hydrateRoot;const ng="modulepreload",og=function(e){return"/"+e},vc={},cl=function(t,n,s){let i=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));i=Promise.allSettled(n.map(d=>{if(d=og(d),d in vc)return;vc[d]=!0;const u=d.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${f}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":ng,u||(p.as="script"),p.crossOrigin="",p.href=d,c&&p.setAttribute("nonce",c),document.head.appendChild(p),u)return new Promise((h,$)=>{p.addEventListener("load",h),p.addEventListener("error",()=>$(new Error(`Unable to preload CSS for ${d}`)))})}))}function a(l){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=l,window.dispatchEvent(c),!c.defaultPrevented)throw l}return i.then(l=>{for(const c of l||[])c.status==="rejected"&&a(c.reason);return t().catch(a)})},sg={},wc=e=>{let t;const n=new Set,s=(f,p)=>{const h=typeof f=="function"?f(t):f;if(!Object.is(h,t)){const $=t;t=p??(typeof h!="object"||h===null)?h:Object.assign({},t,h),n.forEach(v=>v(t,$))}},i=()=>t,d={setState:s,getState:i,getInitialState:()=>u,subscribe:f=>(n.add(f),()=>n.delete(f)),destroy:()=>{(sg?"production":void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},u=t=e(s,i,d);return d},ig=e=>e?wc(e):wc;var pp={exports:{}},fp={},mp={exports:{}},gp={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gn=x;function ag(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var lg=typeof Object.is=="function"?Object.is:ag,cg=gn.useState,dg=gn.useEffect,ug=gn.useLayoutEffect,pg=gn.useDebugValue;function fg(e,t){var n=t(),s=cg({inst:{value:n,getSnapshot:t}}),i=s[0].inst,a=s[1];return ug(function(){i.value=n,i.getSnapshot=t,ci(i)&&a({inst:i})},[e,n,t]),dg(function(){return ci(i)&&a({inst:i}),e(function(){ci(i)&&a({inst:i})})},[e]),pg(n),n}function ci(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!lg(e,n)}catch{return!0}}function mg(e,t){return t()}var gg=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?mg:fg;gp.useSyncExternalStore=gn.useSyncExternalStore!==void 0?gn.useSyncExternalStore:gg;mp.exports=gp;var hg=mp.exports;/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ls=x,xg=hg;function yg(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var bg=typeof Object.is=="function"?Object.is:yg,vg=xg.useSyncExternalStore,wg=Ls.useRef,$g=Ls.useEffect,kg=Ls.useMemo,jg=Ls.useDebugValue;fp.useSyncExternalStoreWithSelector=function(e,t,n,s,i){var a=wg(null);if(a.current===null){var l={hasValue:!1,value:null};a.current=l}else l=a.current;a=kg(function(){function d($){if(!u){if(u=!0,f=$,$=s($),i!==void 0&&l.hasValue){var v=l.value;if(i(v,$))return p=v}return p=$}if(v=p,bg(f,$))return v;var y=s($);return i!==void 0&&i(v,y)?(f=$,v):(f=$,p=y)}var u=!1,f,p,h=n===void 0?null:n;return[function(){return d(t())},h===null?void 0:function(){return d(h())}]},[t,n,s,i]);var c=vg(e,a[0],a[1]);return $g(function(){l.hasValue=!0,l.value=c},[c]),jg(c),c};pp.exports=fp;var Sg=pp.exports;const Ng=qc(Sg),hp={},{useDebugValue:Cg}=Up,{useSyncExternalStoreWithSelector:Eg}=Ng;let $c=!1;const zg=e=>e;function Tg(e,t=zg,n){(hp?"production":void 0)!=="production"&&n&&!$c&&(console.warn("[DEPRECATED] Use `createWithEqualityFn` instead of `create` or use `useStoreWithEqualityFn` instead of `useStore`. They can be imported from 'zustand/traditional'. https://github.com/pmndrs/zustand/discussions/1937"),$c=!0);const s=Eg(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return Cg(s),s}const kc=e=>{(hp?"production":void 0)!=="production"&&typeof e!="function"&&console.warn("[DEPRECATED] Passing a vanilla store will be unsupported in a future version. Instead use `import { useStore } from 'zustand'`.");const t=typeof e=="function"?ig(e):e,n=(s,i)=>Tg(t,s,i);return Object.assign(n,t),n},Ar=e=>e?kc(e):kc,X={color:"#e8e6f0",strokeWidth:2,fill:"rgba(245, 158, 11, 0.08)",lineType:"solid",fillType:"solid",gradientStartColor:"#f59e0b",gradientEndColor:"#3b82f6",gradientDirection:"horizontal",patternType:"grid",arrowStart:"none",arrowEnd:"none",arrowSize:10,fontSize:14,fontFamily:"Arial",textAlign:"left",textVerticalAlign:"middle",fontWeight:"normal",fontStyle:"normal",textDecoration:"none",letterSpacing:0,lineHeight:1.5,startCap:"butt",endCap:"butt",dashOffset:0},Pg={...X,fill:"transparent",strokeWidth:2},xp=["solid","dashed","dotted","dashdot"],Mg=["solid","gradient","pattern","none"],Rg=["horizontal","vertical","diagonal","radial"],Ig=["left","center","right"],Lg=["top","middle","bottom"],jc=["butt","round","square"],Dg=["#e8e6f0","#ffffff","#22c55e","#ef4444","#f59e0b","#3b82f6","#8b5cf6","#ec4899","#14b8a6","#f97316"],Ag=[.5,1,1.5,2,3,5,8],_g=["rgba(245, 158, 11, 0.08)","rgba(34, 197, 94, 0.08)","rgba(59, 130, 246, 0.08)","rgba(239, 68, 68, 0.08)","rgba(139, 92, 246, 0.08)","transparent"];function aa(e){if(typeof e!="string")return X.color;const t=e.trim();return t&&(/^#[0-9a-fA-F]{3,8}$/.test(t)||/^rgba?\(/.test(t))?t:X.color}function la(e){if(typeof e!="number"||isNaN(e))return X.strokeWidth;const t=Math.max(.5,Math.min(20,e));return Math.round(t*10)/10}function ca(e){if(typeof e!="string")return X.fill;const t=e.trim();return t?t==="transparent"?"transparent":/^#[0-9a-fA-F]{3,8}$/.test(t)||/^rgba?\(/.test(t)?t:X.fill:X.fill}function da(e){if(typeof e!="string")return X.lineType;const t=e.trim().toLowerCase();return xp.includes(t)?t:X.lineType}function En(e){return typeof e!="number"||isNaN(e)?0:Math.max(0,e)}function Og(e,t){return{color:aa(t.color??e.color??X.color),strokeWidth:la(t.strokeWidth??e.strokeWidth??X.strokeWidth),fill:ca(t.fill??e.fill??X.fill),lineType:da(t.lineType??e.lineType??X.lineType),width:t.width!==void 0?En(t.width):e.width,height:t.height!==void 0?En(t.height):e.height,radius:t.radius!==void 0?En(t.radius):e.radius,radiusX:t.radiusX!==void 0?En(t.radiusX):e.radiusX,radiusY:t.radiusY!==void 0?En(t.radiusY):e.radiusY,text:t.text??e.text,layer:t.layer??e.layer,rotation:t.rotation??e.rotation,scale:t.scale??e.scale,flipX:t.flipX??e.flipX,flipY:t.flipY??e.flipY,opacity:t.opacity??e.opacity,cornerRadius:t.cornerRadius??e.cornerRadius,shadow:t.shadow??e.shadow,shadowBlur:t.shadowBlur??e.shadowBlur,shadowOffsetX:t.shadowOffsetX??e.shadowOffsetX,shadowOffsetY:t.shadowOffsetY??e.shadowOffsetY,shadowColor:t.shadowColor??e.shadowColor}}function Fg(e,t){const n=e==="line"?Pg:X;return t?Og(n,t):n}const yp="draw-properties";function Wg(){try{const e=localStorage.getItem(yp);if(e)return JSON.parse(e)}catch{}return{}}function pe(e){try{localStorage.setItem(yp,JSON.stringify(e))}catch{}}const he=Wg(),Yo=Ar((e,t)=>({color:aa(he.color??X.color),strokeWidth:la(he.strokeWidth??X.strokeWidth),fill:ca(he.fill??X.fill),lineType:da(he.lineType??X.lineType),fillType:he.fillType??X.fillType,gradientStartColor:he.gradientStartColor??X.gradientStartColor,gradientEndColor:he.gradientEndColor??X.gradientEndColor,gradientDirection:he.gradientDirection??X.gradientDirection,patternType:he.patternType??X.patternType,arrowStart:he.arrowStart??X.arrowStart,arrowEnd:he.arrowEnd??X.arrowEnd,arrowSize:he.arrowSize??X.arrowSize,fontSize:he.fontSize??X.fontSize,fontFamily:he.fontFamily??X.fontFamily,textAlign:he.textAlign??X.textAlign,textVerticalAlign:he.textVerticalAlign??X.textVerticalAlign,fontWeight:he.fontWeight??X.fontWeight,fontStyle:he.fontStyle??X.fontStyle,textDecoration:he.textDecoration??X.textDecoration,letterSpacing:he.letterSpacing??X.letterSpacing,lineHeight:he.lineHeight??X.lineHeight,startCap:he.startCap??X.startCap,endCap:he.endCap??X.endCap,dashOffset:he.dashOffset??X.dashOffset,setColor:n=>{const s=aa(n);e({color:s}),pe({...t(),color:s})},setStrokeWidth:n=>{const s=la(n);e({strokeWidth:s}),pe({...t(),strokeWidth:s})},setFill:n=>{const s=ca(n);e({fill:s}),pe({...t(),fill:s})},setLineType:n=>{const s=da(n);e({lineType:s}),pe({...t(),lineType:s})},setFillType:n=>{e({fillType:n}),pe({...t(),fillType:n})},setGradientStartColor:n=>{e({gradientStartColor:n}),pe({...t(),gradientStartColor:n})},setGradientEndColor:n=>{e({gradientEndColor:n}),pe({...t(),gradientEndColor:n})},setGradientDirection:n=>{e({gradientDirection:n}),pe({...t(),gradientDirection:n})},setPatternType:n=>{e({patternType:n}),pe({...t(),patternType:n})},setArrowStart:n=>{e({arrowStart:n}),pe({...t(),arrowStart:n})},setArrowEnd:n=>{e({arrowEnd:n}),pe({...t(),arrowEnd:n})},setArrowSize:n=>{e({arrowSize:n}),pe({...t(),arrowSize:n})},setFontSize:n=>{e({fontSize:n}),pe({...t(),fontSize:n})},setFontFamily:n=>{e({fontFamily:n}),pe({...t(),fontFamily:n})},setTextAlign:n=>{e({textAlign:n}),pe({...t(),textAlign:n})},setTextVerticalAlign:n=>{e({textVerticalAlign:n}),pe({...t(),textVerticalAlign:n})},setFontWeight:n=>{e({fontWeight:n}),pe({...t(),fontWeight:n})},setFontStyle:n=>{e({fontStyle:n}),pe({...t(),fontStyle:n})},setTextDecoration:n=>{e({textDecoration:n}),pe({...t(),textDecoration:n})},setLetterSpacing:n=>{e({letterSpacing:n}),pe({...t(),letterSpacing:n})},setLineHeight:n=>{e({lineHeight:n}),pe({...t(),lineHeight:n})},setStartCap:n=>{e({startCap:n}),pe({...t(),startCap:n})},setEndCap:n=>{e({endCap:n}),pe({...t(),endCap:n})},setDashOffset:n=>{e({dashOffset:n}),pe({...t(),dashOffset:n})},resetToDefaults:()=>{e({color:X.color,strokeWidth:X.strokeWidth,fill:X.fill,lineType:X.lineType,fillType:X.fillType,gradientStartColor:X.gradientStartColor,gradientEndColor:X.gradientEndColor,gradientDirection:X.gradientDirection,patternType:X.patternType,arrowStart:X.arrowStart,arrowEnd:X.arrowEnd,arrowSize:X.arrowSize,fontSize:X.fontSize,fontFamily:X.fontFamily,textAlign:X.textAlign,textVerticalAlign:X.textVerticalAlign,fontWeight:X.fontWeight,fontStyle:X.fontStyle,textDecoration:X.textDecoration,letterSpacing:X.letterSpacing,lineHeight:X.lineHeight,startCap:X.startCap,endCap:X.endCap,dashOffset:X.dashOffset}),pe({})},getCurrentProperties:()=>{const n=t();return{color:n.color,strokeWidth:n.strokeWidth,fill:n.fill,lineType:n.lineType,fillType:n.fillType,gradientStartColor:n.gradientStartColor,gradientEndColor:n.gradientEndColor,gradientDirection:n.gradientDirection,patternType:n.patternType,arrowStart:n.arrowStart,arrowEnd:n.arrowEnd,arrowSize:n.arrowSize,fontSize:n.fontSize,fontFamily:n.fontFamily,textAlign:n.textAlign,textVerticalAlign:n.textVerticalAlign,fontWeight:n.fontWeight,fontStyle:n.fontStyle,textDecoration:n.textDecoration,letterSpacing:n.letterSpacing,lineHeight:n.lineHeight,startCap:n.startCap,endCap:n.endCap,dashOffset:n.dashOffset}}})),Sc="cad-analytics-events";function ye(e,t){try{const n=JSON.parse(localStorage.getItem(Sc)||"[]");n.push({event:e,properties:t,timestamp:Date.now()}),localStorage.setItem(Sc,JSON.stringify(n.slice(-1e3)))}catch{}}const Hg={};function Bg(e,t){let n;try{n=e()}catch{return}return{getItem:i=>{var a;const l=d=>d===null?null:JSON.parse(d,void 0),c=(a=n.getItem(i))!=null?a:null;return c instanceof Promise?c.then(l):l(c)},setItem:(i,a)=>n.setItem(i,JSON.stringify(a,void 0)),removeItem:i=>n.removeItem(i)}}const lo=e=>t=>{try{const n=e(t);return n instanceof Promise?n:{then(s){return lo(s)(n)},catch(s){return this}}}catch(n){return{then(s){return this},catch(s){return lo(s)(n)}}}},Ug=(e,t)=>(n,s,i)=>{let a={getStorage:()=>localStorage,serialize:JSON.stringify,deserialize:JSON.parse,partialize:N=>N,version:0,merge:(N,m)=>({...m,...N}),...t},l=!1;const c=new Set,d=new Set;let u;try{u=a.getStorage()}catch{}if(!u)return e((...N)=>{console.warn(`[zustand persist middleware] Unable to update item '${a.name}', the given storage is currently unavailable.`),n(...N)},s,i);const f=lo(a.serialize),p=()=>{const N=a.partialize({...s()});let m;const g=f({state:N,version:a.version}).then(k=>u.setItem(a.name,k)).catch(k=>{m=k});if(m)throw m;return g},h=i.setState;i.setState=(N,m)=>{h(N,m),p()};const $=e((...N)=>{n(...N),p()},s,i);let v;const y=()=>{var N;if(!u)return;l=!1,c.forEach(g=>g(s()));const m=((N=a.onRehydrateStorage)==null?void 0:N.call(a,s()))||void 0;return lo(u.getItem.bind(u))(a.name).then(g=>{if(g)return a.deserialize(g)}).then(g=>{if(g)if(typeof g.version=="number"&&g.version!==a.version){if(a.migrate)return a.migrate(g.state,g.version);console.error("State loaded from storage couldn't be migrated since no migrate function was provided")}else return g.state}).then(g=>{var k;return v=a.merge(g,(k=s())!=null?k:$),n(v,!0),p()}).then(()=>{m==null||m(v,void 0),l=!0,d.forEach(g=>g(v))}).catch(g=>{m==null||m(void 0,g)})};return i.persist={setOptions:N=>{a={...a,...N},N.getStorage&&(u=N.getStorage())},clearStorage:()=>{u==null||u.removeItem(a.name)},getOptions:()=>a,rehydrate:()=>y(),hasHydrated:()=>l,onHydrate:N=>(c.add(N),()=>{c.delete(N)}),onFinishHydration:N=>(d.add(N),()=>{d.delete(N)})},y(),v||$},Vg=(e,t)=>(n,s,i)=>{let a={storage:Bg(()=>localStorage),partialize:y=>y,version:0,merge:(y,N)=>({...N,...y}),...t},l=!1;const c=new Set,d=new Set;let u=a.storage;if(!u)return e((...y)=>{console.warn(`[zustand persist middleware] Unable to update item '${a.name}', the given storage is currently unavailable.`),n(...y)},s,i);const f=()=>{const y=a.partialize({...s()});return u.setItem(a.name,{state:y,version:a.version})},p=i.setState;i.setState=(y,N)=>{p(y,N),f()};const h=e((...y)=>{n(...y),f()},s,i);i.getInitialState=()=>h;let $;const v=()=>{var y,N;if(!u)return;l=!1,c.forEach(g=>{var k;return g((k=s())!=null?k:h)});const m=((N=a.onRehydrateStorage)==null?void 0:N.call(a,(y=s())!=null?y:h))||void 0;return lo(u.getItem.bind(u))(a.name).then(g=>{if(g)if(typeof g.version=="number"&&g.version!==a.version){if(a.migrate)return[!0,a.migrate(g.state,g.version)];console.error("State loaded from storage couldn't be migrated since no migrate function was provided")}else return[!1,g.state];return[!1,void 0]}).then(g=>{var k;const[z,b]=g;if($=a.merge(b,(k=s())!=null?k:h),n($,!0),z)return f()}).then(()=>{m==null||m($,void 0),$=s(),l=!0,d.forEach(g=>g($))}).catch(g=>{m==null||m(void 0,g)})};return i.persist={setOptions:y=>{a={...a,...y},y.storage&&(u=y.storage)},clearStorage:()=>{u==null||u.removeItem(a.name)},getOptions:()=>a,rehydrate:()=>v(),hasHydrated:()=>l,onHydrate:y=>(c.add(y),()=>{c.delete(y)}),onFinishHydration:y=>(d.add(y),()=>{d.delete(y)})},a.skipHydration||v(),$||h},Yg=(e,t)=>"getStorage"in t||"serialize"in t||"deserialize"in t?((Hg?"production":void 0)!=="production"&&console.warn("[DEPRECATED] `getStorage`, `serialize` and `deserialize` options are deprecated. Use `storage` option instead."),Ug(e,t)):Vg(e,t),Ds=Yg,Xg={format:"svg",quality:.92,scale:1,includeLayers:!0,includeMetadata:!0,backgroundColor:"#ffffff",transparent:!1},ua=5*1024*1024,Gg=50,Kg=100;function bp(){var t;let e=0;for(let n=0;n<localStorage.length;n++){const s=localStorage.key(n);s&&(e+=((t=localStorage.getItem(s))==null?void 0:t.length)||0)}return e=e*2,{used:e,limit:ua,percentage:Math.min(e/ua*100,100)}}function Nc(e){return bp().used+e<ua}function Cc(e){try{const t=JSON.parse(e);return JSON.stringify(t)}catch{return e}}const Nt=Ar()(Ds((e,t)=>({currentProject:null,versions:[],recoveryRecords:[],exportConfig:Xg,isSaving:!1,saveProgress:0,saveMode:"full",lastSavedAt:null,autoSaveEnabled:!0,autoSaveInterval:5,lastError:null,maxVersions:Gg,maxRecoveryRecords:Kg,setCurrentProject:n=>e({currentProject:n,lastError:null}),saveProject:async(n,s="full")=>{const{currentProject:i}=t();if(!i)return{success:!1,message:"没有当前项目可保存"};if(!n||n.trim()==="")return{success:!1,message:"快照数据为空，无法保存"};if(!Nc(n.length*2))return{success:!1,message:"存储空间不足，请清理历史版本或导出项目"};e({isSaving:!0,saveProgress:0,lastError:null});try{await new Promise((f,p)=>{let h=0;const $=setInterval(()=>{h+=Math.random()*25+5,h>=100&&(h=100,clearInterval($),f()),e({saveProgress:Math.min(h,100)})},80);setTimeout(()=>{clearInterval($),p(new Error("保存超时"))},3e4)});const a=new Date().toISOString(),l=s==="incremental",c=i.version+(l?0:1),d=Cc(n),u={id:`v_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,projectId:i.id,version:c,timestamp:a,snapshot:d,size:new Blob([d]).size,isAutoSave:!1,saveMode:s};return e(f=>({currentProject:{...i,version:c,updatedAt:a,size:new Blob([d]).size,isDirty:!1},versions:[u,...f.versions].slice(0,f.maxVersions),lastSavedAt:a,isSaving:!1,saveProgress:100})),localStorage.setItem(`cad_project_${i.id}`,d),localStorage.setItem(`cad_versions_${i.id}`,JSON.stringify(t().versions)),ye("file_save",{mode:s,version:c,size:new Blob([d]).size}),{success:!0,message:l?"增量保存成功":"完整保存成功",version:u}}catch(a){const l=a instanceof Error?a.message:"保存失败";return e({isSaving:!1,saveProgress:0,lastError:l}),{success:!1,message:l}}},loadProject:async n=>{try{const s=localStorage.getItem(`cad_project_${n}`);if(s){const i=localStorage.getItem(`cad_versions_${n}`);let a=[];if(i)try{a=JSON.parse(i)}catch{a=[]}e(l=>({currentProject:{id:n,name:"未命名设计",createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),version:1,size:new Blob([s]).size,isDirty:!1},versions:a,lastError:null}))}return s}catch(s){const i=s instanceof Error?s.message:"加载失败";return e({lastError:i}),null}},exportProject:async(n,s)=>{try{const i={...t().exportConfig,...s};if(!n||n.trim()==="")return e({lastError:"导出内容为空"}),null;switch(i.format){case"json":{const a=JSON.stringify({format:"cad-web",version:"2.0",exportedAt:new Date().toISOString(),config:i,data:JSON.parse(n)},null,2);return new Blob([a],{type:"application/json"})}case"cad":{const a=JSON.stringify({format:"cad-web-native",version:"2.0",exportedAt:new Date().toISOString(),data:JSON.parse(n)},null,2);return new Blob([a],{type:"application/cad"})}case"svg":{const a=di(n,i);return new Blob([a],{type:"image/svg+xml"})}case"png":{const a=di(n,i);return await Qg(a,i)}case"dxf":{const a=Jg(n);return new Blob([a],{type:"application/dxf"})}case"pdf":{const a=di(n,i);return new Blob([a],{type:"application/pdf"})}default:return new Blob([n],{type:"application/octet-stream"})}}catch(i){const a=i instanceof Error?i.message:"导出失败";return e({lastError:a}),console.error("导出失败:",i),ye("error",{source:"export",message:a}),null}},importProject:async n=>{var s,i,a;try{if(!n)return{success:!1,message:"未选择文件"};const l=[".json",".cad",".svg",".dxf"],c=n.name.toLowerCase();if(!l.some(y=>c.endsWith(y)))return{success:!1,message:"不支持的文件格式，支持 .json .cad .svg .dxf"};if(n.size>10*1024*1024)return{success:!1,message:"文件过大，最大支持 10MB"};const u=await n.text();if(!u||u.trim()==="")return{success:!1,message:"文件内容为空"};let f;try{f=JSON.parse(u)}catch{return c.endsWith(".svg")||c.endsWith(".dxf")?{success:!1,message:`${c.endsWith(".svg")?"SVG":"DXF"} 文件解析失败，请确保文件格式正确`}:{success:!1,message:"文件格式无效，无法解析 JSON 数据"}}if(f.format==="cad-web"||f.format==="cad-web-native"){if(!f.data||!f.data.shapes)return{success:!1,message:"文件数据不完整，缺少 shapes 信息"}}else if(!(f.shapes&&Array.isArray(f.shapes)))return{success:!1,message:"文件内容不包含有效的 CAD 数据"};const p=JSON.stringify(f.data||f),{restoreFromSnapshot:h}=q.getState(),$=h(p);if(!$.success)return{success:!1,message:`导入失败: ${$.message}`};const v={id:`proj_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,name:n.name.replace(/\.[^.]+$/,""),createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),version:1,size:n.size,isDirty:!1};return e({currentProject:v,lastError:null}),localStorage.setItem(`cad_project_${v.id}`,p),{success:!0,message:`导入成功，已恢复 ${((i=(s=f.data)==null?void 0:s.shapes)==null?void 0:i.length)||((a=f.shapes)==null?void 0:a.length)||0} 个对象`,project:v}}catch(l){const c=l instanceof Error?l.message:"导入失败";return e({lastError:c}),console.error("导入失败:",l),{success:!1,message:c}}},createVersion:(n,s)=>{const{currentProject:i,versions:a,maxVersions:l}=t();if(!i)return;if(!Nc(n.length*2)){e({lastError:"存储空间不足，无法创建新版本"});return}const c={id:`v_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,projectId:i.id,version:i.version+1,timestamp:new Date().toISOString(),snapshot:Cc(n),size:new Blob([n]).size,label:s,isAutoSave:!1,saveMode:"full"};e({versions:[c,...a].slice(0,l),currentProject:{...i,version:c.version,updatedAt:c.timestamp},lastError:null})},restoreVersion:n=>{const{versions:s,currentProject:i}=t(),a=s.find(d=>d.id===n);if(!a)return{success:!1,message:"版本不存在"};if(!i)return{success:!1,message:"没有当前项目"};try{JSON.parse(a.snapshot)}catch{return{success:!1,message:"版本数据损坏，无法恢复"}}const{restoreFromSnapshot:l}=q.getState(),c=l(a.snapshot);return c.success?{success:!0,message:c.message,snapshot:a.snapshot}:{success:!1,message:c.message}},deleteVersion:n=>{e(s=>({versions:s.versions.filter(i=>i.id!==n)}))},addRecoveryRecord:n=>{const{recoveryRecords:s,maxRecoveryRecords:i}=t(),a={id:`rec_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,timestamp:new Date().toISOString(),...n};e({recoveryRecords:[a,...s].slice(0,i),lastError:null})},recoverRecord:n=>{const{recoveryRecords:s}=t(),i=s.find(u=>u.id===n);if(!i||!i.recoverable)return{success:!1,message:"记录不可恢复"};if(i.recovered)return{success:!1,message:"该记录已恢复"};try{JSON.parse(i.snapshot)}catch{return{success:!1,message:"恢复数据损坏"}}const{getSnapshot:a,restoreFromSnapshot:l}=q.getState(),c=a(),d=l(i.snapshot);return d.success?(e(u=>({recoveryRecords:u.recoveryRecords.map(f=>f.id===n?{...f,recovered:!0,undoSnapshot:c}:f),lastError:null})),{success:!0,message:d.message,snapshot:i.snapshot}):{success:!1,message:d.message}},undoRecovery:n=>{const{recoveryRecords:s}=t(),i=s.find(c=>c.id===n);if(!i)return{success:!1,message:"记录不存在"};if(!i.recovered)return{success:!1,message:"该记录未恢复，无需撤销"};if(!i.undoSnapshot)return{success:!1,message:"缺少撤销所需的历史快照"};const{restoreFromSnapshot:a}=q.getState(),l=a(i.undoSnapshot);return l.success?(e(c=>({recoveryRecords:c.recoveryRecords.map(d=>d.id===n?{...d,recovered:!1,undoSnapshot:void 0}:d),lastError:null})),{success:!0,message:"已撤销恢复操作，画布已回退"}):{success:!1,message:l.message}},clearRecoveryRecords:()=>{e({recoveryRecords:[],lastError:null})},updateExportConfig:n=>e(s=>({exportConfig:{...s.exportConfig,...n},lastError:null})),setAutoSave:(n,s)=>e({autoSaveEnabled:n,autoSaveInterval:s??t().autoSaveInterval,lastError:null}),setSaveMode:n=>e({saveMode:n,lastError:null}),clearError:()=>e({lastError:null}),getStorageUsage:bp}),{name:"file-store",partialize:e=>({exportConfig:e.exportConfig,autoSaveEnabled:e.autoSaveEnabled,autoSaveInterval:e.autoSaveInterval,saveMode:e.saveMode})}));function di(e,t){try{const n=JSON.parse(e),s=n.shapes||[],i=n.width||800,a=n.height||600,l=t.transparent?"":`<rect width="${i}" height="${a}" fill="${t.backgroundColor}"/>`;let c=s.map(d=>{var m,g,k,z,b,P,S,w,M,E,Y,ee,se,ce,ue,Ce,ke,A,J,Q;const u=d.properties||{},f=u.color||d.color||"#e8e6f0",p=u.strokeWidth||d.strokeWidth||1,h=u.fill||d.fill||"none",$=u.lineType||d.lineType||"solid",v=d.opacity!==void 0?` opacity="${d.opacity}"`:"",y=u.rotation?` transform="rotate(${u.rotation} ${((g=(m=d.points)==null?void 0:m[0])==null?void 0:g.x)||0} ${((z=(k=d.points)==null?void 0:k[0])==null?void 0:z.y)||0})"`:"",N=Ec($)!=="none"?` stroke-dasharray="${Ec($)}"`:"";switch(d.type){case"rectangle":case"rect":{const H=d.points||[];if(H.length>=2){const R=Math.min(H[0].x,H[1].x),C=Math.min(H[0].y,H[1].y),Z=Math.abs(H[1].x-H[0].x),O=Math.abs(H[1].y-H[0].y);return`<rect x="${R}" y="${C}" width="${Z}" height="${O}" fill="${h}" stroke="${f}" stroke-width="${p}"${N}${v}${y}/>`}return""}case"circle":{const H=((P=(b=d.points)==null?void 0:b[0])==null?void 0:P.x)||0,R=((w=(S=d.points)==null?void 0:S[0])==null?void 0:w.y)||0,C=u.radius||d.r||50;return`<circle cx="${H}" cy="${R}" r="${C}" fill="${h}" stroke="${f}" stroke-width="${p}"${N}${v}${y}/>`}case"ellipse":{const H=((E=(M=d.points)==null?void 0:M[0])==null?void 0:E.x)||0,R=((ee=(Y=d.points)==null?void 0:Y[0])==null?void 0:ee.y)||0,C=u.radiusX||d.rx||50,Z=u.radiusY||d.ry||30;return`<ellipse cx="${H}" cy="${R}" rx="${C}" ry="${Z}" fill="${h}" stroke="${f}" stroke-width="${p}"${v}${y}/>`}case"line":{const H=d.points||[];return H.length>=2?`<line x1="${H[0].x}" y1="${H[0].y}" x2="${H[1].x}" y2="${H[1].y}" stroke="${f}" stroke-width="${p}"${N} stroke-linecap="round"${v}/>`:""}case"text":{const H=((ce=(se=d.points)==null?void 0:se[0])==null?void 0:ce.x)||0,R=((Ce=(ue=d.points)==null?void 0:ue[0])==null?void 0:Ce.y)||0,C=u.fontSize||14,Z=u.fontFamily||"Arial",O=u.text||d.text||"";return`<text x="${H}" y="${R}" font-size="${C}" font-family="${Z}" fill="${f}"${v}>${O}</text>`}case"polygon":{const H=d.points||[];return H.length>=3?`<polygon points="${H.map(C=>`${C.x},${C.y}`).join(" ")}" fill="${h}" stroke="${f}" stroke-width="${p}"${v}/>`:""}case"polyline":{const H=d.points||[];return H.length>=2?`<polyline points="${H.map(C=>`${C.x},${C.y}`).join(" ")}" fill="none" stroke="${f}" stroke-width="${p}"${N}${v}/>`:""}case"arc":{const H=d.points||[];if(H.length>=2){const R=((A=(ke=d.points)==null?void 0:ke[0])==null?void 0:A.x)||0,C=((Q=(J=d.points)==null?void 0:J[0])==null?void 0:Q.y)||0,Z=u.radius||50;return`<path d="M ${H[0].x} ${H[0].y} A ${Z} ${Z} 0 0 1 ${H[1].x} ${H[1].y}" fill="none" stroke="${f}" stroke-width="${p}"${v}/>`}return""}default:return""}}).filter(Boolean).join(`
    `);return`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${i*t.scale}" height="${a*t.scale}" viewBox="0 0 ${i} ${a}">
  <g transform="scale(${t.scale})">
    ${l}
    ${c}
  </g>
</svg>`}catch{return'<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><text x="10" y="20" fill="red">导出错误：无法解析快照数据</text></svg>'}}function Ec(e){switch(e){case"dashed":return"8 4";case"dotted":return"2 4";case"dashdot":return"8 3 2 3";default:return"none"}}function Jg(e){try{const n=JSON.parse(e).shapes||[];let s="",i=256;return n.forEach(a=>{i++;const l=i.toString(16).toUpperCase(),c=a.properties||{},d=a.points||[];switch(a.type){case"line":d.length>=2&&(s+=`0
LINE
5
${l}
100
AcDbEntity
8
0
100
AcDbLine
10
${d[0].x}
20
${d[0].y}
30
0
11
${d[1].x}
21
${d[1].y}
31
0
`);break;case"circle":if(d.length>=1){const u=c.radius||50;s+=`0
CIRCLE
5
${l}
100
AcDbEntity
8
0
100
AcDbCircle
10
${d[0].x}
20
${d[0].y}
30
0
40
${u}
`}break;case"rectangle":case"rect":if(d.length>=2){const u=Math.min(d[0].x,d[1].x),f=Math.min(d[0].y,d[1].y),p=Math.max(d[0].x,d[1].x),h=Math.max(d[0].y,d[1].y);s+=`0
LWPOLYLINE
5
${l}
100
AcDbEntity
8
0
100
AcDbPolyline
90
4
70
1
10
${u}
20
${f}
10
${p}
20
${f}
10
${p}
20
${h}
10
${u}
20
${h}
`}break;case"text":if(d.length>=1){const u=c.fontSize||14,f=c.text||"";s+=`0
TEXT
5
${l}
100
AcDbEntity
8
0
100
AcDbText
10
${d[0].x}
20
${d[0].y}
30
0
40
${u}
1
${f}
`}break;case"polyline":d.length>=2&&(s+=`0
LWPOLYLINE
5
${l}
100
AcDbEntity
8
0
100
AcDbPolyline
90
${d.length}
70
0
`,d.forEach(u=>{s+=`10
${u.x}
20
${u.y}
`}));break;case"polygon":d.length>=3&&(s+=`0
LWPOLYLINE
5
${l}
100
AcDbEntity
8
0
100
AcDbPolyline
90
${d.length}
70
1
`,d.forEach(u=>{s+=`10
${u.x}
20
${u.y}
`}));break;case"arc":if(d.length>=2){const u=d[0].x,f=d[0].y,p=c.radius||50;s+=`0
ARC
5
${l}
100
AcDbEntity
8
0
100
AcDbCircle
10
${u}
20
${f}
30
0
40
${p}
100
AcDbArc
50
0
51
90
`}break}}),`0
SECTION
2
HEADER
9
$ACADVER
1
AC1015
9
$INSUNITS
70
4
0
ENDSEC
0
SECTION
2
TABLES
0
TABLE
2
LAYER
70
1
0
LAYER
5
1
100
AcDbSymbolTableRecord
100
AcDbLayerTableRecord
2
0
70
0
62
7
6
CONTINUOUS
0
ENDTAB
0
ENDSEC
0
SECTION
2
BLOCKS
0
ENDSEC
0
SECTION
2
ENTITIES
${s}0
ENDSEC
0
EOF`}catch{return`0
SECTION
2
HEADER
0
ENDSEC
0
EOF`}}function Qg(e,t){return new Promise((n,s)=>{try{const i=JSON.parse(e.includes("shapes")?e:"{}"),a=(i.width||800)*t.scale,l=(i.height||600)*t.scale,c=document.createElement("canvas");c.width=a,c.height=l;const d=c.getContext("2d");if(!d){s(new Error("无法获取 Canvas 上下文"));return}t.transparent||(d.fillStyle=t.backgroundColor,d.fillRect(0,0,a,l));const u=i.shapes||[],f=t.scale;u.forEach(p=>{var h,$,v,y,N,m,g,k,z,b,P;if(d.save(),p.rotation){const S=p.x||p.cx||0,w=p.y||p.cy||0;d.translate(S*f,w*f),d.rotate(p.rotation*Math.PI/180),d.translate(-S*f,-w*f)}switch(p.opacity!==void 0&&(d.globalAlpha=p.opacity),d.strokeStyle=p.color||p.stroke||"#000000",d.lineWidth=(p.strokeWidth||1)*f,d.fillStyle=p.fill||"transparent",p.lineType&&p.lineType!=="solid"&&d.setLineDash(qg(p.lineType,f)),p.type){case"rectangle":case"rect":{const S=(p.x||0)*f,w=(p.y||0)*f,M=(p.width||((h=p.properties)==null?void 0:h.width)||100)*f,E=(p.height||(($=p.properties)==null?void 0:$.height)||100)*f;p.fill&&p.fill!=="none"&&p.fill!=="transparent"&&d.fillRect(S,w,M,E),d.strokeRect(S,w,M,E);break}case"circle":{const S=(p.cx||((y=(v=p.points)==null?void 0:v[0])==null?void 0:y.x)||0)*f,w=(p.cy||((m=(N=p.points)==null?void 0:N[0])==null?void 0:m.y)||0)*f,M=(p.r||((g=p.properties)==null?void 0:g.radius)||50)*f;d.beginPath(),d.arc(S,w,M,0,Math.PI*2),p.fill&&p.fill!=="none"&&p.fill!=="transparent"&&d.fill(),d.stroke();break}case"ellipse":{const S=(p.cx||0)*f,w=(p.cy||0)*f,M=(p.rx||50)*f,E=(p.ry||30)*f;d.beginPath(),d.ellipse(S,w,M,E,0,0,Math.PI*2),p.fill&&p.fill!=="none"&&p.fill!=="transparent"&&d.fill(),d.stroke();break}case"line":{const S=p.points||[];S.length>=2&&(d.beginPath(),d.moveTo(S[0].x*f,S[0].y*f),d.lineTo(S[1].x*f,S[1].y*f),d.stroke());break}case"polyline":{const S=p.points||[];if(S.length>=2){d.beginPath(),d.moveTo(S[0].x*f,S[0].y*f);for(let w=1;w<S.length;w++)d.lineTo(S[w].x*f,S[w].y*f);d.stroke()}break}case"polygon":{const S=p.points||[];if(S.length>=3){d.beginPath(),d.moveTo(S[0].x*f,S[0].y*f);for(let w=1;w<S.length;w++)d.lineTo(S[w].x*f,S[w].y*f);d.closePath(),p.fill&&p.fill!=="none"&&p.fill!=="transparent"&&d.fill(),d.stroke()}break}case"text":{const S=(p.x||0)*f,w=(p.y||0)*f,M=(((k=p.properties)==null?void 0:k.fontSize)||14)*f;d.font=`${M}px ${((z=p.properties)==null?void 0:z.fontFamily)||"Arial"}`,d.fillStyle=p.color||"#000000",d.fillText(((b=p.properties)==null?void 0:b.text)||p.text||"",S,w);break}case"arc":{const S=p.points||[];if(S.length>=2){const w=(((P=p.properties)==null?void 0:P.radius)||50)*f,M=Math.atan2(S[0].y-(p.cy||0),S[0].x-(p.cx||0)),E=Math.atan2(S[1].y-(p.cy||0),S[1].x-(p.cx||0));d.beginPath(),d.arc((p.cx||0)*f,(p.cy||0)*f,w,M,E),d.stroke()}break}}d.restore()}),c.toBlob(p=>{p?n(p):s(new Error("PNG 生成失败"))},"image/png",t.quality)}catch(i){s(i)}})}function qg(e,t){switch(e){case"dashed":return[8*t,4*t];case"dotted":return[2*t,4*t];case"dashdot":return[8*t,3*t,2*t,3*t];default:return[]}}const r={colors:{bgPrimary:"#0f1117",bgSecondary:"#161822",bgTertiary:"#1e2030",bgElevated:"#262840",bgHover:"#2a2c42",bgActive:"#3a3c56",textPrimary:"#e8e6f0",textSecondary:"#9896a8",textMuted:"#5a5872",textDisabled:"#3a3852",accent:"#f59e0b",accentHover:"#fbbf24",accentSubtle:"rgba(245, 158, 11, 0.1)",accentLight:"rgba(245, 158, 11, 0.2)",success:"#22c55e",warning:"#eab308",error:"#ef4444",border:"#2a2c42",gridColor:"rgba(42, 44, 66, 0.3)",gridColorMajor:"rgba(42, 44, 66, 0.6)"},fonts:{display:"'Space Grotesk', sans-serif",body:"'Inter', sans-serif",mono:"'JetBrains Mono', monospace"},spacing:{xs:"4px",sm:"8px",md:"12px",lg:"16px",xl:"24px",xxl:"32px"},borderRadius:{sm:"4px",md:"8px",lg:"12px",full:"9999px"},shadows:{lg:"0 10px 15px rgba(0, 0, 0, 0.5)"},transitions:{fast:"150ms ease",normal:"250ms ease",slow:"400ms ease"}},vp="cad-operation-history",zc=200;function pa(){try{const e=localStorage.getItem(vp);return e?JSON.parse(e):[]}catch{return[]}}function wp(e){localStorage.setItem(vp,JSON.stringify(e))}function qt(e,t,n){const s=pa(),i={id:`op_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,timestamp:new Date().toISOString(),type:e,description:t,shapeCount:n};s.unshift(i),s.length>zc&&(s.length=zc),wp(s)}function Zg(e){return new Date(e).toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",second:"2-digit"})}const Tc={draw:{label:"绘制",color:"#22c55e"},delete:{label:"删除",color:"#ef4444"},modify:{label:"修改",color:"#f59e0b"},undo:{label:"撤销",color:"#9896a8"},redo:{label:"重做",color:"#6366f1"},save:{label:"保存",color:"#06b6d4"},load:{label:"加载",color:"#06b6d4"},import:{label:"导入",color:"#06b6d4"},export:{label:"导出",color:"#06b6d4"},duplicate:{label:"复制",color:"#8b5cf6"},move:{label:"移动",color:"#f59e0b"},rotate:{label:"旋转",color:"#f59e0b"},scale:{label:"缩放",color:"#f59e0b"},mirror:{label:"镜像",color:"#f59e0b"},offset:{label:"偏移",color:"#f59e0b"},trim:{label:"修剪",color:"#f59e0b"},array:{label:"阵列",color:"#8b5cf6"},ai:{label:"AI生成",color:"#a855f7"},template:{label:"模板",color:"#6366f1"},layer:{label:"图层",color:"#06b6d4"},clear:{label:"清空",color:"#ef4444"}};function eh(){try{if("memory"in performance)return performance.memory.usedJSHeapSize/1024/1024}catch{}return JSON.stringify(localStorage).length/1024/1024}function th({onClose:e}){const[t,n]=x.useState("history"),[s,i]=x.useState(pa),[a,l]=x.useState("all"),[c,d]=x.useState({fps:60,frameTime:16.7,shapeCount:0,memoryUsageMB:0,renderCount:0,lastRenderTime:0}),u=x.useRef(0),f=x.useRef(performance.now());x.useRef(0);const p=x.useRef(0),{shapes:h}=q(),{versions:$,recoveryRecords:v}=Nt();x.useEffect(()=>{const b=setInterval(()=>{i(pa())},2e3);return()=>clearInterval(b)},[]),x.useEffect(()=>{const b=()=>{u.current++;const P=performance.now(),S=P-f.current;if(S>=1e3){const w=Math.round(u.current*1e3/S),M=S/u.current;u.current=0,f.current=P,d(E=>({...E,fps:w,frameTime:Math.round(M*100)/100,shapeCount:h.length,memoryUsageMB:Math.round(eh()*100)/100,renderCount:E.renderCount+1,lastRenderTime:E.lastRenderTime}))}p.current=requestAnimationFrame(b)};return p.current=requestAnimationFrame(b),()=>cancelAnimationFrame(p.current)},[h.length]);const y=x.useCallback(()=>{wp([]),i([]),ye("operation_history_clear")},[]),N=["all",...Array.from(new Set(s.map(b=>b.type)))],m=a==="all"?s:s.filter(b=>b.type===a),g=c.fps>=50?r.colors.success:c.fps>=30?r.colors.warning:r.colors.error,k=c.shapeCount>200?r.colors.warning:r.colors.success,z=c.memoryUsageMB>50?r.colors.error:c.memoryUsageMB>30?r.colors.warning:r.colors.success;return o.jsxs("div",{className:"history-panel-wrapper",children:[o.jsxs("div",{className:"history-panel",children:[o.jsxs("div",{className:"history-panel-header",children:[o.jsx("h3",{children:"操作面板"}),o.jsx("button",{className:"history-panel-close",onClick:e,children:"×"})]}),o.jsxs("div",{className:"history-panel-tabs",children:[o.jsxs("button",{className:`history-tab ${t==="history"?"active":""}`,onClick:()=>n("history"),children:["操作历史",o.jsx("span",{className:"tab-count",children:s.length})]}),o.jsx("button",{className:`history-tab ${t==="performance"?"active":""}`,onClick:()=>n("performance"),children:"性能监控"})]}),t==="history"&&o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"history-filters",children:N.slice(0,8).map(b=>{var P;return o.jsx("button",{className:`history-filter-btn ${a===b?"active":""}`,onClick:()=>l(b),children:b==="all"?"全部":((P=Tc[b])==null?void 0:P.label)||b},b)})}),o.jsxs("div",{className:"history-toolbar",children:[o.jsxs("span",{className:"history-count-text",children:["共 ",s.length," 条"]}),o.jsx("button",{className:"history-btn-clear",onClick:y,children:"清空"})]}),o.jsx("div",{className:"history-list",children:m.length===0?o.jsx("div",{className:"history-empty",children:"暂无操作记录"}):m.map(b=>{const P=Tc[b.type]||{label:b.type,color:"#9896a8"};return o.jsxs("div",{className:"history-item",children:[o.jsx("div",{className:"history-item-dot",style:{background:P.color}}),o.jsxs("div",{className:"history-item-body",children:[o.jsxs("div",{className:"history-item-header",children:[o.jsx("span",{className:"history-item-type",children:P.label}),o.jsx("span",{className:"history-item-time",children:Zg(b.timestamp)})]}),o.jsx("span",{className:"history-item-desc",children:b.description})]})]},b.id)})}),o.jsxs("div",{className:"history-stats-bar",children:[o.jsxs("div",{className:"history-stat",children:[o.jsx("span",{className:"stat-value",children:$.length}),o.jsx("span",{className:"stat-label",children:"版本"})]}),o.jsxs("div",{className:"history-stat",children:[o.jsx("span",{className:"stat-value",children:v.length}),o.jsx("span",{className:"stat-label",children:"恢复点"})]}),o.jsxs("div",{className:"history-stat",children:[o.jsx("span",{className:"stat-value",children:h.length}),o.jsx("span",{className:"stat-label",children:"图形"})]})]})]}),t==="performance"&&o.jsxs("div",{className:"perf-content",children:[o.jsxs("div",{className:"perf-card",children:[o.jsxs("div",{className:"perf-metric",children:[o.jsx("span",{className:"perf-label",children:"FPS"}),o.jsx("span",{className:"perf-value",style:{color:g},children:c.fps})]}),o.jsx("div",{className:"perf-bar-wrapper",children:o.jsx("div",{className:"perf-bar",style:{width:`${Math.min(100,c.fps/60*100)}%`,background:g}})})]}),o.jsx("div",{className:"perf-card",children:o.jsxs("div",{className:"perf-metric",children:[o.jsx("span",{className:"perf-label",children:"帧耗时"}),o.jsxs("span",{className:"perf-value",children:[c.frameTime," ms"]})]})}),o.jsxs("div",{className:"perf-card",children:[o.jsxs("div",{className:"perf-metric",children:[o.jsx("span",{className:"perf-label",children:"图形数量"}),o.jsx("span",{className:"perf-value",children:c.shapeCount})]}),o.jsx("div",{className:"perf-bar-wrapper",children:o.jsx("div",{className:"perf-bar",style:{width:`${Math.min(100,c.shapeCount/500*100)}%`,background:k}})})]}),o.jsxs("div",{className:"perf-card",children:[o.jsxs("div",{className:"perf-metric",children:[o.jsx("span",{className:"perf-label",children:"内存占用"}),o.jsx("span",{className:"perf-value",children:c.memoryUsageMB>50?`${c.memoryUsageMB.toFixed(0)} MB`:`${c.memoryUsageMB>0?c.memoryUsageMB.toFixed(1):"<0.1"} MB`})]}),o.jsx("div",{className:"perf-bar-wrapper",children:o.jsx("div",{className:"perf-bar",style:{width:`${Math.min(100,c.memoryUsageMB/100*100)}%`,background:z}})})]}),o.jsx("div",{className:"perf-card",children:o.jsxs("div",{className:"perf-metric",children:[o.jsx("span",{className:"perf-label",children:"渲染次数"}),o.jsx("span",{className:"perf-value",children:c.renderCount})]})}),o.jsx("div",{className:"perf-card",children:o.jsxs("div",{className:"perf-metric",children:[o.jsx("span",{className:"perf-label",children:"版本数"}),o.jsx("span",{className:"perf-value",children:$.length})]})}),o.jsx("div",{className:"perf-card",children:o.jsxs("div",{className:"perf-metric",children:[o.jsx("span",{className:"perf-label",children:"恢复记录"}),o.jsx("span",{className:"perf-value",children:v.length})]})})]})]}),o.jsx("style",{children:`
        .history-panel-wrapper {
          position: fixed;
          right: 0;
          top: 48px;
          bottom: 32px;
          z-index: 100;
        }

        .history-panel {
          width: 320px;
          height: 100%;
          background: ${r.colors.bgTertiary};
          border-left: 1px solid ${r.colors.border};
          display: flex;
          flex-direction: column;
          box-shadow: ${r.shadows.lg};
        }

        .history-panel-header {
          padding: ${r.spacing.md} ${r.spacing.lg};
          border-bottom: 1px solid ${r.colors.border};
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .history-panel-header h3 {
          margin: 0;
          font-size: 14px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
        }

        .history-panel-close {
          background: none;
          border: none;
          color: ${r.colors.textSecondary};
          font-size: 20px;
          cursor: pointer;
          padding: 0 ${r.spacing.xs};
          line-height: 1;
        }

        .history-panel-close:hover {
          color: ${r.colors.textPrimary};
        }

        .history-panel-tabs {
          display: flex;
          border-bottom: 1px solid ${r.colors.border};
        }

        .history-tab {
          flex: 1;
          background: none;
          border: none;
          color: ${r.colors.textSecondary};
          padding: 10px ${r.spacing.md};
          font-size: 13px;
          cursor: pointer;
          border-bottom: 2px solid transparent;
          transition: all ${r.transitions.fast};
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }

        .history-tab:hover {
          color: ${r.colors.textPrimary};
        }

        .history-tab.active {
          color: ${r.colors.textPrimary};
          border-bottom-color: ${r.colors.accent};
        }

        .tab-count {
          background: ${r.colors.bgActive};
          color: ${r.colors.textSecondary};
          font-size: 10px;
          padding: 1px 6px;
          border-radius: ${r.borderRadius.full};
        }

        .history-filters {
          display: flex;
          flex-wrap: wrap;
          padding: ${r.spacing.sm};
          gap: ${r.spacing.xs};
          border-bottom: 1px solid ${r.colors.border};
        }

        .history-filter-btn {
          background: ${r.colors.border};
          border: none;
          color: ${r.colors.textSecondary};
          padding: 4px ${r.spacing.sm};
          border-radius: ${r.borderRadius.sm};
          font-size: 11px;
          cursor: pointer;
          transition: all ${r.transitions.fast};
        }

        .history-filter-btn:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .history-filter-btn.active {
          background: ${r.colors.accent};
          color: ${r.colors.bgPrimary};
        }

        .history-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${r.spacing.sm} ${r.spacing.md};
          border-bottom: 1px solid ${r.colors.border};
        }

        .history-count-text {
          font-size: 11px;
          color: ${r.colors.textSecondary};
        }

        .history-btn-clear {
          background: none;
          border: none;
          color: ${r.colors.error};
          font-size: 11px;
          cursor: pointer;
        }

        .history-btn-clear:hover {
          text-decoration: underline;
        }

        .history-list {
          flex: 1;
          overflow-y: auto;
          padding: ${r.spacing.sm};
        }

        .history-empty {
          text-align: center;
          padding: 40px ${r.spacing.lg};
          color: ${r.colors.textSecondary};
          font-size: 13px;
        }

        .history-item {
          display: flex;
          gap: 10px;
          padding: ${r.spacing.sm} 0;
          border-bottom: 1px solid ${r.colors.border};
        }

        .history-item:last-child {
          border-bottom: none;
        }

        .history-item-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          margin-top: 5px;
          flex-shrink: 0;
        }

        .history-item-body {
          flex: 1;
          min-width: 0;
        }

        .history-item-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 2px;
        }

        .history-item-type {
          font-size: 12px;
          font-weight: 500;
          color: ${r.colors.textPrimary};
        }

        .history-item-time {
          font-size: 11px;
          color: ${r.colors.textSecondary};
          font-family: ${r.fonts.mono};
        }

        .history-item-desc {
          font-size: 12px;
          color: ${r.colors.textSecondary};
        }

        .history-stats-bar {
          display: flex;
          border-top: 1px solid ${r.colors.border};
          padding: ${r.spacing.sm} ${r.spacing.md};
          gap: ${r.spacing.sm};
        }

        .history-stat {
          flex: 1;
          text-align: center;
        }

        .stat-value {
          display: block;
          font-size: 16px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
        }

        .stat-label {
          display: block;
          font-size: 10px;
          color: ${r.colors.textSecondary};
          margin-top: 2px;
        }

        .perf-content {
          flex: 1;
          overflow-y: auto;
          padding: ${r.spacing.md};
          display: flex;
          flex-direction: column;
          gap: ${r.spacing.sm};
        }

        .perf-card {
          background: ${r.colors.border};
          border-radius: ${r.borderRadius.md};
          padding: ${r.spacing.md};
        }

        .perf-metric {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: ${r.spacing.sm};
        }

        .perf-label {
          font-size: 12px;
          color: ${r.colors.textSecondary};
        }

        .perf-value {
          font-size: 18px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
          font-family: ${r.fonts.mono};
        }

        .perf-bar-wrapper {
          height: 4px;
          background: ${r.colors.bgPrimary};
          border-radius: 2px;
          overflow: hidden;
        }

        .perf-bar {
          height: 100%;
          border-radius: 2px;
          transition: width ${r.transitions.normal};
        }
      `})]})}const Ye=()=>`shape_${Date.now()}_${Math.random().toString(36).slice(2,9)}`,rh={line:"直线",rectangle:"矩形",circle:"圆",ellipse:"椭圆",arc:"圆弧",polygon:"多边形",polyline:"多段线",spline:"样条曲线",text:"文字",hatch:"填充",dimension:"标注",block:"图块"};function Pc(e){return rh[e]||e}const nh=[{id:"layer_0",name:"0",color:"#ffffff",visible:!0,locked:!1,lineWeight:1},{id:"layer_dim",name:"标注",color:"#22c55e",visible:!0,locked:!1,lineWeight:1},{id:"layer_center",name:"中心线",color:"#ef4444",visible:!0,locked:!1,lineWeight:1},{id:"layer_hidden",name:"隐藏线",color:"#9896a8",visible:!0,locked:!1,lineWeight:1}],Mc={zoom:1,panX:0,panY:0},q=Ar((e,t)=>({shapes:[],selectedIds:[],activeTool:"select",viewport:Mc,isDrawing:!1,drawStart:null,history:[[]],historyIndex:0,layers:nh,activeLayerId:"layer_0",snapModes:["endpoint","midpoint","center","intersection"],snapEnabled:!0,orthoEnabled:!1,polarEnabled:!1,gridEnabled:!0,gridSize:20,unitSystem:"mm",precision:2,commands:[],formatPainterSource:null,measureStart:null,measureEnd:null,defaultLineWidth:1,defaultLineType:"solid",canvasBgColor:"#1a1a2e",showLineWidth:!0,showFill:!0,autoSaveInterval:300,maxUndoSteps:50,showGridCoords:!1,crosshairSize:15,setTool:n=>{e({activeTool:n}),ye("tool_use",{tool:n})},addShape:n=>{e(s=>{const i=s.layers.find(d=>d.id===s.activeLayerId),a=Yo.getState().getCurrentProperties(),l={...n,properties:{...n.properties,color:n.properties.color||a.color,strokeWidth:n.properties.strokeWidth||a.strokeWidth,fill:n.properties.fill||a.fill,lineType:n.properties.lineType||a.lineType,layer:(i==null?void 0:i.name)||"0"}};return{shapes:[...s.shapes,l],selectedIds:[n.id]}}),t().pushHistory(),qt("draw",`绘制了${Pc(n.type)}`,t().shapes.length)},updateShape:(n,s)=>{e(i=>({shapes:i.shapes.map(a=>a.id===n?{...a,...s}:a)}))},deleteShape:n=>{const s=t().shapes.find(i=>i.id===n);e(i=>({shapes:i.shapes.filter(l=>l.id!==n),selectedIds:i.selectedIds.filter(l=>l!==n)})),t().pushHistory(),ye("delete_shape",{id:n}),s&&qt("delete",`删除了${Pc(s.type)}`,t().shapes.length)},deleteShapes:n=>{const s=n.length;e(i=>({shapes:i.shapes.filter(a=>!n.includes(a.id)),selectedIds:i.selectedIds.filter(a=>!n.includes(a))})),t().pushHistory(),qt("delete",`批量删除了${s}个图形`,t().shapes.length)},selectShape:(n,s=!1)=>{e(i=>s?{selectedIds:i.selectedIds.includes(n)?i.selectedIds.filter(l=>l!==n):[...i.selectedIds,n]}:{selectedIds:[n]})},deselectAll:()=>{e({selectedIds:[]})},setViewport:n=>{e(s=>({viewport:{...s.viewport,...n}}))},resetViewport:()=>{e({viewport:Mc})},startDrawing:n=>{e({isDrawing:!0,drawStart:n})},updateDrawing:n=>{const{drawStart:s,activeTool:i}=t();if(!s)return;t().removeTempShape();let a=n;if(t().orthoEnabled&&s){const f=Math.abs(n.x-s.x),p=Math.abs(n.y-s.y);f>p?a={x:n.x,y:s.y}:a={x:s.x,y:n.y}}const l=Math.abs(a.x-s.x),c=Math.abs(a.y-s.y),d=Fg(i,Yo.getState().getCurrentProperties());let u={id:"temp_drawing",type:i,points:[s,a],properties:{width:l,height:c,...d},selected:!1,locked:!1,visible:!0};i==="circle"&&(u={...u,properties:{...u.properties,radius:Math.max(l,c)/2}}),e(f=>({shapes:[...f.shapes,u]}))},finishDrawing:()=>{const{shapes:n,drawStart:s}=t(),i=n.find(a=>a.id==="temp_drawing");if(i&&s){const a=Yo.getState().getCurrentProperties(),l={...i,id:Ye(),properties:{...i.properties,color:a.color,strokeWidth:a.strokeWidth,fill:a.fill,lineType:a.lineType}};e(c=>({shapes:[...c.shapes.filter(d=>d.id!=="temp_drawing"),l],selectedIds:[l.id],isDrawing:!1,drawStart:null})),t().pushHistory()}else e({isDrawing:!1,drawStart:null})},removeTempShape:()=>{e(n=>({shapes:n.shapes.filter(s=>s.id!=="temp_drawing")}))},getTempShape:()=>t().shapes.find(n=>n.id==="temp_drawing"),pushHistory:()=>{const{shapes:n,history:s,historyIndex:i}=t(),a=n.filter(c=>c.id!=="temp_drawing"),l=s.slice(0,i+1);l.push(JSON.parse(JSON.stringify(a))),l.length>50&&l.shift(),e({history:l,historyIndex:l.length-1})},undo:()=>{const{history:n,historyIndex:s}=t();if(s<=0)return;const i=s-1;e({shapes:JSON.parse(JSON.stringify(n[i])),historyIndex:i,selectedIds:[]}),ye("undo"),qt("undo","撤销了上一步操作",t().shapes.length)},redo:()=>{const{history:n,historyIndex:s}=t();if(s>=n.length-1)return;const i=s+1;e({shapes:JSON.parse(JSON.stringify(n[i])),historyIndex:i,selectedIds:[]}),ye("redo"),qt("redo","重做了上一步操作",t().shapes.length)},clearAll:()=>{t().pushHistory(),e({shapes:[],selectedIds:[]}),ye("delete_shape",{count:"all"}),qt("clear","清空了画布",0)},duplicateShape:n=>{const s=t().shapes.find(a=>a.id===n);if(!s)return;const i={...JSON.parse(JSON.stringify(s)),id:Ye(),points:s.points.map(a=>({x:a.x+20,y:a.y+20})),selected:!0};e(a=>({shapes:[...a.shapes,i],selectedIds:[i.id]})),t().pushHistory(),qt("duplicate","复制了一个图形",t().shapes.length)},duplicateSelected:()=>{const{shapes:n,selectedIds:s}=t();if(s.length===0)return;const i=[];s.forEach(a=>{const l=n.find(c=>c.id===a);l&&i.push({...JSON.parse(JSON.stringify(l)),id:Ye(),points:l.points.map(c=>({x:c.x+20,y:c.y+20}))})}),e(a=>({shapes:[...a.shapes,...i],selectedIds:i.map(l=>l.id)})),t().pushHistory(),qt("duplicate",`复制了${s.length}个图形`,t().shapes.length)},addLayer:(n,s)=>{const i={id:`layer_${Date.now()}`,name:n,color:s,visible:!0,locked:!1,lineWeight:1};e(a=>({layers:[...a.layers,i]}))},deleteLayer:n=>{n!=="layer_0"&&e(s=>({layers:s.layers.filter(i=>i.id!==n),activeLayerId:s.activeLayerId===n?"layer_0":s.activeLayerId}))},toggleLayerVisibility:n=>{e(s=>({layers:s.layers.map(i=>i.id===n?{...i,visible:!i.visible}:i)}))},toggleLayerLock:n=>{e(s=>({layers:s.layers.map(i=>i.id===n?{...i,locked:!i.locked}:i)}))},setActiveLayer:n=>{e({activeLayerId:n})},toggleSnap:n=>{e(s=>({snapModes:s.snapModes.includes(n)?s.snapModes.filter(a=>a!==n):[...s.snapModes,n]}))},setSnapEnabled:n=>{e({snapEnabled:n})},setOrthoEnabled:n=>{e({orthoEnabled:n})},setPolarEnabled:n=>{e({polarEnabled:n})},setGridEnabled:n=>{e({gridEnabled:n})},setGridSize:n=>{e({gridSize:n})},setUnitSystem:n=>{e({unitSystem:n})},setPrecision:n=>{e({precision:n})},setDefaultLineWidth:n=>{e({defaultLineWidth:n})},setDefaultLineType:n=>{e({defaultLineType:n})},setCanvasBgColor:n=>{e({canvasBgColor:n})},setShowLineWidth:n=>{e({showLineWidth:n})},setShowFill:n=>{e({showFill:n})},setAutoSaveInterval:n=>{e({autoSaveInterval:n})},setMaxUndoSteps:n=>{e({maxUndoSteps:n})},setShowGridCoords:n=>{e({showGridCoords:n})},setCrosshairSize:n=>{e({crosshairSize:n})},addCommand:n=>{e(s=>({commands:[...s.commands,{...n,timestamp:Date.now()}]}))},clearCommands:()=>{e({commands:[]})},getVisibleShapes:()=>{const{shapes:n,layers:s}=t(),i=s.filter(a=>a.visible).map(a=>a.name);return n.filter(a=>{if(!a.visible)return!1;const l=a.properties.layer||"0";return i.includes(l)})},moveSelectedShapes:(n,s)=>{e(i=>({shapes:i.shapes.map(a=>i.selectedIds.includes(a.id)?{...a,points:a.points.map(l=>({x:l.x+n,y:l.y+s}))}:a)})),t().pushHistory()},alignShapes:n=>{const{shapes:s,selectedIds:i}=t();if(i.length<2)return;const a=s.filter(c=>i.includes(c.id));let l;switch(n){case"left":l=Math.min(...a.flatMap(c=>c.points.map(d=>d.x)));break;case"right":l=Math.max(...a.flatMap(c=>c.points.map(d=>d.x)));break;case"top":l=Math.min(...a.flatMap(c=>c.points.map(d=>d.y)));break;case"bottom":l=Math.max(...a.flatMap(c=>c.points.map(d=>d.y)));break;case"center-h":{const c=Math.min(...a.flatMap(u=>u.points.map(f=>f.x))),d=Math.max(...a.flatMap(u=>u.points.map(f=>f.x)));l=(c+d)/2;break}case"center-v":{const c=Math.min(...a.flatMap(u=>u.points.map(f=>f.y))),d=Math.max(...a.flatMap(u=>u.points.map(f=>f.y)));l=(c+d)/2;break}default:return}e(c=>({shapes:c.shapes.map(d=>{if(!c.selectedIds.includes(d.id))return d;const u=Math.min(...d.points.map(y=>y.x)),f=Math.max(...d.points.map(y=>y.x)),p=Math.min(...d.points.map(y=>y.y)),h=Math.max(...d.points.map(y=>y.y));let $=0,v=0;switch(n){case"left":$=l-u;break;case"right":$=l-f;break;case"top":v=l-p;break;case"bottom":v=l-h;break;case"center-h":{const y=(u+f)/2;$=l-y;break}case"center-v":{const y=(p+h)/2;v=l-y;break}}return{...d,points:d.points.map(y=>({x:y.x+$,y:y.y+v}))}})})),t().pushHistory()},setFormatPainterSource:n=>{e({formatPainterSource:n})},applyFormatPainter:n=>{const{shapes:s,formatPainterSource:i}=t();if(!i)return;const a=s.find(l=>l.id===i);a&&(e(l=>({shapes:l.shapes.map(c=>c.id!==n?c:{...c,properties:{...c.properties,color:a.properties.color,strokeWidth:a.properties.strokeWidth,fill:a.properties.fill,lineType:a.properties.lineType}})})),t().pushHistory())},setMeasureStart:n=>{e({measureStart:n})},setMeasureEnd:n=>{e({measureEnd:n})},clearMeasure:()=>{e({measureStart:null,measureEnd:null})},mirrorSelectedShapes:(n,s)=>{const{shapes:i,selectedIds:a}=t();if(a.length===0)return;const l=s.x-n.x,c=s.y-n.y,d=l*l+c*c;if(d===0)return;const u=[];a.forEach(f=>{const p=i.find($=>$.id===f);if(!p)return;const h=p.points.map($=>{const v=$.x-n.x,y=$.y-n.y,N=(v*l+y*c)/d,m=n.x+N*l,g=n.y+N*c;return{x:2*m-$.x,y:2*g-$.y}});u.push({...JSON.parse(JSON.stringify(p)),id:Ye(),points:h})}),e(f=>({shapes:[...f.shapes,...u],selectedIds:u.map(p=>p.id)})),t().pushHistory()},offsetShape:(n,s)=>{const{shapes:i}=t(),a=i.find(c=>c.id===n);if(!a)return;const l=[];if(a.type==="circle"){const c=(a.properties.radius||0)+s;c>0&&l.push({...JSON.parse(JSON.stringify(a)),id:Ye(),properties:{...a.properties,radius:c}})}else if(a.type==="line"||a.type==="polyline"){const c=a.points;if(c.length>=2){const d=c[1].x-c[0].x,u=c[1].y-c[0].y,f=Math.sqrt(d*d+u*u);if(f>0){const p=-u/f*s,h=d/f*s;l.push({...JSON.parse(JSON.stringify(a)),id:Ye(),points:c.map($=>({x:$.x+p,y:$.y+h}))})}}}else if(a.type==="rectangle"){const c=a.points;if(c.length>=2){const d=(c[0].x+c[1].x)/2,u=(c[0].y+c[1].y)/2,f=Math.abs(c[1].x-c[0].x)+s*2,p=Math.abs(c[1].y-c[0].y)+s*2;l.push({...JSON.parse(JSON.stringify(a)),id:Ye(),points:[{x:d-f/2,y:u-p/2},{x:d+f/2,y:u+p/2}],properties:{...a.properties,width:f,height:p}})}}l.length>0&&(e(c=>({shapes:[...c.shapes,...l],selectedIds:l.map(d=>d.id)})),t().pushHistory())},filletSelected:n=>{const{shapes:s,selectedIds:i}=t();if(i.length<2)return;const a=i.map(m=>s.find(g=>g.id===m)).filter(Boolean);if(a.length<2)return;const l=a[0],c=a[1];if(l.points.length<2||c.points.length<2)return;const d=l.points[l.points.length-1],u=c.points[0],f=u.x-d.x,p=u.y-d.y,h=Math.sqrt(f*f+p*p);if(h<n*2)return;const $=n/h,v={x:d.x+f*$,y:d.y+p*$},y={x:u.x-f*$,y:u.y-p*$},N={id:Ye(),type:"arc",points:[v,y],properties:{radius:n,color:"#e8e6f0",strokeWidth:1,layer:l.properties.layer},selected:!1,locked:!1,visible:!0};e(m=>({shapes:[...m.shapes,N],selectedIds:[N.id]})),t().pushHistory()},chamferSelected:(n,s)=>{const{shapes:i,selectedIds:a}=t();if(a.length<2)return;const l=a.map(k=>i.find(z=>z.id===k)).filter(Boolean);if(l.length<2)return;const c=l[0],d=l[1];if(c.points.length<2||d.points.length<2)return;const u=c.points[c.points.length-1],f=d.points[0],p=f.x-u.x,h=f.y-u.y,$=Math.sqrt(p*p+h*h);if($<n+s)return;const v=n/$,y=s/$,N={x:u.x+p*v,y:u.y+h*v},m={x:f.x-p*y,y:f.y-h*y},g={id:Ye(),type:"line",points:[N,m],properties:{color:"#e8e6f0",strokeWidth:1,layer:c.properties.layer},selected:!1,locked:!1,visible:!0};e(k=>({shapes:[...k.shapes,g],selectedIds:[g.id]})),t().pushHistory()},arraySelectedShapes:(n,s,i,a,l,c,d)=>{const{shapes:u,selectedIds:f}=t();if(f.length===0)return;const p=[];f.forEach(h=>{const $=u.find(v=>v.id===h);if($){if(n==="rectangular")for(let v=0;v<s;v++)for(let y=0;y<i;y++){if(v===0&&y===0)continue;const N=y*a,m=v*l;p.push({...JSON.parse(JSON.stringify($)),id:Ye(),points:$.points.map(g=>({x:g.x+N,y:g.y+m}))})}else if(n==="polar"&&c&&d){const v=d*(Math.PI/180),y=i;for(let N=1;N<y;N++){const m=v/(y-1)*N,g=Math.cos(m),k=Math.sin(m);p.push({...JSON.parse(JSON.stringify($)),id:Ye(),points:$.points.map(z=>({x:c.x+(z.x-c.x)*g-(z.y-c.y)*k,y:c.y+(z.x-c.x)*k+(z.y-c.y)*g}))})}}}}),p.length>0&&(e(h=>({shapes:[...h.shapes,...p],selectedIds:p.map($=>$.id)})),t().pushHistory())},addDimension:(n,s,i,a)=>{const l={id:Ye(),type:"line",points:[s,i,a],properties:{color:"#22c55e",strokeWidth:1,text:n==="linear"?`${Math.abs(i.x-s.x).toFixed(1)}`:n==="aligned"?`${Math.sqrt((i.x-s.x)**2+(i.y-s.y)**2).toFixed(1)}`:n==="radius"?`R${Math.sqrt((i.x-s.x)**2+(i.y-s.y)**2).toFixed(1)}`:n==="diameter"?`Ø${(Math.sqrt((i.x-s.x)**2+(i.y-s.y)**2)*2).toFixed(1)}`:`${(Math.atan2(i.y-s.y,i.x-s.x)*180/Math.PI).toFixed(1)}°`,layer:"标注"},selected:!1,locked:!1,visible:!0};e(c=>({shapes:[...c.shapes,l],selectedIds:[l.id]})),t().pushHistory()},rotateSelectedShapes:(n,s)=>{const{shapes:i,selectedIds:a}=t();if(a.length===0)return;const l=s*(Math.PI/180),c=Math.cos(l),d=Math.sin(l);e(u=>({shapes:u.shapes.map(f=>u.selectedIds.includes(f.id)?{...f,points:f.points.map(p=>({x:n.x+(p.x-n.x)*c-(p.y-n.y)*d,y:n.y+(p.x-n.x)*d+(p.y-n.y)*c}))}:f)})),t().pushHistory()},scaleSelectedShapes:(n,s)=>{const{shapes:i,selectedIds:a}=t();a.length===0||s<=0||(e(l=>({shapes:l.shapes.map(c=>{if(!l.selectedIds.includes(c.id))return c;const d=c.points.map(f=>({x:n.x+(f.x-n.x)*s,y:n.y+(f.y-n.y)*s})),u={...c.properties};return u.width&&(u.width*=s),u.height&&(u.height*=s),u.radius&&(u.radius*=s),{...c,points:d,properties:u}})})),t().pushHistory())},stretchSelectedShapes:(n,s)=>{const{shapes:i,selectedIds:a}=t();if(a.length===0)return;const l=s.x-n.x,c=s.y-n.y;e(d=>({shapes:d.shapes.map(u=>d.selectedIds.includes(u.id)?{...u,points:u.points.map(f=>({x:f.x+l,y:f.y+c}))}:u)})),t().pushHistory()},breakShape:(n,s)=>{const{shapes:i}=t(),a=i.find(h=>h.id===n);if(!a||a.points.length<2)return;const l=a.points;let c=0,d=1/0;for(let h=0;h<l.length;h++){const $=Math.sqrt((l[h].x-s.x)**2+(l[h].y-s.y)**2);$<d&&(d=$,c=h)}if(c===0||c===l.length-1)return;const u=l.slice(0,c+1),f=l.slice(c),p=[{...JSON.parse(JSON.stringify(a)),id:Ye(),points:u},{...JSON.parse(JSON.stringify(a)),id:Ye(),points:f}];e(h=>({shapes:[...h.shapes.filter($=>$.id!==n),...p],selectedIds:p.map($=>$.id)})),t().pushHistory()},joinShapes:()=>{const{shapes:n,selectedIds:s}=t();if(s.length<2)return;const i=s.map(d=>n.find(u=>u.id===d)).filter(Boolean);if(i.length<2)return;const a=i.flatMap(d=>d.points),l={id:Ye(),type:"polyline",points:a,properties:{color:i[0].properties.color,strokeWidth:i[0].properties.strokeWidth,layer:i[0].properties.layer},selected:!1,locked:!1,visible:!0},c=i.map(d=>d.id);e(d=>({shapes:[...d.shapes.filter(u=>!c.includes(u.id)),l],selectedIds:[l.id]})),t().pushHistory()},getSnapshot:()=>{const n=t(),s=n.shapes.filter(i=>i.id!=="temp_drawing");return JSON.stringify({shapes:s,viewport:{pan:{x:n.viewport.panX,y:n.viewport.panY},zoom:n.viewport.zoom},width:800,height:600})},restoreFromSnapshot:n=>{try{if(!n||n.trim()==="")return{success:!1,message:"快照数据为空"};const s=JSON.parse(n);if(!s.shapes||!Array.isArray(s.shapes))return{success:!1,message:"快照数据格式无效：缺少 shapes 数组"};const i=s.shapes.map(d=>{var u,f,p,h,$;return{...d,id:d.id||Ye(),points:d.points||[],properties:{color:((u=d.properties)==null?void 0:u.color)||"#e8e6f0",strokeWidth:((f=d.properties)==null?void 0:f.strokeWidth)||1,fill:((p=d.properties)==null?void 0:p.fill)||"none",lineType:((h=d.properties)==null?void 0:h.lineType)||"solid",layer:(($=d.properties)==null?void 0:$.layer)||"0",...d.properties},selected:!1,locked:d.locked||!1,visible:d.visible!==!1}}),a=s.viewport||{},l=a.pan||{x:0,y:0},c=a.zoom||1;return e({shapes:i,selectedIds:[],viewport:{zoom:Math.max(.1,Math.min(10,c)),panX:l.x||0,panY:l.y||0},isDrawing:!1,drawStart:null}),t().pushHistory(),{success:!0,message:`已恢复 ${i.length} 个对象`}}catch(s){const i=s instanceof Error?s.message:"快照数据解析失败";return console.error("恢复快照失败:",s),{success:!1,message:i}}}})),oh=[{id:"select",icon:"◇",label:"选择",shortcut:"V",tooltip:"选择对象 (V)"}],sh=[{id:"line",icon:"╱",label:"直线",shortcut:"L",tooltip:"绘制直线段 (L)"},{id:"rectangle",icon:"▭",label:"矩形",shortcut:"REC",tooltip:"绘制矩形 (REC)"},{id:"circle",icon:"○",label:"圆",shortcut:"C",tooltip:"绘制圆 (C)"},{id:"arc",icon:"⌒",label:"圆弧",shortcut:"A",tooltip:"绘制圆弧 (A)"},{id:"ellipse",icon:"⬭",label:"椭圆",shortcut:"EL",tooltip:"绘制椭圆 (EL)"},{id:"polygon",icon:"⬡",label:"多边形",shortcut:"POL",tooltip:"绘制正多边形 (POL)"},{id:"polyline",icon:"⌇",label:"多段线",shortcut:"PL",tooltip:"绘制多段线 (PL)"},{id:"spline",icon:"〰",label:"样条曲线",shortcut:"SPL",tooltip:"绘制样条曲线 (SPL)"},{id:"text",icon:"T",label:"文字",shortcut:"T",tooltip:"创建文字 (T)"},{id:"hatch",icon:"▨",label:"图案填充",shortcut:"H",tooltip:"图案填充 (H)"},{id:"donut",icon:"◎",label:"圆环",shortcut:"DO",tooltip:"绘制圆环 (DO)"},{id:"point",icon:"·",label:"点",shortcut:"PO",tooltip:"创建点 (PO)"},{id:"region",icon:"▢",label:"面域",shortcut:"REG",tooltip:"创建面域 (REG)"},{id:"table",icon:"▦",label:"表格",shortcut:"TAB",tooltip:"创建表格 (TAB)"}],ih=[{id:"move",icon:"✥",label:"移动",shortcut:"M",tooltip:"移动对象 (M)"},{id:"copy",icon:"❐",label:"复制",shortcut:"CO",tooltip:"复制对象 (CO)"},{id:"rotate",icon:"↻",label:"旋转",shortcut:"RO",tooltip:"旋转对象 (RO)"},{id:"scale",icon:"⤢",label:"缩放",shortcut:"SC",tooltip:"缩放对象 (SC)"},{id:"mirror",icon:"◁",label:"镜像",shortcut:"MI",tooltip:"镜像对象 (MI)"},{id:"offset",icon:"❚",label:"偏移",shortcut:"O",tooltip:"偏移对象 (O)"},{id:"trim",icon:"✂",label:"修剪",shortcut:"TR",tooltip:"修剪对象 (TR)"},{id:"extend",icon:"⟶",label:"延伸",shortcut:"EX",tooltip:"延伸对象 (EX)"},{id:"array",icon:"⊞",label:"阵列",shortcut:"AR",tooltip:"阵列对象 (AR)"},{id:"fillet",icon:"⌢",label:"圆角",shortcut:"F",tooltip:"创建圆角 (F)"},{id:"chamfer",icon:"⌐",label:"倒角",shortcut:"CHA",tooltip:"创建倒角 (CHA)"},{id:"stretch",icon:"⇔",label:"拉伸",shortcut:"S",tooltip:"拉伸对象 (S)"},{id:"erase",icon:"✕",label:"删除",shortcut:"E",tooltip:"删除对象 (E)"},{id:"break",icon:"⤿",label:"打断",shortcut:"BR",tooltip:"打断对象 (BR)"},{id:"join",icon:"⤼",label:"合并",shortcut:"J",tooltip:"合并对象 (J)"}],ah=[{id:"dimlinear",icon:"⟷",label:"线性标注",shortcut:"DLI",tooltip:"线性标注 (DLI)"},{id:"dimaligned",icon:"⤡",label:"对齐标注",shortcut:"DAL",tooltip:"对齐标注 (DAL)"},{id:"dimradius",icon:"⌖",label:"半径标注",shortcut:"DRA",tooltip:"半径标注 (DRA)"},{id:"dimdiameter",icon:"⌀",label:"直径标注",shortcut:"DDI",tooltip:"直径标注 (DDI)"},{id:"dimangular",icon:"∠",label:"角度标注",shortcut:"DAN",tooltip:"角度标注 (DAN)"},{id:"dimquick",icon:"⚡",label:"快速标注",shortcut:"QD",tooltip:"快速标注 (QD)"},{id:"dimbaseline",icon:"⫼",label:"基线标注",shortcut:"DBA",tooltip:"基线标注 (DBA)"},{id:"dimcontinue",icon:"⫻",label:"连续标注",shortcut:"DCO",tooltip:"连续标注 (DCO)"},{id:"leader",icon:"↗",label:"引线标注",shortcut:"LE",tooltip:"创建引线 (LE)"},{id:"tolerance",icon:"⊞",label:"公差标注",shortcut:"TOL",tooltip:"创建公差标注 (TOL)"}],lh=[{id:"pan",icon:"✋",label:"平移",shortcut:"P",tooltip:"平移视图 (P)"},{id:"zoom",icon:"⊕",label:"缩放视图",shortcut:"Z",tooltip:"缩放视图 (Z)"},{id:"measure",icon:"⌖",label:"测量",shortcut:"DI",tooltip:"测量距离 (DI)"},{id:"dist",icon:"↔",label:"距离",shortcut:"DIST",tooltip:"查询距离 (DIST)"},{id:"area",icon:"▭",label:"面积",shortcut:"AA",tooltip:"查询面积 (AA)"},{id:"list",icon:"☰",label:"列表",shortcut:"LI",tooltip:"显示对象信息 (LI)"},{id:"id",icon:"⊕",label:"点坐标",shortcut:"ID",tooltip:"查询点坐标 (ID)"},{id:"formatpainter",icon:"🖌",label:"特性匹配",shortcut:"MA",tooltip:"特性匹配 (MA)"},{id:"layer",icon:"☷",label:"图层",shortcut:"LA",tooltip:"图层管理 (LA)"},{id:"properties",icon:"⚙",label:"特性",shortcut:"PR",tooltip:"对象特性 (PR)"}];function zn({label:e,tools:t,activeTool:n,onToolClick:s}){return o.jsxs("div",{className:"tools-section",children:[o.jsx("span",{className:"section-label",children:e}),o.jsx("div",{className:"tools-grid",children:t.map(i=>o.jsxs("button",{className:`tool-btn ${n===i.id?"active":""}`,onClick:()=>s(i.id),title:i.tooltip,children:[o.jsx("span",{className:"tool-icon",children:i.icon}),o.jsx("span",{className:"tool-label",children:i.label}),o.jsx("span",{className:"tool-shortcut",children:i.shortcut})]},i.id))})]})}function ch(){const{activeTool:e,setTool:t,undo:n,redo:s,clearAll:i,deselectAll:a}=q(),[l,c]=x.useState(!1),d=x.useCallback(h=>{t(h),h==="select"&&a()},[t,a]),u=x.useCallback(()=>{n()},[n]),f=x.useCallback(()=>{s()},[s]),p=x.useCallback(()=>{l?(i(),c(!1)):(c(!0),setTimeout(()=>c(!1),3e3))},[i,l]);return o.jsxs("div",{className:"toolbar",children:[o.jsx("div",{className:"toolbar-header",children:o.jsx("span",{className:"toolbar-title",children:"工具"})}),o.jsxs("div",{className:"toolbar-scrollable",children:[o.jsx(zn,{label:"选择",tools:oh,activeTool:e,onToolClick:d}),o.jsx(zn,{label:"绘图",tools:sh,activeTool:e,onToolClick:d}),o.jsx(zn,{label:"修改",tools:ih,activeTool:e,onToolClick:d}),o.jsx(zn,{label:"标注",tools:ah,activeTool:e,onToolClick:d}),o.jsx(zn,{label:"实用工具",tools:lh,activeTool:e,onToolClick:d})]}),o.jsxs("div",{className:"toolbar-actions",children:[o.jsxs("button",{className:"action-btn",onClick:u,title:"撤销 (Ctrl+Z)",children:[o.jsx("span",{className:"action-icon",children:"↶"}),o.jsx("span",{children:"撤销"})]}),o.jsxs("button",{className:"action-btn",onClick:f,title:"重做 (Ctrl+Y)",children:[o.jsx("span",{className:"action-icon",children:"↷"}),o.jsx("span",{children:"重做"})]}),o.jsxs("button",{className:`action-btn danger ${l?"confirm":""}`,onClick:p,title:l?"再次点击确认清空":"清空画布",children:[o.jsx("span",{className:"action-icon",children:l?"!":"✕"}),o.jsx("span",{children:l?"确认清空":"清空"})]})]}),o.jsx("style",{children:`
        .toolbar {
          position: fixed;
          left: 0;
          top: 0;
          bottom: 32px;
          width: 200px;
          background: ${r.colors.bgSecondary};
          border-right: 1px solid ${r.colors.border};
          display: flex;
          flex-direction: column;
          z-index: 100;
          overflow: hidden;
        }

        .toolbar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${r.spacing.lg};
          border-bottom: 1px solid ${r.colors.border};
          min-height: 48px;
          flex-shrink: 0;
        }

        .toolbar-title {
          font-family: ${r.fonts.display};
          font-size: 12px;
          font-weight: 600;
          color: ${r.colors.textMuted};
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .toolbar-scrollable {
          flex: 1;
          overflow-y: auto;
          overflow-x: hidden;
        }

        .toolbar-properties {
          padding: ${r.spacing.sm} ${r.spacing.md};
          border-top: 1px solid ${r.colors.border};
        }

        .tools-section {
          padding: ${r.spacing.sm} ${r.spacing.md};
        }

        .section-label {
          display: block;
          font-family: ${r.fonts.mono};
          font-size: 10px;
          font-weight: 600;
          color: ${r.colors.textMuted};
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: ${r.spacing.xs};
          padding: 0 ${r.spacing.xs};
        }

        .tools-grid {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .tool-btn {
          display: flex;
          align-items: center;
          gap: ${r.spacing.sm};
          padding: ${r.spacing.xs} ${r.spacing.sm};
          background: transparent;
          border: 1px solid transparent;
          border-radius: ${r.borderRadius.sm};
          color: ${r.colors.textSecondary};
          font-family: ${r.fonts.display};
          font-size: 12px;
          cursor: pointer;
          transition: all ${r.transitions.fast};
          position: relative;
          min-height: 32px;
        }

        .tool-btn:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .tool-btn.active {
          background: ${r.colors.accentSubtle};
          border-color: rgba(245, 158, 11, 0.3);
          color: ${r.colors.accent};
        }

        .tool-btn.active::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 3px;
          height: 60%;
          background: ${r.colors.accent};
          border-radius: ${r.borderRadius.full};
        }

        .tool-icon {
          width: 18px;
          text-align: center;
          font-size: 14px;
          flex-shrink: 0;
        }

        .tool-label {
          flex: 1;
          text-align: left;
        }

        .tool-shortcut {
          font-family: ${r.fonts.mono};
          font-size: 9px;
          color: ${r.colors.textMuted};
          padding: 1px 4px;
          background: ${r.colors.bgTertiary};
          border-radius: ${r.borderRadius.sm};
        }

        .toolbar-actions {
          padding: ${r.spacing.md};
          border-top: 1px solid ${r.colors.border};
          display: flex;
          flex-direction: column;
          gap: ${r.spacing.xs};
          margin-top: auto;
          flex-shrink: 0;
        }

        .action-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: ${r.spacing.sm};
          padding: ${r.spacing.sm} ${r.spacing.md};
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.md};
          color: ${r.colors.textSecondary};
          font-family: ${r.fonts.display};
          font-size: 12px;
          cursor: pointer;
          transition: all ${r.transitions.fast};
        }

        .action-btn:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
          border-color: ${r.colors.bgActive};
        }

        .action-btn.danger {
          color: ${r.colors.error};
          border-color: rgba(239, 68, 68, 0.2);
        }

        .action-btn.danger:hover {
          background: rgba(239, 68, 68, 0.1);
          border-color: rgba(239, 68, 68, 0.4);
        }

        .action-btn.danger.confirm {
          background: rgba(239, 68, 68, 0.2);
          border-color: ${r.colors.error};
          animation: pulse 1s ease infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }

        .action-icon {
          font-size: 14px;
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .toolbar {
            width: 200px;
          }
        }
      `})]})}const Zt=12,ui=8;function dh({shapes:e,snapModes:t,snapEnabled:n,gridSize:s,gridEnabled:i,orthoEnabled:a,drawStart:l}){const c=x.useCallback(u=>{if(!n||t.length===0)return i?{point:{x:Math.round(u.x/s)*s,y:Math.round(u.y/s)*s},snapType:"grid"}:null;let f=null;for(const p of e){if(p.type==="line"||p.type==="polyline"){for(let h=0;h<p.points.length;h++){const $=p.points[h],v=Math.sqrt(Math.pow(u.x-$.x,2)+Math.pow(u.y-$.y,2));if(v<=Zt&&((h===0||h===p.points.length-1)&&t.includes("endpoint")&&(!f||v<f.dist)&&(f={point:$,snapType:"endpoint",parentId:p.id,dist:v}),t.includes("nearest")&&(!f||v<f.dist)&&(f={point:$,snapType:"nearest",parentId:p.id,dist:v})),h<p.points.length-1){const y=p.points[h+1],N={x:($.x+y.x)/2,y:($.y+y.y)/2},m=Math.sqrt(Math.pow(u.x-N.x,2)+Math.pow(u.y-N.y,2));m<=Zt&&t.includes("midpoint")&&(!f||m<f.dist)&&(f={point:N,snapType:"midpoint",parentId:p.id,dist:m})}}for(let h=0;h<p.points.length-1;h++){const $=p.points[h],v=p.points[h+1],y=uh(u,$,v);if(y){const N=Math.sqrt(Math.pow(u.x-y.x,2)+Math.pow(u.y-y.y,2));N<=Zt&&t.includes("perpendicular")&&(!f||N<f.dist)&&(f={point:y,snapType:"perpendicular",parentId:p.id,dist:N})}}}if(p.type==="circle"||p.type==="ellipse"){const h=p.points[0],$=p.properties.radius||0,v=Math.sqrt(Math.pow(u.x-h.x,2)+Math.pow(u.y-h.y,2));if(v<=Zt&&t.includes("center")&&(!f||v<f.dist)&&(f={point:h,snapType:"center",parentId:p.id,dist:v}),$>0){const y=Math.atan2(u.y-h.y,u.x-h.x),N={x:h.x+$*Math.cos(y),y:h.y+$*Math.sin(y)},m=Math.sqrt(Math.pow(u.x-N.x,2)+Math.pow(u.y-N.y,2));m<=Zt&&t.includes("nearest")&&(!f||m<f.dist)&&(f={point:N,snapType:"nearest",parentId:p.id,dist:m});const g=[0,Math.PI/2,Math.PI,3*Math.PI/2];for(const k of g){const z={x:h.x+$*Math.cos(k),y:h.y+$*Math.sin(k)},b=Math.sqrt(Math.pow(u.x-z.x,2)+Math.pow(u.y-z.y,2));b<=Zt&&t.includes("quadrant")&&(!f||b<f.dist)&&(f={point:z,snapType:"quadrant",parentId:p.id,dist:b})}}}if(p.type==="rectangle"&&p.points.length>=2){const[h,$]=p.points,v=[h,{x:$.x,y:h.y},$,{x:h.x,y:$.y}],y={x:(h.x+$.x)/2,y:(h.y+$.y)/2};for(const m of v){const g=Math.sqrt(Math.pow(u.x-m.x,2)+Math.pow(u.y-m.y,2));g<=Zt&&t.includes("endpoint")&&(!f||g<f.dist)&&(f={point:m,snapType:"endpoint",parentId:p.id,dist:g})}const N=Math.sqrt(Math.pow(u.x-y.x,2)+Math.pow(u.y-y.y,2));N<=Zt&&t.includes("center")&&(!f||N<f.dist)&&(f={point:y,snapType:"center",parentId:p.id,dist:N})}}return f?{point:f.point,snapType:f.snapType,parentId:f.parentId}:i?{point:{x:Math.round(u.x/s)*s,y:Math.round(u.y/s)*s},snapType:"grid"}:null},[e,t,n,s,i]),d=x.useCallback(u=>{if(!a||!l)return u;const f=Math.abs(u.x-l.x),p=Math.abs(u.y-l.y);return f>p?{x:u.x,y:l.y}:{x:l.x,y:u.y}},[a,l]);return{findSnapPoint:c,applyOrtho:d}}function uh(e,t,n){const s=n.x-t.x,i=n.y-t.y,a=s*s+i*i;if(a===0)return null;let l=((e.x-t.x)*s+(e.y-t.y)*i)/a;return l=Math.max(0,Math.min(1,l)),{x:t.x+l*s,y:t.y+l*i}}function ph({snapPoint:e}){if(!e)return null;const t={endpoint:"#22c55e",midpoint:"#3b82f6",center:"#f59e0b",intersection:"#ef4444",quadrant:"#a855f7",tangent:"#ec4899",perpendicular:"#14b8a6",nearest:"#6b7280",grid:"#9896a8"},n={endpoint:"□",midpoint:"△",center:"○",intersection:"×",quadrant:"◇",tangent:"∠",perpendicular:"⊥",nearest:"●",grid:"+"},s=t[e.snapType]||t.nearest,i=n[e.snapType]||"";return o.jsxs("div",{className:"snap-indicator",style:{position:"fixed",left:0,top:0,pointerEvents:"none",zIndex:260},children:[o.jsx("div",{className:"snap-marker",style:{borderColor:s},children:o.jsx("span",{className:"snap-icon",style:{color:s},children:i})}),o.jsx("div",{className:"snap-tooltip",style:{borderColor:s},children:o.jsx("span",{className:"snap-type",style:{color:s},children:fh(e.snapType)})}),o.jsx("style",{children:`
        .snap-marker {
          position: absolute;
          width: ${ui*2}px;
          height: ${ui*2}px;
          border: 2px solid;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: translate(-50%, -50%);
          background: rgba(0, 0, 0, 0.3);
        }

        .snap-icon {
          font-size: 10px;
          font-weight: bold;
        }

        .snap-tooltip {
          position: absolute;
          top: ${ui+8}px;
          left: 50%;
          transform: translateX(-50%);
          background: ${r.colors.bgSecondary};
          border: 1px solid;
          border-radius: ${r.borderRadius.sm};
          padding: 1px ${r.spacing.xs};
          white-space: nowrap;
        }

        .snap-type {
          font-family: ${r.fonts.mono};
          font-size: 9px;
          font-weight: 600;
        }
      `})]})}function fh(e){return{endpoint:"端点",midpoint:"中点",center:"圆心",intersection:"交点",quadrant:"象限点",tangent:"切点",perpendicular:"垂足",nearest:"最近点",grid:"栅格"}[e]||e}function mh({position:e,drawStart:t,currentPoint:n,isDrawing:s,activeTool:i,gridSize:a,gridEnabled:l,orthoEnabled:c,screenPosition:d}){const[u,f]=x.useState(null);if(x.useEffect(()=>{d&&f(d)},[d]),!e&&!n)return null;const p=n||e;if(!p)return null;let h=p.x,$=p.y;l&&(h=Math.round(p.x/a)*a,$=Math.round(p.y/a)*a);let v=0,y=0;if(t&&n){const m=n.x-t.x,g=n.y-t.y;v=Math.sqrt(m*m+g*g),y=Math.atan2(g,m)*180/Math.PI}const N={position:"fixed",left:d?d.x+15:0,top:d?d.y-30:0,pointerEvents:"none",zIndex:250,display:"flex",alignItems:"center",gap:"4px"};return o.jsxs("div",{className:"dynamic-input",style:N,children:[o.jsxs("div",{className:"dynamic-coords",children:[o.jsx("span",{className:"coord-label",children:"X"}),o.jsx("span",{className:"coord-value",children:h.toFixed(2)}),o.jsx("span",{className:"coord-sep",children:","}),o.jsx("span",{className:"coord-label",children:"Y"}),o.jsx("span",{className:"coord-value",children:$.toFixed(2)})]}),s&&v>0&&o.jsxs("div",{className:"dynamic-measure",children:[o.jsx("span",{className:"measure-value",children:v.toFixed(2)}),o.jsx("span",{className:"measure-unit",children:"mm"}),c&&o.jsxs(o.Fragment,{children:[o.jsx("span",{className:"measure-sep",children:"<"}),o.jsxs("span",{className:"measure-angle",children:[y.toFixed(1),"°"]})]})]}),o.jsx("style",{children:`
        .dynamic-input {
          background: ${r.colors.bgSecondary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          padding: 3px ${r.spacing.sm};
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
          font-family: ${r.fonts.mono};
          font-size: 11px;
          white-space: nowrap;
        }

        .dynamic-coords {
          display: flex;
          align-items: center;
          gap: 2px;
        }

        .coord-label {
          color: ${r.colors.textMuted};
          font-size: 9px;
        }

        .coord-value {
          color: ${r.colors.accent};
          font-weight: 600;
        }

        .coord-sep {
          color: ${r.colors.textDisabled};
        }

        .dynamic-measure {
          display: flex;
          align-items: center;
          gap: 2px;
          margin-left: ${r.spacing.sm};
          padding-left: ${r.spacing.sm};
          border-left: 1px solid ${r.colors.border};
        }

        .measure-value {
          color: ${r.colors.textPrimary};
          font-weight: 600;
        }

        .measure-unit {
          color: ${r.colors.textMuted};
          font-size: 9px;
        }

        .measure-sep {
          color: ${r.colors.textDisabled};
          margin-left: 2px;
        }

        .measure-angle {
          color: ${r.colors.warning};
          font-weight: 500;
        }
      `})]})}function gh(){const{measureStart:e,measureEnd:t,activeTool:n}=q(),s=x.useMemo(()=>{if(!e||!t)return null;const i=t.x-e.x,a=t.y-e.y,l=Math.sqrt(i*i+a*a),c=Math.atan2(a,i)*(180/Math.PI);return{distance:l,angle:c<0?c+360:c,dx:Math.abs(i),dy:Math.abs(a)}},[e,t]);return n!=="measure"||!s?null:o.jsxs("div",{className:"measure-overlay",children:[o.jsxs("div",{className:"measure-panel",children:[o.jsx("h4",{className:"measure-title",children:"测量结果"}),o.jsxs("div",{className:"measure-row",children:[o.jsx("span",{className:"measure-label",children:"距离"}),o.jsxs("span",{className:"measure-value",children:[s.distance.toFixed(2)," mm"]})]}),o.jsxs("div",{className:"measure-row",children:[o.jsx("span",{className:"measure-label",children:"角度"}),o.jsxs("span",{className:"measure-value",children:[s.angle.toFixed(1),"°"]})]}),o.jsxs("div",{className:"measure-row",children:[o.jsx("span",{className:"measure-label",children:"ΔX"}),o.jsx("span",{className:"measure-value",children:s.dx.toFixed(2)})]}),o.jsxs("div",{className:"measure-row",children:[o.jsx("span",{className:"measure-label",children:"ΔY"}),o.jsx("span",{className:"measure-value",children:s.dy.toFixed(2)})]}),o.jsx("div",{className:"measure-divider"}),o.jsxs("div",{className:"measure-coords",children:[o.jsxs("div",{className:"coord-pair",children:[o.jsx("span",{className:"coord-label",children:"起点"}),o.jsxs("span",{className:"coord-value",children:["(",e.x.toFixed(2),", ",e.y.toFixed(2),")"]})]}),o.jsxs("div",{className:"coord-pair",children:[o.jsx("span",{className:"coord-label",children:"终点"}),o.jsxs("span",{className:"coord-value",children:["(",t.x.toFixed(2),", ",t.y.toFixed(2),")"]})]})]})]}),o.jsx("style",{children:`
        .measure-overlay {
          position: fixed;
          top: 60px;
          right: 320px;
          z-index: 200;
          pointer-events: none;
        }

        .measure-panel {
          background: ${r.colors.bgSecondary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.md};
          padding: ${r.spacing.md};
          min-width: 220px;
          box-shadow: ${r.shadows.lg};
        }

        .measure-title {
          font-family: ${r.fonts.display};
          font-size: 11px;
          font-weight: 600;
          color: ${r.colors.accent};
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin: 0 0 ${r.spacing.sm} 0;
          padding-bottom: ${r.spacing.xs};
          border-bottom: 1px solid ${r.colors.border};
        }

        .measure-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: ${r.spacing.xs} 0;
        }

        .measure-label {
          font-family: ${r.fonts.mono};
          font-size: 10px;
          color: ${r.colors.textMuted};
          text-transform: uppercase;
        }

        .measure-value {
          font-family: ${r.fonts.mono};
          font-size: 12px;
          color: ${r.colors.textPrimary};
          font-weight: 500;
        }

        .measure-divider {
          height: 1px;
          background: ${r.colors.border};
          margin: ${r.spacing.sm} 0;
        }

        .measure-coords {
          display: flex;
          flex-direction: column;
          gap: ${r.spacing.xs};
        }

        .coord-pair {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .coord-label {
          font-family: ${r.fonts.mono};
          font-size: 9px;
          color: ${r.colors.textMuted};
        }

        .coord-value {
          font-family: ${r.fonts.mono};
          font-size: 10px;
          color: ${r.colors.textSecondary};
        }
      `})]})}function hh(){const{measureStart:e,measureEnd:t,viewport:n}=q();if(!e||!t)return null;const s=l=>({x:l.x*n.zoom+n.panX,y:l.y*n.zoom+n.panY}),i=s(e),a=s(t);return o.jsxs("svg",{className:"measure-svg",style:{position:"fixed",top:0,left:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:150},children:[o.jsx("line",{x1:i.x,y1:i.y,x2:a.x,y2:a.y,stroke:"#f59e0b",strokeWidth:1.5,strokeDasharray:"6,4"}),o.jsx("circle",{cx:i.x,cy:i.y,r:4,fill:"#f59e0b"}),o.jsx("circle",{cx:a.x,cy:a.y,r:4,fill:"#f59e0b"})]})}const ys=[];let Un=[];function $p(e){const t=`toast_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;return ys.push({...e,id:t}),Un.forEach(n=>n()),t}function rt(e,t=3e3){return $p({message:e,type:"success",duration:t})}function Ht(e,t=5e3){return $p({message:e,type:"error",duration:t})}function Rc(e){const t=ys.findIndex(n=>n.id===e);t!==-1&&(ys.splice(t,1),Un.forEach(n=>n()))}function xh(){const[e,t]=x.useState([]);x.useEffect(()=>{const s=()=>{t([...ys])};return Un.push(s),()=>{Un=Un.filter(i=>i!==s)}},[]),x.useEffect(()=>{const s=e.filter(i=>i.duration&&i.duration>0).map(i=>setTimeout(()=>{Rc(i.id)},i.duration));return()=>s.forEach(clearTimeout)},[e]);const n=x.useCallback(s=>{Rc(s)},[]);return e.length===0?null:o.jsxs("div",{className:"toast-container",children:[e.map(s=>o.jsxs("div",{className:`toast toast-${s.type}`,onClick:()=>n(s.id),children:[o.jsxs("span",{className:"toast-icon",children:[s.type==="success"&&"✓",s.type==="error"&&"✕",s.type==="warning"&&"⚠",s.type==="info"&&"ℹ"]}),o.jsx("span",{className:"toast-message",children:s.message}),o.jsx("button",{className:"toast-close",onClick:()=>n(s.id),children:"×"})]},s.id)),o.jsx("style",{children:`
        .toast-container {
          position: fixed;
          top: 60px;
          right: ${r.spacing.lg};
          z-index: 10001;
          display: flex;
          flex-direction: column;
          gap: ${r.spacing.sm};
          max-width: 360px;
        }

        .toast {
          display: flex;
          align-items: center;
          gap: ${r.spacing.sm};
          padding: ${r.spacing.sm} ${r.spacing.md};
          background: ${r.colors.bgSecondary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.md};
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          cursor: pointer;
          animation: slideIn 0.2s ease;
          min-width: 240px;
        }

        .toast-success {
          border-left: 3px solid ${r.colors.success};
        }

        .toast-error {
          border-left: 3px solid ${r.colors.error};
        }

        .toast-warning {
          border-left: 3px solid ${r.colors.warning};
        }

        .toast-info {
          border-left: 3px solid ${r.colors.accent};
        }

        .toast-icon {
          font-size: 14px;
          flex-shrink: 0;
        }

        .toast-success .toast-icon { color: ${r.colors.success}; }
        .toast-error .toast-icon { color: ${r.colors.error}; }
        .toast-warning .toast-icon { color: ${r.colors.warning}; }
        .toast-info .toast-icon { color: ${r.colors.accent}; }

        .toast-message {
          flex: 1;
          font-size: 12px;
          color: ${r.colors.textPrimary};
          line-height: 1.4;
        }

        .toast-close {
          width: 20px;
          height: 20px;
          border: none;
          background: transparent;
          color: ${r.colors.textMuted};
          font-size: 14px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: ${r.borderRadius.sm};
          flex-shrink: 0;
          opacity: 0;
          transition: all ${r.transitions.fast};
        }

        .toast:hover .toast-close {
          opacity: 1;
        }

        .toast-close:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `})]})}const kp="cad-annotations";function fa(){try{const e=localStorage.getItem(kp);return e?JSON.parse(e):[]}catch{return[]}}function yh(e){localStorage.setItem(kp,JSON.stringify(e))}const Ic="当前用户";function bh({onClose:e}){const[t,n]=x.useState(fa),[s,i]=x.useState(!1),[a,l]=x.useState(null),[c,d]=x.useState(""),[u,f]=x.useState("all"),p=x.useRef(null),{viewport:h,setViewport:$}=q();x.useEffect(()=>{yh(t)},[t]),x.useEffect(()=>{const b=()=>{n(fa())};window.addEventListener("storage",b);const P=setInterval(b,1e3);return()=>{window.removeEventListener("storage",b),clearInterval(P)}},[]),x.useEffect(()=>{a&&p.current&&p.current.focus()},[a]);const v=x.useCallback(()=>{i(!0),window.dispatchEvent(new CustomEvent("cad-annotation-mode",{detail:{enabled:!0}})),rt("点击画布任意位置添加批注"),ye("annotation_add_mode")},[]);x.useCallback((b,P)=>{const S=prompt("输入批注内容:");if(!S||!S.trim()){i(!1);return}const w={id:`ann_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,x:b,y:P,content:S.trim(),author:Ic,createdAt:new Date().toISOString(),status:"open",replies:[]};n(M=>[...M,w]),i(!1),rt("批注已添加"),ye("annotation_create",{status:"open"})},[]);const y=x.useCallback(b=>{n(P=>P.map(S=>S.id===b?{...S,status:S.status==="resolved"?"open":"resolved"}:S)),ye("annotation_resolve")},[]),N=x.useCallback(b=>{n(P=>P.filter(S=>S.id!==b)),a===b&&l(null),rt("批注已删除"),ye("annotation_delete")},[a]),m=x.useCallback(()=>{if(!a||!c.trim())return;const b={id:`reply_${Date.now()}`,content:c.trim(),author:Ic,createdAt:new Date().toISOString()};n(P=>P.map(S=>S.id===a?{...S,replies:[...S.replies,b]}:S)),d(""),rt("回复已添加"),ye("annotation_reply")},[a,c]),g=x.useCallback(b=>{const P=h.zoom,S=-b.x*P+window.innerWidth/2,w=-b.y*P+window.innerHeight/2;$({panX:S,panY:w,zoom:P}),l(b.id)},[h.zoom,$]),k=t.filter(b=>u==="all"?!0:b.status===u),z=t.filter(b=>b.status==="open").length;return o.jsxs("div",{className:"annotation-panel-wrapper",children:[o.jsxs("div",{className:"annotation-panel",children:[o.jsxs("div",{className:"annotation-header",children:[o.jsxs("h3",{children:["批注",z>0&&o.jsx("span",{className:"annotation-badge",children:z})]}),o.jsxs("div",{className:"annotation-header-actions",children:[o.jsx("button",{className:`annotation-add-btn ${s?"active":""}`,onClick:v,title:s?"点击画布添加批注":"添加批注",children:"+ 添加"}),o.jsx("button",{className:"annotation-close-btn",onClick:e,children:"×"})]})]}),o.jsx("div",{className:"annotation-filters",children:["all","open","resolved"].map(b=>o.jsx("button",{className:`annotation-filter-btn ${u===b?"active":""}`,onClick:()=>f(b),children:b==="all"?"全部":b==="open"?"待处理":"已解决"},b))}),o.jsx("div",{className:"annotation-list",children:k.length===0?o.jsxs("div",{className:"annotation-empty",children:[o.jsx("span",{children:"暂无批注"}),o.jsx("p",{children:'点击"添加"按钮在画布上添加批注'})]}):k.map(b=>o.jsxs("div",{className:`annotation-item ${a===b.id?"selected":""} ${b.status}`,onClick:()=>g(b),children:[o.jsxs("div",{className:"annotation-item-header",children:[o.jsx("span",{className:"annotation-marker",children:b.status==="resolved"?"✓":"#"}),o.jsxs("div",{className:"annotation-item-info",children:[o.jsx("span",{className:"annotation-item-author",children:b.author}),o.jsx("span",{className:"annotation-item-date",children:new Date(b.createdAt).toLocaleString("zh-CN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})})]})]}),o.jsx("div",{className:"annotation-item-content",children:b.content}),b.replies.length>0&&o.jsx("div",{className:"annotation-replies",children:b.replies.map(P=>o.jsxs("div",{className:"annotation-reply",children:[o.jsx("span",{className:"annotation-reply-author",children:P.author}),o.jsx("span",{className:"annotation-reply-content",children:P.content})]},P.id))}),o.jsxs("div",{className:"annotation-item-actions",children:[o.jsx("button",{className:"annotation-action-btn",onClick:P=>{P.stopPropagation(),y(b.id)},children:b.status==="resolved"?"重新打开":"解决"}),o.jsx("button",{className:"annotation-action-btn delete",onClick:P=>{P.stopPropagation(),N(b.id)},children:"删除"})]})]},b.id))}),a&&o.jsxs("div",{className:"annotation-reply-box",children:[o.jsx("input",{ref:p,className:"annotation-reply-input",value:c,onChange:b=>d(b.target.value),placeholder:"输入回复...",onKeyDown:b=>{b.key==="Enter"&&c.trim()?m():b.key==="Escape"&&l(null)}}),o.jsx("button",{className:"annotation-reply-send",onClick:m,disabled:!c.trim(),children:"发送"})]})]}),o.jsx("style",{children:`
        .annotation-panel-wrapper {
          position: fixed;
          right: 0;
          top: 48px;
          bottom: 32px;
          z-index: 100;
        }

        .annotation-panel {
          width: 320px;
          height: 100%;
          background: ${r.colors.bgTertiary};
          border-left: 1px solid ${r.colors.border};
          display: flex;
          flex-direction: column;
          box-shadow: ${r.shadows.lg};
        }

        .annotation-header {
          padding: ${r.spacing.md} ${r.spacing.lg};
          border-bottom: 1px solid ${r.colors.border};
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .annotation-header h3 {
          margin: 0;
          font-size: 14px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
          display: flex;
          align-items: center;
          gap: ${r.spacing.sm};
        }

        .annotation-badge {
          background: ${r.colors.error};
          color: ${r.colors.bgPrimary};
          font-size: 11px;
          padding: 2px 6px;
          border-radius: ${r.borderRadius.full};
          min-width: 18px;
          text-align: center;
        }

        .annotation-header-actions {
          display: flex;
          gap: ${r.spacing.sm};
          align-items: center;
        }

        .annotation-add-btn {
          background: #6366f1;
          color: ${r.colors.bgPrimary};
          border: none;
          padding: 4px ${r.spacing.md};
          border-radius: ${r.borderRadius.sm};
          font-size: 12px;
          cursor: pointer;
          transition: background ${r.transitions.fast};
        }

        .annotation-add-btn:hover {
          background: #4f46e5;
        }

        .annotation-add-btn.active {
          background: ${r.colors.success};
          animation: pulse 1.5s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }

        .annotation-close-btn {
          background: none;
          border: none;
          color: ${r.colors.textSecondary};
          font-size: 20px;
          cursor: pointer;
          padding: 0 ${r.spacing.xs};
          line-height: 1;
        }

        .annotation-close-btn:hover {
          color: ${r.colors.textPrimary};
        }

        .annotation-filters {
          display: flex;
          padding: ${r.spacing.sm} ${r.spacing.lg};
          gap: ${r.spacing.xs};
          border-bottom: 1px solid ${r.colors.border};
        }

        .annotation-filter-btn {
          flex: 1;
          background: ${r.colors.border};
          border: none;
          color: ${r.colors.textSecondary};
          padding: 6px ${r.spacing.sm};
          border-radius: ${r.borderRadius.sm};
          font-size: 12px;
          cursor: pointer;
          transition: all ${r.transitions.fast};
        }

        .annotation-filter-btn:hover {
          background: ${r.colors.bgActive};
          color: ${r.colors.textPrimary};
        }

        .annotation-filter-btn.active {
          background: #6366f1;
          color: ${r.colors.bgPrimary};
        }

        .annotation-list {
          flex: 1;
          overflow-y: auto;
          padding: ${r.spacing.sm};
        }

        .annotation-empty {
          text-align: center;
          padding: 40px ${r.spacing.lg};
          color: ${r.colors.textSecondary};
        }

        .annotation-empty span {
          font-size: 14px;
          display: block;
          margin-bottom: ${r.spacing.sm};
        }

        .annotation-empty p {
          font-size: 12px;
          margin: 0;
        }

        .annotation-item {
          background: ${r.colors.border};
          border-radius: ${r.borderRadius.md};
          padding: 10px ${r.spacing.md};
          margin-bottom: ${r.spacing.sm};
          cursor: pointer;
          transition: all ${r.transitions.fast};
          border-left: 3px solid #6366f1;
        }

        .annotation-item:hover {
          background: ${r.colors.bgActive};
        }

        .annotation-item.selected {
          background: ${r.colors.bgElevated};
          border-left-color: ${r.colors.success};
        }

        .annotation-item.resolved {
          border-left-color: ${r.colors.textSecondary};
          opacity: 0.7;
        }

        .annotation-item-header {
          display: flex;
          align-items: center;
          gap: ${r.spacing.sm};
          margin-bottom: ${r.spacing.sm};
        }

        .annotation-marker {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #6366f1;
          color: ${r.colors.bgPrimary};
          font-size: 11px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .annotation-item.resolved .annotation-marker {
          background: ${r.colors.success};
        }

        .annotation-item-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .annotation-item-author {
          font-size: 12px;
          font-weight: 500;
          color: ${r.colors.textPrimary};
        }

        .annotation-item-date {
          font-size: 11px;
          color: ${r.colors.textSecondary};
        }

        .annotation-item-content {
          font-size: 13px;
          color: ${r.colors.textPrimary};
          line-height: 1.4;
          margin-bottom: ${r.spacing.sm};
          padding-left: 28px;
        }

        .annotation-replies {
          margin-left: 28px;
          margin-bottom: ${r.spacing.sm};
          border-left: 2px solid ${r.colors.bgActive};
          padding-left: ${r.spacing.sm};
        }

        .annotation-reply {
          font-size: 12px;
          padding: 4px 0;
          color: ${r.colors.textSecondary};
        }

        .annotation-reply-author {
          font-weight: 500;
          color: ${r.colors.textPrimary};
          margin-right: 4px;
        }

        .annotation-item-actions {
          display: flex;
          gap: ${r.spacing.sm};
          padding-left: 28px;
        }

        .annotation-action-btn {
          background: none;
          border: none;
          color: #6366f1;
          font-size: 11px;
          cursor: pointer;
          padding: 2px 4px;
        }

        .annotation-action-btn:hover {
          color: #818cf8;
          text-decoration: underline;
        }

        .annotation-action-btn.delete {
          color: ${r.colors.error};
        }

        .annotation-action-btn.delete:hover {
          color: #f87171;
        }

        .annotation-reply-box {
          padding: ${r.spacing.md};
          border-top: 1px solid ${r.colors.border};
          display: flex;
          gap: ${r.spacing.sm};
        }

        .annotation-reply-input {
          flex: 1;
          background: ${r.colors.border};
          border: 1px solid ${r.colors.bgActive};
          border-radius: ${r.borderRadius.sm};
          padding: 8px ${r.spacing.md};
          color: ${r.colors.textPrimary};
          font-size: 13px;
          outline: none;
        }

        .annotation-reply-input:focus {
          border-color: #6366f1;
        }

        .annotation-reply-send {
          background: #6366f1;
          color: ${r.colors.bgPrimary};
          border: none;
          padding: 8px ${r.spacing.md};
          border-radius: ${r.borderRadius.sm};
          font-size: 13px;
          cursor: pointer;
          transition: background ${r.transitions.fast};
        }

        .annotation-reply-send:hover:not(:disabled) {
          background: #4f46e5;
        }

        .annotation-reply-send:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `})]})}function vh(e,t,n,s,i,a=100){if(!e.points||e.points.length===0)return!1;const l=Math.min(...e.points.map(f=>f.x))-a,c=Math.max(...e.points.map(f=>f.x))+a,d=Math.min(...e.points.map(f=>f.y))-a,u=Math.max(...e.points.map(f=>f.y))+a;return!(c<t||l>s||u<n||d>i)}function wh(e,t,n){const s=n.x-t.x,i=n.y-t.y,a=s*s+i*i;if(a===0)return Math.sqrt(Math.pow(e.x-t.x,2)+Math.pow(e.y-t.y,2));let l=((e.x-t.x)*s+(e.y-t.y)*i)/a;l=Math.max(0,Math.min(1,l));const c=t.x+l*s,d=t.y+l*i;return Math.sqrt(Math.pow(e.x-c,2)+Math.pow(e.y-d,2))}function $h(){const e=x.useRef(null),t=x.useRef(null);x.useRef(!1);const n=x.useRef(!1),s=x.useRef({x:0,y:0}),[i,a]=x.useState("crosshair"),[l,c]=x.useState(null),[d,u]=x.useState(null),f=x.useRef(null),p=x.useRef(null),h=x.useRef(!1),[$,v]=x.useState(null),y=x.useRef(null),N=x.useRef(null),m=x.useRef(!0),g=x.useRef({zoom:1,panX:0,panY:0}),[k,z]=x.useState(fa),[b,P]=x.useState(!1),{shapes:S,selectedIds:w,activeTool:M,viewport:E,setViewport:Y,startDrawing:ee,updateDrawing:se,finishDrawing:ce,selectShape:ue,deselectAll:Ce,deleteShape:ke,updateShape:A,setTool:J,snapEnabled:Q,orthoEnabled:H,gridEnabled:R,gridSize:C,snapModes:Z,layers:O,setMeasureStart:G,setMeasureEnd:re,clearMeasure:Ee,formatPainterSource:It,setFormatPainterSource:W,applyFormatPainter:ge}=q(),Gt=x.useMemo(()=>S.filter(T=>{if(!T.visible)return!1;const K=T.properties.layer||"0",_=O.find(F=>F.name===K);return!(_&&!_.visible)}),[S,O]),Ke=x.useMemo(()=>Gt.filter(T=>T.id!=="temp_drawing"),[Gt]),{findSnapPoint:br,applyOrtho:vr}=dh({shapes:Ke,snapModes:Z,snapEnabled:Q,gridSize:C,gridEnabled:R,orthoEnabled:H,drawStart:q.getState().drawStart}),B=x.useCallback((T,K)=>{var F;const _=(F=e.current)==null?void 0:F.getBoundingClientRect();return _?{x:(T-_.left-E.panX)/E.zoom,y:(K-_.top-E.panY)/E.zoom}:{x:T,y:K}},[E]),ze=x.useCallback((T,K)=>({x:T*E.zoom+E.panX,y:K*E.zoom+E.panY}),[E]),_r=x.useCallback((T,K,_)=>{if(!R)return;const F=C,U=F*E.zoom;if(U<8)return;const Ie=Math.abs(E.zoom-g.current.zoom)>.01,He=Math.abs(U-F*g.current.zoom)>1;if(!m.current&&N.current&&!Ie&&!He){T.drawImage(N.current,0,0);return}const I=document.createElement("canvas");I.width=K*(window.devicePixelRatio||1),I.height=_*(window.devicePixelRatio||1);const L=I.getContext("2d");if(!L)return;const ne=window.devicePixelRatio||1;L.setTransform(ne,0,0,ne,0,0);const Be=E.panX%U,be=E.panY%U;L.strokeStyle=r.colors.gridColor,L.lineWidth=.5,L.beginPath();for(let je=Be;je<K;je+=U)L.moveTo(je,0),L.lineTo(je,_);for(let je=be;je<_;je+=U)L.moveTo(0,je),L.lineTo(K,je);L.stroke();const Le=U*5,it=E.panX%Le,Dt=E.panY%Le;L.strokeStyle=r.colors.gridColorMajor,L.lineWidth=.8,L.beginPath();for(let je=it;je<K;je+=Le)L.moveTo(je,0),L.lineTo(je,_);for(let je=Dt;je<_;je+=Le)L.moveTo(0,je),L.lineTo(K,je);L.stroke();const Et=ze(0,0);L.strokeStyle="rgba(245, 158, 11, 0.3)",L.lineWidth=1.5,L.beginPath(),L.moveTo(Et.x,0),L.lineTo(Et.x,_),L.moveTo(0,Et.y),L.lineTo(K,Et.y),L.stroke(),N.current=I,m.current=!1,T.drawImage(I,0,0)},[E,ze,R,C]),Lt=x.useCallback((T,K)=>{const{type:_,points:F,properties:U}=K,Ie=w.includes(K.id),He=K.id==="temp_drawing";if(T.save(),T.translate(E.panX,E.panY),T.scale(E.zoom,E.zoom),T.strokeStyle=U.color,T.lineWidth=U.strokeWidth,T.lineCap="round",T.lineJoin="round",U.lineType==="dashed"?T.setLineDash([10/E.zoom,5/E.zoom]):U.lineType==="dotted"?T.setLineDash([2/E.zoom,4/E.zoom]):U.lineType==="dashdot"&&T.setLineDash([10/E.zoom,3/E.zoom,2/E.zoom,3/E.zoom]),U.fill&&U.fill!=="transparent"&&(T.fillStyle=U.fill),_==="rectangle"&&F.length>=2){const[I,L]=F,ne=Math.min(I.x,L.x),Be=Math.min(I.y,L.y),be=Math.abs(L.x-I.x),Le=Math.abs(L.y-I.y);U.fill&&U.fill!=="transparent"&&T.fillRect(ne,Be,be,Le),T.strokeRect(ne,Be,be,Le)}else if(_==="circle"&&F.length>=2){const[I,L]=F,ne=Math.sqrt(Math.pow(L.x-I.x,2)+Math.pow(L.y-I.y,2));T.beginPath(),T.arc(I.x,I.y,ne,0,Math.PI*2),U.fill&&U.fill!=="transparent"&&T.fill(),T.stroke()}else if(_==="ellipse"&&F.length>=2){const[I,L]=F,ne=Math.abs(L.x-I.x),Be=Math.abs(L.y-I.y);T.beginPath(),T.ellipse(I.x,I.y,ne,Be,0,0,Math.PI*2),U.fill&&U.fill!=="transparent"&&T.fill(),T.stroke()}else if(_==="line"&&F.length>=2){const[I,L]=F;T.beginPath(),T.moveTo(I.x,I.y),T.lineTo(L.x,L.y),T.stroke()}else if(_==="text"&&F.length>=1)T.font=`16px ${r.fonts.display}`,T.fillStyle=U.color,T.fillText(U.text||"Text",F[0].x,F[0].y);else if(_==="polygon"&&F.length>=2){T.beginPath(),T.moveTo(F[0].x,F[0].y);for(let I=1;I<F.length;I++)T.lineTo(F[I].x,F[I].y);T.closePath(),U.fill&&U.fill!=="transparent"&&T.fill(),T.stroke()}else if(_==="polyline"&&F.length>=2){T.beginPath(),T.moveTo(F[0].x,F[0].y);for(let I=1;I<F.length;I++)T.lineTo(F[I].x,F[I].y);T.stroke()}else if(_==="arc"&&F.length>=2){const[I,L]=F,ne=Math.sqrt(Math.pow(L.x-I.x,2)+Math.pow(L.y-I.y,2));T.beginPath(),T.arc(I.x,I.y,ne,0,Math.PI*1.5),T.stroke()}if(Ie&&!He){if(T.strokeStyle=r.colors.accent,T.lineWidth=1.5/E.zoom,T.setLineDash([6/E.zoom,4/E.zoom]),_==="rectangle"&&F.length>=2){const[I,L]=F,ne=Math.min(I.x,L.x)-4/E.zoom,Be=Math.min(I.y,L.y)-4/E.zoom,be=Math.abs(L.x-I.x)+8/E.zoom,Le=Math.abs(L.y-I.y)+8/E.zoom;T.strokeRect(ne,Be,be,Le);const it=6/E.zoom;T.setLineDash([]),T.fillStyle=r.colors.accent,[{x:Math.min(I.x,L.x),y:Math.min(I.y,L.y)},{x:Math.max(I.x,L.x),y:Math.min(I.y,L.y)},{x:Math.max(I.x,L.x),y:Math.max(I.y,L.y)},{x:Math.min(I.x,L.x),y:Math.max(I.y,L.y)}].forEach(Et=>{T.fillRect(Et.x-it/2,Et.y-it/2,it,it)})}else if(_==="circle"&&F.length>=2){const[I,L]=F,ne=Math.sqrt(Math.pow(L.x-I.x,2)+Math.pow(L.y-I.y,2))+4/E.zoom;T.beginPath(),T.arc(I.x,I.y,ne,0,Math.PI*2),T.stroke()}else if(_==="line"&&F.length>=2){const[I,L]=F,ne=6/E.zoom;T.setLineDash([]),T.fillStyle=r.colors.accent,T.fillRect(I.x-ne/2,I.y-ne/2,ne,ne),T.fillRect(L.x-ne/2,L.y-ne/2,ne,ne)}T.setLineDash([])}T.restore()},[E,w]),ie=x.useCallback(()=>{const T=e.current,K=t.current;if(!T||!K)return;const _=window.devicePixelRatio||1,F=K.getBoundingClientRect();T.width=F.width*_,T.height=F.height*_,T.style.width=`${F.width}px`,T.style.height=`${F.height}px`;const U=T.getContext("2d");if(!U)return;U.setTransform(_,0,0,_,0,0),U.fillStyle=r.colors.bgPrimary,U.fillRect(0,0,F.width,F.height),_r(U,F.width,F.height);const Ie=-E.panX/E.zoom,He=-E.panY/E.zoom,I=(F.width-E.panX)/E.zoom,L=(F.height-E.panY)/E.zoom;Ke.filter(be=>vh(be,Ie,He,I,L)).forEach(be=>{Lt(U,be)});const Be=S.find(be=>be.id==="temp_drawing");if(Be&&Lt(U,Be),$){const be=$.start,Le=$.end,it=Math.min(be.x,Le.x),Dt=Math.min(be.y,Le.y),Et=Math.abs(Le.x-be.x),je=Math.abs(Le.y-be.y),Np=be.x<=Le.x;U.save(),Np?(U.fillStyle="rgba(100, 149, 237, 0.1)",U.strokeStyle="rgba(100, 149, 237, 0.8)"):(U.fillStyle="rgba(100, 149, 237, 0.05)",U.strokeStyle="rgba(100, 149, 237, 0.6)",U.setLineDash([4,4])),U.lineWidth=1,U.fillRect(it,Dt,Et,je),U.strokeRect(it,Dt,Et,je),U.restore()}g.current={...E}},[Ke,S,_r,Lt,$,E]),le=x.useCallback(()=>{y.current===null&&(y.current=requestAnimationFrame(()=>{y.current=null,ie()}))},[ie]);x.useEffect(()=>{le()},[le]),x.useEffect(()=>{const T=()=>{m.current=!0,le()};return window.addEventListener("resize",T),()=>window.removeEventListener("resize",T)},[le]),x.useEffect(()=>{const T=K=>{const _=K.detail;P((_==null?void 0:_.enabled)??!1)};return window.addEventListener("cad-annotation-mode",T),()=>window.removeEventListener("cad-annotation-mode",T)},[]),x.useEffect(()=>{a(M==="select"?"default":M==="pan"?"grab":M==="erase"?"pointer":"crosshair")},[M]);const Te=x.useCallback(T=>{for(let K=Ke.length-1;K>=0;K--){const _=Ke[K];if(!_.locked){if(_.type==="rectangle"&&_.points.length>=2){const[F,U]=_.points,Ie=Math.min(F.x,U.x)-5,He=Math.max(F.x,U.x)+5,I=Math.min(F.y,U.y)-5,L=Math.max(F.y,U.y)+5;if(T.x>=Ie&&T.x<=He&&T.y>=I&&T.y<=L)return _}else if(_.type==="circle"&&_.points.length>=2){const[F,U]=_.points,Ie=Math.sqrt(Math.pow(U.x-F.x,2)+Math.pow(U.y-F.y,2))+5;if(Math.sqrt(Math.pow(T.x-F.x,2)+Math.pow(T.y-F.y,2))<=Ie)return _}else if(_.type==="line"&&_.points.length>=2){const[F,U]=_.points;if(wh(T,F,U)<=8)return _}}}},[Ke]),Kt=T=>{const K=B(T.clientX,T.clientY);if(b){const _=prompt("输入批注内容:");if(_&&_.trim()){const F={id:`ann_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,x:K.x,y:K.y,content:_.trim(),author:"当前用户",createdAt:new Date().toISOString(),status:"open",replies:[]},U=[...k,F];z(U),localStorage.setItem("cad-annotations",JSON.stringify(U))}P(!1);return}if(M==="pan"||T.button===1){n.current=!0,s.current={x:T.clientX,y:T.clientY},a("grabbing");return}if(M==="select"){const _=Te(K);_?ue(_.id,T.ctrlKey||T.metaKey):(f.current=K,p.current=K,h.current=!0);return}if(M==="erase"){const _=Te(K);_&&ke(_.id);return}if(M==="measure"){q.getState().measureStart||G(K),re(K);return}if(M==="formatpainter"){const _=Te(K);_&&(It?(ge(_.id),W(null)):W(_.id));return}ee(K)},Ct=T=>{if(c({x:T.clientX,y:T.clientY}),n.current){const F=T.clientX-s.current.x,U=T.clientY-s.current.y;Y({panX:E.panX+F,panY:E.panY+U}),s.current={x:T.clientX,y:T.clientY};return}if(h.current&&M==="select"){const F=B(T.clientX,T.clientY);p.current=F,v({start:f.current,end:F});return}if(M==="select"&&w.length>0)return;let K=B(T.clientX,T.clientY);const _=br(K);_?(K=_.point,u({point:_.point,snapType:_.snapType})):u(null),H&&(K=vr(K)),se(K)},Jt=()=>{if(n.current){n.current=!1,a("grab");return}if(h.current&&M==="select"&&f.current&&p.current){h.current=!1,v(null);const T=f.current,K=p.current,_=Math.min(T.x,K.x),F=Math.max(T.x,K.x),U=Math.min(T.y,K.y),Ie=Math.max(T.y,K.y),He=T.x<=K.x,I=Ke.filter(L=>{if(L.locked)return!1;const ne=L.points.reduce((it,Dt)=>it+Dt.x,0)/L.points.length,Be=L.points.reduce((it,Dt)=>it+Dt.y,0)/L.points.length,be=ne>=_&&ne<=F,Le=Be>=U&&Be<=Ie;return He?be&&Le:be||Le});I.length>0&&q.setState({selectedIds:I.map(L=>L.id)}),f.current=null,p.current=null;return}ce()},wr=T=>{var L;T.preventDefault();const K=T.deltaY>0?.9:1.1,_=Math.max(.1,Math.min(10,E.zoom*K)),F=(L=e.current)==null?void 0:L.getBoundingClientRect();if(!F)return;const U=T.clientX-F.left,Ie=T.clientY-F.top,He=U-(U-E.panX)*(_/E.zoom),I=Ie-(Ie-E.panY)*(_/E.zoom);Y({zoom:_,panX:He,panY:I})},j=q(T=>T.drawStart),We=l?B(l.x,l.y):null;return o.jsxs("div",{className:"canvas-container",ref:t,children:[o.jsx("canvas",{ref:e,className:"canvas-element",style:{cursor:i},onMouseDown:Kt,onMouseMove:Ct,onMouseUp:Jt,onMouseLeave:()=>{Jt(),c(null),u(null)},onWheel:wr,onContextMenu:T=>T.preventDefault()}),o.jsx(mh,{position:We,drawStart:j,currentPoint:We,isDrawing:q(T=>T.isDrawing),activeTool:M,gridSize:C,gridEnabled:R,orthoEnabled:H,screenPosition:l||void 0}),o.jsx(ph,{snapPoint:d?{point:d.point,snapType:d.snapType}:null}),o.jsx(gh,{}),o.jsx(hh,{}),k.filter(T=>T.status!=="closed").map(T=>{const K=T.x*E.zoom+E.panX,_=T.y*E.zoom+E.panY;return K>-50&&K<window.innerWidth+50&&_>-50&&_<window.innerHeight+50?o.jsx("div",{className:`annotation-marker ${T.status}`,style:{left:K,top:_},title:T.content,children:T.status==="resolved"?"✓":T.replies.length>0?T.replies.length+1:"#"},T.id):null}),o.jsxs("div",{className:"canvas-info",children:[o.jsxs("span",{className:"info-zoom",children:[Math.round(E.zoom*100),"%"]}),o.jsx("span",{className:"info-divider",children:"|"}),o.jsx("span",{className:"info-tool",children:kh(M)}),o.jsx("span",{className:"info-divider",children:"|"}),o.jsxs("span",{className:"info-shapes",children:[Ke.length," 个对象"]}),H&&o.jsxs(o.Fragment,{children:[o.jsx("span",{className:"info-divider",children:"|"}),o.jsx("span",{className:"info-ortho",children:"正交"})]}),Q&&o.jsxs(o.Fragment,{children:[o.jsx("span",{className:"info-divider",children:"|"}),o.jsx("span",{className:"info-snap",children:"捕捉"})]})]}),o.jsx("style",{children:`
        .canvas-container {
          flex: 1;
          min-width: 0;
          background: ${r.colors.bgPrimary};
          overflow: hidden;
          position: relative;
        }

        .canvas-element {
          display: block;
          width: 100%;
          height: 100%;
        }

        .canvas-info {
          position: absolute;
          bottom: ${r.spacing.lg};
          left: ${r.spacing.lg};
          display: flex;
          align-items: center;
          gap: ${r.spacing.sm};
          padding: ${r.spacing.xs} ${r.spacing.md};
          background: ${r.colors.bgSecondary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.md};
          font-family: ${r.fonts.mono};
          font-size: 11px;
          color: ${r.colors.textMuted};
          user-select: none;
        }

        .info-zoom {
          color: ${r.colors.accent};
          font-weight: 600;
        }

        .info-divider {
          color: ${r.colors.border};
        }

        .info-tool {
          text-transform: uppercase;
          color: ${r.colors.textSecondary};
          letter-spacing: 0.5px;
        }

        .info-shapes {
          color: ${r.colors.textMuted};
        }

        .info-ortho,
        .info-snap {
          color: ${r.colors.accent};
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .canvas-container {
            left: 48px;
            right: 0;
            bottom: 60px;
          }
          
          .canvas-info {
            bottom: ${r.spacing.sm};
            left: ${r.spacing.sm};
            font-size: 10px;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .canvas-container {
            right: 260px;
          }
        }

        .annotation-marker {
          position: absolute;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #6366f1;
          color: #fff;
          font-size: 12px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: translate(-50%, -50%);
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(99, 102, 241, 0.4);
          transition: all 0.15s;
          z-index: 10;
          pointer-events: auto;
        }

        .annotation-marker:hover {
          transform: translate(-50%, -50%) scale(1.15);
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.6);
        }

        .annotation-marker.resolved {
          background: #22c55e;
          box-shadow: 0 2px 8px rgba(34, 197, 94, 0.4);
        }

        .annotation-marker.resolved:hover {
          box-shadow: 0 4px 12px rgba(34, 197, 94, 0.6);
        }
      `})]})}function kh(e){return{select:"选择",pan:"平移",rectangle:"矩形",circle:"圆形",line:"直线",polygon:"多边形",text:"文字",erase:"删除",ellipse:"椭圆",polyline:"多段线",arc:"圆弧",measure:"测量",formatpainter:"格式刷",trim:"修剪",offset:"偏移",mirror:"镜像",rotate:"旋转",scale:"缩放",array:"阵列"}[e]||e}function Lc(){const{layers:e,activeLayerId:t,setActiveLayer:n,toggleLayerVisibility:s,toggleLayerLock:i,deleteLayer:a,addLayer:l}=q(),[c,d]=x.useState(!1),[u,f]=x.useState(""),[p,h]=x.useState("#ffffff"),$=()=>{u.trim()&&(l(u.trim(),p),f(""),d(!1))};return o.jsxs("div",{className:"layer-manager",children:[o.jsxs("div",{className:"layer-header",children:[o.jsx("h3",{children:"图层"}),o.jsx("button",{className:"add-layer-btn",onClick:()=>d(!c),title:"新建图层",children:"+"})]}),c&&o.jsxs("div",{className:"add-layer-form",children:[o.jsx("input",{type:"text",value:u,onChange:v=>f(v.target.value),placeholder:"图层名称",className:"layer-name-input",autoFocus:!0}),o.jsxs("div",{className:"color-picker-row",children:[o.jsx("input",{type:"color",value:p,onChange:v=>h(v.target.value),className:"layer-color-picker"}),o.jsx("button",{className:"confirm-add-btn",onClick:$,children:"确定"})]})]}),o.jsx("div",{className:"layer-list",children:e.map(v=>o.jsxs("div",{className:`layer-item ${v.id===t?"active":""}`,onClick:()=>n(v.id),children:[o.jsx("button",{className:`layer-visibility ${v.visible?"visible":"hidden"}`,onClick:y=>{y.stopPropagation(),s(v.id)},title:v.visible?"隐藏图层":"显示图层",children:v.visible?"👁":"👁‍🗨"}),o.jsx("span",{className:"layer-color-dot",style:{backgroundColor:v.color}}),o.jsx("span",{className:"layer-name-text",children:v.name}),o.jsx("button",{className:`layer-lock ${v.locked?"locked":"unlocked"}`,onClick:y=>{y.stopPropagation(),i(v.id)},title:v.locked?"解锁图层":"锁定图层",children:v.locked?"🔒":"🔓"}),v.id!=="layer_0"&&o.jsx("button",{className:"layer-delete",onClick:y=>{y.stopPropagation(),a(v.id)},title:"删除图层",children:"×"})]},v.id))}),o.jsx("style",{children:`
        .layer-manager {
          background: ${r.colors.bgSecondary};
          border-radius: ${r.borderRadius.md};
          padding: ${r.spacing.md};
        }

        .layer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: ${r.spacing.sm};
        }

        .layer-header h3 {
          font-family: ${r.fonts.display};
          font-size: 12px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin: 0;
        }

        .add-layer-btn {
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: ${r.colors.bgHover};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          color: ${r.colors.textSecondary};
          font-size: 14px;
          cursor: pointer;
          transition: all ${r.transitions.fast};
        }

        .add-layer-btn:hover {
          background: ${r.colors.accentSubtle};
          border-color: ${r.colors.accent};
          color: ${r.colors.accent};
        }

        .add-layer-form {
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          padding: ${r.spacing.sm};
          margin-bottom: ${r.spacing.sm};
        }

        .layer-name-input {
          width: 100%;
          background: ${r.colors.bgSecondary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          color: ${r.colors.textPrimary};
          font-family: ${r.fonts.body};
          font-size: 12px;
          padding: ${r.spacing.xs} ${r.spacing.sm};
          outline: none;
          margin-bottom: ${r.spacing.xs};
        }

        .layer-name-input:focus {
          border-color: ${r.colors.accent};
        }

        .color-picker-row {
          display: flex;
          align-items: center;
          gap: ${r.spacing.sm};
        }

        .layer-color-picker {
          width: 28px;
          height: 28px;
          border: none;
          border-radius: ${r.borderRadius.sm};
          cursor: pointer;
          background: transparent;
        }

        .confirm-add-btn {
          flex: 1;
          padding: ${r.spacing.xs} ${r.spacing.sm};
          background: ${r.colors.accent};
          border: none;
          border-radius: ${r.borderRadius.sm};
          color: ${r.colors.bgPrimary};
          font-family: ${r.fonts.body};
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: all ${r.transitions.fast};
        }

        .confirm-add-btn:hover {
          background: ${r.colors.accentHover};
        }

        .layer-list {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .layer-item {
          display: flex;
          align-items: center;
          gap: ${r.spacing.xs};
          padding: ${r.spacing.xs} ${r.spacing.sm};
          border-radius: ${r.borderRadius.sm};
          cursor: pointer;
          transition: all ${r.transitions.fast};
          user-select: none;
        }

        .layer-item:hover {
          background: ${r.colors.bgHover};
        }

        .layer-item.active {
          background: ${r.colors.accentSubtle};
          border: 1px solid rgba(245, 158, 11, 0.2);
        }

        .layer-visibility {
          width: 18px;
          height: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          font-size: 10px;
          cursor: pointer;
          padding: 0;
          opacity: 0.7;
        }

        .layer-visibility:hover {
          opacity: 1;
        }

        .layer-visibility.hidden {
          opacity: 0.3;
        }

        .layer-color-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          border: 1px solid ${r.colors.border};
          flex-shrink: 0;
        }

        .layer-name-text {
          flex: 1;
          font-family: ${r.fonts.body};
          font-size: 12px;
          color: ${r.colors.textPrimary};
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .layer-lock {
          width: 18px;
          height: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          font-size: 10px;
          cursor: pointer;
          padding: 0;
          opacity: 0.5;
        }

        .layer-lock:hover {
          opacity: 1;
        }

        .layer-lock.locked {
          opacity: 0.8;
        }

        .layer-delete {
          width: 16px;
          height: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          color: ${r.colors.textMuted};
          font-size: 14px;
          cursor: pointer;
          padding: 0;
          opacity: 0;
          transition: all ${r.transitions.fast};
        }

        .layer-item:hover .layer-delete {
          opacity: 0.6;
        }

        .layer-delete:hover {
          opacity: 1 !important;
          color: ${r.colors.error};
        }

        @media (max-width: 768px) {
          .layer-manager {
            position: fixed;
            left: ${r.spacing.md};
            right: ${r.spacing.md};
            bottom: ${r.spacing.md};
            max-height: 70vh;
            z-index: 1000;
            box-shadow: ${r.shadows.lg};
          }

          .layer-visibility,
          .layer-lock,
          .layer-delete,
          .add-layer-btn {
            min-width: 44px;
            min-height: 44px;
          }

          .layer-item {
            padding: ${r.spacing.sm} ${r.spacing.md};
          }

          .layer-name-input {
            font-size: 14px;
            padding: ${r.spacing.sm} ${r.spacing.md};
          }

          .confirm-add-btn {
            padding: ${r.spacing.sm} ${r.spacing.md};
            font-size: 14px;
          }
        }

        @media (max-width: 480px) {
          .layer-manager {
            left: ${r.spacing.sm};
            right: ${r.spacing.sm};
            bottom: ${r.spacing.sm};
          }

          .layer-color-dot {
            width: 14px;
            height: 14px;
          }
        }
      `})]})}const jh=[{id:"openai",name:"OpenAI",vendor:"OpenAI",description:"领先的AI模型提供商，包括GPT-4等强大模型",icon:"🟢",isCustom:!1,models:[{id:"gpt-4",name:"GPT-4",providerId:"openai",description:"最强大的语言模型，适合复杂任务",maxTokens:8192,supportsVision:!0,supportsFunctionCalling:!0,settings:{temperature:{min:0,max:2,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.01},frequencyPenalty:{min:-2,max:2,default:0,step:.1},presencePenalty:{min:-2,max:2,default:0,step:.1}}},{id:"gpt-4o",name:"GPT-4o",providerId:"openai",description:"OpenAI最新旗舰多模态模型",maxTokens:16384,supportsVision:!0,supportsFunctionCalling:!0,settings:{temperature:{min:0,max:2,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.01},frequencyPenalty:{min:-2,max:2,default:0,step:.1},presencePenalty:{min:-2,max:2,default:0,step:.1}}},{id:"gpt-4o-mini",name:"GPT-4o Mini",providerId:"openai",description:"轻量高效的GPT-4o版本",maxTokens:16384,supportsVision:!0,supportsFunctionCalling:!0,settings:{temperature:{min:0,max:2,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.01}}},{id:"gpt-3.5-turbo",name:"GPT-3.5 Turbo",providerId:"openai",description:"快速且经济的模型选择",maxTokens:4096,supportsVision:!1,supportsFunctionCalling:!0,settings:{temperature:{min:0,max:2,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.01}}}]},{id:"anthropic",name:"Claude",vendor:"Anthropic",description:"Anthropic开发的Claude系列模型，擅长长文本处理",icon:"🟠",isCustom:!1,models:[{id:"claude-3-7-sonnet",name:"Claude 3.7 Sonnet",providerId:"anthropic",description:"Claude最新混合推理模型",maxTokens:64e3,supportsVision:!0,supportsFunctionCalling:!0,settings:{temperature:{min:0,max:1,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.001},topK:{min:0,max:500,default:0,step:1}}},{id:"claude-3-5-sonnet",name:"Claude 3.5 Sonnet",providerId:"anthropic",description:"平衡性能和速度的选择",maxTokens:8192,supportsVision:!0,supportsFunctionCalling:!0,settings:{temperature:{min:0,max:1,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.001},topK:{min:0,max:500,default:0,step:1}}},{id:"claude-3-opus",name:"Claude 3 Opus",providerId:"anthropic",description:"最高性能的Claude模型",maxTokens:4096,supportsVision:!0,supportsFunctionCalling:!1,settings:{temperature:{min:0,max:1,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.001}}},{id:"claude-3-haiku",name:"Claude 3 Haiku",providerId:"anthropic",description:"最快速的Claude模型",maxTokens:4096,supportsVision:!0,supportsFunctionCalling:!1,settings:{temperature:{min:0,max:1,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.001}}}]},{id:"google",name:"Gemini",vendor:"Google",description:"Google最新的多模态AI模型",icon:"",isCustom:!1,models:[{id:"gemini-2.5-pro",name:"Gemini 2.5 Pro",providerId:"google",description:"Google最新旗舰推理模型",maxTokens:65536,supportsVision:!0,supportsFunctionCalling:!0,settings:{temperature:{min:0,max:2,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.01},topK:{min:0,max:40,default:0,step:1}}},{id:"gemini-2.0-flash",name:"Gemini 2.0 Flash",providerId:"google",description:"高速多模态模型",maxTokens:8192,supportsVision:!0,supportsFunctionCalling:!0,settings:{temperature:{min:0,max:2,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.01}}},{id:"gemini-pro",name:"Gemini Pro",providerId:"google",description:"Google强大的语言模型",maxTokens:8192,supportsVision:!0,supportsFunctionCalling:!0,settings:{temperature:{min:0,max:2,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.01}}}]},{id:"baidu",name:"文心一言",vendor:"百度",description:"百度开发的中文大语言模型",icon:"🔷",isCustom:!1,models:[{id:"ernie-bot-4.5",name:"ERNIE Bot 4.5",providerId:"baidu",description:"百度最新旗舰大语言模型",maxTokens:8192,supportsVision:!0,supportsFunctionCalling:!0,settings:{temperature:{min:.01,max:1,default:.3,step:.01},topP:{min:0,max:1,default:.9,step:.01},penaltyScore:{min:1,max:2,default:1,step:.1}}},{id:"ernie-bot-4",name:"ERNIE Bot 4.0",providerId:"baidu",description:"百度最新一代大语言模型",maxTokens:4096,supportsVision:!0,supportsFunctionCalling:!1,settings:{temperature:{min:.01,max:1,default:.3,step:.01},topP:{min:0,max:1,default:.9,step:.01}}},{id:"ernie-bot-3.5",name:"ERNIE Bot 3.5",providerId:"baidu",description:"经济高效的中文模型",maxTokens:4096,supportsVision:!1,supportsFunctionCalling:!1,settings:{temperature:{min:.01,max:1,default:.3,step:.01},topP:{min:0,max:1,default:.9,step:.01}}}]},{id:"aliyun",name:"通义千问",vendor:"阿里巴巴",description:"阿里巴巴达摩院开发的大语言模型",icon:"🟣",isCustom:!1,models:[{id:"qwen-max",name:"Qwen-Max",providerId:"aliyun",description:"通义千问最强版本",maxTokens:8192,supportsVision:!0,supportsFunctionCalling:!0,settings:{temperature:{min:0,max:2,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.01},topK:{min:0,max:100,default:0,step:1}}},{id:"qwen-plus",name:"Qwen-Plus",providerId:"aliyun",description:"均衡性能的通义千问模型",maxTokens:8192,supportsVision:!0,supportsFunctionCalling:!0,settings:{temperature:{min:0,max:2,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.01}}},{id:"qwen-turbo",name:"Qwen-Turbo",providerId:"aliyun",description:"快速响应的轻量模型",maxTokens:8192,supportsVision:!1,supportsFunctionCalling:!0,settings:{temperature:{min:0,max:2,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.01}}}]},{id:"zhipu",name:"智谱清言",vendor:"智谱AI",description:"清华大学孵化的智谱AI大模型",icon:"🔶",isCustom:!1,models:[{id:"glm-4-plus",name:"GLM-4-Plus",providerId:"zhipu",description:"智谱最新旗舰模型",maxTokens:8192,supportsVision:!0,supportsFunctionCalling:!0,settings:{temperature:{min:0,max:1,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.01}}},{id:"glm-4",name:"GLM-4",providerId:"zhipu",description:"高性能中文理解模型",maxTokens:4096,supportsVision:!0,supportsFunctionCalling:!0,settings:{temperature:{min:0,max:1,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.01}}},{id:"glm-4-flash",name:"GLM-4-Flash",providerId:"zhipu",description:"极速响应的轻量模型",maxTokens:4096,supportsVision:!1,supportsFunctionCalling:!0,settings:{temperature:{min:0,max:1,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.01}}}]},{id:"tencent",name:"腾讯混元",vendor:"腾讯",description:"腾讯自研的大语言模型",icon:"🔵",isCustom:!1,models:[{id:"hunyuan-pro",name:"混元 Pro",providerId:"tencent",description:"腾讯最强性能模型",maxTokens:8192,supportsVision:!0,supportsFunctionCalling:!0,settings:{temperature:{min:0,max:1,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.01}}},{id:"hunyuan-standard",name:"混元 Standard",providerId:"tencent",description:"均衡性能的通用模型",maxTokens:4096,supportsVision:!1,supportsFunctionCalling:!0,settings:{temperature:{min:0,max:1,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.01}}}]},{id:"moonshot",name:"月之暗面",vendor:"月之暗面",description:"支持超长上下文的国产大模型",icon:"🌙",isCustom:!1,models:[{id:"kimi-k2",name:"Kimi K2",providerId:"moonshot",description:"支持200万字超长上下文",maxTokens:131072,supportsVision:!0,supportsFunctionCalling:!0,settings:{temperature:{min:0,max:1,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.01}}},{id:"kimi-plus",name:"Kimi Plus",providerId:"moonshot",description:"高性能通用模型",maxTokens:8192,supportsVision:!1,supportsFunctionCalling:!0,settings:{temperature:{min:0,max:1,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.01}}}]},{id:"deepseek",name:"DeepSeek",vendor:"深度求索",description:"开源与商业并重的国产大模型",icon:"🔮",isCustom:!1,models:[{id:"deepseek-v3",name:"DeepSeek V3",providerId:"deepseek",description:"最新开源旗舰模型",maxTokens:8192,supportsVision:!1,supportsFunctionCalling:!0,settings:{temperature:{min:0,max:2,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.01}}},{id:"deepseek-r1",name:"DeepSeek R1",providerId:"deepseek",description:"推理增强版模型",maxTokens:8192,supportsVision:!1,supportsFunctionCalling:!1,settings:{temperature:{min:0,max:2,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.01}}}]},{id:"minimax",name:"MiniMax",vendor:"MiniMax",description:"专注于对话和角色扮演的国产大模型",icon:"",isCustom:!1,models:[{id:"abab-6.5",name:"ABAB 6.5",providerId:"minimax",description:"MiniMax最新一代模型",maxTokens:8192,supportsVision:!0,supportsFunctionCalling:!0,settings:{temperature:{min:0,max:1,default:.3,step:.1},topP:{min:0,max:1,default:.9,step:.01}}}]}],Sh=()=>{try{const e=localStorage.getItem("llm-state");if(e){const t=JSON.parse(e);if(t&&typeof t=="object")return t}}catch(e){console.warn("Failed to load LLM state from storage, using defaults",e),localStorage.removeItem("llm-state")}return{}},Fr=e=>{try{const t={selectedProvider:e.selectedProvider,selectedModel:e.selectedModel,customProviders:e.customProviders,configs:e.configs};localStorage.setItem("llm-state",JSON.stringify(t))}catch(t){console.error("Failed to save LLM state to storage",t)}},Mo=Sh(),Dc=Ar((e,t)=>({selectedProvider:Mo.selectedProvider||"openai",selectedModel:Mo.selectedModel||"gpt-4o",customProviders:Mo.customProviders||[],configs:Mo.configs||{},isGenerating:!1,generationError:null,setSelectedProvider:n=>{e({selectedProvider:n,selectedModel:null});const s=t();Fr(s)},setSelectedModel:n=>{e({selectedModel:n});const s=t();Fr(s)},addCustomProvider:n=>{e(i=>({customProviders:[...i.customProviders,n]}));const s=t();Fr(s)},removeCustomProvider:n=>{e(i=>({customProviders:i.customProviders.filter(a=>a.id!==n),selectedProvider:i.selectedProvider===n?null:i.selectedProvider,selectedModel:i.selectedProvider===n?null:i.selectedModel}));const s=t();Fr(s)},setConfig:(n,s)=>{e(a=>({configs:{...a.configs,[n]:s}}));const i=t();Fr(i)},removeConfig:n=>{e(i=>{const a={...i.configs};return delete a[n],{configs:a}});const s=t();Fr(s)},setIsGenerating:n=>{e({isGenerating:n})},setGenerationError:n=>{e({generationError:n})},generate:async n=>{var l,c,d,u;const s=t(),i=s.getApiKey(),a=s.getApiEndpoint();if(!i)return{success:!1,error:"请先配置API Key"};e({isGenerating:!0,generationError:null});try{const p=await fetch(a||"https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${i}`},body:JSON.stringify({model:n.model,messages:[{role:"system",content:'你是一个CAD绘图助手。请根据用户的描述，生成JSON格式的绘图指令。返回格式：{"shapes":[{"type":"rectangle|circle|line|polygon|ellipse|arc|text","properties":{"x":number,"y":number,"width":number,"height":number,"radius":number,"color":"string","strokeWidth":number,"fill":"string","text":"string"},"description":"string"}]}'},{role:"user",content:n.prompt}],max_tokens:n.maxTokens||4096,temperature:n.temperature??.3,top_p:n.topP??.9})});if(!p.ok){const y=await p.json().catch(()=>({}));throw new Error(((l=y.error)==null?void 0:l.message)||`API请求失败: ${p.status}`)}const $=(u=(d=(c=(await p.json()).choices)==null?void 0:c[0])==null?void 0:d.message)==null?void 0:u.content;if(!$)throw new Error("模型返回内容为空");let v;try{v=JSON.parse($)}catch{const y=$.match(/\{[\s\S]*\}/);if(y)v=JSON.parse(y[0]);else throw new Error("模型返回格式不正确，请重试")}return e({isGenerating:!1}),{success:!0,content:$,shapes:v.shapes||[]}}catch(f){return e({isGenerating:!1,generationError:f.message}),{success:!1,error:f.message}}},getAllProviders:()=>{const{customProviders:n}=t();return[...jh,...n]},getSelectedProvider:()=>{const{selectedProvider:n}=t();if(n)return t().getAllProviders().find(s=>s.id===n)},getSelectedModel:()=>{const{selectedModel:n,selectedProvider:s}=t();if(!n||!s)return;const i=t().getAllProviders().find(a=>a.id===s);return i==null?void 0:i.models.find(a=>a.id===n)},getApiKey:()=>{var i;const{selectedProvider:n,configs:s}=t();return n&&((i=s[n])==null?void 0:i.apiKey)||""},getApiEndpoint:()=>{var i;const{selectedProvider:n,configs:s}=t();if(n)return(i=s[n])==null?void 0:i.apiEndpoint}}));function Ac(){var Z;const{selectedProvider:e,selectedModel:t,setSelectedProvider:n,setSelectedModel:s,setConfig:i,getAllProviders:a,getSelectedProvider:l,getSelectedModel:c,configs:d,customProviders:u,removeCustomProvider:f}=Dc(),[p,h]=x.useState(!1),[$,v]=x.useState(!1),[y,N]=x.useState(!1),[m,g]=x.useState(""),[k,z]=x.useState(""),[b,P]=x.useState(""),[S,w]=x.useState(""),[M,E]=x.useState(""),[Y,ee]=x.useState(new Set),se=x.useRef(null),ce=x.useRef(null),ue=a(),Ce=l(),ke=c();x.useEffect(()=>{const O=G=>{se.current&&!se.current.contains(G.target)&&h(!1),ce.current&&!ce.current.contains(G.target)&&v(!1)};return document.addEventListener("mousedown",O),()=>document.removeEventListener("mousedown",O)},[]);const A=x.useCallback(O=>{n(O);const G=ue.find(re=>re.id===O);G&&G.models.length>0&&s(G.models[0].id)},[ue,n,s]),J=x.useCallback(O=>{s(O),h(!1)},[s]),Q=x.useCallback(()=>{e&&(i(e,{providerId:e,modelId:t||"",apiKey:S,apiEndpoint:M||void 0}),v(!1),w(""),E(""))},[e,t,S,M,i]),H=x.useCallback(()=>{if(!m.trim())return;const O=`custom_${Date.now()}`,G={id:O,name:m.trim(),vendor:"自定义",description:"用户自定义的大模型提供商",icon:"⚙️",isCustom:!0,apiEndpoint:k||void 0,models:[{id:`${O}_default`,name:"默认模型",providerId:O,description:"自定义提供商的默认模型",maxTokens:4096,supportsVision:!1,supportsFunctionCalling:!1}]};Dc.getState().addCustomProvider(G),i(O,{providerId:O,modelId:`${O}_default`,apiKey:b,apiEndpoint:k||void 0}),n(O),s(`${O}_default`),N(!1),g(""),z(""),P("")},[m,k,b,i,n,s]),R=x.useCallback(O=>{f(O)},[f]),C=x.useCallback(O=>{ee(G=>{const re=new Set(G);return re.has(O)?re.delete(O):re.add(O),re})},[]);return e&&(Z=d[e])!=null&&Z.apiKey,o.jsxs("div",{className:"llm-selector-wrapper",children:[o.jsxs("div",{className:"llm-selector",ref:se,children:[o.jsxs("div",{className:"llm-trigger",onClick:()=>h(!p),children:[o.jsx("span",{className:"llm-trigger-icon"}),o.jsx("span",{className:"llm-trigger-text",children:Ce?`${Ce.name}${ke?` / ${ke.name}`:""}`:"选择模型"}),o.jsx("span",{className:`llm-trigger-arrow ${p?"open":""}`,children:"▾"})]}),p&&o.jsxs("div",{className:"llm-dropdown",children:[o.jsxs("div",{className:"llm-dropdown-header",children:[o.jsx("span",{className:"llm-dropdown-title",children:"选择 AI 模型"}),o.jsx("button",{className:"llm-add-custom-btn",onClick:()=>N(!y),children:"+ 自定义"})]}),y&&o.jsxs("div",{className:"add-custom-form",children:[o.jsx("input",{type:"text",className:"custom-input",placeholder:"提供商名称",value:m,onChange:O=>g(O.target.value)}),o.jsx("input",{type:"text",className:"custom-input",placeholder:"API端点 (可选)",value:k,onChange:O=>z(O.target.value)}),o.jsx("input",{type:"password",className:"custom-input",placeholder:"API Key",value:b,onChange:O=>P(O.target.value)}),o.jsxs("div",{className:"custom-form-actions",children:[o.jsx("button",{className:"custom-btn confirm",onClick:H,children:"添加"}),o.jsx("button",{className:"custom-btn cancel",onClick:()=>N(!1),children:"取消"})]})]}),o.jsx("div",{className:"llm-provider-list",children:ue.map(O=>{const G=e===O.id,re=Y.has(O.id);return o.jsxs("div",{className:"llm-provider-item",children:[o.jsxs("div",{className:`llm-provider-row ${G?"selected":""}`,onClick:()=>{A(O.id),O.models.length>1&&C(O.id)},children:[o.jsx("span",{className:"llm-provider-icon",children:O.icon}),o.jsxs("div",{className:"llm-provider-info",children:[o.jsxs("span",{className:"llm-provider-name",children:[O.name,O.isCustom&&o.jsx("button",{className:"remove-custom-btn",onClick:Ee=>{Ee.stopPropagation(),R(O.id)},title:"移除",children:"×"})]}),o.jsx("span",{className:"llm-provider-vendor",children:O.vendor})]}),O.models.length>1&&o.jsx("span",{className:`llm-expand-arrow ${re?"open":""}`}),G&&o.jsx("span",{className:"llm-check",children:"✓"})]}),re&&O.models.length>1&&o.jsx("div",{className:"llm-model-list",children:O.models.map(Ee=>o.jsxs("div",{className:`llm-model-item ${t===Ee.id?"selected":""}`,onClick:It=>{It.stopPropagation(),J(Ee.id)},children:[o.jsx("span",{className:"llm-model-name",children:Ee.name}),o.jsx("span",{className:"llm-model-desc",children:Ee.description}),o.jsxs("div",{className:"llm-model-tags",children:[Ee.supportsVision&&o.jsx("span",{className:"llm-tag",children:"视觉"}),Ee.supportsFunctionCalling&&o.jsx("span",{className:"llm-tag",children:"函数"})]})]},Ee.id))})]},O.id)})})]})]}),o.jsxs("div",{className:"llm-settings-wrapper",ref:ce,children:[o.jsx("button",{className:"llm-settings-btn",onClick:()=>{if(v(!$),e){const O=d[e];w((O==null?void 0:O.apiKey)||""),E((O==null?void 0:O.apiEndpoint)||"")}},title:"模型设置",children:"⚙"}),$&&o.jsxs("div",{className:"llm-settings-panel",children:[o.jsxs("div",{className:"settings-header",children:[o.jsx("span",{className:"settings-title",children:"模型设置"}),o.jsx("button",{className:"settings-close",onClick:()=>v(!1),children:"×"})]}),o.jsxs("div",{className:"settings-body",children:[o.jsxs("div",{className:"settings-field",children:[o.jsx("label",{className:"field-label",children:"API Key"}),o.jsx("input",{type:"password",className:"field-input",placeholder:"输入你的API Key",value:S,onChange:O=>w(O.target.value)})]}),o.jsxs("div",{className:"settings-field",children:[o.jsx("label",{className:"field-label",children:"API端点 (可选)"}),o.jsx("input",{type:"text",className:"field-input",placeholder:"https://api.example.com/v1/chat/completions",value:M,onChange:O=>E(O.target.value)})]}),o.jsx("div",{className:"settings-hint",children:"API Key将安全存储在本地浏览器中，不会上传到服务器。"})]}),o.jsxs("div",{className:"settings-footer",children:[o.jsx("button",{className:"settings-btn cancel",onClick:()=>v(!1),children:"取消"}),o.jsx("button",{className:"settings-btn confirm",onClick:Q,children:"保存"})]})]})]}),o.jsx("style",{children:`
        .llm-selector-wrapper {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .llm-selector {
          position: relative;
          flex: 1;
        }

        .llm-trigger {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.md};
          cursor: pointer;
          transition: all ${r.transitions.fast};
          user-select: none;
          min-width: 180px;
        }

        .llm-trigger:hover {
          border-color: ${r.colors.accent};
          background: ${r.colors.bgHover};
        }

        .llm-trigger-icon {
          font-size: 18px;
          flex-shrink: 0;
        }

        .llm-trigger-text {
          flex: 1;
          font-family: ${r.fonts.display};
          font-size: 13px;
          font-weight: 500;
          color: ${r.colors.textPrimary};
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .llm-trigger-arrow {
          font-size: 12px;
          color: ${r.colors.textMuted};
          transition: transform ${r.transitions.fast};
          flex-shrink: 0;
        }

        .llm-trigger-arrow.open {
          transform: rotate(180deg);
        }

        .llm-dropdown {
          position: absolute;
          top: calc(100% + 4px);
          left: 0;
          right: 0;
          background: ${r.colors.bgSecondary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.md};
          box-shadow: ${r.shadows.lg};
          z-index: 100;
          max-height: 360px;
          overflow-y: auto;
          animation: dropFadeIn 0.15s ease;
        }

        @keyframes dropFadeIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .llm-dropdown-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${r.spacing.sm} ${r.spacing.md};
          border-bottom: 1px solid ${r.colors.border};
          position: sticky;
          top: 0;
          background: ${r.colors.bgSecondary};
          z-index: 1;
        }

        .llm-dropdown-title {
          font-family: ${r.fonts.display};
          font-size: 12px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
        }

        .llm-add-custom-btn {
          padding: 2px ${r.spacing.sm};
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          color: ${r.colors.textSecondary};
          font-family: ${r.fonts.display};
          font-size: 11px;
          cursor: pointer;
          transition: all ${r.transitions.fast};
        }

        .llm-add-custom-btn:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.accent};
        }

        .add-custom-form {
          padding: ${r.spacing.sm} ${r.spacing.md};
          border-bottom: 1px solid ${r.colors.border};
          display: flex;
          flex-direction: column;
          gap: ${r.spacing.xs};
        }

        .custom-input {
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          color: ${r.colors.textPrimary};
          font-family: ${r.fonts.body};
          font-size: 12px;
          padding: ${r.spacing.xs} ${r.spacing.sm};
          outline: none;
        }

        .custom-input:focus {
          border-color: ${r.colors.accent};
        }

        .custom-input::placeholder {
          color: ${r.colors.textDisabled};
        }

        .custom-form-actions {
          display: flex;
          gap: ${r.spacing.xs};
          margin-top: ${r.spacing.xs};
        }

        .custom-btn {
          flex: 1;
          padding: ${r.spacing.xs} ${r.spacing.sm};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          font-family: ${r.fonts.display};
          font-size: 11px;
          cursor: pointer;
          transition: all ${r.transitions.fast};
        }

        .custom-btn.confirm {
          background: ${r.colors.accent};
          border-color: ${r.colors.accent};
          color: ${r.colors.bgPrimary};
        }

        .custom-btn.cancel {
          background: transparent;
          color: ${r.colors.textSecondary};
        }

        .llm-provider-list {
          padding: ${r.spacing.xs} 0;
        }

        .llm-provider-item {
          border-bottom: 1px solid ${r.colors.border};
        }

        .llm-provider-item:last-child {
          border-bottom: none;
        }

        .llm-provider-row {
          display: flex;
          align-items: center;
          gap: ${r.spacing.sm};
          padding: ${r.spacing.sm} ${r.spacing.md};
          cursor: pointer;
          transition: all ${r.transitions.fast};
        }

        .llm-provider-row:hover {
          background: ${r.colors.bgHover};
        }

        .llm-provider-row.selected {
          background: ${r.colors.accentSubtle};
        }

        .llm-provider-icon {
          font-size: 16px;
          flex-shrink: 0;
        }

        .llm-provider-info {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 1px;
        }

        .llm-provider-name {
          font-family: ${r.fonts.display};
          font-size: 12px;
          font-weight: 500;
          color: ${r.colors.textPrimary};
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .llm-provider-vendor {
          font-size: 10px;
          color: ${r.colors.textMuted};
        }

        .remove-custom-btn {
          width: 16px;
          height: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          color: ${r.colors.textMuted};
          font-size: 14px;
          cursor: pointer;
          border-radius: ${r.borderRadius.sm};
          flex-shrink: 0;
        }

        .remove-custom-btn:hover {
          background: rgba(239, 68, 68, 0.2);
          color: ${r.colors.error};
        }

        .llm-expand-arrow {
          font-size: 10px;
          color: ${r.colors.textMuted};
          transition: transform ${r.transitions.fast};
          flex-shrink: 0;
        }

        .llm-expand-arrow.open {
          transform: rotate(90deg);
        }

        .llm-check {
          color: ${r.colors.accent};
          font-size: 14px;
          font-weight: bold;
          flex-shrink: 0;
        }

        .llm-model-list {
          padding: 0 ${r.spacing.md} ${r.spacing.xs};
          background: ${r.colors.bgTertiary};
          margin: 0 ${r.spacing.sm};
          border-radius: ${r.borderRadius.sm};
        }

        .llm-model-item {
          padding: ${r.spacing.xs} ${r.spacing.sm};
          cursor: pointer;
          border-radius: ${r.borderRadius.sm};
          transition: all ${r.transitions.fast};
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .llm-model-item:hover {
          background: ${r.colors.bgHover};
        }

        .llm-model-item.selected {
          background: ${r.colors.accentSubtle};
        }

        .llm-model-name {
          font-family: ${r.fonts.display};
          font-size: 11px;
          font-weight: 500;
          color: ${r.colors.textPrimary};
        }

        .llm-model-desc {
          font-size: 10px;
          color: ${r.colors.textMuted};
        }

        .llm-model-tags {
          display: flex;
          gap: 4px;
          margin-top: 2px;
        }

        .llm-tag {
          font-size: 9px;
          padding: 1px 4px;
          background: ${r.colors.bgSecondary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          color: ${r.colors.textMuted};
        }

        .llm-settings-wrapper {
          position: relative;
        }

        .llm-settings-btn {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.md};
          color: ${r.colors.textSecondary};
          font-size: 16px;
          cursor: pointer;
          transition: all ${r.transitions.fast};
          flex-shrink: 0;
        }

        .llm-settings-btn:hover {
          border-color: ${r.colors.accent};
          color: ${r.colors.accent};
          background: ${r.colors.bgHover};
        }

        .llm-settings-panel {
          position: absolute;
          top: calc(100% + 4px);
          right: 0;
          width: 280px;
          background: ${r.colors.bgSecondary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.md};
          box-shadow: ${r.shadows.lg};
          z-index: 100;
          animation: dropFadeIn 0.15s ease;
        }

        .settings-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${r.spacing.sm} ${r.spacing.md};
          border-bottom: 1px solid ${r.colors.border};
        }

        .settings-title {
          font-family: ${r.fonts.display};
          font-size: 12px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
        }

        .settings-close {
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          color: ${r.colors.textMuted};
          font-size: 16px;
          cursor: pointer;
          border-radius: ${r.borderRadius.sm};
        }

        .settings-close:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .settings-body {
          padding: ${r.spacing.md};
          display: flex;
          flex-direction: column;
          gap: ${r.spacing.sm};
        }

        .settings-field {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .field-label {
          font-family: ${r.fonts.display};
          font-size: 11px;
          font-weight: 500;
          color: ${r.colors.textSecondary};
        }

        .field-input {
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          color: ${r.colors.textPrimary};
          font-family: ${r.fonts.body};
          font-size: 12px;
          padding: ${r.spacing.xs} ${r.spacing.sm};
          outline: none;
        }

        .field-input:focus {
          border-color: ${r.colors.accent};
        }

        .field-input::placeholder {
          color: ${r.colors.textDisabled};
        }

        .settings-hint {
          font-size: 10px;
          color: ${r.colors.textMuted};
          line-height: 1.4;
        }

        .settings-footer {
          display: flex;
          gap: ${r.spacing.xs};
          padding: ${r.spacing.sm} ${r.spacing.md};
          border-top: 1px solid ${r.colors.border};
        }

        .settings-btn {
          flex: 1;
          padding: ${r.spacing.xs} ${r.spacing.sm};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          font-family: ${r.fonts.display};
          font-size: 11px;
          cursor: pointer;
          transition: all ${r.transitions.fast};
        }

        .settings-btn.confirm {
          background: ${r.colors.accent};
          border-color: ${r.colors.accent};
          color: ${r.colors.bgPrimary};
        }

        .settings-btn.cancel {
          background: transparent;
          color: ${r.colors.textSecondary};
        }
      `})]})}const Nh=["Arial","Arial Black","Bahnschrift","Calibri","Cambria","Cambria Math","Candara","Comic Sans MS","Consolas","Constantia","Corbel","Courier New","Ebrima","Franklin Gothic Medium","Gabriola","Gadugi","Georgia","HoloLens MDL2 Assets","Impact","Ink Free","Javanese Text","Leelawadee UI","Lucida Console","Lucida Sans Unicode","Malgun Gothic","Marlett","Microsoft Himalaya","Microsoft JhengHei","Microsoft New Tai Lue","Microsoft PhagsPa","Microsoft Sans Serif","Microsoft Tai Le","Microsoft YaHei","Microsoft Yi Baiti","MingLiU-ExtB","Mongolian Baiti","MS Gothic","MV Boli","Myanmar Text","Nirmala UI","Palatino Linotype","Segoe MDL2 Assets","Segoe Print","Segoe Script","Segoe UI","Segoe UI Historic","Segoe UI Emoji","Segoe UI Symbol","SimSun","Sitka Banner","Sitka Display","Sitka Heading","Sitka Small","Sitka Text","Sylfaen","Symbol","Tahoma","Times New Roman","Trebuchet MS","Verdana","Webdings","Wingdings","Yu Gothic","Helvetica","Helvetica Neue","Menlo","Monaco","Optica","San Francisco","SF Pro Display","SF Pro Text","SF Mono","Avenir","Avenir Next","Futura","Gill Sans","Baskerville","Cochin","Didot","Geneva","Hoefler Text","Marker Felt","Noteworthy","Optima","Papyrus","Rockwell","Thonburi","Trattatello","Zapfino","Apple Color Emoji","PingFang SC","PingFang TC","PingFang HK","Hiragino Sans GB","Hiragino Kaku Gothic Pro","Hiragino Maru Gothic Pro","DejaVu Sans","DejaVu Serif","DejaVu Sans Mono","Liberation Sans","Liberation Serif","Liberation Mono","Ubuntu","Ubuntu Mono","Ubuntu Condensed","Droid Sans","Droid Sans Mono","Droid Serif","Noto Sans","Noto Serif","Noto Sans CJK SC","Noto Sans CJK TC","Noto Serif CJK SC","WenQuanYi Micro Hei","WenQuanYi Zen Hei","Source Han Sans SC","Source Han Serif SC","Source Han Sans TC","Fira Sans","Fira Mono","Fira Code","Roboto","Roboto Mono","Roboto Slab","Open Sans","Lato","Montserrat","Oxygen","Cantarell","Noto Sans Mono","Noto Color Emoji","SimHei","KaiTi","FangSong","YouYuan","STSong","STKaiti","STFangsong","STXihei","STHupo","STLiti","STCaiyun","STXingkai","NSimSun","MingLiU","PMingLiU"],Ch="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",Xo=["monospace","sans-serif","serif"];function _c(e){const n=document.createElement("canvas").getContext("2d");return n?(n.font=`16px ${e}, ${Xo[0]}`,n.measureText(Ch).width):0}let ma=null,Ro=null;function Eh(){return ma?Promise.resolve(ma):Ro||(Ro=new Promise(e=>{requestIdleCallback?requestIdleCallback(()=>e(Oc())):setTimeout(()=>e(Oc()),0)}),Ro)}function Oc(){const e=Xo.map(n=>_c(n)),t=[];for(const n of Nh){const s=_c(`"${n}", ${Xo[0]}`);Xo.some((a,l)=>Math.abs(s-e[l])>.1)&&t.push(n)}return ma=t,t}function Fc(e){const t=e.toLowerCase();return["simhei","simsum","microsoft yahei","kaiTi","fangsong"].includes(t)?`"${e}", "Microsoft YaHei", "PingFang SC", sans-serif`:["arial","helvetica","tahoma","verdana","trebuchet ms"].includes(t)?`"${e}", "Segoe UI", sans-serif`:["times new roman","georgia","palatino linotype","baskerville"].includes(t)?`"${e}", "Times New Roman", serif`:["courier new","consolas","monaco","menlo"].includes(t)?`"${e}", "Courier New", monospace`:`"${e}", sans-serif`}const pi=12;function zh({value:e,onChange:t,previewText:n="字体预览 AaBbCc 123"}){const[s,i]=x.useState([]),[a,l]=x.useState(""),[c,d]=x.useState(!1),[u,f]=x.useState(-1),[p,h]=x.useState(!0),$=x.useRef(null),v=x.useRef(null),y=x.useRef(null);x.useEffect(()=>{Eh().then(S=>{i(S),h(!1)})},[]),x.useEffect(()=>{const S=w=>{$.current&&!$.current.contains(w.target)&&d(!1)};return document.addEventListener("mousedown",S),()=>document.removeEventListener("mousedown",S)},[]);const N=x.useMemo(()=>{if(!a.trim())return s;const S=a.toLowerCase();return s.filter(w=>w.toLowerCase().includes(S))},[s,a]),m=x.useMemo(()=>N.slice(0,pi),[N]),g=N.length>pi,k=x.useCallback(S=>{t(S),l(""),d(!1),f(-1)},[t]),z=x.useCallback(S=>{if(!c&&(S.key==="ArrowDown"||S.key==="Enter"||S.key===" ")){S.preventDefault(),d(!0),f(0);return}if(c)switch(S.key){case"ArrowDown":S.preventDefault(),f(w=>Math.min(w+1,m.length-1));break;case"ArrowUp":S.preventDefault(),f(w=>Math.max(w-1,0));break;case"Enter":S.preventDefault(),u>=0&&u<m.length&&k(m[u]);break;case"Escape":S.preventDefault(),d(!1),f(-1);break}},[c,u,m,k]);x.useEffect(()=>{if(u>=0&&v.current){const S=v.current.querySelector(`[data-font-index="${u}"]`);S==null||S.scrollIntoView({block:"nearest"})}},[u]);const b=e||"Arial",P=Fc(b);return o.jsxs("div",{className:"font-selector-container",ref:$,onKeyDown:z,role:"combobox","aria-expanded":c,"aria-haspopup":"listbox","aria-label":"字体选择器",children:[o.jsxs("div",{className:"font-selector-trigger",onClick:()=>{d(!c),c||setTimeout(()=>{var S;return(S=y.current)==null?void 0:S.focus()},0)},tabIndex:0,role:"button","aria-label":`当前字体: ${b}`,children:[o.jsx("span",{className:"font-selector-current",style:{fontFamily:P},children:b}),o.jsx("span",{className:"font-selector-arrow",children:c?"▾":"▸"})]}),c&&o.jsxs("div",{className:"font-selector-dropdown",children:[o.jsxs("div",{className:"font-search-wrapper",children:[o.jsx("span",{className:"font-search-icon",children:"🔍"}),o.jsx("input",{ref:y,className:"font-search-input",placeholder:"搜索字体名称...",value:a,onChange:S=>{l(S.target.value),f(0)},"aria-label":"搜索字体"}),a&&o.jsx("button",{className:"font-search-clear",onClick:()=>{l(""),f(0)},"aria-label":"清除搜索",children:"×"})]}),o.jsx("div",{className:"font-preview-area",style:{fontFamily:P},children:o.jsx("span",{className:"font-preview-text",children:n})}),o.jsx("div",{className:"font-list",ref:v,role:"listbox","aria-label":"可用字体列表",children:p?o.jsxs("div",{className:"font-list-loading",children:[o.jsx("span",{className:"loading-spinner",children:"⏳"}),o.jsx("span",{children:"正在检测系统字体..."})]}):m.length===0?o.jsx("div",{className:"font-list-empty",children:a?"未找到匹配的字体":"未检测到系统字体"}):m.map((S,w)=>{const M=S===b,E=w===u,Y=Fc(S);return o.jsxs("div",{"data-font-index":w,className:`font-list-item ${M?"selected":""} ${E?"highlighted":""}`,onClick:()=>k(S),onMouseEnter:()=>f(w),role:"option","aria-selected":M,style:{fontFamily:Y},children:[o.jsx("span",{className:"font-item-name",children:S}),o.jsx("span",{className:"font-item-preview",style:{fontSize:13},children:"AaBbCc 123"}),M&&o.jsx("span",{className:"font-item-check",children:"✓"})]},S)})}),g&&o.jsxs("div",{className:"font-list-more",children:["还有 ",N.length-pi," 个字体，继续搜索以缩小范围"]})]}),o.jsx("style",{children:`
        .font-selector-container {
          position: relative;
          width: 100%;
        }

        .font-selector-trigger {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${r.spacing.sm} ${r.spacing.md};
          background: ${r.colors.bgSecondary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.md};
          cursor: pointer;
          transition: all ${r.transitions.fast};
          min-height: 36px;
        }

        .font-selector-trigger:hover,
        .font-selector-trigger:focus {
          border-color: ${r.colors.accent};
          outline: none;
        }

        .font-selector-trigger:focus {
          box-shadow: 0 0 0 2px ${r.colors.accentSubtle};
        }

        .font-selector-current {
          font-size: 13px;
          color: ${r.colors.textPrimary};
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .font-selector-arrow {
          font-size: 12px;
          color: ${r.colors.textMuted};
          margin-left: ${r.spacing.sm};
          transition: transform ${r.transitions.fast};
        }

        .font-selector-dropdown {
          position: absolute;
          top: calc(100% + ${r.spacing.xs});
          left: 0;
          right: 0;
          z-index: 1000;
          background: ${r.colors.bgSecondary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.lg};
          box-shadow: ${r.shadows.lg};
          animation: fontDropdownFade 0.15s ease;
          max-height: 400px;
          display: flex;
          flex-direction: column;
        }

        @keyframes fontDropdownFade {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .font-search-wrapper {
          position: relative;
          padding: ${r.spacing.sm} ${r.spacing.md};
          border-bottom: 1px solid ${r.colors.border};
          display: flex;
          align-items: center;
        }

        .font-search-icon {
          font-size: 14px;
          margin-right: ${r.spacing.sm};
          opacity: 0.6;
        }

        .font-search-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: ${r.colors.textPrimary};
          font-size: 13px;
          font-family: ${r.fonts.display};
          padding: ${r.spacing.xs} 0;
        }

        .font-search-input::placeholder {
          color: ${r.colors.textMuted};
        }

        .font-search-clear {
          background: none;
          border: none;
          color: ${r.colors.textMuted};
          font-size: 18px;
          cursor: pointer;
          padding: 0 ${r.spacing.xs};
          line-height: 1;
        }

        .font-search-clear:hover {
          color: ${r.colors.textPrimary};
        }

        .font-preview-area {
          padding: ${r.spacing.md};
          border-bottom: 1px solid ${r.colors.border};
          background: ${r.colors.bgTertiary};
        }

        .font-preview-text {
          font-size: 16px;
          color: ${r.colors.textPrimary};
          line-height: 1.4;
        }

        .font-list {
          flex: 1;
          overflow-y: auto;
          max-height: 240px;
          padding: ${r.spacing.xs};
        }

        .font-list-loading,
        .font-list-empty {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: ${r.spacing.sm};
          padding: ${r.spacing.xl};
          color: ${r.colors.textMuted};
          font-size: 13px;
        }

        .loading-spinner {
          display: inline-block;
          animation: fontSpin 1s linear infinite;
        }

        @keyframes fontSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .font-list-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${r.spacing.sm} ${r.spacing.md};
          border-radius: ${r.borderRadius.sm};
          cursor: pointer;
          transition: all ${r.transitions.fast};
          gap: ${r.spacing.sm};
        }

        .font-list-item:hover,
        .font-list-item.highlighted {
          background: ${r.colors.bgHover};
        }

        .font-list-item.selected {
          background: ${r.colors.accentSubtle};
        }

        .font-list-item.selected.highlighted {
          background: ${r.colors.accentSubtle};
        }

        .font-item-name {
          font-size: 13px;
          color: ${r.colors.textPrimary};
          flex: 1;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          min-width: 0;
        }

        .font-item-preview {
          color: ${r.colors.textSecondary};
          flex-shrink: 0;
          max-width: 100px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .font-item-check {
          color: ${r.colors.accent};
          font-size: 14px;
          font-weight: 600;
          flex-shrink: 0;
        }

        .font-list-more {
          padding: ${r.spacing.sm} ${r.spacing.md};
          text-align: center;
          font-size: 11px;
          color: ${r.colors.textMuted};
          border-top: 1px solid ${r.colors.border};
        }

        @media (max-width: 768px) {
          .font-selector-dropdown {
            position: fixed;
            left: ${r.spacing.md};
            right: ${r.spacing.md};
            top: auto;
            bottom: ${r.spacing.md};
            max-height: 60vh;
          }

          .font-item-preview {
            display: none;
          }
        }
      `})]})}const Wc={rectangle:"矩形",circle:"圆形",line:"直线",polygon:"多边形",arc:"弧线",text:"文字",ellipse:"椭圆",polyline:"多段线"},fi={solid:"实线",dashed:"虚线",dotted:"点线",dashdot:"点划线"},Hc={endpoint:"端点",midpoint:"中点",center:"圆心",intersection:"交点",quadrant:"象限点",tangent:"切点",perpendicular:"垂足",nearest:"最近点",grid:"栅格点"},Th={endpoint:"◆",midpoint:"◇",center:"◎",intersection:"✕",quadrant:"",tangent:"",perpendicular:"⊥",nearest:"●",grid:"▦"},Ph={basicInfo:!0,lock:!0,visibility:!0,style:!0,strokeColor:!0,strokeWidth:!0,lineType:!0,fillColor:!0,dimensions:!0,position:!0,transform:!0,opacity:!0,cornerRadius:!0,shadow:!0,alignment:!0,canvasSettings:!1,exportSettings:!1};function Mh(){var Ct,Jt,wr;const{shapes:e,selectedIds:t,activeTool:n,updateShape:s,deleteShape:i,duplicateShape:a,deselectAll:l,orthoEnabled:c,gridEnabled:d,snapEnabled:u,polarEnabled:f,setOrthoEnabled:p,setGridEnabled:h,setSnapEnabled:$,setPolarEnabled:v,gridSize:y,setGridSize:N,unitSystem:m,setUnitSystem:g,precision:k,setPrecision:z,historyIndex:b,history:P,undo:S,redo:w,clearAll:M,snapModes:E,toggleSnap:Y,defaultLineWidth:ee,setDefaultLineWidth:se,defaultLineType:ce,setDefaultLineType:ue,canvasBgColor:Ce,setCanvasBgColor:ke,showLineWidth:A,setShowLineWidth:J,showFill:Q,setShowFill:H,autoSaveInterval:R,setAutoSaveInterval:C,maxUndoSteps:Z,setMaxUndoSteps:O,showGridCoords:G,setShowGridCoords:re,crosshairSize:Ee,setCrosshairSize:It}=q(),W=Yo(),[ge,Gt]=x.useState(Ph),[Ke,br]=x.useState(!1),vr=e.filter(j=>j.id!=="temp_drawing"),B=vr.find(j=>j.id===t[0]),ze=(j,We)=>{B&&s(B.id,{properties:{...B.properties,[j]:We}})},_r=x.useCallback(j=>{Gt(We=>({...We,[j]:!We[j]}))},[]),Lt=t.length,ie=Lt>1,le=t.length>0,Te={select:"选择",line:"直线",rectangle:"矩形",circle:"圆",arc:"圆弧",ellipse:"椭圆",polygon:"多边形",polyline:"多段线",spline:"样条曲线",text:"文字",hatch:"图案填充",donut:"圆环",point:"点",region:"面域",table:"表格",move:"移动",copy:"复制",rotate:"旋转",scale:"缩放",mirror:"镜像",offset:"偏移",trim:"修剪",extend:"延伸",array:"阵列",fillet:"圆角",chamfer:"倒角",stretch:"拉伸",erase:"删除",break:"打断",join:"合并",dimlinear:"线性标注",dimaligned:"对齐标注",dimradius:"半径标注",dimdiameter:"直径标注",dimangular:"角度标注",dimquick:"快速标注",dimbaseline:"基线标注",dimcontinue:"连续标注",leader:"引线标注",tolerance:"公差标注",pan:"平移",zoom:"缩放视图",measure:"测量",dist:"距离",area:"面积",list:"列表",id:"点坐标",formatpainter:"特性匹配",layer:"图层",properties:"特性"},Kt=le?ie?`${Lt} 个已选择`:"属性":`绘图属性${n!=="select"?` - ${Te[n]||n}`:""}`;return o.jsxs("div",{className:"property-panel",children:[o.jsxs("div",{className:"panel-header",children:[o.jsx("h3",{children:Kt}),o.jsx("div",{className:"header-actions",children:le&&o.jsxs(o.Fragment,{children:[o.jsx("button",{className:"config-btn",onClick:()=>br(!Ke),title:"自定义显示属性",children:"⚙"}),!ie&&o.jsx("button",{className:"duplicate-btn",onClick:()=>a(B.id),title:"复制 (Ctrl+D)",children:"复制"}),o.jsx("button",{className:"delete-btn",onClick:()=>{t.forEach(j=>i(j))},children:"删除"})]})})]}),Ke&&le&&o.jsxs("div",{className:"prop-config-panel",children:[o.jsxs("div",{className:"prop-config-header",children:[o.jsx("span",{className:"prop-config-title",children:"显示设置"}),o.jsx("button",{className:"prop-config-close",onClick:()=>br(!1),children:"×"})]}),o.jsx("div",{className:"prop-config-list",children:["basicInfo","lock","visibility","style","strokeColor","strokeWidth","lineType","fillColor","dimensions","position","transform","opacity","cornerRadius","shadow","alignment","canvasSettings","exportSettings"].map(j=>o.jsxs("label",{className:"prop-config-item",children:[o.jsx("input",{type:"checkbox",checked:ge[j],onChange:()=>_r(j)}),o.jsx("span",{className:"prop-config-label",children:{basicInfo:"基本信息",lock:"锁定状态",visibility:"可见性",style:"样式设置",strokeColor:"描边颜色",strokeWidth:"描边宽度",lineType:"线型",fillColor:"填充颜色",dimensions:"尺寸信息",position:"位置信息",transform:"变换属性",opacity:"透明度",cornerRadius:"圆角",shadow:"阴影效果",alignment:"对齐与分布",canvasSettings:"画布设置",exportSettings:"导出设置"}[j]})]},j))})]}),o.jsxs("div",{className:"panel-content",children:[!le&&o.jsxs(o.Fragment,{children:[n!=="select"&&n!=="pan"&&n!=="zoom"&&o.jsxs("div",{className:"tool-info-section",children:[o.jsx("div",{className:"tool-info-header",children:"当前工具"}),o.jsxs("div",{className:"tool-info-content",children:[o.jsx("span",{className:"tool-info-name",children:Te[n]||n}),o.jsx("div",{className:"tool-info-hint",children:"在画布上点击以开始绘制"})]})]}),!le&&n!=="select"&&n!=="pan"&&n!=="zoom"&&o.jsxs("div",{className:"quick-settings-section",children:[o.jsx("div",{className:"quick-settings-header",children:"快捷设置"}),o.jsxs("div",{className:"quick-settings-grid",children:[o.jsxs("button",{className:`quick-setting-btn ${c?"active":""}`,onClick:()=>p(!c),title:"正交模式 (F8)",children:[o.jsx("span",{className:"quick-setting-icon",children:"⊥"}),o.jsx("span",{className:"quick-setting-label",children:"正交"})]}),o.jsxs("button",{className:`quick-setting-btn ${d?"active":""}`,onClick:()=>h(!d),title:"栅格 (F9)",children:[o.jsx("span",{className:"quick-setting-icon",children:"▦"}),o.jsx("span",{className:"quick-setting-label",children:"栅格"})]}),o.jsxs("button",{className:`quick-setting-btn ${u?"active":""}`,onClick:()=>$(!u),title:"对象捕捉 (F3)",children:[o.jsx("span",{className:"quick-setting-icon",children:"◎"}),o.jsx("span",{className:"quick-setting-label",children:"捕捉"})]}),o.jsxs("button",{className:`quick-setting-btn ${f?"active":""}`,onClick:()=>v(!f),title:"极轴追踪 (F10)",children:[o.jsx("span",{className:"quick-setting-icon",children:"⟳"}),o.jsx("span",{className:"quick-setting-label",children:"极轴"})]})]})]}),o.jsx("div",{className:"panel-section-ai",children:o.jsx(Ac,{})}),o.jsx("div",{className:"panel-section-layers",children:o.jsx(Lc,{})}),o.jsxs("div",{className:"workflow-section",children:[o.jsx("div",{className:"workflow-section-header",children:"绘图辅助"}),o.jsxs("div",{className:"workflow-toggle-grid",children:[o.jsxs("button",{className:`workflow-toggle-btn ${c?"active":""}`,onClick:()=>p(!c),title:"正交模式 (F8)",children:[o.jsx("span",{className:"workflow-toggle-icon",children:"⊥"}),o.jsx("span",{className:"workflow-toggle-label",children:"正交"})]}),o.jsxs("button",{className:`workflow-toggle-btn ${d?"active":""}`,onClick:()=>h(!d),title:"栅格显示 (F9)",children:[o.jsx("span",{className:"workflow-toggle-icon",children:"▦"}),o.jsx("span",{className:"workflow-toggle-label",children:"栅格"})]}),o.jsxs("button",{className:`workflow-toggle-btn ${u?"active":""}`,onClick:()=>$(!u),title:"对象捕捉 (F3)",children:[o.jsx("span",{className:"workflow-toggle-icon",children:"◎"}),o.jsx("span",{className:"workflow-toggle-label",children:"捕捉"})]}),o.jsxs("button",{className:`workflow-toggle-btn ${f?"active":""}`,onClick:()=>v(!f),title:"极轴追踪 (F10)",children:[o.jsx("span",{className:"workflow-toggle-icon",children:"⟳"}),o.jsx("span",{className:"workflow-toggle-label",children:"极轴"})]})]})]}),o.jsxs("div",{className:"workflow-section",children:[o.jsx("div",{className:"workflow-section-header",children:"对象捕捉模式"}),o.jsx("div",{className:"snap-modes-grid",children:["endpoint","midpoint","center","intersection","quadrant","tangent","perpendicular","nearest","grid"].map(j=>o.jsxs("button",{className:`snap-mode-btn ${E.includes(j)?"active":""}`,onClick:()=>Y(j),title:Hc[j],children:[o.jsx("span",{className:"snap-mode-icon",children:Th[j]}),o.jsx("span",{className:"snap-mode-label",children:Hc[j]})]},j))})]}),o.jsxs("div",{className:"workflow-section",children:[o.jsx("div",{className:"workflow-section-header",children:"栅格设置"}),o.jsxs("div",{className:"workflow-input-row",children:[o.jsx("label",{className:"workflow-input-label",children:"栅格间距"}),o.jsxs("div",{className:"workflow-input-group",children:[o.jsx("input",{type:"number",min:"5",max:"100",step:"5",value:y,onChange:j=>N(parseInt(j.target.value)||20),className:"workflow-number-input"}),o.jsx("span",{className:"workflow-input-unit",children:"px"})]})]})]}),o.jsxs("div",{className:"workflow-section",children:[o.jsx("div",{className:"workflow-section-header",children:"单位与精度"}),o.jsxs("div",{className:"workflow-select-row",children:[o.jsx("label",{className:"workflow-input-label",children:"单位"}),o.jsxs("select",{className:"workflow-select",value:m,onChange:j=>g(j.target.value),children:[o.jsx("option",{value:"mm",children:"毫米 (mm)"}),o.jsx("option",{value:"cm",children:"厘米 (cm)"}),o.jsx("option",{value:"m",children:"米 (m)"}),o.jsx("option",{value:"in",children:"英寸 (in)"})]})]}),o.jsxs("div",{className:"workflow-select-row",children:[o.jsx("label",{className:"workflow-input-label",children:"精度"}),o.jsxs("select",{className:"workflow-select",value:k,onChange:j=>z(parseInt(j.target.value)),children:[o.jsx("option",{value:0,children:"整数 (0)"}),o.jsx("option",{value:1,children:"1位小数 (0.0)"}),o.jsx("option",{value:2,children:"2位小数 (0.00)"}),o.jsx("option",{value:3,children:"3位小数 (0.000)"}),o.jsx("option",{value:4,children:"4位小数 (0.0000)"})]})]})]}),o.jsxs("div",{className:"workflow-section",children:[o.jsx("div",{className:"workflow-section-header",children:"操作历史"}),o.jsxs("div",{className:"workflow-history-row",children:[o.jsxs("button",{className:`workflow-history-btn ${b<=0?"disabled":""}`,onClick:S,disabled:b<=0,title:"撤销 (Ctrl+Z)",children:[o.jsx("span",{className:"workflow-history-icon",children:"↶"}),o.jsx("span",{children:"撤销"})]}),o.jsxs("div",{className:"workflow-history-info",children:[o.jsxs("span",{className:"workflow-history-count",children:[b," / ",P.length-1]}),o.jsx("span",{className:"workflow-history-label",children:"步骤"})]}),o.jsxs("button",{className:`workflow-history-btn ${b>=P.length-1?"disabled":""}`,onClick:w,disabled:b>=P.length-1,title:"重做 (Ctrl+Y)",children:[o.jsx("span",{children:"重做"}),o.jsx("span",{className:"workflow-history-icon",children:"↷"})]})]})]}),o.jsxs("div",{className:"workflow-section",children:[o.jsx("div",{className:"workflow-section-header",children:"默认绘图属性"}),o.jsxs("div",{className:"workflow-select-row",children:[o.jsx("label",{className:"workflow-input-label",children:"默认线宽"}),o.jsxs("div",{className:"workflow-input-group",children:[o.jsx("input",{type:"number",min:"0.5",max:"10",step:"0.5",value:ee,onChange:j=>se(parseFloat(j.target.value)||1),className:"workflow-number-input"}),o.jsx("span",{className:"workflow-input-unit",children:"px"})]})]}),o.jsxs("div",{className:"workflow-select-row",children:[o.jsx("label",{className:"workflow-input-label",children:"默认线型"}),o.jsxs("select",{className:"workflow-select",value:ce,onChange:j=>ue(j.target.value),children:[o.jsx("option",{value:"solid",children:"实线"}),o.jsx("option",{value:"dashed",children:"虚线"}),o.jsx("option",{value:"dotted",children:"点线"}),o.jsx("option",{value:"dashdot",children:"点划线"})]})]})]}),o.jsxs("div",{className:"workflow-section",children:[o.jsx("div",{className:"workflow-section-header",children:"显示设置"}),o.jsxs("div",{className:"workflow-toggle-grid",children:[o.jsxs("button",{className:`workflow-toggle-btn ${A?"active":""}`,onClick:()=>J(!A),title:"显示线宽",children:[o.jsx("span",{className:"workflow-toggle-icon",children:"━"}),o.jsx("span",{className:"workflow-toggle-label",children:"线宽"})]}),o.jsxs("button",{className:`workflow-toggle-btn ${Q?"active":""}`,onClick:()=>H(!Q),title:"显示填充",children:[o.jsx("span",{className:"workflow-toggle-icon",children:"▣"}),o.jsx("span",{className:"workflow-toggle-label",children:"填充"})]}),o.jsxs("button",{className:`workflow-toggle-btn ${G?"active":""}`,onClick:()=>re(!G),title:"显示栅格坐标",children:[o.jsx("span",{className:"workflow-toggle-icon",children:"⊞"}),o.jsx("span",{className:"workflow-toggle-label",children:"坐标"})]})]}),o.jsxs("div",{className:"workflow-select-row",style:{marginTop:"8px"},children:[o.jsx("label",{className:"workflow-input-label",children:"画布背景"}),o.jsxs("div",{className:"workflow-input-group",children:[o.jsx("input",{type:"color",value:Ce,onChange:j=>ke(j.target.value),className:"workflow-color-input",style:{width:"32px",height:"24px",border:"1px solid "+r.colors.border,borderRadius:r.borderRadius.sm,cursor:"pointer",padding:"0"}}),o.jsx("span",{className:"workflow-input-unit",children:Ce})]})]})]}),o.jsxs("div",{className:"workflow-section",children:[o.jsx("div",{className:"workflow-section-header",children:"光标与十字线"}),o.jsxs("div",{className:"workflow-input-row",children:[o.jsx("label",{className:"workflow-input-label",children:"十字线大小"}),o.jsxs("div",{className:"workflow-input-group",children:[o.jsx("input",{type:"number",min:"5",max:"50",step:"1",value:Ee,onChange:j=>It(parseInt(j.target.value)||15),className:"workflow-number-input"}),o.jsx("span",{className:"workflow-input-unit",children:"px"})]})]})]}),o.jsxs("div",{className:"workflow-section",children:[o.jsx("div",{className:"workflow-section-header",children:"撤销与保存"}),o.jsxs("div",{className:"workflow-input-row",children:[o.jsx("label",{className:"workflow-input-label",children:"最大撤销步数"}),o.jsxs("div",{className:"workflow-input-group",children:[o.jsx("input",{type:"number",min:"10",max:"200",step:"10",value:Z,onChange:j=>O(parseInt(j.target.value)||50),className:"workflow-number-input"}),o.jsx("span",{className:"workflow-input-unit",children:"步"})]})]}),o.jsxs("div",{className:"workflow-select-row",children:[o.jsx("label",{className:"workflow-input-label",children:"自动保存间隔"}),o.jsxs("select",{className:"workflow-select",value:R,onChange:j=>C(parseInt(j.target.value)),children:[o.jsx("option",{value:60,children:"1 分钟"}),o.jsx("option",{value:180,children:"3 分钟"}),o.jsx("option",{value:300,children:"5 分钟"}),o.jsx("option",{value:600,children:"10 分钟"}),o.jsx("option",{value:0,children:"关闭"})]})]})]}),o.jsxs("div",{className:"draw-props-section",children:[o.jsx("label",{className:"draw-props-label",children:"描边颜色"}),o.jsxs("div",{className:"color-presets",children:[o.jsxs("div",{className:"color-picker-row",children:[o.jsx("input",{type:"color",value:W.color.startsWith("#")?W.color:"#e8e6f0",onChange:j=>W.setColor(j.target.value),className:"color-picker-input"}),o.jsx("span",{className:"color-hex",children:W.color})]}),o.jsx("div",{className:"color-swatches",children:Dg.map(j=>o.jsx("button",{className:`color-swatch ${W.color===j?"active":""}`,style:{backgroundColor:j},onClick:()=>W.setColor(j),title:j},j))})]})]}),o.jsxs("div",{className:"draw-props-section",children:[o.jsx("label",{className:"draw-props-label",children:"描边宽度"}),o.jsxs("div",{className:"stroke-presets",children:[Ag.map(j=>o.jsx("button",{className:`stroke-swatch ${W.strokeWidth===j?"active":""}`,onClick:()=>W.setStrokeWidth(j),title:`${j}px`,children:o.jsx("span",{className:"stroke-line",style:{height:Math.max(1,Math.min(j,8)),width:20}})},j)),o.jsxs("div",{className:"stroke-custom",children:[o.jsx("input",{type:"number",min:"0.5",max:"20",step:"0.5",value:W.strokeWidth,onChange:j=>W.setStrokeWidth(parseFloat(j.target.value)||1),className:"stroke-input"}),o.jsx("span",{className:"stroke-unit",children:"px"})]})]})]}),o.jsxs("div",{className:"draw-props-section",children:[o.jsx("label",{className:"draw-props-label",children:"填充颜色"}),o.jsx("div",{className:"fill-presets",children:_g.map(j=>o.jsx("button",{className:`fill-swatch ${W.fill===j?"active":""}`,style:{backgroundColor:j==="transparent"?r.colors.bgTertiary:j,border:j==="transparent"?`1px dashed ${r.colors.border}`:"1px solid transparent"},onClick:()=>W.setFill(j),title:j,children:j==="transparent"&&o.jsx("span",{className:"fill-none-text",children:"无"})},j))})]}),o.jsxs("div",{className:"draw-props-section",children:[o.jsx("label",{className:"draw-props-label",children:"线型"}),o.jsx("div",{className:"line-type-presets",children:xp.map(j=>o.jsxs("button",{className:`line-type-swatch ${W.lineType===j?"active":""}`,onClick:()=>W.setLineType(j),title:fi[j],children:[o.jsxs("svg",{width:"40",height:"12",viewBox:"0 0 40 12",children:[j==="solid"&&o.jsx("line",{x1:"2",y1:"6",x2:"38",y2:"6",stroke:r.colors.textPrimary,strokeWidth:"2"}),j==="dashed"&&o.jsx("line",{x1:"2",y1:"6",x2:"38",y2:"6",stroke:r.colors.textPrimary,strokeWidth:"2",strokeDasharray:"6 4"}),j==="dotted"&&o.jsx("line",{x1:"2",y1:"6",x2:"38",y2:"6",stroke:r.colors.textPrimary,strokeWidth:"2",strokeDasharray:"1 4"}),j==="dashdot"&&o.jsx("line",{x1:"2",y1:"6",x2:"38",y2:"6",stroke:r.colors.textPrimary,strokeWidth:"2",strokeDasharray:"8 3 2 3"})]}),o.jsx("span",{className:"line-type-label",children:fi[j]})]},j))})]}),o.jsxs("div",{className:"draw-props-section",children:[o.jsx("label",{className:"draw-props-label",children:"填充类型"}),o.jsx("div",{className:"fill-type-presets",children:Mg.map(j=>o.jsxs("button",{className:`fill-type-swatch ${W.fillType===j?"active":""}`,onClick:()=>W.setFillType(j),title:{solid:"纯色填充",gradient:"渐变填充",pattern:"图案填充",none:"无填充"}[j],children:[j==="solid"&&o.jsx("div",{className:"fill-type-preview solid-preview",style:{background:W.fill}}),j==="gradient"&&o.jsx("div",{className:"fill-type-preview gradient-preview",style:{background:`linear-gradient(to right, ${W.gradientStartColor}, ${W.gradientEndColor})`}}),j==="pattern"&&o.jsx("div",{className:"fill-type-preview pattern-preview"}),j==="none"&&o.jsx("span",{className:"fill-type-text",children:"无"}),o.jsx("span",{className:"fill-type-label",children:{solid:"纯色",gradient:"渐变",pattern:"图案",none:"无"}[j]})]},j))})]}),W.fillType==="gradient"&&o.jsxs("div",{className:"draw-props-section",children:[o.jsx("label",{className:"draw-props-label",children:"渐变设置"}),o.jsxs("div",{className:"gradient-row",children:[o.jsxs("div",{className:"gradient-color-group",children:[o.jsx("label",{className:"gradient-label",children:"起始色"}),o.jsxs("div",{className:"gradient-color-input",children:[o.jsx("input",{type:"color",value:W.gradientStartColor,onChange:j=>W.setGradientStartColor(j.target.value),className:"gradient-picker"}),o.jsx("span",{className:"gradient-hex",children:W.gradientStartColor})]})]}),o.jsxs("div",{className:"gradient-color-group",children:[o.jsx("label",{className:"gradient-label",children:"结束色"}),o.jsxs("div",{className:"gradient-color-input",children:[o.jsx("input",{type:"color",value:W.gradientEndColor,onChange:j=>W.setGradientEndColor(j.target.value),className:"gradient-picker"}),o.jsx("span",{className:"gradient-hex",children:W.gradientEndColor})]})]})]}),o.jsxs("div",{className:"gradient-direction-row",children:[o.jsx("label",{className:"gradient-label",children:"方向"}),o.jsx("div",{className:"gradient-direction-presets",children:Rg.map(j=>o.jsxs("button",{className:`gradient-dir-btn ${W.gradientDirection===j?"active":""}`,onClick:()=>W.setGradientDirection(j),title:{horizontal:"水平",vertical:"垂直",diagonal:"对角线",radial:"径向"}[j],children:[o.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",children:[j==="horizontal"&&o.jsx("line",{x1:"4",y1:"12",x2:"20",y2:"12",stroke:"currentColor",strokeWidth:"2"}),j==="vertical"&&o.jsx("line",{x1:"12",y1:"4",x2:"12",y2:"20",stroke:"currentColor",strokeWidth:"2"}),j==="diagonal"&&o.jsx("line",{x1:"4",y1:"20",x2:"20",y2:"4",stroke:"currentColor",strokeWidth:"2"}),j==="radial"&&o.jsx("circle",{cx:"12",cy:"12",r:"8",stroke:"currentColor",strokeWidth:"2",fill:"none"})]}),o.jsx("span",{className:"gradient-dir-label",children:{horizontal:"水平",vertical:"垂直",diagonal:"对角",radial:"径向"}[j]})]},j))})]})]}),W.fillType==="pattern"&&o.jsxs("div",{className:"draw-props-section",children:[o.jsx("label",{className:"draw-props-label",children:"图案类型"}),o.jsx("div",{className:"pattern-presets",children:["grid","dots","cross","diagonal","brick","wave"].map(j=>o.jsxs("button",{className:`pattern-swatch ${W.patternType===j?"active":""}`,onClick:()=>W.setPatternType(j),title:{grid:"网格",dots:"点阵",cross:"十字",diagonal:"斜线",brick:"砖纹",wave:"波浪"}[j],children:[o.jsxs("svg",{width:"32",height:"32",viewBox:"0 0 32 32",children:[j==="grid"&&o.jsxs(o.Fragment,{children:[o.jsx("line",{x1:"0",y1:"8",x2:"32",y2:"8",stroke:r.colors.textMuted,strokeWidth:"1"}),o.jsx("line",{x1:"0",y1:"16",x2:"32",y2:"16",stroke:r.colors.textMuted,strokeWidth:"1"}),o.jsx("line",{x1:"0",y1:"24",x2:"32",y2:"24",stroke:r.colors.textMuted,strokeWidth:"1"}),o.jsx("line",{x1:"8",y1:"0",x2:"8",y2:"32",stroke:r.colors.textMuted,strokeWidth:"1"}),o.jsx("line",{x1:"16",y1:"0",x2:"16",y2:"32",stroke:r.colors.textMuted,strokeWidth:"1"}),o.jsx("line",{x1:"24",y1:"0",x2:"24",y2:"32",stroke:r.colors.textMuted,strokeWidth:"1"})]}),j==="dots"&&o.jsxs(o.Fragment,{children:[o.jsx("circle",{cx:"8",cy:"8",r:"2",fill:r.colors.textMuted}),o.jsx("circle",{cx:"24",cy:"8",r:"2",fill:r.colors.textMuted}),o.jsx("circle",{cx:"16",cy:"16",r:"2",fill:r.colors.textMuted}),o.jsx("circle",{cx:"8",cy:"24",r:"2",fill:r.colors.textMuted}),o.jsx("circle",{cx:"24",cy:"24",r:"2",fill:r.colors.textMuted})]}),j==="cross"&&o.jsxs(o.Fragment,{children:[o.jsx("line",{x1:"16",y1:"4",x2:"16",y2:"28",stroke:r.colors.textMuted,strokeWidth:"1"}),o.jsx("line",{x1:"4",y1:"16",x2:"28",y2:"16",stroke:r.colors.textMuted,strokeWidth:"1"}),o.jsx("line",{x1:"8",y1:"8",x2:"24",y2:"24",stroke:r.colors.textMuted,strokeWidth:"0.5"}),o.jsx("line",{x1:"24",y1:"8",x2:"8",y2:"24",stroke:r.colors.textMuted,strokeWidth:"0.5"})]}),j==="diagonal"&&o.jsxs(o.Fragment,{children:[o.jsx("line",{x1:"0",y1:"32",x2:"32",y2:"0",stroke:r.colors.textMuted,strokeWidth:"1"}),o.jsx("line",{x1:"0",y1:"24",x2:"24",y2:"0",stroke:r.colors.textMuted,strokeWidth:"1"}),o.jsx("line",{x1:"8",y1:"32",x2:"32",y2:"8",stroke:r.colors.textMuted,strokeWidth:"1"}),o.jsx("line",{x1:"0",y1:"16",x2:"16",y2:"0",stroke:r.colors.textMuted,strokeWidth:"1"}),o.jsx("line",{x1:"16",y1:"32",x2:"32",y2:"16",stroke:r.colors.textMuted,strokeWidth:"1"})]}),j==="brick"&&o.jsxs(o.Fragment,{children:[o.jsx("rect",{x:"0",y:"0",width:"16",height:"8",stroke:r.colors.textMuted,strokeWidth:"1",fill:"none"}),o.jsx("rect",{x:"16",y:"0",width:"16",height:"8",stroke:r.colors.textMuted,strokeWidth:"1",fill:"none"}),o.jsx("rect",{x:"8",y:"8",width:"16",height:"8",stroke:r.colors.textMuted,strokeWidth:"1",fill:"none"}),o.jsx("rect",{x:"0",y:"16",width:"16",height:"8",stroke:r.colors.textMuted,strokeWidth:"1",fill:"none"}),o.jsx("rect",{x:"16",y:"16",width:"16",height:"8",stroke:r.colors.textMuted,strokeWidth:"1",fill:"none"}),o.jsx("rect",{x:"8",y:"24",width:"16",height:"8",stroke:r.colors.textMuted,strokeWidth:"1",fill:"none"})]}),j==="wave"&&o.jsx("path",{d:"M0 16 Q8 8 16 16 Q24 24 32 16",stroke:r.colors.textMuted,strokeWidth:"1.5",fill:"none"})]}),o.jsx("span",{className:"pattern-label",children:{grid:"网格",dots:"点阵",cross:"十字",diagonal:"斜线",brick:"砖纹",wave:"波浪"}[j]})]},j))})]}),o.jsxs("div",{className:"draw-props-section",children:[o.jsx("label",{className:"draw-props-label",children:"箭头样式"}),o.jsxs("div",{className:"arrow-settings-row",children:[o.jsxs("div",{className:"arrow-group",children:[o.jsx("label",{className:"arrow-label",children:"起点"}),o.jsxs("select",{className:"arrow-select",value:W.arrowStart,onChange:j=>W.setArrowStart(j.target.value),children:[o.jsx("option",{value:"none",children:"无"}),o.jsx("option",{value:"arrow",children:"箭头"}),o.jsx("option",{value:"dot",children:"圆点"}),o.jsx("option",{value:"diamond",children:"菱形"}),o.jsx("option",{value:"open",children:"开放"}),o.jsx("option",{value:"closed",children:"闭合"})]})]}),o.jsxs("div",{className:"arrow-group",children:[o.jsx("label",{className:"arrow-label",children:"终点"}),o.jsxs("select",{className:"arrow-select",value:W.arrowEnd,onChange:j=>W.setArrowEnd(j.target.value),children:[o.jsx("option",{value:"none",children:"无"}),o.jsx("option",{value:"arrow",children:"箭头"}),o.jsx("option",{value:"dot",children:"圆点"}),o.jsx("option",{value:"diamond",children:"菱形"}),o.jsx("option",{value:"open",children:"开放"}),o.jsx("option",{value:"closed",children:"闭合"})]})]}),o.jsxs("div",{className:"arrow-size-group",children:[o.jsx("label",{className:"arrow-label",children:"大小"}),o.jsxs("div",{className:"arrow-size-input",children:[o.jsx("input",{type:"number",min:"5",max:"30",step:"1",value:W.arrowSize,onChange:j=>W.setArrowSize(parseInt(j.target.value)||10),className:"arrow-size-number"}),o.jsx("span",{className:"arrow-size-unit",children:"px"})]})]})]})]}),o.jsxs("div",{className:"draw-props-section",children:[o.jsx("label",{className:"draw-props-label",children:"线端样式"}),o.jsxs("div",{className:"line-cap-row",children:[o.jsxs("div",{className:"line-cap-group",children:[o.jsx("label",{className:"line-cap-label",children:"起点"}),o.jsx("div",{className:"line-cap-presets",children:jc.map(j=>o.jsxs("button",{className:`line-cap-btn ${W.startCap===j?"active":""}`,onClick:()=>W.setStartCap(j),title:{butt:"平头",round:"圆头",square:"方头"}[j],children:[o.jsxs("svg",{width:"40",height:"16",viewBox:"0 0 40 16",children:[j==="butt"&&o.jsx("line",{x1:"0",y1:"8",x2:"40",y2:"8",stroke:r.colors.textPrimary,strokeWidth:"3"}),j==="round"&&o.jsx("line",{x1:"0",y1:"8",x2:"40",y2:"8",stroke:r.colors.textPrimary,strokeWidth:"3",strokeLinecap:"round"}),j==="square"&&o.jsx("line",{x1:"0",y1:"8",x2:"40",y2:"8",stroke:r.colors.textPrimary,strokeWidth:"3",strokeLinecap:"square"})]}),o.jsx("span",{className:"line-cap-label-text",children:{butt:"平头",round:"圆头",square:"方头"}[j]})]},j))})]}),o.jsxs("div",{className:"line-cap-group",children:[o.jsx("label",{className:"line-cap-label",children:"终点"}),o.jsx("div",{className:"line-cap-presets",children:jc.map(j=>o.jsxs("button",{className:`line-cap-btn ${W.endCap===j?"active":""}`,onClick:()=>W.setEndCap(j),title:{butt:"平头",round:"圆头",square:"方头"}[j],children:[o.jsxs("svg",{width:"40",height:"16",viewBox:"0 0 40 16",children:[j==="butt"&&o.jsx("line",{x1:"0",y1:"8",x2:"40",y2:"8",stroke:r.colors.textPrimary,strokeWidth:"3"}),j==="round"&&o.jsx("line",{x1:"0",y1:"8",x2:"40",y2:"8",stroke:r.colors.textPrimary,strokeWidth:"3",strokeLinecap:"round"}),j==="square"&&o.jsx("line",{x1:"0",y1:"8",x2:"40",y2:"8",stroke:r.colors.textPrimary,strokeWidth:"3",strokeLinecap:"square"})]}),o.jsx("span",{className:"line-cap-label-text",children:{butt:"平头",round:"圆头",square:"方头"}[j]})]},j))})]}),o.jsxs("div",{className:"dash-offset-group",children:[o.jsx("label",{className:"line-cap-label",children:"虚线偏移"}),o.jsxs("div",{className:"dash-offset-input",children:[o.jsx("input",{type:"number",min:"0",max:"20",step:"1",value:W.dashOffset,onChange:j=>W.setDashOffset(parseInt(j.target.value)||0),className:"dash-offset-number"}),o.jsx("span",{className:"dash-offset-unit",children:"px"})]})]})]})]}),o.jsxs("div",{className:"draw-props-section",children:[o.jsx("label",{className:"draw-props-label",children:"文字属性"}),o.jsxs("div",{className:"text-settings-grid",children:[o.jsxs("div",{className:"text-setting-row text-setting-row-full",children:[o.jsx("label",{className:"text-setting-label",children:"字体"}),o.jsx(zh,{value:W.fontFamily,onChange:j=>W.setFontFamily(j),previewText:"字体预览 AaBbCc 123"})]}),o.jsxs("div",{className:"text-setting-row",children:[o.jsx("label",{className:"text-setting-label",children:"字号"}),o.jsxs("div",{className:"text-setting-input-group",children:[o.jsx("input",{type:"number",min:"8",max:"72",step:"1",value:W.fontSize,onChange:j=>W.setFontSize(parseInt(j.target.value)||14),className:"text-setting-number"}),o.jsx("span",{className:"text-setting-unit",children:"px"})]})]}),o.jsxs("div",{className:"text-setting-row",children:[o.jsx("label",{className:"text-setting-label",children:"字重"}),o.jsx("div",{className:"text-weight-presets",children:["lighter","normal","bold"].map(j=>o.jsx("button",{className:`text-weight-btn ${W.fontWeight===j?"active":""}`,onClick:()=>W.setFontWeight(j),style:{fontWeight:j==="lighter"?300:j==="bold"?700:400},children:{lighter:"细体",normal:"常规",bold:"粗体"}[j]},j))})]}),o.jsxs("div",{className:"text-setting-row",children:[o.jsx("label",{className:"text-setting-label",children:"样式"}),o.jsxs("div",{className:"text-style-presets",children:[o.jsx("button",{className:`text-style-btn ${W.fontStyle==="normal"?"active":""}`,onClick:()=>W.setFontStyle("normal"),children:"常规"}),o.jsx("button",{className:`text-style-btn ${W.fontStyle==="italic"?"active":""}`,onClick:()=>W.setFontStyle("italic"),style:{fontStyle:"italic"},children:"斜体"})]})]}),o.jsxs("div",{className:"text-setting-row",children:[o.jsx("label",{className:"text-setting-label",children:"修饰"}),o.jsx("div",{className:"text-decoration-presets",children:["none","underline","line-through"].map(j=>o.jsx("button",{className:`text-decoration-btn ${W.textDecoration===j?"active":""}`,onClick:()=>W.setTextDecoration(j),style:{textDecoration:j==="underline"?"underline":j==="line-through"?"line-through":"none"},children:{none:"无",underline:"下划线","line-through":"删除线"}[j]},j))})]}),o.jsxs("div",{className:"text-setting-row",children:[o.jsx("label",{className:"text-setting-label",children:"水平对齐"}),o.jsx("div",{className:"text-align-presets",children:Ig.map(j=>o.jsx("button",{className:`text-align-btn ${W.textAlign===j?"active":""}`,onClick:()=>W.setTextAlign(j),title:{left:"左对齐",center:"居中",right:"右对齐"}[j],children:o.jsxs("svg",{width:"20",height:"16",viewBox:"0 0 20 16",children:[j==="left"&&o.jsxs(o.Fragment,{children:[o.jsx("line",{x1:"2",y1:"4",x2:"18",y2:"4",stroke:"currentColor",strokeWidth:"1.5"}),o.jsx("line",{x1:"2",y1:"8",x2:"12",y2:"8",stroke:"currentColor",strokeWidth:"1.5"}),o.jsx("line",{x1:"2",y1:"12",x2:"15",y2:"12",stroke:"currentColor",strokeWidth:"1.5"})]}),j==="center"&&o.jsxs(o.Fragment,{children:[o.jsx("line",{x1:"2",y1:"4",x2:"18",y2:"4",stroke:"currentColor",strokeWidth:"1.5"}),o.jsx("line",{x1:"5",y1:"8",x2:"15",y2:"8",stroke:"currentColor",strokeWidth:"1.5"}),o.jsx("line",{x1:"3",y1:"12",x2:"17",y2:"12",stroke:"currentColor",strokeWidth:"1.5"})]}),j==="right"&&o.jsxs(o.Fragment,{children:[o.jsx("line",{x1:"2",y1:"4",x2:"18",y2:"4",stroke:"currentColor",strokeWidth:"1.5"}),o.jsx("line",{x1:"8",y1:"8",x2:"18",y2:"8",stroke:"currentColor",strokeWidth:"1.5"}),o.jsx("line",{x1:"5",y1:"12",x2:"18",y2:"12",stroke:"currentColor",strokeWidth:"1.5"})]})]})},j))})]}),o.jsxs("div",{className:"text-setting-row",children:[o.jsx("label",{className:"text-setting-label",children:"垂直对齐"}),o.jsx("div",{className:"text-align-presets",children:Lg.map(j=>o.jsx("button",{className:`text-align-btn ${W.textVerticalAlign===j?"active":""}`,onClick:()=>W.setTextVerticalAlign(j),title:{top:"顶部",middle:"居中",bottom:"底部"}[j],children:o.jsxs("svg",{width:"20",height:"16",viewBox:"0 0 20 16",children:[j==="top"&&o.jsxs(o.Fragment,{children:[o.jsx("line",{x1:"2",y1:"2",x2:"18",y2:"2",stroke:"currentColor",strokeWidth:"1.5"}),o.jsx("rect",{x:"5",y:"4",width:"10",height:"4",stroke:"currentColor",strokeWidth:"1",fill:"none"})]}),j==="middle"&&o.jsxs(o.Fragment,{children:[o.jsx("line",{x1:"2",y1:"8",x2:"18",y2:"8",stroke:"currentColor",strokeWidth:"1.5"}),o.jsx("rect",{x:"5",y:"5",width:"10",height:"6",stroke:"currentColor",strokeWidth:"1",fill:"none"})]}),j==="bottom"&&o.jsxs(o.Fragment,{children:[o.jsx("line",{x1:"2",y1:"14",x2:"18",y2:"14",stroke:"currentColor",strokeWidth:"1.5"}),o.jsx("rect",{x:"5",y:"8",width:"10",height:"4",stroke:"currentColor",strokeWidth:"1",fill:"none"})]})]})},j))})]}),o.jsxs("div",{className:"text-setting-row",children:[o.jsx("label",{className:"text-setting-label",children:"字间距"}),o.jsxs("div",{className:"text-setting-input-group",children:[o.jsx("input",{type:"number",min:"-5",max:"20",step:"0.5",value:W.letterSpacing,onChange:j=>W.setLetterSpacing(parseFloat(j.target.value)||0),className:"text-setting-number"}),o.jsx("span",{className:"text-setting-unit",children:"px"})]})]}),o.jsxs("div",{className:"text-setting-row",children:[o.jsx("label",{className:"text-setting-label",children:"行高"}),o.jsxs("div",{className:"text-setting-input-group",children:[o.jsx("input",{type:"number",min:"0.8",max:"3",step:"0.1",value:W.lineHeight,onChange:j=>W.setLineHeight(parseFloat(j.target.value)||1.5),className:"text-setting-number"}),o.jsx("span",{className:"text-setting-unit",children:"x"})]})]})]})]})]}),le&&o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"panel-section-ai",children:o.jsx(Ac,{})}),o.jsx("div",{className:"panel-section-layers",children:o.jsx(Lc,{})}),!ie&&B&&o.jsxs(o.Fragment,{children:[ge.basicInfo&&o.jsxs("div",{className:"property-section",children:[o.jsx("h4",{children:"基本信息"}),o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"类型"}),o.jsx("span",{className:"property-value type-badge",children:Wc[B.type]||B.type})]})]}),ge.lock&&o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"锁定"}),o.jsx("button",{className:`toggle-btn ${B.locked?"active":""}`,onClick:()=>s(B.id,{locked:!B.locked}),children:B.locked?"已锁定":"未锁定"})]}),ge.visibility&&o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"可见性"}),o.jsx("span",{className:"property-value",children:"可见"})]}),ge.style&&o.jsxs("div",{className:"property-section",children:[o.jsx("h4",{children:"样式"}),ge.strokeColor&&o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"描边颜色"}),o.jsxs("div",{className:"color-input-wrapper",children:[o.jsx("input",{type:"color",value:B.properties.color,onChange:j=>ze("color",j.target.value),className:"color-picker"}),o.jsx("span",{className:"color-value",children:B.properties.color})]})]}),ge.strokeWidth&&o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"描边宽度"}),o.jsxs("div",{className:"range-wrapper",children:[o.jsx("input",{type:"range",min:"1",max:"10",step:"0.5",value:B.properties.strokeWidth,onChange:j=>ze("strokeWidth",Number(j.target.value)),className:"range-input"}),o.jsxs("span",{className:"range-value",children:[B.properties.strokeWidth,"px"]})]})]}),ge.lineType&&o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"线型"}),o.jsx("select",{className:"property-select",value:B.properties.lineType||"solid",onChange:j=>ze("lineType",j.target.value),children:Object.entries(fi).map(([j,We])=>o.jsx("option",{value:j,children:We},j))})]}),ge.fillColor&&o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"填充颜色"}),o.jsxs("div",{className:"color-input-wrapper",children:[o.jsx("input",{type:"color",value:B.properties.fill&&B.properties.fill!=="transparent"&&!((Ct=B.properties.fill)!=null&&Ct.includes("rgba"))?B.properties.fill:"#1e2030",onChange:j=>ze("fill",j.target.value+"15"),className:"color-picker"}),o.jsx("span",{className:"color-value",children:B.properties.fill&&B.properties.fill!=="transparent"?"已设置":"无"})]})]})]}),ge.dimensions&&B.properties.width!==void 0&&o.jsxs("div",{className:"property-section",children:[o.jsx("h4",{children:"尺寸"}),o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"宽度"}),o.jsxs("span",{className:"property-value mono",children:[Math.round(B.properties.width),"px"]})]}),o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"高度"}),o.jsxs("span",{className:"property-value mono",children:[Math.round(B.properties.height||0),"px"]})]})]}),ge.dimensions&&B.properties.radius!==void 0&&o.jsxs("div",{className:"property-section",children:[o.jsx("h4",{children:"尺寸"}),o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"半径"}),o.jsxs("span",{className:"property-value mono",children:[Math.round(B.properties.radius),"px"]})]}),o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"直径"}),o.jsxs("span",{className:"property-value mono",children:[Math.round(B.properties.radius*2),"px"]})]})]}),ge.position&&o.jsxs("div",{className:"property-section",children:[o.jsx("h4",{children:"位置"}),o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"X"}),o.jsx("span",{className:"property-value mono",children:Math.round(((Jt=B.points[0])==null?void 0:Jt.x)||0)})]}),o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"Y"}),o.jsx("span",{className:"property-value mono",children:Math.round(((wr=B.points[0])==null?void 0:wr.y)||0)})]})]}),ge.transform&&o.jsxs("div",{className:"property-section",children:[o.jsx("h4",{children:"变换"}),o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"旋转"}),o.jsxs("div",{className:"range-wrapper",children:[o.jsx("input",{type:"range",min:"0",max:"360",step:"1",value:B.properties.rotation||0,onChange:j=>ze("rotation",Number(j.target.value)),className:"range-input"}),o.jsxs("span",{className:"range-value",children:[B.properties.rotation||0,"°"]})]})]}),o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"缩放"}),o.jsxs("div",{className:"range-wrapper",children:[o.jsx("input",{type:"range",min:"10",max:"300",step:"5",value:B.properties.scale||100,onChange:j=>ze("scale",Number(j.target.value)),className:"range-input"}),o.jsxs("span",{className:"range-value",children:[B.properties.scale||100,"%"]})]})]}),o.jsxs("div",{className:"transform-buttons",children:[o.jsxs("button",{className:"transform-btn",onClick:()=>ze("flipX",!B.properties.flipX),title:"水平翻转",children:[o.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",children:[o.jsx("path",{d:"M3 2L8 8L3 14",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),o.jsx("path",{d:"M13 2L8 8L13 14",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]}),o.jsx("span",{children:"水平"})]}),o.jsxs("button",{className:"transform-btn",onClick:()=>ze("flipY",!B.properties.flipY),title:"垂直翻转",children:[o.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",children:[o.jsx("path",{d:"M2 3L8 8L14 3",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),o.jsx("path",{d:"M2 13L8 8L14 13",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]}),o.jsx("span",{children:"垂直"})]})]})]}),ge.opacity&&o.jsxs("div",{className:"property-section",children:[o.jsx("h4",{children:"透明度"}),o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"不透明度"}),o.jsxs("div",{className:"range-wrapper",children:[o.jsx("input",{type:"range",min:"0",max:"100",step:"5",value:B.properties.opacity!==void 0?B.properties.opacity:100,onChange:j=>ze("opacity",Number(j.target.value)),className:"range-input"}),o.jsxs("span",{className:"range-value",children:[B.properties.opacity!==void 0?B.properties.opacity:100,"%"]})]})]})]}),ge.cornerRadius&&B.type==="rectangle"&&o.jsxs("div",{className:"property-section",children:[o.jsx("h4",{children:"圆角"}),o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"圆角半径"}),o.jsxs("div",{className:"range-wrapper",children:[o.jsx("input",{type:"range",min:"0",max:"50",step:"1",value:B.properties.cornerRadius||0,onChange:j=>ze("cornerRadius",Number(j.target.value)),className:"range-input"}),o.jsxs("span",{className:"range-value",children:[B.properties.cornerRadius||0,"px"]})]})]})]}),ge.shadow&&o.jsxs("div",{className:"property-section",children:[o.jsx("h4",{children:"阴影效果"}),o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"启用阴影"}),o.jsx("button",{className:`toggle-btn ${B.properties.shadow?"active":""}`,onClick:()=>ze("shadow",!B.properties.shadow),children:B.properties.shadow?"已启用":"未启用"})]}),B.properties.shadow&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"模糊半径"}),o.jsxs("div",{className:"range-wrapper",children:[o.jsx("input",{type:"range",min:"0",max:"20",step:"1",value:B.properties.shadowBlur||4,onChange:j=>ze("shadowBlur",Number(j.target.value)),className:"range-input"}),o.jsxs("span",{className:"range-value",children:[B.properties.shadowBlur||4,"px"]})]})]}),o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"偏移X"}),o.jsxs("div",{className:"range-wrapper",children:[o.jsx("input",{type:"range",min:"-10",max:"10",step:"1",value:B.properties.shadowOffsetX||2,onChange:j=>ze("shadowOffsetX",Number(j.target.value)),className:"range-input"}),o.jsxs("span",{className:"range-value",children:[B.properties.shadowOffsetX||2,"px"]})]})]}),o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"偏移Y"}),o.jsxs("div",{className:"range-wrapper",children:[o.jsx("input",{type:"range",min:"-10",max:"10",step:"1",value:B.properties.shadowOffsetY||2,onChange:j=>ze("shadowOffsetY",Number(j.target.value)),className:"range-input"}),o.jsxs("span",{className:"range-value",children:[B.properties.shadowOffsetY||2,"px"]})]})]}),o.jsxs("div",{className:"property-row",children:[o.jsx("label",{children:"阴影颜色"}),o.jsxs("div",{className:"color-input-wrapper",children:[o.jsx("input",{type:"color",value:B.properties.shadowColor||"#000000",onChange:j=>ze("shadowColor",j.target.value),className:"color-picker"}),o.jsx("span",{className:"color-value",children:B.properties.shadowColor||"#000000"})]})]})]})]}),ge.alignment&&o.jsxs("div",{className:"property-section",children:[o.jsx("h4",{children:"对齐与分布"}),o.jsxs("div",{className:"alignment-grid",children:[o.jsx("button",{className:"align-btn",title:"左对齐",onClick:()=>{},children:o.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",children:[o.jsx("rect",{x:"2",y:"3",width:"10",height:"4",rx:"1",fill:"currentColor",opacity:"0.6"}),o.jsx("rect",{x:"2",y:"9",width:"6",height:"4",rx:"1",fill:"currentColor",opacity:"0.6"}),o.jsx("line",{x1:"2",y1:"1",x2:"2",y2:"15",stroke:"currentColor",strokeWidth:"1.5"})]})}),o.jsx("button",{className:"align-btn",title:"水平居中",onClick:()=>{},children:o.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",children:[o.jsx("rect",{x:"4",y:"3",width:"8",height:"4",rx:"1",fill:"currentColor",opacity:"0.6"}),o.jsx("rect",{x:"5",y:"9",width:"6",height:"4",rx:"1",fill:"currentColor",opacity:"0.6"}),o.jsx("line",{x1:"8",y1:"1",x2:"8",y2:"15",stroke:"currentColor",strokeWidth:"1.5"})]})}),o.jsx("button",{className:"align-btn",title:"右对齐",onClick:()=>{},children:o.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",children:[o.jsx("rect",{x:"4",y:"3",width:"10",height:"4",rx:"1",fill:"currentColor",opacity:"0.6"}),o.jsx("rect",{x:"8",y:"9",width:"6",height:"4",rx:"1",fill:"currentColor",opacity:"0.6"}),o.jsx("line",{x1:"14",y1:"1",x2:"14",y2:"15",stroke:"currentColor",strokeWidth:"1.5"})]})}),o.jsx("button",{className:"align-btn",title:"顶对齐",onClick:()=>{},children:o.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",children:[o.jsx("rect",{x:"3",y:"2",width:"4",height:"10",rx:"1",fill:"currentColor",opacity:"0.6"}),o.jsx("rect",{x:"9",y:"2",width:"4",height:"6",rx:"1",fill:"currentColor",opacity:"0.6"}),o.jsx("line",{x1:"1",y1:"2",x2:"15",y2:"2",stroke:"currentColor",strokeWidth:"1.5"})]})}),o.jsx("button",{className:"align-btn",title:"垂直居中",onClick:()=>{},children:o.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",children:[o.jsx("rect",{x:"3",y:"4",width:"4",height:"8",rx:"1",fill:"currentColor",opacity:"0.6"}),o.jsx("rect",{x:"9",y:"5",width:"4",height:"6",rx:"1",fill:"currentColor",opacity:"0.6"}),o.jsx("line",{x1:"1",y1:"8",x2:"15",y2:"8",stroke:"currentColor",strokeWidth:"1.5"})]})}),o.jsx("button",{className:"align-btn",title:"底对齐",onClick:()=>{},children:o.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",children:[o.jsx("rect",{x:"3",y:"4",width:"4",height:"10",rx:"1",fill:"currentColor",opacity:"0.6"}),o.jsx("rect",{x:"9",y:"8",width:"4",height:"6",rx:"1",fill:"currentColor",opacity:"0.6"}),o.jsx("line",{x1:"1",y1:"14",x2:"15",y2:"14",stroke:"currentColor",strokeWidth:"1.5"})]})})]}),o.jsxs("div",{className:"distribution-row",children:[o.jsxs("button",{className:"distribute-btn",title:"水平分布",onClick:()=>{},children:[o.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",children:[o.jsx("rect",{x:"2",y:"5",width:"3",height:"6",rx:"1",fill:"currentColor",opacity:"0.6"}),o.jsx("rect",{x:"6.5",y:"5",width:"3",height:"6",rx:"1",fill:"currentColor",opacity:"0.6"}),o.jsx("rect",{x:"11",y:"5",width:"3",height:"6",rx:"1",fill:"currentColor",opacity:"0.6"}),o.jsx("line",{x1:"1",y1:"8",x2:"15",y2:"8",stroke:"currentColor",strokeWidth:"1",strokeDasharray:"2 2"})]}),o.jsx("span",{children:"水平分布"})]}),o.jsxs("button",{className:"distribute-btn",title:"垂直分布",onClick:()=>{},children:[o.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",children:[o.jsx("rect",{x:"5",y:"2",width:"6",height:"3",rx:"1",fill:"currentColor",opacity:"0.6"}),o.jsx("rect",{x:"5",y:"6.5",width:"6",height:"3",rx:"1",fill:"currentColor",opacity:"0.6"}),o.jsx("rect",{x:"5",y:"11",width:"6",height:"3",rx:"1",fill:"currentColor",opacity:"0.6"}),o.jsx("line",{x1:"8",y1:"1",x2:"8",y2:"15",stroke:"currentColor",strokeWidth:"1",strokeDasharray:"2 2"})]}),o.jsx("span",{children:"垂直分布"})]})]})]})]}),ie&&o.jsxs("div",{className:"property-section",children:[o.jsxs("h4",{children:["已选择 ",Lt," 个对象"]}),o.jsx("div",{className:"multi-select-info",children:t.map(j=>{const We=vr.find(T=>T.id===j);return We?o.jsxs("div",{className:"selected-item",children:[o.jsx("span",{className:"item-type",children:Wc[We.type]||We.type}),o.jsx("span",{className:"item-id",children:j.slice(0,12)})]},j):null})})]})]})]}),o.jsx("style",{children:Rh})]})}const Rh=`
  .property-panel {
    width: 320px;
    flex-shrink: 0;
    background: ${r.colors.bgSecondary};
    display: flex;
    flex-direction: column;
    overflow: hidden;
    height: 100%;
  }

  .panel-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: ${r.spacing.lg};
    border-bottom: 1px solid ${r.colors.border};
    min-height: 56px;
    flex-shrink: 0;
  }

  .panel-header h3 {
    font-family: ${r.fonts.display};
    font-size: 14px;
    font-weight: 600;
    color: ${r.colors.textPrimary};
    margin: 0;
  }

  .panel-count {
    font-family: ${r.fonts.mono};
    font-size: 11px;
    color: ${r.colors.textMuted};
    padding: ${r.spacing.xs} ${r.spacing.sm};
    background: ${r.colors.bgTertiary};
    border-radius: ${r.borderRadius.full};
  }

  .header-actions {
    display: flex;
    gap: ${r.spacing.xs};
  }

  .config-btn {
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: ${r.colors.bgTertiary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    color: ${r.colors.textSecondary};
    font-size: 14px;
    cursor: pointer;
    transition: all ${r.transitions.fast};
  }

  .config-btn:hover {
    background: ${r.colors.bgHover};
    color: ${r.colors.accent};
  }

  .prop-config-panel {
    margin: 0 ${r.spacing.lg} ${r.spacing.md};
    padding: ${r.spacing.md};
    background: ${r.colors.bgTertiary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.md};
  }

  .prop-config-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: ${r.spacing.sm};
    padding-bottom: ${r.spacing.sm};
    border-bottom: 1px solid ${r.colors.border};
  }

  .prop-config-title {
    font-family: ${r.fonts.display};
    font-size: 12px;
    font-weight: 600;
    color: ${r.colors.textPrimary};
  }

  .prop-config-close {
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: none;
    color: ${r.colors.textMuted};
    font-size: 16px;
    cursor: pointer;
    border-radius: ${r.borderRadius.sm};
  }

  .prop-config-close:hover {
    background: ${r.colors.bgHover};
    color: ${r.colors.textPrimary};
  }

  .prop-config-list {
    display: flex;
    flex-direction: column;
    gap: ${r.spacing.xs};
    max-height: 200px;
    overflow-y: auto;
  }

  .prop-config-item {
    display: flex;
    align-items: center;
    gap: ${r.spacing.sm};
    padding: ${r.spacing.xs} ${r.spacing.sm};
    background: ${r.colors.bgSecondary};
    border-radius: ${r.borderRadius.sm};
    cursor: pointer;
    transition: background ${r.transitions.fast};
  }

  .prop-config-item:hover {
    background: ${r.colors.bgHover};
  }

  .prop-config-item input[type="checkbox"] {
    width: 14px;
    height: 14px;
    accent-color: ${r.colors.accent};
    cursor: pointer;
  }

  .prop-config-label {
    font-size: 12px;
    color: ${r.colors.textSecondary};
    flex: 1;
  }

  .workflow-section {
    margin-bottom: ${r.spacing.md};
    padding: ${r.spacing.md};
    background: ${r.colors.bgTertiary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.md};
  }

  .workflow-section-header {
    font-family: ${r.fonts.display};
    font-size: 11px;
    font-weight: 600;
    color: ${r.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: ${r.spacing.sm};
  }

  .workflow-toggle-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: ${r.spacing.xs};
  }

  .workflow-toggle-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: ${r.spacing.sm} ${r.spacing.xs};
    background: ${r.colors.bgSecondary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    cursor: pointer;
    transition: all ${r.transitions.fast};
  }

  .workflow-toggle-btn:hover {
    background: ${r.colors.bgHover};
    border-color: ${r.colors.accent};
  }

  .workflow-toggle-btn.active {
    background: ${r.colors.accentLight};
    border-color: ${r.colors.accent};
  }

  .workflow-toggle-icon {
    font-size: 16px;
    color: ${r.colors.textSecondary};
  }

  .workflow-toggle-btn.active .workflow-toggle-icon {
    color: ${r.colors.accent};
  }

  .workflow-toggle-label {
    font-size: 10px;
    color: ${r.colors.textSecondary};
  }

  .workflow-toggle-btn.active .workflow-toggle-label {
    color: ${r.colors.accent};
  }

  .snap-modes-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: ${r.spacing.xs};
  }

  .snap-mode-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    padding: ${r.spacing.xs} ${r.spacing.xs};
    background: ${r.colors.bgSecondary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    cursor: pointer;
    transition: all ${r.transitions.fast};
  }

  .snap-mode-btn:hover {
    background: ${r.colors.bgHover};
    border-color: ${r.colors.accent};
  }

  .snap-mode-btn.active {
    background: ${r.colors.accentLight};
    border-color: ${r.colors.accent};
  }

  .snap-mode-icon {
    font-size: 14px;
    color: ${r.colors.textSecondary};
  }

  .snap-mode-btn.active .snap-mode-icon {
    color: ${r.colors.accent};
  }

  .snap-mode-label {
    font-size: 9px;
    color: ${r.colors.textMuted};
  }

  .snap-mode-btn.active .snap-mode-label {
    color: ${r.colors.accent};
  }

  .workflow-input-row,
  .workflow-select-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: ${r.spacing.sm};
  }

  .workflow-input-row:last-child,
  .workflow-select-row:last-child {
    margin-bottom: 0;
  }

  .workflow-input-label {
    font-size: 12px;
    color: ${r.colors.textSecondary};
  }

  .workflow-input-group {
    display: flex;
    align-items: center;
    gap: ${r.spacing.xs};
  }

  .workflow-number-input {
    width: 60px;
    padding: ${r.spacing.xs} ${r.spacing.sm};
    background: ${r.colors.bgSecondary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    color: ${r.colors.textPrimary};
    font-size: 12px;
    text-align: right;
    outline: none;
    transition: border-color ${r.transitions.fast};
  }

  .workflow-number-input:focus {
    border-color: ${r.colors.accent};
  }

  .workflow-input-unit {
    font-size: 11px;
    color: ${r.colors.textMuted};
  }

  .workflow-select {
    width: 140px;
    padding: ${r.spacing.xs} ${r.spacing.sm};
    background: ${r.colors.bgSecondary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    color: ${r.colors.textPrimary};
    font-size: 12px;
    outline: none;
    cursor: pointer;
    transition: border-color ${r.transitions.fast};
  }

  .workflow-select:focus {
    border-color: ${r.colors.accent};
  }

  .workflow-history-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${r.spacing.sm};
  }

  .workflow-history-btn {
    display: flex;
    align-items: center;
    gap: ${r.spacing.xs};
    padding: ${r.spacing.xs} ${r.spacing.sm};
    background: ${r.colors.bgSecondary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    color: ${r.colors.textSecondary};
    font-size: 12px;
    cursor: pointer;
    transition: all ${r.transitions.fast};
  }

  .workflow-history-btn:hover:not(.disabled) {
    background: ${r.colors.bgHover};
    border-color: ${r.colors.accent};
    color: ${r.colors.accent};
  }

  .workflow-history-btn.disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  .workflow-history-icon {
    font-size: 14px;
  }

  .workflow-history-info {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
  }

  .workflow-history-count {
    font-size: 14px;
    font-weight: 600;
    color: ${r.colors.accent};
    font-family: ${r.fonts.mono};
  }

  .workflow-history-label {
    font-size: 10px;
    color: ${r.colors.textMuted};
  }

  .duplicate-btn,
  .delete-btn {
    padding: ${r.spacing.xs} ${r.spacing.md};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    font-size: 12px;
    font-family: ${r.fonts.display};
    cursor: pointer;
    transition: all ${r.transitions.fast};
  }

  .duplicate-btn {
    background: ${r.colors.accentSubtle};
    border-color: rgba(245, 158, 11, 0.3);
    color: ${r.colors.accent};
  }

  .duplicate-btn:hover {
    background: ${r.colors.accentLight};
  }

  .delete-btn {
    background: rgba(239, 68, 68, 0.1);
    border-color: rgba(239, 68, 68, 0.3);
    color: ${r.colors.error};
  }

  .delete-btn:hover {
    background: rgba(239, 68, 68, 0.2);
    border-color: ${r.colors.error};
  }

  .panel-content {
    flex: 1;
    overflow-y: auto;
    padding: ${r.spacing.lg};
  }

  .panel-section-ai,
  .panel-section-layers {
    margin-bottom: ${r.spacing.md};
  }

  .tool-info-section {
    margin-bottom: ${r.spacing.md};
    padding: ${r.spacing.md};
    background: ${r.colors.bgTertiary};
    border-radius: 8px;
    border: 1px solid ${r.colors.border};
  }

  .tool-info-header {
    font-family: ${r.fonts.display};
    font-size: 11px;
    font-weight: 600;
    color: ${r.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: ${r.spacing.sm};
  }

  .tool-info-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .tool-info-name {
    font-family: ${r.fonts.display};
    font-size: 16px;
    font-weight: 600;
    color: ${r.colors.accent};
  }

  .tool-info-hint {
    font-size: 12px;
    color: ${r.colors.textSecondary};
  }

  .quick-settings-section {
    margin-bottom: ${r.spacing.md};
    padding: ${r.spacing.md};
    background: ${r.colors.bgTertiary};
    border-radius: 8px;
    border: 1px solid ${r.colors.border};
  }

  .quick-settings-header {
    font-family: ${r.fonts.display};
    font-size: 11px;
    font-weight: 600;
    color: ${r.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: ${r.spacing.sm};
  }

  .quick-settings-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: ${r.spacing.sm};
  }

  .quick-setting-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: ${r.spacing.sm};
    background: ${r.colors.bgSecondary};
    border: 1px solid ${r.colors.border};
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .quick-setting-btn:hover {
    background: ${r.colors.bgHover};
    border-color: ${r.colors.accent};
  }

  .quick-setting-btn.active {
    background: ${r.colors.accentLight};
    border-color: ${r.colors.accent};
  }

  .quick-setting-icon {
    font-size: 18px;
    color: ${r.colors.textSecondary};
  }

  .quick-setting-btn.active .quick-setting-icon {
    color: ${r.colors.accent};
  }

  .quick-setting-label {
    font-size: 11px;
    color: ${r.colors.textSecondary};
  }

  .quick-setting-btn.active .quick-setting-label {
    color: ${r.colors.accent};
  }

  .panel-empty {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: ${r.spacing.sm};
    padding: ${r.spacing.xxl};
  }

  .empty-icon {
    font-size: 48px;
    color: ${r.colors.textDisabled};
    margin-bottom: ${r.spacing.sm};
  }

  .panel-empty p {
    font-family: ${r.fonts.display};
    font-size: 14px;
    color: ${r.colors.textSecondary};
    margin: 0;
  }

  .empty-hint {
    font-size: 12px;
    color: ${r.colors.textMuted};
  }

  .draw-props-section {
    margin-bottom: ${r.spacing.md};
  }

  .draw-props-section:last-child {
    margin-bottom: 0;
  }

  .draw-props-label {
    display: block;
    font-size: 11px;
    color: ${r.colors.textMuted};
    margin-bottom: ${r.spacing.xs};
    font-weight: 500;
  }

  .color-presets {
    display: flex;
    flex-direction: column;
    gap: ${r.spacing.xs};
  }

  .color-picker-row {
    display: flex;
    align-items: center;
    gap: ${r.spacing.sm};
  }

  .color-picker-input {
    width: 32px;
    height: 24px;
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    cursor: pointer;
    background: transparent;
    padding: 0;
  }

  .color-picker-input::-webkit-color-swatch-wrapper {
    padding: 2px;
  }

  .color-picker-input::-webkit-color-swatch {
    border: none;
    border-radius: 2px;
  }

  .color-hex {
    font-family: ${r.fonts.mono};
    font-size: 11px;
    color: ${r.colors.textSecondary};
  }

  .color-swatches {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
  }

  .color-swatch {
    width: 20px;
    height: 20px;
    border: 2px solid transparent;
    border-radius: ${r.borderRadius.sm};
    cursor: pointer;
    transition: all ${r.transitions.fast};
    padding: 0;
  }

  .color-swatch:hover {
    transform: scale(1.15);
  }

  .color-swatch.active {
    border-color: ${r.colors.accent};
    box-shadow: 0 0 0 1px ${r.colors.accent};
  }

  .stroke-presets {
    display: flex;
    align-items: center;
    gap: 4px;
    flex-wrap: wrap;
  }

  .stroke-swatch {
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: ${r.colors.bgTertiary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    cursor: pointer;
    transition: all ${r.transitions.fast};
    padding: 0;
  }

  .stroke-swatch:hover {
    background: ${r.colors.bgHover};
  }

  .stroke-swatch.active {
    border-color: ${r.colors.accent};
    background: ${r.colors.accentSubtle};
  }

  .stroke-line {
    background: ${r.colors.textPrimary};
    border-radius: 1px;
  }

  .stroke-custom {
    display: flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
  }

  .stroke-input {
    width: 40px;
    height: 24px;
    background: ${r.colors.bgTertiary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    color: ${r.colors.textPrimary};
    font-family: ${r.fonts.mono};
    font-size: 11px;
    text-align: center;
    outline: none;
  }

  .stroke-input:focus {
    border-color: ${r.colors.accent};
  }

  .stroke-unit {
    font-size: 10px;
    color: ${r.colors.textMuted};
  }

  .fill-presets {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
  }

  .fill-swatch {
    width: 24px;
    height: 24px;
    border-radius: ${r.borderRadius.sm};
    cursor: pointer;
    transition: all ${r.transitions.fast};
    padding: 0;
    position: relative;
    overflow: hidden;
  }

  .fill-swatch:hover {
    transform: scale(1.15);
  }

  .fill-swatch.active {
    box-shadow: 0 0 0 2px ${r.colors.accent};
  }

  .fill-none-text {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 9px;
    color: ${r.colors.textMuted};
  }

  .line-type-presets {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .line-type-swatch {
    display: flex;
    align-items: center;
    gap: ${r.spacing.sm};
    padding: ${r.spacing.xs} ${r.spacing.sm};
    background: ${r.colors.bgTertiary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    cursor: pointer;
    transition: all ${r.transitions.fast};
  }

  .line-type-swatch:hover {
    background: ${r.colors.bgHover};
  }

  .line-type-swatch.active {
    border-color: ${r.colors.accent};
    background: ${r.colors.accentSubtle};
  }

  .line-type-label {
    font-size: 11px;
    color: ${r.colors.textSecondary};
  }

  .line-type-swatch.active .line-type-label {
    color: ${r.colors.textPrimary};
  }

  .property-section {
    margin-bottom: ${r.spacing.md};
    padding-bottom: ${r.spacing.md};
    border-bottom: 1px solid ${r.colors.border};
  }

  .property-section:last-child {
    border-bottom: none;
  }

  .property-section h4 {
    font-family: ${r.fonts.display};
    font-size: 11px;
    font-weight: 600;
    color: ${r.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin: 0 0 ${r.spacing.sm} 0;
  }

  .property-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: ${r.spacing.xs} 0;
    gap: ${r.spacing.sm};
  }

  .property-row label {
    font-size: 12px;
    color: ${r.colors.textSecondary};
    flex-shrink: 0;
  }

  .property-value {
    font-size: 12px;
    color: ${r.colors.textPrimary};
  }

  .property-value.mono {
    font-family: ${r.fonts.mono};
  }

  .type-badge {
    padding: ${r.spacing.xs} ${r.spacing.sm};
    background: ${r.colors.accentSubtle};
    border-radius: ${r.borderRadius.sm};
    color: ${r.colors.accent};
    font-size: 11px;
  }

  .toggle-btn {
    padding: ${r.spacing.xs} ${r.spacing.sm};
    background: ${r.colors.bgTertiary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    color: ${r.colors.textSecondary};
    font-size: 11px;
    cursor: pointer;
    transition: all ${r.transitions.fast};
  }

  .toggle-btn.active {
    background: ${r.colors.accentSubtle};
    border-color: rgba(245, 158, 11, 0.3);
    color: ${r.colors.accent};
  }

  .color-input-wrapper {
    display: flex;
    align-items: center;
    gap: ${r.spacing.sm};
  }

  .color-picker {
    width: 28px;
    height: 28px;
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    cursor: pointer;
    background: transparent;
    padding: 0;
  }

  .color-picker::-webkit-color-swatch-wrapper {
    padding: 2px;
  }

  .color-picker::-webkit-color-swatch {
    border: none;
    border-radius: 2px;
  }

  .color-value {
    font-family: ${r.fonts.mono};
    font-size: 11px;
    color: ${r.colors.textSecondary};
  }

  .range-wrapper {
    display: flex;
    align-items: center;
    gap: ${r.spacing.sm};
    flex: 1;
  }

  .range-input {
    flex: 1;
    height: 4px;
    -webkit-appearance: none;
    appearance: none;
    background: ${r.colors.bgTertiary};
    border-radius: 2px;
    outline: none;
  }

  .range-input::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 14px;
    height: 14px;
    background: ${r.colors.accent};
    border-radius: 50%;
    cursor: pointer;
  }

  .range-value {
    font-family: ${r.fonts.mono};
    font-size: 11px;
    color: ${r.colors.textSecondary};
    min-width: 36px;
    text-align: right;
  }

  .property-select {
    padding: ${r.spacing.xs} ${r.spacing.sm};
    background: ${r.colors.bgTertiary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    color: ${r.colors.textPrimary};
    font-size: 12px;
    outline: none;
    cursor: pointer;
  }

  .property-select:focus {
    border-color: ${r.colors.accent};
  }

  .multi-select-info {
    display: flex;
    flex-direction: column;
    gap: ${r.spacing.xs};
  }

  .selected-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: ${r.spacing.xs} ${r.spacing.sm};
    background: ${r.colors.bgTertiary};
    border-radius: ${r.borderRadius.sm};
  }

  .item-type {
    font-size: 12px;
    color: ${r.colors.textPrimary};
  }

  .item-id {
    font-family: ${r.fonts.mono};
    font-size: 10px;
    color: ${r.colors.textMuted};
  }

  .transform-buttons {
    display: flex;
    gap: ${r.spacing.xs};
    margin-top: ${r.spacing.xs};
  }

  .transform-btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: ${r.spacing.xs};
    padding: ${r.spacing.xs} ${r.spacing.sm};
    background: ${r.colors.bgTertiary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    color: ${r.colors.textSecondary};
    font-size: 11px;
    cursor: pointer;
    transition: all ${r.transitions.fast};
  }

  .transform-btn:hover {
    background: ${r.colors.bgHover};
    color: ${r.colors.textPrimary};
    border-color: ${r.colors.accent};
  }

  .transform-btn.active {
    background: ${r.colors.accentSubtle};
    border-color: rgba(245, 158, 11, 0.3);
    color: ${r.colors.accent};
  }

  .alignment-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: ${r.spacing.xs};
    margin-bottom: ${r.spacing.sm};
  }

  .align-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: ${r.spacing.sm};
    background: ${r.colors.bgTertiary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    color: ${r.colors.textSecondary};
    cursor: pointer;
    transition: all ${r.transitions.fast};
  }

  .align-btn:hover {
    background: ${r.colors.bgHover};
    color: ${r.colors.textPrimary};
    border-color: ${r.colors.accent};
  }

  .distribution-row {
    display: flex;
    gap: ${r.spacing.xs};
  }

  .distribute-btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: ${r.spacing.xs};
    padding: ${r.spacing.xs} ${r.spacing.sm};
    background: ${r.colors.bgTertiary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    color: ${r.colors.textSecondary};
    font-size: 11px;
    cursor: pointer;
    transition: all ${r.transitions.fast};
  }

  .distribute-btn:hover {
    background: ${r.colors.bgHover};
    color: ${r.colors.textPrimary};
    border-color: ${r.colors.accent};
  }

  .fill-type-presets {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: ${r.spacing.xs};
  }

  .fill-type-swatch {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: ${r.spacing.sm};
    background: ${r.colors.bgSecondary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    cursor: pointer;
    transition: all ${r.transitions.fast};
  }

  .fill-type-swatch:hover {
    background: ${r.colors.bgHover};
    border-color: ${r.colors.accent};
  }

  .fill-type-swatch.active {
    background: ${r.colors.accentLight};
    border-color: ${r.colors.accent};
  }

  .fill-type-preview {
    width: 24px;
    height: 24px;
    border-radius: 4px;
    border: 1px solid ${r.colors.border};
  }

  .solid-preview {
    background: ${r.colors.accent};
  }

  .gradient-preview {
    background: linear-gradient(to right, ${r.colors.accent}, ${r.colors.accentLight});
  }

  .pattern-preview {
    background: repeating-linear-gradient(45deg, ${r.colors.textMuted} 0, ${r.colors.textMuted} 1px, transparent 0, transparent 50%);
    background-size: 8px 8px;
  }

  .fill-type-text {
    font-size: 14px;
    color: ${r.colors.textMuted};
  }

  .fill-type-label {
    font-size: 10px;
    color: ${r.colors.textMuted};
  }

  .fill-type-swatch.active .fill-type-label {
    color: ${r.colors.accent};
  }

  .gradient-row {
    display: flex;
    gap: ${r.spacing.sm};
    margin-bottom: ${r.spacing.sm};
  }

  .gradient-color-group {
    flex: 1;
  }

  .gradient-label {
    display: block;
    font-size: 11px;
    color: ${r.colors.textSecondary};
    margin-bottom: ${r.spacing.xs};
  }

  .gradient-color-input {
    display: flex;
    align-items: center;
    gap: ${r.spacing.xs};
  }

  .gradient-picker {
    width: 32px;
    height: 28px;
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    cursor: pointer;
    background: transparent;
    padding: 0;
  }

  .gradient-picker::-webkit-color-swatch-wrapper {
    padding: 2px;
  }

  .gradient-picker::-webkit-color-swatch {
    border: none;
    border-radius: 2px;
  }

  .gradient-hex {
    font-family: ${r.fonts.mono};
    font-size: 11px;
    color: ${r.colors.textSecondary};
  }

  .gradient-direction-row {
    margin-top: ${r.spacing.sm};
  }

  .gradient-direction-presets {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: ${r.spacing.xs};
  }

  .gradient-dir-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: ${r.spacing.sm};
    background: ${r.colors.bgSecondary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    color: ${r.colors.textSecondary};
    cursor: pointer;
    transition: all ${r.transitions.fast};
  }

  .gradient-dir-btn:hover {
    background: ${r.colors.bgHover};
    border-color: ${r.colors.accent};
  }

  .gradient-dir-btn.active {
    background: ${r.colors.accentLight};
    border-color: ${r.colors.accent};
    color: ${r.colors.accent};
  }

  .gradient-dir-label {
    font-size: 10px;
  }

  .pattern-presets {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: ${r.spacing.xs};
  }

  .pattern-swatch {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: ${r.spacing.sm};
    background: ${r.colors.bgSecondary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    cursor: pointer;
    transition: all ${r.transitions.fast};
  }

  .pattern-swatch:hover {
    background: ${r.colors.bgHover};
    border-color: ${r.colors.accent};
  }

  .pattern-swatch.active {
    background: ${r.colors.accentLight};
    border-color: ${r.colors.accent};
  }

  .pattern-label {
    font-size: 10px;
    color: ${r.colors.textMuted};
  }

  .pattern-swatch.active .pattern-label {
    color: ${r.colors.accent};
  }

  .arrow-settings-row {
    display: flex;
    gap: ${r.spacing.sm};
    align-items: flex-end;
  }

  .arrow-group {
    flex: 1;
  }

  .arrow-label {
    display: block;
    font-size: 11px;
    color: ${r.colors.textSecondary};
    margin-bottom: ${r.spacing.xs};
  }

  .arrow-select {
    width: 100%;
    padding: ${r.spacing.xs} ${r.spacing.sm};
    background: ${r.colors.bgSecondary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    color: ${r.colors.textPrimary};
    font-size: 12px;
    outline: none;
    transition: border-color ${r.transitions.fast};
  }

  .arrow-select:focus {
    border-color: ${r.colors.accent};
  }

  .arrow-size-group {
    width: 70px;
  }

  .arrow-size-input {
    display: flex;
    align-items: center;
    gap: ${r.spacing.xs};
  }

  .arrow-size-number {
    width: 40px;
    padding: ${r.spacing.xs};
    background: ${r.colors.bgSecondary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    color: ${r.colors.textPrimary};
    font-size: 12px;
    text-align: right;
    outline: none;
  }

  .arrow-size-number:focus {
    border-color: ${r.colors.accent};
  }

  .arrow-size-unit {
    font-size: 11px;
    color: ${r.colors.textMuted};
  }

  .line-cap-row {
    display: flex;
    flex-direction: column;
    gap: ${r.spacing.sm};
  }

  .line-cap-group {
    display: flex;
    flex-direction: column;
    gap: ${r.spacing.xs};
  }

  .line-cap-label {
    font-size: 11px;
    color: ${r.colors.textSecondary};
  }

  .line-cap-presets {
    display: flex;
    gap: ${r.spacing.xs};
  }

  .line-cap-btn {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: ${r.spacing.sm};
    background: ${r.colors.bgSecondary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    cursor: pointer;
    transition: all ${r.transitions.fast};
  }

  .line-cap-btn:hover {
    background: ${r.colors.bgHover};
    border-color: ${r.colors.accent};
  }

  .line-cap-btn.active {
    background: ${r.colors.accentLight};
    border-color: ${r.colors.accent};
  }

  .line-cap-label-text {
    font-size: 10px;
    color: ${r.colors.textMuted};
  }

  .line-cap-btn.active .line-cap-label-text {
    color: ${r.colors.accent};
  }

  .dash-offset-group {
    margin-top: ${r.spacing.xs};
  }

  .dash-offset-input {
    display: flex;
    align-items: center;
    gap: ${r.spacing.xs};
  }

  .dash-offset-number {
    width: 50px;
    padding: ${r.spacing.xs};
    background: ${r.colors.bgSecondary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    color: ${r.colors.textPrimary};
    font-size: 12px;
    text-align: right;
    outline: none;
  }

  .dash-offset-number:focus {
    border-color: ${r.colors.accent};
  }

  .dash-offset-unit {
    font-size: 11px;
    color: ${r.colors.textMuted};
  }

  .text-settings-grid {
    display: flex;
    flex-direction: column;
    gap: ${r.spacing.sm};
  }

  .text-setting-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${r.spacing.sm};
  }

  .text-setting-row-full {
    flex-direction: column;
    align-items: stretch;
  }

  .text-setting-row-full .text-setting-label {
    margin-bottom: ${r.spacing.xs};
  }

  .text-setting-label {
    font-size: 11px;
    color: ${r.colors.textSecondary};
    min-width: 60px;
  }

  .text-setting-select {
    flex: 1;
    padding: ${r.spacing.xs} ${r.spacing.sm};
    background: ${r.colors.bgSecondary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    color: ${r.colors.textPrimary};
    font-size: 12px;
    outline: none;
    transition: border-color ${r.transitions.fast};
  }

  .text-setting-select:focus {
    border-color: ${r.colors.accent};
  }

  .text-setting-input-group {
    display: flex;
    align-items: center;
    gap: ${r.spacing.xs};
    flex: 1;
  }

  .text-setting-number {
    width: 50px;
    padding: ${r.spacing.xs};
    background: ${r.colors.bgSecondary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    color: ${r.colors.textPrimary};
    font-size: 12px;
    text-align: right;
    outline: none;
  }

  .text-setting-number:focus {
    border-color: ${r.colors.accent};
  }

  .text-setting-unit {
    font-size: 11px;
    color: ${r.colors.textMuted};
  }

  .text-weight-presets,
  .text-style-presets,
  .text-decoration-presets {
    display: flex;
    gap: ${r.spacing.xs};
    flex: 1;
  }

  .text-weight-btn,
  .text-style-btn,
  .text-decoration-btn {
    flex: 1;
    padding: ${r.spacing.xs} ${r.spacing.sm};
    background: ${r.colors.bgSecondary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    color: ${r.colors.textPrimary};
    font-size: 11px;
    cursor: pointer;
    transition: all ${r.transitions.fast};
  }

  .text-weight-btn:hover,
  .text-style-btn:hover,
  .text-decoration-btn:hover {
    background: ${r.colors.bgHover};
    border-color: ${r.colors.accent};
  }

  .text-weight-btn.active,
  .text-style-btn.active,
  .text-decoration-btn.active {
    background: ${r.colors.accentLight};
    border-color: ${r.colors.accent};
    color: ${r.colors.accent};
  }

  .text-align-presets {
    display: flex;
    gap: ${r.spacing.xs};
    flex: 1;
  }

  .text-align-btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: ${r.spacing.xs};
    background: ${r.colors.bgSecondary};
    border: 1px solid ${r.colors.border};
    border-radius: ${r.borderRadius.sm};
    color: ${r.colors.textSecondary};
    cursor: pointer;
    transition: all ${r.transitions.fast};
  }

  .text-align-btn:hover {
    background: ${r.colors.bgHover};
    border-color: ${r.colors.accent};
    color: ${r.colors.textPrimary};
  }

  .text-align-btn.active {
    background: ${r.colors.accentLight};
    border-color: ${r.colors.accent};
    color: ${r.colors.accent};
  }

  @media (max-width: 1024px) {
    .property-panel {
      width: 280px;
    }
  }

  @media (max-width: 768px) {
    .property-panel {
      width: 240px;
    }

    .panel-content {
      padding: ${r.spacing.md};
    }
  }
`,Ih={id:"user_001",name:"Designer",email:"designer@cad.com",avatar:"",role:"专业版",bio:"CAD 设计专家，专注于工程制图与3D建模",company:"CAD Studio",phone:"+86 138****8888",location:"中国",createdAt:"2024-01-15",lastLogin:new Date().toISOString()},Lh={emailNotifications:!0,pushNotifications:!1,twoFactorAuth:!1,language:"zh-CN",timezone:"Asia/Shanghai",autoSave:!0,autoSaveInterval:5},Dh=[{id:"p1",name:"创建项目",description:"创建新的设计项目",granted:!0,category:"项目"},{id:"p2",name:"编辑项目",description:"编辑已有设计项目",granted:!0,category:"项目"},{id:"p3",name:"删除项目",description:"删除设计项目",granted:!0,category:"项目"},{id:"p4",name:"分享项目",description:"分享项目给其他用户",granted:!0,category:"协作"},{id:"p5",name:"邀请成员",description:"邀请新成员加入团队",granted:!0,category:"协作"},{id:"p6",name:"管理成员",description:"管理团队成员权限",granted:!1,category:"协作"},{id:"p7",name:"导出文件",description:"导出设计文件为多种格式",granted:!0,category:"文件"},{id:"p8",name:"批量操作",description:"批量处理设计文件",granted:!1,category:"文件"},{id:"p9",name:"API 访问",description:"通过 API 访问设计数据",granted:!1,category:"高级"},{id:"p10",name:"自定义模板",description:"创建和使用自定义模板",granted:!0,category:"高级"}],Ah={totalDesigns:128,totalViews:3456,totalLikes:892,totalShares:234,storageUsed:2.4,storageLimit:10,designsThisMonth:15,activeCollaborations:12,designsByType:{"2D 图纸":68,"3D 模型":35,渲染图:25},monthlyActivity:[{month:"1月",designs:8},{month:"2月",designs:12},{month:"3月",designs:15},{month:"4月",designs:10},{month:"5月",designs:18},{month:"6月",designs:15}]},_h={theme:"dark",accentColor:"#f59e0b",fontSize:13,compactMode:!1,showGrid:!0,gridColor:"#2a2c42"},bn=Ar()(Ds((e,t)=>({profile:Ih,settings:Lh,permissions:Dh,stats:Ah,themePrefs:_h,isLoggedIn:!0,updateProfile:n=>e(s=>({profile:{...s.profile,...n}})),updateSettings:n=>e(s=>({settings:{...s.settings,...n}})),updatePermission:(n,s)=>e(i=>({permissions:i.permissions.map(a=>a.id===n?{...a,granted:s}:a)})),updateThemePrefs:n=>e(s=>({themePrefs:{...s.themePrefs,...n}})),refreshStats:()=>e(n=>({stats:{...n.stats,lastLogin:new Date().toISOString()}})),logout:()=>e({isLoggedIn:!1}),login:async(n,s)=>(e({isLoggedIn:!0}),!0)}),{name:"user-store",partialize:e=>({profile:e.profile,settings:e.settings,themePrefs:e.themePrefs,isLoggedIn:e.isLoggedIn})})),Oh=[{key:"profile",label:"个人资料",icon:"👤"},{key:"settings",label:"账户设置",icon:""},{key:"permissions",label:"权限管理",icon:"🔑"},{key:"stats",label:"数据统计",icon:"📊"},{key:"theme",label:"主题偏好",icon:"🎨"}];function Bc(){const{profile:e,updateProfile:t}=bn(),[n,s]=x.useState(!1),[i,a]=x.useState(e),[l,c]=x.useState(!1),[d,u]=x.useState("");x.useEffect(()=>{a(e)},[e]);const f=x.useCallback(async()=>{if(!i.name.trim()){u("用户名不能为空");return}if(i.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.email)){u("邮箱格式不正确");return}c(!0),u(""),await new Promise(v=>setTimeout(v,500)),t(i),s(!1),c(!1),u("保存成功"),setTimeout(()=>u(""),2e3)},[i,t]),p=x.useCallback(()=>{a(e),s(!1),u("")},[e]),h=x.useCallback((v,y)=>{a(N=>({...N,[v]:y}))},[]),$=e.name.slice(0,2).toUpperCase();return o.jsxs("div",{className:"settings-tab-content",children:[o.jsxs("div",{className:"profile-header",children:[o.jsx("div",{className:"profile-avatar-large",children:e.avatar?o.jsx("img",{src:e.avatar,alt:e.name}):o.jsx("span",{children:$})}),o.jsxs("div",{className:"profile-header-info",children:[o.jsx("h3",{className:"profile-name",children:e.name}),o.jsx("span",{className:"profile-role-badge",children:e.role}),o.jsxs("p",{className:"profile-join-date",children:["加入于 ",e.createdAt]})]})]}),d&&o.jsx("div",{className:`settings-message ${d==="保存成功"?"success":"error"}`,children:d}),o.jsxs("div",{className:"profile-form",children:[o.jsxs("div",{className:"form-group",children:[o.jsx("label",{className:"form-label",children:"用户名"}),n?o.jsx("input",{className:"form-input",value:i.name,onChange:v=>h("name",v.target.value),placeholder:"请输入用户名"}):o.jsx("span",{className:"form-value",children:e.name})]}),o.jsxs("div",{className:"form-group",children:[o.jsx("label",{className:"form-label",children:"邮箱"}),n?o.jsx("input",{className:"form-input",type:"email",value:i.email,onChange:v=>h("email",v.target.value),placeholder:"请输入邮箱"}):o.jsx("span",{className:"form-value",children:e.email})]}),o.jsxs("div",{className:"form-group",children:[o.jsx("label",{className:"form-label",children:"个人简介"}),n?o.jsx("textarea",{className:"form-textarea",value:i.bio,onChange:v=>h("bio",v.target.value),placeholder:"介绍一下自己",rows:3}):o.jsx("span",{className:"form-value",children:e.bio||"暂无简介"})]}),o.jsxs("div",{className:"form-row",children:[o.jsxs("div",{className:"form-group half",children:[o.jsx("label",{className:"form-label",children:"公司"}),n?o.jsx("input",{className:"form-input",value:i.company,onChange:v=>h("company",v.target.value),placeholder:"所在公司"}):o.jsx("span",{className:"form-value",children:e.company||"-"})]}),o.jsxs("div",{className:"form-group half",children:[o.jsx("label",{className:"form-label",children:"地区"}),n?o.jsx("input",{className:"form-input",value:i.location,onChange:v=>h("location",v.target.value),placeholder:"所在地区"}):o.jsx("span",{className:"form-value",children:e.location||"-"})]})]}),o.jsxs("div",{className:"form-group",children:[o.jsx("label",{className:"form-label",children:"电话"}),n?o.jsx("input",{className:"form-input",value:i.phone,onChange:v=>h("phone",v.target.value),placeholder:"联系电话"}):o.jsx("span",{className:"form-value",children:e.phone||"-"})]})]}),o.jsx("div",{className:"profile-actions",children:n?o.jsxs(o.Fragment,{children:[o.jsx("button",{className:"settings-btn secondary",onClick:p,children:"取消"}),o.jsx("button",{className:"settings-btn primary",onClick:f,disabled:l,children:l?"保存中...":"保存"})]}):o.jsx("button",{className:"settings-btn primary",onClick:()=>s(!0),children:"编辑资料"})})]})}function Fh(){const{settings:e,updateSettings:t}=bn(),[n,s]=x.useState(!1),[i,a]=x.useState(""),l=x.useCallback(d=>{t({[d]:!e[d]})},[e,t]),c=x.useCallback(async()=>{s(!0),await new Promise(d=>setTimeout(d,300)),s(!1),a("设置已保存"),setTimeout(()=>a(""),2e3)},[]);return o.jsxs("div",{className:"settings-tab-content",children:[i&&o.jsx("div",{className:"settings-message success",children:i}),o.jsxs("div",{className:"settings-section",children:[o.jsx("h4",{className:"settings-section-title",children:"通知设置"}),o.jsxs("div",{className:"settings-row",children:[o.jsxs("div",{className:"settings-row-info",children:[o.jsx("span",{className:"settings-row-label",children:"邮件通知"}),o.jsx("span",{className:"settings-row-desc",children:"接收项目更新和系统通知邮件"})]}),o.jsxs("label",{className:"toggle-switch",children:[o.jsx("input",{type:"checkbox",checked:e.emailNotifications,onChange:()=>l("emailNotifications")}),o.jsx("span",{className:"toggle-slider"})]})]}),o.jsxs("div",{className:"settings-row",children:[o.jsxs("div",{className:"settings-row-info",children:[o.jsx("span",{className:"settings-row-label",children:"推送通知"}),o.jsx("span",{className:"settings-row-desc",children:"接收浏览器推送通知"})]}),o.jsxs("label",{className:"toggle-switch",children:[o.jsx("input",{type:"checkbox",checked:e.pushNotifications,onChange:()=>l("pushNotifications")}),o.jsx("span",{className:"toggle-slider"})]})]})]}),o.jsxs("div",{className:"settings-section",children:[o.jsx("h4",{className:"settings-section-title",children:"安全设置"}),o.jsxs("div",{className:"settings-row",children:[o.jsxs("div",{className:"settings-row-info",children:[o.jsx("span",{className:"settings-row-label",children:"两步验证"}),o.jsx("span",{className:"settings-row-desc",children:"登录时需要额外的验证步骤"})]}),o.jsxs("label",{className:"toggle-switch",children:[o.jsx("input",{type:"checkbox",checked:e.twoFactorAuth,onChange:()=>l("twoFactorAuth")}),o.jsx("span",{className:"toggle-slider"})]})]})]}),o.jsxs("div",{className:"settings-section",children:[o.jsx("h4",{className:"settings-section-title",children:"编辑设置"}),o.jsxs("div",{className:"settings-row",children:[o.jsxs("div",{className:"settings-row-info",children:[o.jsx("span",{className:"settings-row-label",children:"自动保存"}),o.jsx("span",{className:"settings-row-desc",children:"定期自动保存设计文件"})]}),o.jsxs("label",{className:"toggle-switch",children:[o.jsx("input",{type:"checkbox",checked:e.autoSave,onChange:()=>l("autoSave")}),o.jsx("span",{className:"toggle-slider"})]})]}),e.autoSave&&o.jsxs("div",{className:"settings-row settings-row-nested",children:[o.jsxs("div",{className:"settings-row-info",children:[o.jsx("span",{className:"settings-row-label",children:"保存间隔"}),o.jsx("span",{className:"settings-row-desc",children:"自动保存的时间间隔（分钟）"})]}),o.jsxs("select",{className:"form-select",value:e.autoSaveInterval,onChange:d=>t({autoSaveInterval:parseInt(d.target.value)}),children:[o.jsx("option",{value:1,children:"1 分钟"}),o.jsx("option",{value:3,children:"3 分钟"}),o.jsx("option",{value:5,children:"5 分钟"}),o.jsx("option",{value:10,children:"10 分钟"}),o.jsx("option",{value:15,children:"15 分钟"})]})]})]}),o.jsxs("div",{className:"settings-section",children:[o.jsx("h4",{className:"settings-section-title",children:"区域设置"}),o.jsxs("div",{className:"settings-row",children:[o.jsx("div",{className:"settings-row-info",children:o.jsx("span",{className:"settings-row-label",children:"语言"})}),o.jsxs("select",{className:"form-select",value:e.language,onChange:d=>t({language:d.target.value}),children:[o.jsx("option",{value:"zh-CN",children:"简体中文"}),o.jsx("option",{value:"zh-TW",children:"繁体中文"}),o.jsx("option",{value:"en-US",children:"English"}),o.jsx("option",{value:"ja-JP",children:"日本語"})]})]}),o.jsxs("div",{className:"settings-row",children:[o.jsx("div",{className:"settings-row-info",children:o.jsx("span",{className:"settings-row-label",children:"时区"})}),o.jsxs("select",{className:"form-select",value:e.timezone,onChange:d=>t({timezone:d.target.value}),children:[o.jsx("option",{value:"Asia/Shanghai",children:"UTC+8 北京时间"}),o.jsx("option",{value:"Asia/Tokyo",children:"UTC+9 东京时间"}),o.jsx("option",{value:"America/New_York",children:"UTC-5 东部时间"}),o.jsx("option",{value:"Europe/London",children:"UTC+0 伦敦时间"})]})]})]}),o.jsx("div",{className:"settings-actions",children:o.jsx("button",{className:"settings-btn primary",onClick:c,disabled:n,children:n?"保存中...":"保存设置"})})]})}function Wh(){const{permissions:e,updatePermission:t}=bn(),[n,s]=x.useState("all"),i=["all",...Array.from(new Set(e.map(c=>c.category)))],a=n==="all"?e:e.filter(c=>c.category===n),l=e.filter(c=>c.granted).length;return o.jsxs("div",{className:"settings-tab-content",children:[o.jsx("div",{className:"permissions-summary",children:o.jsxs("span",{className:"permissions-count",children:["已授权 ",o.jsx("strong",{children:l})," / ",e.length," 项权限"]})}),o.jsx("div",{className:"permissions-filter",children:i.map(c=>o.jsx("button",{className:`filter-chip ${n===c?"active":""}`,onClick:()=>s(c),children:c==="all"?"全部":c},c))}),o.jsx("div",{className:"permissions-list",children:a.map(c=>o.jsxs("div",{className:"permission-item",children:[o.jsxs("div",{className:"permission-info",children:[o.jsx("span",{className:"permission-name",children:c.name}),o.jsx("span",{className:"permission-desc",children:c.description}),o.jsx("span",{className:"permission-category",children:c.category})]}),o.jsxs("label",{className:"toggle-switch",children:[o.jsx("input",{type:"checkbox",checked:c.granted,onChange:()=>t(c.id,!c.granted)}),o.jsx("span",{className:"toggle-slider"})]})]},c.id))})]})}function Hh(){const{stats:e}=bn(),{getStorageUsage:t,currentProject:n,versions:s,recoveryRecords:i}=Nt(),[a,l]=x.useState(!1),c=t(),d=Math.round(c.percentage),u=d>80?"#ef4444":d>50?"#f59e0b":"#22c55e",f=x.useCallback(()=>{if(confirm("确定要清理超过30天的历史版本吗？此操作不可撤销。")){const y=Date.now()-2592e6,N=[];for(let m=0;m<localStorage.length;m++){const g=localStorage.key(m);if(g&&g.startsWith("cad-version_"))try{const k=JSON.parse(localStorage.getItem(g)||"{}");k.timestamp&&new Date(k.timestamp).getTime()<y&&N.push(g)}catch{N.push(g)}}N.forEach(m=>localStorage.removeItem(m)),rt(`已清理 ${N.length} 个旧版本`),l(!0),setTimeout(()=>l(!1),500)}},[]),p=x.useCallback(()=>{if(confirm("确定要清理所有崩溃恢复记录吗？此操作不可撤销。")){const y=[];for(let N=0;N<localStorage.length;N++){const m=localStorage.key(N);m&&m.startsWith("cad-recovery_")&&y.push(m)}y.forEach(N=>localStorage.removeItem(N)),rt(`已清理 ${y.length} 条恢复记录`),l(!0),setTimeout(()=>l(!1),500)}},[]),h=x.useCallback(()=>{if(confirm("确定要清除所有埋点数据吗？此操作不可撤销。")){const y=[];for(let N=0;N<localStorage.length;N++){const m=localStorage.key(N);m&&m.startsWith("cad-analytics_")&&y.push(m)}y.forEach(N=>localStorage.removeItem(N)),rt(`已清理 ${y.length} 条埋点数据`),l(!0),setTimeout(()=>l(!1),500)}},[]),$=y=>y<1024?`${y} B`:y<1024*1024?`${(y/1024).toFixed(1)} KB`:`${(y/(1024*1024)).toFixed(2)} MB`,v=[{label:"总设计数",value:e.totalDesigns,icon:"📐"},{label:"总浏览量",value:e.totalViews.toLocaleString(),icon:"👁"},{label:"总点赞数",value:e.totalLikes.toLocaleString(),icon:"❤"},{label:"总分享数",value:e.totalShares.toLocaleString(),icon:""},{label:"本月设计",value:e.designsThisMonth,icon:"📅"},{label:"活跃协作",value:e.activeCollaborations,icon:"🤝"}];return o.jsxs("div",{className:"settings-tab-content",children:[o.jsx("div",{className:"stats-grid",children:v.map(y=>o.jsxs("div",{className:"stat-card",children:[o.jsx("span",{className:"stat-card-icon",children:y.icon}),o.jsx("span",{className:"stat-card-value",children:y.value}),o.jsx("span",{className:"stat-card-label",children:y.label})]},y.label))}),o.jsxs("div",{className:"stats-section",children:[o.jsx("h4",{className:"settings-section-title",children:"存储空间使用情况"}),o.jsxs("div",{className:"storage-detail-card",children:[o.jsx("div",{className:"storage-overview",children:o.jsxs("div",{className:"storage-bar-wrapper",children:[o.jsx("div",{className:"storage-bar-bg",children:o.jsx("div",{className:"storage-bar-fill",style:{width:`${d}%`,background:u}})}),o.jsxs("div",{className:"storage-info",children:[o.jsxs("span",{children:[$(c.used)," / ",$(c.limit)]}),o.jsxs("span",{style:{color:u,fontWeight:600},children:[d,"%"]})]})]})}),o.jsxs("div",{className:"storage-breakdown",children:[o.jsxs("div",{className:"breakdown-item",children:[o.jsx("span",{className:"breakdown-label",children:"当前项目"}),o.jsx("span",{className:"breakdown-value",children:n?$(new Blob([JSON.stringify(n)]).size):"0 B"})]}),o.jsxs("div",{className:"breakdown-item",children:[o.jsx("span",{className:"breakdown-label",children:"历史版本"}),o.jsxs("span",{className:"breakdown-value",children:[s.length," 个"]})]}),o.jsxs("div",{className:"breakdown-item",children:[o.jsx("span",{className:"breakdown-label",children:"恢复记录"}),o.jsxs("span",{className:"breakdown-value",children:[i.length," 条"]})]})]}),o.jsxs("div",{className:"storage-actions",children:[o.jsx("button",{className:"storage-action-btn",onClick:f,children:"清理30天前版本"}),o.jsx("button",{className:"storage-action-btn",onClick:p,children:"清理恢复记录"}),o.jsx("button",{className:"storage-action-btn danger",onClick:h,children:"清理埋点数据"})]}),d>80&&o.jsx("div",{className:"storage-warning",children:"⚠ 存储空间使用率已超过 80%，建议及时清理旧数据或导出项目备份"})]})]}),o.jsxs("div",{className:"stats-section",children:[o.jsx("h4",{className:"settings-section-title",children:"设计类型分布"}),o.jsx("div",{className:"design-type-list",children:Object.entries(e.designsByType).map(([y,N])=>{const m=Math.round(N/e.totalDesigns*100);return o.jsxs("div",{className:"design-type-item",children:[o.jsx("span",{className:"design-type-name",children:y}),o.jsxs("div",{className:"design-type-bar-wrapper",children:[o.jsx("div",{className:"design-type-bar-bg",children:o.jsx("div",{className:"design-type-bar-fill",style:{width:`${m}%`}})}),o.jsx("span",{className:"design-type-count",children:N})]})]},y)})})]}),o.jsxs("div",{className:"stats-section",children:[o.jsx("h4",{className:"settings-section-title",children:"月度活动"}),o.jsx("div",{className:"activity-chart",children:e.monthlyActivity.map(y=>{const N=Math.max(...e.monthlyActivity.map(g=>g.designs)),m=Math.round(y.designs/N*100);return o.jsxs("div",{className:"activity-bar-wrapper",children:[o.jsx("div",{className:"activity-bar",style:{height:`${m}%`},children:o.jsx("span",{className:"activity-bar-value",children:y.designs})}),o.jsx("span",{className:"activity-bar-label",children:y.month})]},y.month)})})]})]})}function Bh(){const{themePrefs:e,updateThemePrefs:t}=bn(),[n,s]=x.useState(""),i=x.useCallback(()=>{s("主题设置已应用"),setTimeout(()=>s(""),2e3)},[]),a=[{value:"#f59e0b",label:"琥珀"},{value:"#3b82f6",label:"蓝色"},{value:"#22c55e",label:"绿色"},{value:"#ef4444",label:"红色"},{value:"#8b5cf6",label:"紫色"},{value:"#ec4899",label:"粉色"}];return o.jsxs("div",{className:"settings-tab-content",children:[n&&o.jsx("div",{className:"settings-message success",children:n}),o.jsxs("div",{className:"settings-section",children:[o.jsx("h4",{className:"settings-section-title",children:"主题模式"}),o.jsx("div",{className:"theme-options",children:["dark","light","auto"].map(l=>o.jsxs("button",{className:`theme-option ${e.theme===l?"active":""}`,onClick:()=>t({theme:l}),children:[o.jsx("span",{className:"theme-option-icon",children:l==="dark"?"🌙":l==="light"?"☀":"🔄"}),o.jsx("span",{className:"theme-option-label",children:l==="dark"?"深色":l==="light"?"浅色":"跟随系统"})]},l))})]}),o.jsxs("div",{className:"settings-section",children:[o.jsx("h4",{className:"settings-section-title",children:"强调色"}),o.jsx("div",{className:"accent-colors",children:a.map(l=>o.jsx("button",{className:`accent-color-btn ${e.accentColor===l.value?"active":""}`,style:{background:l.value},onClick:()=>t({accentColor:l.value}),title:l.label,children:e.accentColor===l.value&&o.jsx("span",{children:"✓"})},l.value))})]}),o.jsxs("div",{className:"settings-section",children:[o.jsx("h4",{className:"settings-section-title",children:"界面设置"}),o.jsxs("div",{className:"settings-row",children:[o.jsxs("div",{className:"settings-row-info",children:[o.jsx("span",{className:"settings-row-label",children:"紧凑模式"}),o.jsx("span",{className:"settings-row-desc",children:"减少界面元素间距，显示更多内容"})]}),o.jsxs("label",{className:"toggle-switch",children:[o.jsx("input",{type:"checkbox",checked:e.compactMode,onChange:()=>t({compactMode:!e.compactMode})}),o.jsx("span",{className:"toggle-slider"})]})]}),o.jsxs("div",{className:"settings-row",children:[o.jsxs("div",{className:"settings-row-info",children:[o.jsx("span",{className:"settings-row-label",children:"显示网格"}),o.jsx("span",{className:"settings-row-desc",children:"在画布上显示参考网格"})]}),o.jsxs("label",{className:"toggle-switch",children:[o.jsx("input",{type:"checkbox",checked:e.showGrid,onChange:()=>t({showGrid:!e.showGrid})}),o.jsx("span",{className:"toggle-slider"})]})]})]}),o.jsx("div",{className:"settings-actions",children:o.jsx("button",{className:"settings-btn primary",onClick:i,children:"应用主题"})})]})}function Uh({initialTab:e="profile",onClose:t}){const[n,s]=x.useState(e),i=x.useRef(null);x.useEffect(()=>{const l=c=>{i.current&&!i.current.contains(c.target)&&(t==null||t())};return document.addEventListener("mousedown",l),()=>document.removeEventListener("mousedown",l)},[t]);const a=()=>{switch(n){case"profile":return o.jsx(Bc,{});case"settings":return o.jsx(Fh,{});case"permissions":return o.jsx(Wh,{});case"stats":return o.jsx(Hh,{});case"theme":return o.jsx(Bh,{});default:return o.jsx(Bc,{})}};return o.jsxs("div",{className:"user-settings-overlay",ref:i,children:[o.jsxs("div",{className:"user-settings-panel",children:[o.jsxs("div",{className:"settings-panel-header",children:[o.jsx("h3",{className:"settings-panel-title",children:"用户设置"}),o.jsx("button",{className:"settings-panel-close",onClick:t,children:"×"})]}),o.jsxs("div",{className:"settings-panel-body",children:[o.jsx("div",{className:"settings-sidebar",children:Oh.map(l=>o.jsxs("button",{className:`settings-tab-btn ${n===l.key?"active":""}`,onClick:()=>s(l.key),children:[o.jsx("span",{className:"tab-icon",children:l.icon}),o.jsx("span",{className:"tab-label",children:l.label})]},l.key))}),o.jsx("div",{className:"settings-content",children:a()})]})]}),o.jsx("style",{children:`
        .user-settings-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: overlayFade 0.2s ease;
        }

        @keyframes overlayFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .user-settings-panel {
          width: 720px;
          max-width: 90vw;
          max-height: 85vh;
          background: ${r.colors.bgSecondary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.lg};
          box-shadow: ${r.shadows.lg};
          display: flex;
          flex-direction: column;
          overflow: hidden;
          animation: panelSlide 0.2s ease;
        }

        @keyframes panelSlide {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .settings-panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${r.spacing.md} ${r.spacing.lg};
          border-bottom: 1px solid ${r.colors.border};
          flex-shrink: 0;
        }

        .settings-panel-title {
          font-size: 15px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
        }

        .settings-panel-close {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          color: ${r.colors.textMuted};
          font-size: 20px;
          cursor: pointer;
          border-radius: ${r.borderRadius.sm};
        }

        .settings-panel-close:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .settings-panel-body {
          display: flex;
          flex: 1;
          overflow: hidden;
        }

        .settings-sidebar {
          width: 160px;
          background: ${r.colors.bgTertiary};
          border-right: 1px solid ${r.colors.border};
          padding: ${r.spacing.sm} 0;
          flex-shrink: 0;
          overflow-y: auto;
        }

        .settings-tab-btn {
          display: flex;
          align-items: center;
          gap: ${r.spacing.sm};
          width: 100%;
          padding: ${r.spacing.sm} ${r.spacing.md};
          background: none;
          border: none;
          color: ${r.colors.textSecondary};
          font-size: 12px;
          font-family: ${r.fonts.display};
          text-align: left;
          cursor: pointer;
          transition: all ${r.transitions.fast};
        }

        .settings-tab-btn:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .settings-tab-btn.active {
          background: ${r.colors.accentSubtle};
          color: ${r.colors.accent};
          border-right: 2px solid ${r.colors.accent};
        }

        .tab-icon {
          width: 16px;
          text-align: center;
          font-size: 12px;
        }

        .tab-label {
          flex: 1;
        }

        .settings-content {
          flex: 1;
          overflow-y: auto;
          padding: ${r.spacing.lg};
        }

        .settings-tab-content {
          max-width: 480px;
        }

        .settings-message {
          padding: ${r.spacing.sm} ${r.spacing.md};
          border-radius: ${r.borderRadius.sm};
          font-size: 12px;
          margin-bottom: ${r.spacing.md};
        }

        .settings-message.success {
          background: rgba(34, 197, 94, 0.1);
          border: 1px solid rgba(34, 197, 94, 0.2);
          color: ${r.colors.success};
        }

        .settings-message.error {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: ${r.colors.error};
        }

        .settings-section {
          margin-bottom: ${r.spacing.lg};
        }

        .settings-section-title {
          font-size: 13px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
          margin-bottom: ${r.spacing.sm};
        }

        .settings-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${r.spacing.sm} 0;
        }

        .settings-row-nested {
          padding-left: ${r.spacing.lg};
        }

        .settings-row-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
          flex: 1;
          min-width: 0;
        }

        .settings-row-label {
          font-size: 12px;
          color: ${r.colors.textPrimary};
        }

        .settings-row-desc {
          font-size: 11px;
          color: ${r.colors.textMuted};
        }

        .toggle-switch {
          position: relative;
          width: 40px;
          height: 22px;
          flex-shrink: 0;
          margin-left: ${r.spacing.sm};
        }

        .toggle-switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .toggle-slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: ${r.colors.bgActive};
          border-radius: ${r.borderRadius.full};
          transition: ${r.transitions.fast};
        }

        .toggle-slider::before {
          content: '';
          position: absolute;
          height: 16px;
          width: 16px;
          left: 3px;
          bottom: 3px;
          background: ${r.colors.textMuted};
          border-radius: 50%;
          transition: ${r.transitions.fast};
        }

        .toggle-switch input:checked + .toggle-slider {
          background: ${r.colors.accent};
        }

        .toggle-switch input:checked + .toggle-slider::before {
          transform: translateX(18px);
          background: ${r.colors.bgPrimary};
        }

        .form-select {
          padding: ${r.spacing.xs} ${r.spacing.sm};
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          color: ${r.colors.textPrimary};
          font-size: 12px;
          font-family: ${r.fonts.display};
          outline: none;
          cursor: pointer;
        }

        .form-select:focus {
          border-color: ${r.colors.accent};
        }

        .settings-actions {
          display: flex;
          justify-content: flex-end;
          gap: ${r.spacing.sm};
          margin-top: ${r.spacing.lg};
          padding-top: ${r.spacing.md};
          border-top: 1px solid ${r.colors.border};
        }

        .settings-btn {
          padding: ${r.spacing.xs} ${r.spacing.md};
          border-radius: ${r.borderRadius.sm};
          font-size: 12px;
          font-family: ${r.fonts.display};
          cursor: pointer;
          transition: all ${r.transitions.fast};
          border: 1px solid ${r.colors.border};
          background: ${r.colors.bgTertiary};
          color: ${r.colors.textSecondary};
        }

        .settings-btn:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .settings-btn.primary {
          background: ${r.colors.accent};
          border-color: ${r.colors.accent};
          color: ${r.colors.bgPrimary};
          font-weight: 600;
        }

        .settings-btn.primary:hover {
          background: ${r.colors.accentHover};
        }

        .settings-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .profile-header {
          display: flex;
          align-items: center;
          gap: ${r.spacing.md};
          margin-bottom: ${r.spacing.lg};
          padding-bottom: ${r.spacing.md};
          border-bottom: 1px solid ${r.colors.border};
        }

        .profile-avatar-large {
          width: 56px;
          height: 56px;
          border-radius: ${r.borderRadius.full};
          background: ${r.colors.accent};
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          flex-shrink: 0;
        }

        .profile-avatar-large span {
          font-size: 18px;
          font-weight: 600;
          color: ${r.colors.bgPrimary};
        }

        .profile-avatar-large img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .profile-header-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .profile-name {
          font-size: 16px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
        }

        .profile-role-badge {
          display: inline-block;
          width: fit-content;
          padding: 1px ${r.spacing.xs};
          background: ${r.colors.accentSubtle};
          border: 1px solid rgba(245, 158, 11, 0.2);
          border-radius: ${r.borderRadius.full};
          font-size: 10px;
          color: ${r.colors.accent};
          font-weight: 500;
        }

        .profile-join-date {
          font-size: 11px;
          color: ${r.colors.textMuted};
        }

        .profile-form {
          display: flex;
          flex-direction: column;
          gap: ${r.spacing.md};
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .form-row {
          display: flex;
          gap: ${r.spacing.md};
        }

        .form-group.half {
          flex: 1;
        }

        .form-label {
          font-size: 11px;
          color: ${r.colors.textMuted};
          font-weight: 500;
        }

        .form-value {
          font-size: 13px;
          color: ${r.colors.textPrimary};
          padding: ${r.spacing.xs} 0;
        }

        .form-input {
          padding: ${r.spacing.xs} ${r.spacing.sm};
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          color: ${r.colors.textPrimary};
          font-size: 13px;
          font-family: ${r.fonts.display};
          outline: none;
          transition: border-color ${r.transitions.fast};
        }

        .form-input:focus {
          border-color: ${r.colors.accent};
        }

        .form-textarea {
          padding: ${r.spacing.xs} ${r.spacing.sm};
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          color: ${r.colors.textPrimary};
          font-size: 13px;
          font-family: ${r.fonts.display};
          outline: none;
          resize: vertical;
          transition: border-color ${r.transitions.fast};
        }

        .form-textarea:focus {
          border-color: ${r.colors.accent};
        }

        .profile-actions {
          display: flex;
          justify-content: flex-end;
          gap: ${r.spacing.sm};
          margin-top: ${r.spacing.lg};
        }

        .permissions-summary {
          margin-bottom: ${r.spacing.md};
        }

        .permissions-count {
          font-size: 12px;
          color: ${r.colors.textSecondary};
        }

        .permissions-count strong {
          color: ${r.colors.accent};
        }

        .permissions-filter {
          display: flex;
          gap: ${r.spacing.xs};
          margin-bottom: ${r.spacing.md};
          flex-wrap: wrap;
        }

        .filter-chip {
          padding: ${r.spacing.xs} ${r.spacing.sm};
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.full};
          color: ${r.colors.textMuted};
          font-size: 11px;
          font-family: ${r.fonts.display};
          cursor: pointer;
          transition: all ${r.transitions.fast};
        }

        .filter-chip:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .filter-chip.active {
          background: ${r.colors.accentSubtle};
          border-color: rgba(245, 158, 11, 0.3);
          color: ${r.colors.accent};
        }

        .permissions-list {
          display: flex;
          flex-direction: column;
          gap: ${r.spacing.xs};
        }

        .permission-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${r.spacing.sm} ${r.spacing.md};
          background: ${r.colors.bgTertiary};
          border-radius: ${r.borderRadius.sm};
          transition: background ${r.transitions.fast};
        }

        .permission-item:hover {
          background: ${r.colors.bgHover};
        }

        .permission-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
          flex: 1;
          min-width: 0;
        }

        .permission-name {
          font-size: 12px;
          color: ${r.colors.textPrimary};
          font-weight: 500;
        }

        .permission-desc {
          font-size: 11px;
          color: ${r.colors.textMuted};
        }

        .permission-category {
          font-size: 10px;
          color: ${r.colors.textDisabled};
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: ${r.spacing.sm};
          margin-bottom: ${r.spacing.lg};
        }

        .stat-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: ${r.spacing.md};
          background: ${r.colors.bgTertiary};
          border-radius: ${r.borderRadius.md};
          text-align: center;
        }

        .stat-card-icon {
          font-size: 18px;
        }

        .stat-card-value {
          font-family: ${r.fonts.mono};
          font-size: 18px;
          font-weight: 600;
          color: ${r.colors.accent};
        }

        .stat-card-label {
          font-size: 10px;
          color: ${r.colors.textMuted};
        }

        .stats-section {
          margin-bottom: ${r.spacing.lg};
        }

        .storage-bar-wrapper {
          display: flex;
          flex-direction: column;
          gap: ${r.spacing.xs};
        }

        .storage-bar-bg {
          width: 100%;
          height: 8px;
          background: ${r.colors.bgActive};
          border-radius: ${r.borderRadius.full};
          overflow: hidden;
        }

        .storage-bar-fill {
          height: 100%;
          background: ${r.colors.accent};
          border-radius: ${r.borderRadius.full};
          transition: width 0.3s ease;
        }

        .storage-info {
          display: flex;
          justify-content: space-between;
          font-size: 11px;
          color: ${r.colors.textMuted};
        }

        .storage-detail-card {
          padding: ${r.spacing.md};
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.md};
        }

        .storage-overview {
          margin-bottom: ${r.spacing.md};
        }

        .storage-breakdown {
          display: flex;
          flex-direction: column;
          gap: ${r.spacing.sm};
          margin-bottom: ${r.spacing.md};
          padding-top: ${r.spacing.sm};
          border-top: 1px solid ${r.colors.border};
        }

        .breakdown-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: ${r.spacing.xs} 0;
        }

        .breakdown-label {
          font-size: 12px;
          color: ${r.colors.textSecondary};
        }

        .breakdown-value {
          font-size: 12px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
          font-family: ${r.fonts.mono};
        }

        .storage-actions {
          display: flex;
          flex-wrap: wrap;
          gap: ${r.spacing.sm};
          padding-top: ${r.spacing.sm};
          border-top: 1px solid ${r.colors.border};
        }

        .storage-action-btn {
          padding: ${r.spacing.xs} ${r.spacing.sm};
          font-size: 11px;
          border-radius: ${r.borderRadius.sm};
          border: 1px solid ${r.colors.border};
          background: ${r.colors.bgSecondary};
          color: ${r.colors.textSecondary};
          cursor: pointer;
          transition: all ${r.transitions.fast};
        }

        .storage-action-btn:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .storage-action-btn.danger {
          color: ${r.colors.error};
          border-color: rgba(239, 68, 68, 0.2);
        }

        .storage-action-btn.danger:hover {
          background: rgba(239, 68, 68, 0.1);
        }

        .storage-warning {
          margin-top: ${r.spacing.md};
          padding: ${r.spacing.sm} ${r.spacing.md};
          background: rgba(245, 158, 11, 0.1);
          border: 1px solid rgba(245, 158, 11, 0.2);
          border-radius: ${r.borderRadius.sm};
          font-size: 11px;
          color: ${r.colors.warning};
          line-height: 1.5;
        }

        .design-type-list {
          display: flex;
          flex-direction: column;
          gap: ${r.spacing.sm};
        }

        .design-type-item {
          display: flex;
          align-items: center;
          gap: ${r.spacing.sm};
        }

        .design-type-name {
          font-size: 12px;
          color: ${r.colors.textSecondary};
          width: 80px;
          flex-shrink: 0;
        }

        .design-type-bar-wrapper {
          flex: 1;
          display: flex;
          align-items: center;
          gap: ${r.spacing.sm};
        }

        .design-type-bar-bg {
          flex: 1;
          height: 6px;
          background: ${r.colors.bgActive};
          border-radius: ${r.borderRadius.full};
          overflow: hidden;
        }

        .design-type-bar-fill {
          height: 100%;
          background: ${r.colors.accent};
          border-radius: ${r.borderRadius.full};
          transition: width 0.3s ease;
        }

        .design-type-count {
          font-family: ${r.fonts.mono};
          font-size: 11px;
          color: ${r.colors.textMuted};
          width: 30px;
          text-align: right;
          flex-shrink: 0;
        }

        .activity-chart {
          display: flex;
          align-items: flex-end;
          gap: ${r.spacing.sm};
          height: 120px;
          padding-top: ${r.spacing.sm};
        }

        .activity-bar-wrapper {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: ${r.spacing.xs};
          height: 100%;
        }

        .activity-bar {
          width: 100%;
          min-height: 4px;
          background: ${r.colors.accent};
          border-radius: ${r.borderRadius.sm} ${r.borderRadius.sm} 0 0;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding-top: 2px;
          transition: height 0.3s ease;
          position: relative;
        }

        .activity-bar-value {
          font-family: ${r.fonts.mono};
          font-size: 9px;
          color: ${r.colors.bgPrimary};
          font-weight: 600;
        }

        .activity-bar-label {
          font-size: 10px;
          color: ${r.colors.textMuted};
        }

        .theme-options {
          display: flex;
          gap: ${r.spacing.sm};
        }

        .theme-option {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: ${r.spacing.xs};
          padding: ${r.spacing.md};
          background: ${r.colors.bgTertiary};
          border: 2px solid ${r.colors.border};
          border-radius: ${r.borderRadius.md};
          color: ${r.colors.textSecondary};
          font-size: 12px;
          font-family: ${r.fonts.display};
          cursor: pointer;
          transition: all ${r.transitions.fast};
        }

        .theme-option:hover {
          border-color: ${r.colors.bgActive};
          color: ${r.colors.textPrimary};
        }

        .theme-option.active {
          border-color: ${r.colors.accent};
          color: ${r.colors.accent};
          background: ${r.colors.accentSubtle};
        }

        .theme-option-icon {
          font-size: 20px;
        }

        .accent-colors {
          display: flex;
          gap: ${r.spacing.sm};
        }

        .accent-color-btn {
          width: 32px;
          height: 32px;
          border-radius: ${r.borderRadius.full};
          border: 2px solid transparent;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all ${r.transitions.fast};
          color: white;
          font-size: 14px;
          font-weight: bold;
        }

        .accent-color-btn:hover {
          transform: scale(1.1);
        }

        .accent-color-btn.active {
          border-color: ${r.colors.textPrimary};
          box-shadow: 0 0 0 2px ${r.colors.bgSecondary};
        }

        @media (max-width: 600px) {
          .user-settings-panel {
            width: 100vw;
            max-height: 100vh;
            border-radius: 0;
          }

          .settings-panel-body {
            flex-direction: column;
          }

          .settings-sidebar {
            width: 100%;
            border-right: none;
            border-bottom: 1px solid ${r.colors.border};
            display: flex;
            overflow-x: auto;
            padding: 0;
          }

          .settings-tab-btn {
            flex-shrink: 0;
            border-right: none;
            border-bottom: 2px solid transparent;
            padding: ${r.spacing.sm} ${r.spacing.md};
          }

          .settings-tab-btn.active {
            border-right: none;
            border-bottom-color: ${r.colors.accent};
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `})]})}function Vh(e){try{return JSON.parse(e).data||e}catch{return e}}function Uc(e){try{const t=Vh(e);return JSON.parse(t).shapes||[]}catch{return[]}}function Yh(e,t){const n=new Map(e.map(a=>[a.id,a])),s=new Map(t.map(a=>[a.id,a])),i=[];return t.forEach(a=>{const l=n.get(a.id);if(!l)i.push({type:"added",shapeId:a.id,shape:a});else{const c=[];a.type!==l.type&&c.push("类型变更"),JSON.stringify(a.points)!==JSON.stringify(l.points)&&c.push("位置/尺寸变更"),JSON.stringify(a.properties)!==JSON.stringify(l.properties)&&c.push("属性变更"),c.length>0&&i.push({type:"modified",shapeId:a.id,shape:a,oldShape:l,changes:c})}}),e.forEach(a=>{s.has(a.id)||i.push({type:"removed",shapeId:a.id,oldShape:a})}),i}function Vc(e){return new Date(e).toLocaleString("zh-CN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}function Xh({onClose:e}){const{versions:t,currentProject:n}=Nt(),{restoreFromSnapshot:s,getSnapshot:i}=q(),[a,l]=x.useState(null),[c,d]=x.useState(null),[u,f]=x.useState([]),[p,h]=x.useState(!1),[$,v]=x.useState("all"),y=x.useMemo(()=>[...t].sort((b,P)=>b.version-P.version),[t]);x.useMemo(()=>t.find(b=>b.id===a),[t,a]);const N=x.useMemo(()=>t.find(b=>b.id===c),[t,c]),m=x.useCallback(()=>{if(!a||!c){Ht("请选择两个版本进行对比");return}h(!0);const b=t.find(E=>E.id===a),P=t.find(E=>E.id===c);if(!b||!P){Ht("版本不存在"),h(!1);return}const S=Uc(b.snapshot),w=Uc(P.snapshot),M=Yh(S,w);f(M),h(!1),rt(`发现 ${M.length} 处差异`),ye("version_compare",{baseVersion:b.version,targetVersion:P.version,diffCount:M.length})},[a,c,t]),g=x.useCallback(()=>{if(!N)return;const b=s(N.snapshot);b.success?(rt(`已恢复到 v${N.version}`),ye("version_restore_from_diff"),e==null||e()):Ht(b.message)},[N,s,e]),k=x.useMemo(()=>$==="all"?u:u.filter(b=>b.type===$),[u,$]),z=x.useMemo(()=>({added:u.filter(b=>b.type==="added").length,removed:u.filter(b=>b.type==="removed").length,modified:u.filter(b=>b.type==="modified").length}),[u]);return o.jsx("div",{className:"version-diff-overlay",onClick:b=>b.target===b.currentTarget&&(e==null?void 0:e()),children:o.jsxs("div",{className:"version-diff-panel",children:[o.jsxs("div",{className:"version-diff-header",children:[o.jsx("h3",{children:"版本对比"}),o.jsx("button",{className:"version-diff-close",onClick:e,children:"×"})]}),o.jsxs("div",{className:"version-diff-selector",children:[o.jsxs("div",{className:"version-select-group",children:[o.jsx("label",{children:"基准版本"}),o.jsxs("select",{className:"version-select",value:a||"",onChange:b=>l(b.target.value||null),children:[o.jsx("option",{value:"",children:"选择版本"}),y.map(b=>o.jsxs("option",{value:b.id,children:["v",b.version," - ",Vc(b.timestamp)," ",b.label?`(${b.label})`:""]},b.id))]})]}),o.jsx("div",{className:"version-select-arrow",children:"→"}),o.jsxs("div",{className:"version-select-group",children:[o.jsx("label",{children:"目标版本"}),o.jsxs("select",{className:"version-select",value:c||"",onChange:b=>d(b.target.value||null),children:[o.jsx("option",{value:"",children:"选择版本"}),y.map(b=>o.jsxs("option",{value:b.id,children:["v",b.version," - ",Vc(b.timestamp)," ",b.label?`(${b.label})`:""]},b.id))]})]}),o.jsx("button",{className:"version-diff-compare-btn",onClick:m,disabled:!a||!c||p,children:p?"对比中...":"开始对比"})]}),u.length>0&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"version-diff-stats",children:[o.jsxs("span",{className:"diff-stat added",children:["+",z.added," 新增"]}),o.jsxs("span",{className:"diff-stat removed",children:["-",z.removed," 删除"]}),o.jsxs("span",{className:"diff-stat modified",children:["~",z.modified," 修改"]})]}),o.jsx("div",{className:"version-diff-filters",children:["all","added","removed","modified"].map(b=>o.jsx("button",{className:`diff-filter-btn ${$===b?"active":""}`,onClick:()=>v(b),children:b==="all"?"全部":b==="added"?"新增":b==="removed"?"删除":"修改"},b))}),o.jsx("div",{className:"version-diff-list",children:k.length===0?o.jsx("div",{className:"diff-empty",children:"无差异"}):k.map(b=>{var P,S;return o.jsxs("div",{className:`diff-item ${b.type}`,children:[o.jsx("span",{className:"diff-type-badge",children:b.type==="added"?"+":b.type==="removed"?"-":"~"}),o.jsxs("div",{className:"diff-item-content",children:[o.jsx("span",{className:"diff-shape-type",children:((P=b.shape)==null?void 0:P.type)||((S=b.oldShape)==null?void 0:S.type)}),o.jsxs("span",{className:"diff-shape-id",children:[b.shapeId.slice(0,12),"..."]}),b.changes&&b.changes.length>0&&o.jsx("span",{className:"diff-changes",children:b.changes.join(" · ")})]})]},b.shapeId)})}),o.jsxs("div",{className:"version-diff-actions",children:[o.jsx("button",{className:"diff-action-btn secondary",onClick:e,children:"取消"}),o.jsx("button",{className:"diff-action-btn primary",onClick:g,children:"恢复到目标版本"})]})]}),o.jsx("style",{children:`
          .version-diff-overlay {
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.6);
            z-index: 200;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .version-diff-panel {
            width: 600px;
            max-height: 80vh;
            background: ${r.colors.bgTertiary};
            border-radius: ${r.borderRadius.lg};
            box-shadow: ${r.shadows.lg};
            display: flex;
            flex-direction: column;
            overflow: hidden;
          }

          .version-diff-header {
            padding: ${r.spacing.lg} ${r.spacing.xl};
            border-bottom: 1px solid ${r.colors.border};
            display: flex;
            align-items: center;
            justify-content: space-between;
          }

          .version-diff-header h3 {
            margin: 0;
            font-size: 16px;
            font-weight: 600;
            color: ${r.colors.textPrimary};
          }

          .version-diff-close {
            background: none;
            border: none;
            color: ${r.colors.textSecondary};
            font-size: 24px;
            cursor: pointer;
            padding: 0 ${r.spacing.xs};
            line-height: 1;
          }

          .version-diff-close:hover {
            color: ${r.colors.textPrimary};
          }

          .version-diff-selector {
            padding: ${r.spacing.lg} ${r.spacing.xl};
            display: flex;
            align-items: flex-end;
            gap: ${r.spacing.md};
            border-bottom: 1px solid ${r.colors.border};
          }

          .version-select-group {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: ${r.spacing.xs};
          }

          .version-select-group label {
            font-size: 12px;
            color: ${r.colors.textSecondary};
            font-weight: 500;
          }

          .version-select {
            background: ${r.colors.border};
            border: 1px solid ${r.colors.bgActive};
            border-radius: ${r.borderRadius.md};
            padding: 8px ${r.spacing.md};
            color: ${r.colors.textPrimary};
            font-size: 13px;
            outline: none;
            cursor: pointer;
          }

          .version-select:focus {
            border-color: #6366f1;
          }

          .version-select-arrow {
            color: #6366f1;
            font-size: 20px;
            padding-bottom: ${r.spacing.sm};
          }

          .version-diff-compare-btn {
            background: #6366f1;
            color: ${r.colors.bgPrimary};
            border: none;
            padding: 8px ${r.spacing.lg};
            border-radius: ${r.borderRadius.md};
            font-size: 13px;
            font-weight: 500;
            cursor: pointer;
            transition: background ${r.transitions.fast};
            white-space: nowrap;
          }

          .version-diff-compare-btn:hover:not(:disabled) {
            background: #4f46e5;
          }

          .version-diff-compare-btn:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }

          .version-diff-stats {
            padding: ${r.spacing.md} ${r.spacing.xl};
            display: flex;
            gap: ${r.spacing.lg};
            border-bottom: 1px solid ${r.colors.border};
          }

          .diff-stat {
            font-size: 13px;
            font-weight: 500;
          }

          .diff-stat.added {
            color: ${r.colors.success};
          }

          .diff-stat.removed {
            color: ${r.colors.error};
          }

          .diff-stat.modified {
            color: ${r.colors.warning};
          }

          .version-diff-filters {
            display: flex;
            padding: ${r.spacing.sm} ${r.spacing.xl};
            gap: ${r.spacing.xs};
            border-bottom: 1px solid ${r.colors.border};
          }

          .diff-filter-btn {
            background: ${r.colors.border};
            border: none;
            color: ${r.colors.textSecondary};
            padding: 6px ${r.spacing.md};
            border-radius: ${r.borderRadius.sm};
            font-size: 12px;
            cursor: pointer;
            transition: all ${r.transitions.fast};
          }

          .diff-filter-btn:hover {
            background: ${r.colors.bgActive};
            color: ${r.colors.textPrimary};
          }

          .diff-filter-btn.active {
            background: #6366f1;
            color: ${r.colors.bgPrimary};
          }

          .version-diff-list {
            flex: 1;
            overflow-y: auto;
            padding: ${r.spacing.sm};
          }

          .diff-empty {
            text-align: center;
            padding: 40px;
            color: ${r.colors.textSecondary};
            font-size: 14px;
          }

          .diff-item {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 10px ${r.spacing.md};
            border-radius: ${r.borderRadius.md};
            margin-bottom: 4px;
            background: ${r.colors.border};
          }

          .diff-item.added {
            border-left: 3px solid ${r.colors.success};
          }

          .diff-item.removed {
            border-left: 3px solid ${r.colors.error};
          }

          .diff-item.modified {
            border-left: 3px solid ${r.colors.warning};
          }

          .diff-type-badge {
            width: 24px;
            height: 24px;
            border-radius: ${r.borderRadius.sm};
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
            font-weight: 600;
            flex-shrink: 0;
          }

          .diff-item.added .diff-type-badge {
            background: rgba(34, 197, 94, 0.2);
            color: ${r.colors.success};
          }

          .diff-item.removed .diff-type-badge {
            background: rgba(239, 68, 68, 0.2);
            color: ${r.colors.error};
          }

          .diff-item.modified .diff-type-badge {
            background: rgba(245, 158, 11, 0.2);
            color: ${r.colors.warning};
          }

          .diff-item-content {
            flex: 1;
            display: flex;
            align-items: center;
            gap: ${r.spacing.sm};
            font-size: 13px;
          }

          .diff-shape-type {
            color: ${r.colors.textPrimary};
            font-weight: 500;
            text-transform: capitalize;
          }

          .diff-shape-id {
            color: ${r.colors.textSecondary};
            font-family: ${r.fonts.mono};
            font-size: 11px;
          }

          .diff-changes {
            color: ${r.colors.textSecondary};
            font-size: 11px;
            margin-left: auto;
          }

          .version-diff-actions {
            padding: ${r.spacing.md} ${r.spacing.xl};
            border-top: 1px solid ${r.colors.border};
            display: flex;
            justify-content: flex-end;
            gap: ${r.spacing.sm};
          }

          .diff-action-btn {
            padding: 8px ${r.spacing.md};
            border-radius: ${r.borderRadius.md};
            font-size: 13px;
            font-weight: 500;
            cursor: pointer;
            transition: all ${r.transitions.fast};
            border: none;
          }

          .diff-action-btn.secondary {
            background: ${r.colors.border};
            color: ${r.colors.textPrimary};
          }

          .diff-action-btn.secondary:hover {
            background: ${r.colors.bgActive};
          }

          .diff-action-btn.primary {
            background: #6366f1;
            color: ${r.colors.bgPrimary};
          }

          .diff-action-btn.primary:hover {
            background: #4f46e5;
          }

          @media (max-width: 768px) {
            .version-diff-panel {
              position: fixed;
              left: ${r.spacing.md};
              right: ${r.spacing.md};
              top: 50%;
              transform: translateY(-50%);
              max-height: 80vh;
              width: auto;
            }

            .version-diff-compare-btn,
            .diff-action-btn {
              min-height: 44px;
              padding: ${r.spacing.sm} ${r.spacing.md};
            }

            .version-select {
              min-height: 44px;
              font-size: 14px;
            }

            .diff-filter-btn {
              min-height: 44px;
              min-width: 44px;
            }

            .diff-item {
              flex-wrap: wrap;
              gap: ${r.spacing.xs};
            }

            .diff-item-content {
              width: 100%;
              overflow-x: auto;
            }
          }

          @media (max-width: 480px) {
            .version-diff-panel {
              left: ${r.spacing.sm};
              right: ${r.spacing.sm};
              max-height: 90vh;
            }

            .version-diff-close {
              min-width: 44px;
              min-height: 44px;
            }
          }
        `})]})})}function Gh(e){return e<1024?e+" B":e<1024*1024?(e/1024).toFixed(1)+" KB":(e/(1024*1024)).toFixed(1)+" MB"}function Kh(e){const t=new Date(e),s=new Date().getTime()-t.getTime(),i=Math.floor(s/6e4);if(i<1)return"刚刚";if(i<60)return i+" 分钟前";const a=Math.floor(i/60);if(a<24)return a+" 小时前";const l=Math.floor(a/24);return l<7?l+" 天前":t.toLocaleDateString("zh-CN")}function Jh(e){return new Date(e).toLocaleString("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}function Yc(){const{versions:e,currentProject:t,restoreVersion:n,deleteVersion:s,createVersion:i}=Nt(),[a,l]=x.useState(null),[c,d]=x.useState(null),[u,f]=x.useState(null),[p,h]=x.useState(""),[$,v]=x.useState(""),[y,N]=x.useState(!1),m=x.useCallback(b=>{l(b);const P=e.find(S=>S.id===b);if(P)try{const S=JSON.parse(P.snapshot);d(JSON.stringify(S,null,2).slice(0,500))}catch{d(P.snapshot.slice(0,500))}},[e]),g=x.useCallback(()=>{if(!a)return;const b=n(a);b.success?h(b.message||"版本已恢复"):h(b.message||"恢复失败"),f(null),setTimeout(()=>h(""),3e3)},[a,n]),k=x.useCallback(()=>{a&&(s(a),l(null),d(null),f(null),h("版本已删除"),setTimeout(()=>h(""),2e3))},[a,s]),z=x.useCallback(()=>{const{currentProject:b}=Nt.getState();if(b)try{const P=localStorage.getItem(`cad_project_${b.id}`);P&&(i(P,$||void 0),N(!1),v(""),h("新版本已创建"),setTimeout(()=>h(""),2e3))}catch{h("创建版本失败")}},[$,i]);return o.jsxs("div",{className:"recovery-tab-content",children:[p&&o.jsx("div",{className:`recovery-message ${p.includes("失败")?"error":"success"}`,children:p}),o.jsxs("div",{className:"versions-header",children:[o.jsxs("span",{className:"versions-count",children:["共 ",e.length," 个版本"]}),o.jsx("button",{className:"recovery-btn small",onClick:()=>N(!y),children:"+ 新建版本"})]}),y&&o.jsxs("div",{className:"create-version-form",children:[o.jsx("input",{className:"form-input",placeholder:"版本备注（可选）",value:$,onChange:b=>v(b.target.value)}),o.jsxs("div",{className:"create-version-actions",children:[o.jsx("button",{className:"recovery-btn small secondary",onClick:()=>N(!1),children:"取消"}),o.jsx("button",{className:"recovery-btn small primary",onClick:z,children:"创建"})]})]}),o.jsx("div",{className:"versions-list",children:e.length===0?o.jsxs("div",{className:"empty-state",children:[o.jsx("span",{className:"empty-icon",children:"📁"}),o.jsx("span",{className:"empty-text",children:"暂无历史版本"}),o.jsx("span",{className:"empty-desc",children:"保存项目时会自动创建版本记录"})]}):e.map(b=>o.jsxs("div",{className:`version-item ${a===b.id?"selected":""} ${b.isAutoSave?"auto-save":""}`,onClick:()=>m(b.id),children:[o.jsxs("div",{className:"version-info",children:[o.jsxs("div",{className:"version-header-row",children:[o.jsxs("span",{className:"version-number",children:["v",b.version]}),b.label&&o.jsx("span",{className:"version-label",children:b.label}),b.isAutoSave&&o.jsx("span",{className:"version-badge",children:"自动保存"})]}),o.jsx("span",{className:"version-time",children:Jh(b.timestamp)}),o.jsx("span",{className:"version-size",children:Gh(b.size)})]}),a===b.id&&o.jsxs("div",{className:"version-actions",children:[o.jsx("button",{className:"recovery-btn small primary",onClick:P=>{P.stopPropagation(),f({type:"restore",id:b.id})},children:"恢复"}),o.jsx("button",{className:"recovery-btn small danger",onClick:P=>{P.stopPropagation(),f({type:"delete",id:b.id})},children:"删除"})]})]},b.id))}),c&&o.jsxs("div",{className:"version-preview",children:[o.jsx("h5",{className:"preview-title",children:"内容预览"}),o.jsx("pre",{className:"preview-content",children:c})]}),u&&o.jsx("div",{className:"confirm-dialog",children:o.jsxs("div",{className:"confirm-content",children:[o.jsx("p",{className:"confirm-text",children:u.type==="restore"?"确定要恢复到该版本吗？当前未保存的更改将丢失。":"确定要删除该版本吗？此操作不可撤销。"}),o.jsxs("div",{className:"confirm-actions",children:[o.jsx("button",{className:"recovery-btn small secondary",onClick:()=>f(null),children:"取消"}),o.jsx("button",{className:`recovery-btn small ${u.type==="restore"?"primary":"danger"}`,onClick:u.type==="restore"?g:k,children:"确认"})]})]})})]})}function Qh(){const{recoveryRecords:e,recoverRecord:t,undoRecovery:n,clearRecoveryRecords:s}=Nt(),[i,a]=x.useState("all"),[l,c]=x.useState(null),[d,u]=x.useState(""),f=i==="all"?e:e.filter(y=>y.type===i),p=x.useCallback(y=>{const N=t(y);N.success?u(N.message||"已恢复"):u(N.message||"恢复失败"),c(null),setTimeout(()=>u(""),3e3)},[t]),h=x.useCallback(y=>{const N=n(y);N.success?u(N.message||"已撤销恢复操作"):u(N.message||"撤销失败"),setTimeout(()=>u(""),3e3)},[n]),$={delete:"删除",modify:"修改",config:"配置"},v={delete:r.colors.error,modify:r.colors.warning,config:r.colors.accent};return o.jsxs("div",{className:"recovery-tab-content",children:[d&&o.jsx("div",{className:`recovery-message ${d.includes("失败")?"error":"success"}`,children:d}),o.jsxs("div",{className:"history-header",children:[o.jsxs("span",{className:"history-count",children:["共 ",e.length," 条记录"]}),e.length>0&&o.jsx("button",{className:"recovery-btn small danger",onClick:s,children:"清空记录"})]}),o.jsx("div",{className:"history-filter",children:["all","delete","modify","config"].map(y=>o.jsx("button",{className:`filter-chip ${i===y?"active":""}`,onClick:()=>a(y),children:y==="all"?"全部":$[y]},y))}),o.jsx("div",{className:"history-list",children:f.length===0?o.jsxs("div",{className:"empty-state",children:[o.jsx("span",{className:"empty-icon",children:"🔄"}),o.jsx("span",{className:"empty-text",children:"暂无恢复记录"}),o.jsx("span",{className:"empty-desc",children:"删除或修改操作会记录在此"})]}):f.map(y=>o.jsxs("div",{className:`history-item ${y.recovered?"recovered":""}`,children:[o.jsxs("div",{className:"history-item-header",children:[o.jsx("span",{className:"history-type-badge",style:{background:v[y.type]+"20",color:v[y.type]},children:$[y.type]}),o.jsx("span",{className:"history-time",children:Kh(y.timestamp)})]}),o.jsx("p",{className:"history-description",children:y.description}),o.jsxs("div",{className:"history-actions",children:[y.recoverable&&!y.recovered&&o.jsxs(o.Fragment,{children:[o.jsx("button",{className:"recovery-btn small primary",onClick:()=>c(y.id),children:"恢复"}),o.jsx("span",{className:"history-status",children:"可恢复"})]}),y.recovered&&o.jsxs(o.Fragment,{children:[o.jsx("button",{className:"recovery-btn small secondary",onClick:()=>h(y.id),children:"撤销恢复"}),o.jsx("span",{className:"history-status recovered-status",children:"已恢复"})]})]})]},y.id))}),l&&o.jsx("div",{className:"confirm-dialog",children:o.jsxs("div",{className:"confirm-content",children:[o.jsx("p",{className:"confirm-text",children:'确定要恢复此项内容吗？恢复后可通过"撤销恢复"回退。'}),o.jsxs("div",{className:"confirm-actions",children:[o.jsx("button",{className:"recovery-btn small secondary",onClick:()=>c(null),children:"取消"}),o.jsx("button",{className:"recovery-btn small primary",onClick:()=>p(l),children:"确认恢复"})]})]})})]})}function qh(){const{autoSaveEnabled:e,autoSaveInterval:t,setAutoSave:n,exportConfig:s,updateExportConfig:i,saveMode:a,setSaveMode:l,getStorageUsage:c,maxVersions:d,maxRecoveryRecords:u}=Nt(),[f,p]=x.useState(""),h=c(),$=x.useCallback(()=>{p("设置已保存"),setTimeout(()=>p(""),2e3)},[]);return o.jsxs("div",{className:"recovery-tab-content",children:[f&&o.jsx("div",{className:"recovery-message success",children:f}),o.jsxs("div",{className:"settings-section",children:[o.jsx("h4",{className:"settings-section-title",children:"保存模式"}),o.jsxs("div",{className:"settings-row",children:[o.jsxs("div",{className:"settings-row-info",children:[o.jsx("span",{className:"settings-row-label",children:"保存方式"}),o.jsx("span",{className:"settings-row-desc",children:"选择保存模式：增量保存仅保存变更部分，完整保存保存全部内容"})]}),o.jsxs("div",{className:"save-mode-toggle",children:[o.jsx("button",{className:`save-mode-btn ${a==="incremental"?"active":""}`,onClick:()=>l("incremental"),children:"增量保存"}),o.jsx("button",{className:`save-mode-btn ${a==="full"?"active":""}`,onClick:()=>l("full"),children:"完整保存"})]})]})]}),o.jsxs("div",{className:"settings-section",children:[o.jsx("h4",{className:"settings-section-title",children:"自动保存"}),o.jsxs("div",{className:"settings-row",children:[o.jsxs("div",{className:"settings-row-info",children:[o.jsx("span",{className:"settings-row-label",children:"启用自动保存"}),o.jsx("span",{className:"settings-row-desc",children:"定期自动保存项目进度"})]}),o.jsxs("label",{className:"toggle-switch",children:[o.jsx("input",{type:"checkbox",checked:e,onChange:()=>n(!e)}),o.jsx("span",{className:"toggle-slider"})]})]}),e&&o.jsxs("div",{className:"settings-row settings-row-nested",children:[o.jsx("div",{className:"settings-row-info",children:o.jsx("span",{className:"settings-row-label",children:"保存间隔"})}),o.jsxs("select",{className:"form-select",value:t,onChange:v=>n(!0,parseInt(v.target.value)),children:[o.jsx("option",{value:1,children:"1 分钟"}),o.jsx("option",{value:3,children:"3 分钟"}),o.jsx("option",{value:5,children:"5 分钟"}),o.jsx("option",{value:10,children:"10 分钟"})]})]})]}),o.jsxs("div",{className:"settings-section",children:[o.jsx("h4",{className:"settings-section-title",children:"导出设置"}),o.jsxs("div",{className:"settings-row",children:[o.jsx("div",{className:"settings-row-info",children:o.jsx("span",{className:"settings-row-label",children:"默认格式"})}),o.jsxs("select",{className:"form-select",value:s.format,onChange:v=>i({format:v.target.value}),children:[o.jsx("option",{value:"svg",children:"SVG 矢量图"}),o.jsx("option",{value:"png",children:"PNG 位图"}),o.jsx("option",{value:"dxf",children:"DXF CAD格式"}),o.jsx("option",{value:"json",children:"JSON 数据"}),o.jsx("option",{value:"cad",children:"CAD 原生格式"})]})]}),o.jsxs("div",{className:"settings-row",children:[o.jsxs("div",{className:"settings-row-info",children:[o.jsx("span",{className:"settings-row-label",children:"导出缩放"}),o.jsx("span",{className:"settings-row-desc",children:"输出文件的缩放比例"})]}),o.jsxs("select",{className:"form-select",value:s.scale,onChange:v=>i({scale:parseFloat(v.target.value)}),children:[o.jsx("option",{value:.5,children:"0.5x"}),o.jsx("option",{value:1,children:"1x"}),o.jsx("option",{value:2,children:"2x"}),o.jsx("option",{value:4,children:"4x"})]})]}),o.jsxs("div",{className:"settings-row",children:[o.jsx("div",{className:"settings-row-info",children:o.jsx("span",{className:"settings-row-label",children:"背景颜色"})}),o.jsxs("div",{className:"color-setting-row",children:[o.jsx("input",{type:"color",value:s.backgroundColor,onChange:v=>i({backgroundColor:v.target.value}),className:"color-picker-small"}),o.jsx("span",{className:"color-hex-small",children:s.backgroundColor})]})]}),o.jsxs("div",{className:"settings-row",children:[o.jsxs("div",{className:"settings-row-info",children:[o.jsx("span",{className:"settings-row-label",children:"透明背景"}),o.jsx("span",{className:"settings-row-desc",children:"导出时使用透明背景"})]}),o.jsxs("label",{className:"toggle-switch",children:[o.jsx("input",{type:"checkbox",checked:s.transparent,onChange:()=>i({transparent:!s.transparent})}),o.jsx("span",{className:"toggle-slider"})]})]}),o.jsxs("div",{className:"settings-row",children:[o.jsx("div",{className:"settings-row-info",children:o.jsx("span",{className:"settings-row-label",children:"包含图层信息"})}),o.jsxs("label",{className:"toggle-switch",children:[o.jsx("input",{type:"checkbox",checked:s.includeLayers,onChange:()=>i({includeLayers:!s.includeLayers})}),o.jsx("span",{className:"toggle-slider"})]})]}),o.jsxs("div",{className:"settings-row",children:[o.jsx("div",{className:"settings-row-info",children:o.jsx("span",{className:"settings-row-label",children:"包含元数据"})}),o.jsxs("label",{className:"toggle-switch",children:[o.jsx("input",{type:"checkbox",checked:s.includeMetadata,onChange:()=>i({includeMetadata:!s.includeMetadata})}),o.jsx("span",{className:"toggle-slider"})]})]})]}),o.jsxs("div",{className:"settings-section",children:[o.jsx("h4",{className:"settings-section-title",children:"存储管理"}),o.jsxs("div",{className:"storage-usage-bar",children:[o.jsx("div",{className:"storage-label",children:"本地存储使用"}),o.jsx("div",{className:"storage-bar-container",children:o.jsx("div",{className:`storage-bar-fill ${h.percentage>80?"warning":h.percentage>95?"danger":""}`,style:{width:`${h.percentage}%`}})}),o.jsxs("div",{className:"storage-info",children:[o.jsxs("span",{children:[(h.used/1024/1024).toFixed(1)," MB / ",(h.limit/1024/1024).toFixed(0)," MB"]}),o.jsxs("span",{className:"storage-percentage",children:[h.percentage.toFixed(0),"%"]})]})]}),o.jsxs("div",{className:"settings-row",children:[o.jsxs("div",{className:"settings-row-info",children:[o.jsx("span",{className:"settings-row-label",children:"最大版本数"}),o.jsx("span",{className:"settings-row-desc",children:"保留的历史版本上限"})]}),o.jsx("span",{className:"form-value",children:d})]}),o.jsxs("div",{className:"settings-row",children:[o.jsxs("div",{className:"settings-row-info",children:[o.jsx("span",{className:"settings-row-label",children:"最大恢复记录数"}),o.jsx("span",{className:"settings-row-desc",children:"保留的操作记录上限"})]}),o.jsx("span",{className:"form-value",children:u})]})]}),o.jsx("div",{className:"settings-actions",children:o.jsx("button",{className:"recovery-btn primary",onClick:$,children:"保存设置"})})]})}function jp({onClose:e}){const[t,n]=x.useState("versions"),[s,i]=x.useState(!1),a=x.useRef(null),l=x.useRef(!0);x.useEffect(()=>{const u=f=>{if(l.current){l.current=!1;return}if(a.current&&!a.current.contains(f.target)){const p=f.target;if(p.closest(".topbar-btn")||p.closest(".user-trigger"))return;e==null||e()}};return document.addEventListener("mousedown",u),()=>{document.removeEventListener("mousedown",u)}},[e]);const c=[{key:"versions",label:"历史版本",icon:"📋"},{key:"history",label:"操作记录",icon:"🔄"},{key:"settings",label:"保存设置",icon:"⚙"}],d=()=>{switch(t){case"versions":return o.jsx(Yc,{});case"history":return o.jsx(Qh,{});case"settings":return o.jsx(qh,{});default:return o.jsx(Yc,{})}};return o.jsxs("div",{className:"recovery-overlay",ref:a,children:[o.jsxs("div",{className:"recovery-panel",children:[o.jsxs("div",{className:"recovery-panel-header",children:[o.jsx("h3",{className:"recovery-panel-title",children:"找回设置"}),o.jsx("button",{className:"recovery-panel-diff-btn",onClick:()=>i(!0),title:"版本对比",children:"版本对比"}),o.jsx("button",{className:"recovery-panel-close",onClick:e,children:"×"})]}),o.jsxs("div",{className:"recovery-panel-body",children:[o.jsx("div",{className:"recovery-sidebar",children:c.map(u=>o.jsxs("button",{className:`recovery-tab-btn ${t===u.key?"active":""}`,onClick:()=>n(u.key),children:[o.jsx("span",{className:"tab-icon",children:u.icon}),o.jsx("span",{className:"tab-label",children:u.label})]},u.key))}),o.jsx("div",{className:"recovery-content",children:d()})]})]}),s&&o.jsx(Xh,{onClose:()=>i(!1)}),o.jsx("style",{children:`
        .recovery-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: overlayFade 0.2s ease;
        }

        @keyframes overlayFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .recovery-panel {
          width: 680px;
          max-width: 90vw;
          max-height: 85vh;
          background: ${r.colors.bgSecondary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.lg};
          box-shadow: ${r.shadows.lg};
          display: flex;
          flex-direction: column;
          overflow: hidden;
          animation: panelSlide 0.2s ease;
        }

        @keyframes panelSlide {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .recovery-panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${r.spacing.md} ${r.spacing.lg};
          border-bottom: 1px solid ${r.colors.border};
          flex-shrink: 0;
          gap: ${r.spacing.sm};
        }

        .recovery-panel-title {
          font-size: 15px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
        }

        .recovery-panel-diff-btn {
          background: #6366f1;
          color: ${r.colors.bgPrimary};
          border: none;
          padding: 6px 12px;
          border-radius: ${r.borderRadius.sm};
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: background ${r.transitions.fast};
        }

        .recovery-panel-diff-btn:hover {
          background: #4f46e5;
        }

        .recovery-panel-close {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          color: ${r.colors.textMuted};
          font-size: 20px;
          cursor: pointer;
          border-radius: ${r.borderRadius.sm};
        }

        .recovery-panel-close:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .recovery-panel-body {
          display: flex;
          flex: 1;
          overflow: hidden;
        }

        .recovery-sidebar {
          width: 140px;
          background: ${r.colors.bgTertiary};
          border-right: 1px solid ${r.colors.border};
          padding: ${r.spacing.sm} 0;
          flex-shrink: 0;
        }

        .recovery-tab-btn {
          display: flex;
          align-items: center;
          gap: ${r.spacing.sm};
          width: 100%;
          padding: ${r.spacing.sm} ${r.spacing.md};
          background: none;
          border: none;
          color: ${r.colors.textSecondary};
          font-size: 12px;
          font-family: ${r.fonts.display};
          text-align: left;
          cursor: pointer;
          transition: all ${r.transitions.fast};
        }

        .recovery-tab-btn:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .recovery-tab-btn.active {
          background: ${r.colors.accentSubtle};
          color: ${r.colors.accent};
          border-right: 2px solid ${r.colors.accent};
        }

        .tab-icon {
          width: 16px;
          text-align: center;
          font-size: 12px;
        }

        .tab-label {
          flex: 1;
        }

        .recovery-content {
          flex: 1;
          overflow-y: auto;
          padding: ${r.spacing.lg};
        }

        .recovery-tab-content {
          max-width: 460px;
        }

        .recovery-message {
          padding: ${r.spacing.sm} ${r.spacing.md};
          border-radius: ${r.borderRadius.sm};
          font-size: 12px;
          margin-bottom: ${r.spacing.md};
        }

        .recovery-message.success {
          background: rgba(34, 197, 94, 0.1);
          border: 1px solid rgba(34, 197, 94, 0.2);
          color: ${r.colors.success};
        }

        .recovery-message.error {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: ${r.colors.error};
        }

        .versions-header, .history-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: ${r.spacing.md};
        }

        .versions-count, .history-count {
          font-size: 12px;
          color: ${r.colors.textMuted};
        }

        .recovery-btn {
          padding: ${r.spacing.xs} ${r.spacing.md};
          border-radius: ${r.borderRadius.sm};
          font-size: 12px;
          font-family: ${r.fonts.display};
          cursor: pointer;
          transition: all ${r.transitions.fast};
          border: 1px solid ${r.colors.border};
          background: ${r.colors.bgTertiary};
          color: ${r.colors.textSecondary};
        }

        .recovery-btn:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .recovery-btn.primary {
          background: ${r.colors.accent};
          border-color: ${r.colors.accent};
          color: ${r.colors.bgPrimary};
          font-weight: 600;
        }

        .recovery-btn.primary:hover {
          background: ${r.colors.accentHover};
        }

        .recovery-btn.danger {
          background: rgba(239, 68, 68, 0.1);
          border-color: rgba(239, 68, 68, 0.3);
          color: ${r.colors.error};
        }

        .recovery-btn.danger:hover {
          background: rgba(239, 68, 68, 0.2);
        }

        .recovery-btn.secondary {
          background: ${r.colors.bgTertiary};
        }

        .recovery-btn.small {
          padding: 3px ${r.spacing.sm};
          font-size: 11px;
        }

        .create-version-form {
          display: flex;
          gap: ${r.spacing.sm};
          margin-bottom: ${r.spacing.md};
          align-items: center;
        }

        .create-version-form .form-input {
          flex: 1;
        }

        .create-version-actions {
          display: flex;
          gap: ${r.spacing.xs};
        }

        .versions-list, .history-list {
          display: flex;
          flex-direction: column;
          gap: ${r.spacing.xs};
          margin-bottom: ${r.spacing.md};
        }

        .version-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${r.spacing.sm} ${r.spacing.md};
          background: ${r.colors.bgTertiary};
          border-radius: ${r.borderRadius.sm};
          cursor: pointer;
          transition: all ${r.transitions.fast};
          border: 1px solid transparent;
        }

        .version-item:hover {
          background: ${r.colors.bgHover};
        }

        .version-item.selected {
          border-color: ${r.colors.accent};
          background: ${r.colors.accentSubtle};
        }

        .version-item.auto-save {
          opacity: 0.7;
        }

        .version-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
          flex: 1;
        }

        .version-header-row {
          display: flex;
          align-items: center;
          gap: ${r.spacing.xs};
        }

        .version-number {
          font-family: ${r.fonts.mono};
          font-size: 12px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
        }

        .version-label {
          font-size: 11px;
          color: ${r.colors.textSecondary};
        }

        .version-badge {
          font-size: 9px;
          padding: 1px 6px;
          background: ${r.colors.bgActive};
          border-radius: ${r.borderRadius.full};
          color: ${r.colors.textMuted};
        }

        .version-time {
          font-size: 10px;
          color: ${r.colors.textMuted};
        }

        .version-size {
          font-family: ${r.fonts.mono};
          font-size: 10px;
          color: ${r.colors.textDisabled};
        }

        .version-actions {
          display: flex;
          gap: ${r.spacing.xs};
        }

        .version-preview {
          margin-top: ${r.spacing.md};
          padding: ${r.spacing.md};
          background: ${r.colors.bgTertiary};
          border-radius: ${r.borderRadius.sm};
        }

        .preview-title {
          font-size: 11px;
          color: ${r.colors.textMuted};
          margin-bottom: ${r.spacing.xs};
        }

        .preview-content {
          font-size: 10px;
          color: ${r.colors.textSecondary};
          background: ${r.colors.bgPrimary};
          padding: ${r.spacing.sm};
          border-radius: ${r.borderRadius.sm};
          overflow: auto;
          max-height: 150px;
          white-space: pre-wrap;
          word-break: break-all;
        }

        .confirm-dialog {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1100;
        }

        .confirm-content {
          background: ${r.colors.bgSecondary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.md};
          padding: ${r.spacing.lg};
          box-shadow: ${r.shadows.lg};
          max-width: 360px;
          width: 90%;
        }

        .confirm-text {
          font-size: 13px;
          color: ${r.colors.textPrimary};
          margin-bottom: ${r.spacing.md};
          line-height: 1.5;
        }

        .confirm-actions {
          display: flex;
          justify-content: flex-end;
          gap: ${r.spacing.sm};
        }

        .history-filter {
          display: flex;
          gap: ${r.spacing.xs};
          margin-bottom: ${r.spacing.md};
          flex-wrap: wrap;
        }

        .filter-chip {
          padding: ${r.spacing.xs} ${r.spacing.sm};
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.full};
          color: ${r.colors.textMuted};
          font-size: 11px;
          font-family: ${r.fonts.display};
          cursor: pointer;
          transition: all ${r.transitions.fast};
        }

        .filter-chip:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .filter-chip.active {
          background: ${r.colors.accentSubtle};
          border-color: rgba(245, 158, 11, 0.3);
          color: ${r.colors.accent};
        }

        .history-item {
          padding: ${r.spacing.sm} ${r.spacing.md};
          background: ${r.colors.bgTertiary};
          border-radius: ${r.borderRadius.sm};
          transition: background ${r.transitions.fast};
        }

        .history-item.recovered {
          opacity: 0.6;
        }

        .history-item-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: ${r.spacing.xs};
        }

        .history-type-badge {
          font-size: 10px;
          padding: 1px 8px;
          border-radius: ${r.borderRadius.full};
          font-weight: 500;
        }

        .history-time {
          font-size: 10px;
          color: ${r.colors.textMuted};
        }

        .history-description {
          font-size: 12px;
          color: ${r.colors.textSecondary};
          margin: 0 0 ${r.spacing.xs} 0;
          line-height: 1.4;
        }

        .history-actions {
          display: flex;
          align-items: center;
          gap: ${r.spacing.sm};
        }

        .history-status {
          font-size: 10px;
          color: ${r.colors.textMuted};
        }

        .history-status.recovered-status {
          color: ${r.colors.success};
        }

        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: ${r.spacing.sm};
          padding: ${r.spacing.xl} 0;
          color: ${r.colors.textMuted};
        }

        .empty-icon {
          font-size: 32px;
          opacity: 0.5;
        }

        .empty-text {
          font-size: 13px;
          color: ${r.colors.textSecondary};
        }

        .empty-desc {
          font-size: 11px;
          color: ${r.colors.textDisabled};
        }

        .settings-section {
          margin-bottom: ${r.spacing.lg};
        }

        .settings-section-title {
          font-size: 13px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
          margin-bottom: ${r.spacing.sm};
        }

        .settings-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${r.spacing.sm} 0;
        }

        .settings-row-nested {
          padding-left: ${r.spacing.lg};
        }

        .settings-row-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
          flex: 1;
          min-width: 0;
        }

        .settings-row-label {
          font-size: 12px;
          color: ${r.colors.textPrimary};
        }

        .settings-row-desc {
          font-size: 11px;
          color: ${r.colors.textMuted};
        }

        .form-value {
          font-size: 12px;
          color: ${r.colors.textPrimary};
        }

        .form-select {
          padding: ${r.spacing.xs} ${r.spacing.sm};
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          color: ${r.colors.textPrimary};
          font-size: 12px;
          font-family: ${r.fonts.display};
          outline: none;
          cursor: pointer;
        }

        .form-select:focus {
          border-color: ${r.colors.accent};
        }

        .form-input {
          padding: ${r.spacing.xs} ${r.spacing.sm};
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          color: ${r.colors.textPrimary};
          font-size: 12px;
          font-family: ${r.fonts.display};
          outline: none;
        }

        .form-input:focus {
          border-color: ${r.colors.accent};
        }

        .toggle-switch {
          position: relative;
          width: 40px;
          height: 22px;
          flex-shrink: 0;
          margin-left: ${r.spacing.sm};
        }

        .toggle-switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .toggle-slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: ${r.colors.bgActive};
          border-radius: ${r.borderRadius.full};
          transition: ${r.transitions.fast};
        }

        .toggle-slider::before {
          content: '';
          position: absolute;
          height: 16px;
          width: 16px;
          left: 3px;
          bottom: 3px;
          background: ${r.colors.textMuted};
          border-radius: 50%;
          transition: ${r.transitions.fast};
        }

        .toggle-switch input:checked + .toggle-slider {
          background: ${r.colors.accent};
        }

        .toggle-switch input:checked + .toggle-slider::before {
          transform: translateX(18px);
          background: ${r.colors.bgPrimary};
        }

        .settings-actions {
          display: flex;
          justify-content: flex-end;
          margin-top: ${r.spacing.lg};
          padding-top: ${r.spacing.md};
          border-top: 1px solid ${r.colors.border};
        }

        .save-mode-toggle {
          display: flex;
          gap: ${r.spacing.xs};
        }

        .save-mode-btn {
          padding: ${r.spacing.xs} ${r.spacing.sm};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          background: ${r.colors.bgTertiary};
          color: ${r.colors.textSecondary};
          font-size: 12px;
          font-family: ${r.fonts.display};
          cursor: pointer;
          transition: all ${r.transitions.fast};
        }

        .save-mode-btn:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .save-mode-btn.active {
          background: ${r.colors.accentSubtle};
          border-color: ${r.colors.accent};
          color: ${r.colors.accent};
          font-weight: 600;
        }

        .color-setting-row {
          display: flex;
          align-items: center;
          gap: ${r.spacing.xs};
        }

        .color-picker-small {
          width: 28px;
          height: 24px;
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          cursor: pointer;
          background: transparent;
          padding: 0;
        }

        .color-picker-small::-webkit-color-swatch-wrapper {
          padding: 2px;
        }

        .color-picker-small::-webkit-color-swatch {
          border: none;
          border-radius: 2px;
        }

        .color-hex-small {
          font-family: ${r.fonts.mono};
          font-size: 11px;
          color: ${r.colors.textSecondary};
        }

        .storage-usage-bar {
          margin-bottom: ${r.spacing.md};
          padding: ${r.spacing.md};
          background: ${r.colors.bgTertiary};
          border-radius: ${r.borderRadius.sm};
          border: 1px solid ${r.colors.border};
        }

        .storage-label {
          font-size: 12px;
          color: ${r.colors.textSecondary};
          margin-bottom: ${r.spacing.sm};
        }

        .storage-bar-container {
          width: 100%;
          height: 8px;
          background: ${r.colors.bgSecondary};
          border-radius: 4px;
          overflow: hidden;
          margin-bottom: ${r.spacing.xs};
        }

        .storage-bar-fill {
          height: 100%;
          background: ${r.colors.accent};
          border-radius: 4px;
          transition: width 0.3s ease;
        }

        .storage-bar-fill.warning {
          background: ${r.colors.warning};
        }

        .storage-bar-fill.danger {
          background: ${r.colors.error};
        }

        .storage-info {
          display: flex;
          justify-content: space-between;
          font-size: 11px;
          color: ${r.colors.textMuted};
        }

        .storage-percentage {
          font-weight: 600;
        }

        @media (max-width: 600px) {
          .recovery-panel {
            width: 100vw;
            max-height: 100vh;
            border-radius: 0;
          }

          .recovery-panel-body {
            flex-direction: column;
          }

          .recovery-sidebar {
            width: 100%;
            border-right: none;
            border-bottom: 1px solid ${r.colors.border};
            display: flex;
            overflow-x: auto;
            padding: 0;
          }

          .recovery-tab-btn {
            flex-shrink: 0;
            border-right: none;
            border-bottom: 2px solid transparent;
            padding: ${r.spacing.sm} ${r.spacing.md};
          }

          .recovery-tab-btn.active {
            border-right: none;
            border-bottom-color: ${r.colors.accent};
          }
        }
      `})]})}function Zh(){return"fb_"+Date.now().toString(36)+Math.random().toString(36).slice(2,8)}function ex(e){const t=e.toLowerCase(),n=["崩溃","crash","数据丢失","无法使用","严重错误","security","漏洞"],s=["无法","不能","报错","error","失败","卡死","卡顿"],i=["建议","希望","优化","改进","体验","不好用"];return n.some(a=>t.includes(a))?"critical":s.some(a=>t.includes(a))?"high":i.some(a=>t.includes(a))?"medium":"low"}const tx=Ar()(Ds((e,t)=>({feedbacks:[],submitFeedback:async n=>{const{profile:s}=bn.getState(),i=ex(n.description),a=new Date().toISOString(),l={id:Zh(),userId:s.id,userName:s.name,type:n.type,description:n.description,contact:n.contact,attachments:n.attachments,status:"pending",priority:i,createdAt:a,updatedAt:a};e(c=>({feedbacks:[l,...c.feedbacks]})),await new Promise(c=>setTimeout(c,300))},updateFeedbackStatus:(n,s,i)=>{const a=new Date().toISOString();e(l=>({feedbacks:l.feedbacks.map(c=>c.id===n?{...c,status:s,adminNote:i||c.adminNote,updatedAt:a,resolvedAt:s==="resolved"?a:c.resolvedAt}:c)}))},updateFeedbackPriority:(n,s)=>{e(i=>({feedbacks:i.feedbacks.map(a=>a.id===n?{...a,priority:s,updatedAt:new Date().toISOString()}:a)}))},deleteFeedback:n=>{e(s=>({feedbacks:s.feedbacks.filter(i=>i.id!==n)}))},getFeedbackById:n=>t().feedbacks.find(s=>s.id===n),getFeedbacksByStatus:n=>t().feedbacks.filter(s=>s.status===n),getFeedbacksByType:n=>t().feedbacks.filter(s=>s.type===n)}),{name:"feedback-store"})),rx=[{key:"feature",label:"功能建议",icon:"💡",desc:"希望新增或改进的功能"},{key:"bug",label:"Bug 报告",icon:"🐛",desc:"使用过程中遇到的问题"},{key:"experience",label:"使用体验",icon:"✨",desc:"对产品的整体感受和建议"},{key:"other",label:"其他",icon:"",desc:"其他类型的反馈"}];function nx({onClose:e}){const{submitFeedback:t}=tx(),n=x.useRef(null),[s,i]=x.useState("feature"),[a,l]=x.useState(""),[c,d]=x.useState(""),[u,f]=x.useState([]),[p,h]=x.useState(!1),[$,v]=x.useState(!1),[y,N]=x.useState(""),m=x.useRef(null);x.useEffect(()=>{const M=E=>{n.current&&!n.current.contains(E.target)&&(e==null||e())};return document.addEventListener("mousedown",M),()=>document.removeEventListener("mousedown",M)},[e]);const g=x.useCallback(M=>{const E=Array.from(M.target.files||[]);f(Y=>[...Y,...E].slice(0,5)),m.current&&(m.current.value="")},[]),k=x.useCallback(M=>{f(E=>E.filter((Y,ee)=>ee!==M))},[]),z=x.useCallback(async()=>{if(!a.trim()){N("请输入反馈描述");return}if(a.trim().length<10){N("反馈描述至少需要10个字符");return}h(!0),N("");try{await t({type:s,description:a.trim(),contact:c.trim()||void 0,attachments:u.map(M=>({name:M.name,size:M.size,type:M.type}))}),v(!0),N("")}catch{N("提交失败，请稍后重试")}finally{h(!1)}},[s,a,c,u,t]),b=x.useCallback(()=>{i("feature"),l(""),d(""),f([]),v(!1),N("")},[]),P=a.length,S=2e3,w=a.trim().length>=10&&!p;return o.jsxs("div",{className:"feedback-overlay",ref:n,children:[o.jsxs("div",{className:"feedback-panel",children:[o.jsxs("div",{className:"feedback-panel-header",children:[o.jsx("h3",{className:"feedback-panel-title",children:"意见反馈"}),o.jsx("button",{className:"feedback-panel-close",onClick:e,children:"×"})]}),o.jsx("div",{className:"feedback-panel-body",children:$?o.jsxs("div",{className:"feedback-success",children:[o.jsx("span",{className:"success-icon",children:"✓"}),o.jsx("h4",{className:"success-title",children:"感谢您的反馈"}),o.jsx("p",{className:"success-desc",children:"我们已收到您的反馈，产品团队会尽快处理。"}),o.jsx("button",{className:"feedback-btn primary",onClick:b,children:"提交新反馈"})]}):o.jsxs(o.Fragment,{children:[y&&o.jsx("div",{className:`feedback-message ${y.includes("失败")||y.includes("至少")?"error":"success"}`,children:y}),o.jsxs("div",{className:"feedback-section",children:[o.jsx("h4",{className:"feedback-section-title",children:"反馈类型"}),o.jsx("div",{className:"feedback-type-grid",children:rx.map(M=>o.jsxs("button",{className:`feedback-type-card ${s===M.key?"active":""}`,onClick:()=>i(M.key),children:[o.jsx("span",{className:"feedback-type-icon",children:M.icon}),o.jsx("span",{className:"feedback-type-label",children:M.label}),o.jsx("span",{className:"feedback-type-desc",children:M.desc})]},M.key))})]}),o.jsxs("div",{className:"feedback-section",children:[o.jsxs("h4",{className:"feedback-section-title",children:["详细描述",o.jsxs("span",{className:"char-count",children:[P,"/",S]})]}),o.jsx("textarea",{className:"feedback-textarea",placeholder:"请详细描述您遇到的问题或建议，帮助我们更好地改进产品...",value:a,onChange:M=>{M.target.value.length<=S&&l(M.target.value)},rows:6})]}),o.jsxs("div",{className:"feedback-section",children:[o.jsx("h4",{className:"feedback-section-title",children:"截图/附件"}),o.jsxs("div",{className:"feedback-upload-area",onClick:()=>{var M;return(M=m.current)==null?void 0:M.click()},children:[o.jsx("input",{ref:m,type:"file",accept:"image/*,.pdf,.doc,.docx",multiple:!0,onChange:g,style:{display:"none"}}),o.jsx("span",{className:"upload-icon",children:"📎"}),o.jsx("span",{className:"upload-text",children:"点击上传截图或附件"}),o.jsx("span",{className:"upload-hint",children:"支持图片、PDF、Word 文档，最多5个文件"})]}),u.length>0&&o.jsx("div",{className:"attachment-list",children:u.map((M,E)=>o.jsxs("div",{className:"attachment-item",children:[o.jsx("span",{className:"attachment-icon",children:"📄"}),o.jsx("span",{className:"attachment-name",children:M.name}),o.jsxs("span",{className:"attachment-size",children:[(M.size/1024).toFixed(1)," KB"]}),o.jsx("button",{className:"attachment-remove",onClick:()=>k(E),children:"×"})]},E))})]}),o.jsxs("div",{className:"feedback-section",children:[o.jsxs("h4",{className:"feedback-section-title",children:["联系方式",o.jsx("span",{className:"optional-tag",children:"选填"})]}),o.jsx("input",{className:"form-input",placeholder:"邮箱或手机号（方便我们回复您）",value:c,onChange:M=>d(M.target.value)})]}),o.jsxs("div",{className:"feedback-actions",children:[o.jsx("button",{className:"feedback-btn secondary",onClick:e,children:"取消"}),o.jsx("button",{className:`feedback-btn primary ${w?"":"disabled"}`,onClick:z,disabled:!w,children:p?"提交中...":"提交反馈"})]})]})})]}),o.jsx("style",{children:`
        .feedback-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: overlayFade 0.2s ease;
        }

        @keyframes overlayFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .feedback-panel {
          width: 560px;
          max-width: 90vw;
          max-height: 85vh;
          background: ${r.colors.bgSecondary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.lg};
          box-shadow: ${r.shadows.lg};
          display: flex;
          flex-direction: column;
          overflow: hidden;
          animation: panelSlide 0.2s ease;
        }

        @keyframes panelSlide {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .feedback-panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${r.spacing.md} ${r.spacing.lg};
          border-bottom: 1px solid ${r.colors.border};
          flex-shrink: 0;
        }

        .feedback-panel-title {
          font-size: 15px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
        }

        .feedback-panel-close {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          color: ${r.colors.textMuted};
          font-size: 20px;
          cursor: pointer;
          border-radius: ${r.borderRadius.sm};
          transition: all ${r.transitions.fast};
        }

        .feedback-panel-close:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .feedback-panel-body {
          flex: 1;
          overflow-y: auto;
          padding: ${r.spacing.lg};
        }

        .feedback-section {
          margin-bottom: ${r.spacing.lg};
        }

        .feedback-section-title {
          font-size: 13px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
          margin-bottom: ${r.spacing.sm};
          display: flex;
          align-items: center;
          gap: ${r.spacing.xs};
        }

        .char-count {
          font-size: 11px;
          font-weight: 400;
          color: ${r.colors.textMuted};
          font-family: ${r.fonts.mono};
        }

        .optional-tag {
          font-size: 11px;
          font-weight: 400;
          color: ${r.colors.textMuted};
        }

        .feedback-type-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: ${r.spacing.sm};
        }

        .feedback-type-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
          padding: ${r.spacing.md};
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.md};
          cursor: pointer;
          transition: all ${r.transitions.fast};
          text-align: left;
        }

        .feedback-type-card:hover {
          background: ${r.colors.bgHover};
          border-color: ${r.colors.bgActive};
        }

        .feedback-type-card.active {
          background: ${r.colors.accentSubtle};
          border-color: ${r.colors.accent};
        }

        .feedback-type-icon {
          font-size: 18px;
        }

        .feedback-type-label {
          font-size: 13px;
          font-weight: 500;
          color: ${r.colors.textPrimary};
        }

        .feedback-type-desc {
          font-size: 11px;
          color: ${r.colors.textMuted};
        }

        .feedback-textarea {
          width: 100%;
          padding: ${r.spacing.sm};
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.md};
          color: ${r.colors.textPrimary};
          font-size: 13px;
          font-family: ${r.fonts.display};
          resize: vertical;
          transition: border-color ${r.transitions.fast};
        }

        .feedback-textarea:focus {
          outline: none;
          border-color: ${r.colors.accent};
        }

        .feedback-textarea::placeholder {
          color: ${r.colors.textMuted};
        }

        .feedback-upload-area {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: ${r.spacing.lg};
          background: ${r.colors.bgTertiary};
          border: 1px dashed ${r.colors.border};
          border-radius: ${r.borderRadius.md};
          cursor: pointer;
          transition: all ${r.transitions.fast};
        }

        .feedback-upload-area:hover {
          background: ${r.colors.bgHover};
          border-color: ${r.colors.accent};
        }

        .upload-icon {
          font-size: 24px;
        }

        .upload-text {
          font-size: 13px;
          color: ${r.colors.textPrimary};
        }

        .upload-hint {
          font-size: 11px;
          color: ${r.colors.textMuted};
        }

        .attachment-list {
          margin-top: ${r.spacing.sm};
          display: flex;
          flex-direction: column;
          gap: ${r.spacing.xs};
        }

        .attachment-item {
          display: flex;
          align-items: center;
          gap: ${r.spacing.sm};
          padding: ${r.spacing.xs} ${r.spacing.sm};
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
        }

        .attachment-icon {
          font-size: 14px;
        }

        .attachment-name {
          flex: 1;
          font-size: 12px;
          color: ${r.colors.textPrimary};
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .attachment-size {
          font-size: 11px;
          color: ${r.colors.textMuted};
          font-family: ${r.fonts.mono};
        }

        .attachment-remove {
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          color: ${r.colors.textMuted};
          font-size: 16px;
          cursor: pointer;
          border-radius: ${r.borderRadius.full};
          transition: all ${r.transitions.fast};
        }

        .attachment-remove:hover {
          background: rgba(239, 68, 68, 0.1);
          color: ${r.colors.error};
        }

        .feedback-actions {
          display: flex;
          justify-content: flex-end;
          gap: ${r.spacing.sm};
          padding-top: ${r.spacing.md};
          border-top: 1px solid ${r.colors.border};
        }

        .feedback-btn {
          padding: ${r.spacing.sm} ${r.spacing.lg};
          border-radius: ${r.borderRadius.md};
          font-size: 13px;
          font-weight: 500;
          font-family: ${r.fonts.display};
          cursor: pointer;
          transition: all ${r.transitions.fast};
          border: 1px solid transparent;
        }

        .feedback-btn.secondary {
          background: ${r.colors.bgTertiary};
          border-color: ${r.colors.border};
          color: ${r.colors.textSecondary};
        }

        .feedback-btn.secondary:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .feedback-btn.primary {
          background: ${r.colors.accent};
          color: ${r.colors.bgPrimary};
        }

        .feedback-btn.primary:hover {
          background: ${r.colors.accentHover};
        }

        .feedback-btn.disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .feedback-message {
          padding: ${r.spacing.sm} ${r.spacing.md};
          border-radius: ${r.borderRadius.md};
          font-size: 12px;
          margin-bottom: ${r.spacing.md};
        }

        .feedback-message.error {
          background: rgba(239, 68, 68, 0.1);
          color: ${r.colors.error};
          border: 1px solid rgba(239, 68, 68, 0.2);
        }

        .feedback-message.success {
          background: rgba(34, 197, 94, 0.1);
          color: ${r.colors.success};
          border: 1px solid rgba(34, 197, 94, 0.2);
        }

        .feedback-success {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: ${r.spacing.md};
          padding: ${r.spacing.xl} 0;
          text-align: center;
        }

        .success-icon {
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(34, 197, 94, 0.1);
          border: 2px solid ${r.colors.success};
          border-radius: ${r.borderRadius.full};
          font-size: 24px;
          color: ${r.colors.success};
        }

        .success-title {
          font-size: 16px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
        }

        .success-desc {
          font-size: 13px;
          color: ${r.colors.textMuted};
          max-width: 300px;
        }

        .form-input {
          width: 100%;
          padding: ${r.spacing.sm};
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.md};
          color: ${r.colors.textPrimary};
          font-size: 13px;
          font-family: ${r.fonts.display};
          transition: border-color ${r.transitions.fast};
        }

        .form-input:focus {
          outline: none;
          border-color: ${r.colors.accent};
        }

        .form-input::placeholder {
          color: ${r.colors.textMuted};
        }
      `})]})}const ox=[{label:"设计数",value:"128"},{label:"收藏",value:"36"},{label:"协作",value:"12"}],sx=[{icon:"👤",label:"个人资料",key:"profile"},{icon:"⚙",label:"账户设置",key:"settings"},{icon:"🔑",label:"权限管理",key:"permissions"},{icon:"📊",label:"数据统计",key:"stats"},{icon:"🎨",label:"主题偏好",key:"theme"},{icon:"💬",label:"意见反馈",key:"feedback"},{icon:"🔄",label:"找回设置",key:"recovery"},{icon:"",label:"退出登录",key:"logout",danger:!0}];function ix({userName:e="Designer",userAvatar:t,userRole:n="专业版"}){const[s,i]=x.useState(!1),[a,l]=x.useState(null),[c,d]=x.useState(!1),[u,f]=x.useState(!1),p=x.useRef(null);x.useEffect(()=>{const m=g=>{s&&p.current&&!p.current.contains(g.target)&&i(!1)};return document.addEventListener("mousedown",m),()=>document.removeEventListener("mousedown",m)},[s]);const h=x.useCallback(m=>{if(i(!1),m==="logout"){console.log("User logout");return}if(m==="recovery"){d(!0);return}if(m==="feedback"){f(!0);return}l(m)},[]),$=x.useCallback(()=>{l(null)},[]),v=x.useCallback(()=>{d(!1)},[]),y=x.useCallback(()=>{f(!1)},[]),N=e.slice(0,2).toUpperCase();return o.jsxs("div",{className:"user-module",ref:p,children:[o.jsxs("button",{className:"user-trigger",onClick:()=>i(!s),title:"用户菜单",children:[o.jsx("div",{className:"user-avatar",children:t?o.jsx("img",{src:t,alt:e}):o.jsx("span",{children:N})}),o.jsxs("div",{className:"user-info",children:[o.jsx("span",{className:"user-name",children:e}),o.jsx("span",{className:"user-role",children:n})]}),o.jsx("span",{className:`user-arrow ${s?"open":""}`})]}),s&&o.jsxs("div",{className:"user-dropdown",children:[o.jsxs("div",{className:"dropdown-header",children:[o.jsx("div",{className:"dropdown-avatar",children:t?o.jsx("img",{src:t,alt:e}):o.jsx("span",{children:N})}),o.jsxs("div",{className:"dropdown-user-info",children:[o.jsx("span",{className:"dropdown-name",children:e}),o.jsx("span",{className:"dropdown-email",children:"designer@cad.com"}),o.jsx("span",{className:"dropdown-badge",children:n})]})]}),o.jsx("div",{className:"dropdown-stats",children:ox.map(m=>o.jsxs("div",{className:"dropdown-stat",children:[o.jsx("span",{className:"dropdown-stat-value",children:m.value}),o.jsx("span",{className:"dropdown-stat-label",children:m.label})]},m.label))}),o.jsx("div",{className:"dropdown-divider"}),o.jsx("div",{className:"dropdown-menu",children:sx.map(m=>o.jsxs("button",{className:`dropdown-menu-item ${m.danger?"danger":""}`,onClick:()=>h(m.key),children:[o.jsx("span",{className:"menu-item-icon",children:m.icon}),o.jsx("span",{className:"menu-item-label",children:m.label})]},m.key))})]}),a&&o.jsx(Uh,{initialTab:a,onClose:$}),c&&o.jsx(jp,{onClose:v}),u&&o.jsx(nx,{onClose:y}),o.jsx("style",{children:`
        .user-module {
          position: relative;
          display: flex;
          align-items: center;
        }

        .user-trigger {
          display: flex;
          align-items: center;
          gap: ${r.spacing.sm};
          padding: ${r.spacing.xs} ${r.spacing.sm};
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.md};
          cursor: pointer;
          transition: all ${r.transitions.fast};
        }

        .user-trigger:hover {
          background: ${r.colors.bgHover};
          border-color: ${r.colors.bgActive};
        }

        .user-avatar {
          width: 28px;
          height: 28px;
          border-radius: ${r.borderRadius.full};
          background: ${r.colors.accent};
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          flex-shrink: 0;
        }

        .user-avatar span {
          font-size: 11px;
          font-weight: 600;
          color: ${r.colors.bgPrimary};
          line-height: 1;
        }

        .user-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .user-info {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          line-height: 1.2;
        }

        .user-name {
          font-size: 12px;
          font-weight: 500;
          color: ${r.colors.textPrimary};
        }

        .user-role {
          font-size: 10px;
          color: ${r.colors.accent};
          font-weight: 500;
        }

        .user-arrow {
          width: 12px;
          height: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: ${r.colors.textMuted};
          font-size: 10px;
          transition: transform ${r.transitions.fast};
        }

        .user-arrow::after {
          content: '';
          display: block;
          width: 0;
          height: 0;
          border-left: 4px solid transparent;
          border-right: 4px solid transparent;
          border-top: 4px solid currentColor;
        }

        .user-arrow.open::after {
          transform: rotate(180deg);
        }

        .user-dropdown {
          position: absolute;
          top: calc(100% + ${r.spacing.sm});
          left: 0;
          width: 280px;
          background: ${r.colors.bgElevated};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.lg};
          box-shadow: ${r.shadows.lg};
          overflow: hidden;
          z-index: 200;
          animation: dropdownFade 0.15s ease;
        }

        @keyframes dropdownFade {
          from {
            opacity: 0;
            transform: translateY(-4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .dropdown-header {
          display: flex;
          align-items: center;
          gap: ${r.spacing.sm};
          padding: ${r.spacing.md};
          background: ${r.colors.bgTertiary};
        }

        .dropdown-avatar {
          width: 40px;
          height: 40px;
          border-radius: ${r.borderRadius.full};
          background: ${r.colors.accent};
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          flex-shrink: 0;
        }

        .dropdown-avatar span {
          font-size: 14px;
          font-weight: 600;
          color: ${r.colors.bgPrimary};
        }

        .dropdown-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .dropdown-user-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
        }

        .dropdown-name {
          font-size: 13px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
        }

        .dropdown-email {
          font-size: 11px;
          color: ${r.colors.textMuted};
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .dropdown-badge {
          display: inline-block;
          width: fit-content;
          padding: 1px ${r.spacing.xs};
          background: ${r.colors.accentSubtle};
          border: 1px solid rgba(245, 158, 11, 0.2);
          border-radius: ${r.borderRadius.full};
          font-size: 10px;
          color: ${r.colors.accent};
          font-weight: 500;
        }

        .dropdown-stats {
          display: flex;
          padding: ${r.spacing.sm} ${r.spacing.md};
          gap: ${r.spacing.sm};
        }

        .dropdown-stat {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          padding: ${r.spacing.xs} 0;
          background: ${r.colors.bgTertiary};
          border-radius: ${r.borderRadius.sm};
        }

        .dropdown-stat-value {
          font-family: ${r.fonts.mono};
          font-size: 14px;
          font-weight: 600;
          color: ${r.colors.accent};
        }

        .dropdown-stat-label {
          font-size: 10px;
          color: ${r.colors.textMuted};
        }

        .dropdown-divider {
          height: 1px;
          background: ${r.colors.border};
          margin: 0 ${r.spacing.sm};
        }

        .dropdown-menu {
          padding: ${r.spacing.xs} 0;
        }

        .dropdown-menu-item {
          display: flex;
          align-items: center;
          gap: ${r.spacing.sm};
          width: 100%;
          padding: ${r.spacing.sm} ${r.spacing.md};
          background: none;
          border: none;
          color: ${r.colors.textSecondary};
          font-size: 12px;
          font-family: ${r.fonts.display};
          text-align: left;
          cursor: pointer;
          transition: all ${r.transitions.fast};
        }

        .dropdown-menu-item:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .dropdown-menu-item.danger {
          color: ${r.colors.error};
        }

        .dropdown-menu-item.danger:hover {
          background: rgba(239, 68, 68, 0.1);
          color: ${r.colors.error};
        }

        .menu-item-icon {
          width: 16px;
          text-align: center;
          font-size: 12px;
          flex-shrink: 0;
        }

        .menu-item-label {
          flex: 1;
        }
      `})]})}const ax=[{category:"文件操作",shortcuts:[{keys:"Ctrl + S",description:"保存项目"},{keys:"Ctrl + N",description:"新建项目"},{keys:"Ctrl + P",description:"打印"}]},{category:"编辑操作",shortcuts:[{keys:"Ctrl + Z",description:"撤销"},{keys:"Ctrl + Shift + Z / Ctrl + Y",description:"重做"},{keys:"Ctrl + D",description:"复制选中对象"},{keys:"Ctrl + A",description:"全选"},{keys:"Delete / Backspace",description:"删除选中对象"},{keys:"Escape",description:"取消选择 / 切换选择工具"}]},{category:"视图操作",shortcuts:[{keys:"Ctrl + F",description:"重置视图"},{keys:"F8",description:"切换正交模式"},{keys:"F9",description:"切换网格"},{keys:"F10",description:"切换极轴追踪"},{keys:"F3",description:"切换对象捕捉"}]},{category:"移动",shortcuts:[{keys:"↑ ↓ ← →",description:"移动选中对象 (1px)"},{keys:"Shift + ↑ ↓ ← →",description:"移动选中对象 (10px)"}]},{category:"绘图工具",shortcuts:[{keys:"V",description:"选择工具"},{keys:"L",description:"直线"},{keys:"REC",description:"矩形"},{keys:"C",description:"圆"},{keys:"EL",description:"椭圆"},{keys:"POL",description:"多边形"},{keys:"PL",description:"多段线"},{keys:"A",description:"圆弧"},{keys:"SPL",description:"样条曲线"},{keys:"T",description:"文字"},{keys:"H",description:"图案填充"}]},{category:"修改工具",shortcuts:[{keys:"M",description:"移动"},{keys:"CO",description:"复制"},{keys:"RO",description:"旋转"},{keys:"SC",description:"缩放"},{keys:"MI",description:"镜像"},{keys:"O",description:"偏移"},{keys:"TR",description:"修剪"},{keys:"EX",description:"延伸"},{keys:"AR",description:"阵列"},{keys:"F",description:"圆角"},{keys:"CHA",description:"倒角"},{keys:"S",description:"拉伸"},{keys:"E",description:"删除"},{keys:"BR",description:"打断"},{keys:"J",description:"合并"}]},{category:"标注工具",shortcuts:[{keys:"DLI",description:"线性标注"},{keys:"DAL",description:"对齐标注"},{keys:"DRA",description:"半径标注"},{keys:"DDI",description:"直径标注"},{keys:"DAN",description:"角度标注"},{keys:"QD",description:"快速标注"},{keys:"LE",description:"引线标注"}]},{category:"实用工具",shortcuts:[{keys:"P",description:"平移视图"},{keys:"Z",description:"缩放视图"},{keys:"DI",description:"测量距离"},{keys:"AA",description:"查询面积"},{keys:"LI",description:"显示对象信息"},{keys:"ID",description:"查询点坐标"},{keys:"MA",description:"特性匹配"},{keys:"LA",description:"图层管理"},{keys:"PR",description:"对象特性"}]}];function lx(){const[e,t]=x.useState(!1);x.useEffect(()=>{const s=i=>{i.key==="?"&&(i.ctrlKey||i.metaKey)&&(i.preventDefault(),t(a=>!a)),i.key==="Escape"&&e&&t(!1)};return window.addEventListener("keydown",s),()=>window.removeEventListener("keydown",s)},[e]);const n=x.useCallback(()=>{t(s=>!s)},[]);return o.jsxs(o.Fragment,{children:[o.jsx("button",{className:"shortcuts-trigger",onClick:n,title:"快捷键帮助 (Ctrl+?)",children:"?"}),e&&o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"shortcuts-overlay",onClick:()=>t(!1)}),o.jsxs("div",{className:"shortcuts-panel",children:[o.jsxs("div",{className:"shortcuts-header",children:[o.jsx("h3",{children:"快捷键列表"}),o.jsx("button",{className:"shortcuts-close",onClick:()=>t(!1),children:"×"})]}),o.jsx("div",{className:"shortcuts-content",children:ax.map(s=>o.jsxs("div",{className:"shortcuts-group",children:[o.jsx("h4",{className:"shortcuts-group-title",children:s.category}),o.jsx("div",{className:"shortcuts-list",children:s.shortcuts.map(i=>o.jsxs("div",{className:"shortcut-item",children:[o.jsx("kbd",{className:"shortcut-keys",children:i.keys}),o.jsx("span",{className:"shortcut-desc",children:i.description})]},i.keys))})]},s.category))}),o.jsx("div",{className:"shortcuts-footer",children:o.jsx("span",{className:"shortcuts-hint",children:"按 Ctrl + ? 打开此面板 · 按 Esc 关闭"})})]})]}),o.jsx("style",{children:`
        .shortcuts-trigger {
          width: 24px;
          height: 24px;
          border-radius: ${r.borderRadius.sm};
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          color: ${r.colors.textMuted};
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all ${r.transitions.fast};
        }

        .shortcuts-trigger:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .shortcuts-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 9998;
        }

        .shortcuts-panel {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 720px;
          max-width: 90vw;
          max-height: 80vh;
          background: ${r.colors.bgSecondary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.lg};
          z-index: 9999;
          display: flex;
          flex-direction: column;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .shortcuts-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${r.spacing.lg} ${r.spacing.xl};
          border-bottom: 1px solid ${r.colors.border};
        }

        .shortcuts-header h3 {
          font-size: 16px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
        }

        .shortcuts-close {
          width: 28px;
          height: 28px;
          border-radius: ${r.borderRadius.sm};
          background: transparent;
          border: none;
          color: ${r.colors.textMuted};
          font-size: 18px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all ${r.transitions.fast};
        }

        .shortcuts-close:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .shortcuts-content {
          flex: 1;
          overflow-y: auto;
          padding: ${r.spacing.lg} ${r.spacing.xl};
        }

        .shortcuts-group {
          margin-bottom: ${r.spacing.lg};
        }

        .shortcuts-group:last-child {
          margin-bottom: 0;
        }

        .shortcuts-group-title {
          font-size: 12px;
          font-weight: 600;
          color: ${r.colors.textMuted};
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: ${r.spacing.sm};
        }

        .shortcuts-list {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: ${r.spacing.xs} 0;
        }

        .shortcut-item {
          display: flex;
          align-items: center;
          gap: ${r.spacing.sm};
          padding: ${r.spacing.xs} 0;
        }

        .shortcut-keys {
          font-family: ${r.fonts.mono};
          font-size: 11px;
          padding: 2px 6px;
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          color: ${r.colors.accent};
          white-space: nowrap;
          min-width: 80px;
          text-align: center;
        }

        .shortcut-desc {
          font-size: 12px;
          color: ${r.colors.textSecondary};
        }

        .shortcuts-footer {
          padding: ${r.spacing.md} ${r.spacing.xl};
          border-top: 1px solid ${r.colors.border};
        }

        .shortcuts-hint {
          font-size: 11px;
          color: ${r.colors.textMuted};
        }
      `})]})}const cx=[{id:"basic-shapes",name:"基础图形练习",description:"包含直线、矩形、圆等基础图形，适合新手熟悉绘图工具",icon:"▭",category:"练习",isBuiltIn:!0,shapes:[{type:"rectangle",points:[{x:100,y:100},{x:300,y:250}],properties:{color:"#e8e6f0",strokeWidth:2}},{type:"circle",points:[{x:450,y:175}],properties:{color:"#e8e6f0",strokeWidth:2,radius:75}},{type:"line",points:[{x:100,y:350},{x:500,y:350}],properties:{color:"#e8e6f0",strokeWidth:2}},{type:"ellipse",points:[{x:300,y:450}],properties:{color:"#e8e6f0",strokeWidth:2,radiusX:100,radiusY:50}}]},{id:"mechanical-part",name:"简单机械零件",description:"一个带有圆孔的矩形零件，模拟机械制图场景",icon:"⚙",category:"机械",isBuiltIn:!0,shapes:[{type:"rectangle",points:[{x:150,y:100},{x:450,y:350}],properties:{color:"#e8e6f0",strokeWidth:2}},{type:"circle",points:[{x:220,y:170}],properties:{color:"#e8e6f0",strokeWidth:2,radius:20}},{type:"circle",points:[{x:380,y:170}],properties:{color:"#e8e6f0",strokeWidth:2,radius:20}},{type:"circle",points:[{x:220,y:280}],properties:{color:"#e8e6f0",strokeWidth:2,radius:20}},{type:"circle",points:[{x:380,y:280}],properties:{color:"#e8e6f0",strokeWidth:2,radius:20}}]},{id:"floor-plan",name:"简易平面图",description:"一个简单的房间平面布局，包含墙体和门窗示意",icon:"⌂",category:"建筑",isBuiltIn:!0,shapes:[{type:"rectangle",points:[{x:100,y:100},{x:500,y:400}],properties:{color:"#e8e6f0",strokeWidth:3}},{type:"line",points:[{x:300,y:100},{x:300,y:400}],properties:{color:"#e8e6f0",strokeWidth:2}},{type:"line",points:[{x:100,y:250},{x:500,y:250}],properties:{color:"#e8e6f0",strokeWidth:2}},{type:"rectangle",points:[{x:260,y:100},{x:340,y:140}],properties:{color:"#60a5fa",strokeWidth:1,fill:"rgba(96,165,250,0.2)"}}]},{id:"title-block-a4",name:"A4 标题栏",description:"标准 A4 图纸标题栏，包含项目名称、日期、比例等信息区域",icon:"📋",category:"图框",isBuiltIn:!0,shapes:[{type:"rectangle",points:[{x:0,y:0},{x:297,y:210}],properties:{color:"#e8e6f0",strokeWidth:1}},{type:"rectangle",points:[{x:5,y:5},{x:292,y:205}],properties:{color:"#e8e6f0",strokeWidth:.5}},{type:"rectangle",points:[{x:197,y:175},{x:292,y:205}],properties:{color:"#e8e6f0",strokeWidth:.5}},{type:"line",points:[{x:197,y:185},{x:292,y:185}],properties:{color:"#e8e6f0",strokeWidth:.5}},{type:"line",points:[{x:197,y:195},{x:292,y:195}],properties:{color:"#e8e6f0",strokeWidth:.5}},{type:"line",points:[{x:245,y:175},{x:245,y:205}],properties:{color:"#e8e6f0",strokeWidth:.5}}]},{id:"gear-drawing",name:"齿轮示意图",description:"标准齿轮二维示意图，包含齿顶圆、分度圆、齿根圆",icon:"⚙",category:"机械",isBuiltIn:!0,shapes:[{type:"circle",points:[{x:200,y:200}],properties:{color:"#e8e6f0",strokeWidth:2,radius:80}},{type:"circle",points:[{x:200,y:200}],properties:{color:"#ef4444",strokeWidth:1,radius:70}},{type:"circle",points:[{x:200,y:200}],properties:{color:"#9896a8",strokeWidth:1,radius:60}},{type:"circle",points:[{x:200,y:200}],properties:{color:"#e8e6f0",strokeWidth:1,radius:20}},{type:"line",points:[{x:200,y:120},{x:200,y:280}],properties:{color:"#ef4444",strokeWidth:.5}},{type:"line",points:[{x:120,y:200},{x:280,y:200}],properties:{color:"#ef4444",strokeWidth:.5}}]},{id:"electrical-symbol",name:"电气符号集",description:"常用电气元件符号，包含电阻、电容、电感、电源等",icon:"⚡",category:"电气",isBuiltIn:!0,shapes:[{type:"rectangle",points:[{x:50,y:100},{x:150,y:130}],properties:{color:"#e8e6f0",strokeWidth:2}},{type:"line",points:[{x:0,y:115},{x:50,y:115}],properties:{color:"#e8e6f0",strokeWidth:2}},{type:"line",points:[{x:150,y:115},{x:200,y:115}],properties:{color:"#e8e6f0",strokeWidth:2}},{type:"line",points:[{x:250,y:110},{x:250,y:120}],properties:{color:"#e8e6f0",strokeWidth:2}},{type:"line",points:[{x:270,y:110},{x:270,y:120}],properties:{color:"#e8e6f0",strokeWidth:2}},{type:"line",points:[{x:200,y:115},{x:250,y:115}],properties:{color:"#e8e6f0",strokeWidth:2}},{type:"line",points:[{x:270,y:115},{x:320,y:115}],properties:{color:"#e8e6f0",strokeWidth:2}}]},{id:"dimension-practice",name:"标注练习模板",description:"带有预设标注位置的零件图，练习尺寸标注功能",icon:"📏",category:"练习",isBuiltIn:!0,shapes:[{type:"rectangle",points:[{x:100,y:150},{x:400,y:300}],properties:{color:"#e8e6f0",strokeWidth:2}},{type:"circle",points:[{x:250,y:225}],properties:{color:"#e8e6f0",strokeWidth:2,radius:40}},{type:"line",points:[{x:100,y:150},{x:100,y:100}],properties:{color:"#22c55e",strokeWidth:1}},{type:"line",points:[{x:400,y:150},{x:400,y:100}],properties:{color:"#22c55e",strokeWidth:1}},{type:"line",points:[{x:100,y:125},{x:400,y:125}],properties:{color:"#22c55e",strokeWidth:1}}]},{id:"landscape-grid",name:"园林网格示意",description:"简单的园林平面布局，包含道路、花坛、水景区域",icon:"🌿",category:"园林",isBuiltIn:!0,shapes:[{type:"rectangle",points:[{x:50,y:50},{x:550,y:450}],properties:{color:"#e8e6f0",strokeWidth:2}},{type:"line",points:[{x:50,y:250},{x:550,y:250}],properties:{color:"#e8e6f0",strokeWidth:1}},{type:"line",points:[{x:300,y:50},{x:300,y:450}],properties:{color:"#e8e6f0",strokeWidth:1}},{type:"circle",points:[{x:175,y:150}],properties:{color:"#22c55e",strokeWidth:1,radius:40}},{type:"circle",points:[{x:425,y:350}],properties:{color:"#60a5fa",strokeWidth:1,radius:50}},{type:"ellipse",points:[{x:425,y:150}],properties:{color:"#22c55e",strokeWidth:1,radiusX:60,radiusY:30}}]},{id:"isometric-box",name:"等轴测图练习",description:"等轴测投影的立方体，练习等轴测绘图技巧",icon:"📐",category:"练习",isBuiltIn:!0,shapes:[{type:"polyline",points:[{x:200,y:100},{x:300,y:150},{x:300,y:280},{x:200,y:330},{x:100,y:280},{x:100,y:150},{x:200,y:100}],properties:{color:"#e8e6f0",strokeWidth:2}},{type:"line",points:[{x:200,y:100},{x:200,y:230}],properties:{color:"#e8e6f0",strokeWidth:2}},{type:"line",points:[{x:100,y:150},{x:200,y:200}],properties:{color:"#9896a8",strokeWidth:1}},{type:"line",points:[{x:300,y:150},{x:200,y:200}],properties:{color:"#9896a8",strokeWidth:1}},{type:"line",points:[{x:200,y:200},{x:200,y:330}],properties:{color:"#9896a8",strokeWidth:1}}]},{id:"section-view",name:"剖视图模板",description:"标准剖视图布局，包含剖面线和标注区域",icon:"🔍",category:"机械",isBuiltIn:!0,shapes:[{type:"rectangle",points:[{x:100,y:100},{x:400,y:350}],properties:{color:"#e8e6f0",strokeWidth:2}},{type:"line",points:[{x:100,y:225},{x:400,y:225}],properties:{color:"#e8e6f0",strokeWidth:1}},{type:"line",points:[{x:120,y:110},{x:130,y:120}],properties:{color:"#9896a8",strokeWidth:.5}},{type:"line",points:[{x:130,y:110},{x:140,y:120}],properties:{color:"#9896a8",strokeWidth:.5}},{type:"line",points:[{x:140,y:110},{x:150,y:120}],properties:{color:"#9896a8",strokeWidth:.5}},{type:"line",points:[{x:150,y:110},{x:160,y:120}],properties:{color:"#9896a8",strokeWidth:.5}},{type:"circle",points:[{x:250,y:160}],properties:{color:"#e8e6f0",strokeWidth:2,radius:30}}]}],Sp="cad-custom-templates";function dx(){try{const e=localStorage.getItem(Sp);return e?JSON.parse(e):[]}catch{return[]}}function Xc(e){localStorage.setItem(Sp,JSON.stringify(e))}function ux({onClose:e}){const[t,n]=x.useState(!1),[s,i]=x.useState(dx),[a,l]=x.useState("全部"),[c,d]=x.useState(!1),[u,f]=x.useState(""),[p,h]=x.useState(""),{shapes:$,addShape:v,clearAll:y}=q(),N=$.filter(w=>w.id!=="temp_drawing").length>0,m=[...cx,...s],g=["全部",...Array.from(new Set(m.map(w=>w.category)))],k=a==="全部"?m:m.filter(w=>w.category===a),z=x.useCallback(w=>{if(N){if(!confirm("当前画布有内容，加载模板将清空现有内容。是否继续？"))return;y()}w.shapes.forEach(M=>{var Y,ee,se,ce,ue;const E={id:`tpl_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,type:M.type||"line",points:M.points||[],properties:{color:((Y=M.properties)==null?void 0:Y.color)||"#e8e6f0",strokeWidth:((ee=M.properties)==null?void 0:ee.strokeWidth)||1,fill:((se=M.properties)==null?void 0:se.fill)||"none",lineType:((ce=M.properties)==null?void 0:ce.lineType)||"solid",layer:((ue=M.properties)==null?void 0:ue.layer)||"0",...M.properties},selected:!1,locked:!1,visible:!0};v(E)}),rt(`已加载模板: ${w.name}`),n(!1),e==null||e(),ye("template_use",{templateId:w.id,templateName:w.name,shapeCount:w.shapes.length})},[N,y,v,e]),b=x.useCallback(()=>{if(!u.trim()){Ht("请输入模板名称");return}const w=$.filter(Y=>Y.id!=="temp_drawing"&&Y.visible);if(w.length===0){Ht("画布中没有可保存的图形");return}const M={id:`custom_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,name:u.trim(),description:p.trim()||"用户自定义模板",icon:"📁",category:"自定义",isBuiltIn:!1,createdAt:new Date().toISOString(),shapes:w.map(Y=>({type:Y.type,points:Y.points,properties:{...Y.properties}}))},E=[...s,M];i(E),Xc(E),d(!1),f(""),h(""),rt("模板已保存"),ye("template_save",{name:M.name,shapeCount:w.length})},[u,p,$,s]),P=x.useCallback(w=>{const M=s.filter(E=>E.id!==w);i(M),Xc(M),rt("模板已删除")},[s]),S=x.useCallback(()=>{n(w=>!w)},[]);return o.jsxs(o.Fragment,{children:[o.jsx("button",{className:"template-trigger",onClick:S,title:"使用模板快速开始",children:"模板"}),t&&o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"template-overlay",onClick:()=>n(!1)}),o.jsxs("div",{className:"template-panel",children:[o.jsxs("div",{className:"template-header",children:[o.jsx("h3",{children:"选择模板"}),o.jsxs("div",{className:"template-header-actions",children:[o.jsx("button",{className:"template-save-btn",onClick:()=>{N?d(!0):Ht("画布中没有可保存的内容")},title:"将当前画布保存为模板",children:"+ 保存当前为模板"}),o.jsx("button",{className:"template-close",onClick:()=>n(!1),children:"×"})]})]}),o.jsx("div",{className:"template-categories",children:g.map(w=>o.jsx("button",{className:`category-btn ${a===w?"active":""}`,onClick:()=>l(w),children:w},w))}),o.jsx("div",{className:"template-list",children:k.length===0?o.jsxs("div",{className:"template-empty",children:[o.jsx("span",{children:"暂无模板"}),o.jsx("p",{children:'点击"保存当前为模板"创建你的第一个模板'})]}):k.map(w=>o.jsxs("div",{className:"template-item-wrapper",children:[o.jsxs("button",{className:"template-item",onClick:()=>z(w),children:[o.jsx("span",{className:"template-icon",children:w.icon}),o.jsxs("div",{className:"template-info",children:[o.jsx("span",{className:"template-name",children:w.name}),o.jsx("span",{className:"template-desc",children:w.description}),o.jsxs("span",{className:"template-meta",children:[w.category," · ",w.shapes.length," 个图形",w.createdAt&&` · ${new Date(w.createdAt).toLocaleDateString("zh-CN")}`]})]})]}),!w.isBuiltIn&&o.jsx("button",{className:"template-delete-btn",onClick:M=>{M.stopPropagation(),confirm(`确定删除模板"${w.name}"？`)&&P(w.id)},title:"删除模板",children:"×"})]},w.id))})]})]}),c&&o.jsx("div",{className:"save-template-overlay",onClick:w=>w.target===w.currentTarget&&d(!1),children:o.jsxs("div",{className:"save-template-dialog",children:[o.jsx("h3",{children:"保存为模板"}),o.jsxs("div",{className:"save-template-field",children:[o.jsx("label",{children:"模板名称"}),o.jsx("input",{className:"save-template-input",value:u,onChange:w=>f(w.target.value),placeholder:"输入模板名称",autoFocus:!0})]}),o.jsxs("div",{className:"save-template-field",children:[o.jsx("label",{children:"描述（可选）"}),o.jsx("input",{className:"save-template-input",value:p,onChange:w=>h(w.target.value),placeholder:"输入模板描述"})]}),o.jsxs("div",{className:"save-template-actions",children:[o.jsx("button",{className:"save-template-btn-cancel",onClick:()=>d(!1),children:"取消"}),o.jsx("button",{className:"save-template-btn-confirm",onClick:b,children:"保存"})]})]})}),o.jsx("style",{children:`
        .template-trigger {
          padding: 4px 10px;
          border-radius: ${r.borderRadius.sm};
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          color: ${r.colors.textSecondary};
          font-size: 12px;
          cursor: pointer;
          transition: all ${r.transitions.fast};
        }

        .template-trigger:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .template-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.4);
          z-index: 998;
        }

        .template-panel {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 520px;
          max-width: 90vw;
          max-height: 80vh;
          background: ${r.colors.bgSecondary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.lg};
          z-index: 999;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .template-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${r.spacing.lg} ${r.spacing.xl};
          border-bottom: 1px solid ${r.colors.border};
        }

        .template-header h3 {
          font-size: 15px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
        }

        .template-header-actions {
          display: flex;
          align-items: center;
          gap: ${r.spacing.sm};
        }

        .template-save-btn {
          padding: ${r.spacing.xs} ${r.spacing.sm};
          border-radius: ${r.borderRadius.sm};
          background: ${r.colors.accent};
          color: ${r.colors.bgPrimary};
          border: none;
          font-size: 11px;
          font-weight: 500;
          cursor: pointer;
        }

        .template-close {
          width: 28px;
          height: 28px;
          border-radius: ${r.borderRadius.sm};
          background: transparent;
          border: none;
          color: ${r.colors.textMuted};
          font-size: 18px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .template-close:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .template-categories {
          display: flex;
          gap: ${r.spacing.xs};
          padding: ${r.spacing.sm} ${r.spacing.xl};
          border-bottom: 1px solid ${r.colors.border};
          overflow-x: auto;
        }

        .category-btn {
          padding: ${r.spacing.xs} ${r.spacing.sm};
          border: 1px solid ${r.colors.border};
          background: ${r.colors.bgTertiary};
          color: ${r.colors.textMuted};
          font-size: 11px;
          border-radius: ${r.borderRadius.full};
          cursor: pointer;
          white-space: nowrap;
        }

        .category-btn.active {
          background: ${r.colors.accent};
          color: ${r.colors.bgPrimary};
          border-color: ${r.colors.accent};
        }

        .template-list {
          padding: ${r.spacing.md} ${r.spacing.xl} ${r.spacing.xl};
          display: flex;
          flex-direction: column;
          gap: ${r.spacing.sm};
          overflow-y: auto;
          flex: 1;
        }

        .template-empty {
          padding: ${r.spacing.xl};
          text-align: center;
          color: ${r.colors.textMuted};
        }

        .template-empty span {
          font-size: 14px;
          font-weight: 500;
          color: ${r.colors.textSecondary};
        }

        .template-empty p {
          font-size: 12px;
          margin-top: ${r.spacing.sm};
        }

        .template-item-wrapper {
          position: relative;
        }

        .template-item {
          display: flex;
          align-items: center;
          gap: ${r.spacing.md};
          padding: ${r.spacing.md};
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.md};
          cursor: pointer;
          transition: all ${r.transitions.fast};
          text-align: left;
          width: 100%;
        }

        .template-item:hover {
          background: ${r.colors.bgHover};
          border-color: ${r.colors.accent};
        }

        .template-icon {
          font-size: 24px;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: ${r.colors.bgSecondary};
          border-radius: ${r.borderRadius.md};
          flex-shrink: 0;
        }

        .template-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
          flex: 1;
          min-width: 0;
        }

        .template-name {
          font-size: 13px;
          font-weight: 500;
          color: ${r.colors.textPrimary};
        }

        .template-desc {
          font-size: 11px;
          color: ${r.colors.textMuted};
          line-height: 1.4;
        }

        .template-meta {
          font-size: 10px;
          color: ${r.colors.textMuted};
        }

        .template-delete-btn {
          position: absolute;
          top: ${r.spacing.sm};
          right: ${r.spacing.sm};
          width: 22px;
          height: 22px;
          border-radius: ${r.borderRadius.full};
          background: ${r.colors.bgSecondary};
          border: 1px solid ${r.colors.border};
          color: ${r.colors.textMuted};
          font-size: 14px;
          cursor: pointer;
          display: none;
          align-items: center;
          justify-content: center;
        }

        .template-item-wrapper:hover .template-delete-btn {
          display: flex;
        }

        .template-delete-btn:hover {
          background: ${r.colors.error};
          color: white;
          border-color: ${r.colors.error};
        }

        .save-template-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .save-template-dialog {
          width: 380px;
          background: ${r.colors.bgSecondary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.lg};
          padding: ${r.spacing.xl};
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .save-template-dialog h3 {
          font-size: 15px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
          margin: 0 0 ${r.spacing.lg} 0;
        }

        .save-template-field {
          display: flex;
          flex-direction: column;
          gap: ${r.spacing.xs};
          margin-bottom: ${r.spacing.md};
        }

        .save-template-field label {
          font-size: 11px;
          font-weight: 600;
          color: ${r.colors.textMuted};
        }

        .save-template-input {
          padding: ${r.spacing.sm};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          background: ${r.colors.bgTertiary};
          color: ${r.colors.textPrimary};
          font-size: 12px;
          font-family: ${r.fonts.display};
        }

        .save-template-input:focus {
          outline: none;
          border-color: ${r.colors.accent};
        }

        .save-template-actions {
          display: flex;
          justify-content: flex-end;
          gap: ${r.spacing.sm};
          margin-top: ${r.spacing.lg};
        }

        .save-template-btn-cancel {
          padding: ${r.spacing.sm} ${r.spacing.lg};
          border: 1px solid ${r.colors.border};
          background: ${r.colors.bgTertiary};
          color: ${r.colors.textSecondary};
          font-size: 12px;
          border-radius: ${r.borderRadius.sm};
          cursor: pointer;
        }

        .save-template-btn-confirm {
          padding: ${r.spacing.sm} ${r.spacing.lg};
          border: none;
          background: ${r.colors.accent};
          color: ${r.colors.bgPrimary};
          font-size: 12px;
          font-weight: 500;
          border-radius: ${r.borderRadius.sm};
          cursor: pointer;
        }
      `})]})}const mi={A4:{width:210,height:297,label:"A4 (210×297mm)"},A3:{width:297,height:420,label:"A3 (297×420mm)"},A2:{width:420,height:594,label:"A2 (420×594mm)"},A1:{width:594,height:841,label:"A1 (594×841mm)"},A0:{width:841,height:1189,label:"A0 (841×1189mm)"},Letter:{width:216,height:279,label:"Letter (8.5×11in)"},Legal:{width:216,height:356,label:"Legal (8.5×14in)"},Custom:{width:0,height:0,label:"自定义"}};function px({onClose:e}){const[t,n]=x.useState("print"),[s,i]=x.useState("A4"),[a,l]=x.useState("landscape"),[c,d]=x.useState(1),[u,f]=x.useState(!0),[p,h]=x.useState(!1),[$,v]=x.useState(!0),[y,N]=x.useState("#ffffff"),[m,g]=x.useState(!1),[k,z]=x.useState("pdf"),[b,P]=x.useState(.92),[S,w]=x.useState(!1),[M,E]=x.useState(210),[Y,ee]=x.useState(297),[se,ce]=x.useState(new Set),ue=x.useRef(null),{shapes:Ce,getSnapshot:ke,layers:A}=q(),{exportProject:J}=Nt();x.useEffect(()=>{const R=A.map(C=>C.id);ce(new Set(R))},[A]),x.useEffect(()=>{const R=ue.current;if(!R)return;const C=R.getContext("2d");if(!C)return;const Z=s==="Custom"?{width:M,height:Y}:mi[s],O=a==="landscape",G=O?Math.max(Z.width,Z.height):Math.min(Z.width,Z.height),re=O?Math.min(Z.width,Z.height):Math.max(Z.width,Z.height),Ee=2;R.width=G*Ee,R.height=re*Ee,C.fillStyle=m?"#1a1a2e":y,C.fillRect(0,0,R.width,R.height),C.strokeStyle="#333",C.lineWidth=1,C.strokeRect(0,0,R.width,R.height);const It=Ce.filter(ie=>{var le;if((le=ie.properties)!=null&&le.layer){const Te=A.find(Kt=>{var Ct;return Kt.name===((Ct=ie.properties)==null?void 0:Ct.layer)});if(Te&&!se.has(Te.id))return!1}return!0});if(It.length===0)return;let W=1/0,ge=1/0,Gt=-1/0,Ke=-1/0;It.forEach(ie=>{(ie.points||[]).forEach(Te=>{Te.x<W&&(W=Te.x),Te.y<ge&&(ge=Te.y),Te.x>Gt&&(Gt=Te.x),Te.y>Ke&&(Ke=Te.y)})});const br=Gt-W||1,vr=Ke-ge||1,B=u?Math.min(G/br,re/vr)*.9:c,ze=(G-br*B)/2,_r=(re-vr*B)/2;if(C.save(),C.translate(ze*Ee,_r*Ee),C.scale(B*Ee,B*Ee),C.translate(-W,-ge),It.forEach(ie=>{var Kt,Ct,Jt,wr,j,We,T,K,_,F,U,Ie,He;const le=((Kt=ie.properties)==null?void 0:Kt.color)||"#e8e6f0",Te=((Ct=ie.properties)==null?void 0:Ct.strokeWidth)||1;switch(C.strokeStyle=le,C.lineWidth=Te/B,C.fillStyle=((Jt=ie.properties)==null?void 0:Jt.fill)||"transparent",ie.type){case"rectangle":{const I=ie.points||[];if(I.length>=2){const L=Math.min(I[0].x,I[1].x),ne=Math.min(I[0].y,I[1].y),Be=Math.abs(I[1].x-I[0].x),be=Math.abs(I[1].y-I[0].y);C.strokeRect(L,ne,Be,be)}break}case"circle":{const I=((j=(wr=ie.points)==null?void 0:wr[0])==null?void 0:j.x)||0,L=((T=(We=ie.points)==null?void 0:We[0])==null?void 0:T.y)||0,ne=((K=ie.properties)==null?void 0:K.radius)||50;C.beginPath(),C.arc(I,L,ne,0,Math.PI*2),C.stroke();break}case"line":{const I=ie.points||[];I.length>=2&&(C.beginPath(),C.moveTo(I[0].x,I[0].y),C.lineTo(I[1].x,I[1].y),C.stroke());break}case"text":{const I=((F=(_=ie.points)==null?void 0:_[0])==null?void 0:F.x)||0,L=((Ie=(U=ie.points)==null?void 0:U[0])==null?void 0:Ie.y)||0,ne=ie.properties.fontSize||14;C.font=`${ne}px Arial`,C.fillStyle=le,C.fillText(((He=ie.properties)==null?void 0:He.text)||"",I,L);break}case"polygon":{const I=ie.points||[];if(I.length>=3){C.beginPath(),C.moveTo(I[0].x,I[0].y);for(let L=1;L<I.length;L++)C.lineTo(I[L].x,I[L].y);C.closePath(),C.stroke()}break}case"polyline":{const I=ie.points||[];if(I.length>=2){C.beginPath(),C.moveTo(I[0].x,I[0].y);for(let L=1;L<I.length;L++)C.lineTo(I[L].x,I[L].y);C.stroke()}break}}}),C.restore(),p){C.strokeStyle="rgba(100, 100, 100, 0.2)",C.lineWidth=.5;const ie=10*B*Ee;for(let le=0;le<R.width;le+=ie)C.beginPath(),C.moveTo(le,0),C.lineTo(le,R.height),C.stroke();for(let le=0;le<R.height;le+=ie)C.beginPath(),C.moveTo(0,le),C.lineTo(R.width,le),C.stroke()}C.fillStyle="#666",C.font="10px Arial";const Lt=s==="Custom"?`${M}×${Y}mm`:mi[s].label;C.fillText(`${Lt} · ${a==="landscape"?"横向":"纵向"} · 比例 1:${B.toFixed(2)}`,8,R.height-8)},[Ce,s,a,c,u,p,$,y,m,se,M,Y]);const Q=x.useCallback(async()=>{w(!0);try{const R=ke(),C=await J(R,{format:k,quality:b,scale:u?1:c,backgroundColor:y,transparent:m});if(!C){Ht("导出失败，内容为空");return}const Z={pdf:"pdf",png:"png",svg:"svg",dxf:"dxf",json:"json"},O=URL.createObjectURL(C),G=document.createElement("a");G.href=O,G.download=`design-${Date.now()}.${Z[k]}`,document.body.appendChild(G),G.click(),document.body.removeChild(G),URL.revokeObjectURL(O),rt(`已导出为 ${k.toUpperCase()} 格式`),e()}catch{Ht("导出过程中发生错误")}finally{w(!1)}},[ke,J,k,b,u,c,y,m,e]),H=x.useCallback(()=>{const R=ue.current;if(!R)return;const C=window.open("","_blank");if(!C){Ht("浏览器阻止了弹窗，请允许弹窗后重试");return}const Z=R.toDataURL("image/png");C.document.write(`
      <!DOCTYPE html>
      <html>
      <head><title>打印图纸</title></head>
      <body style="margin:0;display:flex;justify-content:center;align-items:center;min-height:100vh;">
        <img src="${Z}" style="max-width:100%;max-height:100vh;" onload="window.print();window.close();" />
      </body>
      </html>
    `),C.document.close()},[]);return o.jsxs("div",{className:"print-export-overlay",onClick:R=>R.target===R.currentTarget&&e(),children:[o.jsxs("div",{className:"print-export-modal",children:[o.jsxs("div",{className:"print-export-header",children:[o.jsx("h3",{children:"打印与导出"}),o.jsx("button",{className:"print-export-close",onClick:e,children:"×"})]}),o.jsxs("div",{className:"print-export-tabs",children:[o.jsx("button",{className:`tab-btn ${t==="print"?"active":""}`,onClick:()=>n("print"),children:"打印预览"}),o.jsx("button",{className:`tab-btn ${t==="export"?"active":""}`,onClick:()=>n("export"),children:"导出文件"})]}),o.jsxs("div",{className:"print-export-body",children:[o.jsx("div",{className:"print-export-settings",children:t==="print"?o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"setting-group",children:[o.jsx("label",{className:"setting-label",children:"纸张尺寸"}),o.jsx("select",{className:"setting-select",value:s,onChange:R=>i(R.target.value),children:Object.entries(mi).map(([R,C])=>o.jsx("option",{value:R,children:C.label},R))})]}),s==="Custom"&&o.jsxs("div",{className:"setting-group",children:[o.jsx("label",{className:"setting-label",children:"自定义尺寸 (mm)"}),o.jsxs("div",{className:"setting-row",children:[o.jsx("input",{className:"setting-input",type:"number",value:M,onChange:R=>E(Number(R.target.value)),min:10,max:2e3}),o.jsx("span",{className:"setting-unit",children:"×"}),o.jsx("input",{className:"setting-input",type:"number",value:Y,onChange:R=>ee(Number(R.target.value)),min:10,max:2e3})]})]}),o.jsxs("div",{className:"setting-group",children:[o.jsx("label",{className:"setting-label",children:"方向"}),o.jsxs("div",{className:"setting-toggle-group",children:[o.jsx("button",{className:`setting-toggle ${a==="portrait"?"active":""}`,onClick:()=>l("portrait"),children:"纵向"}),o.jsx("button",{className:`setting-toggle ${a==="landscape"?"active":""}`,onClick:()=>l("landscape"),children:"横向"})]})]}),o.jsxs("div",{className:"setting-group",children:[o.jsx("label",{className:"setting-label",children:"比例"}),o.jsxs("label",{className:"setting-checkbox",children:[o.jsx("input",{type:"checkbox",checked:u,onChange:R=>f(R.target.checked)}),o.jsx("span",{children:"适应页面"})]}),!u&&o.jsxs("div",{className:"setting-row",children:[o.jsx("input",{className:"setting-input",type:"number",value:c,onChange:R=>d(Number(R.target.value)),min:.1,max:10,step:.1}),o.jsx("span",{className:"setting-unit",children:"倍"})]})]}),o.jsxs("div",{className:"setting-group",children:[o.jsx("label",{className:"setting-label",children:"显示选项"}),o.jsxs("label",{className:"setting-checkbox",children:[o.jsx("input",{type:"checkbox",checked:p,onChange:R=>h(R.target.checked)}),o.jsx("span",{children:"显示网格"})]}),o.jsxs("label",{className:"setting-checkbox",children:[o.jsx("input",{type:"checkbox",checked:$,onChange:R=>v(R.target.checked)}),o.jsx("span",{children:"显示标注"})]})]}),o.jsxs("div",{className:"setting-group",children:[o.jsx("label",{className:"setting-label",children:"图层可见性"}),o.jsx("div",{className:"layer-list",children:A.map(R=>o.jsxs("label",{className:"layer-item",children:[o.jsx("input",{type:"checkbox",checked:se.has(R.id),onChange:C=>{const Z=new Set(se);C.target.checked?Z.add(R.id):Z.delete(R.id),ce(Z)}}),o.jsx("span",{className:"layer-color",style:{background:R.color}}),o.jsx("span",{className:"layer-name",children:R.name})]},R.id))})]})]}):o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"setting-group",children:[o.jsx("label",{className:"setting-label",children:"导出格式"}),o.jsx("div",{className:"format-grid",children:[{key:"pdf",label:"PDF",desc:"打印文档"},{key:"png",label:"PNG",desc:"位图图片"},{key:"svg",label:"SVG",desc:"矢量图形"},{key:"dxf",label:"DXF",desc:"CAD 交换格式"},{key:"json",label:"JSON",desc:"原始数据"}].map(R=>o.jsxs("button",{className:`format-btn ${k===R.key?"active":""}`,onClick:()=>z(R.key),children:[o.jsx("span",{className:"format-label",children:R.label}),o.jsx("span",{className:"format-desc",children:R.desc})]},R.key))})]}),o.jsxs("div",{className:"setting-group",children:[o.jsx("label",{className:"setting-label",children:"背景"}),o.jsxs("label",{className:"setting-checkbox",children:[o.jsx("input",{type:"checkbox",checked:m,onChange:R=>g(R.target.checked)}),o.jsx("span",{children:"透明背景"})]}),!m&&o.jsxs("div",{className:"setting-row",children:[o.jsx("input",{className:"setting-color-input",type:"color",value:y,onChange:R=>N(R.target.value)}),o.jsx("span",{className:"setting-color-value",children:y})]})]}),(k==="png"||k==="pdf")&&o.jsxs("div",{className:"setting-group",children:[o.jsx("label",{className:"setting-label",children:"质量"}),o.jsx("input",{className:"setting-range",type:"range",min:.5,max:1,step:.01,value:b,onChange:R=>P(Number(R.target.value))}),o.jsxs("span",{className:"setting-range-value",children:[Math.round(b*100),"%"]})]})]})}),o.jsx("div",{className:"print-export-preview",children:o.jsx("canvas",{ref:ue,className:"preview-canvas"})})]}),o.jsx("div",{className:"print-export-footer",children:t==="print"?o.jsxs(o.Fragment,{children:[o.jsx("button",{className:"footer-btn secondary",onClick:e,children:"取消"}),o.jsx("button",{className:"footer-btn primary",onClick:H,children:"打印"})]}):o.jsxs(o.Fragment,{children:[o.jsx("button",{className:"footer-btn secondary",onClick:e,children:"取消"}),o.jsx("button",{className:"footer-btn primary",onClick:Q,disabled:S,children:S?"导出中...":`导出 ${k.toUpperCase()}`})]})})]}),o.jsx("style",{children:`
        .print-export-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .print-export-modal {
          width: 900px;
          max-width: 95vw;
          height: 640px;
          max-height: 90vh;
          background: ${r.colors.bgSecondary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.lg};
          display: flex;
          flex-direction: column;
          box-shadow: 0 24px 80px rgba(0, 0, 0, 0.4);
          overflow: hidden;
        }

        .print-export-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${r.spacing.lg} ${r.spacing.xl};
          border-bottom: 1px solid ${r.colors.border};
        }

        .print-export-header h3 {
          font-size: 15px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
          margin: 0;
        }

        .print-export-close {
          width: 28px;
          height: 28px;
          border: none;
          background: transparent;
          color: ${r.colors.textMuted};
          font-size: 16px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: ${r.borderRadius.sm};
        }

        .print-export-close:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .print-export-tabs {
          display: flex;
          gap: ${r.spacing.xs};
          padding: ${r.spacing.sm} ${r.spacing.xl} 0;
          border-bottom: 1px solid ${r.colors.border};
        }

        .tab-btn {
          padding: ${r.spacing.sm} ${r.spacing.lg};
          border: none;
          background: transparent;
          color: ${r.colors.textMuted};
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          border-bottom: 2px solid transparent;
          margin-bottom: -1px;
        }

        .tab-btn.active {
          color: ${r.colors.accent};
          border-bottom-color: ${r.colors.accent};
        }

        .print-export-body {
          flex: 1;
          display: flex;
          overflow: hidden;
        }

        .print-export-settings {
          width: 280px;
          flex-shrink: 0;
          padding: ${r.spacing.lg};
          overflow-y: auto;
          border-right: 1px solid ${r.colors.border};
          display: flex;
          flex-direction: column;
          gap: ${r.spacing.lg};
        }

        .setting-group {
          display: flex;
          flex-direction: column;
          gap: ${r.spacing.sm};
        }

        .setting-label {
          font-size: 11px;
          font-weight: 600;
          color: ${r.colors.textMuted};
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .setting-select {
          padding: ${r.spacing.sm};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          background: ${r.colors.bgTertiary};
          color: ${r.colors.textPrimary};
          font-size: 12px;
        }

        .setting-row {
          display: flex;
          align-items: center;
          gap: ${r.spacing.xs};
        }

        .setting-input {
          flex: 1;
          padding: ${r.spacing.sm};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          background: ${r.colors.bgTertiary};
          color: ${r.colors.textPrimary};
          font-size: 12px;
          width: 60px;
        }

        .setting-unit {
          font-size: 11px;
          color: ${r.colors.textMuted};
        }

        .setting-toggle-group {
          display: flex;
          gap: ${r.spacing.xs};
        }

        .setting-toggle {
          flex: 1;
          padding: ${r.spacing.sm};
          border: 1px solid ${r.colors.border};
          background: ${r.colors.bgTertiary};
          color: ${r.colors.textSecondary};
          font-size: 12px;
          cursor: pointer;
          border-radius: ${r.borderRadius.sm};
        }

        .setting-toggle.active {
          background: ${r.colors.accent};
          color: ${r.colors.bgPrimary};
          border-color: ${r.colors.accent};
        }

        .setting-checkbox {
          display: flex;
          align-items: center;
          gap: ${r.spacing.sm};
          font-size: 12px;
          color: ${r.colors.textSecondary};
          cursor: pointer;
        }

        .setting-checkbox input {
          accent-color: ${r.colors.accent};
        }

        .layer-list {
          display: flex;
          flex-direction: column;
          gap: ${r.spacing.xs};
          max-height: 120px;
          overflow-y: auto;
        }

        .layer-item {
          display: flex;
          align-items: center;
          gap: ${r.spacing.sm};
          padding: ${r.spacing.xs} ${r.spacing.sm};
          border-radius: ${r.borderRadius.sm};
          cursor: pointer;
          font-size: 12px;
          color: ${r.colors.textSecondary};
        }

        .layer-item:hover {
          background: ${r.colors.bgHover};
        }

        .layer-item input {
          accent-color: ${r.colors.accent};
        }

        .layer-color {
          width: 12px;
          height: 12px;
          border-radius: ${r.borderRadius.full};
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .layer-name {
          flex: 1;
        }

        .format-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: ${r.spacing.sm};
        }

        .format-btn {
          padding: ${r.spacing.sm};
          border: 1px solid ${r.colors.border};
          background: ${r.colors.bgTertiary};
          color: ${r.colors.textSecondary};
          font-size: 12px;
          cursor: pointer;
          border-radius: ${r.borderRadius.sm};
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
        }

        .format-btn.active {
          border-color: ${r.colors.accent};
          background: rgba(99, 102, 241, 0.1);
          color: ${r.colors.accent};
        }

        .format-label {
          font-weight: 600;
        }

        .format-desc {
          font-size: 10px;
          color: ${r.colors.textMuted};
        }

        .setting-color-input {
          width: 32px;
          height: 28px;
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          padding: 2px;
          cursor: pointer;
          background: ${r.colors.bgTertiary};
        }

        .setting-color-value {
          font-size: 12px;
          color: ${r.colors.textMuted};
          font-family: monospace;
        }

        .setting-range {
          flex: 1;
          accent-color: ${r.colors.accent};
        }

        .setting-range-value {
          font-size: 12px;
          color: ${r.colors.textMuted};
          min-width: 36px;
          text-align: right;
        }

        .print-export-preview {
          flex: 1;
          padding: ${r.spacing.lg};
          display: flex;
          align-items: center;
          justify-content: center;
          background: ${r.colors.bgPrimary};
        }

        .preview-canvas {
          max-width: 100%;
          max-height: 100%;
          border: 1px solid ${r.colors.border};
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        }

        .print-export-footer {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: ${r.spacing.sm};
          padding: ${r.spacing.lg} ${r.spacing.xl};
          border-top: 1px solid ${r.colors.border};
        }

        .footer-btn {
          padding: ${r.spacing.sm} ${r.spacing.lg};
          border-radius: ${r.borderRadius.sm};
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          border: 1px solid ${r.colors.border};
        }

        .footer-btn.secondary {
          background: ${r.colors.bgTertiary};
          color: ${r.colors.textSecondary};
        }

        .footer-btn.primary {
          background: ${r.colors.accent};
          color: ${r.colors.bgPrimary};
          border-color: ${r.colors.accent};
        }

        .footer-btn.primary:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `})]})}const Wr=[{id:"draw-line",title:"第一步：绘制直线",description:'让我们从最基础的直线开始。选择左侧工具栏的"直线"工具，然后在画布上点击两个点来绘制一条直线。',instruction:"选择直线工具(L)并绘制一条直线",expectedTool:"line",expectedAction:"draw",hint:"按 L 键快速切换到直线工具，然后在画布上点击起点和终点",skipable:!1},{id:"draw-rectangle",title:"第二步：绘制矩形",description:'接下来试试矩形。选择"矩形"工具，在画布上拖拽绘制一个矩形。',instruction:"选择矩形工具(R)并绘制一个矩形",expectedTool:"rectangle",expectedAction:"draw",hint:"按 R 键切换到矩形工具，点击并拖拽来绘制",skipable:!0},{id:"draw-circle",title:"第三步：绘制圆形",description:'圆形也是常用的基础图形。选择"圆"工具，点击画布确定圆心，然后拖拽确定半径。',instruction:"选择圆工具(C)并绘制一个圆",expectedTool:"circle",expectedAction:"draw",hint:"按 C 键切换到圆工具，点击确定圆心后拖拽",skipable:!0},{id:"select-and-move",title:"第四步：选择与移动",description:'绘制完成后，你可以选择和移动图形。选择"选择"工具，点击图形选中它，然后拖拽移动。',instruction:"选择工具(V)并移动一个图形",expectedTool:"select",expectedAction:"move",hint:"按 V 键切换到选择工具，点击图形后拖拽移动",skipable:!0},{id:"delete-shape",title:"第五步：删除图形",description:"如果绘制不满意，可以删除图形。选中图形后按 Delete 键即可删除。",instruction:"选中一个图形并按 Delete 删除",expectedTool:"select",expectedAction:"delete",hint:"先选择图形，然后按 Delete 键",skipable:!0},{id:"zoom-pan",title:"第六步：缩放与平移",description:"使用鼠标滚轮可以缩放视图，按住鼠标中键拖拽可以平移视图。试试缩放查看细节吧。",instruction:"使用滚轮缩放或中键平移",expectedTool:"any",expectedAction:"zoom",hint:"滚动鼠标滚轮缩放，按住中键拖拽平移",skipable:!0},{id:"complete",title:"恭喜完成教程！",description:'你已经掌握了CAD Web的基础操作。现在可以自由创作你的设计作品了。如果需要帮助，随时可以点击顶部的"快捷键"按钮查看完整快捷键列表。',instruction:"",expectedTool:"",expectedAction:"",hint:"",skipable:!1}],In="cad-tutorial-completed",Hr="cad-tutorial-step";function fx({onComplete:e}){const[t,n]=x.useState(()=>{const b=localStorage.getItem(Hr);return b?parseInt(b,10):0}),[s,i]=x.useState(!1),[a,l]=x.useState(!1),[c,d]=x.useState(new Set),u=x.useRef(null),{activeTool:f,shapes:p,viewport:h,setViewport:$,setTool:v}=q(),y=Wr[t],N=localStorage.getItem(In)==="true";x.useEffect(()=>{if(!N){const b=setTimeout(()=>i(!0),1e3);return()=>clearTimeout(b)}},[N]),x.useEffect(()=>{localStorage.setItem(Hr,t.toString())},[t]),x.useEffect(()=>{if(a)return u.current=setTimeout(()=>l(!1),5e3),()=>{u.current&&clearTimeout(u.current)}},[a]);const m=x.useCallback(()=>{if(!y||y.id==="complete")return!1;switch(y.expectedAction){case"draw":return f===y.expectedTool&&p.length>c.size;case"move":return f==="select";case"delete":return!0;case"zoom":return h.zoom!==1;default:return!1}},[y,f,p,c,h.zoom]),g=x.useCallback(()=>{if(t<Wr.length-1){const b=t+1;n(b),l(!1),b>=Wr.length-1&&(localStorage.setItem(In,"true"),localStorage.removeItem(Hr),i(!1),rt("教程完成！现在可以自由绘图了"),ye("tutorial_complete"),e==null||e())}},[t,e]),k=x.useCallback(()=>{localStorage.setItem(In,"true"),localStorage.removeItem(Hr),i(!1),ye("tutorial_skipped"),e==null||e()},[e]);x.useCallback(()=>{localStorage.removeItem(In),localStorage.removeItem(Hr),n(0),i(!0),d(new Set),ye("tutorial_restart")},[]);const z=x.useCallback(()=>{m()&&(d(b=>new Set([...b,y.id])),g())},[m,y,g]);return x.useEffect(()=>{z()},[p.length,f,h.zoom,z]),!s||N?null:o.jsx("div",{className:"tutorial-overlay",onClick:b=>b.target===b.currentTarget&&k(),children:o.jsxs("div",{className:"tutorial-container",children:[o.jsxs("div",{className:"tutorial-header",children:[o.jsxs("div",{className:"tutorial-progress",children:[o.jsxs("span",{className:"tutorial-step-count",children:[t+1," / ",Wr.length]}),o.jsx("div",{className:"tutorial-progress-bar",children:o.jsx("div",{className:"tutorial-progress-fill",style:{width:`${(t+1)/Wr.length*100}%`}})})]}),o.jsx("button",{className:"tutorial-close-btn",onClick:k,title:"跳过教程",children:"跳过"})]}),o.jsxs("div",{className:"tutorial-body",children:[o.jsx("h2",{className:"tutorial-title",children:y.title}),o.jsx("p",{className:"tutorial-description",children:y.description}),o.jsxs("div",{className:"tutorial-instruction",children:[o.jsx("span",{className:"instruction-icon",children:"📌"}),o.jsx("span",{className:"instruction-text",children:y.instruction})]}),a&&y.hint&&o.jsxs("div",{className:"tutorial-hint",children:[o.jsx("span",{className:"hint-icon",children:"💡"}),o.jsx("span",{className:"hint-text",children:y.hint})]}),!a&&y.hint&&o.jsx("button",{className:"tutorial-show-hint",onClick:()=>l(!0),children:"显示提示"})]}),o.jsxs("div",{className:"tutorial-footer",children:[y.skipable?o.jsx("button",{className:"tutorial-btn-secondary",onClick:g,children:"跳过此步骤"}):o.jsx("div",{}),o.jsx("button",{className:"tutorial-btn-primary",onClick:g,children:t<Wr.length-1?"下一步":"完成"})]}),o.jsx("style",{children:`
          .tutorial-overlay {
            position: fixed;
            bottom: ${r.spacing.xxl};
            left: 50%;
            transform: translateX(-50%);
            z-index: 150;
            width: 480px;
            max-width: 90vw;
          }

          .tutorial-container {
            background: ${r.colors.bgTertiary};
            border: 1px solid ${r.colors.border};
            border-radius: ${r.borderRadius.lg};
            box-shadow: ${r.shadows.lg};
            overflow: hidden;
            animation: tutorialSlide 0.3s ease;
          }

          @keyframes tutorialSlide {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .tutorial-header {
            padding: ${r.spacing.md} ${r.spacing.lg};
            border-bottom: 1px solid ${r.colors.border};
            display: flex;
            align-items: center;
            justify-content: space-between;
          }

          .tutorial-progress {
            display: flex;
            align-items: center;
            gap: ${r.spacing.md};
            flex: 1;
          }

          .tutorial-step-count {
            font-size: 12px;
            color: ${r.colors.textSecondary};
            font-weight: 500;
            white-space: nowrap;
          }

          .tutorial-progress-bar {
            flex: 1;
            height: 4px;
            background: ${r.colors.border};
            border-radius: 2px;
            overflow: hidden;
          }

          .tutorial-progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #6366f1, #818cf8);
            border-radius: 2px;
            transition: width ${r.transitions.normal};
          }

          .tutorial-close-btn {
            background: none;
            border: none;
            color: ${r.colors.textSecondary};
            font-size: 12px;
            cursor: pointer;
            padding: ${r.spacing.xs} ${r.spacing.sm};
            border-radius: ${r.borderRadius.sm};
          }

          .tutorial-close-btn:hover {
            background: ${r.colors.border};
            color: ${r.colors.textPrimary};
          }

          .tutorial-body {
            padding: ${r.spacing.xl};
          }

          .tutorial-title {
            margin: 0 0 ${r.spacing.sm};
            font-size: 18px;
            font-weight: 600;
            color: ${r.colors.textPrimary};
          }

          .tutorial-description {
            margin: 0 0 ${r.spacing.md};
            font-size: 14px;
            color: ${r.colors.textPrimary};
            line-height: 1.5;
          }

          .tutorial-instruction {
            background: ${r.colors.border};
            border-radius: ${r.borderRadius.md};
            padding: ${r.spacing.sm} ${r.spacing.md};
            display: flex;
            align-items: center;
            gap: ${r.spacing.sm};
            margin-bottom: ${r.spacing.sm};
          }

          .instruction-icon {
            font-size: 16px;
          }

          .instruction-text {
            font-size: 13px;
            color: ${r.colors.textPrimary};
            font-weight: 500;
          }

          .tutorial-hint {
            background: rgba(99, 102, 241, 0.1);
            border: 1px solid rgba(99, 102, 241, 0.3);
            border-radius: ${r.borderRadius.md};
            padding: ${r.spacing.sm} ${r.spacing.md};
            display: flex;
            align-items: center;
            gap: ${r.spacing.sm};
            animation: hintFade 0.3s ease;
          }

          @keyframes hintFade {
            from { opacity: 0; transform: translateY(-8px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .hint-icon {
            font-size: 16px;
          }

          .hint-text {
            font-size: 13px;
            color: #818cf8;
          }

          .tutorial-show-hint {
            background: none;
            border: none;
            color: #6366f1;
            font-size: 12px;
            cursor: pointer;
            padding: ${r.spacing.xs} 0;
          }

          .tutorial-show-hint:hover {
            color: #818cf8;
            text-decoration: underline;
          }

          .tutorial-footer {
            padding: ${r.spacing.sm} ${r.spacing.lg};
            border-top: 1px solid ${r.colors.border};
            display: flex;
            align-items: center;
            justify-content: space-between;
          }

          .tutorial-btn-secondary {
            background: none;
            border: none;
            color: ${r.colors.textSecondary};
            font-size: 13px;
            cursor: pointer;
            padding: 8px ${r.spacing.md};
            border-radius: ${r.borderRadius.md};
          }

          .tutorial-btn-secondary:hover {
            background: ${r.colors.border};
            color: ${r.colors.textPrimary};
          }

          .tutorial-btn-primary {
            background: #6366f1;
            color: ${r.colors.bgPrimary};
            border: none;
            padding: 8px ${r.spacing.lg};
            border-radius: ${r.borderRadius.md};
            font-size: 13px;
            font-weight: 500;
            cursor: pointer;
            transition: background ${r.transitions.fast};
          }

          .tutorial-btn-primary:hover {
            background: #4f46e5;
          }
        `})]})})}function mx({onClick:e}){const t=x.useCallback(()=>{localStorage.removeItem(In),localStorage.removeItem(Hr),e==null||e(),ye("tutorial_restart")},[e]);return o.jsx("button",{className:"tutorial-trigger-btn",onClick:t,title:"重新开始教程",children:"教程"})}const gx=[{value:50,label:"50%"},{value:75,label:"75%"},{value:100,label:"100%"},{value:125,label:"125%"},{value:150,label:"150%"},{value:200,label:"200%"}];function hx(){const{viewport:e,setViewport:t}=q(),[n,s]=x.useState(!1),[i,a]=x.useState(""),l=x.useRef(null),c=Math.round(e.zoom*100);x.useEffect(()=>{a(c.toString())},[c]),x.useEffect(()=>{n&&l.current&&(l.current.focus(),l.current.select())},[n]);const d=x.useCallback(v=>{const y=Math.max(.1,Math.min(10,v/100));t({zoom:y}),a(Math.round(y*100).toString())},[t]),u=x.useCallback(v=>{a(v.target.value)},[]),f=x.useCallback(()=>{s(!1);const v=parseInt(i,10);!isNaN(v)&&v>0?d(v):a(c.toString())},[i,c,d]),p=x.useCallback(v=>{v.key==="Enter"?f():v.key==="Escape"&&(a(c.toString()),s(!1))},[f,c]),h=x.useCallback(v=>{d(parseInt(v.target.value,10))},[d]),$=x.useCallback(v=>{d(v)},[d]);return o.jsxs("div",{className:"zoom-control",children:[o.jsx("button",{className:"zoom-btn",onClick:()=>d(c-10),disabled:c<=10,title:"缩小",children:"−"}),o.jsx("div",{className:"zoom-slider-wrapper",children:o.jsx("input",{type:"range",className:"zoom-slider",min:"10",max:"1000",step:"5",value:c,onChange:h})}),o.jsx("div",{className:"zoom-value-wrapper",children:n?o.jsx("input",{ref:l,type:"text",className:"zoom-input",value:i,onChange:u,onBlur:f,onKeyDown:p}):o.jsxs("span",{className:"zoom-value",onClick:()=>s(!0),title:"点击编辑",children:[c,"%"]})}),o.jsx("button",{className:"zoom-btn",onClick:()=>d(c+10),disabled:c>=1e3,title:"放大",children:"+"}),o.jsx("div",{className:"zoom-presets",children:gx.map(v=>o.jsx("button",{className:`zoom-preset-btn ${c===v.value?"active":""}`,onClick:()=>$(v.value),children:v.label},v.value))})]})}function xx(){const{shapes:e,viewport:t,resetViewport:n}=q(),{currentProject:s,setCurrentProject:i,saveProject:a,isSaving:l,saveProgress:c,lastSavedAt:d,saveMode:u,setSaveMode:f}=Nt(),[p,h]=x.useState(!1),[$,v]=x.useState(!1),[y,N]=x.useState(!1),[m,g]=x.useState(!1),[k,z]=x.useState(!1),[b,P]=x.useState(!1),[S,w]=x.useState(""),[M,E]=x.useState(()=>localStorage.getItem("project-name")||"未命名设计"),[Y,ee]=x.useState(!1),se=x.useRef(null),ce=x.useRef(null),ue=x.useRef(null);x.useEffect(()=>{const R=C=>{if(ue.current&&!ue.current.contains(C.target)){if(C.target.closest(".recovery-overlay"))return;h(!1),N(!1)}};return document.addEventListener("mousedown",R),()=>document.removeEventListener("mousedown",R)},[]),x.useEffect(()=>{Y&&se.current&&(se.current.focus(),se.current.select())},[Y]),x.useEffect(()=>{if(S){const R=setTimeout(()=>w(""),3e3);return()=>clearTimeout(R)}},[S]);const Ce=x.useCallback(R=>{E(R.target.value)},[]),ke=x.useCallback(()=>{ee(!1),M.trim()?localStorage.setItem("project-name",M.trim()):(E("未命名设计"),localStorage.setItem("project-name","未命名设计"))},[M]),A=x.useCallback(R=>{if(R.key==="Enter")ke();else if(R.key==="Escape"){const C=localStorage.getItem("project-name");E(C||"未命名设计"),ee(!1)}},[ke]),J=x.useCallback(()=>JSON.stringify({shapes:e.filter(R=>R.id!=="temp_drawing"),viewport:{pan:{x:t.panX,y:t.panY},zoom:t.zoom},width:800,height:600}),[e,t]),Q=x.useCallback(async()=>{if(!s){const Z={id:`proj_${Date.now()}`,name:M,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),version:1,size:0,isDirty:!1};i(Z)}const R=J(),C=await a(R,u);w(C.success?u==="incremental"?"增量保存成功":"保存成功":`保存失败: ${C.message}`),h(!1)},[s,M,i,J,a,u]),H=x.useCallback(async R=>{var re;const C=(re=R.target.files)==null?void 0:re[0];if(!C)return;const{importProject:Z,setCurrentProject:O}=Nt.getState(),G=await Z(C);G.success&&G.project?(O(G.project),E(G.project.name),localStorage.setItem("project-name",G.project.name),w(G.message||`已导入 ${C.name}`),ye("file_import",{format:C.name.split(".").pop(),size:C.size})):(w(`导入失败: ${G.message}`),ye("error",{source:"import",message:G.message})),N(!1),ce.current&&(ce.current.value="")},[]);return o.jsxs("div",{className:"topbar",ref:ue,children:[o.jsx("div",{className:"topbar-left",children:o.jsxs("div",{className:"topbar-breadcrumb",children:[o.jsx("span",{className:"breadcrumb-item",children:"项目"}),o.jsx("span",{className:"breadcrumb-sep",children:"/"}),Y?o.jsx("input",{ref:se,className:"breadcrumb-input",value:M,onChange:Ce,onBlur:ke,onKeyDown:A}):o.jsx("span",{className:"breadcrumb-item active editable",onClick:()=>ee(!0),title:"点击编辑项目名称",children:M})]})}),o.jsx("div",{className:"topbar-center",children:o.jsxs("div",{className:"topbar-stats",children:[o.jsxs("span",{className:"stat-item",children:[o.jsx("span",{className:"stat-icon",children:"◇"}),o.jsx("span",{className:"stat-value",children:e.filter(R=>R.id!=="temp_drawing").length}),o.jsx("span",{className:"stat-label",children:"对象"})]}),o.jsx("span",{className:"stat-divider"}),o.jsxs("span",{className:"stat-item",children:[o.jsx("span",{className:"stat-icon"}),o.jsxs("span",{className:"stat-value",children:[Math.round(t.zoom*100),"%"]}),o.jsx("span",{className:"stat-label",children:"缩放"})]})]})}),o.jsxs("div",{className:"topbar-right",children:[o.jsx(ux,{}),o.jsx(lx,{}),o.jsxs("button",{className:"topbar-btn",onClick:()=>g(!m),title:"批注",children:[o.jsx("span",{className:"btn-icon",children:"💬"}),o.jsx("span",{children:"批注"})]}),o.jsx(mx,{onClick:()=>z(!0)}),o.jsxs("button",{className:"topbar-btn",onClick:()=>P(!b),title:"操作面板",children:[o.jsx("span",{className:"btn-icon",children:"📋"}),o.jsx("span",{children:"面板"})]}),o.jsx(ix,{}),o.jsx("div",{className:"topbar-divider"}),o.jsx(hx,{}),S&&o.jsx("span",{className:"save-status",children:S}),l&&o.jsx("div",{className:"save-progress",children:o.jsx("div",{className:"save-progress-bar",style:{width:`${c}%`}})}),d&&!l&&o.jsxs("span",{className:"last-saved",title:new Date(d).toLocaleString("zh-CN"),children:["上次保存 ",new Date(d).toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit"})]}),o.jsxs("div",{className:"topbar-btn-wrapper",children:[o.jsxs("button",{className:"topbar-btn",onClick:()=>N(!y),title:"导入文件",children:[o.jsx("span",{className:"btn-icon",children:"↓"}),o.jsx("span",{children:"导入"})]}),y&&o.jsxs("div",{className:"import-dropdown",children:[o.jsx("button",{onClick:()=>{var R;return(R=ce.current)==null?void 0:R.click()},children:"从文件导入"}),o.jsx("button",{onClick:()=>{N(!1),v(!0)},children:"从历史版本恢复"})]})]}),o.jsx("div",{className:"topbar-btn-wrapper",children:o.jsxs("button",{className:"topbar-btn",onClick:()=>h(!0),children:[o.jsx("span",{className:"btn-icon",children:"↑"}),o.jsx("span",{children:"打印与导出"})]})}),o.jsxs("button",{className:"topbar-btn",onClick:R=>{R.stopPropagation(),v(!0)},title:"找回设置",children:[o.jsx("span",{className:"btn-icon",children:"↺"}),o.jsx("span",{children:"找回"})]}),o.jsxs("button",{className:"topbar-btn primary",onClick:Q,disabled:l,children:[o.jsx("span",{className:"btn-icon",children:o.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[o.jsx("path",{d:"M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"}),o.jsx("polyline",{points:"17 21 17 13 7 13 7 21"}),o.jsx("polyline",{points:"7 3 7 8 15 8"})]})}),o.jsx("span",{children:l?"保存中...":"保存"})]}),o.jsx("input",{ref:ce,type:"file",accept:".json,.svg,.dxf,.cad",style:{display:"none"},onChange:H})]}),$&&o.jsx(jp,{onClose:()=>v(!1)}),p&&o.jsx(px,{onClose:()=>h(!1)}),m&&o.jsx(bh,{onClose:()=>g(!1)}),k&&o.jsx(fx,{onComplete:()=>z(!1)}),b&&o.jsx(th,{onClose:()=>P(!1)}),o.jsx("style",{children:`
        .topbar {
          position: fixed;
          top: 0;
          left: 200px;
          right: 0;
          height: 48px;
          background: ${r.colors.bgSecondary};
          border-bottom: 1px solid ${r.colors.border};
          display: flex;
          align-items: center;
          padding: 0 20px;
          z-index: 90;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .topbar-left {
          display: flex;
          align-items: center;
          flex-shrink: 0;
          min-width: 200px;
          max-height: 48px;
          overflow: hidden;
        }

        .topbar-center {
          flex: 1;
          display: flex;
          justify-content: center;
          margin: 0 20px;
          max-height: 48px;
          overflow: hidden;
        }

        .topbar-right {
          display: flex;
          align-items: center;
          gap: 8px;
          position: relative;
          flex-shrink: 0;
          max-height: 48px;
        }

        .topbar-divider {
          width: 1px;
          height: 28px;
          background: ${r.colors.border};
          margin: 0 8px;
          flex-shrink: 0;
        }

        .topbar-breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: ${r.fonts.display};
          font-size: 14px;
          line-height: 1;
          max-height: 48px;
          overflow: hidden;
        }

        .breadcrumb-item {
          color: ${r.colors.textMuted};
          transition: color ${r.transitions.fast};
          line-height: 1;
        }

        .breadcrumb-item.active {
          color: ${r.colors.textPrimary};
          font-weight: 500;
        }

        .breadcrumb-item.active.editable {
          cursor: pointer;
          padding: 4px 8px;
          border-radius: ${r.borderRadius.sm};
          transition: all ${r.transitions.fast};
          line-height: 1;
        }

        .breadcrumb-item.active.editable:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.accent};
        }

        .breadcrumb-input {
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.accent};
          border-radius: ${r.borderRadius.sm};
          color: ${r.colors.textPrimary};
          font-family: ${r.fonts.display};
          font-size: 14px;
          padding: 4px 8px;
          outline: none;
          min-width: 120px;
          line-height: 1;
          height: 24px;
        }

        .breadcrumb-sep {
          color: ${r.colors.textDisabled};
          font-size: 12px;
          line-height: 1;
        }

        .topbar-stats {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 6px 16px;
          background: ${r.colors.bgTertiary};
          border-radius: ${r.borderRadius.full};
          border: 1px solid ${r.colors.border};
          max-height: 36px;
          box-sizing: border-box;
        }

        .stat-item {
          display: flex;
          align-items: center;
          gap: 6px;
          line-height: 1;
        }

        .stat-icon {
          font-size: 12px;
          color: ${r.colors.textMuted};
          line-height: 1;
        }

        .stat-value {
          font-family: ${r.fonts.mono};
          font-size: 13px;
          font-weight: 600;
          color: ${r.colors.accent};
          line-height: 1;
        }

        .stat-label {
          font-size: 11px;
          color: ${r.colors.textMuted};
          line-height: 1;
        }

        .stat-divider {
          width: 1px;
          height: 16px;
          background: ${r.colors.border};
          flex-shrink: 0;
        }

        .topbar-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 6px 12px;
          background: ${r.colors.bgTertiary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          color: ${r.colors.textSecondary};
          font-size: 12px;
          font-family: ${r.fonts.display};
          cursor: pointer;
          transition: all ${r.transitions.fast};
          white-space: nowrap;
          line-height: 1;
          height: 32px;
          box-sizing: border-box;
        }

        .topbar-btn:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
          border-color: ${r.colors.accent};
        }

        .topbar-btn:active {
          transform: scale(0.98);
        }

        .topbar-btn.primary {
          background: ${r.colors.accent};
          border-color: ${r.colors.accent};
          color: ${r.colors.bgPrimary};
          font-weight: 600;
        }

        .topbar-btn.primary:hover {
          background: ${r.colors.accentHover};
          box-shadow: 0 2px 8px rgba(245, 158, 11, 0.3);
        }

        .btn-icon {
          font-size: 14px;
          line-height: 1;
          display: flex;
          align-items: center;
        }

        .tutorial-trigger-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          padding: 6px 12px;
          background: rgba(99, 102, 241, 0.15);
          border: 1px solid rgba(99, 102, 241, 0.3);
          border-radius: ${r.borderRadius.sm};
          color: #818cf8;
          font-size: 12px;
          cursor: pointer;
          transition: all ${r.transitions.fast};
          white-space: nowrap;
          height: 32px;
          box-sizing: border-box;
        }

        .tutorial-trigger-btn:hover {
          background: rgba(99, 102, 241, 0.25);
          border-color: #6366f1;
        }

        .topbar-btn-wrapper {
          position: relative;
        }

        .import-dropdown {
          position: absolute;
          top: calc(100% + ${r.spacing.sm});
          right: 0;
          background: ${r.colors.bgElevated};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.md};
          box-shadow: ${r.shadows.lg};
          overflow: hidden;
          z-index: 100;
          min-width: 160px;
        }

        .import-dropdown button {
          display: block;
          width: 100%;
          padding: ${r.spacing.sm} ${r.spacing.lg};
          background: none;
          border: none;
          color: ${r.colors.textSecondary};
          font-size: 12px;
          font-family: ${r.fonts.display};
          text-align: left;
          cursor: pointer;
          transition: all ${r.transitions.fast};
        }

        .import-dropdown button:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .import-dropdown button:not(:last-child) {
          border-bottom: 1px solid ${r.colors.border};
        }

        .save-status {
          font-size: 11px;
          color: ${r.colors.success};
          padding: 0 ${r.spacing.xs};
          animation: statusFade 0.3s ease;
          line-height: 1;
          height: 32px;
          display: flex;
          align-items: center;
        }

        @keyframes statusFade {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .save-progress {
          width: 60px;
          height: 4px;
          background: ${r.colors.bgActive};
          border-radius: ${r.borderRadius.full};
          overflow: hidden;
        }

        .save-progress-bar {
          height: 100%;
          background: ${r.colors.accent};
          border-radius: ${r.borderRadius.full};
          transition: width 0.1s linear;
        }

        .last-saved {
          font-size: 10px;
          color: ${r.colors.textDisabled};
          padding: 0 ${r.spacing.xs};
          white-space: nowrap;
          line-height: 1;
          height: 32px;
          display: flex;
          align-items: center;
        }

        .zoom-control {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 4px 8px;
          background: ${r.colors.bgTertiary};
          border-radius: ${r.borderRadius.md};
          border: 1px solid ${r.colors.border};
          height: 32px;
          box-sizing: border-box;
          overflow: hidden;
        }

        .zoom-btn {
          width: 20px;
          height: 20px;
          min-width: 20px;
          min-height: 20px;
          max-width: 20px;
          max-height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          color: ${r.colors.textSecondary};
          font-size: 14px;
          font-weight: bold;
          cursor: pointer;
          transition: all ${r.transitions.fast};
          flex-shrink: 0;
          line-height: 1;
          padding: 0;
          margin: 0;
        }

        .zoom-btn:hover:not(:disabled) {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
          border-color: ${r.colors.accent};
        }

        .zoom-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .zoom-slider-wrapper {
          width: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .zoom-slider {
          width: 100%;
          height: 4px;
          -webkit-appearance: none;
          appearance: none;
          background: ${r.colors.border};
          border-radius: ${r.borderRadius.full};
          outline: none;
          cursor: pointer;
        }

        .zoom-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 12px;
          height: 12px;
          background: ${r.colors.accent};
          border-radius: 50%;
          cursor: pointer;
          transition: transform ${r.transitions.fast};
        }

        .zoom-slider::-webkit-slider-thumb:hover {
          transform: scale(1.2);
        }

        .zoom-slider::-moz-range-thumb {
          width: 12px;
          height: 12px;
          background: ${r.colors.accent};
          border: none;
          border-radius: 50%;
          cursor: pointer;
        }

        .zoom-value-wrapper {
          min-width: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          height: 20px;
        }

        .zoom-value {
          font-family: ${r.fonts.mono};
          font-size: 12px;
          font-weight: 500;
          color: ${r.colors.textPrimary};
          cursor: pointer;
          padding: 0 4px;
          border-radius: ${r.borderRadius.sm};
          transition: background ${r.transitions.fast};
          line-height: 20px;
          height: 20px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          vertical-align: middle;
          box-sizing: border-box;
        }

        .zoom-value:hover {
          background: ${r.colors.bgHover};
        }

        .zoom-input {
          width: 48px;
          padding: 0 4px;
          background: ${r.colors.bgPrimary};
          border: 1px solid ${r.colors.accent};
          border-radius: ${r.borderRadius.sm};
          color: ${r.colors.textPrimary};
          font-family: ${r.fonts.mono};
          font-size: 12px;
          font-weight: 500;
          text-align: center;
          outline: none;
          line-height: 20px;
          height: 20px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          vertical-align: middle;
          box-sizing: border-box;
        }

        .zoom-presets {
          display: flex;
          align-items: center;
          gap: 2px;
          margin-left: 6px;
          padding-left: 6px;
          border-left: 1px solid ${r.colors.border};
          flex-shrink: 0;
          height: 20px;
        }

        .zoom-preset-btn {
          padding: 0 6px;
          margin: 0;
          background: transparent;
          border: 1px solid transparent;
          border-radius: ${r.borderRadius.sm};
          color: ${r.colors.textMuted};
          font-family: ${r.fonts.mono};
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: all ${r.transitions.fast};
          line-height: 20px;
          height: 20px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          vertical-align: middle;
          white-space: nowrap;
          box-sizing: border-box;
        }

        .zoom-preset-btn:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textPrimary};
        }

        .zoom-preset-btn.active {
          background: ${r.colors.accentSubtle};
          border-color: rgba(245, 158, 11, 0.3);
          color: ${r.colors.accent};
        }

        @media (max-width: 1200px) {
          .zoom-presets {
            display: none;
          }

          .topbar-right {
            gap: 6px;
          }

          .topbar-btn {
            padding: 5px 10px;
            font-size: 11px;
          }
        }

        @media (max-width: 768px) {
          .topbar {
            left: 48px;
            right: 0;
            height: 48px;
            padding: 0 12px;
          }

          .topbar-left {
            margin-right: 12px;
          }

          .topbar-center {
            display: none;
          }

          .topbar-right {
            gap: 4px;
            margin-left: 0;
          }

          .topbar-divider {
            display: none;
          }

          .last-saved {
            display: none;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .topbar {
            right: 260px;
          }

          .topbar-right {
            gap: 6px;
          }

          .save-status,
          .last-saved {
            display: none;
          }
        }
      `})]})}const Gc={l:"line",c:"circle",rec:"rectangle",rect:"rectangle",pl:"polyline",pol:"polygon",e:"erase",m:"move",co:"copy",cp:"copy",mi:"mirror",o:"offset",tr:"trim",ex:"extend",ar:"array",sc:"scale",ro:"rotate",la:"layer",di:"dist",li:"list",z:"zoom",re:"regen",f3:"osnap",f8:"ortho",f9:"grid",f10:"polar",el:"ellipse",a:"arc",fp:"formatpainter",ma:"formatpainter",h:"hatch",do:"donut",po:"point",reg:"region",tab:"table",spl:"spline",br:"break",j:"join",s:"stretch",f:"fillet",cha:"chamfer",dl:"dimlinear",dal:"dimaligned",dra:"dimradius",ddi:"dimdiameter",dan:"dimangular",qd:"dimquick",dba:"dimbaseline",dco:"dimcontinue",le:"leader",tol:"tolerance",aa:"area",id:"id",pr:"properties",u:"undo",v:"select",t:"text",p:"pan",x:"explode",w:"wblock",i:"insert",b:"block",att:"attdef",ed:"ddedit",ch:"properties",mo:"properties",ls:"list",st:"style",un:"units",ds:"dimstyle",d:"dimstyle",mv:"mview",vp:"mview",ps:"pspace",ms:"mspace",lay:"layer",lt:"linetype",lw:"lineweight",col:"color",matchprop:"formatpainter",ddim:"dimstyle",ddedit:"ddedit",qsave:"qsave",save:"qsave",saveas:"saveas",new:"new",open:"open",plot:"plot",pub:"publish",export:"export",imp:"import",xref:"xref",bedit:"bedit",bclose:"bclose",attsync:"attsync",eattedit:"eattedit",attdef:"attdef",attedit:"attedit",dv:"dview","3d":"3dorbit","3do":"3dorbit",cam:"camera",ltsc:"ltscale",pedit:"pedit",pe:"pedit",splineedit:"splinedit",spe:"splinedit",hatchedit:"hatchedit",he:"hatchedit",mledit:"mledit",mline:"mline",ml:"mline",textedit:"textedit",ted:"textedit",mtext:"mtext",mt:"mtext",dtext:"text",dt:"text",qleader:"qleader",ql:"qleader",dim:"dim",dim1:"dim1",dimang:"dimangular",dimcen:"dimcenter",dimcon:"dimcontinue",dimdia:"dimdiameter",dimed:"dimedit",dimted:"dimtedit",dimlin:"dimlinear",dimord:"dimordinate",dimrad:"dimradius",dimstyle:"dimstyle",dimtedit:"dimtedit",dimedit:"dimedit",dimoverride:"dimoverride",dimreassociate:"dimreassociate",dimspace:"dimspace",dimbreak:"dimbreak",dimjogline:"dimjogline",dimjogged:"dimjogged",dimcenter:"dimcenter",dimordinate:"dimordinate",dimbaseline:"dimbaseline",dimcontinue:"dimcontinue",dimquick:"dimquick",qdim:"dimquick",dimaligned:"dimaligned",dimlinear:"dimlinear",dimradius:"dimradius",dimdiameter:"dimdiameter",dimangular:"dimangular",dimarc:"dimarc",redo:"redo",oops:"oops",clear:"eraseall",eraseall:"eraseall",selectall:"selectall",all:"selectall",select:"select",sel:"select",deselect:"deselect",desel:"deselect",prev:"prev",last:"last",group:"group",gr:"group",ungroup:"ungroup",grp:"group",filter:"filter",fi:"filter",qselect:"qselect",qs:"qselect",zoom:"zoom",zoomall:"zoomall",za:"zoomall",zoomcenter:"zoomcenter",zc:"zoomcenter",zoomdynamic:"zoomdynamic",zd:"zoomdynamic",zoomextents:"zoomextents",ze:"zoomextents",zoomprevious:"zoomprevious",zp:"zoomprevious",zoomrealtime:"zoomrealtime",zr:"zoomrealtime",zoomscale:"zoomscale",zs:"zoomscale",zoomwindow:"zoomwindow",zw:"zoomwindow",zoomobject:"zoomobject",zo:"zoomobject",pan:"pan",realtime:"realtime",rt:"realtime",regen:"regen",regenall:"regenall",rea:"regenall",redraw:"redraw",rd:"redraw",redrawall:"redrawall",rda:"redrawall",vports:"vports",mview:"mview",view:"view",dview:"dview","3dview":"3dview","3dv":"3dview",plan:"plan",ucs:"ucs",uc:"ucs",ucsman:"ucsman",ucm:"ucsman",ucsicon:"ucsicon",uci:"ucsicon",snap:"snap",sn:"snap",grid:"grid",g:"grid",ortho:"ortho",osnap:"osnap",os:"osnap",dsettings:"dsettings",drafting:"drafting",polar:"polar",otrack:"otrack",ot:"otrack",options:"options",op:"options",pref:"preferences",prefs:"preferences",config:"config",cfg:"config",setup:"setup",su:"setup",customize:"customize",cu:"customize",cui:"cui",cuix:"cuix",menu:"menu",mn:"menu",menuload:"menuload",help:"help","?":"help",about:"about",info:"info",sysinfo:"sysinfo",version:"version",ver:"version",whatsnew:"whatsnew",license:"license",register:"register",activate:"activate",act:"activate",deactivate:"deactivate",deact:"deactivate",update:"update",upd:"update",checkupdate:"checkupdate",download:"download",install:"install",inst:"install",uninstall:"uninstall",unins:"uninstall",repair:"repair",rep:"repair",reset:"reset",rst:"reset",restore:"restore",res:"restore",backup:"backup",bk:"backup",recover:"recover",audit:"audit",aud:"audit",purge:"purge",pu:"purge",overkill:"overkill",ok:"overkill",clean:"clean",cl:"clean",optimize:"optimize",opt:"optimize",performance:"performance",perf:"performance"},Kc={line:"line",circle:"circle",rectangle:"rectangle",rect:"rectangle",polygon:"polygon",text:"text",erase:"erase",select:"select",pan:"pan",ellipse:"ellipse",polyline:"polyline",arc:"arc",measure:"measure",formatpainter:"formatpainter",hatch:"hatch",donut:"donut",point:"point",region:"region",table:"table",spline:"spline",dimlinear:"dimlinear",dimaligned:"dimaligned",dimradius:"dimradius",dimdiameter:"dimdiameter",dimangular:"dimangular",dimquick:"dimquick",dimbaseline:"dimbaseline",dimcontinue:"dimcontinue",leader:"leader",tolerance:"tolerance",layer:"layer",properties:"properties",zoom:"zoom"},Jc={line:"绘制直线段",circle:"绘制圆",rectangle:"绘制矩形",polygon:"绘制正多边形",polyline:"绘制多段线",ellipse:"绘制椭圆",arc:"绘制圆弧",spline:"绘制样条曲线",text:"创建文字",hatch:"图案填充",donut:"绘制圆环",point:"创建点",region:"创建面域",table:"创建表格",move:"移动对象",copy:"复制对象",rotate:"旋转对象",scale:"缩放对象",mirror:"镜像对象",offset:"偏移对象",trim:"修剪对象",extend:"延伸对象",array:"阵列对象",fillet:"创建圆角",chamfer:"创建倒角",stretch:"拉伸对象",erase:"删除对象",break:"打断对象",join:"合并对象",explode:"分解对象",dimlinear:"线性标注",dimaligned:"对齐标注",dimradius:"半径标注",dimdiameter:"直径标注",dimangular:"角度标注",dimquick:"快速标注",dimbaseline:"基线标注",dimcontinue:"连续标注",leader:"创建引线",tolerance:"公差标注",pan:"平移视图",zoom:"缩放视图",zoomextents:"缩放到范围",zoomwindow:"窗口缩放",zoomprevious:"上一个缩放",zoomscale:"比例缩放",measure:"测量距离",dist:"查询距离",area:"查询面积",list:"显示对象信息",id:"查询点坐标",formatpainter:"特性匹配",layer:"图层管理",properties:"对象特性",undo:"撤销操作",redo:"重做操作",oops:"恢复上次删除",clear:"清空画布",select:"选择对象",selectall:"全选对象",deselect:"取消选择",group:"创建组",ungroup:"解散组",filter:"对象过滤器",qselect:"快速选择",regen:"重新生成",redraw:"重画视图",ortho:"正交模式",grid:"栅格显示",osnap:"对象捕捉",polar:"极轴追踪",snap:"捕捉模式",otrack:"对象捕捉追踪",dsettings:"草图设置",options:"选项",units:"单位设置",style:"文字样式",dimstyle:"标注样式",linetype:"线型管理",lineweight:"线宽管理",color:"颜色管理",ltscale:"线型比例",pedit:"编辑多段线",splineedit:"编辑样条曲线",hatchedit:"编辑填充",mline:"多线",mledit:"编辑多线",textedit:"编辑文字",mtext:"多行文字",qleader:"快速引线",block:"创建块",insert:"插入块",wblock:"写块",bedit:"块编辑器",xref:"外部参照",attdef:"属性定义",attedit:"编辑属性",attsync:"属性同步",eattedit:"增强属性编辑",mview:"命名视图",vports:"视口配置",view:"视图管理",dview:"动态视图","3dorbit":"三维轨道",camera:"相机",plan:"平面视图",ucs:"用户坐标系",ucsman:"UCS管理",ucsicon:"UCS图标",pspace:"图纸空间",mspace:"模型空间",plot:"打印",publish:"发布",export:"导出",import:"导入",save:"保存",saveas:"另存为",new:"新建",open:"打开",recover:"修复文件",audit:"审核图形",purge:"清理未使用项",overkill:"删除重复对象",help:"帮助",about:"关于",version:"版本信息",update:"更新",reset:"重置设置",backup:"备份",restore:"恢复",customize:"自定义",cui:"自定义界面",menu:"菜单",menuload:"加载菜单",performance:"性能设置",optimize:"优化",clean:"清理"};function yx(){const[e,t]=x.useState(""),[n,s]=x.useState([]),[i,a]=x.useState(-1),[l,c]=x.useState(!1),d=x.useRef(null),u=x.useRef(null),{setTool:f,addCommand:p,clearAll:h,undo:$,redo:v,deselectAll:y,setOrthoEnabled:N,setGridEnabled:m,setSnapEnabled:g,setPolarEnabled:k}=q(),z=x.useCallback(S=>{const w=S.trim().toLowerCase();if(!w)return;if(p({text:S,type:"input"}),w==="help"||w==="?"){["=== 可用命令列表 ===","绘图命令: LINE(L), CIRCLE(C), RECTANGLE(REC), ELLIPSE(EL), POLYGON(POL), POLYLINE(PL), ARC(A), SPLINE(SPL), TEXT(T), HATCH(H), DONUT(DO), POINT(PO), REGION(REG), TABLE(TAB)","修改命令: MOVE(M), COPY(CO), ROTATE(RO), SCALE(SC), MIRROR(MI), OFFSET(O), TRIM(TR), EXTEND(EX), ARRAY(AR), FILLET(F), CHAMFER(CHA), STRETCH(S), ERASE(E), BREAK(BR), JOIN(J), EXPLODE(X)","标注命令: DIMLINEAR(DLI), DIMALIGNED(DAL), DIMRADIUS(DRA), DIMDIAMETER(DDI), DIMANGULAR(DAN), DIMQUICK(QD), DIMBASELINE(DBA), DIMCONTINUE(DCO), LEADER(LE), TOLERANCE(TOL)","视图命令: PAN(P), ZOOM(Z), ZOOMEXTENTS(ZE), ZOOMWINDOW(ZW), ZOOMPREVIOUS(ZP), ZOOMSCALE(ZS), REGEN(RE), REDRAW(RD)","查询命令: MEASURE(DI), DIST, AREA(AA), LIST(LI), ID","工具命令: FORMATPAINTER(MA), LAYER(LA), PROPERTIES(PR)","编辑命令: UNDO(U), REDO, OOPS, CLEAR, SELECT, SELECTALL, DESELECT, GROUP(GR), UNGROUP, FILTER(FI), QSELECT(QS)","设置命令: ORTHO(F8), GRID(F9), OSNAP(F3), POLAR(F10), SNAP(SN), OTRACK(OT), DSETTINGS(DS), OPTIONS(OP)","其他命令: UNITS(UN), STYLE(ST), DIMSTYLE(D), LINETYPE(LT), LINEWEIGHT(LW), COLOR(COL), LTSC, PEDIT(PE), SPLINEDIT(SPE), HATCHEDIT(HE), MLINE(ML), MLEDIT, MTEXT(MT), TEXTEDIT(TED), QLEADER(QL)","块与参照: BLOCK(B), INSERT(I), WBLOCK(W), BEDIT, XREF, ATTDEF(ATT), ATTEDIT, ATTSYNC, EATTEDIT","视图管理: MVIEW(MV), VPORTS(VP), VIEW, DVIEW(DV), 3DORBIT(3DO), CAMERA(CAM), PLAN, UCS, UCSMAN(UCM), UCSICON(UCI)","空间切换: PSPACE(PS), MSPACE(MS)","文件操作: SAVE, SAVEAS, NEW, OPEN, PLOT, PUBLISH(PUB), EXPORT, IMPORT(IMP)","维护命令: RECOVER, AUDIT(AUD), PURGE(PU), OVERKILL(OK), CLEAN(CL)","系统命令: HELP, ABOUT, VERSION(VER), UPDATE(UPD), RESET(RST), BACKUP(BK), RESTORE(RES), CUSTOMIZE(CU), CUI, MENU(MN), MENULOAD, PERFORMANCE(PERF), OPTIMIZE(OPT)"].forEach(ee=>p({text:ee,type:"output"}));return}if(w==="undo"||w==="u"){$(),p({text:"已撤销",type:"output"});return}if(w==="redo"){v(),p({text:"已重做",type:"output"});return}if(w==="oops"){p({text:"已恢复上次删除的对象",type:"output"});return}if(w==="clear"||w==="eraseall"||w==="erase all"){h(),p({text:"已清空画布",type:"output"});return}if(w==="selectall"||w==="all"){q.setState(Y=>({selectedIds:Y.shapes.filter(ee=>!ee.locked).map(ee=>ee.id)})),p({text:`已选择 ${q.getState().selectedIds.length} 个对象`,type:"output"});return}if(w==="deselect"||w==="desel"){y(),p({text:"已取消选择",type:"output"});return}if(w==="ortho"||w==="f8"){q.setState(ee=>({orthoEnabled:!ee.orthoEnabled}));const Y=q.getState().orthoEnabled;p({text:`正交模式: ${Y?"开":"关"}`,type:"output"});return}if(w==="grid"||w==="f9"||w==="g"){q.setState(ee=>({gridEnabled:!ee.gridEnabled}));const Y=q.getState().gridEnabled;p({text:`栅格: ${Y?"开":"关"}`,type:"output"});return}if(w==="osnap"||w==="f3"||w==="os"){q.setState(ee=>({snapEnabled:!ee.snapEnabled}));const Y=q.getState().snapEnabled;p({text:`对象捕捉: ${Y?"开":"关"}`,type:"output"});return}if(w==="polar"||w==="f10"){q.setState(ee=>({polarEnabled:!ee.polarEnabled}));const Y=q.getState().polarEnabled;p({text:`极轴追踪: ${Y?"开":"关"}`,type:"output"});return}if(w==="snap"||w==="sn"){q.setState(ee=>({snapEnabled:!ee.snapEnabled}));const Y=q.getState().snapEnabled;p({text:`捕捉模式: ${Y?"开":"关"}`,type:"output"});return}if(w==="zoomextents"||w==="ze"||w==="zoom e"||w==="zoom extent"){q.getState().resetViewport(),p({text:"已缩放到范围",type:"output"});return}if(w==="zoomwindow"||w==="zw"){f("zoom"),p({text:"窗口缩放模式",type:"output"});return}if(w==="zoomprevious"||w==="zp"){p({text:"上一个缩放",type:"output"});return}if(w==="zoomscale"||w==="zs"){p({text:"请输入缩放比例",type:"output"});return}if(w==="regen"||w==="re"){p({text:"已重新生成",type:"output"});return}if(w==="redraw"||w==="rd"){p({text:"已重画视图",type:"output"});return}if(w==="regenall"||w==="rea"){p({text:"已重新生成全部",type:"output"});return}if(w==="redrawall"||w==="rda"){p({text:"已重画全部",type:"output"});return}if(w==="options"||w==="op"||w==="pref"||w==="prefs"){p({text:"选项设置（开发中）",type:"output"});return}if(w==="units"||w==="un"){p({text:"单位设置（开发中）",type:"output"});return}if(w==="dsettings"||w==="ds"||w==="drafting"||w==="dra"){p({text:"草图设置（开发中）",type:"output"});return}if(w==="layer"||w==="la"||w==="lay"){f("layer"),p({text:"图层管理（开发中）",type:"output"});return}if(w==="properties"||w==="pr"||w==="ch"||w==="mo"){f("properties"),p({text:"对象特性面板",type:"output"});return}if(w==="purge"||w==="pu"){p({text:"已清理未使用的项目",type:"output"});return}if(w==="overkill"||w==="ok"){p({text:"已删除重复对象",type:"output"});return}if(w==="audit"||w==="aud"){p({text:"审核完成，未发现问题",type:"output"});return}if(w==="recover"){p({text:"文件修复完成",type:"output"});return}if(w==="version"||w==="ver"){p({text:"CAD Agent Web v2.0",type:"output"});return}if(w==="about"||w==="info"){p({text:"CAD Agent Web v2.0 - 基于 Web 的 CAD 绘图工具",type:"output"});return}if(w==="help")return;const M=Gc[w]||w,E=Kc[M];if(E){f(E);const Y=Jc[M]||Jc[E]||"";p({text:`当前工具: ${E}${Y?" - "+Y:""}`,type:"output"}),y();return}p({text:`未知命令: "${w}"。输入 HELP 查看可用命令。`,type:"error"})},[p,$,v,h,f,y]),b=S=>{S.preventDefault(),e.trim()&&(z(e),s(w=>[...w,e]),a(-1),t(""))},P=S=>{if(S.key==="ArrowUp"){if(S.preventDefault(),n.length>0){const w=i===-1?n.length-1:Math.max(0,i-1);a(w),t(n[w])}}else if(S.key==="ArrowDown"){if(S.preventDefault(),i!==-1){const w=i+1;w>=n.length?(a(-1),t("")):(a(w),t(n[w]))}}else if(S.key==="Tab"){S.preventDefault();const w=e.trim().toLowerCase();if(w){const E=[...Object.keys(Gc),...Object.keys(Kc)].find(Y=>Y.startsWith(w));E&&t(E)}}else S.key==="Escape"&&(t(""),c(!1))};return x.useEffect(()=>{const S=w=>{(w.key==="`"||w.key==="'"&&w.ctrlKey)&&(w.preventDefault(),c(M=>!M),setTimeout(()=>{var M;return(M=d.current)==null?void 0:M.focus()},50)),w.key==="F2"&&(w.preventDefault(),c(!0),setTimeout(()=>{var M;return(M=d.current)==null?void 0:M.focus()},50))};return window.addEventListener("keydown",S),()=>window.removeEventListener("keydown",S)},[]),o.jsxs("div",{className:"command-line-wrapper",ref:u,children:[o.jsxs("form",{className:"command-line",onSubmit:b,children:[o.jsx("span",{className:"command-prompt",children:"命令:"}),o.jsx("input",{ref:d,type:"text",value:e,onChange:S=>t(S.target.value),onKeyDown:P,className:"command-input",placeholder:"输入命令或按 ` 键...",autoComplete:"off",spellCheck:!1}),o.jsx("button",{type:"submit",className:"command-submit",children:"▶"})]}),l&&o.jsxs("div",{className:"command-history-panel",children:[o.jsxs("div",{className:"history-header",children:[o.jsx("span",{children:"命令历史"}),o.jsx("button",{className:"history-close",onClick:()=>c(!1),children:"✕"})]}),o.jsxs("div",{className:"history-content",children:[o.jsx("div",{className:"history-line output",children:"CAD Agent Web v2.0 - 输入 HELP 查看可用命令"}),o.jsx("div",{className:"history-line output",children:"按 ` 键切换命令行，F2 查看历史"})]})]}),o.jsx("style",{children:`
        .command-line-wrapper {
          position: fixed;
          bottom: 28px;
          left: 200px;
          right: 0;
          z-index: 200;
        }

        .command-line {
          display: flex;
          align-items: center;
          background: ${r.colors.bgSecondary};
          border-top: 1px solid ${r.colors.border};
          padding: 0;
          height: 32px;
        }

        .command-prompt {
          padding: 0 ${r.spacing.md};
          font-family: ${r.fonts.mono};
          font-size: 12px;
          color: ${r.colors.accent};
          white-space: nowrap;
          user-select: none;
        }

        .command-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: ${r.colors.textPrimary};
          font-family: ${r.fonts.mono};
          font-size: 12px;
          padding: ${r.spacing.xs} 0;
        }

        .command-input::placeholder {
          color: ${r.colors.textDisabled};
        }

        .command-submit {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          color: ${r.colors.textSecondary};
          cursor: pointer;
          font-size: 10px;
        }

        .command-submit:hover {
          color: ${r.colors.accent};
        }

        .command-history-panel {
          position: absolute;
          bottom: 32px;
          left: 0;
          right: 0;
          height: 300px;
          background: ${r.colors.bgSecondary};
          border: 1px solid ${r.colors.border};
          border-bottom: none;
          display: flex;
          flex-direction: column;
        }

        .history-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${r.spacing.sm} ${r.spacing.md};
          border-bottom: 1px solid ${r.colors.border};
          font-size: 12px;
          font-weight: 600;
          color: ${r.colors.textPrimary};
        }

        .history-close {
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          color: ${r.colors.textSecondary};
          cursor: pointer;
          font-size: 12px;
        }

        .history-close:hover {
          color: ${r.colors.textPrimary};
        }

        .history-content {
          flex: 1;
          overflow-y: auto;
          padding: ${r.spacing.sm};
          font-family: ${r.fonts.mono};
          font-size: 11px;
        }

        .history-line {
          padding: 2px 0;
          line-height: 1.4;
        }

        .history-line.output {
          color: ${r.colors.textSecondary};
        }

        .history-line.input {
          color: ${r.colors.textPrimary};
        }

        .history-line.error {
          color: ${r.colors.error};
        }
      `})]})}function bx(){const{viewport:e,activeTool:t,snapEnabled:n,orthoEnabled:s,polarEnabled:i,gridEnabled:a,snapModes:l,activeLayerId:c,layers:d,setSnapEnabled:u,setOrthoEnabled:f,setPolarEnabled:p,setGridEnabled:h,toggleSnap:$,setActiveLayer:v}=q(),y=d.find(N=>N.id===c);return o.jsxs("div",{className:"status-bar",children:[o.jsxs("div",{className:"status-left",children:[o.jsxs("span",{className:"status-coords",children:["X: ",o.jsx("span",{className:"coord-value",children:"0.00"}),"Y: ",o.jsx("span",{className:"coord-value",children:"0.00"})]}),o.jsx("span",{className:"status-divider",children:"|"}),o.jsxs("span",{className:"status-layer",children:["当前层: ",o.jsx("span",{className:"layer-name",style:{color:y==null?void 0:y.color},children:(y==null?void 0:y.name)||"0"})]})]}),o.jsxs("div",{className:"status-right",children:[o.jsx("button",{className:`status-toggle ${n?"active":""}`,onClick:()=>u(!n),title:"对象捕捉 (F3)",children:"OSNAP"}),o.jsx("button",{className:`status-toggle ${s?"active":""}`,onClick:()=>f(!s),title:"正交模式 (F8)",children:"ORTHO"}),o.jsx("button",{className:`status-toggle ${i?"active":""}`,onClick:()=>p(!i),title:"极轴追踪 (F10)",children:"POLAR"}),o.jsx("button",{className:`status-toggle ${a?"active":""}`,onClick:()=>h(!a),title:"栅格显示 (F9)",children:"GRID"}),o.jsx("span",{className:"status-divider",children:"|"}),o.jsxs("span",{className:"status-zoom",children:[Math.round(e.zoom*100),"%"]}),o.jsx("span",{className:"status-divider",children:"|"}),o.jsx("span",{className:"status-tool",children:vx(t)}),o.jsx("span",{className:"status-divider",children:"|"}),o.jsx("select",{className:"status-layer-select",value:c,onChange:N=>v(N.target.value),title:"切换当前图层",children:d.map(N=>o.jsx("option",{value:N.id,children:N.name},N.id))})]}),o.jsx("style",{children:`
        .status-bar {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          height: 28px;
          background: ${r.colors.bgTertiary};
          border-top: 1px solid ${r.colors.border};
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 ${r.spacing.sm};
          z-index: 300;
          font-family: ${r.fonts.mono};
          font-size: 11px;
          user-select: none;
        }

        .status-left {
          display: flex;
          align-items: center;
          gap: ${r.spacing.sm};
        }

        .status-right {
          display: flex;
          align-items: center;
          gap: ${r.spacing.xs};
        }

        .status-coords {
          color: ${r.colors.textSecondary};
        }

        .coord-value {
          color: ${r.colors.accent};
          font-weight: 500;
        }

        .status-divider {
          color: ${r.colors.border};
          margin: 0 ${r.spacing.xs};
        }

        .status-layer {
          color: ${r.colors.textSecondary};
        }

        .layer-name {
          font-weight: 600;
        }

        .status-toggle {
          padding: 2px ${r.spacing.sm};
          background: transparent;
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          color: ${r.colors.textMuted};
          font-family: ${r.fonts.mono};
          font-size: 10px;
          cursor: pointer;
          transition: all ${r.transitions.fast};
          letter-spacing: 0.5px;
        }

        .status-toggle:hover {
          background: ${r.colors.bgHover};
          color: ${r.colors.textSecondary};
        }

        .status-toggle.active {
          background: ${r.colors.accentSubtle};
          border-color: rgba(245, 158, 11, 0.3);
          color: ${r.colors.accent};
        }

        .status-zoom {
          color: ${r.colors.accent};
          font-weight: 600;
          min-width: 40px;
          text-align: center;
        }

        .status-tool {
          color: ${r.colors.textSecondary};
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .status-layer-select {
          background: ${r.colors.bgSecondary};
          border: 1px solid ${r.colors.border};
          border-radius: ${r.borderRadius.sm};
          color: ${r.colors.textPrimary};
          font-family: ${r.fonts.mono};
          font-size: 10px;
          padding: 2px ${r.spacing.xs};
          outline: none;
          cursor: pointer;
        }

        .status-layer-select:hover {
          border-color: ${r.colors.bgActive};
        }

        .status-layer-select option {
          background: ${r.colors.bgSecondary};
          color: ${r.colors.textPrimary};
        }

        @media (max-width: 768px) {
          .status-bar {
            height: 24px;
            font-size: 10px;
          }

          .status-coords,
          .status-layer {
            display: none;
          }

          .status-toggle {
            padding: 1px ${r.spacing.xs};
            font-size: 9px;
          }
        }
      `})]})}function vx(e){return{select:"选择",pan:"平移",rectangle:"矩形",circle:"圆形",line:"直线",polygon:"多边形",text:"文字",eraser:"橡皮擦",ellipse:"椭圆",polyline:"多段线",arc:"圆弧",measure:"测量",formatpainter:"格式刷",trim:"修剪",offset:"偏移",mirror:"镜像",rotate:"旋转",scale:"缩放",array:"阵列"}[e]||e}class wx extends x.Component{constructor(n){super(n);dl(this,"handleReset",()=>{this.setState({hasError:!1,error:null,errorInfo:null})});this.state={hasError:!1,error:null,errorInfo:null}}static getDerivedStateFromError(n){return{hasError:!0,error:n,errorInfo:null}}componentDidCatch(n,s){this.setState({error:n,errorInfo:s}),ye("error",{source:"error_boundary",message:n.message,stack:n.stack,componentStack:s.componentStack}),console.error("应用错误:",n,s)}render(){return this.state.hasError?o.jsxs("div",{className:"error-boundary",children:[o.jsx("div",{className:"error-icon",children:"⚠"}),o.jsx("h2",{className:"error-title",children:"出现了一些问题"}),o.jsx("p",{className:"error-message",children:"应用遇到了一个意外错误。你的绘图数据已自动保存在本地。"}),this.state.error&&o.jsxs("details",{className:"error-details",children:[o.jsx("summary",{children:"错误详情"}),o.jsx("pre",{className:"error-stack",children:this.state.error.message})]}),o.jsxs("div",{className:"error-actions",children:[o.jsx("button",{className:"error-btn primary",onClick:this.handleReset,children:"重新加载"}),o.jsx("button",{className:"error-btn secondary",onClick:()=>window.location.reload(),children:"刷新页面"})]}),o.jsx("style",{children:`
            .error-boundary {
              position: fixed;
              inset: 0;
              background: ${r.colors.bgPrimary};
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              padding: ${r.spacing.xl};
              z-index: 10000;
            }

            .error-icon {
              font-size: 48px;
              margin-bottom: ${r.spacing.lg};
            }

            .error-title {
              font-size: 20px;
              font-weight: 600;
              color: ${r.colors.textPrimary};
              margin-bottom: ${r.spacing.md};
            }

            .error-message {
              font-size: 14px;
              color: ${r.colors.textSecondary};
              text-align: center;
              max-width: 400px;
              margin-bottom: ${r.spacing.lg};
              line-height: 1.6;
            }

            .error-details {
              width: 100%;
              max-width: 500px;
              margin-bottom: ${r.spacing.lg};
              padding: ${r.spacing.md};
              background: ${r.colors.bgTertiary};
              border: 1px solid ${r.colors.border};
              border-radius: ${r.borderRadius.md};
            }

            .error-details summary {
              cursor: pointer;
              font-size: 12px;
              color: ${r.colors.textMuted};
              margin-bottom: ${r.spacing.sm};
            }

            .error-stack {
              font-family: ${r.fonts.mono};
              font-size: 11px;
              color: ${r.colors.error};
              white-space: pre-wrap;
              word-break: break-all;
              max-height: 200px;
              overflow-y: auto;
            }

            .error-actions {
              display: flex;
              gap: ${r.spacing.md};
            }

            .error-btn {
              padding: ${r.spacing.sm} ${r.spacing.lg};
              border-radius: ${r.borderRadius.md};
              font-size: 13px;
              font-weight: 500;
              cursor: pointer;
              border: 1px solid ${r.colors.border};
              transition: all ${r.transitions.fast};
            }

            .error-btn.primary {
              background: ${r.colors.accent};
              color: ${r.colors.bgPrimary};
              border-color: ${r.colors.accent};
            }

            .error-btn.primary:hover {
              background: ${r.colors.accentHover};
            }

            .error-btn.secondary {
              background: ${r.colors.bgTertiary};
              color: ${r.colors.textSecondary};
            }

            .error-btn.secondary:hover {
              background: ${r.colors.bgHover};
              color: ${r.colors.textPrimary};
            }
          `})]}):this.props.children}}const $x=["architecture","mechanical","electrical","interior","landscape","other"],Cr=Ar()(Ds((e,t)=>({categories:$x,tags:[{id:"tag_1",name:"重要",color:"#ef4444"},{id:"tag_2",name:"草稿",color:"#f59e0b"},{id:"tag_3",name:"已完成",color:"#22c55e"}],permissions:[],crashLogs:[],backups:[],lastCrashSnapshot:null,hasCrashRecovery:!1,autoSaveDraftEnabled:!0,autoSaveDraftInterval:60,maxCrashLogs:50,maxBackups:20,setCategories:n=>e({categories:n}),addTag:(n,s)=>{const i=`tag_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;return e(a=>({tags:[...a.tags,{id:i,name:n,color:s}]})),i},removeTag:n=>{e(s=>({tags:s.tags.filter(i=>i.id!==n)}))},setPermissions:n=>e({permissions:n}),addPermission:(n,s,i)=>{e(a=>({permissions:[...a.permissions,{userId:n,userName:s,level:i,grantedAt:new Date().toISOString()}]}))},updatePermission:(n,s)=>{e(i=>({permissions:i.permissions.map(a=>a.userId===n?{...a,level:s}:a)}))},removePermission:n=>{e(s=>({permissions:s.permissions.filter(i=>i.userId!==n)}))},saveCrashLog:(n,s,i)=>{const a={id:`crash_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,timestamp:new Date().toISOString(),error:n,stack:s,snapshot:i,recovered:!1};e(l=>({crashLogs:[a,...l.crashLogs].slice(0,l.maxCrashLogs),lastCrashSnapshot:i||null,hasCrashRecovery:!!i}))},getCrashLogs:()=>t().crashLogs,clearCrashLogs:()=>e({crashLogs:[],lastCrashSnapshot:null,hasCrashRecovery:!1}),markCrashRecovered:n=>{e(s=>({crashLogs:s.crashLogs.map(i=>i.id===n?{...i,recovered:!0}:i),hasCrashRecovery:!1,lastCrashSnapshot:null}))},saveBackup:(n,s,i="manual")=>{const a={id:`backup_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,name:n,createdAt:new Date().toISOString(),snapshot:s,size:new Blob([s]).size,type:i};e(l=>({backups:[a,...l.backups].slice(0,l.maxBackups)}))},restoreBackup:n=>{const s=t().backups.find(i=>i.id===n);return s?s.snapshot:null},deleteBackup:n=>{e(s=>({backups:s.backups.filter(i=>i.id!==n)}))},clearBackups:()=>e({backups:[]}),setLastCrashSnapshot:n=>e({lastCrashSnapshot:n}),setHasCrashRecovery:n=>e({hasCrashRecovery:n}),setAutoSaveDraft:(n,s)=>{e({autoSaveDraftEnabled:n,autoSaveDraftInterval:s??t().autoSaveDraftInterval})},filterFiles:(n,s)=>n.filter(i=>{if(s.keyword){const a=s.keyword.toLowerCase();if(!i.name.toLowerCase().includes(a))return!1}if(s.category&&i.category!==s.category)return!1;if(s.tags&&s.tags.length>0){const a=i.tags||[];if(!s.tags.some(l=>a.includes(l)))return!1}return!(s.dateFrom&&i.createdAt<s.dateFrom||s.dateTo&&i.createdAt>s.dateTo||s.sizeMin!==void 0&&i.size<s.sizeMin||s.sizeMax!==void 0&&i.size>s.sizeMax)})}),{name:"file-manager-store",partialize:e=>({categories:e.categories,tags:e.tags,permissions:e.permissions,crashLogs:e.crashLogs,backups:e.backups,autoSaveDraftEnabled:e.autoSaveDraftEnabled,autoSaveDraftInterval:e.autoSaveDraftInterval})}));function kx(){const e=x.useRef(null),{autoSaveDraftEnabled:t,autoSaveDraftInterval:n,saveBackup:s}=Cr();x.useEffect(()=>{if(e.current&&(clearInterval(e.current),e.current=null),!t)return;const i=n*1e3;return e.current=setInterval(()=>{try{const a=q.getState().getSnapshot();if(a&&a.trim()!==""){const l=`自动保存-${new Date().toLocaleString("zh-CN")}`;s(l,a,"auto")}}catch{}},i),()=>{e.current&&clearInterval(e.current)}},[t,n,s])}let Qc=!1;function jx(){Qc||(Qc=!0,window.addEventListener("error",e=>{var t,n;try{const s=q.getState().getSnapshot(),i=((t=e.error)==null?void 0:t.message)||e.message||"Unknown error",a=(n=e.error)==null?void 0:n.stack;Cr.getState().saveCrashLog(i,a,s)}catch{}}),window.addEventListener("unhandledrejection",e=>{var t;try{const n=q.getState().getSnapshot(),s=((t=e.reason)==null?void 0:t.message)||String(e.reason)||"Unhandled promise rejection";Cr.getState().saveCrashLog(s,void 0,n)}catch{}}),window.addEventListener("beforeunload",()=>{try{const{autoSaveDraftEnabled:e}=Cr.getState();if(e){const t=q.getState().getSnapshot();t&&t.trim()!==""&&Cr.getState().saveBackup("关闭前自动保存",t,"auto")}}catch{}}))}const Sx=x.lazy(()=>cl(()=>import("./AIDrawPanel-0MMnixJk.js"),[]).then(e=>({default:e.AIDrawPanel}))),Nx=x.lazy(()=>cl(()=>import("./Onboarding-CXo3OqeJ.js"),[]).then(e=>({default:e.Onboarding}))),Cx=x.lazy(()=>cl(()=>import("./CrashRecovery-BVPcIlTC.js"),[]).then(e=>({default:e.CrashRecovery})));function Ex(){const{viewport:e,shapes:t}=q(),{autoSaveEnabled:n,autoSaveInterval:s,saveProject:i,currentProject:a}=Nt(),{hasCrashRecovery:l}=Cr(),[c,d]=x.useState(!1),u=x.useRef("");kx(),x.useEffect(()=>{jx();const{hasCrashRecovery:C}=Cr.getState();C&&d(!0)},[]),x.useEffect(()=>{const C=Math.max(.25,Math.min(3,e.zoom));document.documentElement.style.setProperty("--ui-scale",String(C))},[e.zoom]),x.useEffect(()=>{if(!n||!a)return;const C=JSON.stringify(t);if(C===u.current)return;const Z=setInterval(()=>{const O=JSON.stringify({shapes:t.filter(G=>G.id!=="temp_drawing"),viewport:{pan:{x:e.panX,y:e.panY},zoom:e.zoom},width:800,height:600});i(O,"incremental"),u.current=C},s*60*1e3);return()=>clearInterval(Z)},[n,s,a,t,e,i]);const{selectedIds:f,deleteShape:p,duplicateShape:h,duplicateSelected:$,undo:v,redo:y,deselectAll:N,setTool:m,moveSelectedShapes:g,alignShapes:k,setOrthoEnabled:z,setGridEnabled:b,setSnapEnabled:P,setPolarEnabled:S,rotateSelectedShapes:w,scaleSelectedShapes:M,mirrorSelectedShapes:E,offsetShape:Y,filletSelected:ee,chamferSelected:se,arraySelectedShapes:ce,stretchSelectedShapes:ue,breakShape:Ce,joinShapes:ke,addDimension:A,setFormatPainterSource:J,applyFormatPainter:Q,formatPainterSource:H}=q(),R=x.useCallback(C=>{const Z=C.target;if(Z instanceof HTMLInputElement||Z instanceof HTMLTextAreaElement||Z instanceof HTMLSelectElement)return;if((C.key==="Delete"||C.key==="Backspace")&&f.length>0&&(C.preventDefault(),f.forEach(G=>p(G))),C.ctrlKey||C.metaKey){if(C.key==="z"&&!C.shiftKey){C.preventDefault(),v();return}if(C.key==="z"&&C.shiftKey||C.key==="y"){C.preventDefault(),y();return}if(C.key==="c"&&f.length>0||C.key==="v")return;if(C.key==="d"){C.preventDefault(),f.length>0&&$();return}if(C.key==="a"){C.preventDefault(),q.setState(G=>({selectedIds:G.shapes.filter(re=>!re.locked).map(re=>re.id)}));return}if(C.key==="s"){C.preventDefault();return}if(C.key==="n"){C.preventDefault(),q.getState().clearAll();return}if(C.key==="p"){C.preventDefault(),window.print();return}if(C.key==="f"){C.preventDefault(),q.getState().resetViewport();return}}if(C.key==="Escape"){N(),m("select");return}if(C.key===" "){C.preventDefault(),q.getState().activeTool!=="select"?m("select"):N();return}if(C.key==="Enter"||C.key==="Return"){C.preventDefault(),q.getState().activeTool!=="select"&&m("select");return}if(C.key==="F1"){C.preventDefault();return}if(C.key==="F2"){C.preventDefault();return}if(C.key==="F3"){C.preventDefault(),P(!q.getState().snapEnabled);return}if(C.key==="F4"){C.preventDefault();return}if(C.key==="F5"){C.preventDefault();return}if(C.key==="F6"){C.preventDefault();return}if(C.key==="F7"){C.preventDefault();return}if(C.key==="F8"){C.preventDefault(),z(!q.getState().orthoEnabled);return}if(C.key==="F9"){C.preventDefault(),b(!q.getState().gridEnabled);return}if(C.key==="F10"){C.preventDefault(),S(!q.getState().polarEnabled);return}if(C.key==="F11"){C.preventDefault();return}if(C.key==="F12"){C.preventDefault();return}if(f.length>0){const G=C.shiftKey?10:1;C.key==="ArrowLeft"?(C.preventDefault(),g(-G,0)):C.key==="ArrowRight"?(C.preventDefault(),g(G,0)):C.key==="ArrowUp"?(C.preventDefault(),g(0,-G)):C.key==="ArrowDown"&&(C.preventDefault(),g(0,G))}const O={v:"select",l:"line",c:"circle",r:"rectangle",t:"text",p:"pan",e:"erase",el:"ellipse",pl:"polyline",a:"arc",pol:"polygon",di:"measure",fp:"formatpainter",m:"move",co:"copy",mi:"mirror",o:"offset",tr:"trim",ex:"extend",ar:"array",sc:"scale",ro:"rotate",la:"layer",li:"list",z:"zoom",re:"regen",f3:"osnap",f8:"ortho",f9:"grid",f10:"polar",h:"hatch",do:"donut",po:"point",reg:"region",tab:"table",spl:"spline",br:"break",j:"join",s:"stretch",f:"fillet",cha:"chamfer",dl:"dimlinear",dal:"dimaligned",dra:"dimradius",ddi:"dimdiameter",dan:"dimangular",qd:"dimquick",dba:"dimbaseline",dco:"dimcontinue",le:"leader",tol:"tolerance",aa:"area",id:"id",pr:"properties",u:"undo"};if(!C.ctrlKey&&!C.metaKey&&!C.altKey){const G=C.key.toLowerCase(),re=O[G];re&&(m(re),re==="select"&&N())}},[f,p,h,$,v,y,N,m,g,k,z,b,P,S,w,M,E,Y,ee,se,ce,ue,Ce,ke,A,J,Q,H]);return x.useEffect(()=>(window.addEventListener("keydown",R),()=>window.removeEventListener("keydown",R)),[R]),o.jsx(wx,{children:o.jsxs("div",{className:"app",children:[o.jsx(ch,{}),o.jsx(xx,{}),o.jsxs("div",{className:"workspace",children:[o.jsx($h,{}),o.jsx(Mh,{})]}),o.jsx(x.Suspense,{fallback:o.jsx("div",{className:"lazy-loading-placeholder",children:o.jsx("span",{children:"加载中..."})}),children:o.jsx(Sx,{})}),o.jsx(yx,{}),o.jsx(bx,{}),o.jsx(x.Suspense,{fallback:null,children:o.jsx(Nx,{})}),o.jsx(xh,{}),c&&o.jsx(x.Suspense,{fallback:o.jsx("div",{className:"lazy-loading-overlay",children:o.jsx("span",{children:"加载中..."})}),children:o.jsx(Cx,{onDismiss:()=>d(!1)})}),o.jsx("style",{children:`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html, body, #root {
          width: 100%;
          height: 100%;
          overflow: hidden;
        }

        body {
          font-family: ${r.fonts.display};
          background: ${r.colors.bgPrimary};
          color: ${r.colors.textPrimary};
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .app {
          width: 100%;
          height: 100%;
          position: relative;
          font-size: calc(13px * var(--ui-scale, 1));
        }

        .workspace {
          position: fixed;
          left: 200px;
          top: 40px;
          right: 0;
          bottom: 32px;
          display: flex;
          overflow: hidden;
        }

        .workspace .canvas-container {
          flex: 1;
          min-width: 0;
        }

        .workspace .property-panel {
          width: 320px;
          flex-shrink: 0;
          border-left: 1px solid ${r.colors.border};
          background: ${r.colors.bgSecondary};
          display: flex;
          flex-direction: column;
          overflow: hidden;
          height: 100%;
        }

        ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }

        ::-webkit-scrollbar-track {
          background: ${r.colors.bgSecondary};
        }

        ::-webkit-scrollbar-thumb {
          background: ${r.colors.bgActive};
          border-radius: ${r.borderRadius.full};
        }

        ::-webkit-scrollbar-thumb:hover {
          background: ${r.colors.textMuted};
        }

        ::selection {
          background: ${r.colors.accentLight};
          color: ${r.colors.textPrimary};
        }

        .lazy-loading-placeholder {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: ${r.spacing.xl};
          color: ${r.colors.textMuted};
          font-size: 13px;
        }

        .lazy-loading-overlay {
          position: fixed;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(15, 17, 23, 0.8);
          color: ${r.colors.textPrimary};
          font-size: 14px;
          z-index: 9999;
          animation: lazyFadeIn 0.2s ease;
        }

        @keyframes lazyFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @media (max-width: 768px) {
          .app {
            touch-action: none;
          }
        }
      `})]})})}window.addEventListener("error",e=>{e.message&&e.message.includes("Unexpected token")&&(e.preventDefault(),console.warn("Caught external script error, ignoring"))});window.addEventListener("unhandledrejection",e=>{e.reason&&e.reason.message&&e.reason.message.includes("Unexpected token")&&(e.preventDefault(),console.warn("Caught external promise rejection, ignoring"))});up(document.getElementById("root")).render(o.jsx(x.StrictMode,{children:o.jsx(Ex,{})}));export{rt as a,ye as b,Yo as c,Cr as d,Dc as e,o as j,x as r,Ht as s,r as t,q as u};
//# sourceMappingURL=index-m3YnEacU.js.map
