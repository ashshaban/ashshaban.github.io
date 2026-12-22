import{r as t1,a as we,L as a1,M as i1,S as r1,R as Cy,C as l1,b as s1,X as o1,c as c1,U as jy,A as wf,d as Tf,T as Dy,e as Es,B as ws,f as bl,g as My,h as zy,i as Ry,j as Oy,k as ky,l as Nf,W as Ly,G as Cf,E as Uy,F as By,m as Ts,n as Iy,o as jf,p as u1,q as d1,s as f1,t as h1,u as ca,P as m1,v as g1,w as p1,x as Hy,y as Gy,z as y1,N as v1,D as lc,H as b1,I as Zp,J as x1,Y as _1,K as S1}from"./icons-vendor-BN67fL5L.js";import{r as qy}from"./react-vendor-BuVjQU2f.js";import{g as Yn,L as A1}from"./motion-vendor-CXk8qaZI.js";(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const f of document.querySelectorAll('link[rel="modulepreload"]'))c(f);new MutationObserver(f=>{for(const m of f)if(m.type==="childList")for(const v of m.addedNodes)v.tagName==="LINK"&&v.rel==="modulepreload"&&c(v)}).observe(document,{childList:!0,subtree:!0});function u(f){const m={};return f.integrity&&(m.integrity=f.integrity),f.referrerPolicy&&(m.referrerPolicy=f.referrerPolicy),f.crossOrigin==="use-credentials"?m.credentials="include":f.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function c(f){if(f.ep)return;f.ep=!0;const m=u(f);fetch(f.href,m)}})();var rf={exports:{}},gs={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wp;function E1(){if(Wp)return gs;Wp=1;var d=Symbol.for("react.transitional.element"),s=Symbol.for("react.fragment");function u(c,f,m){var v=null;if(m!==void 0&&(v=""+m),f.key!==void 0&&(v=""+f.key),"key"in f){m={};for(var y in f)y!=="key"&&(m[y]=f[y])}else m=f;return f=m.ref,{$$typeof:d,type:c,key:v,ref:f!==void 0?f:null,props:m}}return gs.Fragment=s,gs.jsx=u,gs.jsxs=u,gs}var Kp;function w1(){return Kp||(Kp=1,rf.exports=E1()),rf.exports}var l=w1(),lf={exports:{}},ps={},sf={exports:{}},of={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jp;function T1(){return Jp||(Jp=1,(function(d){function s(L,H){var P=L.length;L.push(H);e:for(;0<P;){var re=P-1>>>1,x=L[re];if(0<f(x,H))L[re]=H,L[P]=x,P=re;else break e}}function u(L){return L.length===0?null:L[0]}function c(L){if(L.length===0)return null;var H=L[0],P=L.pop();if(P!==H){L[0]=P;e:for(var re=0,x=L.length,qe=x>>>1;re<qe;){var vt=2*(re+1)-1,bt=L[vt],tn=vt+1,nt=L[tn];if(0>f(bt,P))tn<x&&0>f(nt,bt)?(L[re]=nt,L[tn]=P,re=tn):(L[re]=bt,L[vt]=P,re=vt);else if(tn<x&&0>f(nt,P))L[re]=nt,L[tn]=P,re=tn;else break e}}return H}function f(L,H){var P=L.sortIndex-H.sortIndex;return P!==0?P:L.id-H.id}if(d.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var m=performance;d.unstable_now=function(){return m.now()}}else{var v=Date,y=v.now();d.unstable_now=function(){return v.now()-y}}var R=[],k=[],A=1,j=null,D=3,E=!1,I=!1,Z=!1,W=!1,Se=typeof setTimeout=="function"?setTimeout:null,Ne=typeof clearTimeout=="function"?clearTimeout:null,ee=typeof setImmediate<"u"?setImmediate:null;function V(L){for(var H=u(k);H!==null;){if(H.callback===null)c(k);else if(H.startTime<=L)c(k),H.sortIndex=H.expirationTime,s(R,H);else break;H=u(k)}}function Ke(L){if(Z=!1,V(L),!I)if(u(R)!==null)I=!0,ue||(ue=!0,J());else{var H=u(k);H!==null&&ze(Ke,H.startTime-L)}}var ue=!1,U=-1,cn=5,un=-1;function Q(){return W?!0:!(d.unstable_now()-un<cn)}function Ue(){if(W=!1,ue){var L=d.unstable_now();un=L;var H=!0;try{e:{I=!1,Z&&(Z=!1,Ne(U),U=-1),E=!0;var P=D;try{n:{for(V(L),j=u(R);j!==null&&!(j.expirationTime>L&&Q());){var re=j.callback;if(typeof re=="function"){j.callback=null,D=j.priorityLevel;var x=re(j.expirationTime<=L);if(L=d.unstable_now(),typeof x=="function"){j.callback=x,V(L),H=!0;break n}j===u(R)&&c(R),V(L)}else c(R);j=u(R)}if(j!==null)H=!0;else{var qe=u(k);qe!==null&&ze(Ke,qe.startTime-L),H=!1}}break e}finally{j=null,D=P,E=!1}H=void 0}}finally{H?J():ue=!1}}}var J;if(typeof ee=="function")J=function(){ee(Ue)};else if(typeof MessageChannel<"u"){var et=new MessageChannel,nn=et.port2;et.port1.onmessage=Ue,J=function(){nn.postMessage(null)}}else J=function(){Se(Ue,0)};function ze(L,H){U=Se(function(){L(d.unstable_now())},H)}d.unstable_IdlePriority=5,d.unstable_ImmediatePriority=1,d.unstable_LowPriority=4,d.unstable_NormalPriority=3,d.unstable_Profiling=null,d.unstable_UserBlockingPriority=2,d.unstable_cancelCallback=function(L){L.callback=null},d.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):cn=0<L?Math.floor(1e3/L):5},d.unstable_getCurrentPriorityLevel=function(){return D},d.unstable_next=function(L){switch(D){case 1:case 2:case 3:var H=3;break;default:H=D}var P=D;D=H;try{return L()}finally{D=P}},d.unstable_requestPaint=function(){W=!0},d.unstable_runWithPriority=function(L,H){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var P=D;D=L;try{return H()}finally{D=P}},d.unstable_scheduleCallback=function(L,H,P){var re=d.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?re+P:re):P=re,L){case 1:var x=-1;break;case 2:x=250;break;case 5:x=1073741823;break;case 4:x=1e4;break;default:x=5e3}return x=P+x,L={id:A++,callback:H,priorityLevel:L,startTime:P,expirationTime:x,sortIndex:-1},P>re?(L.sortIndex=P,s(k,L),u(R)===null&&L===u(k)&&(Z?(Ne(U),U=-1):Z=!0,ze(Ke,P-re))):(L.sortIndex=x,s(R,L),I||E||(I=!0,ue||(ue=!0,J()))),L},d.unstable_shouldYield=Q,d.unstable_wrapCallback=function(L){var H=D;return function(){var P=D;D=H;try{return L.apply(this,arguments)}finally{D=P}}}})(of)),of}var $p;function N1(){return $p||($p=1,sf.exports=T1()),sf.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ey;function C1(){if(ey)return ps;ey=1;var d=N1(),s=t1(),u=qy();function c(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function m(e){for(var n=e,t=n;t&&!t.alternate;)n=t,(n.flags&4098)!==0&&(e=n.return),t=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function v(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function y(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function R(e){if(m(e)!==e)throw Error(c(188))}function k(e){var n=e.alternate;if(!n){if(n=m(e),n===null)throw Error(c(188));return n!==e?null:e}for(var t=e,a=n;;){var i=t.return;if(i===null)break;var r=i.alternate;if(r===null){if(a=i.return,a!==null){t=a;continue}break}if(i.child===r.child){for(r=i.child;r;){if(r===t)return R(i),e;if(r===a)return R(i),n;r=r.sibling}throw Error(c(188))}if(t.return!==a.return)t=i,a=r;else{for(var o=!1,h=i.child;h;){if(h===t){o=!0,t=i,a=r;break}if(h===a){o=!0,a=i,t=r;break}h=h.sibling}if(!o){for(h=r.child;h;){if(h===t){o=!0,t=r,a=i;break}if(h===a){o=!0,a=r,t=i;break}h=h.sibling}if(!o)throw Error(c(189))}}if(t.alternate!==a)throw Error(c(190))}if(t.tag!==3)throw Error(c(188));return t.stateNode.current===t?e:n}function A(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=A(e),n!==null)return n;e=e.sibling}return null}function j(e,n,t,a,i,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,a,i,r)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&j(e.child,n,t,a,i,r))return!0;e=e.sibling}return!1}function D(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function E(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function I(e){var n=[null,null],t=D(e);return t===null||Z(n,e,t.child,{foundSelf:!1}),n}function Z(e,n,t,a){for(;t!==null;){if(t===n)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&Z(e,n,t.child,a))return!0;t=t.sibling}return!1}function W(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(c(559))}}var Se=null,Ne=null;function ee(e,n,t){return e===t?!0:e===n?(Se=e,!0):!1}function V(e,n,t){return e===t?(Ne=e,!1):e===n?(Ne!==null&&(Se=e),!0):!1}function Ke(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ue(e,n,t){for(var a=0,i=e;i;i=t(i))a++;i=0;for(var r=n;r;r=t(r))i++;for(;0<a-i;)e=t(e),a--;for(;0<i-a;)n=t(n),i--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=t(e),n=t(n)}return null}var U=Object.assign,cn=Symbol.for("react.element"),un=Symbol.for("react.transitional.element"),Q=Symbol.for("react.portal"),Ue=Symbol.for("react.fragment"),J=Symbol.for("react.strict_mode"),et=Symbol.for("react.profiler"),nn=Symbol.for("react.consumer"),ze=Symbol.for("react.context"),L=Symbol.for("react.forward_ref"),H=Symbol.for("react.suspense"),P=Symbol.for("react.suspense_list"),re=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),qe=Symbol.for("react.activity"),vt=Symbol.for("react.legacy_hidden"),bt=Symbol.for("react.memo_cache_sentinel"),tn=Symbol.for("react.view_transition"),nt=Symbol.for("react.recoverable"),Mn=Symbol.iterator;function Ye(e){return e===null||typeof e!="object"?null:(e=Mn&&e[Mn]||e["@@iterator"],typeof e=="function"?e:null)}var Xn=Symbol.for("react.client.reference");function xn(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Xn?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ue:return"Fragment";case et:return"Profiler";case J:return"StrictMode";case H:return"Suspense";case P:return"SuspenseList";case qe:return"Activity";case tn:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Q:return"Portal";case ze:return e.displayName||"Context";case nn:return(e._context.displayName||"Context")+".Consumer";case L:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case re:return n=e.displayName||null,n!==null?n:xn(e.type)||"Memo";case x:n=e._payload,e=e._init;try{return xn(e(n))}catch{}}return null}var xt=Array.isArray,q=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ie=u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,de={pending:!1,data:null,method:null,action:null},Je=[],pn=-1;function an(e){return{current:e}}function C(e){0>pn||(e.current=Je[pn],Je[pn]=null,pn--)}function fe(e,n){pn++,Je[pn]=e.current,e.current=n}var _n=an(null),_t=an(null),je=an(null),St=an(null);function Ot(e,n){switch(fe(je,n),fe(_t,e),fe(_n,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?ip(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=ip(n),e=rp(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}C(_n),fe(_n,e)}function At(){C(_n),C(_t),C(je)}function dn(e){var n=e.memoizedState;n!==null&&(cl._currentValue=n.memoizedState,fe(St,e)),n=_n.current;var t=rp(n,e.type);n!==t&&(fe(_t,e),fe(_n,t))}function kt(e){_t.current===e&&(C(_n),C(_t)),St.current===e&&(C(St),cl._currentValue=de)}var $e,Et;function yn(e){if($e===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);$e=n&&n[1]||"",Et=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+$e+e+Et}var Lt=!1;function Ha(e,n){if(!e||Lt)return"";Lt=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var z=function(){throw Error()};if(Object.defineProperty(z.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(z,[])}catch(B){var b=B}Reflect.construct(e,[],z)}else{try{z.call()}catch(B){b=B}z=!1;try{var T=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),z=!0,new e}finally{z&&(T!==void 0?Object.defineProperty(e.prototype,"props",T):delete e.prototype.props)}}}else{try{throw Error()}catch(B){b=B}(z=e())&&typeof z.catch=="function"&&z.catch(function(){})}}catch(B){if(B&&b&&typeof B.stack=="string")return[B.stack,b.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=a.DetermineComponentFrameRoot(),o=r[0],h=r[1];if(o&&h){var g=o.split(`
`),S=h.split(`
`);for(i=a=0;a<g.length&&!g[a].includes("DetermineComponentFrameRoot");)a++;for(;i<S.length&&!S[i].includes("DetermineComponentFrameRoot");)i++;if(a===g.length||i===S.length)for(a=g.length-1,i=S.length-1;1<=a&&0<=i&&g[a]!==S[i];)i--;for(;1<=a&&0<=i;a--,i--)if(g[a]!==S[i]){if(a!==1||i!==1)do if(a--,i--,0>i||g[a]!==S[i]){var N=`
`+g[a].replace(" at new "," at ");return e.displayName&&N.includes("<anonymous>")&&(N=N.replace("<anonymous>",e.displayName)),N}while(1<=a&&0<=i);break}}}finally{Lt=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?yn(t):""}function fn(e,n){switch(e.tag){case 26:case 27:case 5:return yn(e.type);case 16:return yn("Lazy");case 13:return e.child!==n&&n!==null?yn("Suspense Fallback"):yn("Suspense");case 19:return yn("SuspenseList");case 0:case 15:return Ha(e.type,!1);case 11:return Ha(e.type.render,!1);case 1:return Ha(e.type,!0);case 31:return yn("Activity");case 30:return yn("ViewTransition");default:return""}}function Yi(e){try{var n="",t=null;do n+=fn(e,t),t=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Ut=Object.prototype.hasOwnProperty,xa=d.unstable_scheduleCallback,_a=d.unstable_cancelCallback,Sa=d.unstable_shouldYield,Ga=d.unstable_requestPaint,ne=d.unstable_now,qa=d.unstable_getCurrentPriorityLevel,wt=d.unstable_ImmediatePriority,Tt=d.unstable_UserBlockingPriority,tt=d.unstable_NormalPriority,Ya=d.unstable_LowPriority,Va=d.unstable_IdlePriority,da=d.log,Vi=d.unstable_setDisableYieldValue,ae=null,F=null;function he(e){if(typeof da=="function"&&Vi(e),F&&typeof F.setStrictMode=="function")try{F.setStrictMode(ae,e)}catch{}}var O=Math.clz32?Math.clz32:se,le=Math.log,$=Math.LN2;function se(e){return e>>>=0,e===0?32:31-(le(e)/$|0)|0}var sn=256,me=262144,Pe=4194304;function rn(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Xe(e,n,t){var a=e.pendingLanes;if(a===0)return 0;var i=0,r=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var h=a&134217727;return h!==0?(a=h&~r,a!==0?i=rn(a):(o&=h,o!==0?i=rn(o):t||(t=h&~e,t!==0&&(i=rn(t))))):(h=a&~r,h!==0?i=rn(h):o!==0?i=rn(o):t||(t=a&~e,t!==0&&(i=rn(t)))),i===0?0:n!==0&&n!==i&&(n&r)===0&&(r=i&-i,t=n&-n,r>=t||r===32&&(t&4194048)!==0)?n:i}function Re(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Oe(e,n){(n&8)!==0&&(n|=n&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=n;0<t;){var a=31-O(t),i=1<<a;n|=e[a],t&=~i}return n}function Bt(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Fe(){var e=Pe;return Pe<<=1,(Pe&62914560)===0&&(Pe=4194304),e}function Qn(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function at(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function zn(e,n,t,a,i,r){var o=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var h=e.entanglements,g=e.expirationTimes,S=e.hiddenUpdates;for(t=o&~t;0<t;){var N=31-O(t),z=1<<N;h[N]=0,g[N]=-1;var b=S[N];if(b!==null)for(S[N]=null,N=0;N<b.length;N++){var T=b[N];T!==null&&(T.lane&=-536870913)}t&=~z}a!==0&&Sn(e,a,0),r!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=r&~(o&~n))}function Sn(e,n,t){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-O(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|t&261930}function Rn(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-O(t),i=1<<a;i&n|e[a]&n&&(e[a]|=n),t&=~i}}function Aa(e,n){var t=n&-n;return t=(t&42)!==0?1:oi(t),(t&(e.suspendedLanes|n))!==0?0:t}function oi(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function An(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function hn(){var e=ie.p;return e!==0?e:(e=window.event,e===void 0?32:qp(e.type))}function It(e,n){var t=ie.p;try{return ie.p=e,n()}finally{ie.p=t}}var Ht=Math.random().toString(36).slice(2),En="__reactFiber$"+Ht,wn="__reactProps$"+Ht,Pn="__reactContainer$"+Ht,ci="__reactEvents$"+Ht,Ar="__reactListeners$"+Ht,Ea="__reactHandles$"+Ht,Bf="__reactResources$"+Ht,wl="__reactMarker$"+Ht,Us="__reactLoad$"+Ht;function Bs(e){delete e[En],delete e[wn],delete e[Ar],delete e[Ea]}function Xi(e){var n;if(n=e[En])return n;for(var t=e.parentNode;t;){if(n=t[Pn]||t[En]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=Sp(e);e!==null;){if(t=e[En])return t;e=Sp(e)}return n}e=t,t=e.parentNode}return null}function Er(e){if(e=e[En]||e[Pn]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Tl(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(c(33))}function wr(e){var n=e[Bf];return n||(n=e[Bf]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Bn(e){e[wl]=!0}function If(e){e[Us]=void 0}var Hf=new Set,Gf={};function Qi(e,n){Tr(e,n),Tr(e+"Capture",n)}function Tr(e,n){for(Gf[e]=n,e=0;e<n.length;e++)Hf.add(n[e])}var xv=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),qf={},Yf={};function _v(e){return Ut.call(Yf,e)?!0:Ut.call(qf,e)?!1:xv.test(e)?Yf[e]=!0:(qf[e]=!0,!1)}var Ce=!1;function Vf(){var e=Ce;return Ce=!1,e}function Is(e,n,t){if(_v(n))if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,t)}}function Hs(e,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,t)}}function Xa(e,n,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(n,t,a)}}function Gt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Xf(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Sv(e,n,t){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,r=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return i.call(this)},set:function(o){t=""+o,r.call(this,o)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(o){t=""+o},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Oc(e){if(!e._valueTracker){var n=Xf(e)?"checked":"value";e._valueTracker=Sv(e,n,""+e[n])}}function Qf(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=Xf(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}var Av=/[\n"\\]/g;function Jt(e){return e.replace(Av,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function kc(e,n,t,a,i,r,o,h){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),n!=null?o==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Gt(n)):e.value!==""+Gt(n)&&(e.value=""+Gt(n)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),n!=null?o==="number"&&e.value==n?Lc(e,Gt(e.value)):Lc(e,Gt(n)):t!=null?Lc(e,Gt(t)):a!=null&&e.removeAttribute("value"),i==null&&r!=null&&(e.defaultChecked=!!r),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"?e.name=""+Gt(h):e.removeAttribute("name")}function Pf(e,n,t,a,i,r,o,h){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),n!=null||t!=null){if(!(r!=="submit"&&r!=="reset"||n!=null)){Oc(e);return}t=t!=null?""+Gt(t):"",n=n!=null?""+Gt(n):t,h||n===e.value||(e.value=n),e.defaultValue=n}a=a??i,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=h?e.checked:!!a,e.defaultChecked=!!a,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o),Oc(e)}function Lc(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function Nr(e,n,t,a){if(e=e.options,n){n={};for(var i=0;i<t.length;i++)n["$"+t[i]]=!0;for(t=0;t<e.length;t++)i=n.hasOwnProperty("$"+e[t].value),e[t].selected!==i&&(e[t].selected=i),i&&a&&(e[t].defaultSelected=!0)}else{for(t=""+Gt(t),n=null,i=0;i<e.length;i++){if(e[i].value===t){e[i].selected=!0,a&&(e[i].defaultSelected=!0);return}n!==null||e[i].disabled||(n=e[i])}n!==null&&(n.selected=!0)}}function Ff(e,n,t){if(n!=null&&(n=""+Gt(n),n!==e.value&&(e.value=n),t==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=t!=null?""+Gt(t):""}function Zf(e,n,t,a){if(n==null){if(a!=null){if(t!=null)throw Error(c(92));if(xt(a)){if(1<a.length)throw Error(c(93));a=a[0]}t=a}t==null&&(t=""),n=t}t=Gt(n),e.defaultValue=t,a=e.textContent,a===t&&a!==""&&a!==null&&(e.value=a),Oc(e)}function Cr(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Ev=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Wf(e,n,t){var a=n.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,t):typeof t!="number"||t===0||Ev.has(n)?n==="float"?e.cssFloat=t:e[n]=(""+t).trim():e[n]=t+"px"}function Kf(e,n,t){if(n!=null&&typeof n!="object")throw Error(c(62));if(e=e.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Ce=!0);for(var i in n)a=n[i],n.hasOwnProperty(i)&&t[i]!==a&&(Wf(e,i,a),Ce=!0)}else for(var r in n)n.hasOwnProperty(r)&&Wf(e,r,n[r])}function Uc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Tv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Gs(e){return Tv.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function wa(){}var Bc=null;function Ic(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var jr=null,Dr=null;function Jf(e){var n=Er(e);if(n&&(e=n.stateNode)){var t=e[wn]||null;e:switch(e=n.stateNode,n.type){case"input":if(kc(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Jt(""+n)+'"][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var i=a[wn]||null;if(!i)throw Error(c(90));kc(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(n=0;n<t.length;n++)a=t[n],a.form===e.form&&Qf(a)}break e;case"textarea":Ff(e,t.value,t.defaultValue);break e;case"select":n=t.value,n!=null&&Nr(e,!!t.multiple,n,!1)}}}var Hc=!1;function $f(e,n,t){if(Hc)return e(n,t);Hc=!0;try{var a=e(n);return a}finally{if(Hc=!1,(jr!==null||Dr!==null)&&(qo(),jr&&(n=jr,e=Dr,Dr=jr=null,Jf(n),e)))for(n=0;n<e.length;n++)Jf(e[n])}}function Nl(e,n){var t=e.stateNode;if(t===null)return null;var a=t[wn]||null;if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(c(231,n,typeof t));return t}var Qa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Gc=!1;if(Qa)try{var Cl={};Object.defineProperty(Cl,"passive",{get:function(){Gc=!0}}),window.addEventListener("test",Cl,Cl),window.removeEventListener("test",Cl,Cl)}catch{Gc=!1}var ui=null,qc=null,qs=null;function eh(){if(qs)return qs;var e,n=qc,t=n.length,a,i="value"in ui?ui.value:ui.textContent,r=i.length;for(e=0;e<t&&n[e]===i[e];e++);var o=t-e;for(a=1;a<=o&&n[t-a]===i[r-a];a++);return qs=i.slice(e,1<a?1-a:void 0)}function Ys(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Vs(){return!0}function nh(){return!1}function ot(e){function n(t,a,i,r,o){this._reactName=t,this._targetInst=i,this.type=a,this.nativeEvent=r,this.target=o,this.currentTarget=null;for(var h in e)e.hasOwnProperty(h)&&(t=e[h],this[h]=t?t(r):r[h]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Vs:nh,this.isPropagationStopped=nh,this}return U(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Vs)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Vs)},persist:function(){},isPersistent:Vs}),n}var di={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xs=ot(di),jl=U({},di,{view:0,detail:0}),Nv=ot(jl),Yc,Vc,Dl,Qs=U({},jl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Dl&&(Dl&&e.type==="mousemove"?(Yc=e.screenX-Dl.screenX,Vc=e.screenY-Dl.screenY):Vc=Yc=0,Dl=e),Yc)},movementY:function(e){return"movementY"in e?e.movementY:Vc}}),th=ot(Qs),Cv=U({},Qs,{dataTransfer:0}),jv=ot(Cv),Dv=U({},jl,{relatedTarget:0}),Xc=ot(Dv),Mv=U({},di,{animationName:0,elapsedTime:0,pseudoElement:0}),zv=ot(Mv),Rv=U({},di,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Ov=ot(Rv),kv=U({},di,{data:0}),ah=ot(kv),Lv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Uv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Bv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Iv(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Bv[e])?!!n[e]:!1}function Qc(){return Iv}var Hv=U({},jl,{key:function(e){if(e.key){var n=Lv[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Ys(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Uv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qc,charCode:function(e){return e.type==="keypress"?Ys(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ys(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Gv=ot(Hv),qv=U({},Qs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ih=ot(qv),Yv=U({},di,{submitter:0}),Vv=ot(Yv),Xv=U({},jl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qc}),Qv=ot(Xv),Pv=U({},di,{propertyName:0,elapsedTime:0,pseudoElement:0}),Fv=ot(Pv),Zv=U({},Qs,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Wv=ot(Zv),Kv=U({},di,{newState:0,oldState:0,source:0}),Jv=ot(Kv),$v=[9,13,27,32],Pc=Qa&&"CompositionEvent"in window,Ml=null;Qa&&"documentMode"in document&&(Ml=document.documentMode);var eb=Qa&&"TextEvent"in window&&!Ml,rh=Qa&&(!Pc||Ml&&8<Ml&&11>=Ml),lh=" ",sh=!1;function oh(e,n){switch(e){case"keyup":return $v.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ch(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Mr=!1;function nb(e,n){switch(e){case"compositionend":return ch(n);case"keypress":return n.which!==32?null:(sh=!0,lh);case"textInput":return e=n.data,e===lh&&sh?null:e;default:return null}}function tb(e,n){if(Mr)return e==="compositionend"||!Pc&&oh(e,n)?(e=eh(),qs=qc=ui=null,Mr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return rh&&n.locale!=="ko"?null:n.data;default:return null}}var ab={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function uh(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!ab[e.type]:n==="textarea"}function dh(e,n,t,a){jr?Dr?Dr.push(a):Dr=[a]:jr=a,n=Fo(n,"onChange"),0<n.length&&(t=new Xs("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var zl=null,Rl=null;function ib(e){Jg(e,0)}function Ps(e){var n=Tl(e);if(Qf(n))return e}function fh(e,n){if(e==="change")return n}var hh=!1;if(Qa){var Fc;if(Qa){var Zc="oninput"in document;if(!Zc){var mh=document.createElement("div");mh.setAttribute("oninput","return;"),Zc=typeof mh.oninput=="function"}Fc=Zc}else Fc=!1;hh=Fc&&(!document.documentMode||9<document.documentMode)}function gh(){zl&&(zl.detachEvent("onpropertychange",ph),Rl=zl=null)}function ph(e){if(e.propertyName==="value"&&Ps(Rl)){var n=[];dh(n,Rl,e,Ic(e)),$f(ib,n)}}function rb(e,n,t){e==="focusin"?(gh(),zl=n,Rl=t,zl.attachEvent("onpropertychange",ph)):e==="focusout"&&gh()}function lb(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ps(Rl)}function sb(e,n){if(e==="click")return Ps(n)}function ob(e,n){if(e==="input"||e==="change")return Ps(n)}function cb(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var qt=typeof Object.is=="function"?Object.is:cb;function Ol(e,n){if(qt(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var i=t[a];if(!Ut.call(n,i)||!qt(e[i],n[i]))return!1}return!0}function Wc(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function yh(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function vh(e,n){var t=yh(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=yh(t)}}function bh(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?bh(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function xh(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Wc(e.document);n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Wc(e.document)}return n}function Kc(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var ub=Qa&&"documentMode"in document&&11>=document.documentMode,zr=null,Jc=null,kl=null,$c=!1;function _h(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;$c||zr==null||zr!==Wc(a)||(a=zr,"selectionStart"in a&&Kc(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),kl&&Ol(kl,a)||(kl=a,a=Fo(Jc,"onSelect"),0<a.length&&(n=new Xs("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=zr)))}function Pi(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Rr={animationend:Pi("Animation","AnimationEnd"),animationiteration:Pi("Animation","AnimationIteration"),animationstart:Pi("Animation","AnimationStart"),transitionrun:Pi("Transition","TransitionRun"),transitionstart:Pi("Transition","TransitionStart"),transitioncancel:Pi("Transition","TransitionCancel"),transitionend:Pi("Transition","TransitionEnd")},eu={},Sh={};Qa&&(Sh=document.createElement("div").style,"AnimationEvent"in window||(delete Rr.animationend.animation,delete Rr.animationiteration.animation,delete Rr.animationstart.animation),"TransitionEvent"in window||delete Rr.transitionend.transition);function Fi(e){if(eu[e])return eu[e];if(!Rr[e])return e;var n=Rr[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Sh)return eu[e]=n[t];return e}var Ah=Fi("animationend"),Eh=Fi("animationiteration"),wh=Fi("animationstart"),db=Fi("transitionrun"),fb=Fi("transitionstart"),hb=Fi("transitioncancel"),Th=Fi("transitionend"),Nh=new Map,nu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");nu.push("scrollEnd");function fa(e,n){Nh.set(e,n),Qi(n,[e])}var mb=0;function Pa(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=pa.identifierPrefix;var t=mb++;return e="_"+e+"t_"+t.toString(32)+"_",n.autoName=e}function Ch(e){if(e==null||typeof e=="string")return e;var n=null,t=$r;if(t!==null)for(var a=0;a<t.length;a++){var i=e[t[a]];if(i!=null){if(i==="none")return"none";n=n==null?i:n+(" "+i)}}return n??e.default}function Fa(e,n){return e=Ch(e),n=Ch(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Fs=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},$t=[],Or=0,tu=0;function Zs(){for(var e=Or,n=tu=Or=0;n<e;){var t=$t[n];$t[n++]=null;var a=$t[n];$t[n++]=null;var i=$t[n];$t[n++]=null;var r=$t[n];if($t[n++]=null,a!==null&&i!==null){var o=a.pending;o===null?i.next=i:(i.next=o.next,o.next=i),a.pending=i}r!==0&&jh(t,i,r)}}function Ws(e,n,t,a){$t[Or++]=e,$t[Or++]=n,$t[Or++]=t,$t[Or++]=a,tu|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function au(e,n,t,a){return Ws(e,n,t,a),Ks(e)}function Zi(e,n){return Ws(e,null,null,n),Ks(e)}function jh(e,n,t){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t);for(var i=!1,r=e.return;r!==null;)r.childLanes|=t,a=r.alternate,a!==null&&(a.childLanes|=t),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(i=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,i&&n!==null&&(i=31-O(t),e=r.hiddenUpdates,a=e[i],a===null?e[i]=[n]:a.push(n),n.lane=t|536870912),r):null}function Ks(e){if(50<as)throw as=0,Go=null,Error(c(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var kr={};function gb(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Nt(e,n,t,a){return new gb(e,n,t,a)}function iu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Za(e,n){var t=e.alternate;return t===null?(t=Nt(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function Dh(e,n){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Js(e,n,t,a,i,r){var o=0;if(a=e,typeof a=="function")iu(a)&&(o=1);else if(typeof a=="string")o=Y0(e,t,_n.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case qe:return e=Nt(31,t,n,i),e.elementType=qe,e.lanes=r,e;case Ue:return Wi(t.children,i,r,n);case J:o=8,i|=24;break;case et:return e=Nt(12,t,n,i|2),e.elementType=et,e.lanes=r,e;case H:return e=Nt(13,t,n,i),e.elementType=H,e.lanes=r,e;case P:return e=Nt(19,t,n,i),e.elementType=P,e.lanes=r,e;case vt:case tn:return e=i|32,e=Nt(30,t,n,e),e.elementType=tn,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case ze:o=10;break e;case nn:o=9;break e;case L:o=11;break e;case re:o=14;break e;case x:o=16,a=null;break e}o=29,t=Error(c(130,e===null?"null":typeof e,"")),a=null}return n=Nt(o,t,n,i),n.elementType=e,n.type=a,n.lanes=r,n}function Wi(e,n,t,a){return e=Nt(7,e,a,n),e.lanes=t,e}function ru(e,n,t){return e=Nt(6,e,null,n),e.lanes=t,e}function Mh(e){var n=Nt(18,null,null,0);return n.stateNode=e,n}function lu(e,n,t){return n=Nt(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var zh=new WeakMap;function ea(e,n){if(typeof e=="object"&&e!==null){var t=zh.get(e);return t!==void 0?t:(n={value:e,source:n,stack:Yi(n)},zh.set(e,n),n)}return{value:e,source:n,stack:Yi(n)}}var Lr=[],Ur=0,$s=null,Ll=0,na=[],ta=0,fi=null,Ta=1,Na="";function Wa(e,n){Lr[Ur++]=Ll,Lr[Ur++]=$s,$s=e,Ll=n}function Rh(e,n,t){na[ta++]=Ta,na[ta++]=Na,na[ta++]=fi,fi=e;var a=Ta;e=Na;var i=32-O(a)-1;a&=~(1<<i),t+=1;var r=32-O(n)+i;if(30<r){var o=i-i%5;r=(a&(1<<o)-1).toString(32),a>>=o,i-=o,Ta=1<<32-O(n)+i|t<<i|a,Na=r+e}else Ta=1<<r|t<<i|a,Na=e}function eo(e){e.return!==null&&(Wa(e,1),Rh(e,1,0))}function su(e){for(;e===$s;)$s=Lr[--Ur],Lr[Ur]=null,Ll=Lr[--Ur],Lr[Ur]=null;for(;e===fi;)fi=na[--ta],na[ta]=null,Na=na[--ta],na[ta]=null,Ta=na[--ta],na[ta]=null}function Oh(e,n){na[ta++]=Ta,na[ta++]=Na,na[ta++]=fi,Ta=n.id,Na=n.overflow,fi=e}var In=null,Ze=null,pe=!1,hi=null,aa=!1,ou=Error(c(519));function mi(e){var n=Error(c(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ul(ea(n,e)),ou}function kh(e){var n=e.stateNode,t=e.type,a=e.memoizedProps;switch(n[En]=e,n[wn]=a,t){case"dialog":_e("cancel",n),_e("close",n);break;case"iframe":case"object":case"embed":_e("load",n);break;case"video":case"audio":for(t=0;t<rs.length;t++)_e(rs[t],n);break;case"source":_e("error",n);break;case"img":case"image":case"link":_e("error",n),_e("load",n);break;case"details":_e("toggle",n);break;case"input":_e("invalid",n),Pf(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":_e("invalid",n);break;case"textarea":_e("invalid",n),Zf(n,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||n.textContent===""+t||a.suppressHydrationWarning===!0||tp(n.textContent,t)?(a.popover!=null&&(_e("beforetoggle",n),_e("toggle",n)),a.onScroll!=null&&_e("scroll",n),a.onScrollEnd!=null&&_e("scrollend",n),a.onClick!=null&&(n.onclick=wa),n=!0):n=!1,n||mi(e,!0)}function no(e){for(In=e.return;In;)switch(In.tag){case 5:case 31:case 13:aa=!1;return;case 27:case 3:aa=!0;return;default:In=In.return}}function Br(e){if(e!==In)return!1;if(!pe)return no(e),pe=!0,!1;var n=e.tag,t;if((t=n!==3&&n!==27)&&((t=n===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||Bd(e.type,e.memoizedProps)),t=!t),t&&Ze&&mi(e),no(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));Ze=_p(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));Ze=_p(e)}else n===27?(n=Ze,Di(e.type)?(e=Pd,Pd=null,Ze=e):Ze=n):Ze=In?ra(e.stateNode.nextSibling):null;return!0}function Ki(){Ze=In=null,pe=!1}function cu(){var e=hi;return e!==null&&(Dt===null?Dt=e:Dt.push.apply(Dt,e),hi=null),e}function Ul(e){hi===null?hi=[e]:hi.push(e)}var uu=an(null),Ji=null,Ka=null;function gi(e,n,t){fe(uu,n._currentValue),n._currentValue=t}function Ja(e){e._currentValue=uu.current,C(uu)}function to(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function du(e,n,t,a){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var r=i.dependencies;if(r!==null){var o=i.child;r=r.firstContext;e:for(;r!==null;){var h=r;r=i;for(var g=0;g<n.length;g++)if(h.context===n[g]){r.lanes|=t,h=r.alternate,h!==null&&(h.lanes|=t),to(r.return,t,e),a||(o=null);break e}r=h.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(c(341));o.lanes|=t,r=o.alternate,r!==null&&(r.lanes|=t),to(o,t,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=t,o=i.alternate,o!==null&&(o.lanes|=t),to(i.return,t,e),o=i.child,o=o!==null?o.sibling:null):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function $i(e,n,t,a){e=null;for(var i=n,r=!1;i!==null;){if(!r){if((i.flags&524288)!==0)r=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(c(387));if(o=o.memoizedProps,o!==null){var h=i.type;qt(i.pendingProps.value,o.value)||(e!==null?e.push(h):e=[h])}}else if(i===St.current){if(o=i.alternate,o===null)throw Error(c(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(cl):e=[cl])}i=i.return}return e!==null&&du(n,e,t,a),n.flags|=262144,e!==null}function ao(e){for(e=e.firstContext;e!==null;){if(!qt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function er(e){Ji=e,Ka=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Fn(e){return Lh(Ji,e)}function io(e,n){return Ji===null&&er(e),Lh(e,n)}function Lh(e,n){var t=n._currentValue;if(n={context:n,memoizedValue:t,next:null},Ka===null){if(e===null)throw Error(c(308));Ka=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Ka=Ka.next=n;return t}var pb=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(t,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(t){return t()})}},yb=d.unstable_scheduleCallback,vb=d.unstable_NormalPriority,Tn={$$typeof:ze,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function fu(){return{controller:new pb,data:new Map,refCount:0}}function Bl(e){e.refCount--,e.refCount===0&&yb(vb,function(){e.controller.abort()})}function Uh(e,n){if((e.pendingLanes&4194048)!==0){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];t.indexOf(a)===-1&&t.push(a)}}}var Il=null;function bb(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Hl=null,hu=0,nr=0,Ir=null;function xb(e,n){if(Hl===null){var t=Hl=[];hu=0,nr=jd(),Ir={status:"pending",value:void 0,then:function(a){t.push(a)}}}return hu++,n.then(Bh,Bh),n}function Bh(){if(--hu===0&&(Il=null,Hl!==null)){Ir!==null&&(Ir.status="fulfilled");var e=Hl;Hl=null,nr=0,Ir=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function _b(e,n){var t=[],a={status:"pending",value:null,reason:null,then:function(i){t.push(i)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var i=0;i<t.length;i++)(0,t[i])(n)},function(i){for(a.status="rejected",a.reason=i,i=0;i<t.length;i++)(0,t[i])(void 0)}),a}var Ih=q.S;q.S=function(e,n){if(Mg=ne(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&xb(e,n),Il!==null)for(var t=al;t!==null;)Uh(t,Il),t=t.next;if(t=e.types,t!==null){for(var a=al;a!==null;)Uh(a,t),a=a.next;if(nr!==0){a=Il,a===null&&(a=Il=[]);for(var i=0;i<t.length;i++){var r=t[i];a.indexOf(r)===-1&&a.push(r)}}}Ih!==null&&Ih(e,n)};var tr=an(null);function mu(){var e=tr.current;return e!==null?e:Qe.pooledCache}function ro(e,n){n===null?fe(tr,tr.current):fe(tr,n.pool)}function Hh(){var e=mu();return e===null?null:{parent:Tn._currentValue,pool:e}}var Hr=Error(c(460)),gu=Error(c(474)),lo=Error(c(542)),so={then:function(){}};function Gh(e){return e=e.status,e==="fulfilled"||e==="rejected"}function qh(e,n,t){switch(t=e[t],t===void 0?e.push(n):t!==n&&(n.then(wa,wa),n=t),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Vh(e),e===void 0&&!("reason"in n)?Error(c(600)):e;default:if(typeof n.status=="string")n.then(wa,wa);else{if(e=Qe,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var i=n;i.status="fulfilled",i.value=a}},function(a){if(n.status==="pending"){var i=n;i.status="rejected",i.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Vh(e),e}throw ir=n,Hr}}function ar(e){try{var n=e._init;return n(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(ir=t,Hr):t}}var ir=null;function Yh(){if(ir===null)throw Error(c(459));var e=ir;return ir=null,e}function Vh(e){if(e===Hr||e===lo)throw Error(c(483))}var Gr=null,Gl=0;function oo(e){var n=Gl;return Gl+=1,Gr===null&&(Gr=[]),qh(Gr,e,n)}function pi(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function co(e,n){throw n.$$typeof===cn?Error(c(525)):(e=Object.prototype.toString.call(n),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Xh(e){function n(_,p){if(e){var w=_.deletions;w===null?(_.deletions=[p],_.flags|=16):w.push(p)}}function t(_,p){if(!e)return null;for(;p!==null;)n(_,p),p=p.sibling;return null}function a(_){for(var p=new Map;_!==null;)_.key===null?p.set(_.index,_):p.set(_.key,_),_=_.sibling;return p}function i(_,p){return _=Za(_,p),_.index=0,_.sibling=null,_}function r(_,p,w){return _.index=w,e?(w=_.alternate,w!==null?(w=w.index,w<p?(_.flags|=2,p):w):(_.flags|=134217730,p)):(_.flags|=1048576,p)}function o(_){return e&&_.alternate===null&&(_.flags|=134217730),_}function h(_,p,w,M){return p===null||p.tag!==6?(p=ru(w,_.mode,M),p.return=_,p):(p=i(p,w),p.return=_,p)}function g(_,p,w,M){var G=w.type;return G===Ue?(_=N(_,p,w.props.children,M,w.key),pi(_,w),_):p!==null&&(p.elementType===G||typeof G=="object"&&G!==null&&G.$$typeof===x&&ar(G)===p.type)?(p=i(p,w.props),pi(p,w),p.return=_,p):(p=Js(w.type,w.key,w.props,null,_.mode,M),pi(p,w),p.return=_,p)}function S(_,p,w,M){return p===null||p.tag!==4||p.stateNode.containerInfo!==w.containerInfo||p.stateNode.implementation!==w.implementation?(p=lu(w,_.mode,M),p.return=_,p):(p=i(p,w.children||[]),p.return=_,p)}function N(_,p,w,M,G){return p===null||p.tag!==7?(p=Wi(w,_.mode,M,G),p.return=_,p):(p=i(p,w),p.return=_,p)}function z(_,p,w){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=ru(""+p,_.mode,w),p.return=_,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case un:return w=Js(p.type,p.key,p.props,null,_.mode,w),pi(w,p),w.return=_,w;case Q:return p=lu(p,_.mode,w),p.return=_,p;case x:return p=ar(p),z(_,p,w)}if(xt(p)||Ye(p))return p=Wi(p,_.mode,w,null),p.return=_,p;if(typeof p.then=="function")return z(_,oo(p),w);if(p.$$typeof===ze)return z(_,io(_,p),w);co(_,p)}return null}function b(_,p,w,M){var G=p!==null?p.key:null;if(typeof w=="string"&&w!==""||typeof w=="number"||typeof w=="bigint")return G!==null?null:h(_,p,""+w,M);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case un:return w.key===G?g(_,p,w,M):null;case Q:return w.key===G?S(_,p,w,M):null;case x:return w=ar(w),b(_,p,w,M)}if(xt(w)||Ye(w))return G!==null?null:N(_,p,w,M,null);if(typeof w.then=="function")return b(_,p,oo(w),M);if(w.$$typeof===ze)return b(_,p,io(_,w),M);co(_,w)}return null}function T(_,p,w,M,G){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return _=_.get(w)||null,h(p,_,""+M,G);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case un:return _=_.get(M.key===null?w:M.key)||null,g(p,_,M,G);case Q:return _=_.get(M.key===null?w:M.key)||null,S(p,_,M,G);case x:return M=ar(M),T(_,p,w,M,G)}if(xt(M)||Ye(M))return _=_.get(w)||null,N(p,_,M,G,null);if(typeof M.then=="function")return T(_,p,w,oo(M),G);if(M.$$typeof===ze)return T(_,p,w,io(p,M),G);co(p,M)}return null}function B(_,p,w,M){for(var G=null,Ee=null,K=p,te=p=0,jn=null;K!==null&&te<w.length;te++){K.index>te?(jn=K,K=null):jn=K.sibling;var Te=b(_,K,w[te],M);if(Te===null){K===null&&(K=jn);break}e&&K&&Te.alternate===null&&n(_,K),p=r(Te,p,te),Ee===null?G=Te:Ee.sibling=Te,Ee=Te,K=jn}if(te===w.length)return t(_,K),pe&&Wa(_,te),G;if(K===null){for(;te<w.length;te++)K=z(_,w[te],M),K!==null&&(p=r(K,p,te),Ee===null?G=K:Ee.sibling=K,Ee=K);return pe&&Wa(_,te),G}for(K=a(K);te<w.length;te++)jn=T(K,_,te,w[te],M),jn!==null&&(e&&(Te=jn.alternate,Te!==null&&K.delete(Te.key===null?te:Te.key)),p=r(jn,p,te),Ee===null?G=jn:Ee.sibling=jn,Ee=jn);return e&&K.forEach(function(ki){return n(_,ki)}),pe&&Wa(_,te),G}function X(_,p,w,M){if(w==null)throw Error(c(151));for(var G=null,Ee=null,K=p,te=p=0,jn=null,Te=w.next();K!==null&&!Te.done;te++,Te=w.next()){K.index>te?(jn=K,K=null):jn=K.sibling;var ki=b(_,K,Te.value,M);if(ki===null){K===null&&(K=jn);break}e&&K&&ki.alternate===null&&n(_,K),p=r(ki,p,te),Ee===null?G=ki:Ee.sibling=ki,Ee=ki,K=jn}if(Te.done)return t(_,K),pe&&Wa(_,te),G;if(K===null){for(;!Te.done;te++,Te=w.next())Te=z(_,Te.value,M),Te!==null&&(p=r(Te,p,te),Ee===null?G=Te:Ee.sibling=Te,Ee=Te);return pe&&Wa(_,te),G}for(K=a(K);!Te.done;te++,Te=w.next())Te=T(K,_,te,Te.value,M),Te!==null&&(e&&(jn=Te.alternate,jn!==null&&K.delete(jn.key===null?te:jn.key)),p=r(Te,p,te),Ee===null?G=Te:Ee.sibling=Te,Ee=Te);return e&&K.forEach(function(n1){return n(_,n1)}),pe&&Wa(_,te),G}function ce(_,p,w,M){if(typeof w=="object"&&w!==null&&w.type===Ue&&w.key===null&&w.props.ref===void 0&&(w=w.props.children),typeof w=="object"&&w!==null){switch(w.$$typeof){case un:e:{for(var G=w.key;p!==null;){if(p.key===G){if(G=w.type,G===Ue){if(p.tag===7){t(_,p.sibling),M=i(p,w.props.children),pi(M,w),M.return=_,_=M;break e}}else if(p.elementType===G||typeof G=="object"&&G!==null&&G.$$typeof===x&&ar(G)===p.type){t(_,p.sibling),M=i(p,w.props),pi(M,w),M.return=_,_=M;break e}t(_,p);break}else n(_,p);p=p.sibling}w.type===Ue?(M=Wi(w.props.children,_.mode,M,w.key),pi(M,w),M.return=_,_=M):(M=Js(w.type,w.key,w.props,null,_.mode,M),pi(M,w),M.return=_,_=M)}return o(_);case Q:e:{for(G=w.key;p!==null;){if(p.key===G)if(p.tag===4&&p.stateNode.containerInfo===w.containerInfo&&p.stateNode.implementation===w.implementation){t(_,p.sibling),M=i(p,w.children||[]),M.return=_,_=M;break e}else{t(_,p);break}else n(_,p);p=p.sibling}M=lu(w,_.mode,M),M.return=_,_=M}return o(_);case x:return w=ar(w),ce(_,p,w,M)}if(xt(w))return B(_,p,w,M);if(Ye(w)){if(G=Ye(w),typeof G!="function")throw Error(c(150));return w=G.call(w),X(_,p,w,M)}if(typeof w.then=="function")return ce(_,p,oo(w),M);if(w.$$typeof===ze)return ce(_,p,io(_,w),M);co(_,w)}return typeof w=="string"&&w!==""||typeof w=="number"||typeof w=="bigint"?(w=""+w,p!==null&&p.tag===6?(t(_,p.sibling),M=i(p,w),M.return=_,_=M):(t(_,p),M=ru(w,_.mode,M),M.return=_,_=M),o(_)):t(_,p)}return function(_,p,w,M){try{Gl=0;var G=ce(_,p,w,M);return Gr=null,G}catch(K){if(K===Hr||K===lo)throw K;var Ee=Nt(29,K,null,_.mode);return Ee.lanes=M,Ee.return=_,Ee}finally{}}}var rr=Xh(!0),Qh=Xh(!1),yi=!1;function pu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function yu(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function vi(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function bi(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(De&2)!==0){var i=a.pending;return i===null?n.next=n:(n.next=i.next,i.next=n),a.pending=n,n=Ks(e),jh(e,null,t),n}return Ws(e,a,n,t),Ks(e)}function ql(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,Rn(e,t)}}function vu(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var i=null,r=null;if(t=t.firstBaseUpdate,t!==null){do{var o={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};r===null?i=r=o:r=r.next=o,t=t.next}while(t!==null);r===null?i=r=n:r=r.next=n}else i=r=n;t={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:r,shared:a.shared,callbacks:a.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}var bu=!1;function Yl(){if(bu){var e=Ir;if(e!==null)throw e}}function Vl(e,n,t,a){bu=!1;var i=e.updateQueue;yi=!1;var r=i.firstBaseUpdate,o=i.lastBaseUpdate,h=i.shared.pending;if(h!==null){i.shared.pending=null;var g=h,S=g.next;g.next=null,o===null?r=S:o.next=S,o=g;var N=e.alternate;N!==null&&(N=N.updateQueue,h=N.lastBaseUpdate,h!==o&&(h===null?N.firstBaseUpdate=S:h.next=S,N.lastBaseUpdate=g))}if(r!==null){var z=i.baseState;o=0,N=S=g=null,h=r;do{var b=h.lane&-536870913,T=b!==h.lane;if(T?(Ae&b)===b:(a&b)===b){b!==0&&b===nr&&(bu=!0),N!==null&&(N=N.next={lane:0,tag:h.tag,payload:h.payload,callback:null,next:null});e:{var B=e,X=h;b=n;var ce=t;switch(X.tag){case 1:if(B=X.payload,typeof B=="function"){z=B.call(ce,z,b);break e}z=B;break e;case 3:B.flags=B.flags&-65537|128;case 0:if(B=X.payload,b=typeof B=="function"?B.call(ce,z,b):B,b==null)break e;z=U({},z,b);break e;case 2:yi=!0}}b=h.callback,b!==null&&(e.flags|=64,T&&(e.flags|=8192),T=i.callbacks,T===null?i.callbacks=[b]:T.push(b))}else T={lane:b,tag:h.tag,payload:h.payload,callback:h.callback,next:null},N===null?(S=N=T,g=z):N=N.next=T,o|=b;if(h=h.next,h===null){if(h=i.shared.pending,h===null)break;T=h,h=T.next,T.next=null,i.lastBaseUpdate=T,i.shared.pending=null}}while(!0);N===null&&(g=z),i.baseState=g,i.firstBaseUpdate=S,i.lastBaseUpdate=N,r===null&&(i.shared.lanes=0),Ti|=o,e.lanes=o,e.memoizedState=z}}function Ph(e,n){if(typeof e!="function")throw Error(c(191,e));e.call(n)}function Fh(e,n){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)Ph(t[e],n)}var xi=an(null),uo=an(0);function Zh(e,n){e=ai,fe(uo,e),fe(xi,n),ai=e|n.baseLanes}function xu(){fe(uo,ai),fe(xi,xi.current)}function _u(){ai=uo.current,C(xi),C(uo)}var Zn=an(null),it=null;function _i(e){var n=e.alternate;fe(Wn,Wn.current&1),fe(Zn,e),it===null&&(n===null||xi.current!==null||n.memoizedState!==null)&&(it=e)}function Su(e){fe(Wn,Wn.current),fe(Zn,e),it===null&&(it=e)}function Wh(e){e.tag===22?(fe(Wn,Wn.current),fe(Zn,e),it===null&&(it=e)):Si()}function Si(){fe(Wn,Wn.current),fe(Zn,Zn.current)}function Yt(e){C(Zn),it===e&&(it=null),C(Wn)}var Wn=an(0);function Xl(e,n){fe(Zn,Zn.current),fe(Wn,n)}function Au(e){C(Wn),C(Zn),it===e&&(it=null)}function fo(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Xd(t)||Qd(t)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var $a=0,oe=null,Ve=null,Nn=null,ho=!1,qr=!1,lr=!1,mo=0,Ql=0,Yr=null,Sb=0;function mn(){throw Error(c(321))}function Eu(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!qt(e[t],n[t]))return!1;return!0}function wu(e,n,t,a,i,r){return $a=r,oe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,q.H=e===null||e.memoizedState===null?Rm:Om,lr=!1,r=t(a,i),lr=!1,qr&&(r=Jh(n,t,a,i)),Kh(e),r}function Kh(e){q.H=_o;var n=Ve!==null&&Ve.next!==null;if($a=0,Nn=Ve=oe=null,ho=!1,Ql=0,Yr=null,n)throw Error(c(300));e===null||Cn||(e=e.dependencies,e!==null&&ao(e)&&(Cn=!0))}function Jh(e,n,t,a){oe=e;var i=0;do{if(qr&&(Yr=null),Ql=0,qr=!1,25<=i)throw Error(c(301));if(i+=1,Nn=Ve=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}q.H=Db,r=n(t,a)}while(qr);return r}function Ab(){var e=q.H,n=e.useState()[0];return n=typeof n.then=="function"?Pl(n):n,e=e.useState()[0],(Ve!==null?Ve.memoizedState:null)!==e&&(oe.flags|=1024),n}function Tu(){var e=mo!==0;return mo=0,e}function Nu(e,n,t){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~t}function Cu(e){if(ho){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}ho=!1}$a=0,Nn=Ve=oe=null,qr=!1,Ql=mo=0,Yr=null}function ct(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Nn===null?oe.memoizedState=Nn=e:Nn=Nn.next=e,Nn}function vn(){if(Ve===null){var e=oe.alternate;e=e!==null?e.memoizedState:null}else e=Ve.next;var n=Nn===null?oe.memoizedState:Nn.next;if(n!==null)Nn=n,Ve=e;else{if(e===null)throw oe.alternate===null?Error(c(467)):Error(c(310));Ve=e,e={memoizedState:Ve.memoizedState,baseState:Ve.baseState,baseQueue:Ve.baseQueue,queue:Ve.queue,next:null},Nn===null?oe.memoizedState=Nn=e:Nn=Nn.next=e}return Nn}function go(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Pl(e){var n=Ql;return Ql+=1,Yr===null&&(Yr=[]),e=qh(Yr,e,n),n=oe,(Nn===null?n.memoizedState:Nn.next)===null&&(n=n.alternate,q.H=n===null||n.memoizedState===null?Rm:Om),e}function po(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Pl(e);if(e.$$typeof===nt)return;if(e.$$typeof===ze)return Fn(e)}throw Error(c(438,String(e)))}function ju(e){var n=null,t=oe.updateQueue;if(t!==null&&(n=t.memoCache),n==null){var a=oe.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(i){return i.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),t===null&&(t=go(),oe.updateQueue=t),t.memoCache=n,t=n.data[n.index],t===void 0)for(t=n.data[n.index]=Array(e),a=0;a<e;a++)t[a]=bt;return n.index++,t}function ei(e,n){return typeof n=="function"?n(e):n}function yo(e){var n=vn();return Du(n,Ve,e)}function Du(e,n,t){var a=e.queue;if(a===null)throw Error(c(311));a.lastRenderedReducer=t;var i=e.baseQueue,r=a.pending;if(r!==null){if(i!==null){var o=i.next;i.next=r.next,r.next=o}n.baseQueue=i=r,a.pending=null}if(r=e.baseState,i===null)e.memoizedState=r;else{n=i.next;var h=o=null,g=null,S=n,N=!1;do{var z=S.lane&-536870913;if(z!==S.lane?(Ae&z)===z:($a&z)===z){var b=S.revertLane;if(b===0)g!==null&&(g=g.next={lane:0,revertLane:0,gesture:null,action:S.action,hasEagerState:S.hasEagerState,eagerState:S.eagerState,next:null}),z===nr&&(N=!0);else if(($a&b)===b){S=S.next,b===nr&&(N=!0);continue}else z={lane:0,revertLane:S.revertLane,gesture:null,action:S.action,hasEagerState:S.hasEagerState,eagerState:S.eagerState,next:null},g===null?(h=g=z,o=r):g=g.next=z,oe.lanes|=b,Ti|=b;z=S.action,lr&&t(r,z),r=S.hasEagerState?S.eagerState:t(r,z)}else b={lane:z,revertLane:S.revertLane,gesture:S.gesture,action:S.action,hasEagerState:S.hasEagerState,eagerState:S.eagerState,next:null},g===null?(h=g=b,o=r):g=g.next=b,oe.lanes|=z,Ti|=z;S=S.next}while(S!==null&&S!==n);if(g===null?o=r:g.next=h,!qt(r,e.memoizedState)&&(Cn=!0,N&&(t=Ir,t!==null)))throw t;e.memoizedState=r,e.baseState=o,e.baseQueue=g,a.lastRenderedState=r}return i===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Mu(e){var n=vn(),t=n.queue;if(t===null)throw Error(c(311));t.lastRenderedReducer=e;var a=t.dispatch,i=t.pending,r=n.memoizedState;if(i!==null){t.pending=null;var o=i=i.next;do r=e(r,o.action),o=o.next;while(o!==i);qt(r,n.memoizedState)||(Cn=!0),n.memoizedState=r,n.baseQueue===null&&(n.baseState=r),t.lastRenderedState=r}return[r,a]}function $h(e,n,t){var a=oe,i=vn(),r=pe;if(r){if(t===void 0)throw Error(c(407));t=t()}else t=n();var o=!qt((Ve||i).memoizedState,t);if(o&&(i.memoizedState=t,Cn=!0),i=i.queue,Ou(tm.bind(null,a,i,e),[e]),e=i.getSnapshot!==n||o||Nn!==null&&(Nn.memoizedState.tag&1)!==0,Vr(e?9:8,{destroy:void 0},nm.bind(null,a,i,t,n),null),e){if(a.flags|=2048,Qe===null)throw Error(c(349));r||($a&127)!==0||em(a,n,t)}return t}function em(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=oe.updateQueue,n===null?(n=go(),oe.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function nm(e,n,t,a){n.value=t,n.getSnapshot=a,am(n)&&im(e)}function tm(e,n,t){return t(function(){am(n)&&im(e)})}function am(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!qt(e,t)}catch{return!0}}function im(e){var n=Zi(e,2);n!==null&&Mt(n,e,2)}function zu(e){var n=ct();if(typeof e=="function"){var t=e;if(e=t(),lr){he(!0);try{t()}finally{he(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ei,lastRenderedState:e},n}function rm(e,n,t,a){return e.baseState=t,Du(e,Ve,typeof a=="function"?a:ei)}function Eb(e,n,t,a,i){if(xo(e))throw Error(c(485));if(e=n.action,e!==null){var r={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){r.listeners.push(o)}};q.T!==null?t(!0):r.isTransition=!1,a(r),t=n.pending,t===null?(r.next=n.pending=r,lm(n,r)):(r.next=t.next,n.pending=t.next=r)}}function lm(e,n){var t=n.action,a=n.payload,i=e.state;if(n.isTransition){var r=q.T,o={};o.types=r!==null?r.types:null,q.T=o;try{var h=t(i,a),g=q.S;g!==null&&g(o,h),sm(e,n,h)}catch(S){Ru(e,n,S)}finally{r!==null&&o.types!==null&&(r.types=o.types),q.T=r}}else try{r=t(i,a),sm(e,n,r)}catch(S){Ru(e,n,S)}}function sm(e,n,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){om(e,n,a)},function(a){return Ru(e,n,a)}):om(e,n,t)}function om(e,n,t){n.status="fulfilled",n.value=t,cm(n),e.state=t,n=e.pending,n!==null&&(t=n.next,t===n?e.pending=null:(t=t.next,n.next=t,lm(e,t)))}function Ru(e,n,t){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=t,cm(n),n=n.next;while(n!==a)}e.action=null}function cm(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function um(e,n){return n}function dm(e,n){if(pe){var t=Qe.formState;if(t!==null){e:{var a=oe;if(pe){if(Ze){n:{for(var i=Ze,r=aa;i.nodeType!==8;){if(!r){i=null;break n}if(i=ra(i.nextSibling),i===null){i=null;break n}}r=i.data,i=r==="F!"||r==="F"?i:null}if(i){Ze=ra(i.nextSibling),a=i.data==="F!";break e}}mi(a)}a=!1}a&&(n=t[0])}}return t=ct(),t.memoizedState=t.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:um,lastRenderedState:n},t.queue=a,t=Dm.bind(null,oe,a),a.dispatch=t,a=zu(!1),r=Iu.bind(null,oe,!1,a.queue),a=ct(),i={state:n,dispatch:null,action:e,pending:null},a.queue=i,t=Eb.bind(null,oe,i,r,t),i.dispatch=t,a.memoizedState=e,[n,t,!1]}function fm(e){var n=vn();return hm(n,Ve,e)}function hm(e,n,t){if(n=Du(e,n,um)[0],e=yo(ei)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=Pl(n)}catch(o){throw o===Hr?lo:o}else a=n;n=vn();var i=n.queue,r=i.dispatch;return t!==n.memoizedState&&(oe.flags|=2048,Vr(9,{destroy:void 0},wb.bind(null,i,t),null)),[a,r,e]}function wb(e,n){e.action=n}function mm(e){var n=vn(),t=Ve;if(t!==null)return hm(n,t,e);vn(),n=n.memoizedState,t=vn();var a=t.queue.dispatch;return t.memoizedState=e,[n,a,!1]}function Vr(e,n,t,a){return e={tag:e,create:t,deps:a,inst:n,next:null},n=oe.updateQueue,n===null&&(n=go(),oe.updateQueue=n),t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e),e}function gm(){return vn().memoizedState}function vo(e,n,t,a){var i=ct();oe.flags|=e,i.memoizedState=Vr(1|n,{destroy:void 0},t,a===void 0?null:a)}function bo(e,n,t,a){var i=vn();a=a===void 0?null:a;var r=i.memoizedState.inst;Ve!==null&&a!==null&&Eu(a,Ve.memoizedState.deps)?i.memoizedState=Vr(n,r,t,a):(oe.flags|=e,i.memoizedState=Vr(1|n,r,t,a))}function pm(e,n){vo(8390656,8,e,n)}function Ou(e,n){bo(2048,8,e,n)}function Tb(e){oe.flags|=4;var n=oe.updateQueue;if(n===null)n=go(),oe.updateQueue=n,n.events=[e];else{var t=n.events;t===null?n.events=[e]:t.push(e)}}function ym(e){var n=vn().memoizedState;return Tb({ref:n,nextImpl:e}),function(){if((De&2)!==0)throw Error(c(440));return n.impl.apply(void 0,arguments)}}function vm(e,n){return bo(4,2,e,n)}function bm(e,n){return bo(4,4,e,n)}function xm(e,n){if(typeof n=="function"){e=e();var t=n(e);return function(){typeof t=="function"?t():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function _m(e,n,t){t=t!=null?t.concat([e]):null,bo(4,4,xm.bind(null,n,e),t)}function ku(){}function Sm(e,n){var t=vn();n=n===void 0?null:n;var a=t.memoizedState;return n!==null&&Eu(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function Am(e,n){var t=vn();n=n===void 0?null:n;var a=t.memoizedState;if(n!==null&&Eu(n,a[1]))return a[0];if(a=e(),lr){he(!0);try{e()}finally{he(!1)}}return t.memoizedState=[a,n],a}function Lu(e,n,t){return t===void 0||($a&1073741824)!==0&&(Ae&261930)===0?e.memoizedState=n:(e.memoizedState=t,e=Rg(),oe.lanes|=e,Ti|=e,t)}function Em(e,n,t,a){return qt(t,n)?t:xi.current!==null?(e=Lu(e,t,a),qt(e,n)||(Cn=!0),e):($a&106)===0||($a&1073741824)!==0&&(Ae&261930)===0?(Cn=!0,e.memoizedState=t):(e=Rg(),oe.lanes|=e,Ti|=e,n)}function wm(e,n,t,a,i){var r=ie.p;ie.p=r!==0&&8>r?r:8;var o=q.T,h={};h.types=o!==null?o.types:null,q.T=h,Iu(e,!1,n,t);try{var g=i(),S=q.S;if(S!==null&&S(h,g),g!==null&&typeof g=="object"&&typeof g.then=="function"){var N=_b(g,a);Fl(e,n,N,Pt(e))}else Fl(e,n,a,Pt(e))}catch(z){Fl(e,n,{then:function(){},status:"rejected",reason:z},Pt())}finally{ie.p=r,o!==null&&h.types!==null&&(o.types=h.types),q.T=o}}function Nb(){}function Uu(e,n,t,a){if(e.tag!==5)throw Error(c(476));var i=Tm(e).queue;wm(e,i,n,de,t===null?Nb:function(){return Nm(e),t(a)})}function Tm(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:de,baseState:de,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ei,lastRenderedState:de},next:null};var t={};return n.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ei,lastRenderedState:t},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Nm(e){var n=Tm(e);n.next===null&&(n=e.alternate.memoizedState),Fl(e,n.next.queue,{},Pt())}function Bu(){return Fn(cl)}function Cm(){return vn().memoizedState}function jm(){return vn().memoizedState}function Cb(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var t=Pt();e=vi(t);var a=bi(n,e,t);a!==null&&(Mt(a,n,t),ql(a,n,t)),n={cache:fu()},e.payload=n;return}n=n.return}}function jb(e,n,t){var a=Pt();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},xo(e)?Mm(n,t):(t=au(e,n,t,a),t!==null&&(Mt(t,e,a),zm(t,n,a)))}function Dm(e,n,t){var a=Pt();Fl(e,n,t,a)}function Fl(e,n,t,a){var i={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(xo(e))Mm(n,i);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=n.lastRenderedReducer,r!==null))try{var o=n.lastRenderedState,h=r(o,t);if(i.hasEagerState=!0,i.eagerState=h,qt(h,o))return Ws(e,n,i,0),Qe===null&&Zs(),!1}catch{}finally{}if(t=au(e,n,i,a),t!==null)return Mt(t,e,a),zm(t,n,a),!0}return!1}function Iu(e,n,t,a){if(a={lane:2,revertLane:jd(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},xo(e)){if(n)throw Error(c(479))}else n=au(e,t,a,2),n!==null&&Mt(n,e,2)}function xo(e){var n=e.alternate;return e===oe||n!==null&&n===oe}function Mm(e,n){qr=ho=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function zm(e,n,t){if((t&4194048)!==0){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,Rn(e,t)}}var _o={readContext:Fn,use:po,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useLayoutEffect:mn,useInsertionEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useSyncExternalStore:mn,useId:mn,useHostTransitionStatus:mn,useFormState:mn,useActionState:mn,useOptimistic:mn,useMemoCache:mn,useCacheRefresh:mn,useEffectEvent:mn},Rm={readContext:Fn,use:po,useCallback:function(e,n){return ct().memoizedState=[e,n===void 0?null:n],e},useContext:Fn,useEffect:pm,useImperativeHandle:function(e,n,t){t=t!=null?t.concat([e]):null,vo(4194308,4,xm.bind(null,n,e),t)},useLayoutEffect:function(e,n){return vo(4194308,4,e,n)},useInsertionEffect:function(e,n){vo(4,2,e,n)},useMemo:function(e,n){var t=ct();n=n===void 0?null:n;var a=e();if(lr){he(!0);try{e()}finally{he(!1)}}return t.memoizedState=[a,n],a},useReducer:function(e,n,t){var a=ct();if(t!==void 0){var i=t(n);if(lr){he(!0);try{t(n)}finally{he(!1)}}}else i=n;return a.memoizedState=a.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},a.queue=e,e=e.dispatch=jb.bind(null,oe,e),[a.memoizedState,e]},useRef:function(e){var n=ct();return e={current:e},n.memoizedState=e},useState:function(e){e=zu(e);var n=e.queue,t=Dm.bind(null,oe,n);return n.dispatch=t,[e.memoizedState,t]},useDebugValue:ku,useDeferredValue:function(e,n){var t=ct();return Lu(t,e,n)},useTransition:function(){var e=zu(!1);return e=wm.bind(null,oe,e.queue,!0,!1),ct().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,t){var a=oe,i=ct();if(pe){if(t===void 0)throw Error(c(407));t=t()}else{if(t=n(),Qe===null)throw Error(c(349));(Ae&127)!==0||em(a,n,t)}i.memoizedState=t;var r={value:t,getSnapshot:n};return i.queue=r,pm(tm.bind(null,a,r,e),[e]),a.flags|=2048,Vr(9,{destroy:void 0},nm.bind(null,a,r,t,n),null),t},useId:function(){var e=ct(),n=Qe.identifierPrefix;if(pe){var t=Na,a=Ta;t=(a&~(1<<32-O(a)-1)).toString(32)+t,n="_"+n+"R_"+t,t=mo++,0<t&&(n+="H"+t.toString(32)),n+="_"}else t=Sb++,n="_"+n+"r_"+t.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Bu,useFormState:dm,useActionState:dm,useOptimistic:function(e){var n=ct();n.memoizedState=n.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=t,n=Iu.bind(null,oe,!0,t),t.dispatch=n,[e,n]},useMemoCache:ju,useCacheRefresh:function(){return ct().memoizedState=Cb.bind(null,oe)},useEffectEvent:function(e){var n=ct(),t={impl:e};return n.memoizedState=t,function(){if((De&2)!==0)throw Error(c(440));return t.impl.apply(void 0,arguments)}}},Om={readContext:Fn,use:po,useCallback:Sm,useContext:Fn,useEffect:Ou,useImperativeHandle:_m,useInsertionEffect:vm,useLayoutEffect:bm,useMemo:Am,useReducer:yo,useRef:gm,useState:function(){return yo(ei)},useDebugValue:ku,useDeferredValue:function(e,n){var t=vn();return Em(t,Ve.memoizedState,e,n)},useTransition:function(){var e=yo(ei)[0],n=vn().memoizedState;return[typeof e=="boolean"?e:Pl(e),n]},useSyncExternalStore:$h,useId:Cm,useHostTransitionStatus:Bu,useFormState:fm,useActionState:fm,useOptimistic:function(e,n){var t=vn();return rm(t,Ve,e,n)},useMemoCache:ju,useCacheRefresh:jm,useEffectEvent:ym},Db={readContext:Fn,use:po,useCallback:Sm,useContext:Fn,useEffect:Ou,useImperativeHandle:_m,useInsertionEffect:vm,useLayoutEffect:bm,useMemo:Am,useReducer:Mu,useRef:gm,useState:function(){return Mu(ei)},useDebugValue:ku,useDeferredValue:function(e,n){var t=vn();return Ve===null?Lu(t,e,n):Em(t,Ve.memoizedState,e,n)},useTransition:function(){var e=Mu(ei)[0],n=vn().memoizedState;return[typeof e=="boolean"?e:Pl(e),n]},useSyncExternalStore:$h,useId:Cm,useHostTransitionStatus:Bu,useFormState:mm,useActionState:mm,useOptimistic:function(e,n){var t=vn();return Ve!==null?rm(t,Ve,e,n):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:ju,useCacheRefresh:jm,useEffectEvent:ym};function Hu(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:U({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Gu={enqueueSetState:function(e,n,t){e=e._reactInternals;var a=Pt(),i=vi(a);i.payload=n,t!=null&&(i.callback=t),n=bi(e,i,a),n!==null&&(Mt(n,e,a),ql(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=Pt(),i=vi(a);i.tag=1,i.payload=n,t!=null&&(i.callback=t),n=bi(e,i,a),n!==null&&(Mt(n,e,a),ql(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=Pt(),a=vi(t);a.tag=2,n!=null&&(a.callback=n),n=bi(e,a,t),n!==null&&(Mt(n,e,t),ql(n,e,t))}};function km(e,n,t,a,i,r,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,r,o):n.prototype&&n.prototype.isPureReactComponent?!Ol(t,a)||!Ol(i,r):!0}function Lm(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&Gu.enqueueReplaceState(n,n.state,null)}function sr(e,n){var t=n;if("ref"in n){t={};for(var a in n)a!=="ref"&&(t[a]=n[a])}if(e=e.defaultProps){t===n&&(t=U({},t));for(var i in e)t[i]===void 0&&(t[i]=e[i])}return t}function Um(e){Fs(e)}function Bm(e){console.error(e)}function Im(e){Fs(e)}function So(e,n){try{var t=e.onUncaughtError;t(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function Hm(e,n,t){try{var a=e.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function qu(e,n,t){return t=vi(t),t.tag=3,t.payload={element:null},t.callback=function(){So(e,n)},t}function Gm(e){return e=vi(e),e.tag=3,e}function qm(e,n,t,a){var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=a.value;e.payload=function(){return i(r)},e.callback=function(){Hm(n,t,a)}}var o=t.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){Hm(n,t,a),typeof i!="function"&&(Ni===null?Ni=new Set([this]):Ni.add(this));var h=a.stack;this.componentDidCatch(a.value,{componentStack:h!==null?h:""})})}function Mb(e,n,t,a,i){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=t.alternate,n!==null&&$i(n,t,i,!0),t=Zn.current,t!==null){switch(t.tag){case 31:case 13:case 19:return it===null?Yo():t.alternate===null&&gn===0&&(gn=3),t.flags&=-257,t.flags|=65536,t.lanes=i,a===so?t.flags|=16384:(n=t.updateQueue,n===null?t.updateQueue=new Set([a]):n.add(a),Td(e,a,i)),!1;case 22:return t.flags|=65536,a===so?t.flags|=16384:(n=t.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=n):(t=n.retryQueue,t===null?n.retryQueue=new Set([a]):t.add(a)),Td(e,a,i)),!1}throw Error(c(435,t.tag))}return Td(e,a,i),Yo(),!1}if(pe)return n=Zn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=i,a!==ou&&(e=Error(c(422),{cause:a}),Ul(ea(e,t)))):(a!==ou&&(n=Error(c(423),{cause:a}),Ul(ea(n,t))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,a=ea(a,t),i=qu(e.stateNode,a,i),vu(e,i),gn!==4&&(gn=2)),!1;var r=Error(c(520),{cause:a});if(r=ea(r,t),ts===null?ts=[r]:ts.push(r),gn!==4&&(gn=2),n===null)return!0;a=ea(a,t),t=n;do{switch(t.tag){case 3:return t.flags|=65536,e=i&-i,t.lanes|=e,e=qu(t.stateNode,a,e),vu(t,e),!1;case 1:if(n=t.type,r=t.stateNode,(t.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(Ni===null||!Ni.has(r))))return t.flags|=65536,i&=-i,t.lanes|=i,i=Gm(i),qm(i,e,t,a),vu(t,i),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var Yu=Error(c(461)),Cn=!1;function On(e,n,t,a){n.child=e===null?Qh(n,null,t,a):rr(n,e.child,t,a)}function Ym(e,n,t,a,i){t=t.render;var r=n.ref;if("ref"in a){var o={};for(var h in a)h!=="ref"&&(o[h]=a[h])}else o=a;return er(n),a=wu(e,n,t,o,r,i),h=Tu(),e!==null&&!Cn?(Nu(e,n,i),ni(e,n,i)):(pe&&h&&eo(n),n.flags|=1,On(e,n,a,i),n.child)}function Vm(e,n,t,a,i){if(e===null){var r=t.type;return typeof r=="function"&&!iu(r)&&r.defaultProps===void 0&&t.compare===null?(n.tag=15,n.type=r,Xm(e,n,r,a,i)):(e=Js(t.type,null,a,n,n.mode,i),e.ref=n.ref,e.return=n,n.child=e)}if(r=e.child,!Ku(e,i)){var o=r.memoizedProps;if(t=t.compare,t=t!==null?t:Ol,t(o,a)&&e.ref===n.ref)return ni(e,n,i)}return n.flags|=1,e=Za(r,a),e.ref=n.ref,e.return=n,n.child=e}function Xm(e,n,t,a,i){if(e!==null){var r=e.memoizedProps;if(Ol(r,a)&&e.ref===n.ref)if(Cn=!1,n.pendingProps=a=r,Ku(e,i))(e.flags&131072)!==0&&(Cn=!0);else return n.lanes=e.lanes,ni(e,n,i)}return Vu(e,n,t,a,i)}function Qm(e,n,t,a){var i=a.children,r=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((n.flags&128)!==0){if(r=r!==null?r.baseLanes|t:t,e!==null){for(a=n.child=e.child,i=0;a!==null;)i=i|a.lanes|a.childLanes,a=a.sibling;a=i&~r}else a=0,n.child=null;return Pm(e,n,r,t,a)}if((t&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&ro(n,r!==null?r.cachePool:null),r!==null?Zh(n,r):xu(),Wh(n);else return a=n.lanes=536870912,Pm(e,n,r!==null?r.baseLanes|t:t,t,a)}else r!==null?(ro(n,r.cachePool),Zh(n,r),Si(),n.memoizedState=null):(e!==null&&ro(n,null),xu(),Si());return On(e,n,i,t),n.child}function Zl(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Pm(e,n,t,a,i){var r=mu();return r=r===null?null:{parent:Tn._currentValue,pool:r},n.memoizedState={baseLanes:t,cachePool:r},e!==null&&ro(n,null),xu(),Wh(n),e!==null&&$i(e,n,a,!0),n.childLanes=i,null}function Ao(e,n){return n=Eo({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Fm(e,n,t){return rr(n,e.child,null,t),e=Ao(n,n.pendingProps),e.flags|=2,Yt(n),n.memoizedState=null,e}function zb(e,n,t){var a=n.pendingProps,i=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(pe){if(a.mode==="hidden")return e=Ao(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Zl(null,e);if(Su(n),(e=Ze)?(e=xp(e,aa),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:fi!==null?{id:Ta,overflow:Na}:null,retryLane:536870912,hydrationErrors:null},t=Mh(e),t.return=n,n.child=t,In=n,Ze=null)):e=null,e===null)throw mi(n);return n.lanes=536870912,null}return Ao(n,a)}var r=e.memoizedState;if(r!==null){var o=r.dehydrated;if(Su(n),i)if(n.flags&256)n.flags&=-257,n=Fm(e,n,t);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(c(558));else if(Cn||$i(e,n,t,!1),i=(t&e.childLanes)!==0,Cn||i){if(xi.current===null){if(a=Qe,a!==null&&(o=Aa(a,t),o!==0&&o!==r.retryLane))throw r.retryLane=o,Zi(e,o),Mt(a,e,o),Yu;Yo()}n=Fm(e,n,t)}else e=r.treeContext,Ze=ra(o.nextSibling),In=n,pe=!0,hi=null,aa=!1,e!==null&&Oh(n,e),n=Ao(n,a),n.flags|=134221824;return n}return e=Za(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Xr(e,n){var t=n.ref;if(t===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(c(284));(e===null||e.ref!==t)&&(n.flags|=4194816)}}function Vu(e,n,t,a,i){return er(n),t=wu(e,n,t,a,void 0,i),a=Tu(),e!==null&&!Cn?(Nu(e,n,i),ni(e,n,i)):(pe&&a&&eo(n),n.flags|=1,On(e,n,t,i),n.child)}function Zm(e,n,t,a,i,r){return er(n),n.updateQueue=null,t=Jh(n,a,t,i),Kh(e),a=Tu(),e!==null&&!Cn?(Nu(e,n,r),ni(e,n,r)):(pe&&a&&eo(n),n.flags|=1,On(e,n,t,r),n.child)}function Wm(e,n,t,a,i){if(er(n),n.stateNode===null){var r=kr,o=t.contextType;typeof o=="object"&&o!==null&&(r=Fn(o)),r=new t(a,r),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Gu,n.stateNode=r,r._reactInternals=n,r=n.stateNode,r.props=a,r.state=n.memoizedState,r.refs={},pu(n),o=t.contextType,r.context=typeof o=="object"&&o!==null?Fn(o):kr,r.state=n.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Hu(n,t,o,a),r.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(o=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),o!==r.state&&Gu.enqueueReplaceState(r,r.state,null),Vl(n,a,r,i),Yl(),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){r=n.stateNode;var h=n.memoizedProps,g=sr(t,h);r.props=g;var S=r.context,N=t.contextType;o=kr,typeof N=="object"&&N!==null&&(o=Fn(N));var z=t.getDerivedStateFromProps;N=typeof z=="function"||typeof r.getSnapshotBeforeUpdate=="function",h=n.pendingProps!==h,N||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(h||S!==o)&&Lm(n,r,a,o),yi=!1;var b=n.memoizedState;r.state=b,Vl(n,a,r,i),Yl(),S=n.memoizedState,h||b!==S||yi?(typeof z=="function"&&(Hu(n,t,z,a),S=n.memoizedState),(g=yi||km(n,t,g,a,b,S,o))?(N||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(n.flags|=4194308)):(typeof r.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=S),r.props=a,r.state=S,r.context=o,a=g):(typeof r.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{r=n.stateNode,yu(e,n),o=n.memoizedProps,N=sr(t,o),r.props=N,z=n.pendingProps,b=r.context,S=t.contextType,g=kr,typeof S=="object"&&S!==null&&(g=Fn(S)),h=t.getDerivedStateFromProps,(S=typeof h=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o!==z||b!==g)&&Lm(n,r,a,g),yi=!1,b=n.memoizedState,r.state=b,Vl(n,a,r,i),Yl();var T=n.memoizedState;o!==z||b!==T||yi||e!==null&&e.dependencies!==null&&ao(e.dependencies)?(typeof h=="function"&&(Hu(n,t,h,a),T=n.memoizedState),(N=yi||km(n,t,N,a,b,T,g)||e!==null&&e.dependencies!==null&&ao(e.dependencies))?(S||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(a,T,g),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(a,T,g)),typeof r.componentDidUpdate=="function"&&(n.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof r.componentDidUpdate!="function"||o===e.memoizedProps&&b===e.memoizedState||(n.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&b===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=T),r.props=a,r.state=T,r.context=g,a=N):(typeof r.componentDidUpdate!="function"||o===e.memoizedProps&&b===e.memoizedState||(n.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&b===e.memoizedState||(n.flags|=1024),a=!1)}return r=a,Xr(e,n),a=(n.flags&128)!==0,r||a?(r=n.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:r.render(),n.flags|=1,e!==null&&a?(n.child=rr(n,e.child,null,i),n.child=rr(n,null,t,i)):On(e,n,t,i),n.memoizedState=r.state,e=n.child):e=ni(e,n,i),e}function Km(e,n,t,a){return Ki(),n.flags|=256,On(e,n,t,a),n.child}var Xu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qu(e){return{baseLanes:e,cachePool:Hh()}}function Pu(e,n,t){return e=e!==null?e.childLanes&~t:0,n&&(e|=Qt),e}function Jm(e,n,t){var a=n.pendingProps,i=!1,r=(n.flags&128)!==0,o;if((o=r)||(o=e!==null&&e.memoizedState===null?!1:(Wn.current&2)!==0),o&&(i=!0,n.flags&=-129),o=(n.flags&32)!==0,n.flags&=-33,e===null){if(pe){if(i?_i(n):Si(),(e=Ze)?(e=xp(e,aa),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:fi!==null?{id:Ta,overflow:Na}:null,retryLane:536870912,hydrationErrors:null},t=Mh(e),t.return=n,n.child=t,In=n,Ze=null)):e=null,e===null)throw mi(n);return Qd(e)?n.lanes=32:n.lanes=536870912,null}return r=a.children,a=a.fallback,i?(Si(),i=n.mode,r=Eo({mode:"hidden",children:r},i),a=Wi(a,i,t,null),r.return=n,a.return=n,r.sibling=a,n.child=r,a=n.child,a.memoizedState=Qu(t),a.childLanes=Pu(e,o,t),n.memoizedState=Xu,Zl(null,a)):(_i(n),Fu(n,r))}var h=e.memoizedState;if(h!==null){var g=h.dehydrated;if(g!==null)return Rb(e,n,r,o,a,g,h,t)}return i?(Si(),i=a.fallback,r=n.mode,h=e.child,g=h.sibling,a=Za(h,{mode:"hidden",children:a.children}),a.subtreeFlags=h.subtreeFlags&1206910976,g!==null?i=Za(g,i):(i=Wi(i,r,t,null),i.flags|=2),i.return=n,a.return=n,a.sibling=i,n.child=a,Zl(null,a),a=n.child,i=e.child.memoizedState,i===null?i=Qu(t):(r=i.cachePool,r!==null?(h=Tn._currentValue,r=r.parent!==h?{parent:h,pool:h}:r):r=Hh(),i={baseLanes:i.baseLanes|t,cachePool:r}),a.memoizedState=i,a.childLanes=Pu(e,o,t),n.memoizedState=Xu,Zl(e.child,a)):(_i(n),t=e.child,e=t.sibling,t=Za(t,{mode:"visible",children:a.children}),t.return=n,t.sibling=null,e!==null&&(o=n.deletions,o===null?(n.deletions=[e],n.flags|=16):o.push(e)),n.child=t,n.memoizedState=null,t)}function Fu(e,n){return n=Eo({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Eo(e,n){return e=Nt(22,e,null,n),e.lanes=0,e}function wo(e,n,t){return rr(n,e.child,null,t),e=Fu(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Rb(e,n,t,a,i,r,o,h){if(t)return n.flags&256?(_i(n),n.flags&=-257,wo(e,n,h)):n.memoizedState!==null?(Si(),n.child=e.child,n.flags|=128,null):(Si(),r=i.fallback,o=n.mode,i=Eo({mode:"visible",children:i.children},o),r=Wi(r,o,h,null),r.flags|=2,i.return=n,r.return=n,i.sibling=r,n.child=i,rr(n,e.child,null,h),i=n.child,i.memoizedState=Qu(h),i.childLanes=Pu(e,a,h),n.memoizedState=Xu,Zl(null,i));if(_i(n),Qd(r)){if(a=r.nextSibling&&r.nextSibling.dataset,a)var g=a.dgst;return a=g,a!==""&&(i=Error(c(419)),i.stack="",i.digest=a,Ul({value:i,source:null,stack:null})),wo(e,n,h)}if(Cn||$i(e,n,h,!1),a=(h&e.childLanes)!==0,Cn||a){if(xi.current!==null)return wo(e,n,h);if(a=Qe,a!==null&&(i=Aa(a,h),i!==0&&i!==o.retryLane))throw o.retryLane=i,Zi(e,i),Mt(a,e,i),Yu;return Xd(r)||Yo(),wo(e,n,h)}return Xd(r)?(n.flags|=192,n.child=e.child,null):(e=o.treeContext,Ze=ra(r.nextSibling),In=n,pe=!0,hi=null,aa=!1,e!==null&&Oh(n,e),n=Fu(n,i.children),n.flags|=134221824,n)}function $m(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),to(e.return,n,t)}function eg(e){for(var n=null;e!==null;){var t=e.alternate;t!==null&&fo(t)===null&&(n=e),e=e.sibling}return n}function To(e,n,t,a,i,r){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:i,treeForkCount:r}:(o.isBackwards=n,o.rendering=null,o.renderingStartTime=0,o.last=a,o.tail=t,o.tailMode=i,o.treeForkCount=r)}function Zu(e){var n=e.child;for(e.child=null;n!==null;){var t=n.sibling;n.sibling=e.child,e.child=n,n=t}}function Wu(e,n,t){var a=n.pendingProps,i=a.revealOrder,r=a.tail;a=a.children;var o=Wn.current;if(n.flags&128)return Xl(n,o),null;var h=(o&2)!==0;if(h?(o=o&1|2,n.flags|=128):o&=1,Xl(n,o),i==="backwards"&&e!==null?(Zu(e),On(e,n,a,t),Zu(e)):On(e,n,a,t),a=pe?Ll:0,!h&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&$m(e,t,n);else if(e.tag===19)$m(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"backwards":t=eg(n.child),t===null?(i=n.child,n.child=null):(i=t.sibling,t.sibling=null,Zu(n)),To(n,!0,i,null,r,a);break;case"unstable_legacy-backwards":for(t=null,i=n.child,n.child=null;i!==null;){if(e=i.alternate,e!==null&&fo(e)===null){n.child=i;break}e=i.sibling,i.sibling=t,t=i,i=e}To(n,!0,t,null,r,a);break;case"together":To(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:t=eg(n.child),t===null?(i=n.child,n.child=null):(i=t.sibling,t.sibling=null),To(n,!1,i,t,r,a)}return n.child}function ng(e,n,t){var a=n.pendingProps;return gi(n,n.type,a.value),On(e,n,a.children,t),n.child}function ni(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),Ti|=n.lanes,(t&n.childLanes)===0)if(e!==null){if($i(e,n,t,!1),(t&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(c(153));if(n.child!==null){for(e=n.child,t=Za(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Za(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Ku(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&ao(e)))}function Ob(e,n,t){switch(n.tag){case 3:Ot(n,n.stateNode.containerInfo),gi(n,Tn,e.memoizedState.cache),Ki();break;case 27:case 5:dn(n);break;case 4:Ot(n,n.stateNode.containerInfo);break;case 10:gi(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Su(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return _i(n),n.flags|=128,null;a=$i(e,n,t,!1);var i=n.child.childLanes;return a||(t&i)!==0?Jm(e,n,t):(_i(n),e=ni(e,n,t),e!==null?e.sibling:null)}_i(n);break;case 19:if(n.flags&128)return Wu(e,n,t);if(i=(e.flags&128)!==0,a=(t&n.childLanes)!==0,a||($i(e,n,t,!1),a=(t&n.childLanes)!==0),i){if(a)return Wu(e,n,t);n.flags|=128}if(i=n.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Xl(n,Wn.current),a)break;return null;case 22:return n.lanes=0,Qm(e,n,t,n.pendingProps);case 24:gi(n,Tn,e.memoizedState.cache)}return ni(e,n,t)}function tg(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps)Cn=!0;else{if(!Ku(e,t)&&(n.flags&128)===0)return Cn=!1,Ob(e,n,t);Cn=(e.flags&131072)!==0}else Cn=!1,pe&&(n.flags&1048576)!==0&&Rh(n,Ll,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=ar(n.elementType),n.type=e,typeof e=="function")iu(e)?(a=sr(e,a),n.tag=1,n=Wm(null,n,e,a,t)):(n.tag=0,n=Vu(null,n,e,a,t));else{if(e!=null){var i=e.$$typeof;if(i===L){n.tag=11,n=Ym(null,n,e,a,t);break e}else if(i===re){n.tag=14,n=Vm(null,n,e,a,t);break e}else if(i===ze){n.tag=10,n.type=e,n=ng(null,n,t);break e}}throw n=xn(e)||e,Error(c(306,n,""))}}return n;case 0:return Vu(e,n,n.type,n.pendingProps,t);case 1:return a=n.type,i=sr(a,n.pendingProps),Wm(e,n,a,i,t);case 3:e:{if(Ot(n,n.stateNode.containerInfo),e===null)throw Error(c(387));a=n.pendingProps;var r=n.memoizedState;i=r.element,yu(e,n),Vl(n,a,null,t);var o=n.memoizedState;if(a=o.cache,gi(n,Tn,a),a!==r.cache&&du(n,[Tn],t,!0),Yl(),a=o.element,r.isDehydrated)if(r={element:a,isDehydrated:!1,cache:o.cache},n.updateQueue.baseState=r,n.memoizedState=r,n.flags&256){n=Km(e,n,a,t);break e}else if(a!==i){i=ea(Error(c(424)),n),Ul(i),n=Km(e,n,a,t);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ze=ra(e.firstChild),In=n,pe=!0,hi=null,aa=!0,t=Qh(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(Ki(),a===i){n=ni(e,n,t);break e}On(e,n,a,t)}n=n.child}return n;case 26:return Xr(e,n),e===null?(t=Np(n.type,null,n.pendingProps,null))?n.memoizedState=t:pe||(n.stateNode=lp(n.type,n.pendingProps,je.current,n)):n.memoizedState=Np(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return dn(n),e===null&&pe&&(a=n.stateNode=Ap(n.type,n.pendingProps,je.current),In=n,aa=!0,i=Ze,Di(n.type)?(Pd=i,Ze=ra(a.firstChild)):Ze=i),On(e,n,n.pendingProps.children,t),Xr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&pe&&((i=a=Ze)&&(a=C0(a,n.type,n.pendingProps,aa),a!==null?(n.stateNode=a,In=n,Ze=ra(a.firstChild),aa=!1,i=!0):i=!1),i||mi(n)),dn(n),i=n.type,r=n.pendingProps,o=e!==null?e.memoizedProps:null,a=r.children,Bd(i,r)?a=null:o!==null&&Bd(i,o)&&(n.flags|=32),n.memoizedState!==null&&(i=wu(e,n,Ab,null,null,t),cl._currentValue=i),Xr(e,n),On(e,n,a,t),n.child;case 6:return e===null&&pe&&((e=t=Ze)&&(t=j0(t,n.pendingProps,aa),t!==null?(n.stateNode=t,In=n,Ze=null,e=!0):e=!1),e||mi(n)),null;case 13:return Jm(e,n,t);case 4:return Ot(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=rr(n,null,a,t):On(e,n,a,t),n.child;case 11:return Ym(e,n,n.type,n.pendingProps,t);case 7:return a=n.pendingProps,Xr(e,n),On(e,n,a,t),n.child;case 8:return On(e,n,n.pendingProps.children,t),n.child;case 12:return On(e,n,n.pendingProps.children,t),n.child;case 10:return ng(e,n,t);case 9:return i=n.type._context,a=n.pendingProps.children,er(n),i=Fn(i),a=a(i),n.flags|=1,On(e,n,a,t),n.child;case 14:return Vm(e,n,n.type,n.pendingProps,t);case 15:return Xm(e,n,n.type,n.pendingProps,t);case 19:return Wu(e,n,t);case 31:return zb(e,n,t);case 22:return Qm(e,n,t,n.pendingProps);case 24:return er(n),a=Fn(Tn),e===null?(i=mu(),i===null&&(i=Qe,r=fu(),i.pooledCache=r,r.refCount++,r!==null&&(i.pooledCacheLanes|=t),i=r),n.memoizedState={parent:a,cache:i},pu(n),gi(n,Tn,i)):((e.lanes&t)!==0&&(yu(e,n),Vl(n,null,null,t),Yl()),i=e.memoizedState,r=n.memoizedState,i.parent!==a?(i={parent:a,cache:a},n.memoizedState=i,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=i),gi(n,Tn,a)):(a=r.cache,gi(n,Tn,a),a!==i.cache&&du(n,[Tn],t,!0))),On(e,n,n.pendingProps.children,t),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:pe&&eo(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:Xr(e,n),On(e,n,a.children,t),n.child;case 29:throw n.pendingProps}throw Error(c(156,n.tag))}function ti(e){e.flags|=4}function Ju(e,n,t,a,i){var r;if((r=(e.mode&32)!==0)&&(r=t===null?Mp(n,a):Mp(n,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),r){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(Ug())e.flags|=8192;else throw ir=so,gu}else e.flags&=-16777217}function ag(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!zp(n))if(Ug())e.flags|=8192;else throw ir=so,gu}function No(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Fe():536870912,e.lanes|=n,Wr|=n)}function Wl(e,n){if(!pe)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null}}function We(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var i=e.child;i!==null;)t|=i.lanes|i.childLanes,a|=i.subtreeFlags&1206910976,a|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)t|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function kb(e,n,t){var a=n.pendingProps;switch(su(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return We(n),null;case 1:return We(n),null;case 3:return t=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ja(Tn),At(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Br(n)?ti(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,cu())),We(n),null;case 26:var i=n.type,r=n.memoizedState;return e===null?(ti(n),r!==null?(We(n),ag(n,r)):(We(n),Ju(n,i,null,a,t))):r?r!==e.memoizedState?(ti(n),We(n),ag(n,r)):(We(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&ti(n),We(n),Ju(n,i,e,a,t)),null;case 27:if(kt(n),t=je.current,i=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&ti(n);else{if(!a){if(n.stateNode===null)throw Error(c(166));return We(n),n.subtreeFlags&=-33554433,null}e=_n.current,Br(n)?kh(n):(e=Ap(i,a,t),n.stateNode=e,ti(n))}return We(n),n.subtreeFlags&=-33554433,null;case 5:if(kt(n),i=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&ti(n);else{if(!a){if(n.stateNode===null)throw Error(c(166));return We(n),n.subtreeFlags&=-33554433,null}if(r=_n.current,Br(n))kh(n);else{var o=ss(je.current);switch(r){case 1:r=o.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:r=o.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":r=o.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":r=o.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":r=o.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof a.is=="string"?o.createElement("select",{is:a.is}):o.createElement("select"),a.multiple?r.multiple=!0:a.size&&(r.size=a.size);break;default:r=typeof a.is=="string"?o.createElement(i,{is:a.is}):o.createElement(i)}}r[En]=n,r[wn]=a;e:for(o=n.child;o!==null;){if(o.tag===5||o.tag===6)r.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===n)break e;for(;o.sibling===null;){if(o.return===null||o.return===n)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}n.stateNode=r;e:switch(Jn(r,i,a),i){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&ti(n)}}return We(n),n.subtreeFlags&=-33554433,Ju(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,t),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&ti(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(c(166));if(e=je.current,Br(n)){if(e=n.stateNode,t=n.memoizedProps,a=null,i=In,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}e[En]=n,e=!!(e.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||tp(e.nodeValue,t)),e||mi(n,!0)}else e=ss(e).createTextNode(a),e[En]=n,n.stateNode=e}return We(n),null;case 31:if(t=n.memoizedState,e===null||e.memoizedState!==null){if(a=Br(n),t!==null){if(e===null){if(!a)throw Error(c(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(557));e[En]=n}else Ki(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),e=!1}else t=cu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return n.flags&256?(Yt(n),n):(Yt(n),null);if((n.flags&128)!==0)throw Error(c(558))}return We(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=Br(n),a!==null&&a.dehydrated!==null){if(e===null){if(!i)throw Error(c(318));if(i=n.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(c(317));i[En]=n}else Ki(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),i=!1}else i=cu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return n.flags&256?(Yt(n),n):(Yt(n),null)}return Yt(n),(n.flags&128)!==0?(n.lanes=t,n):(t=a!==null,e=e!==null&&e.memoizedState!==null,t&&(a=n.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool),r=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(r=a.memoizedState.cachePool.pool),r!==i&&(a.flags|=2048)),t!==e&&t&&(n.child.flags|=8192),No(n,n.updateQueue),We(n),null);case 4:return At(),e===null&&Rd(n.stateNode.containerInfo),n.flags|=67108864,We(n),null;case 10:return Ja(n.type),We(n),null;case 19:if(Au(n),a=n.memoizedState,a===null)return We(n),null;if(i=(n.flags&128)!==0,r=a.rendering,r===null)if(i)Wl(a,!1);else{if(gn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(r=fo(e),r!==null){for(n.flags|=128,Wl(a,!1),e=r.updateQueue,n.updateQueue=e,No(n,e),n.subtreeFlags=0,e=t,t=n.child;t!==null;)Dh(t,e),t=t.sibling;return Xl(n,Wn.current&1|2),pe&&Wa(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&ne()>Io&&(n.flags|=128,i=!0,Wl(a,!1),n.lanes=4194304)}else{if(!i)if(e=fo(r),e!==null){if(n.flags|=128,i=!0,e=e.updateQueue,n.updateQueue=e,No(n,e),Wl(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!r.alternate&&!pe)return We(n),null}else 2*ne()-a.renderingStartTime>Io&&t!==536870912&&(n.flags|=128,i=!0,Wl(a,!1),n.lanes=4194304);a.isBackwards?(r.sibling=n.child,n.child=r):(e=a.last,e!==null?e.sibling=r:n.child=r,a.last=r)}if(a.tail!==null){e=a.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=ne(),e.sibling=null,r=Wn.current,r=i?r&1|2:r&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||pe?Xl(n,r):(t=r,fe(Zn,n),fe(Wn,t),it===null&&(it=n)),pe&&Wa(n,a.treeForkCount),e}return We(n),null;case 22:case 23:return Yt(n),_u(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?(t&536870912)!==0&&(n.flags&128)===0&&(We(n),n.subtreeFlags&6&&(n.flags|=8192)):We(n),t=n.updateQueue,t!==null&&No(n,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==t&&(n.flags|=2048),e!==null&&C(tr),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),Ja(Tn),We(n),null;case 25:return null;case 30:return n.flags|=33554432,We(n),null}throw Error(c(156,n.tag))}function Lb(e,n){switch(su(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ja(Tn),At(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return kt(n),null;case 31:if(n.memoizedState!==null){if(Yt(n),n.alternate===null)throw Error(c(340));Ki()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Yt(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(c(340));Ki()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Au(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return At(),null;case 10:return Ja(n.type),null;case 22:case 23:return Yt(n),_u(),e!==null&&C(tr),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Ja(Tn),null;case 25:return null;default:return null}}function ig(e,n){switch(su(n),n.tag){case 3:Ja(Tn),At();break;case 26:case 27:case 5:kt(n);break;case 4:At();break;case 31:n.memoizedState!==null&&Yt(n);break;case 13:Yt(n);break;case 19:Au(n);break;case 10:Ja(n.type);break;case 22:case 23:Yt(n),_u(),e!==null&&C(tr);break;case 24:Ja(Tn)}}function Kl(e,n){try{var t=n.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var i=a.next;t=i;do{if((t.tag&e)===e){a=void 0;var r=t.create,o=t.inst;a=r(),o.destroy=a}t=t.next}while(t!==i)}}catch(h){Ie(n,n.return,h)}}function Ai(e,n,t){try{var a=n.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var r=i.next;a=r;do{if((a.tag&e)===e){var o=a.inst,h=o.destroy;if(h!==void 0){o.destroy=void 0,i=n;var g=t,S=h;try{S()}catch(N){Ie(i,g,N)}}}a=a.next}while(a!==r)}}catch(N){Ie(n,n.return,N)}}function rg(e){var n=e.updateQueue;if(n!==null){var t=e.stateNode;try{Fh(n,t)}catch(a){Ie(e,e.return,a)}}}function lg(e,n,t){t.props=sr(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(a){Ie(e,n,a)}}function Ca(e,n){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var i=e.stateNode,r=Pa(e.memoizedProps,i);(i.ref===null||i.ref.name!==r)&&(i.ref=hp(r)),a=i.ref;break;case 7:if(e.stateNode===null){var o=new Ft(e);j(e.child,!1,T0,o,void 0,void 0),e.stateNode=o}a=e.stateNode;break;default:a=e.stateNode}typeof t=="function"?e.refCleanup=t(a):t.current=a}}catch(h){Ie(e,n,h)}}function Kn(e,n){var t=e.ref,a=e.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(i){Ie(e,n,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(i){Ie(e,n,i)}else t.current=null}function Co(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var t=0;t<n.length;t++)bp(e.stateNode,n[t])}function sg(e){for(var n=e.return;n!==null&&(ed(n)&&bp(e.stateNode,n.stateNode),!$u(n));)n=n.return}function Jl(e){for(var n=e.return;n!==null&&(ed(n)&&N0(e.stateNode,n.stateNode),!$u(n));)n=n.return}function $u(e){return e.tag===5||e.tag===3||e.tag===27}function ed(e){return e&&e.tag===7&&e.stateNode!==null}function nd(e){var n=e.type,t=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break e;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(i){Ie(e,e.return,i)}}function td(e,n,t){try{var a=e.stateNode;o0(a,e.type,t,n),a[wn]=n}catch(i){Ie(e,e.return,i)}}function og(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Di(e.type)||e.tag===4}function ad(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||og(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Di(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function id(e,n,t,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,n?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(i,n):(n=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.appendChild(i),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=wa)),Co(e,a),Ce=!0;else if(i!==4&&(i===27&&(Co(e,a),a=null,Di(e.type)&&(t=e.stateNode,n=null)),e=e.child,e!==null))for(id(e,n,t,a),e=e.sibling;e!==null;)id(e,n,t,a),e=e.sibling}function jo(e,n,t,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,n?t.insertBefore(i,n):t.appendChild(i),Co(e,a),Ce=!0;else if(i!==4&&(i===27&&(Co(e,a),a=null,Di(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(jo(e,n,t,a),e=e.sibling;e!==null;)jo(e,n,t,a),e=e.sibling}function cg(e){var n=e.stateNode,t=e.memoizedProps;try{for(var a=e.type,i=n.attributes;i.length;)n.removeAttributeNode(i[0]);Jn(n,a,t),n[En]=e,n[wn]=t}catch(r){Ie(e,e.return,r)}}var Do=!1,Vt=null;function ug(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Do=!0)}var ja=null;function dg(){var e=ja;return ja=null,e}var Ct=0;function Qr(e,n,t,a,i){return Ct=0,fg(e.child,n,t,a,i)}function fg(e,n,t,a,i){for(var r=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(a!==null){var h=Gd(o);a.push(h),h.view&&(r=!0)}else r||Gd(o).view&&(r=!0);Do=!0,dp(o,Ct===0?n:n+"_"+Ct,t),Ct++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||fg(e.child,n,t,a,i)&&(r=!0));e=e.sibling}return r}function Da(e,n){for(;e!==null;)e.tag===5?fp(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Da(e.child,n)),e=e.sibling}function Mo(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Mo(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(c(544));var t=n.name;n=Fa(n.default,n.share),n!=="none"&&(Qr(e,t,n,null,!1)||Da(e.child,!1))}e=e.sibling}}function rd(e,n){if(e.tag===30){var t=e.stateNode,a=e.memoizedProps,i=Pa(a,t),r=Fa(a.default,t.paired?a.share:a.enter);r!=="none"?Qr(e,i,r,null,!1)?(Mo(e),t.paired||n||el(e,a.onEnter)):Da(e.child,!1):Mo(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)rd(e,n),e=e.sibling;else Mo(e)}function ld(e){if(Vt!==null&&Vt.size!==0){var n=Vt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var i=n.get(a);if(i!==void 0){var r=Fa(t.default,t.share);if(r!=="none"&&(Qr(e,a,r,null,!1)?(r=e.stateNode,i.paired=r,r.paired=i,el(e,t.onShare)):Da(e.child,!1)),n.delete(a),n.size===0)break}}}ld(e)}e=e.sibling}}}function sd(e){if(e.tag===30){var n=e.memoizedProps,t=Pa(n,e.stateNode),a=Vt!==null?Vt.get(t):void 0,i=Fa(n.default,a!==void 0?n.share:n.exit);i!=="none"&&(Qr(e,t,i,null,!1)?a!==void 0?(i=e.stateNode,a.paired=i,i.paired=a,Vt.delete(t),el(e,n.onShare)):el(e,n.onExit):Da(e.child,!1)),Vt!==null&&ld(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)sd(e),e=e.sibling;else Vt!==null&&ld(e)}function hg(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=Pa(n,e.stateNode);n=Fa(n.default,n.update),e.flags&=-5,n!=="none"&&Qr(e,t,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&hg(e);e=e.sibling}}function od(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,Da(e.child,!1))}od(e)}e=e.sibling}}function zo(e){if(e.tag===30)e.stateNode.paired=null,Da(e.child,!1),od(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)zo(e),e=e.sibling;else od(e)}function mg(e){for(e=e.child;e!==null;)e.tag===30?Da(e.child,!1):(e.subtreeFlags&33554432)!==0&&mg(e),e=e.sibling}function cd(e,n,t,a,i,r,o){for(var h=!1;n!==null;){if(n.tag===5){var g=n.stateNode;if(r!==null&&Ct<r.length){var S=r[Ct],N=Gd(g);(S.view||N.view)&&(h=!0);var z;if(z=(e.flags&4)===0)if(N.clip)z=!0;else{z=S.rect;var b=N.rect;z=z.y!==b.y||z.x!==b.x||z.height!==b.height||z.width!==b.width}z&&(e.flags|=4),N.abs?N=!S.abs:(S=S.rect,N=N.rect,N=S.height!==N.height||S.width!==N.width),N&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&dp(g,Ct===0?t:t+"_"+Ct,i),h&&(e.flags&4)!==0||(ja===null&&(ja=[]),ja.push(g,Ct===0?a:a+"_"+Ct,n.memoizedProps)),Ct++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&o?e.flags|=n.flags&32:cd(e,n.child,t,a,i,r,o)&&(h=!0));n=n.sibling}return h}function gg(e,n){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=e.stateNode,i=Pa(t,a),r=Fa(t.default,t.update),o;o=e.memoizedState,e.memoizedState=null,a=e;var h=e.child;Ct=0,i=cd(a,h,i,i,r,o,!1),(e.flags&4)!==0&&i&&el(e,t.onUpdate)}else(e.subtreeFlags&33554432)!==0&&gg(e);e=e.sibling}}var Hn=!1,ke=!1,Ma=!1,ud=!1,pg=typeof WeakSet=="function"?WeakSet:Set,Gn=null,za=!1,$l=!1,Ro=!1,dd=!1;function Ub(e,n,t){if(e=e.containerInfo,Ld=ul,e=xh(e),Kc(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var i=a.getSelection&&a.getSelection();if(i&&i.rangeCount!==0){a=i.anchorNode;var r=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{a.nodeType,o.nodeType}catch{a=null;break e}var h=0,g=-1,S=-1,N=0,z=0,b=e,T=null;n:for(;;){for(var B;b!==a||r!==0&&b.nodeType!==3||(g=h+r),b!==o||i!==0&&b.nodeType!==3||(S=h+i),b.nodeType===3&&(h+=b.nodeValue.length),(B=b.firstChild)!==null;)T=b,b=B;for(;;){if(b===e)break n;if(T===a&&++N===r&&(g=h),T===o&&++z===i&&(S=h),(B=b.nextSibling)!==null)break;b=T,T=b.parentNode}b=B}a=g===-1||S===-1?null:{start:g,end:S}}else a=null}a=a||{start:0,end:0}}else a=null;for(Ud={focusedElem:e,selectionRange:a},ul=!1,t=(t&335544064)===t,Gn=n,n=t?9270:1024;Gn!==null;){if(e=Gn,t&&(a=e.deletions,a!==null))for(r=0;r<a.length;r++)t&&sd(a[r]);if(e.alternate===null&&(e.flags&2)!==0)t&&ug(e),Oo(t);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&sd(a),Oo(t);continue}else if(a!==null&&a.memoizedState!==null){t&&ug(e),Oo(t);continue}}a=e.child,(e.subtreeFlags&n)!==0&&a!==null?(a.return=e,Gn=a):(t&&hg(e),Oo(t))}}Vt=null}function Oo(e){for(;Gn!==null;){var n=Gn,t=e,a=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&a!==null){t=void 0,i=a.memoizedProps,a=a.memoizedState;var r=n.stateNode;try{var o=sr(n.type,i);t=r.getSnapshotBeforeUpdate(o,a),r.__reactInternalSnapshotBeforeUpdate=t}catch(h){Ie(n,n.return,h)}}break;case 3:if((i&1024)!==0){if(a=n.stateNode.containerInfo,t=a.nodeType,t===9)Vd(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Vd(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=Pa(a.memoizedProps,a.stateNode),i=n.memoizedProps,i=Fa(i.default,i.update),i!=="none"&&Qr(a,t,i,a.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(c(163))}if(a=n.sibling,a!==null){a.return=n.return,Gn=a;break}Gn=n.return}}function yg(e,n,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:Ra(e,t),a&4&&Kl(5,t);break;case 1:if(Ra(e,t),a&4)if(e=t.stateNode,n===null)try{e.componentDidMount()}catch(o){Ie(t,t.return,o)}else{var i=sr(t.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(i,n,e.__reactInternalSnapshotBeforeUpdate)}catch(o){Ie(t,t.return,o)}}a&64&&rg(t),a&512&&Ca(t,t.return);break;case 3:if(Ra(e,t),a&64&&(e=t.updateQueue,e!==null)){if(n=null,t.child!==null)switch(t.child.tag){case 27:case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}try{Fh(e,n)}catch(o){Ie(t,t.return,o)}}break;case 27:n===null&&a&4&&cg(t);case 26:case 5:Ra(e,t),n===null&&a&4&&nd(t),a&512&&Ca(t,t.return);break;case 12:Ra(e,t);break;case 31:Ra(e,t),a&4&&_g(e,t);break;case 13:Ra(e,t),a&4&&Sg(e,t),a&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=Zb.bind(null,t),D0(e,t))));break;case 22:if(a=t.memoizedState!==null||Hn,!a){var r=n!==null&&n.memoizedState!==null||ke;n=Hn,i=ke,Hn=a,(ke=r)&&!i?(a=2,(t.subtreeFlags&8772)!==0&&(a|=1),ga(e,t,a)):Ra(e,t),Hn=n,ke=i}break;case 30:Ra(e,t),a&512&&Ca(t,t.return);break;case 7:a&512&&Ca(t,t.return);default:Ra(e,t)}}function fd(e,n){for(e=e.child;e!==null;)vg(e,n),e=e.sibling}function vg(e,n){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(n){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var i=e.stateNode,r=e.memoizedProps.style,o=r!=null&&r.hasOwnProperty("display")?r.display:null;i.style.display=o==null||typeof o=="boolean"?"":(""+o).trim()}}catch(g){Ie(e,e.return,g)}hd(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Ce=!0}catch(g){Ie(e,e.return,g)}break;case 18:try{var h=e.stateNode;n?up(h,!0):up(e.stateNode,!1)}catch(g){Ie(e,e.return,g)}break;case 22:case 23:e.memoizedState===null&&fd(e,n);break;default:fd(e,n)}}function hd(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,a=n;switch(t.tag){case 4:vg(t,a);break e;case 22:t.memoizedState===null&&hd(t,a);break e;default:hd(t,a)}}e=e.sibling}}function bg(e){var n=e.alternate;n!==null&&(e.alternate=null,bg(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Bs(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ln=null,jt=!1;function ha(e,n,t){for(t=t.child;t!==null;)xg(e,n,t),t=t.sibling}function xg(e,n,t){if(F&&typeof F.onCommitFiberUnmount=="function")try{F.onCommitFiberUnmount(ae,t)}catch{}switch(t.tag){case 26:ke||Kn(t,n),ha(e,n,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!ke&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:ke||Kn(t,n),Jl(t);var a=ln,i=jt;Di(t.type)&&(ln=t.stateNode,jt=!1),ha(e,n,t),Ep(t.stateNode,t.type,t.memoizedProps),ln=a,jt=i;break;case 5:ke||Kn(t,n),Jl(t);case 6:if(t.tag===6&&Jl(t),a=ln,i=jt,ln=null,ha(e,n,t),ln=a,jt=i,ln!==null)if(jt)try{(ln.nodeType===9?ln.body:ln.nodeName==="HTML"?ln.ownerDocument.body:ln).removeChild(t.stateNode),Ce=!0}catch(r){Ie(t,n,r)}else try{ln.removeChild(t.stateNode),Ce=!0}catch(r){Ie(t,n,r)}break;case 18:ln!==null&&(jt?(e=ln,cp(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),dl(e)):cp(ln,t.stateNode));break;case 4:a=ln,i=jt,ln=t.stateNode.containerInfo,jt=!0,ha(e,n,t),ln=a,jt=i;break;case 0:case 11:case 14:case 15:Ai(2,t,n),ke||Ai(4,t,n),ha(e,n,t);break;case 1:ke||(Kn(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"&&lg(t,n,a)),ha(e,n,t);break;case 21:ha(e,n,t);break;case 22:ke=(a=ke)||t.memoizedState!==null,ha(e,n,t),ke=a;break;case 30:Kn(t,n),ha(e,n,t);break;case 7:ke||Kn(t,n),ha(e,n,t);break;default:ha(e,n,t)}}function _g(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{dl(e)}catch(t){Ie(n,n.return,t)}}}function Sg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{dl(e)}catch(t){Ie(n,n.return,t)}}function Bb(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new pg),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new pg),n;default:throw Error(c(435,e.tag))}}function ko(e,n){var t=Bb(e);n.forEach(function(a){if(!t.has(a)){t.add(a);var i=Wb.bind(null,e,a);a.then(i,i)}})}function ut(e,n,t){var a=n.deletions;if(a!==null)for(var i=0;i<a.length;i++){var r=a[i],o=e,h=n,g=h;e:for(;g!==null;){switch(g.tag){case 27:if(Di(g.type)){ln=g.stateNode,jt=!1;break e}break;case 5:ln=g.stateNode,jt=!1;break e;case 3:case 4:ln=g.stateNode.containerInfo,jt=!0;break e}g=g.return}if(ln===null)throw Error(c(160));xg(o,h,r),ln=null,jt=!1,o=r.alternate,o!==null&&(o.return=null),r.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Ag(n,e,t),n=n.sibling}var ma=null;function Ag(e,n,t){var a=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var r=0;r<a.length;r++){var o=a[r];o.ref.impl=o.nextImpl}ut(n,e,t),dt(e),i&4&&(Ai(3,e,e.return),Kl(3,e),Ai(5,e,e.return));break;case 1:ut(n,e,t),dt(e),i&512&&(ke||a===null||Kn(a,a.return)),i&64&&Hn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:if(r=ma,ut(n,e,t),dt(e),i&512&&(ke||a===null||Kn(a,a.return)),i&4)if(i=a!==null?a.memoizedState:null,t=e.memoizedState,a===null)if(t===null)if(e.stateNode===null)if(Hn)e.stateNode=lp(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,t=e.memoizedProps,i=r.ownerDocument||r;n:switch(n){case"title":a=i.getElementsByTagName("title")[0],(!a||a[wl]||a[En]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=i.createElement(n),i.head.insertBefore(a,i.querySelector("head > title"))),Jn(a,n,t),a[En]=e,Bn(a),n=a;break e;case"link":if(r=Dp("link","href",i).get(n+(t.href||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){r.splice(o,1);break n}}a=i.createElement(n),Jn(a,n,t),i.head.appendChild(a);break;case"meta":if(r=Dp("meta","content",i).get(n+(t.content||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){r.splice(o,1);break n}}a=i.createElement(n),Jn(a,n,t),i.head.appendChild(a);break;default:throw Error(c(468,n))}a[En]=e,Bn(a),n=a}e.stateNode=n}else Hn||Kd(r,e.type,e.stateNode);else e.stateNode=jp(r,t,e.memoizedProps);else i!==t?(i===null?(n=a.stateNode,n===null||ke||n.parentNode.removeChild(n)):i.count--,t===null?Hn||Kd(r,e.type,e.stateNode):jp(r,t,e.memoizedProps)):t===null&&e.stateNode!==null&&td(e,e.memoizedProps,a.memoizedProps);break;case 27:ut(n,e,t),dt(e),i&512&&(ke||a===null||Kn(a,a.return)),a!==null&&i&4&&td(e,e.memoizedProps,a.memoizedProps);break;case 5:if(r=Ma,Ma=!1,ut(n,e,t),Ma=r,dt(e),i&512&&(ke||a===null||Kn(a,a.return)),e.flags&32){n=e.stateNode;try{Cr(n,""),Ce=!0}catch(N){Ie(e,e.return,N)}}i&4&&e.stateNode!=null&&(n=e.memoizedProps,td(e,n,a!==null?a.memoizedProps:n)),i&1024&&(ud=!0);break;case 6:if(ut(n,e,t),dt(e),i&4){if(e.stateNode===null)throw Error(c(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n,Ce=!0}catch(N){Ie(e,e.return,N)}}break;case 3:if(Ce=!1,Wo=null,r=ma,ma=os(n.containerInfo),ut(n,e,t),ma=r,dt(e),i&4&&a!==null&&a.memoizedState.isDehydrated)try{dl(n.containerInfo)}catch(N){Ie(e,e.return,N)}ud&&(ud=!1,Eg(e)),Ce=!1;break;case 4:i=Ma,Ma=Hn,a=Vf(),r=ma,ma=os(e.stateNode.containerInfo),ut(n,e,t),dt(e),ma=r,Ce&&$l&&(Ro=!0),Ce=a,Ma=i;break;case 12:ut(n,e,t),dt(e);break;case 31:ut(n,e,t),dt(e),i&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ko(e,n)));break;case 13:ut(n,e,t),dt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Bo=ne()),i&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ko(e,n)));break;case 22:r=e.memoizedState!==null,o=a!==null&&a.memoizedState!==null;var h=Hn,g=ke,S=Ma;Hn=h||r,Ma=S||r,ke=g||o,ut(n,e,t),ke=g,Ma=S,Hn=h,dt(e),i&8192&&(n=e.stateNode,n._visibility=r?n._visibility&-2:n._visibility|1,!r||a===null||o||Hn||ke||(n=o||ke,t=Hn,a=ke,Hn=r||Hn,ke=n,Ei(e,2),Hn=t,ke=a),!r&&Ma||fd(e,r)),i&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,ko(e,t))));break;case 19:ut(n,e,t),dt(e),i&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ko(e,n)));break;case 30:i&512&&(ke||a===null||Kn(a,a.return)),i=Vf(),r=$l,o=(t&335544064)===t,h=e.memoizedProps,$l=o&&Fa(h.default,h.update)!=="none",ut(n,e,t),dt(e),o&&a!==null&&Ce&&(e.flags|=4),$l=r,Ce=i;break;case 21:break;case 7:i&512&&(ke||a===null||Kn(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:ut(n,e,t),dt(e)}}function dt(e){var n=e.flags;if(n&2){try{for(var t,a=e.return;a!==null;){if(og(a)){t=a;break}a=a.return}a=null;for(var i=e.return;i!==null;){if(ed(i)){var r=i.stateNode;a===null?a=[r]:a.push(r)}if($u(i))break;i=i.return}var o=a;if(t==null)throw Error(c(160));switch(t.tag){case 27:var h=t.stateNode,g=ad(e);jo(e,g,h,o);break;case 5:var S=t.stateNode;t.flags&32&&(Cr(S,""),t.flags&=-33);var N=ad(e);jo(e,N,S,o);break;case 3:case 4:var z=t.stateNode.containerInfo,b=ad(e);id(e,b,z,o);break;default:throw Error(c(161))}}catch(T){Ie(e,e.return,T)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Eg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Eg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,ul=!0,n.reset(),ul=!1),e=e.sibling}}function Pr(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)wg(n,e),n=n.sibling;else gg(n)}function wg(e,n){var t=e.alternate;if(t===null)rd(e,!1);else switch(e.tag){case 3:if(dd=za=!1,dg(),Pr(n,e),!za&&!Ro){if(e=ja,e!==null)for(var a=0;a<e.length;a+=3){t=e[a];var i=e[a+1];fp(t,e[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),dd=!0}ja=null;break;case 5:Pr(n,e);break;case 4:a=za,za=!1,Pr(n,e),za&&(Ro=!0),za=a;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?rd(e,!1):Pr(n,e));break;case 30:a=za,i=dg(),za=!1,Pr(n,e),za&&(e.flags|=4);var r=e.memoizedProps,o=e.stateNode;n=Pa(r,o),o=Pa(t.memoizedProps,o);var h=Fa(r.default,r.update);h==="none"?n=!1:(r=t.memoizedState,t.memoizedState=null,t=e.child,Ct=0,n=cd(e,t,n,o,h,r,!0),Ct!==(r===null?0:r.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(el(e,e.memoizedProps.onUpdate),ja=i):i!==null&&(i.push.apply(i,ja),ja=i),za=(e.flags&32)!==0?!0:a;break;default:Pr(n,e)}}function Ra(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)yg(e,n.alternate,n),n=n.sibling}function Ei(e,n){for(e=e.child;e!==null;){var t=e,a=n;switch(t.tag){case 0:case 11:case 14:case 15:Ai(4,t,t.return),Ei(t,a);break;case 1:Kn(t,t.return);var i=t.stateNode;typeof i.componentWillUnmount=="function"&&lg(t,t.return,i),Ei(t,a);break;case 27:(a&2)!==0&&Ep(t.stateNode,t.type,t.memoizedProps);case 5:Kn(t,t.return),t.tag!==5&&t.tag!==27||Jl(t),Ei(t,a);break;case 6:Jl(t);break;case 26:Kn(t,t.return),i=t.stateNode,t.memoizedState!==null||i===null||ke||i.parentNode.removeChild(i),Ei(t,a);break;case 22:t.memoizedState===null&&Ei(t,a);break;case 30:Kn(t,t.return),Ei(t,a);break;case 7:Kn(t,t.return);default:Ei(t,a)}e=e.sibling}}function ga(e,n,t){for(t=(n.subtreeFlags&8772)!==0?t:t&-2,n=n.child;n!==null;){var a=n.alternate,i=e,r=n,o=r.flags,h=(t&1)!==0;switch(r.tag){case 0:case 11:case 15:ga(i,r,t),Kl(4,r);break;case 1:if(ga(i,r,t),a=r,i=a.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(N){Ie(a,a.return,N)}if(a=r,i=a.updateQueue,i!==null){var g=a.stateNode;try{var S=i.shared.hiddenCallbacks;if(S!==null)for(i.shared.hiddenCallbacks=null,i=0;i<S.length;i++)Ph(S[i],g)}catch(N){Ie(a,a.return,N)}}h&&o&64&&rg(r),Ca(r,r.return);break;case 27:(t&2)!==0&&cg(r);case 5:r.tag!==5&&r.tag!==27||sg(r),ga(i,r,t),h&&a===null&&o&4&&nd(r),Ca(r,r.return);break;case 6:sg(r);break;case 26:g=r.stateNode,r.memoizedState!==null||g===null||Hn||Kd(os(g.ownerDocument),r.type,g),ga(i,r,t),h&&a===null&&o&4&&nd(r),Ca(r,r.return);break;case 12:ga(i,r,t);break;case 31:ga(i,r,t),h&&o&4&&_g(i,r);break;case 13:ga(i,r,t),h&&o&4&&Sg(i,r);break;case 22:r.memoizedState===null&&ga(i,r,t),Ca(r,r.return);break;case 30:ga(i,r,t),Ca(r,r.return);break;case 7:Ca(r,r.return);default:ga(i,r,t)}n=n.sibling}}function md(e,n){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&Bl(t))}function gd(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Bl(e))}function ia(e,n,t,a){var i=(t&335544064)===t;if(n.subtreeFlags&(i?10262:10256))for(n=n.child;n!==null;)Tg(e,n,t,a),n=n.sibling;else i&&mg(n)}function Tg(e,n,t,a){var i=(t&335544064)===t;i&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&zo(n);var r=n.flags;switch(n.tag){case 0:case 11:case 15:ia(e,n,t,a),r&2048&&Kl(9,n);break;case 1:ia(e,n,t,a);break;case 3:ia(e,n,t,a),i&&dd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,n.alternate!==null&&(r=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==r&&(n.refCount++,r!=null&&Bl(r)));break;case 12:if(r&2048){ia(e,n,t,a),r=n.stateNode;try{var o=n.memoizedProps,h=o.id,g=o.onPostCommit;typeof g=="function"&&g(h,n.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(S){Ie(n,n.return,S)}}else ia(e,n,t,a);break;case 31:ia(e,n,t,a);break;case 13:ia(e,n,t,a);break;case 23:break;case 22:o=n.stateNode,h=n.alternate,n.memoizedState!==null?(i&&h!==null&&h.memoizedState===null&&zo(h),o._visibility&2?ia(e,n,t,a):es(e,n)):(i&&h!==null&&h.memoizedState!==null&&zo(n),o._visibility&2?ia(e,n,t,a):(o._visibility|=2,Fr(e,n,t,a,(n.subtreeFlags&10256)!==0||!1))),r&2048&&md(h,n);break;case 24:ia(e,n,t,a),r&2048&&gd(n.alternate,n);break;case 30:i&&(r=n.alternate,r!==null&&(Da(r.child,!0),Da(n.child,!0))),ia(e,n,t,a);break;default:ia(e,n,t,a)}}function Fr(e,n,t,a,i){for(i=i&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var r=e,o=n,h=t,g=a,S=o.flags;switch(o.tag){case 0:case 11:case 15:Fr(r,o,h,g,i),Kl(8,o);break;case 23:break;case 22:var N=o.stateNode;o.memoizedState!==null?N._visibility&2?Fr(r,o,h,g,i):es(r,o):(N._visibility|=2,Fr(r,o,h,g,i)),i&&S&2048&&md(o.alternate,o);break;case 24:Fr(r,o,h,g,i),i&&S&2048&&gd(o.alternate,o);break;default:Fr(r,o,h,g,i)}n=n.sibling}}function es(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var t=e,a=n,i=a.flags;switch(a.tag){case 22:es(t,a),i&2048&&md(a.alternate,a);break;case 24:es(t,a),i&2048&&gd(a.alternate,a);break;default:es(t,a)}n=n.sibling}}var or=8192;function cr(e,n,t){if(e.subtreeFlags&or)for(e=e.child;e!==null;)Ng(e,n,t),e=e.sibling}function Ng(e,n,t){switch(e.tag){case 26:cr(e,n,t),e.flags&or&&(e.memoizedState!==null?V0(t,ma,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&Op(t,e)));break;case 5:cr(e,n,t),e.flags&or&&(e=e.stateNode,(n&335544128)===n&&Op(t,e));break;case 3:case 4:var a=ma;ma=os(e.stateNode.containerInfo),cr(e,n,t),ma=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=or,or=16777216,cr(e,n,t),or=a):cr(e,n,t));break;case 30:if((e.flags&or)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var i=e.stateNode;i.paired=null,Vt===null&&(Vt=new Map),Vt.set(a,i)}cr(e,n,t);break;default:cr(e,n,t)}}function Cg(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function ns(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];Gn=a,Dg(a,e)}Cg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)jg(e),e=e.sibling}function jg(e){switch(e.tag){case 0:case 11:case 15:ns(e),e.flags&2048&&Ai(9,e,e.return);break;case 3:ns(e);break;case 12:ns(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Lo(e)):ns(e);break;default:ns(e)}}function Lo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];Gn=a,Dg(a,e)}Cg(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Ai(8,n,n.return),Lo(n);break;case 22:t=n.stateNode,t._visibility&2&&(t._visibility&=-3,Lo(n));break;default:Lo(n)}e=e.sibling}}function Dg(e,n){for(;Gn!==null;){var t=Gn;switch(t.tag){case 0:case 11:case 15:Ai(8,t,n);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Bl(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,Gn=a;else e:for(t=e;Gn!==null;){a=Gn;var i=a.sibling,r=a.return;if(bg(a),a===t){Gn=null;break e}if(i!==null){i.return=r,Gn=i;break e}Gn=r}}}var Ib={getCacheForType:function(e){var n=Fn(Tn),t=n.data.get(e);return t===void 0&&(t=e(),n.data.set(e,t)),t},cacheSignal:function(){return Fn(Tn).controller.signal}},Hb=typeof WeakMap=="function"?WeakMap:Map,De=0,Qe=null,xe=null,Ae=0,Be=0,Xt=null,wi=!1,Zr=!1,pd=!1,ai=0,gn=0,Ti=0,ur=0,Uo=0,Qt=0,Wr=0,ts=null,Dt=null,yd=!1,Bo=0,Mg=0,Io=1/0,Ho=null,Ni=null,on=0,pa=null,dr=null,Oa=0,vd=0,bd=null,zg=null,Kr=null,Jr=null,$r=null,as=0,Go=null;function Pt(){return(De&2)!==0&&Ae!==0?Ae&-Ae:q.T!==null?jd():hn()}function Rg(){if(Qt===0)if((Ae&536870912)===0||pe){var e=me;me<<=1,(me&3932160)===0&&(me=262144),Qt=e}else Qt=536870912;return e=Zn.current,e!==null&&(e.flags|=32),Qt}function el(e,n){if(n!=null){var t=e.stateNode,a=t.ref;a===null&&(a=t.ref=hp(Pa(e.memoizedProps,t))),Jr===null&&(Jr=[]),Jr.push(n.bind(null,a))}}function Mt(e,n,t){(e===Qe&&(Be===2||Be===9)||e.cancelPendingCommit!==null)&&(nl(e,0),Ci(e,Ae,Qt,!1)),at(e,t),((De&2)===0||e!==Qe)&&(e===Qe&&((De&2)===0&&(ur|=t),gn===4&&Ci(e,Ae,Qt,!1)),ka(e))}function Og(e,n,t){if((De&6)!==0)throw Error(c(327));var a=!t&&(n&127)===0&&(n&e.expiredLanes)===0||Re(e,n),i=a?Yb(e,n):_d(e,n,!0),r=a;do{if(i===0){Zr&&!a&&Ci(e,n,0,!1);break}else{if(t=e.current.alternate,r&&!Gb(t)){i=_d(e,n,!1),r=!1;continue}if(i===2){if(r=n,e.errorRecoveryDisabledLanes&r)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){n=o;e:{var h=e;i=ts;var g=h.current.memoizedState.isDehydrated;if(g&&(nl(h,o).flags|=256),o=_d(h,o,!1),o!==2&&o!==6){if(pd&&!g){h.errorRecoveryDisabledLanes|=r,ur|=r,i=4;break e}r=Dt,Dt=i,r!==null&&(Dt===null?Dt=r:Dt.push.apply(Dt,r))}i=o}if(r=!1,i!==2)continue}}if(i===1){nl(e,0),Ci(e,n,0,!0);break}e:{switch(a=e,r=i,r){case 0:case 1:throw Error(c(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ci(a,n,Qt,!wi);break e;case 2:Dt=null;break;case 3:case 5:break;default:throw Error(c(329))}if((n&62914560)===n&&(i=Bo+300-ne(),10<i)){if(Ci(a,n,Qt,!wi),Xe(a,0,!0)!==0)break e;Oa=n,a.timeoutHandle=Hd(kg.bind(null,a,t,Dt,Ho,yd,n,Qt,ur,Wr,wi,r,"Throttled",-0,0),i);break e}kg(a,t,Dt,Ho,yd,n,Qt,ur,Wr,wi,r,null,-0,0)}}break}while(!0);ka(e)}function kg(e,n,t,a,i,r,o,h,g,S,N,z,b,T){e.timeoutHandle=-1;var B=n.subtreeFlags,X=(r&335544064)===r;if(z=null,(X||B&8192||(B&16785408)===16785408)&&(z={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:wa},Vt=null,Ng(n,r,z),X&&(B=z,X=e.containerInfo,X=(X.nodeType===9?X:X.ownerDocument).__reactViewTransition,X!=null&&(B.count++,B.waitingForViewTransition=!0,B=ds.bind(B),X.finished.then(B,B))),B=(r&62914560)===r?Bo-ne():(r&4194048)===r?Mg-ne():0,B=X0(z,B),B!==null)){Oa=r,e.cancelPendingCommit=B(Yg.bind(null,e,n,r,t,a,i,o,h,g,S,N,z,null,b,T)),Ci(e,r,o,!S);return}Yg(e,n,r,t,a,i,o,h,g,S,N,z)}function Gb(e){for(var n=e;;){var t=n.tag;if((t===0||t===11||t===15)&&n.flags&16384&&(t=n.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var i=t[a],r=i.getSnapshot;i=i.value;try{if(!qt(r(),i))return!1}catch{return!1}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ci(e,n,t,a){n=Oe(e,n),n&=~Uo,n&=~ur,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var i=n;0<i;){var r=31-O(i),o=1<<r;a[r]=-1,i&=~o}t!==0&&Sn(e,t,n)}function qo(){return(De&6)===0?(is(0),!1):!0}function xd(){if(xe!==null){if(Be===0)var e=xe.return;else e=xe,Ka=Ji=null,Cu(e),Gr=null,Gl=0,e=xe;for(;e!==null;)ig(e.alternate,e),e=e.return;xe=null}}function nl(e,n){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,d0(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),Oa=0,xd(),Qe=e,xe=t=Za(e.current,null),Ae=n,Be=0,Xt=null,wi=!1,Zr=Re(e,n),pd=!1,Wr=Qt=Uo=ur=Ti=gn=0,Dt=ts=null,yd=!1,ai=Oe(e,n),Zs(),t}function Lg(e,n){oe=null,q.H=_o,n===Hr||n===lo?(n=Yh(),Be=3):n===gu?(n=Yh(),Be=4):Be=n===Yu?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Xt=n,xe===null&&(gn=1,So(e,ea(n,e.current)))}function Ug(){var e=Zn.current;return e===null?!0:(Ae&4194048)===Ae?it===null:(Ae&62914560)===Ae||(Ae&536870912)!==0?e===it:!1}function Bg(){var e=q.H;return q.H=_o,e===null?_o:e}function Ig(){var e=q.A;return q.A=Ib,e}function Yo(){gn=4,wi||(Ae&4194048)!==Ae&&Zn.current!==null||(Zr=!0),(Ti&134217727)===0&&(ur&134217727)===0||Qe===null||Ci(Qe,Ae,Qt,!1)}function _d(e,n,t){var a=De;De|=2;var i=Bg(),r=Ig();(Qe!==e||Ae!==n)&&(Ho=null,nl(e,n)),n=!1;var o=gn;e:do try{if(Be!==0&&xe!==null){var h=xe,g=Xt;switch(Be){case 8:xd(),o=6;break e;case 3:case 2:case 9:case 6:Zn.current===null&&(n=!0);var S=Be;if(Be=0,Xt=null,tl(e,h,g,S),t&&Zr){o=0;break e}break;default:S=Be,Be=0,Xt=null,tl(e,h,g,S)}}qb(),o=gn;break}catch(N){Lg(e,N)}while(!0);return n&&e.shellSuspendCounter++,Ka=Ji=null,De=a,q.H=i,q.A=r,xe===null&&(Qe=null,Ae=0,Zs()),o}function qb(){for(;xe!==null;)Hg(xe)}function Yb(e,n){var t=De;De|=2;var a=Bg(),i=Ig();Qe!==e||Ae!==n?(Ho=null,Io=ne()+500,nl(e,n)):Zr=Re(e,n);e:do try{if(Be!==0&&xe!==null){n=xe;var r=Xt;n:switch(Be){case 1:Be=0,Xt=null,tl(e,n,r,1);break;case 2:case 9:if(Gh(r)){Be=0,Xt=null,Gg(n);break}n=function(){Be!==2&&Be!==9||Qe!==e||(Be=7),ka(e)},r.then(n,n);break e;case 3:Be=7;break e;case 4:Be=5;break e;case 7:Gh(r)?(Be=0,Xt=null,Gg(n)):(Be=0,Xt=null,tl(e,n,r,7));break;case 5:var o=null;switch(xe.tag){case 26:o=xe.memoizedState;case 5:case 27:var h=xe;if(o?zp(o):h.stateNode.complete){Be=0,Xt=null;var g=h.sibling;if(g!==null)xe=g;else{var S=h.return;S!==null?(xe=S,Vo(S)):xe=null}break n}}Be=0,Xt=null,tl(e,n,r,5);break;case 6:Be=0,Xt=null,tl(e,n,r,6);break;case 8:xd(),gn=6;break e;default:throw Error(c(462))}}Vb();break}catch(N){Lg(e,N)}while(!0);return Ka=Ji=null,q.H=a,q.A=i,De=t,xe!==null?0:(Qe=null,Ae=0,Zs(),gn)}function Vb(){for(;xe!==null&&!Sa();)Hg(xe)}function Hg(e){var n=tg(e.alternate,e,ai);e.memoizedProps=e.pendingProps,n===null?Vo(e):xe=n}function Gg(e){var n=e,t=n.alternate;switch(n.tag){case 15:case 0:n=Zm(t,n,n.pendingProps,n.type,void 0,Ae);break;case 11:n=Zm(t,n,n.pendingProps,n.type.render,n.ref,Ae);break;case 5:Cu(n);var a=n;a===In&&(pe?(no(a),a.tag===5&&a.stateNode!=null&&(Ze=a.stateNode)):(no(a),pe=!0));default:ig(t,n),n=xe=Dh(n,ai),n=tg(t,n,ai)}e.memoizedProps=e.pendingProps,n===null?Vo(e):xe=n}function tl(e,n,t,a){Ka=Ji=null,Cu(n),Gr=null,Gl=0;var i=n.return;try{if(Mb(e,i,n,t,Ae)){gn=1,So(e,ea(t,e.current)),xe=null;return}}catch(r){if(i!==null)throw xe=i,r;gn=1,So(e,ea(t,e.current)),xe=null;return}n.flags&32768?(pe||a===1?e=!0:Zr||(Ae&536870912)!==0?e=!1:(wi=e=!0,(a===2||a===9||a===3||a===6)&&(a=Zn.current,a!==null&&a.tag===13&&(a.flags|=16384))),qg(n,e)):Vo(n)}function Vo(e){var n=e;do{if((n.flags&32768)!==0){qg(n,wi);return}e=n.return;var t=kb(n.alternate,n,ai);if(t!==null){xe=t;return}if(n=n.sibling,n!==null){xe=n;return}xe=n=e}while(n!==null);gn===0&&(gn=5)}function qg(e,n){do{var t=Lb(e.alternate,e);if(t!==null){t.flags&=32767,xe=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!n&&(e=e.sibling,e!==null)){xe=e;return}xe=e=t}while(e!==null);gn=6,xe=null}function Yg(e,n,t,a,i,r,o,h,g,S,N,z){e.cancelPendingCommit=null;do Xo();while(on!==0);if((De&6)!==0)throw Error(c(327));if(n!==null){if(n===e.current)throw Error(c(177));e===Qe&&(xe=Qe=null,Ae=0),dr=n,pa=e,Oa=t,bd=i,zg=a,Xb(e,n,t,o,h,g,z)}}function Xb(e,n,t,a,i,r,o){var h=n.lanes|n.childLanes;if(vd=h,h|=tu,zn(e,t,h,a,i,r),Jr=null,(t&335544064)===t?($r=bb(e),a=10262):($r=null,a=10256),(n.subtreeFlags&a)!==0||(n.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,Kb(tt,function(){return wd(),null})):(e.callbackNode=null,e.callbackPriority=0),Do=!1,a=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||a){a=q.T,q.T=null,i=ie.p,ie.p=2,r=De,De|=4;try{Ub(e,n,t)}finally{De=r,ie.p=i,q.T=a}}on=1,Do?Kr=y0(o,e.containerInfo,$r,Sd,Ad,Pb,Ed,wd,Qb):(Sd(),Ad(),Ed())}function Qb(e){if(on!==0){var n=pa.onRecoverableError;n(e,{componentStack:null})}}function Pb(){on===3&&(on=0,wg(dr,pa),on=4)}function Sd(){if(on===1){on=0;var e=pa,n=dr,t=Oa,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=q.T,q.T=null;var i=ie.p;ie.p=2;var r=De;De|=4;try{$l=Ro=!1,Ag(n,e,t),t=Ud;var o=xh(e.containerInfo),h=t.focusedElem,g=t.selectionRange;if(o!==h&&h&&h.ownerDocument&&bh(h.ownerDocument.documentElement,h)){if(g!==null&&Kc(h)){var S=g.start,N=g.end;if(N===void 0&&(N=S),"selectionStart"in h)h.selectionStart=S,h.selectionEnd=Math.min(N,h.value.length);else{var z=h.ownerDocument||document,b=z&&z.defaultView||window;if(b.getSelection){var T=b.getSelection(),B=h.textContent.length,X=Math.min(g.start,B),ce=g.end===void 0?X:Math.min(g.end,B);!T.extend&&X>ce&&(o=ce,ce=X,X=o);var _=vh(h,X),p=vh(h,ce);if(_&&p&&(T.rangeCount!==1||T.anchorNode!==_.node||T.anchorOffset!==_.offset||T.focusNode!==p.node||T.focusOffset!==p.offset)){var w=z.createRange();w.setStart(_.node,_.offset),T.removeAllRanges(),X>ce?(T.addRange(w),T.extend(p.node,p.offset)):(w.setEnd(p.node,p.offset),T.addRange(w))}}}}for(z=[],T=h;T=T.parentNode;)T.nodeType===1&&z.push({element:T,left:T.scrollLeft,top:T.scrollTop});for(typeof h.focus=="function"&&h.focus(),h=0;h<z.length;h++){var M=z[h];M.element.scrollLeft=M.left,M.element.scrollTop=M.top}}ul=!!Ld,Ud=Ld=null}finally{De=r,ie.p=i,q.T=a}}e.current=n,on=2}}function Ad(){if(on===2){on=0;var e=pa,n=dr,t=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||t){t=q.T,q.T=null;var a=ie.p;ie.p=2;var i=De;De|=4;try{yg(e,n.alternate,n)}finally{De=i,ie.p=a,q.T=t}}on=3}}function Ed(){if(on===4||on===3){on=0;var e=Kr;Kr=null,Ga();var n=pa,t=dr,a=Oa,i=zg,r=(a&335544064)===a?10262:10256;if((t.subtreeFlags&r)!==0||(t.flags&r)!==0?on=5:(on=0,dr=pa=null,Vg(n,n.pendingLanes)),r=n.pendingLanes,r===0&&(Ni=null),An(a),t=t.stateNode,F&&typeof F.onCommitFiberRoot=="function")try{F.onCommitFiberRoot(ae,t,void 0,(t.current.flags&128)===128)}catch{}if(i!==null){t=q.T,r=ie.p,ie.p=2,q.T=null;try{for(var o=n.onRecoverableError,h=0;h<i.length;h++){var g=i[h];o(g.value,{componentStack:g.stack})}}finally{q.T=t,ie.p=r}}if(i=Jr,o=$r,$r=null,i!==null&&(Jr=null,o===null&&(o=[]),e!==null))for(g=0;g<i.length;g++)t=(0,i[g])(o),t!==void 0&&e.finished.finally(t);(Oa&3)!==0&&Xo(),ka(n),r=n.pendingLanes,(a&261930)!==0&&(r&42)!==0?n===Go?as++:(as=0,Go=n):(as=0,Go=null),is(0)}}function Vg(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Bl(n)))}function Xo(){return Kr!==null&&(Kr.skipTransition(),Kr=null),Sd(),Ad(),Ed(),wd()}function wd(){if(on!==5)return!1;var e=pa,n=vd;vd=0;var t=An(Oa),a=q.T,i=ie.p;try{ie.p=32>t?32:t,q.T=null,t=bd,bd=null;var r=pa,o=Oa;if(on=0,dr=pa=null,Oa=0,(De&6)!==0)throw Error(c(331));var h=De;if(De|=4,jg(r.current),Tg(r,r.current,o,t),De=h,is(0,!1),F&&typeof F.onPostCommitFiberRoot=="function")try{F.onPostCommitFiberRoot(ae,r)}catch{}return!0}finally{ie.p=i,q.T=a,Vg(e,n)}}function Xg(e,n,t){n=ea(t,n),n=qu(e.stateNode,n,2),e=bi(e,n,2),e!==null&&(at(e,2),ka(e))}function Ie(e,n,t){if(e.tag===3)Xg(e,e,t);else for(;n!==null;){if(n.tag===3){Xg(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Ni===null||!Ni.has(a))){e=ea(t,e),t=Gm(2),a=bi(n,t,2),a!==null&&(qm(t,a,n,e),at(a,2),ka(a));break}}n=n.return}}function Td(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new Hb;var i=new Set;a.set(n,i)}else i=a.get(n),i===void 0&&(i=new Set,a.set(n,i));i.has(t)||(pd=!0,i.add(t),e=Fb.bind(null,e,n,t),n.then(e,e))}function Fb(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,Qe===e&&(Ae&t)===t&&((gn===4||gn===3&&(Ae&62914560)===Ae&&300>ne()-Bo)&&(De&2)===0?nl(e,0):Uo|=t,Wr===Ae&&(Wr=0)),ka(e)}function Qg(e,n){n===0&&(n=Fe()),e=Zi(e,n),e!==null&&(at(e,n),ka(e))}function Zb(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Qg(e,t)}function Wb(e,n){var t=0;switch(e.tag){case 31:case 13:var a=e.stateNode,i=e.memoizedState;i!==null&&(t=i.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(c(314))}a!==null&&a.delete(n),Qg(e,t)}function Kb(e,n){return xa(e,n)}var al=null,il=null,Nd=!1,Qo=!1,Cd=!1,ji=0;function ka(e){e!==il&&e.next===null&&(il===null?al=il=e:il=il.next=e),Qo=!0,Nd||(Nd=!0,$b())}function is(e,n){if(!Cd&&Qo){Cd=!0;do for(var t=!1,a=al;a!==null;){if(e!==0){var i=a.pendingLanes;if(i===0)var r=0;else{var o=a.suspendedLanes,h=a.pingedLanes;r=(1<<31-O(42|e)+1)-1,r&=i&~(o&~h),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(t=!0,Wg(a,r))}else r=Ae,r=Xe(a,a===Qe?r:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(r&3)===0||Re(a,r)||(t=!0,Wg(a,r));a=a.next}while(t);Cd=!1}}function Jb(){Pg()}function Pg(){Qo=Nd=!1;var e=0;ji!==0&&u0()&&(e=ji);for(var n=ne(),t=null,a=al;a!==null;){var i=a.next,r=Fg(a,n);r===0?(a.next=null,t===null?al=i:t.next=i,i===null&&(il=t)):(t=a,(e!==0||(r&3)!==0)&&(Qo=!0)),a=i}on!==0&&on!==5||is(e),ji!==0&&(ji=0)}function Fg(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,i=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var o=31-O(r),h=1<<o,g=i[o];g===-1?((h&t)===0||(h&a)!==0)&&(i[o]=Bt(h,n)):g<=n&&(e.expiredLanes|=h),r&=~h}if(n=Qe,t=Ae,t=Xe(e,e===n?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,t===0||e===n&&(Be===2||Be===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&_a(a),e.callbackNode=null,e.callbackPriority=0;if((t&3)===0||Re(e,t)){if(n=t&-t,n===e.callbackPriority)return n;switch(a!==null&&_a(a),An(t)){case 2:case 8:t=Tt;break;case 32:t=tt;break;case 268435456:t=Va;break;default:t=tt}return a=Zg.bind(null,e),t=xa(t,a),e.callbackPriority=n,e.callbackNode=t,n}return a!==null&&a!==null&&_a(a),e.callbackPriority=2,e.callbackNode=null,2}function Zg(e,n){if(on!==0&&on!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(Xo()&&e.callbackNode!==t)return null;var a=Ae;return a=Xe(e,e===Qe?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(Og(e,a,n),Fg(e,ne()),e.callbackNode!=null&&e.callbackNode===t?Zg.bind(null,e):null)}function Wg(e,n){if(Xo())return null;Og(e,n,!0)}function $b(){f0(function(){(De&6)!==0?xa(wt,Jb):Pg()})}function jd(){if(ji===0){var e=nr;e===0&&(e=sn,sn<<=1,(sn&261888)===0&&(sn=256)),ji=e}return ji}function Kg(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Gs(e)}function e0(e,n,t,a,i){if(n==="submit"&&t&&t.stateNode===i){var r=Kg((i[wn]||null).action),o=a.submitter;o&&(n=(n=o[wn]||null)?Kg(n.formAction):o.getAttribute("formAction"),n!==null&&(r=n,o=null));var h=new Xs("action","action",null,a,i);e.push({event:h,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(ji!==0){var g=new FormData(i,o);Uu(t,{pending:!0,data:g,method:i.method,action:r},null,g)}}else typeof r=="function"&&(h.preventDefault(),g=new FormData(i,o),Uu(t,{pending:!0,data:g,method:i.method,action:r},r,g))},currentTarget:i}]})}}for(var Dd=0;Dd<nu.length;Dd++){var Md=nu[Dd],n0=Md.toLowerCase(),t0=Md[0].toUpperCase()+Md.slice(1);fa(n0,"on"+t0)}fa(Ah,"onAnimationEnd"),fa(Eh,"onAnimationIteration"),fa(wh,"onAnimationStart"),fa("dblclick","onDoubleClick"),fa("focusin","onFocus"),fa("focusout","onBlur"),fa(db,"onTransitionRun"),fa(fb,"onTransitionStart"),fa(hb,"onTransitionCancel"),fa(Th,"onTransitionEnd"),Tr("onMouseEnter",["mouseout","mouseover"]),Tr("onMouseLeave",["mouseout","mouseover"]),Tr("onPointerEnter",["pointerout","pointerover"]),Tr("onPointerLeave",["pointerout","pointerover"]),Qi("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Qi("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Qi("onBeforeInput",["compositionend","keypress","textInput","paste"]),Qi("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Qi("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Qi("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var rs="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),a0=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(rs));function Jg(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],i=a.event;a=a.listeners;e:{var r=void 0;if(n)for(var o=a.length-1;0<=o;o--){var h=a[o],g=h.instance,S=h.currentTarget;if(h=h.listener,g!==r&&i.isPropagationStopped())break e;r=h,i.currentTarget=S;try{r(i)}catch(N){Fs(N)}i.currentTarget=null,r=g}else for(o=0;o<a.length;o++){if(h=a[o],g=h.instance,S=h.currentTarget,h=h.listener,g!==r&&i.isPropagationStopped())break e;r=h,i.currentTarget=S;try{r(i)}catch(N){Fs(N)}i.currentTarget=null,r=g}}}}function _e(e,n){var t=n[ci];t===void 0&&(t=n[ci]=new Set);var a=e+"__bubble";t.has(a)||($g(n,e,2,!1),t.add(a))}function zd(e,n,t){var a=0;n&&(a|=4),$g(t,e,a,n)}var Po="_reactListening"+Math.random().toString(36).slice(2);function Rd(e){if(!e[Po]){e[Po]=!0,Hf.forEach(function(t){t!=="selectionchange"&&(a0.has(t)||zd(t,!1,e),zd(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Po]||(n[Po]=!0,zd("selectionchange",!1,n))}}function $g(e,n,t,a){switch(qp(n)){case 2:var i=Z0;break;case 8:i=W0;break;default:i=$d}t=i.bind(null,n,t,e),i=void 0,!Gc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(i=!0),a?i!==void 0?e.addEventListener(n,t,{capture:!0,passive:i}):e.addEventListener(n,t,!0):i!==void 0?e.addEventListener(n,t,{passive:i}):e.addEventListener(n,t,!1)}function Od(e,n,t,a,i){var r=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var o=a.tag;if(o===3||o===4){var h=a.stateNode.containerInfo;if(h===i)break;if(o===4)for(o=a.return;o!==null;){var g=o.tag;if((g===3||g===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;h!==null;){if(o=Xi(h),o===null)return;if(g=o.tag,g===5||g===6||g===26||g===27){a=r=o;continue e}h=h.parentNode}}a=a.return}$f(function(){var S=r,N=Ic(t),z=[];e:{var b=Nh.get(e);if(b!==void 0){var T=Xs,B=e;switch(e){case"keypress":if(Ys(t)===0)break e;case"keydown":case"keyup":T=Gv;break;case"focusin":B="focus",T=Xc;break;case"focusout":B="blur",T=Xc;break;case"beforeblur":case"afterblur":T=Xc;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":T=th;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":T=jv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":T=Qv;break;case Ah:case Eh:case wh:T=zv;break;case Th:T=Fv;break;case"scroll":case"scrollend":T=Nv;break;case"wheel":T=Wv;break;case"copy":case"cut":case"paste":T=Ov;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":T=ih;break;case"submit":T=Vv;break;case"toggle":case"beforetoggle":T=Jv}var X=(n&4)!==0,ce=!X&&(e==="scroll"||e==="scrollend"),_=X?b!==null?b+"Capture":null:b;X=[];for(var p=S,w;p!==null;){var M=p;if(w=M.stateNode,M=M.tag,M!==5&&M!==26&&M!==27||w===null||_===null||(M=Nl(p,_),M!=null&&X.push(ls(p,M,w))),ce)break;p=p.return}0<X.length&&(b=new T(b,B,null,t,N),z.push({event:b,listeners:X}))}}if((n&7)===0){e:{if(T=e==="mouseover"||e==="pointerover",b=e==="mouseout"||e==="pointerout",T&&t!==Bc&&(B=t.relatedTarget||t.fromElement)&&(Xi(B)||B[Pn]))break e;(b||T)&&(B=N.window===N?N:(T=N.ownerDocument)?T.defaultView||T.parentWindow:window,b?(T=t.relatedTarget||t.toElement,b=S,T=T?Xi(T):null,T!==null&&(ce=m(T),X=T.tag,T!==ce||X!==5&&X!==27&&X!==6)&&(T=null)):(b=null,T=S),b!==T&&(X=th,M="onMouseLeave",_="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(X=ih,M="onPointerLeave",_="onPointerEnter",p="pointer"),ce=b==null?B:Tl(b),w=T==null?B:Tl(T),B=new X(M,p+"leave",b,t,N),B.target=ce,B.relatedTarget=w,M=null,Xi(N)===S&&(X=new X(_,p+"enter",T,t,N),X.target=w,X.relatedTarget=ce,M=X),ce=M,X=b&&T?ue(b,T,i0):null,b!==null&&ep(z,B,b,X,!1),T!==null&&ce!==null&&ep(z,ce,T,X,!0)))}e:{if(b=S?Tl(S):window,T=b.nodeName&&b.nodeName.toLowerCase(),T==="select"||T==="input"&&b.type==="file")var G=fh;else if(uh(b))if(hh)G=ob;else{G=lb;var Ee=rb}else T=b.nodeName,!T||T.toLowerCase()!=="input"||b.type!=="checkbox"&&b.type!=="radio"?S&&Uc(S.elementType)&&(G=fh):G=sb;if(G&&(G=G(e,S))){dh(z,G,t,N);break e}Ee&&Ee(e,b,S)}switch(Ee=S?Tl(S):window,e){case"focusin":(uh(Ee)||Ee.contentEditable==="true")&&(zr=Ee,Jc=S,kl=null);break;case"focusout":kl=Jc=zr=null;break;case"mousedown":$c=!0;break;case"contextmenu":case"mouseup":case"dragend":$c=!1,_h(z,t,N);break;case"selectionchange":if(ub)break;case"keydown":case"keyup":_h(z,t,N)}var K;if(Pc)e:{switch(e){case"compositionstart":var te="onCompositionStart";break e;case"compositionend":te="onCompositionEnd";break e;case"compositionupdate":te="onCompositionUpdate";break e}te=void 0}else Mr?oh(e,t)&&(te="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(te="onCompositionStart");te&&(rh&&t.locale!=="ko"&&(Mr||te!=="onCompositionStart"?te==="onCompositionEnd"&&Mr&&(K=eh()):(ui=N,qc="value"in ui?ui.value:ui.textContent,Mr=!0)),Ee=Fo(S,te),0<Ee.length&&(te=new ah(te,e,null,t,N),z.push({event:te,listeners:Ee}),K?te.data=K:(K=ch(t),K!==null&&(te.data=K)))),(K=eb?nb(e,t):tb(e,t))&&(te=Fo(S,"onBeforeInput"),0<te.length&&(Ee=new ah("onBeforeInput","beforeinput",null,t,N),z.push({event:Ee,listeners:te}),Ee.data=K)),e0(z,e,S,t,N)}Jg(z,n)})}function ls(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Fo(e,n){for(var t=n+"Capture",a=[];e!==null;){var i=e,r=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||r===null||(i=Nl(e,t),i!=null&&a.unshift(ls(e,i,r)),i=Nl(e,n),i!=null&&a.push(ls(e,i,r))),e.tag===3)return a;e=e.return}return[]}function i0(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function ep(e,n,t,a,i){for(var r=n._reactName,o=[];t!==null&&t!==a;){var h=t,g=h.alternate,S=h.stateNode;if(h=h.tag,g!==null&&g===a)break;h!==5&&h!==26&&h!==27||S===null||(g=S,i?(S=Nl(t,r),S!=null&&o.unshift(ls(t,S,g))):i||(S=Nl(t,r),S!=null&&o.push(ls(t,S,g)))),t=t.return}o.length!==0&&e.push({event:n,listeners:o})}var r0=/\r\n?/g,l0=/\u0000|\uFFFD/g;function np(e){return(typeof e=="string"?e:""+e).replace(r0,`
`).replace(l0,"")}function tp(e,n){return n=np(n),np(e)===n}function He(e,n,t,a,i,r){switch(t){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||Cr(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&Cr(e,""+a);else return;break;case"className":Hs(e,"class",a);break;case"tabIndex":Hs(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Hs(e,t,a);break;case"style":Kf(e,a,r);return;case"data":if(n!=="object"){Hs(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||t!=="href")){e.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Gs(a),e.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(t==="formAction"?(n!=="input"&&He(e,n,"name",i.name,i,null),He(e,n,"formEncType",i.formEncType,i,null),He(e,n,"formMethod",i.formMethod,i,null),He(e,n,"formTarget",i.formTarget,i,null)):(He(e,n,"encType",i.encType,i,null),He(e,n,"method",i.method,i,null),He(e,n,"target",i.target,i,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Gs(a),e.setAttribute(t,a);break;case"onClick":a!=null&&(e.onclick=wa);return;case"onScroll":a!=null&&_e("scroll",e);return;case"onScrollEnd":a!=null&&_e("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(c(61));if(t=a.__html,t!=null){if(i.children!=null)throw Error(c(60));r?.__html!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}t=Gs(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":a===!0?e.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(t,a):e.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(t):e.setAttribute(t,a);break;case"popover":_e("beforetoggle",e),_e("toggle",e),Is(e,"popover",a);break;case"xlinkActuate":Xa(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Xa(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Xa(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Xa(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Xa(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Xa(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Xa(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Xa(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Xa(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Is(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=wv.get(t)||t,Is(e,t,a);else return}Ce=!0}function kd(e,n,t,a,i,r){switch(t){case"style":Kf(e,a,r);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(c(61));if(t=a.__html,t!=null){if(i.children!=null)throw Error(c(60));r?.__html!==t&&(e.innerHTML=t)}}break;case"children":if(typeof a=="string")Cr(e,a);else if(typeof a=="number"||typeof a=="bigint")Cr(e,""+a);else return;break;case"onScroll":a!=null&&_e("scroll",e);return;case"onScrollEnd":a!=null&&_e("scrollend",e);return;case"onClick":a!=null&&(e.onclick=wa);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Gf.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(i=t.endsWith("Capture"),r=t.slice(2,i?t.length-7:void 0),n=e[wn]||null,n=n!=null?n[t]:null,typeof n=="function"&&e.removeEventListener(r,n,i),typeof a=="function")){typeof n!="function"&&n!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(r,a,i);break e}Ce=!0,t in e?e[t]=a:a===!0?e.setAttribute(t,""):Is(e,t,a)}return}Ce=!0}function Jn(e,n,t){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":_e("error",e),_e("load",e);var a=!1,i=!1,r;for(r in t)if(t.hasOwnProperty(r)){var o=t[r];if(o!=null)switch(r){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,n));default:He(e,n,r,o,t,null)}}i&&He(e,n,"srcSet",t.srcSet,t,null),a&&He(e,n,"src",t.src,t,null);return;case"input":_e("invalid",e);var h=r=o=i=null,g=null,S=null;for(a in t)if(t.hasOwnProperty(a)){var N=t[a];if(N!=null)switch(a){case"name":i=N;break;case"type":o=N;break;case"checked":g=N;break;case"defaultChecked":S=N;break;case"value":r=N;break;case"defaultValue":h=N;break;case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(c(137,n));break;default:He(e,n,a,N,t,null)}}Pf(e,r,h,g,S,o,i,!1);return;case"select":_e("invalid",e),a=o=r=null;for(i in t)if(t.hasOwnProperty(i)&&(h=t[i],h!=null))switch(i){case"value":r=h;break;case"defaultValue":o=h;break;case"multiple":a=h;default:He(e,n,i,h,t,null)}n=r,t=o,e.multiple=!!a,n!=null?Nr(e,!!a,n,!1):t!=null&&Nr(e,!!a,t,!0);return;case"textarea":_e("invalid",e),r=i=a=null;for(o in t)if(t.hasOwnProperty(o)&&(h=t[o],h!=null))switch(o){case"value":a=h;break;case"defaultValue":i=h;break;case"children":r=h;break;case"dangerouslySetInnerHTML":if(h!=null)throw Error(c(91));break;default:He(e,n,o,h,t,null)}Zf(e,a,i,r);return;case"option":for(g in t)if(t.hasOwnProperty(g)&&(a=t[g],a!=null))switch(g){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:He(e,n,g,a,t,null)}return;case"dialog":_e("beforetoggle",e),_e("toggle",e),_e("cancel",e),_e("close",e);break;case"iframe":case"object":_e("load",e);break;case"video":case"audio":for(a=0;a<rs.length;a++)_e(rs[a],e);break;case"image":_e("error",e),_e("load",e);break;case"details":_e("toggle",e);break;case"embed":case"source":case"link":_e("error",e),_e("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(S in t)if(t.hasOwnProperty(S)&&(a=t[S],a!=null))switch(S){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,n));default:He(e,n,S,a,t,null)}return;default:if(Uc(n)){for(N in t)t.hasOwnProperty(N)&&(a=t[N],a!==void 0&&kd(e,n,N,a,t,void 0));return}}for(h in t)t.hasOwnProperty(h)&&(a=t[h],a!=null&&He(e,n,h,a,t,null))}var s0={};function o0(e,n,t,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,r=null,o=null,h=null,g=null,S=null,N=null;for(T in t){var z=t[T];if(t.hasOwnProperty(T)&&z!=null)switch(T){case"checked":break;case"value":break;case"defaultValue":g=z;default:a.hasOwnProperty(T)||He(e,n,T,null,a,z)}}for(var b in a){var T=a[b];if(z=t[b],a.hasOwnProperty(b)&&(T!=null||z!=null))switch(b){case"type":T!==z&&(Ce=!0),r=T;break;case"name":T!==z&&(Ce=!0),i=T;break;case"checked":T!==z&&(Ce=!0),S=T;break;case"defaultChecked":T!==z&&(Ce=!0),N=T;break;case"value":T!==z&&(Ce=!0),o=T;break;case"defaultValue":T!==z&&(Ce=!0),h=T;break;case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(c(137,n));break;default:T!==z&&He(e,n,b,T,a,z)}}kc(e,o,h,g,S,N,r,i);return;case"select":T=o=h=b=null;for(r in t)if(g=t[r],t.hasOwnProperty(r)&&g!=null)switch(r){case"value":break;case"multiple":T=g;default:a.hasOwnProperty(r)||He(e,n,r,null,a,g)}for(i in a)if(r=a[i],g=t[i],a.hasOwnProperty(i)&&(r!=null||g!=null))switch(i){case"value":r!==g&&(Ce=!0),b=r;break;case"defaultValue":r!==g&&(Ce=!0),h=r;break;case"multiple":r!==g&&(Ce=!0),o=r;default:r!==g&&He(e,n,i,r,a,g)}n=h,t=o,a=T,b!=null?Nr(e,!!t,b,!1):!!a!=!!t&&(n!=null?Nr(e,!!t,n,!0):Nr(e,!!t,t?[]:"",!1));return;case"textarea":T=b=null;for(h in t)if(i=t[h],t.hasOwnProperty(h)&&i!=null&&!a.hasOwnProperty(h))switch(h){case"value":break;case"children":break;default:He(e,n,h,null,a,i)}for(o in a)if(i=a[o],r=t[o],a.hasOwnProperty(o)&&(i!=null||r!=null))switch(o){case"value":i!==r&&(Ce=!0),b=i;break;case"defaultValue":i!==r&&(Ce=!0),T=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(c(91));break;default:i!==r&&He(e,n,o,i,a,r)}Ff(e,b,T);return;case"option":for(var B in t)if(b=t[B],t.hasOwnProperty(B)&&b!=null&&!a.hasOwnProperty(B))switch(B){case"selected":e.selected=!1;break;default:He(e,n,B,null,a,b)}for(g in a)if(b=a[g],T=t[g],a.hasOwnProperty(g)&&b!==T&&(b!=null||T!=null))switch(g){case"selected":b!==T&&(Ce=!0),e.selected=b&&typeof b!="function"&&typeof b!="symbol";break;default:He(e,n,g,b,a,T)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var X in t)b=t[X],t.hasOwnProperty(X)&&b!=null&&!a.hasOwnProperty(X)&&He(e,n,X,null,a,b);for(S in a)if(b=a[S],T=t[S],a.hasOwnProperty(S)&&b!==T&&(b!=null||T!=null))switch(S){case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(c(137,n));break;default:He(e,n,S,b,a,T)}return;default:if(Uc(n)){for(var ce in t)b=t[ce],t.hasOwnProperty(ce)&&b!==void 0&&!a.hasOwnProperty(ce)&&kd(e,n,ce,void 0,a,b);for(N in a)b=a[N],T=t[N],!a.hasOwnProperty(N)||b===T||b===void 0&&T===void 0||kd(e,n,N,b,a,T);return}}for(var _ in t)b=t[_],t.hasOwnProperty(_)&&b!=null&&!a.hasOwnProperty(_)&&He(e,n,_,null,a,b);for(z in a)b=a[z],T=t[z],!a.hasOwnProperty(z)||b===T||b==null&&T==null||He(e,n,z,b,a,T)}function ap(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function c0(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var i=t[a],r=i.transferSize,o=i.initiatorType,h=i.duration;if(r&&h&&ap(o)){for(o=0,h=i.responseEnd,a+=1;a<t.length;a++){var g=t[a],S=g.startTime;if(S>h)break;var N=g.transferSize,z=g.initiatorType;N&&ap(z)&&(g=g.responseEnd,o+=N*(g<h?1:(h-S)/(g-S)))}if(--a,n+=8*(r+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Ld=null,Ud=null;function ss(e){return e.nodeType===9?e:e.ownerDocument}function ip(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function rp(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function lp(e,n,t,a){return t=ss(t).createElement(e),t[En]=a,t[wn]=n,Jn(t,e,n),Bn(t),t}function Bd(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Id=null;function u0(){var e=window.event;return e&&e.type==="popstate"?e===Id?!1:(Id=e,!0):(Id=null,!1)}var Hd=typeof setTimeout=="function"?setTimeout:void 0,d0=typeof clearTimeout=="function"?clearTimeout:void 0,sp=typeof Promise=="function"?Promise:void 0,op=typeof requestAnimationFrame=="function"?requestAnimationFrame:Hd,f0=typeof queueMicrotask=="function"?queueMicrotask:typeof sp<"u"?function(e){return sp.resolve(null).then(e).catch(h0)}:Hd;function h0(e){setTimeout(function(){throw e})}function Di(e){return e==="head"}function cp(e,n){var t=n,a=0;do{var i=t.nextSibling;if(e.removeChild(t),i&&i.nodeType===8)if(t=i.data,t==="/$"||t==="/&"){if(a===0){e.removeChild(i),dl(n);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")Fd(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,Fd(t);for(var r=t.firstChild;r;){var o=r.nextSibling,h=r.nodeName;r[wl]||h==="SCRIPT"||h==="STYLE"||h==="LINK"&&r.rel.toLowerCase()==="stylesheet"||t.removeChild(r),r=o}}else t==="body"&&Fd(e.ownerDocument.body);t=i}while(t);dl(n)}function up(e,n){var t=e;e=0;do{var a=t.nextSibling;if(t.nodeType===1?n?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(n?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=a}while(t)}function dp(e,n,t){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var i=a=0;i<n.length;i++){var r=n[i];0<r.width&&0<r.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function fp(e,n){e=e.style,n=n.style;var t=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(t=n.display,e.display=t==null||typeof t=="boolean"?"":t,t=n.margin,t!=null?e.margin=t:(t=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function m0(e,n,t){return t=t.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function Gd(e){var n=e.getBoundingClientRect(),t=getComputedStyle(e);return m0(n,t,e)}function g0(e){return e.documentElement.clientHeight}function p0(e){this.addEventListener("load",e),this.addEventListener("error",e)}function y0(e,n,t,a,i,r,o,h,g){var S=n.nodeType===9?n:n.ownerDocument;try{var N=S.startViewTransition({update:function(){var b=S.defaultView,T=b.navigation&&b.navigation.transition,B=S.fonts.status;a();var X=[];if(B==="loaded"&&(g0(S),S.fonts.status==="loading"&&X.push(S.fonts.ready)),B=X.length,e!==null)for(var ce=e.suspenseyImages,_=0,p=0;p<ce.length;p++){var w=ce[p];if(!w.complete){var M=w.getBoundingClientRect();if(0<M.bottom&&0<M.right&&M.top<b.innerHeight&&M.left<b.innerWidth){if(_+=Rp(w),_>Ko){X.length=B;break}w=new Promise(p0.bind(w)),X.push(w)}}}if(0<X.length)return b=Promise.race([Promise.all(X),new Promise(function(G){return setTimeout(G,500)})]).then(i,i),(T?Promise.allSettled([T.finished,b]):b).then(r,r);if(i(),T)return T.finished.then(r,r);r()},types:t});S.__reactViewTransition=N;var z=[];return N.ready.then(function(){for(var b=S.documentElement.getAnimations({subtree:!0}),T=0;T<b.length;T++){var B=b[T],X=B.effect,ce=X.pseudoElement;if(ce!=null&&ce.startsWith("::view-transition")){z.push(B),B=X.getKeyframes();for(var _=ce=void 0,p=!0,w=0;w<B.length;w++){var M=B[w],G=M.width;if(ce===void 0)ce=G;else if(ce!==G){p=!1;break}if(G=M.height,_===void 0)_=G;else if(_!==G){p=!1;break}delete M.width,delete M.height,M.transform==="none"&&delete M.transform}p&&ce!==void 0&&_!==void 0&&(X.setKeyframes(B),p=getComputedStyle(X.target,X.pseudoElement),p.width!==ce||p.height!==_)&&(p=B[0],p.width=ce,p.height=_,p=B[B.length-1],p.width=ce,p.height=_,X.setKeyframes(B))}}o()},function(b){S.__reactViewTransition===N&&(S.__reactViewTransition=null);try{if(typeof b=="object"&&b!==null)switch(b.name){case"InvalidStateError":(b.message==="View transition was skipped because document visibility state is hidden."||b.message==="Skipping view transition because document visibility state has become hidden."||b.message==="Skipping view transition because viewport size changed."||b.message==="Transition was aborted because of invalid state")&&(b=null)}b!==null&&g(b)}finally{a(),i(),o()}}),N.finished.finally(function(){for(var b=0;b<z.length;b++)z[b].cancel();S.__reactViewTransition===N&&(S.__reactViewTransition=null),h()}),N}catch{return a(),i(),o(),null}}function fr(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}fr.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:U({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},fr.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,t=e.getAnimations({subtree:!0}),a=[],i=0;i<t.length;i++){var r=t[i].effect;r!==null&&r.target===e&&r.pseudoElement===n&&a.push(t[i])}return a},fr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function hp(e){return{name:e,group:new fr("group",e),imagePair:new fr("image-pair",e),old:new fr("old",e),new:new fr("new",e)}}function Ft(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ft.prototype.addEventListener=function(e,n,t){var a=null,i=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(gp(r,e,n,t)===-1){var o=this,h=n;t!=null&&typeof t!="boolean"&&t.once===!0&&(h=function(g){o.removeEventListener(e,n,t),typeof n=="function"?n.call(this,g):n.handleEvent(g)}),a!==null&&(i=o.removeEventListener.bind(o,e,n,t),a.addEventListener("abort",i,{once:!0}),i=a.removeEventListener.bind(a,"abort",i)),a=rl(t),r.push({type:e,listener:n,optionsOrUseCapture:t,attachedListener:h,cleanup:i}),j(this._fragmentFiber.child,!1,v0,e,h,a)}this._eventListeners=r}};function v0(e,n,t,a){return W(e).addEventListener(n,t,a),!1}Ft.prototype.removeEventListener=function(e,n,t){var a=this._eventListeners;if(a!==null&&(n=gp(a,e,n,t),n!==-1)){var i=a[n];t=i.attachedListener;var r=i.cleanup;i=rl(i.optionsOrUseCapture),j(this._fragmentFiber.child,!1,b0,e,t,i),a.splice(n,1),r!==null&&r()}};function b0(e,n,t,a){return W(e).removeEventListener(n,t,a),!1}function rl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function mp(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function gp(e,n,t,a){if(e.length===0)return-1;a=mp(a);for(var i=0;i<e.length;i++){var r=e[i];if(r.type===n&&r.listener===t&&mp(r.optionsOrUseCapture)===a)return i}return-1}Ft.prototype.dispatchEvent=function(e){var n=D(this._fragmentFiber);if(n===null)return!0;n=W(n);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(t)for(var i=0;i<t.length;i++){var r=t[i];a.addEventListener(r.type,r.attachedListener,rl(r.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),t)for(i=0;i<t.length;i++)r=t[i],a.removeEventListener(r.type,r.attachedListener,rl(r.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)},Ft.prototype.focus=function(e){j(this._fragmentFiber.child,!0,pp,e,void 0,void 0)};function pp(e,n){return e.tag===6?!1:(e=W(e),M0(e,n))}Ft.prototype.focusLast=function(e){var n=[];j(this._fragmentFiber.child,!0,qd,n,void 0,void 0);for(var t=n.length-1;0<=t&&!pp(n[t],e);t--);};function qd(e,n){return n.push(e),!1}Ft.prototype.blur=function(){var e=D(this._fragmentFiber);e!==null&&(e=W(e),e=ss(e).activeElement,e!==null&&j(this._fragmentFiber.child,!1,x0,e,void 0,void 0))};function x0(e,n){return e.tag===6?!1:(e=W(e),e===n||e.contains(n)?(n.blur(),!0):!1)}Ft.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),j(this._fragmentFiber.child,!1,_0,e,void 0,void 0)};function _0(e,n){return e.tag===6||(e=W(e),n.observe(e)),!1}Ft.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),j(this._fragmentFiber.child,!1,S0,e,void 0,void 0);for(var t=n=0;t<ya.length;t++){var a=ya[t];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):ya[n++]=a}ya.length=n}};function S0(e,n){return e.tag===6||(e=W(e),n.unobserve(e)),!1}var ya=[],Yd=!1;function A0(e,n,t){ya.push({fragmentInstance:e,observer:n,instance:t}),Yd||(Yd=!0,z0(function(){Yd=!1;var a=ya;ya=[];for(var i=0;i<a.length;i++){var r=a[i];r.observer.unobserve(r.instance)}}))}Ft.prototype.getClientRects=function(){var e=[];return j(this._fragmentFiber.child,!1,E0,e,void 0,void 0),e};function E0(e,n){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),n.push.apply(n,t.getClientRects())}else e=W(e),n.push.apply(n,e.getClientRects());return!1}Ft.prototype.getRootNode=function(e){var n=D(this._fragmentFiber);return n===null?this:W(n).getRootNode(e)},Ft.prototype.compareDocumentPosition=function(e){var n=D(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];j(this._fragmentFiber.child,!1,qd,t,void 0,void 0);var a=W(n);if(t.length===0){if(t=a,E(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(t=n)}n=this._fragmentFiber;var i=a=t.compareDocumentPosition(e);return t===e?i=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=I(n)[1],t===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=W(t).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=W(t[0]),i=W(t[t.length-1]);var r=E(this._fragmentFiber)?n.parentElement:a;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=r.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=n.compareDocumentPosition(e),h=i.compareDocumentPosition(e),g=o&Node.DOCUMENT_POSITION_CONTAINED_BY||h&Node.DOCUMENT_POSITION_CONTAINED_BY;return h=a&&r&&o&Node.DOCUMENT_POSITION_FOLLOWING&&h&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||r&&i===e||g||h?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!r&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||w0(n,this._fragmentFiber,t[0],t[t.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function w0(e,n,t,a,i){var r=Xi(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===n||r.alternate===n)){t=!0;break e}r=r.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=i.ownerDocument,i===r||i===r.documentElement||i===r.body;e:{for(r=n,n=D(n);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==n&&r.alternate!==n)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!r)&&!(n=r===t)&&(n=ue(t,r,Ke),n===null?n=!1:(j(n,!0,ee,r,t),r=Se,Se=null,n=r!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!r)&&!(n=r===a)&&(n=ue(a,r,Ke),n===null?n=!1:(j(n,!0,V,r,a),r=Se,Ne=Se=null,n=r!==null)),n):!1}function yp(e,n){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ft.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(c(566));var n=[];j(this._fragmentFiber.child,!1,qd,n,void 0,void 0);var t=e!==!1;if(n.length===0){var a=I(this._fragmentFiber);if(a=t?a[1]||a[0]||D(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=W(a),yp(e,t);return}if(a=W(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=t?n.length-1:0;a!==(t?-1:n.length);){var i=n[a];i.tag===6?(i=W(i),yp(i,t)):W(i).scrollIntoView(e),a+=t?-1:1}};function T0(e,n){return e=W(e),vp(e,n),!1}function vp(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function bp(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var i=t[a];e.addEventListener(i.type,i.attachedListener,rl(i.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(r){for(var o=0,h=0;h<ya.length;h++){var g=ya[h];(g.fragmentInstance!==n||g.observer!==r||g.instance!==e)&&(ya[o++]=g)}ya.length=o,r.observe(e)}),vp(e,n))}function N0(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var i=t[a];e.removeEventListener(i.type,i.attachedListener,rl(i.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(r){typeof r.rootMargin=="string"?A0(n,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Vd(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var t=n;switch(n=n.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Vd(t),Bs(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function C0(e,n,t,a){for(;e.nodeType===1;){var i=t;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[wl])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var r=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=ra(e.nextSibling),e===null)break}return null}function j0(e,n,t){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ra(e.nextSibling),e===null))return null;return e}function xp(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ra(e.nextSibling),e===null))return null;return e}function Xd(e){return e.data==="$?"||e.data==="$~"}function Qd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function D0(e,n){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||t.readyState!=="loading")n();else{var a=function(){n(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function ra(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Pd=null;function _p(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(n===0)return ra(e.nextSibling);n--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||n++}e=e.nextSibling}return null}function Sp(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(n===0)return e;n--}else t!=="/$"&&t!=="/&"||n++}e=e.previousSibling}return null}function M0(e,n){function t(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return a}function z0(e){op(function(){op(function(n){return e(n)})})}function Ap(e,n,t){switch(n=ss(t),e){case"html":if(e=n.documentElement,!e)throw Error(c(452));return e;case"head":if(e=n.head,!e)throw Error(c(453));return e;case"body":if(e=n.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function Ep(e,n,t){for(var a in t){var i=t[a];t.hasOwnProperty(a)&&i!=null&&He(e,n,a,null,s0,i)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===wa&&(e.onclick=null),Bs(e)}function Fd(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Bs(e)}var la=new Map,wp=new Set;function os(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var ii=ie.d;ie.d={f:R0,r:O0,D:k0,C:L0,L:U0,m:B0,X:H0,S:I0,M:G0};function R0(){var e=ii.f(),n=qo();return e||n}function O0(e){var n=Er(e);n!==null&&n.tag===5&&n.type==="form"?Nm(n):ii.r(e)}var ll=typeof document>"u"?null:document;function Tp(e,n,t){var a=ll;if(a&&typeof n=="string"&&n){var i=Jt(n);i='link[rel="'+e+'"][href="'+i+'"]',typeof t=="string"&&(i+='[crossorigin="'+t+'"]'),wp.has(i)||(wp.add(i),e={rel:e,crossOrigin:t,href:n},a.querySelector(i)===null&&(n=a.createElement("link"),Jn(n,"link",e),Bn(n),a.head.appendChild(n)))}}function k0(e){ii.D(e),Tp("dns-prefetch",e,null)}function L0(e,n){ii.C(e,n),Tp("preconnect",e,n)}function U0(e,n,t){ii.L(e,n,t);var a=ll;if(a&&e&&n){var i='link[rel="preload"][as="'+Jt(n)+'"]';n==="image"&&t&&t.imageSrcSet?(i+='[imagesrcset="'+Jt(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(i+='[imagesizes="'+Jt(t.imageSizes)+'"]')):i+='[href="'+Jt(e)+'"]';var r=i;switch(n){case"style":r=sl(e);break;case"script":r=ol(e)}if(!(la.has(r)||(e=U({rel:"preload",href:n==="image"&&t&&t.imageSrcSet?void 0:e,as:n},t),la.set(r,e),a.querySelector(i)!==null||n==="style"&&a.querySelector(cs(r))||n==="script"&&a.querySelector(us(r))))){var o=a.createElement("link");Jn(o,"link",e),n==="style"&&(o[Us]=!0,o.onload=o.onerror=function(){If(o)}),Bn(o),a.head.appendChild(o)}}}function B0(e,n){ii.m(e,n);var t=ll;if(t&&e){var a=n&&typeof n.as=="string"?n.as:"script",i='link[rel="modulepreload"][as="'+Jt(a)+'"][href="'+Jt(e)+'"]',r=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=ol(e)}if(!la.has(r)&&(e=U({rel:"modulepreload",href:e},n),la.set(r,e),t.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(us(r)))return}a=t.createElement("link"),Jn(a,"link",e),Bn(a),t.head.appendChild(a)}}}function I0(e,n,t){ii.S(e,n,t);var a=ll;if(a&&e){var i=wr(a).hoistableStyles,r=sl(e);n=n||"default";var o=i.get(r);if(!o){var h={loading:0,preload:null};if(o=a.querySelector(cs(r)))h.loading=5;else{e=U({rel:"stylesheet",href:e,"data-precedence":n},t),(t=la.get(r))&&Zd(e,t);var g=o=a.createElement("link");Bn(g),Jn(g,"link",e),g._p=new Promise(function(S,N){g.onload=S,g.onerror=N}),g.addEventListener("load",function(){h.loading|=1}),g.addEventListener("error",function(){h.loading|=2}),h.loading|=4,Zo(o,n,a)}o={type:"stylesheet",instance:o,count:1,state:h},i.set(r,o)}}}function H0(e,n){ii.X(e,n);var t=ll;if(t&&e){var a=wr(t).hoistableScripts,i=ol(e),r=a.get(i);r||(r=t.querySelector(us(i)),r||(e=U({src:e,async:!0},n),(n=la.get(i))&&Wd(e,n),r=t.createElement("script"),Bn(r),Jn(r,"link",e),t.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function G0(e,n){ii.M(e,n);var t=ll;if(t&&e){var a=wr(t).hoistableScripts,i=ol(e),r=a.get(i);r||(r=t.querySelector(us(i)),r||(e=U({src:e,async:!0,type:"module"},n),(n=la.get(i))&&Wd(e,n),r=t.createElement("script"),Bn(r),Jn(r,"link",e),t.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function Np(e,n,t,a){var i=(i=je.current)?os(i):null;if(!i)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=sl(t.href),n=wr(i).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=sl(t.href);var r=wr(i).hoistableStyles,o=r.get(e);if(o||(i=i.ownerDocument||i,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,o),(r=i.querySelector(cs(e)))?r._p||(o.instance=r,o.state.loading=5):(r=la.get(e),r||(r={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},la.set(e,r)),q0(i,e,r,o.state))),n&&a===null)throw Error(c(528,""));return o}if(n&&a!==null)throw Error(c(529,""));return null;case"script":return n=t.async,t=t.src,typeof t=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(t=ol(t),n=wr(i).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function sl(e){return'href="'+Jt(e)+'"'}function cs(e){return'link[rel="stylesheet"]['+e+"]"}function Cp(e){return U({},e,{"data-precedence":e.precedence,precedence:null})}function q0(e,n,t,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Us]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[Us]=!0,n.onload=n.onerror=If.bind(null,n),Jn(n,"link",t),Bn(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function ol(e){return'[src="'+Jt(e)+'"]'}function us(e){return"script[async]"+e}function jp(e,n,t){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+Jt(t.href)+'"]');if(a)return n.instance=a,Bn(a),a;var i=U({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Bn(a),Jn(a,"style",i),Zo(a,t.precedence,e),n.instance=a;case"stylesheet":i=sl(t.href);var r=e.querySelector(cs(i));if(r)return n.state.loading|=4,n.instance=r,Bn(r),r;a=Cp(t),(i=la.get(i))&&Zd(a,i),r=(e.ownerDocument||e).createElement("link"),Bn(r);var o=r;return o._p=new Promise(function(h,g){o.onload=h,o.onerror=g}),Jn(r,"link",a),n.state.loading|=4,Zo(r,t.precedence,e),n.instance=r;case"script":return r=ol(t.src),(i=e.querySelector(us(r)))?(n.instance=i,Bn(i),i):(a=t,(i=la.get(r))&&(a=U({},t),Wd(a,i)),e=e.ownerDocument||e,i=e.createElement("script"),Bn(i),Jn(i,"link",a),e.head.appendChild(i),n.instance=i);case"void":return null;default:throw Error(c(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(a=n.instance,n.state.loading|=4,Zo(a,t.precedence,e));return n.instance}function Zo(e,n,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,r=i,o=0;o<a.length;o++){var h=a[o];if(h.dataset.precedence===n)r=h;else if(r!==i)break}r?r.parentNode.insertBefore(e,r.nextSibling):(n=t.nodeType===9?t.head:t,n.insertBefore(e,n.firstChild))}function Zd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Wd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Wo=null;function Dp(e,n,t){if(Wo===null){var a=new Map,i=Wo=new Map;i.set(t,a)}else i=Wo,a=i.get(t),a||(a=new Map,i.set(t,a));if(a.has(e))return a;for(a.set(e,null),t=t.getElementsByTagName(e),i=0;i<t.length;i++){var r=t[i];if(!(r[wl]||r[En]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var o=r.getAttribute(n)||"";o=e+o;var h=a.get(o);h?h.push(r):a.set(o,[r])}}return a}function Kd(e,n,t){e=e.ownerDocument||e,e.head.insertBefore(t,n==="title"?e.querySelector("head > title"):null)}function Y0(e,n,t){if(t===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Mp(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function zp(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Rp(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Op(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=Rp(n),e.suspenseyImages.push(n)),e=Q0.bind(e),n.decode().then(e,e))}function V0(e,n,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var i=sl(a.href),r=n.querySelector(cs(i));if(r){n=r._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=ds.bind(e),n.then(e,e)),t.state.loading|=4,t.instance=r,Bn(r);return}r=n.ownerDocument||n,a=Cp(a),(i=la.get(i))&&Zd(a,i),r=r.createElement("link"),Bn(r);var o=r;o._p=new Promise(function(h,g){o.onload=h,o.onerror=g}),Jn(r,"link",a),t.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,n),(n=t.state.preload)&&(t.state.loading&3)===0&&(e.count++,t=ds.bind(e),n.addEventListener("load",t),n.addEventListener("error",t))}}var Ko=0;function X0(e,n){return e.stylesheets&&e.count===0&&$o(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var a=setTimeout(function(){if(e.stylesheets&&$o(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+n);0<e.imgBytes&&Ko===0&&(Ko=62500*c0());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&$o(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>Ko?50:800)+n);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(i)}}:null}function kp(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)$o(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function ds(){this.count--,kp(this)}function Q0(){this.imgCount--,kp(this)}var Jo=null;function $o(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Jo=new Map,n.forEach(P0,e),Jo=null,ds.call(e))}function P0(e,n){if(!(n.state.loading&4)){var t=Jo.get(e);if(t)var a=t.get(null);else{t=new Map,Jo.set(e,t);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<i.length;r++){var o=i[r];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(t.set(o.dataset.precedence,o),a=o)}a&&t.set(null,a)}i=n.instance,o=i.getAttribute("data-precedence"),r=t.get(o)||a,r===a&&t.set(null,i),t.set(o,i),this.count++,a=ds.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),r?r.parentNode.insertBefore(i,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),n.state.loading|=4}}var cl={$$typeof:ze,Provider:null,Consumer:null,_currentValue:de,_currentValue2:de,_threadCount:0};function F0(e,n,t,a,i,r,o,h,g){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Qn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Qn(0),this.hiddenUpdates=Qn(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=r,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=g,this.transitionTypes=null,this.incompleteTransitions=new Map}function Lp(e,n,t,a,i,r,o,h,g,S,N,z){return e=new F0(e,n,t,o,g,S,N,z,h),n=1,r===!0&&(n|=24),r=Nt(3,null,null,n),e.current=r,r.stateNode=e,n=fu(),n.refCount++,e.pooledCache=n,n.refCount++,r.memoizedState={element:a,isDehydrated:t,cache:n},pu(r),e}function Up(e){return e?(e=kr,e):kr}function Bp(e,n,t,a,i,r){i=Up(i),a.context===null?a.context=i:a.pendingContext=i,a=vi(n),a.payload={element:t},r=r===void 0?null:r,r!==null&&(a.callback=r),t=bi(e,a,n),t!==null&&(Mt(t,e,n),ql(t,e,n))}function Ip(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Jd(e,n){Ip(e,n),(e=e.alternate)&&Ip(e,n)}function Hp(e){if(e.tag===13||e.tag===31){var n=Zi(e,67108864);n!==null&&Mt(n,e,67108864),Jd(e,67108864)}}function Gp(e){if(e.tag===13||e.tag===31){var n=Pt();n=oi(n);var t=Zi(e,n);t!==null&&Mt(t,e,n),Jd(e,n)}}var ul=!0;function Z0(e,n,t,a){var i=q.T;q.T=null;var r=ie.p;try{ie.p=2,$d(e,n,t,a)}finally{ie.p=r,q.T=i}}function W0(e,n,t,a){var i=q.T;q.T=null;var r=ie.p;try{ie.p=8,$d(e,n,t,a)}finally{ie.p=r,q.T=i}}function $d(e,n,t,a){if(ul){var i=ef(a);if(i===null)Od(e,n,a,ec,t),Yp(e,a);else if(J0(i,e,n,t,a))a.stopPropagation();else if(Yp(e,a),n&4&&-1<K0.indexOf(e)){for(;i!==null;){var r=Er(i);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var o=rn(r.pendingLanes);if(o!==0){var h=r;for(h.pendingLanes|=2,h.entangledLanes|=2;o;){var g=1<<31-O(o);h.entanglements[1]|=g,o&=~g}ka(r),(De&6)===0&&(Io=ne()+500,is(0))}}break;case 31:case 13:h=Zi(r,2),h!==null&&Mt(h,r,2),qo(),Jd(r,2)}if(r=ef(a),r===null&&Od(e,n,a,ec,t),r===i)break;i=r}i!==null&&a.stopPropagation()}else Od(e,n,a,null,t)}}function ef(e){return e=Ic(e),nf(e)}var ec=null;function nf(e){if(ec=null,e=Xi(e),e!==null){var n=m(e);if(n===null)e=null;else{var t=n.tag;if(t===13){if(e=v(n),e!==null)return e;e=null}else if(t===31){if(e=y(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return ec=e,null}function qp(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(qa()){case wt:return 2;case Tt:return 8;case tt:case Ya:return 32;case Va:return 268435456;default:return 32}default:return 32}}var tf=!1,Mi=null,zi=null,Ri=null,fs=new Map,hs=new Map,Oi=[],K0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Yp(e,n){switch(e){case"focusin":case"focusout":Mi=null;break;case"dragenter":case"dragleave":zi=null;break;case"mouseover":case"mouseout":Ri=null;break;case"pointerover":case"pointerout":fs.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":hs.delete(n.pointerId)}}function ms(e,n,t,a,i,r){return e===null||e.nativeEvent!==r?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:r,targetContainers:[i]},n!==null&&(n=Er(n),n!==null&&Hp(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,i!==null&&n.indexOf(i)===-1&&n.push(i),e)}function J0(e,n,t,a,i){switch(n){case"focusin":return Mi=ms(Mi,e,n,t,a,i),!0;case"dragenter":return zi=ms(zi,e,n,t,a,i),!0;case"mouseover":return Ri=ms(Ri,e,n,t,a,i),!0;case"pointerover":var r=i.pointerId;return fs.set(r,ms(fs.get(r)||null,e,n,t,a,i)),!0;case"gotpointercapture":return r=i.pointerId,hs.set(r,ms(hs.get(r)||null,e,n,t,a,i)),!0}return!1}function Vp(e){var n=Xi(e.target);if(n!==null){var t=m(n);if(t!==null){if(n=t.tag,n===13){if(n=v(t),n!==null){e.blockedOn=n,It(e.priority,function(){Gp(t)});return}}else if(n===31){if(n=y(t),n!==null){e.blockedOn=n,It(e.priority,function(){Gp(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function nc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=ef(e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);Bc=a,t.target.dispatchEvent(a),Bc=null}else return n=Er(t),n!==null&&Hp(n),e.blockedOn=t,!1;n.shift()}return!0}function Xp(e,n,t){nc(e)&&t.delete(n)}function $0(){tf=!1,Mi!==null&&nc(Mi)&&(Mi=null),zi!==null&&nc(zi)&&(zi=null),Ri!==null&&nc(Ri)&&(Ri=null),fs.forEach(Xp),hs.forEach(Xp)}function tc(e,n){e.blockedOn===n&&(e.blockedOn=null,tf||(tf=!0,d.unstable_scheduleCallback(d.unstable_NormalPriority,$0)))}var ac=null;function Qp(e){ac!==e&&(ac=e,d.unstable_scheduleCallback(d.unstable_NormalPriority,function(){ac===e&&(ac=null);for(var n=0;n<e.length;n+=3){var t=e[n],a=e[n+1],i=e[n+2];if(typeof a!="function"){if(nf(a||t)===null)continue;break}var r=Er(t);r!==null&&(e.splice(n,3),n-=3,Uu(r,{pending:!0,data:i,method:t.method,action:a},a,i))}}))}function dl(e){function n(g){return tc(g,e)}Mi!==null&&tc(Mi,e),zi!==null&&tc(zi,e),Ri!==null&&tc(Ri,e),fs.forEach(n),hs.forEach(n);for(var t=0;t<Oi.length;t++){var a=Oi[t];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Oi.length&&(t=Oi[0],t.blockedOn===null);)Vp(t),t.blockedOn===null&&Oi.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var i=t[a],r=t[a+1],o=i[wn]||null;if(typeof r=="function")o||Qp(t);else if(o){var h=null;if(r&&r.hasAttribute("formAction")){if(i=r,o=r[wn]||null)h=o.formAction;else if(nf(i)!==null)continue}else h=o.action;typeof h=="function"?t[a+1]=h:(t.splice(a,3),a-=3),Qp(t)}}}function Pp(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(o){return i=o})},focusReset:"manual",scroll:"manual"})}function n(){i!==null&&(i(),i=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),i!==null&&(i(),i=null)}}}function af(e){this._internalRoot=e}ic.prototype.render=af.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(c(409));var t=n.current,a=Pt();Bp(t,a,e,n,null,null)},ic.prototype.unmount=af.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Bp(e.current,2,null,e,null,null),qo(),n[Pn]=null}};function ic(e){this._internalRoot=e}ic.prototype.unstable_scheduleHydration=function(e){if(e){var n=hn();e={blockedOn:null,target:e,priority:n};for(var t=0;t<Oi.length&&n!==0&&n<Oi[t].priority;t++);Oi.splice(t,0,e),t===0&&Vp(e)}};var Fp=s.version;if(Fp!=="19.3.1")throw Error(c(527,Fp,"19.3.1"));ie.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=k(n),e=e!==null?A(e):null,e=e===null?null:e.stateNode,e};var e1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:q,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var rc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!rc.isDisabled&&rc.supportsFiber)try{ae=rc.inject(e1),F=rc}catch{}}return ps.createRoot=function(e,n){if(!f(e))throw Error(c(299));var t=!1,a="",i=Um,r=Bm,o=Im;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),n=Lp(e,1,!1,null,null,t,a,null,i,r,o,Pp),e[Pn]=n.current,Rd(e),new af(n)},ps.hydrateRoot=function(e,n,t){if(!f(e))throw Error(c(299));var a=!1,i="",r=Um,o=Bm,h=Im,g=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(h=t.onRecoverableError),t.formState!==void 0&&(g=t.formState)),n=Lp(e,1,!0,n,t??null,a,i,g,r,o,h,Pp),n.context=Up(null),t=n.current,a=Pt(),a=oi(a),i=vi(a),i.callback=null,bi(t,i,a),t=a,n.current.lanes=t,at(n,t),ka(n),e[Pn]=n.current,Rd(e),new ic(n)},ps.version="19.3.1",ps}var ny;function j1(){if(ny)return lf.exports;ny=1;function d(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(d)}catch(s){console.error(s)}}return d(),lf.exports=C1(),lf.exports}var D1=j1();const Yy=we.createContext(null);function M1(){if(typeof window>"u")return"ar";const d=window.localStorage.getItem("msalatmani_locale");return d==="en"||d==="ar"?d:"ar"}function z1(){if(typeof window>"u")return"light";const d=window.localStorage.getItem("msalatmani_theme");return d==="dark"||d==="light"?d:"light"}function sc(d){return d.replace(/\/+$/,"")||"/"}function R1({children:d}){const[s,u]=we.useState(M1),[c,f]=we.useState(z1),[m,v]=we.useState(()=>typeof window<"u"?sc(window.location.pathname):"/");we.useEffect(()=>{document.documentElement.setAttribute("lang",s),document.documentElement.setAttribute("dir",s==="ar"?"rtl":"ltr");try{window.localStorage.setItem("msalatmani_locale",s)}catch{}},[s]),we.useEffect(()=>{document.documentElement.setAttribute("data-theme",c);try{window.localStorage.setItem("msalatmani_theme",c)}catch{}},[c]),we.useEffect(()=>{const j=()=>{v(sc(window.location.pathname)),window.scrollTo({top:0,behavior:"auto"})};return window.addEventListener("popstate",j),()=>window.removeEventListener("popstate",j)},[]);function y(j){const D=document;!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches&&typeof D.startViewTransition=="function"?D.startViewTransition(j):j()}const R=we.useCallback(()=>y(()=>u(j=>j==="ar"?"en":"ar")),[]),k=we.useCallback(()=>y(()=>f(j=>j==="light"?"dark":"light")),[]),A=we.useCallback(j=>{const D=sc(j);if(D===sc(window.location.pathname)){window.__lenis?window.__lenis.scrollTo(0,{duration:.8}):window.scrollTo({top:0,behavior:"smooth"});return}y(()=>{window.history.pushState({},"",D),v(D),window.__lenis?window.__lenis.scrollTo(0,{immediate:!0}):window.scrollTo({top:0,behavior:"auto"})})},[]);return l.jsx(Yy.Provider,{value:{locale:s,theme:c,pathname:m,toggleLocale:R,toggleTheme:k,navigate:A},children:d})}function ba(){const d=we.useContext(Yy);if(!d)throw new Error("useSite must be used inside SiteProvider");return d}const Me={fullName:{ar:"المهندس محمد شعبان إبراهيم العتماني",en:"Eng. Mohamed Shaban Ibrahim El-Atmani"},displayName:{ar:"محمد شعبان العتماني",en:"Mohamed Shaban El-Atmani"},shortName:{ar:"محمد شعبان العتماني",en:"Mohamed Shaban El-Atmani"},emailOfficial:"m.shaban@nisronix.com",emailPress:"info@nisronix.com",whatsapp:"https://wa.me/201121891913",links:{nisronix:"https://nisronix.com",nisronixGithub:"https://github.com/nisronix",github:"https://github.com/m0shaban",linkedin:"https://www.linkedin.com/in/msalatmani",youtube:"https://youtube.com/@msalatmani",pypi:"https://pypi.org/user/msalatmani/",facebookOfficial:"https://www.facebook.com/MSAlAtmaniOfficial",technoEgypt:"https://www.facebook.com/technoegypt0/"}},O1={ar:[{q:"من هو المهندس محمد شعبان إبراهيم العتماني؟",a:"مهندس ميكاترونكس وحلول ذكاء اصطناعي تطبيقي من مصر، مؤسس شركة «نسرونكس» (Nisronix) للبرمجيات المخصصة والأنظمة الذكية، ومؤسس مبادرة «تكنو إيجيبت» لتأهيل الشباب، وعضو لجنة بنقابة المهندسين بالجيزة، وله مساهمات مفتوحة المصدر وحضور إعلامي ومؤسسي في ملفات التحول الرقمي."},{q:"ما هي مجالات عمل شركة نسرونكس (Nisronix Systems)؟",a:"تقدم شركة نسرونكس هندسة برمجيات مخصصة وحلول ذكاء اصطناعي للمؤسسات في مصر والخليج، وتشمل وكلاء الصوت وواتساب باللغة العربية، وأتمتة أنظمة الـ ERP والعمليات بدون API، والمنصات المؤسسية المعزولة أوفلاين بالكامل، وأدوات التحليل الرقمي الآمن."},{q:"ما هي مبادرة تكنو إيجيبت (Techno Egypt)؟",a:"مبادرة شبابية أسسها المهندس محمد شعبان العتماني لربط طلاب الجامعات والخريجين بمتطلبات سوق التكنولوجيا الحديث في البرمجة والذكاء الاصطناعي والأمن السيبراني وريادة الأعمال، عبر ورش وفعاليات تطبيقية بالشراكة مع IEEE وخبراء من أكثر من 20 جامعة مصرية."},{q:"كيف يمكن التواصل للدعوات الإعلامية أو المؤتمرات أو مشاريع الشركات؟",a:"يمكن التواصل مباشرة عبر صفحة المكتب الإعلامي على moshaban.me/press، أو عبر البريد الرسمي m.shaban@nisronix.com لطلبات اللقاءات التلفزيونية والندوات، أو زيارة nisronix.com للاستشارات ومشاريع البرمجيات والذكاء الاصطناعي للشركات."}],en:[{q:"Who is Eng. Mohamed Shaban Ibrahim El-Atmani?",a:"Eng. Mohamed Shaban Ibrahim El-Atmani is an Egyptian Mechatronics and Applied AI Engineer, Founder of Nisronix Systems for custom software and enterprise AI, Founder of the Techno Egypt youth initiative, and a committee member at the Giza Syndicate of Engineers."},{q:"What does Nisronix Systems build?",a:"Nisronix Systems engineers custom enterprise software and AI solutions for Egypt and the GCC, including Arabic AI voice and WhatsApp agents, no-API ERP workflow automation, 100%-offline enterprise AI platforms, and digital forensics tooling."},{q:"What is the Techno Egypt Initiative?",a:"Techno Egypt is a youth technical initiative founded by Eng. Mohamed Shaban El-Atmani to bridge university education and modern industry in AI, engineering, cybersecurity, and entrepreneurship, running workshops with IEEE and 45+ experts across 20+ Egyptian universities."},{q:"How can media outlets, event organizers, or enterprises get in touch?",a:"Press teams, conference organizers, and enterprises can reach out through moshaban.me/press or directly via m.shaban@nisronix.com for interviews and speaking engagements, or via nisronix.com for enterprise software and AI projects."}]},Vy=[{index:"01",title:{ar:"الأمن التكنولوجي وسيادة البيانات",en:"Technological Security & Data Sovereignty"},thesis:{ar:"بيانات المؤسسات والشركات والجهات الوطنية هي أخطر أصل تملكه اليوم. الاعتماد الكامل على خدمات خارجية غير خاضعة لسيطرتك يخلق نقطة ضعف حقيقية، والبديل هو بناء أنظمة محلية وآمنة تعمل تحت إدارتك الكاملة.",en:"Institutional and national data is today’s most critical strategic asset. Relying entirely on external cloud tools creates unnecessary exposure; the practical answer is local-first, secure systems under full organizational control."},actions:{ar:["تطوير حلول ذكاء اصطناعي مؤسسية تعمل أوفلاين بالكامل عبر شركة «نسرونكس».","نشر أدوات مفتوحة المصدر لحماية البيانات الحساسة ومنع تسريبها.","نشر الوعي بالأمن السيبراني والأمن القومي التكنولوجي في الجامعات والإعلام."],en:["Building fully offline enterprise AI platforms through Nisronix.","Releasing open-source tools for deterministic data protection and privacy compliance.","Raising public awareness around cybersecurity and technological sovereignty."]}},{index:"02",title:{ar:"التحول الرقمي العملي للمؤسسات",en:"Practical Institutional Digital Transformation"},thesis:{ar:"التحول الرقمي الناجح لا يُقاس بعدد الشاشات ولا العروض التقديمية، بل بمدى قدرته على تقليل الاختناقات اليومية، ورفع كفاءة العمل، والتكامل السلس مع واقع المؤسسة وتشريعاتها.",en:"Real digital transformation is not measured by slide decks, but by how reliably software removes operational bottlenecks, fits real workflows, and works under daily pressure."},actions:{ar:["المشاركة في أبحاث التطوير المؤسسي وندوات التحول الرقمي بالوزارات والهيئات.","أتمتة العمليات الإدارية والتجارية وأنظمة الـ ERP والـ CRM في شركات ومجموعات صناعية.","تقديم ورش تطبيقية للكوادر المالية والإدارية حول توظيف الذكاء الاصطناعي في العمل اليومي."],en:["Supporting GovTech research and institutional modernization sessions across ministries.","Automating ERP, CRM, and operational workflows for enterprise and industrial groups.","Delivering hands-on AI workshops for finance, operations, and management teams."]}},{index:"03",title:{ar:"تأهيل الشباب وربط التعليم بسوق العمل",en:"Youth Empowerment & Market Alignment"},thesis:{ar:"أكبر ثروة تملكها مصر هي شبابها، لكن الفجوة بين الدراسة النظرية ومتطلبات سوق التكنولوجيا الحديث تحتاج عملاً منظماً يجمع بين التدريب التطبيقي وفتح المجال لكل التخصصات وليس الهندسة وحدها.",en:"Egypt’s greatest asset is its youth, yet closing the gap between university classrooms and modern industry takes structured, applied programs open to students across all disciplines."},actions:{ar:["تأسيس مبادرة «تكنو إيجيبت» وتنظيم ورش ومسابقات تقنية بالتعاون مع IEEE وجامعة النيل.","المشاركة في قيادة برامج التدريب والتأهيل الشبابي بالتعاون مع وزارة الشباب والرياضة.","العمل عبر نقابة المهندسين لدعم المهندسين الشباب وربطهم بالتقنيات الحديثة وريادة الأعمال."],en:["Founding Techno Egypt and running technical workshops with IEEE and Nile University.","Co-leading national youth qualification programs with the Ministry of Youth & Sports.","Supporting young engineers through syndicate initiatives and entrepreneurship tracks."]}},{index:"04",title:{ar:"توطين التكنولوجيا والتعاون العربي",en:"Technology Localization & Regional Collaboration"},thesis:{ar:"الانتقال من استهلاك البرمجيات المستوردة إلى تطوير أدواتنا وحلولنا العربية هو الطريق الحقيقي للمنافسة إقليمياً وعالمياً، وبناء شراكات صناعية وتقنية قوية بين مصر والعالم العربي.",en:"Moving from consuming imported software to building reliable Arabic and regional technology is how we compete globally and deepen industrial collaboration across the Arab world."},actions:{ar:["تطوير برمجيات وحلول ذكاء اصطناعي باللغة العربية تخدم السوق المصري والخليجي.","المساهمة المفتوحة المصدر في أدوات ومكتبات عالمية لتحسين دعم اللغة العربية.","المشاركة في برامج تدريب وتبادل خبرات تقنية مع وفود ومؤسسات من ليبيا والمغرب."],en:["Engineering Arabic-native software and AI systems serving Egypt and the GCC.","Contributing upstream open-source fixes that strengthen Arabic document support globally.","Collaborating on technical capacity building with delegations from Libya and Morocco."]}}],k1=[{period:"الحالي",track:"executive",role:{ar:"المؤسس ومدير هندسة الحلول",en:"Founder & Solutions Engineering Lead"},entity:{ar:"نسرونكس (Nisronix Systems)",en:"Nisronix Systems"},summary:{ar:"بناء برمجيات مخصصة وحلول ذكاء اصطناعي وأتمتة أعمال ومنصات مؤسسية تعمل أوفلاين للشركات في مصر والخليج.",en:"Building custom software, Arabic AI agents, ERP automation, and offline enterprise platforms for Egypt and the GCC."}},{period:"الحالي",track:"executive",role:{ar:"مهندس حلول ذكاء اصطناعي",en:"AI Solutions Engineer"},entity:{ar:"مجموعة ALIA للاستشارات الاستراتيجية",en:"ALIA Strategic Consulting (Amer Vision Group)"},summary:{ar:"تصميم أنظمة ذكاء اصطناعي وتشغيل مؤسسي مؤمّنة ومخصصة لعملاء القطاع الخاص والشركات الكبرى.",en:"Architecting high-assurance, deployed AI systems and institutional operational platforms."}},{period:"2025",track:"institutional",role:{ar:"باحث بالمكتب الفني (مكتب نائب الوزير)",en:"Technical Office Researcher (Deputy Minister’s Office)"},entity:{ar:"وزارة الاتصالات وتكنولوجيا المعلومات",en:"Ministry of Communications & Information Technology"},summary:{ar:"إعداد دراسات تقنية وتقييم حلول التكنولوجيا الحكومية وأطر الذكاء الاصطناعي ومشاريع التحول الرقمي.",en:"Technical research and evaluation of GovTech frameworks and institutional digital transformation."}},{period:"2024 – 2025",track:"executive",role:{ar:"مهندس التحول الرقمي وأنظمة الذكاء الاصطناعي",en:"Digital Transformation & AI Systems Engineer"},entity:{ar:"مجموعة عمال مصر (OMC) ومنصة Merkato الصناعية",en:"OMC Group & Merkato Industrial"},summary:{ar:"تطوير أنظمة الأعمال والـ CRM والأتمتة بالمجموعة، وإدارة العمليات التقنية لمنصة Merkato الفائزة بجائزة إكسون موبيل GESR.",en:"Led group CRM/ERP modernization, workflow automation, and operations for Merkato (ExxonMobil GESR award winner)."}},{period:"2026",track:"institutional",role:{ar:"مهندس أنظمة وتقنية معلومات",en:"Systems & IT Engineer (National Service)"},entity:{ar:"القوات الجوية المصرية (هندسة المطارات)",en:"Egyptian Air Force (Airfield Engineering)"},summary:{ar:"تنفيذ أعمال تقنية وتطوير نظام إدارة مخازن ونقاط صرف داخلي يعمل أوفلاين، مع الحصول على شهادة تقدير رسمية.",en:"Executed engineering IT projects and built an offline inventory and POS platform, earning an official Certificate of Merit."}},{period:"مستمر",track:"civic",role:{ar:"العمل العام والنقابي والمبادرات الشبابية",en:"Public Initiatives, Syndicate & Youth Leadership"},entity:{ar:"نقابة المهندسين بالجيزة · مبادرة تكنو إيجيبت · اتحاد طلاب تحيا مصر",en:"Giza Syndicate of Engineers · Techno Egypt · Tahya Misr Union"},summary:{ar:"عضو لجنة بنقابة المهندسين بالجيزة، ومؤسس مبادرة تكنو إيجيبت، ورئيس اتحاد طلاب سابق، ومشارك في برامج تدريبية وتقنية للشباب.",en:"Committee member at the Giza Syndicate of Engineers, Founder of Techno Egypt, former Student Union President, and youth mentor."}}],L1={ar:["أخصائي ذكاء اصطناعي معتمد، أكاديمية هواوي للمواهب والمعهد القومي للاتصالات (NTI)","مطور ذكاء اصطناعي توليدي ونماذج لغوية، الأمم المتحدة (IOM) و Sprints","برنامج القيادة التنفيذية للقيم، الأكاديمية الوطنية للتدريب (NTA)","سفير التنمية المستدامة والحوكمة، وزارة التخطيط والتنمية الاقتصادية","التصنيع والتصميم الرقمي، جامعة ولاية نيويورك (SUNY Buffalo)","الأنظمة المدمجة وإنترنت الأشياء، جامعة كاليفورنيا إيرفين (UC Irvine)","التمويل في ريادة الأعمال، الغرفة الإسلامية للتجارة والصناعة (ICCD)","الروبوتات والأتمتة الصناعية المتقدمة، نقابة المهندسين المصرية"],en:["Certified AI Specialist, Huawei ICT Talent Academy & National Telecommunication Institute (NTI)","Generative AI & LLM Developer, United Nations (IOM) & Sprints","Executive Value Leadership Program, National Training Academy (NTA)","Sustainable Development & Governance Ambassador, Ministry of Planning & Economic Development","Digital Manufacturing & Design, State University of New York (SUNY Buffalo)","Embedded Systems & IoT Specialization, University of California, Irvine (UC Irvine)","Finance in Entrepreneurship, Islamic Chamber of Commerce, Industry & Agriculture (ICCD)","Advanced Industrial Robotics & Automation, Egyptian Engineers Syndicate"]},U1={ar:{brandSub:"الموقع الرسمي · moshaban.me",nav:{home:"الرئيسية",biography:"السيرة والمسيرة",vision:"الرؤية والملفات",initiatives:"المبادرات والأعمال",media:"المركز الإعلامي",articles:"المقالات",press:"المكتب الإعلامي"},hero:{kicker:"مهندس · مصر",roles:"مهندس ميكاترونكس وذكاء اصطناعي · مؤسس «نسرونكس»",summary:"بنسعى نبني تكنولوجيا حقيقية بإتقان تنفع الناس ومؤسساتنا، ونشارك اللي بنعرفه مع الشباب بصدق. بين تأسيس «نسرونكس» للبرمجيات والذكاء الاصطناعي والعمل العام والمبادرات الشبابية، لسه في أول الطريق وبنتعلّم كل يوم، والنية واضحة: عمل متقن، وأثر نافع، والتوفيق دايماً من عند ربنا.",quote:"«الفرق بين الدول النامية والدول المتقدمة اليوم لم يعد الصناعة وحدها، بل مدى امتلاكها للتكنولوجيا والذكاء الاصطناعي ومن يبدأ أولاً. وعندنا عقول شابة قادرة تضع مصر في مصاف الدول المتقدمة برؤية واضحة وانضباط حقيقي.»",quoteCite:"من لقاء برنامج «مصر المستقبل»، الفضائية المصرية",ctaBio:"تعرّف على مسيرتي",ctaMedia:"اللقاءات والتكريمات",ctaPress:"تواصل ودعوات",portraitSub:"مهندس ميكاترونكس وذكاء اصطناعي · مصر"},home:{dispatchLabel:"أحدث مقال منشور",dispatchCta:"قراءة المقال",dimsKicker:"الصورة الكاملة",dimsTitle:"ثلاثة مسارات بتكمّل بعضها",dims:[{num:"01",title:"العمل العام وخدمة المجتمع",body:"حضور فعلي في الملفات اللي بتهم البلد والشباب، من نقابة المهندسين وندوات الوزارات والاتحادات الشبابية، لتبني ملف التحول الرقمي والأمن القومي التكنولوجي بلغة عملية قريبة من الناس.",cta:"استعراض الرؤية والملفات",to:"/vision"},{num:"02",title:"بناء الشركات والأنظمة",body:"تأسيس شركة «نسرونكس» للبرمجيات المخصصة وحلول الذكاء الاصطناعي وأتمتة الأعمال في مصر والخليج، إلى جانب خبرة ميدانية في التحول الرقمي للمؤسسات والشركات الصناعية.",cta:"تصفح المبادرات والأعمال",to:"/initiatives"},{num:"03",title:"الهندسة والمصدر المفتوح",body:"لأن الفكرة الحقيقية بتبان في التنفيذ: مشاريع وأدوات مفتوحة المصدر منشورة عالمياً، ومساهمات هندسية لتحسين دعم اللغة العربية وأمان البيانات في أنظمة الذكاء الاصطناعي.",cta:"عرض الأعمال الهندسية",to:"/initiatives"}],visionKicker:"أفكار وملفات شغال عليها",visionTitle:"أربعة محاور أساسية",visionMore:"قراءة التفاصيل كاملة",mediaKicker:"الظهور الإعلامي والتوثيق",mediaTitle:"مختارات من اللقاءات والفعاليات والتكريمات",mediaMore:"دخول المركز الإعلامي الكامل",articlesKicker:"مقالات وأفكار",articlesTitle:"أحدث المقالات والكتابات",articlesMore:"جميع المقالات"},biography:{kicker:"السيرة الذاتية",title:"السيرة والمسيرة",lede:"مهندس ميكاترونكس وحلول ذكاء اصطناعي، أعمل على بناء أنظمة تشغيلية آمنة للمؤسسات والمشاركة في ملفات التحول الرقمي وتأهيل الشباب.",factsTitle:"ملخص سريع",facts:[{k:"التعليم",v:"بكالوريوس هندسة الميكاترونكس"},{k:"التخصص",v:"هندسة البرمجيات والذكاء الاصطناعي والتحول الرقمي"},{k:"العمل العام والنقابي",v:"عضو لجنة بنقابة المهندسين بالجيزة · رئيس اتحاد طلاب سابق"},{k:"برامج وتأهيل",v:"أكاديمية هواوي للمواهب و NTI · الأمم المتحدة (IOM) · الأكاديمية الوطنية للتدريب · وزارة التخطيط"}],timelineTitle:"الخبرات والمسيرة المهنية",credentialsTitle:"شهادات وبرامج مختارة"},vision:{kicker:"رؤية ومنهج عمل",title:"الرؤية والملفات",lede:"أربعة محاور عملية تجمع بين الفهم الهندسي والواقع المؤسسي في مصر والعالم العربي، بعيداً عن التنظير.",actionLabel:"خطوات ومنجزات فعلية:"},initiatives:{kicker:"الأعمال والمبادرات",title:"المبادرات والأعمال الهندسية",lede:"ملخص للشركات والمبادرات الشبابية التي أسستها، وأبرز الأنظمة التشغيلية والأدوات المفتوحة المصدر التي أعمل عليها.",flagshipsTitle:"الكيانات والمبادرات الرئيسية",systemsTitle:"نماذج من الأنظمة والمشاريع المنفّذة",ossTitle:"المصدر المفتوح والمساهمات العالمية",ossSub:"أدوات وحزم برمجية منشورة ومفتوحة للجميع على GitHub و PyPI و npm."},media:{kicker:"المركز الإعلامي والتوثيق",title:"اللقاءات والفعاليات والتكريمات",lede:"أرشيف مختار من اللقاءات التلفزيونية والإذاعية، والمشاركات الوزارية والميدانية، والشهادات والدروع الرسمية.",tvTitle:"اللقاءات التلفزيونية والإذاعية",watchYoutube:"مشاهدة الحلقة على يوتيوب",photosTitle:"الفعاليات الوزارية والميدانية",honorsTitle:"الشهادات والوثائق والدروع الرسمية",close:"إغلاق"},articles:{kicker:"مقالات وأفكار",title:"المقالات والكتابات",lede:"مقالات مختصرة وعملية حول التكنولوجيا، والذكاء الاصطناعي في المؤسسات، وتأهيل الشباب لسوق العمل الحديث.",back:"العودة إلى جميع المقالات",related:"رابط تقني مرتبط"},press:{kicker:"المكتب الإعلامي والتواصل",title:"المكتب الإعلامي والتواصل",lede:"للصحفيين ومنظمي الفعاليات والمؤسسات والشركات: نبذة رسمية جاهزة للنشر، وقنوات التواصل المباشرة للدعوات والتعاون.",bioShortTitle:"نبذة رسمية مختصرة (جاهزة للنشر)",bioShort:"المهندس محمد شعبان إبراهيم العتماني، مهندس ميكاترونكس وذكاء اصطناعي، ومؤسس شركة «نسرونكس» لهندسة البرمجيات وحلول الذكاء الاصطناعي، ومؤسس مبادرة «تكنو إيجيبت»، وعضو لجنة بنقابة المهندسين بالجيزة. شارك في برامج تأهيل شبابية وتقنية لآلاف الطلاب والمهندسين، وقدّم جلسات وندوات متخصصة في وزارة الاتصالات ومصلحة الضرائب، وله عدد من التكريمات الوطنية والإقليمية.",copyBio:"نسخ النبذة الرسمية",copied:"تم النسخ",downloadPortrait:"تحميل الصورة الرسمية",channelsTitle:"قنوات التواصل الرسمية",formTitle:"دعوة أو طلب تعاون",name:"الاسم والجهة",track:"موضوع التواصل",tracks:["دعوة إعلامية أو لقاء صحفي / تلفزيوني","دعوة مؤتمر أو ندوة أو ورشة عمل","مشروع برمجيات أو ذكاء اصطناعي (نسرونكس)","شراكة شبابية أو مبادرة تدريبية"],details:"ملخص سريع للتفاصيل",sendEmail:"إرسال عبر البريد الرسمي",sendWhatsapp:"تواصل عبر واتساب",note:"تُفتح رسالتك منظمة مباشرة عبر البريد أو واتساب بدون نماذج تتبع خارجية."},footer:{rights:"الموقع الرسمي للمهندس محمد شعبان إبراهيم العتماني · moshaban.me"}},en:{brandSub:"Official Website · moshaban.me",nav:{home:"Home",biography:"Biography",vision:"Vision",initiatives:"Initiatives",media:"Media",articles:"Writing",press:"Press"},hero:{kicker:"Engineer · Egypt",roles:"Mechatronics & Applied AI Engineer · Founder of Nisronix",summary:"Striving to build dependable software and AI with genuine craft that serves people and institutions, while sharing what we learn honestly with young engineers. Between founding Nisronix Systems and public youth initiatives, we are still early in the journey, learning every day with a clear intention: sincere work, lasting benefit, and trusting God for guidance and impact.",quote:"“The divide between developing and advanced nations today is no longer industry alone, but technological mastery, AI readiness, and who starts first. With clear vision and real discipline, our youth can place Egypt among leading nations.”",quoteCite:"From “Masr El-Mostaqbal”, Egyptian Satellite Channel (Al-Masriya)",ctaBio:"Biography & Experience",ctaMedia:"Media & Honors",ctaPress:"Press & Contact",portraitSub:"Mechatronics & Applied AI Engineer · Egypt"},home:{dispatchLabel:"Latest Essay",dispatchCta:"Read essay",dimsKicker:"Full Picture",dimsTitle:"Three Connected Tracks",dims:[{num:"01",title:"Public Work & Civic Impact",body:"Active participation in files that matter to youth and institutions, across the Engineers Syndicate, ministerial sessions, and national youth programs.",cta:"Explore Vision & Files",to:"/vision"},{num:"02",title:"Company & Systems Building",body:"Founder of Nisronix for custom software, Arabic AI agents, ERP automation, and offline enterprise platforms serving Egypt and the GCC.",cta:"Explore Initiatives & Work",to:"/initiatives"},{num:"03",title:"Engineering & Open Source",body:"Backing ideas with live execution: published open-source packages and upstream contributions improving Arabic language support and AI data security.",cta:"View Engineering Work",to:"/initiatives"}],visionKicker:"Core Focus Areas",visionTitle:"Four Practical Pillars",visionMore:"Read full vision",mediaKicker:"Media & Recognition",mediaTitle:"Selected Broadcasts, Events & Honors",mediaMore:"Open full Media Center",articlesKicker:"Essays & Notes",articlesTitle:"Recent Writing",articlesMore:"All articles"},biography:{kicker:"Biography",title:"Biography & Experience",lede:"Mechatronics and Applied AI Engineer focused on secure enterprise systems, institutional digital transformation, and youth technical initiatives.",factsTitle:"Profile Overview",facts:[{k:"Education",v:"B.Sc. in Mechatronics Engineering"},{k:"Focus",v:"Software, Enterprise AI & Digital Transformation"},{k:"Public & Syndicate",v:"Giza Syndicate of Engineers · Former Student Union President"},{k:"Programs & Training",v:"Huawei Talent Academy & NTI · UN (IOM) · National Training Academy · Ministry of Planning"}],timelineTitle:"Experience & Public Roles",credentialsTitle:"Selected Credentials & Programs"},vision:{kicker:"Vision & Focus",title:"Vision & Core Files",lede:"Four practical pillars connecting engineering depth with real institutional and youth priorities across Egypt and the region.",actionLabel:"Concrete work on the ground:"},initiatives:{kicker:"Ventures & Initiatives",title:"Initiatives & Engineering Work",lede:"An overview of the companies and youth initiatives I founded, alongside selected deployed systems and open-source tools.",flagshipsTitle:"Core Entities & Initiatives",systemsTitle:"Selected Deployed Systems",ossTitle:"Open-Source Tools & Contributions",ossSub:"Public packages and upstream engineering contributions on GitHub, PyPI, and npm."},media:{kicker:"Media Center",title:"Broadcasts, Events & Honors",lede:"Selected television and radio interviews, ministerial and field appearances, and official certificates and shields.",tvTitle:"Television & Radio Interviews",watchYoutube:"Watch interview on YouTube",photosTitle:"Ministerial & Field Appearances",honorsTitle:"Official Certificates, Documents & Shields",close:"Close"},articles:{kicker:"Writing",title:"Articles & Essays",lede:"Concise essays on technology, practical enterprise AI, and preparing young graduates for modern industry.",back:"Back to all articles",related:"Related link"},press:{kicker:"Press & Contact",title:"Press Kit & Contact",lede:"For journalists, event organizers, institutions, and companies: copy-ready biography, official portrait, and direct inquiry channels.",bioShortTitle:"Official Short Bio (Press-Ready)",bioShort:"Eng. Mohamed Shaban Ibrahim El-Atmani is a Mechatronics and Applied AI Engineer, Founder of Nisronix Systems for custom software and AI engineering, Founder of Techno Egypt, and a committee member at the Giza Syndicate of Engineers. He has led youth technical programs reaching thousands of students, delivered specialized sessions at MCIT and the Egyptian Tax Authority, and received national and regional recognitions.",copyBio:"Copy official bio",copied:"Copied",downloadPortrait:"Download official portrait",channelsTitle:"Official Channels",formTitle:"Invitations & Inquiries",name:"Name & Organization",track:"Inquiry Type",tracks:["Media Interview / Press Request","Conference, Panel or Institutional Workshop","Custom Software / AI Project (Nisronix)","Youth Initiative or Training Partnership"],details:"Brief summary",sendEmail:"Send via Official Email",sendWhatsapp:"Message on WhatsApp",note:"Opens directly in your email client or WhatsApp with your summary pre-filled."},footer:{rights:"Official Website of Eng. Mohamed Shaban Ibrahim El-Atmani · moshaban.me"}}};function Ia(d){return U1[d]}function Xy({size:d=36,className:s=""}){return l.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 64 64",width:d,height:d,className:s,"aria-hidden":"true",children:[l.jsx("rect",{x:"1.5",y:"1.5",width:"61",height:"61",rx:"11",fill:"var(--monogram-bg)",stroke:"var(--brass-border)",strokeWidth:"1.75"}),l.jsx("rect",{x:"6",y:"6",width:"52",height:"52",rx:"7.5",fill:"none",stroke:"var(--brass)",strokeOpacity:"0.28",strokeWidth:"1"}),l.jsx("path",{d:"M16 45V18H21.5L32 33.2L42.5 18H48V45H43V26.2L32 41.6L21 26.2V45H16Z",fill:"var(--monogram-ink)"}),l.jsx("rect",{x:"27",y:"46.5",width:"10",height:"3",rx:"1.5",fill:"var(--brass)"})]})}function B1(d,s){for(var u=0;u<s.length;u++){var c=s[u];c.enumerable=c.enumerable||!1,c.configurable=!0,"value"in c&&(c.writable=!0),Object.defineProperty(d,c.key,c)}}function I1(d,s,u){return s&&B1(d.prototype,s),d}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var $n,_c,Rt,Ui,Bi,xl,Qy,hr,_l,Py,li,va,Fy,Zy=function(){return $n||typeof window<"u"&&($n=window.gsap)&&$n.registerPlugin&&$n},Wy=1,vl=[],be=[],Ba=[],Ns=Date.now,gf=function(s,u){return u},H1=function(){var s=_l.core,u=s.bridge||{},c=s._scrollers,f=s._proxies;c.push.apply(c,be),f.push.apply(f,Ba),be=c,Ba=f,gf=function(v,y){return u[v](y)}},Hi=function(s,u){return~Ba.indexOf(s)&&Ba[Ba.indexOf(s)+1][u]},Cs=function(s){return!!~Py.indexOf(s)},ht=function(s,u,c,f,m){return s.addEventListener(u,c,{passive:f!==!1,capture:!!m})},ft=function(s,u,c,f){return s.removeEventListener(u,c,!!f)},oc="scrollLeft",cc="scrollTop",pf=function(){return li&&li.isPressed||be.cache++},Cc=function(s,u){var c=function f(m){if(m||m===0){Wy&&Rt.history.scrollRestoration!=="manual"&&(Rt.history.scrollRestoration="manual");var v=li&&li.isPressed;m=f.v=Math.round(m)||(li&&li.iOS?1:0),s(m),f.cacheID=be.cache,v&&gf("ss",m)}else(u||be.cache!==f.cacheID||gf("ref"))&&(f.cacheID=be.cache,f.v=s());return f.v+f.offset};return c.offset=0,s&&c},yt={s:oc,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Cc(function(d){return arguments.length?Rt.scrollTo(d,Un.sc()):Rt.pageXOffset||Ui[oc]||Bi[oc]||xl[oc]||0})},Un={s:cc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:yt,sc:Cc(function(d){return arguments.length?Rt.scrollTo(yt.sc(),d):Rt.pageYOffset||Ui[cc]||Bi[cc]||xl[cc]||0})},zt=function(s,u){return(u&&u._ctx&&u._ctx.selector||$n.utils.toArray)(s)[0]||(typeof s=="string"&&$n.config().nullTargetWarn!==!1?console.warn("Element not found:",s):null)},G1=function(s,u){for(var c=u.length;c--;)if(u[c]===s||u[c].contains(s))return!0;return!1},qi=function(s,u){var c=u.s,f=u.sc;Cs(s)&&(s=Ui.scrollingElement||Bi);var m=be.indexOf(s),v=f===Un.sc?1:2;!~m&&(m=be.push(s)-1),be[m+v]||ht(s,"scroll",pf);var y=be[m+v],R=y||(be[m+v]=Cc(Hi(s,c),!0)||(Cs(s)?f:Cc(function(k){return arguments.length?s[c]=k:s[c]})));return R.target=s,y||(R.smooth=$n.getProperty(s,"scrollBehavior")==="smooth"),R},yf=function(s,u,c){var f=s,m=s,v=Ns(),y=v,R=u||50,k=Math.max(500,R*3),A=function(I,Z){var W=Ns();Z||W-v>R?(m=f,f=I,y=v,v=W):c?f+=I:f=m+(I-m)/(W-y)*(v-y)},j=function(){m=f=c?0:f,y=v=0},D=function(I){var Z=y,W=m,Se=Ns();return(I||I===0)&&I!==f&&A(I),v===y||Se-y>k?0:(f+(c?W:-W))/((c?Se:v)-Z)*1e3};return{update:A,reset:j,getVelocity:D}},ys=function(s,u){return u&&!s._gsapAllow&&s.cancelable!==!1&&s.preventDefault(),s.changedTouches?s.changedTouches[0]:s},ty=function(s){var u=Math.max.apply(Math,s),c=Math.min.apply(Math,s);return Math.abs(u)>=Math.abs(c)?u:c},Ky=function(){_l=$n.core.globals().ScrollTrigger,_l&&_l.core&&H1()},Jy=function(s){return $n=s||Zy(),!_c&&$n&&typeof document<"u"&&document.body&&(Rt=window,Ui=document,Bi=Ui.documentElement,xl=Ui.body,Py=[Rt,Ui,Bi,xl],$n.utils.clamp,Fy=$n.core.context||function(){},hr="onpointerenter"in xl?"pointer":"mouse",Qy=bn.isTouch=Rt.matchMedia&&Rt.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Rt||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,va=bn.eventTypes=("ontouchstart"in Bi?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Bi?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Wy=0},500),_c=1),_l||Ky(),_c};yt.op=Un;be.cache=0;var bn=(function(){function d(u){this.init(u)}var s=d.prototype;return s.init=function(c){_c||Jy($n)||console.warn("Please gsap.registerPlugin(Observer)"),_l||Ky();var f=c.tolerance,m=c.dragMinimum,v=c.type,y=c.target,R=c.lineHeight,k=c.debounce,A=c.preventDefault,j=c.onStop,D=c.onStopDelay,E=c.ignore,I=c.wheelSpeed,Z=c.event,W=c.onDragStart,Se=c.onDragEnd,Ne=c.onDrag,ee=c.onPress,V=c.onRelease,Ke=c.onRight,ue=c.onLeft,U=c.onUp,cn=c.onDown,un=c.onChangeX,Q=c.onChangeY,Ue=c.onChange,J=c.onToggleX,et=c.onToggleY,nn=c.onHover,ze=c.onHoverEnd,L=c.onMove,H=c.ignoreCheck,P=c.isNormalizer,re=c.onGestureStart,x=c.onGestureEnd,qe=c.onWheel,vt=c.onEnable,bt=c.onDisable,tn=c.onClick,nt=c.scrollSpeed,Mn=c.capture,Ye=c.allowClicks,Xn=c.lockAxis,xn=c.onLockAxis;this.target=y=zt(y)||Bi,this.vars=c,E&&(E=$n.utils.toArray(E)),f=f||1e-9,m=m||0,I=I||1,nt=nt||1,v=v||"wheel,touch,pointer",k=k!==!1,R||(R=parseFloat(Rt.getComputedStyle(xl).lineHeight)||22);var xt,q,ie,de,Je,pn,an,C=this,fe=0,_n=0,_t=c.passive||!A&&c.passive!==!1,je=qi(y,yt),St=qi(y,Un),Ot=je(),At=St(),dn=~v.indexOf("touch")&&!~v.indexOf("pointer")&&va[0]==="pointerdown",kt=Cs(y),$e=y.ownerDocument||Ui,Et=[0,0,0],yn=[0,0,0],Lt=0,Ha=function(){return Lt=Ns()},fn=function(F,he){return(C.event=F)&&E&&G1(F.target,E)||he&&dn&&F.pointerType!=="touch"||H&&H(F,he)},Yi=function(){C._vx.reset(),C._vy.reset(),q.pause(),j&&j(C)},Ut=function(){var F=C.deltaX=ty(Et),he=C.deltaY=ty(yn),O=Math.abs(F)>=f,le=Math.abs(he)>=f;Ue&&(O||le)&&Ue(C,F,he,Et,yn),O&&(Ke&&C.deltaX>0&&Ke(C),ue&&C.deltaX<0&&ue(C),un&&un(C),J&&C.deltaX<0!=fe<0&&J(C),fe=C.deltaX,Et[0]=Et[1]=Et[2]=0),le&&(cn&&C.deltaY>0&&cn(C),U&&C.deltaY<0&&U(C),Q&&Q(C),et&&C.deltaY<0!=_n<0&&et(C),_n=C.deltaY,yn[0]=yn[1]=yn[2]=0),(de||ie)&&(L&&L(C),ie&&(W&&ie===1&&W(C),Ne&&Ne(C),ie=0),de=!1),pn&&!(pn=!1)&&xn&&xn(C),Je&&(qe(C),Je=!1),xt=0},xa=function(F,he,O){Et[O]+=F,yn[O]+=he,C._vx.update(F),C._vy.update(he),k?xt||(xt=requestAnimationFrame(Ut)):Ut()},_a=function(F,he){Xn&&!an&&(C.axis=an=Math.abs(F)>Math.abs(he)?"x":"y",pn=!0),an!=="y"&&(Et[2]+=F,C._vx.update(F,!0)),an!=="x"&&(yn[2]+=he,C._vy.update(he,!0)),k?xt||(xt=requestAnimationFrame(Ut)):Ut()},Sa=function(F){if(!fn(F,1)){F=ys(F,A);var he=F.clientX,O=F.clientY,le=he-C.x,$=O-C.y,se=C.isDragging;C.x=he,C.y=O,(se||(le||$)&&(Math.abs(C.startX-he)>=m||Math.abs(C.startY-O)>=m))&&(ie||(ie=se?2:1),se||(C.isDragging=!0),_a(le,$))}},Ga=C.onPress=function(ae){fn(ae,1)||ae&&ae.button||(C.axis=an=null,q.pause(),C.isPressed=!0,ae=ys(ae),fe=_n=0,C.startX=C.x=ae.clientX,C.startY=C.y=ae.clientY,C._vx.reset(),C._vy.reset(),ht(P?y:$e,va[1],Sa,_t,!0),C.deltaX=C.deltaY=0,ee&&ee(C))},ne=C.onRelease=function(ae){if(!fn(ae,1)){ft(P?y:$e,va[1],Sa,!0);var F=!isNaN(C.y-C.startY),he=C.isDragging,O=he&&(Math.abs(C.x-C.startX)>3||Math.abs(C.y-C.startY)>3),le=ys(ae);!O&&F&&(C._vx.reset(),C._vy.reset(),A&&Ye&&$n.delayedCall(.08,function(){if(Ns()-Lt>300&&!ae.defaultPrevented){if(ae.target.click)ae.target.click();else if($e.createEvent){var $=$e.createEvent("MouseEvents");$.initMouseEvent("click",!0,!0,Rt,1,le.screenX,le.screenY,le.clientX,le.clientY,!1,!1,!1,!1,0,null),ae.target.dispatchEvent($)}}})),C.isDragging=C.isGesturing=C.isPressed=!1,j&&he&&!P&&q.restart(!0),ie&&Ut(),Se&&he&&Se(C),V&&V(C,O)}},qa=function(F){return F.touches&&F.touches.length>1&&(C.isGesturing=!0)&&re(F,C.isDragging)},wt=function(){return(C.isGesturing=!1)||x(C)},Tt=function(F){if(!fn(F)){var he=je(),O=St();xa((he-Ot)*nt,(O-At)*nt,1),Ot=he,At=O,j&&q.restart(!0)}},tt=function(F){if(!fn(F)){F=ys(F,A),qe&&(Je=!0);var he=(F.deltaMode===1?R:F.deltaMode===2?Rt.innerHeight:1)*I;xa(F.deltaX*he,F.deltaY*he,0),j&&!P&&q.restart(!0)}},Ya=function(F){if(!fn(F)){var he=F.clientX,O=F.clientY,le=he-C.x,$=O-C.y;C.x=he,C.y=O,de=!0,j&&q.restart(!0),(le||$)&&_a(le,$)}},Va=function(F){C.event=F,nn(C)},da=function(F){C.event=F,ze(C)},Vi=function(F){return fn(F)||ys(F,A)&&tn(C)};q=C._dc=$n.delayedCall(D||.25,Yi).pause(),C.deltaX=C.deltaY=0,C._vx=yf(0,50,!0),C._vy=yf(0,50,!0),C.scrollX=je,C.scrollY=St,C.isDragging=C.isGesturing=C.isPressed=!1,Fy(this),C.enable=function(ae){return C.isEnabled||(ht(kt?$e:y,"scroll",pf),v.indexOf("scroll")>=0&&ht(kt?$e:y,"scroll",Tt,_t,Mn),v.indexOf("wheel")>=0&&ht(y,"wheel",tt,_t,Mn),(v.indexOf("touch")>=0&&Qy||v.indexOf("pointer")>=0)&&(ht(y,va[0],Ga,_t,Mn),ht($e,va[2],ne),ht($e,va[3],ne),Ye&&ht(y,"click",Ha,!0,!0),tn&&ht(y,"click",Vi),re&&ht($e,"gesturestart",qa),x&&ht($e,"gestureend",wt),nn&&ht(y,hr+"enter",Va),ze&&ht(y,hr+"leave",da),L&&ht(y,hr+"move",Ya)),C.isEnabled=!0,C.isDragging=C.isGesturing=C.isPressed=de=ie=!1,C._vx.reset(),C._vy.reset(),Ot=je(),At=St(),ae&&ae.type&&Ga(ae),vt&&vt(C)),C},C.disable=function(){C.isEnabled&&(vl.filter(function(ae){return ae!==C&&Cs(ae.target)}).length||ft(kt?$e:y,"scroll",pf),C.isPressed&&(C._vx.reset(),C._vy.reset(),ft(P?y:$e,va[1],Sa,!0)),ft(kt?$e:y,"scroll",Tt,Mn),ft(y,"wheel",tt,Mn),ft(y,va[0],Ga,Mn),ft($e,va[2],ne),ft($e,va[3],ne),ft(y,"click",Ha,!0),ft(y,"click",Vi),ft($e,"gesturestart",qa),ft($e,"gestureend",wt),ft(y,hr+"enter",Va),ft(y,hr+"leave",da),ft(y,hr+"move",Ya),C.isEnabled=C.isPressed=C.isDragging=!1,bt&&bt(C))},C.kill=C.revert=function(){C.disable();var ae=vl.indexOf(C);ae>=0&&vl.splice(ae,1),li===C&&(li=0)},vl.push(C),P&&Cs(y)&&(li=C),C.enable(Z)},I1(d,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),d})();bn.version="3.15.1";bn.create=function(d){return new bn(d)};bn.register=Jy;bn.getAll=function(){return vl.slice()};bn.getById=function(d){return vl.filter(function(s){return s.vars.id===d})[0]};Zy()&&$n.registerPlugin(bn);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Y,pl,ve,Ge,Kt,Le,Df,jc,ks,js,bs,uc,rt,zc,vf,gt,ay,iy,yl,$y,cf,ev,mt,bf,nv,tv,Li,xf,Mf,Sl,zf,Gi,_f,uf,dc=1,lt=Date.now,df=lt(),ua=0,xs=0,ry=function(s,u,c){var f=Wt(s)&&(s.substr(0,6)==="clamp("||s.indexOf("max")>-1);return c["_"+u+"Clamp"]=f,f?s.substr(6,s.length-7):s},ly=function(s,u){return u&&(!Wt(s)||s.substr(0,6)!=="clamp(")?"clamp("+s+")":s},q1=function d(){return xs&&requestAnimationFrame(d)},sy=function(){return zc=1},oy=function(){return zc=0},La=function(s){return s},_s=function(s){return Math.round(s*1e5)/1e5||0},av=function(){return typeof window<"u"},iv=function(){return Y||av()&&(Y=window.gsap)&&Y.registerPlugin&&Y},xr=function(s){return!!~Df.indexOf(s)},rv=function(s){return(s==="Height"?zf:ve["inner"+s])||Kt["client"+s]||Le["client"+s]},lv=function(s){return Hi(s,"getBoundingClientRect")||(xr(s)?function(){return Tc.width=ve.innerWidth,Tc.height=zf,Tc}:function(){return ri(s)})},Y1=function(s,u,c){var f=c.d,m=c.d2,v=c.a;return(v=Hi(s,"getBoundingClientRect"))?function(){return v()[f]}:function(){return(u?rv(m):s["client"+m])||0}},V1=function(s,u){return!u||~Ba.indexOf(s)?lv(s):function(){return Tc}},Ua=function(s,u){var c=u.s,f=u.d2,m=u.d,v=u.a;return Math.max(0,(c="scroll"+f)&&(v=Hi(s,c))?v()-lv(s)()[m]:xr(s)?(Kt[c]||Le[c])-rv(f):s[c]-s["offset"+f])},fc=function(s,u){for(var c=0;c<yl.length;c+=3)(!u||~u.indexOf(yl[c+1]))&&s(yl[c],yl[c+1],yl[c+2])},Wt=function(s){return typeof s=="string"},st=function(s){return typeof s=="function"},Ss=function(s){return typeof s=="number"},mr=function(s){return typeof s=="object"},vs=function(s,u,c){return s&&s.progress(u?0:1)&&c&&s.pause()},fl=function(s,u,c){if(s.enabled){var f=s._ctx?s._ctx.add(function(){return u(s,c)}):u(s,c);f&&f.totalTime&&(s.callbackAnimation=f)}},hl=Math.abs,sv="left",ov="top",Rf="right",Of="bottom",yr="width",vr="height",Ds="Right",Ms="Left",zs="Top",Rs="Bottom",Dn="padding",sa="margin",El="Width",kf="Height",kn="px",oa=function(s){return ve.getComputedStyle(s.nodeType===Node.DOCUMENT_NODE?s.scrollingElement:s)},X1=function(s){var u=oa(s).position;s.style.position=u==="absolute"||u==="fixed"?u:"relative"},cy=function(s,u){for(var c in u)c in s||(s[c]=u[c]);return s},ri=function(s,u){var c=u&&oa(s)[vf]!=="matrix(1, 0, 0, 1, 0, 0)"&&Y.to(s,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),f=s.getBoundingClientRect?s.getBoundingClientRect():s.scrollingElement.getBoundingClientRect();return c&&c.progress(0).kill(),f},Dc=function(s,u){var c=u.d2;return s["offset"+c]||s["client"+c]||0},cv=function(s){var u=[],c=s.labels,f=s.duration(),m;for(m in c)u.push(c[m]/f);return u},Q1=function(s){return function(u){return Y.utils.snap(cv(s),u)}},Lf=function(s){var u=Y.utils.snap(s),c=Array.isArray(s)&&s.slice(0).sort(function(f,m){return f-m});return c?function(f,m,v){v===void 0&&(v=.001);var y;if(!m)return u(f);if(m>0){for(f-=v,y=0;y<c.length;y++)if(c[y]>=f)return c[y];return c[y-1]}else for(y=c.length,f+=v;y--;)if(c[y]<=f)return c[y];return c[0]}:function(f,m,v){v===void 0&&(v=.001);var y=u(f);return!m||Math.abs(y-f)<v||y-f<0==m<0?y:u(m<0?f-s:f+s)}},P1=function(s){return function(u,c){return Lf(cv(s))(u,c.direction)}},hc=function(s,u,c,f){return c.split(",").forEach(function(m){return s(u,m,f)})},Vn=function(s,u,c,f,m){return s.addEventListener(u,c,{passive:!f,capture:!!m})},qn=function(s,u,c,f){return s.removeEventListener(u,c,!!f)},mc=function(s,u,c){c=c&&c.wheelHandler,c&&(s(u,"wheel",c),s(u,"touchmove",c))},uy={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},gc={toggleActions:"play",anticipatePin:0},Mc={top:0,left:0,center:.5,bottom:1,right:1},Sc=function(s,u){if(Wt(s)){var c=s.indexOf("="),f=~c?+(s.charAt(c-1)+1)*parseFloat(s.substr(c+1)):0;~c&&(s.indexOf("%")>c&&(f*=u/100),s=s.substr(0,c-1)),s=f+(s in Mc?Mc[s]*u:~s.indexOf("%")?parseFloat(s)*u/100:parseFloat(s)||0)}return s},pc=function(s,u,c,f,m,v,y,R){var k=m.startColor,A=m.endColor,j=m.fontSize,D=m.indent,E=m.fontWeight,I=Ge.createElement("div"),Z=xr(c)||Hi(c,"pinType")==="fixed",W=s.indexOf("scroller")!==-1,Se=Z?Le:c.tagName==="IFRAME"?c.contentDocument.body:c,Ne=s.indexOf("start")!==-1,ee=Ne?k:A,V="border-color:"+ee+";font-size:"+j+";color:"+ee+";font-weight:"+E+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return V+="position:"+((W||R)&&Z?"fixed;":"absolute;"),(W||R||!Z)&&(V+=(f===Un?Rf:Of)+":"+(v+parseFloat(D))+"px;"),y&&(V+="box-sizing:border-box;text-align:left;width:"+y.offsetWidth+"px;"),I._isStart=Ne,I.setAttribute("class","gsap-marker-"+s+(u?" marker-"+u:"")),I.style.cssText=V,I.innerText=u||u===0?s+"-"+u:s,Se.children[0]?Se.insertBefore(I,Se.children[0]):Se.appendChild(I),I._offset=I["offset"+f.op.d2],Ac(I,0,f,Ne),I},Ac=function(s,u,c,f){var m={display:"block"},v=c[f?"os2":"p2"],y=c[f?"p2":"os2"];s._isFlipped=f,m[c.a+"Percent"]=f?-100:0,m[c.a]=f?"1px":0,m["border"+v+El]=1,m["border"+y+El]=0,m[c.p]=u+"px",Y.set(s,m)},ye=[],Sf={},Ls,dy=function(){return lt()-ua>34&&(Ls||(Ls=requestAnimationFrame(si)))},ml=function(){(!mt||!mt.isPressed||mt.startX>Le.clientWidth)&&(be.cache++,mt?Ls||(Ls=requestAnimationFrame(si)):si(),ua||Sr("scrollStart"),ua=lt())},ff=function(){tv=ve.innerWidth,nv=ve.innerHeight},As=function(s){be.cache++,(s===!0||!rt&&!ev&&!Ge.fullscreenElement&&!Ge.webkitFullscreenElement&&(!bf||tv!==ve.innerWidth||Math.abs(ve.innerHeight-nv)>ve.innerHeight*.25))&&jc.restart(!0)},_r={},F1=[],uv=function d(){return qn(ge,"scrollEnd",d)||gr(!0)},Sr=function(s){return _r[s]&&_r[s].map(function(u){return u()})||F1},Zt=[],dv=function(s){for(var u=0;u<Zt.length;u+=5)(!s||Zt[u+4]&&Zt[u+4].query===s)&&(Zt[u].style.cssText=Zt[u+1],Zt[u].getBBox&&Zt[u].setAttribute("transform",Zt[u+2]||""),Zt[u+3].uncache=1)},fv=function(){be.cache++,be.forEach(function(s){return st(s)&&(s.rec=s())})},Uf=function(s,u){var c;for(gt=0;gt<ye.length;gt++)c=ye[gt],c&&(!u||c._ctx===u)&&(s?c.kill(1):c.revert(!0,!0));Gi=!0,u&&dv(u),u||Sr("revert")},hv=function(s,u){be.cache++,(u||!pt)&&be.forEach(function(c){return st(c)&&c.cacheID++&&(c.rec=0)}),Wt(s)&&(Mf=s,ve.history.scrollRestoration!==s&&(ve.history.scrollRestoration=s))},pt,br=0,fy,Z1=function(){if(fy!==br){var s=fy=br;requestAnimationFrame(function(){return s===br&&gr(!0)})}},mv=function(){Le.appendChild(Sl),zf=!mt&&Sl.offsetHeight||ve.innerHeight,Le.removeChild(Sl)},hy=function(s){return ks(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(u){return u.style.display=s?"none":"block"})},gr=function(s,u){if(Kt=Ge.documentElement,Le=Ge.body,Df=[ve,Ge,Kt,Le],ua&&!s&&!Gi){Vn(ge,"scrollEnd",uv);return}mv(),pt=ge.isRefreshing=!0,Gi||fv();var c=Sr("refreshInit");$y&&ge.sort(),u||Uf(),be.forEach(function(f){st(f)&&(f.smooth&&(f.target.style.scrollBehavior="auto"),f(0))}),ye.slice(0).forEach(function(f){return f.refresh()}),Gi=!1,ye.forEach(function(f){if(f._subPinOffset&&f.pin){var m=f.vars.horizontal?"offsetWidth":"offsetHeight",v=f.pin[m];f.revert(!0,1),f.adjustPinSpacing(f.pin[m]-v),f.refresh()}}),_f=1,hy(!0),ye.forEach(function(f){var m=Ua(f.scroller,f._dir),v=f.vars.end==="max"||f._endClamp&&f.end>m,y=f._startClamp&&f.start>=m;(v||y)&&f.setPositions(y?m-1:f.start,v?Math.max(y?m:f.start+1,m):f.end,!0)}),hy(!1),_f=0,c.forEach(function(f){return f&&f.render&&f.render(-1)}),be.forEach(function(f){st(f)&&(f.smooth&&requestAnimationFrame(function(){return f.target.style.scrollBehavior="smooth"}),f.rec&&f(f.rec))}),hv(Mf,1),jc.pause(),br++,pt=2,si(2),ye.forEach(function(f){return st(f.vars.onRefresh)&&f.vars.onRefresh(f)}),pt=ge.isRefreshing=!1,Sr("refresh")},Af=0,Ec=1,Os,si=function(s){if(s===2||!pt&&!Gi){ge.isUpdating=!0,Os&&Os.update(0);var u=ye.length,c=lt(),f=c-df>=50,m=u&&ye[0].scroll();if(Ec=Af>m?-1:1,pt||(Af=m),f&&(ua&&!zc&&c-ua>200&&(ua=0,Sr("scrollEnd")),bs=df,df=c),Ec<0){for(gt=u;gt-- >0;)ye[gt]&&ye[gt].update(0,f);Ec=1}else for(gt=0;gt<u;gt++)ye[gt]&&ye[gt].update(0,f);ge.isUpdating=!1}Ls=0},Ef=[sv,ov,Of,Rf,sa+Rs,sa+Ds,sa+zs,sa+Ms,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],wc=Ef.concat([yr,vr,"boxSizing","max"+El,"max"+kf,"position",sa,Dn,Dn+zs,Dn+Ds,Dn+Rs,Dn+Ms]),W1=function(s,u,c){Al(c);var f=s._gsap;if(f.spacerIsNative)Al(f.spacerState);else if(s._gsap.swappedIn){var m=u.parentNode;m&&(m.insertBefore(s,u),m.removeChild(u))}s._gsap.swappedIn=!1},hf=function(s,u,c,f){if(!s._gsap.swappedIn){for(var m=Ef.length,v=u.style,y=s.style,R;m--;)R=Ef[m],v[R]=c[R];v.position=c.position==="absolute"?"absolute":"relative",c.display==="inline"&&(v.display="inline-block"),y[Of]=y[Rf]="auto",v.flexBasis=c.flexBasis||"auto",v.overflow="visible",v.boxSizing="border-box",v[yr]=Dc(s,yt)+kn,v[vr]=Dc(s,Un)+kn,v[Dn]=y[sa]=y[ov]=y[sv]="0",Al(f),y[yr]=y["max"+El]=c[yr],y[vr]=y["max"+kf]=c[vr],y[Dn]=c[Dn],s.parentNode!==u&&(s.parentNode.insertBefore(u,s),u.appendChild(s)),s._gsap.swappedIn=!0}},K1=/([A-Z])/g,Al=function(s){if(s){var u=s.t.style,c=s.length,f=0,m,v;for((s.t._gsap||Y.core.getCache(s.t)).uncache=1;f<c;f+=2)v=s[f+1],m=s[f],v?u[m]=v:u[m]&&u.removeProperty(m.replace(K1,"-$1").toLowerCase())}},yc=function(s){for(var u=wc.length,c=s.style,f=[],m=0;m<u;m++)f.push(wc[m],c[wc[m]]);return f.t=s,f},J1=function(s,u,c){for(var f=[],m=s.length,v=c?8:0,y;v<m;v+=2)y=s[v],f.push(y,y in u?u[y]:s[v+1]);return f.t=s.t,f},Tc={left:0,top:0},my=function(s,u,c,f,m,v,y,R,k,A,j,D,E,I){st(s)&&(s=s(R)),Wt(s)&&s.substr(0,3)==="max"&&(s=D+(s.charAt(4)==="="?Sc("0"+s.substr(3),c):0));var Z=E?E.time():0,W,Se,Ne;if(E&&E.seek(0),isNaN(s)||(s=+s),Ss(s))E&&(s=Y.utils.mapRange(E.scrollTrigger.start,E.scrollTrigger.end,0,D,s)),y&&Ac(y,c,f,!0);else{st(u)&&(u=u(R));var ee=(s||"0").split(" "),V,Ke,ue,U;Ne=zt(u,R)||Le,V=ri(Ne)||{},(!V||!V.left&&!V.top)&&oa(Ne).display==="none"&&(U=Ne.style.display,Ne.style.display="block",V=ri(Ne),U?Ne.style.display=U:Ne.style.removeProperty("display")),Ke=Sc(ee[0],V[f.d]),ue=Sc(ee[1]||"0",c),s=V[f.p]-k[f.p]-A+Ke+m-ue,y&&Ac(y,ue,f,c-ue<20||y._isStart&&ue>20),c-=c-ue}if(I&&(R[I]=s||-.001,s<0&&(s=0)),v){var cn=s+c,un=v._isStart;W="scroll"+f.d2,Ac(v,cn,f,un&&cn>20||!un&&(j?Math.max(Le[W],Kt[W]):v.parentNode[W])<=cn+1),j&&(k=ri(y),j&&(v.style[f.op.p]=k[f.op.p]-f.op.m-v._offset+kn))}return E&&Ne&&(W=ri(Ne),E.seek(D),Se=ri(Ne),E._caScrollDist=W[f.p]-Se[f.p],s=s/E._caScrollDist*D),E&&E.seek(Z),E?s:Math.round(s)},$1=/(webkit|moz|length|cssText|inset)/i,gy=function(s,u,c,f){if(s.parentNode!==u){var m=s.style,v,y;if(u===Le){s._stOrig=m.cssText,y=oa(s);for(v in y)!+v&&!$1.test(v)&&y[v]&&typeof m[v]=="string"&&v!=="0"&&(m[v]=y[v]);m.top=c,m.left=f}else m.cssText=s._stOrig;Y.core.getCache(s).uncache=1,u.appendChild(s)}},gv=function(s,u,c){var f=u,m=f;return function(v){var y=Math.round(s());return y!==f&&y!==m&&Math.abs(y-f)>3&&Math.abs(y-m)>3&&(v=y,c&&c()),m=f,f=Math.round(v),f}},vc=function(s,u,c){var f={};f[u.p]="+="+c,Y.set(s,f)},py=function(s,u){var c=qi(s,u),f="_scroll"+u.p2,m=function v(y,R,k,A,j){var D=v.tween,E=R.onComplete,I={};k=k||c();var Z=gv(c,k,function(){D.kill(),v.tween=0});return j=A&&j||0,A=A||y-k,D&&D.kill(),R[f]=y,R.inherit=!1,R.modifiers=I,I[f]=function(){return Z(k+A*D.ratio+j*D.ratio*D.ratio)},R.onUpdate=function(){be.cache++,v.tween&&si()},R.onComplete=function(){v.tween=0,E&&E.call(D)},D=v.tween=Y.to(s,R),D};return s[f]=c,c.wheelHandler=function(){return m.tween&&m.tween.kill()&&(m.tween=0)},Vn(s,"wheel",c.wheelHandler),ge.isTouch&&Vn(s,"touchmove",c.wheelHandler),m},ge=(function(){function d(u,c){pl||d.register(Y)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),xf(this),this.init(u,c)}var s=d.prototype;return s.init=function(c,f){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!xs){this.update=this.refresh=this.kill=La;return}c=cy(Wt(c)||Ss(c)||c.nodeType?{trigger:c}:c,gc);var m=c,v=m.onUpdate,y=m.toggleClass,R=m.id,k=m.onToggle,A=m.onRefresh,j=m.scrub,D=m.trigger,E=m.pin,I=m.pinSpacing,Z=m.invalidateOnRefresh,W=m.anticipatePin,Se=m.onScrubComplete,Ne=m.onSnapComplete,ee=m.once,V=m.snap,Ke=m.pinReparent,ue=m.pinSpacer,U=m.containerAnimation,cn=m.fastScrollEnd,un=m.preventOverlaps,Q=c.horizontal||c.containerAnimation&&c.horizontal!==!1?yt:Un,Ue=!j&&j!==0,J=zt(c.scroller||ve),et=Y.core.getCache(J),nn=xr(J),ze=("pinType"in c?c.pinType:Hi(J,"pinType")||nn&&"fixed")==="fixed",L=[c.onEnter,c.onLeave,c.onEnterBack,c.onLeaveBack],H=Ue&&c.toggleActions.split(" "),P="markers"in c?c.markers:gc.markers,re=nn?0:parseFloat(oa(J)["border"+Q.p2+El])||0,x=this,qe=c.onRefreshInit&&function(){return c.onRefreshInit(x)},vt=Y1(J,nn,Q),bt=V1(J,nn),tn=0,nt=0,Mn=0,Ye=qi(J,Q),Xn,xn,xt,q,ie,de,Je,pn,an,C,fe,_n,_t,je,St,Ot,At,dn,kt,$e,Et,yn,Lt,Ha,fn,Yi,Ut,xa,_a,Sa,Ga,ne,qa,wt,Tt,tt,Ya,Va,da;if(x._startClamp=x._endClamp=!1,x._dir=Q,W*=45,x.scroller=J,x.scroll=U?U.time.bind(U):Ye,q=Ye(),Gi&&Ye.rec==null&&(Ye.rec=q),x.vars=c,f=f||c.animation,"refreshPriority"in c&&($y=1,c.refreshPriority===-9999&&(Os=x)),et.tweenScroll=et.tweenScroll||{top:py(J,Un),left:py(J,yt)},x.tweenTo=Xn=et.tweenScroll[Q.p],x.scrubDuration=function(O){qa=Ss(O)&&O,qa?ne?ne.duration(O):ne=Y.to(f,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:qa,paused:!0,onComplete:function(){return Se&&Se(x)}}):(ne&&ne.progress(1).kill(),ne=0)},f&&(f.vars.lazy=!1,f._initted&&!x.isReverted||f.vars.immediateRender!==!1&&c.immediateRender!==!1&&f.duration()&&f.render(0,!0,!0),x.animation=f.pause(),f.scrollTrigger=x,x.scrubDuration(j),Sa=0,R||(R=f.vars.id)),V&&((!mr(V)||V.push)&&(V={snapTo:V}),"scrollBehavior"in Le.style&&Y.set(nn?[Le,Kt]:J,{scrollBehavior:"auto"}),be.forEach(function(O){return st(O)&&O.target===(nn?Ge.scrollingElement||Kt:J)&&(O.smooth=!1)}),xt=st(V.snapTo)?V.snapTo:V.snapTo==="labels"?Q1(f):V.snapTo==="labelsDirectional"?P1(f):V.directional!==!1?function(O,le){return Lf(V.snapTo)(O,lt()-nt<500?0:le.direction)}:Y.utils.snap(V.snapTo),wt=V.duration||{min:.1,max:2},wt=mr(wt)?js(wt.min,wt.max):js(wt,wt),Tt=Y.delayedCall(V.delay||qa/2||.1,function(){var O=Ye(),le=lt()-nt<500,$=Xn.tween;if((le||Math.abs(x.getVelocity())<10)&&!$&&!zc&&tn!==O){var se=(O-de)/je,sn=f&&!Ue?f.totalProgress():se,me=le?0:(sn-Ga)/(lt()-bs)*1e3||0,Pe=Y.utils.clamp(-se,1-se,hl(me/2)*me/.185),rn=se+(V.inertia===!1?0:Pe),Xe,Re,Oe=V,Bt=Oe.onStart,Fe=Oe.onInterrupt,Qn=Oe.onComplete;if(Xe=xt(rn,x),Ss(Xe)||(Xe=rn),Re=Math.max(0,Math.round(de+Xe*je)),O<=Je&&O>=de&&Re!==O){if($&&!$._initted&&$.data<=hl(Re-O))return;V.inertia===!1&&(Pe=Xe-se),Xn(Re,{duration:wt(hl(Math.max(hl(rn-sn),hl(Xe-sn))*.185/me/.05||0)),ease:V.ease||"power3",data:hl(Re-O),onInterrupt:function(){return Tt.restart(!0)&&Fe&&fl(x,Fe)},onComplete:function(){x.update(),tn=Ye(),f&&!Ue&&(ne?ne.resetTo("totalProgress",Xe,f._tTime/f._tDur):f.progress(Xe)),Sa=Ga=f&&!Ue?f.totalProgress():x.progress,Ne&&Ne(x),Qn&&fl(x,Qn)}},O,Pe*je,Re-O-Pe*je),Bt&&fl(x,Bt,Xn.tween)}}else x.isActive&&tn!==O&&Tt.restart(!0)}).pause()),R&&(Sf[R]=x),D=x.trigger=zt(D||E!==!0&&E),da=D&&D._gsap&&D._gsap.stRevert,da&&(da=da(x)),E=E===!0?D:zt(E),Wt(y)&&(y={targets:D,className:y}),E&&(I===!1||I===sa||(I=!I&&E.parentNode&&E.parentNode.style&&oa(E.parentNode).display==="flex"?!1:Dn),x.pin=E,xn=Y.core.getCache(E),xn.spacer?St=xn.pinState:(ue&&(ue=zt(ue),ue&&!ue.nodeType&&(ue=ue.current||ue.nativeElement),xn.spacerIsNative=!!ue,ue&&(xn.spacerState=yc(ue))),xn.spacer=dn=ue||Ge.createElement("div"),dn.classList.add("pin-spacer"),R&&dn.classList.add("pin-spacer-"+R),xn.pinState=St=yc(E)),c.force3D!==!1&&Y.set(E,{force3D:!0}),x.spacer=dn=xn.spacer,_a=oa(E),Ha=_a[I+Q.os2],$e=Y.getProperty(E),Et=Y.quickSetter(E,Q.a,kn),hf(E,dn,_a),At=yc(E)),P){_n=mr(P)?cy(P,uy):uy,C=pc("scroller-start",R,J,Q,_n,0),fe=pc("scroller-end",R,J,Q,_n,0,C),kt=C["offset"+Q.op.d2];var Vi=zt(Hi(J,"content")||J);pn=this.markerStart=pc("start",R,Vi,Q,_n,kt,0,U),an=this.markerEnd=pc("end",R,Vi,Q,_n,kt,0,U),U&&(Va=Y.quickSetter([pn,an],Q.a,kn)),!ze&&!(Ba.length&&Hi(J,"fixedMarkers")===!0)&&(X1(nn?Le:J),Y.set([C,fe],{force3D:!0}),Yi=Y.quickSetter(C,Q.a,kn),xa=Y.quickSetter(fe,Q.a,kn))}if(U){var ae=U.vars.onUpdate,F=U.vars.onUpdateParams;U.eventCallback("onUpdate",function(){x.update(0,0,1),ae&&ae.apply(U,F||[])})}if(x.previous=function(){return ye[ye.indexOf(x)-1]},x.next=function(){return ye[ye.indexOf(x)+1]},x.revert=function(O,le){if(!le)return x.kill(!0);var $=O!==!1||!x.enabled,se=rt;$!==x.isReverted&&($&&(tt=Math.max(Ye(),x.scroll.rec||0),Mn=x.progress,Ya=f&&f.progress()),pn&&[pn,an,C,fe].forEach(function(sn){return sn.style.display=$?"none":"block"}),$&&(rt=x,x.update($)),E&&(!Ke||!x.isActive)&&($?W1(E,dn,St):hf(E,dn,oa(E),fn)),$||x.update($),rt=se,x.isReverted=$)},x.refresh=function(O,le,$,se){if(!((rt||!x.enabled)&&!le)){if(E&&O&&ua){Vn(d,"scrollEnd",uv);return}!pt&&qe&&qe(x),rt=x,Xn.tween&&!$&&(Xn.tween.kill(),Xn.tween=0),ne&&ne.pause(),Z&&f&&(f.revert({kill:!1}).invalidate(),f.getChildren?f.getChildren(!0,!0,!1).forEach(function(Ea){return Ea.vars.immediateRender&&Ea.render(0,!0,!0)}):f.vars.immediateRender&&f.render(0,!0,!0)),x.isReverted||x.revert(!0,!0),x._subPinOffset=!1;var sn=vt(),me=bt(),Pe=U?U.duration():Ua(J,Q),rn=je<=.01||!je,Xe=0,Re=se||0,Oe=mr($)?$.end:c.end,Bt=c.endTrigger||D,Fe=mr($)?$.start:c.start||(c.start===0||!D?0:E?"0 0":"0 100%"),Qn=x.pinnedContainer=c.pinnedContainer&&zt(c.pinnedContainer,x),at=D&&Math.max(0,ye.indexOf(x))||0,zn=at,Sn,Rn,Aa,oi,An,hn,It,Ht,En,wn,Pn,ci,Ar;for(P&&mr($)&&(ci=Y.getProperty(C,Q.p),Ar=Y.getProperty(fe,Q.p));zn-- >0;)hn=ye[zn],hn.end||hn.refresh(0,1)||(rt=x),It=hn.pin,It&&(It===D||It===E||It===Qn)&&!hn.isReverted&&(wn||(wn=[]),wn.unshift(hn),hn.revert(!0,!0)),hn!==ye[zn]&&(at--,zn--);for(st(Fe)&&(Fe=Fe(x)),Fe=ry(Fe,"start",x),de=my(Fe,D,sn,Q,Ye(),pn,C,x,me,re,ze,Pe,U,x._startClamp&&"_startClamp")||(E?-.001:0),st(Oe)&&(Oe=Oe(x)),Wt(Oe)&&!Oe.indexOf("+=")&&(~Oe.indexOf(" ")?Oe=(Wt(Fe)?Fe.split(" ")[0]:"")+Oe:(Xe=Sc(Oe.substr(2),sn),Oe=Wt(Fe)?Fe:(U?Y.utils.mapRange(0,U.duration(),U.scrollTrigger.start,U.scrollTrigger.end,de):de)+Xe,Bt=D)),Oe=ry(Oe,"end",x),Je=Math.max(de,my(Oe||(Bt?"100% 0":Pe),Bt,sn,Q,Ye()+Xe,an,fe,x,me,re,ze,Pe,U,x._endClamp&&"_endClamp"))||-.001,Xe=0,zn=at;zn--;)hn=ye[zn]||{},It=hn.pin,It&&hn.start-hn._pinPush<=de&&!U&&hn.end>0&&(Sn=hn.end-(x._startClamp?Math.max(0,hn.start):hn.start),(It===D&&hn.start-hn._pinPush<de||It===Qn)&&isNaN(Fe)&&(Xe+=Sn*(1-hn.progress)),It===E&&(Re+=Sn));if(de+=Xe,Je+=Xe,x._startClamp&&(x._startClamp+=Xe),x._endClamp&&!pt&&(x._endClamp=Je||-.001,Je=Math.min(Je,Ua(J,Q))),je=Je-de||(de-=.01)&&.001,rn&&(Mn=Y.utils.clamp(0,1,Y.utils.normalize(de,Je,tt))),x._pinPush=Re,pn&&Xe&&(Sn={},Sn[Q.a]="+="+Xe,Qn&&(Sn[Q.p]="-="+Ye()),Y.set([pn,an],Sn)),E&&!(_f&&x.end>=Ua(J,Q)))Sn=oa(E),oi=Q===Un,Aa=Ye(),yn=parseFloat($e(Q.a))+Re,!Pe&&Je>1&&(Pn=(nn?Ge.scrollingElement||Kt:J).style,Pn={style:Pn,value:Pn["overflow"+Q.a.toUpperCase()]},nn&&oa(Le)["overflow"+Q.a.toUpperCase()]!=="scroll"&&(Pn.style["overflow"+Q.a.toUpperCase()]="scroll")),hf(E,dn,Sn),At=yc(E),Rn=ri(E,!0),Ht=ze&&qi(J,oi?yt:Un)(),I?(fn=[I+Q.os2,je+Re+kn],fn.t=dn,zn=I===Dn?Dc(E,Q)+je+Re:0,zn&&(fn.push(Q.d,zn+kn),dn.style.flexBasis!=="auto"&&(dn.style.flexBasis=zn+kn)),Al(fn),Qn&&ye.forEach(function(Ea){Ea.pin===Qn&&Ea.vars.pinSpacing!==!1&&(Ea._subPinOffset=!0)}),ze&&Ye(tt)):(zn=Dc(E,Q),zn&&dn.style.flexBasis!=="auto"&&(dn.style.flexBasis=zn+kn)),ze&&(An={top:Rn.top+(oi?Aa-de:Ht)+kn,left:Rn.left+(oi?Ht:Aa-de)+kn,boxSizing:"border-box",position:"fixed"},An[yr]=An["max"+El]=Math.ceil(Rn.width)+kn,An[vr]=An["max"+kf]=Math.ceil(Rn.height)+kn,An[sa]=An[sa+zs]=An[sa+Ds]=An[sa+Rs]=An[sa+Ms]="0",An[Dn]=Sn[Dn],An[Dn+zs]=Sn[Dn+zs],An[Dn+Ds]=Sn[Dn+Ds],An[Dn+Rs]=Sn[Dn+Rs],An[Dn+Ms]=Sn[Dn+Ms],Ot=J1(St,An,Ke),pt&&Ye(0)),f?(En=f._initted,cf(1),f.render(f.duration(),!0,!0),Lt=$e(Q.a)-yn+je+Re,Ut=Math.abs(je-Lt)>1,ze&&Ut&&Ot.splice(Ot.length-2,2),f.render(0,!0,!0),En||f.invalidate(!0),f.parent||f.totalTime(f.totalTime()),cf(0)):Lt=je,Pn&&(Pn.value?Pn.style["overflow"+Q.a.toUpperCase()]=Pn.value:Pn.style.removeProperty("overflow-"+Q.a));else if(D&&Ye()&&!U)for(Rn=D.parentNode;Rn&&Rn!==Le;)Rn._pinOffset&&(de-=Rn._pinOffset,Je-=Rn._pinOffset),Rn=Rn.parentNode;wn&&wn.forEach(function(Ea){return Ea.revert(!1,!0)}),x.start=de,x.end=Je,q=ie=pt?tt:Ye(),!U&&!pt&&!Gi&&(q<tt&&Ye(tt),x.scroll.rec=0),x.revert(!1,!0),nt=lt(),Tt&&(tn=-1,Tt.restart(!0)),rt=0,f&&Ue&&(f._initted||Ya)&&f.progress()!==Ya&&f.progress(Ya||0,!0).render(f.time(),!0,!0),(rn||Mn!==x.progress||U||Z||f&&!f._initted)&&(f&&!Ue&&(f._initted||Mn||f.vars.immediateRender!==!1)&&f.totalProgress(U&&de<-.001&&!Mn?Y.utils.normalize(de,Je,0):Mn,!0),x.progress=rn||(q-de)/je===Mn?0:Mn),E&&I&&(dn._pinOffset=Math.round(x.progress*Lt)),ne&&ne.invalidate(),isNaN(ci)||(ci-=Y.getProperty(C,Q.p),Ar-=Y.getProperty(fe,Q.p),vc(C,Q,ci),vc(pn,Q,ci-(se||0)),vc(fe,Q,Ar),vc(an,Q,Ar-(se||0))),rn&&!pt&&x.update(),A&&!pt&&!_t&&(_t=!0,A(x),_t=!1)}},x.getVelocity=function(){return(Ye()-ie)/(lt()-bs)*1e3||0},x.endAnimation=function(){vs(x.callbackAnimation),f&&(ne?ne.progress(1):f.paused()?Ue||vs(f,x.direction<0,1):vs(f,f.reversed()))},x.labelToScroll=function(O){return f&&f.labels&&(de||x.refresh()||de)+f.labels[O]/f.duration()*je||0},x.getTrailing=function(O){var le=ye.indexOf(x),$=x.direction>0?ye.slice(0,le).reverse():ye.slice(le+1);return(Wt(O)?$.filter(function(se){return se.vars.preventOverlaps===O}):$).filter(function(se){return x.direction>0?se.end<=de:se.start>=Je})},x.update=function(O,le,$){if(!(U&&!$&&!O)){var se=pt===!0?tt:x.scroll(),sn=O?0:(se-de)/je,me=sn<0?0:sn>1?1:sn||0,Pe=x.progress,rn,Xe,Re,Oe,Bt,Fe,Qn,at;if(le&&(ie=q,q=U?Ye():se,V&&(Ga=Sa,Sa=f&&!Ue?f.totalProgress():me)),W&&E&&!rt&&!dc&&ua&&(!me&&de<se+(se-ie)/(lt()-bs)*W?me=1e-4:me===1&&Je>se+(se-ie)/(lt()-bs)*W&&(me=.9999)),me!==Pe&&x.enabled){if(rn=x.isActive=!!me&&me<1,Xe=!!Pe&&Pe<1,Fe=rn!==Xe,Bt=Fe||!!me!=!!Pe,x.direction=me>Pe?1:-1,x.progress=me,Bt&&!rt&&(Re=me&&!Pe?0:me===1?1:Pe===1?2:3,Ue&&(Oe=!Fe&&H[Re+1]!=="none"&&H[Re+1]||H[Re],at=f&&(Oe==="complete"||Oe==="reset"||Oe in f))),un&&(Fe||at)&&(at||j||!f)&&(st(un)?un(x):x.getTrailing(un).forEach(function(Aa){return Aa.endAnimation()})),Ue||(ne&&!rt&&!dc?(ne._dp._time-ne._start!==ne._time&&ne.render(ne._dp._time-ne._start),ne.resetTo?ne.resetTo("totalProgress",me,f._tTime/f._tDur):(ne.vars.totalProgress=me,ne.invalidate().restart())):f&&f.totalProgress(me,!!(rt&&(nt||O)))),E){if(O&&I&&(dn.style[I+Q.os2]=Ha),!ze)Et(_s(yn+Lt*me));else if(Bt){if(Qn=!O&&me>Pe&&Je+1>se&&se+1>=Ua(J,Q),Ke)if(!O&&(rn||Qn)){var zn=ri(E,!0),Sn=se-de;gy(E,Le,zn.top+(Q===Un?Sn:0)+kn,zn.left+(Q===Un?0:Sn)+kn)}else gy(E,dn);Al(rn||Qn?Ot:At),Ut&&me<1&&rn||Et(yn+(me===1&&!Qn?Lt:0))}}V&&!Xn.tween&&!rt&&!dc&&Tt.restart(!0),y&&(Fe||ee&&me&&(me<1||!uf))&&ks(y.targets).forEach(function(Aa){return Aa.classList[rn||ee?"add":"remove"](y.className)}),v&&!Ue&&!O&&v(x),Bt&&!rt?(Ue&&(at&&(Oe==="complete"?f.pause().totalProgress(1):Oe==="reset"?f.restart(!0).pause():Oe==="restart"?f.restart(!0):f[Oe]()),v&&v(x)),(Fe||!uf)&&(k&&Fe&&fl(x,k),L[Re]&&fl(x,L[Re]),ee&&(me===1?x.kill(!1,1):L[Re]=0),Fe||(Re=me===1?1:3,L[Re]&&fl(x,L[Re]))),cn&&!rn&&Math.abs(x.getVelocity())>(Ss(cn)?cn:2500)&&(vs(x.callbackAnimation),ne?ne.progress(1):vs(f,Oe==="reverse"?1:!me,1))):Ue&&v&&!rt&&v(x)}if(xa){var Rn=U?se/U.duration()*(U._caScrollDist||0):se;Yi(Rn+(C._isFlipped?1:0)),xa(Rn)}Va&&Va(-se/U.duration()*(U._caScrollDist||0))}},x.enable=function(O,le){x.enabled||(x.enabled=!0,Vn(J,"resize",As),nn||Vn(J,"scroll",ml),qe&&Vn(d,"refreshInit",qe),O!==!1&&(x.progress=Mn=0,q=ie=tn=Ye()),le!==!1&&x.refresh())},x.getTween=function(O){return O&&Xn?Xn.tween:ne},x.setPositions=function(O,le,$,se){if(U){var sn=U.scrollTrigger,me=U.duration(),Pe=sn.end-sn.start;O=sn.start+Pe*O/me,le=sn.start+Pe*le/me}x.refresh(!1,!1,{start:ly(O,$&&!!x._startClamp),end:ly(le,$&&!!x._endClamp)},se),x.update()},x.adjustPinSpacing=function(O){if(fn&&O){var le=fn.indexOf(Q.d)+1;fn[le]=parseFloat(fn[le])+O+kn,fn[1]=parseFloat(fn[1])+O+kn,Al(fn)}},x.disable=function(O,le){if(O!==!1&&x.revert(!0,!0),x.enabled&&(x.enabled=x.isActive=!1,le||ne&&ne.pause(),tt=0,xn&&(xn.uncache=1),qe&&qn(d,"refreshInit",qe),Tt&&(Tt.pause(),Xn.tween&&Xn.tween.kill()&&(Xn.tween=0)),!nn)){for(var $=ye.length;$--;)if(ye[$].scroller===J&&ye[$]!==x)return;qn(J,"resize",As),nn||qn(J,"scroll",ml)}},x.kill=function(O,le){x.disable(O,le),ne&&!le&&ne.kill(),R&&delete Sf[R];var $=ye.indexOf(x);$>=0&&ye.splice($,1),$===gt&&Ec>0&&gt--,$=0,ye.forEach(function(se){return se.scroller===x.scroller&&($=1)}),$||pt||Gi||(x.scroll.rec=0),f&&(f.scrollTrigger=null,O&&f.revert({kill:!1}),le||f.kill()),pn&&[pn,an,C,fe].forEach(function(se){return se.parentNode&&se.parentNode.removeChild(se)}),Os===x&&(Os=0),E&&(xn&&(xn.uncache=1),$=0,ye.forEach(function(se){return se.pin===E&&$++}),$||(xn.spacer=0)),c.onKill&&c.onKill(x)},ye.push(x),x.enable(!1,!1),da&&da(x),f&&f.add&&!je){var he=x.update;x.update=function(){x.update=he,be.cache++,de||Je||x.refresh()},Y.delayedCall(.01,x.update),je=.01,de=Je=0}else x.refresh();E&&Z1()},d.register=function(c){return pl||(Y=c||iv(),av()&&window.document&&d.enable(),pl=xs),pl},d.defaults=function(c){if(c)for(var f in c)gc[f]=c[f];return gc},d.disable=function(c,f){xs=0,ye.forEach(function(v){return v[f?"kill":"disable"](c)}),qn(ve,"wheel",ml),qn(Ge,"scroll",ml),clearInterval(uc),qn(Ge,"touchcancel",La),qn(Le,"touchstart",La),hc(qn,Ge,"pointerdown,touchstart,mousedown",sy),hc(qn,Ge,"pointerup,touchend,mouseup",oy),jc.kill(),fc(qn);for(var m=0;m<be.length;m+=3)mc(qn,be[m],be[m+1]),mc(qn,be[m],be[m+2])},d.enable=function(){if(ve=window,Ge=document,Kt=Ge.documentElement,Le=Ge.body,Y){if(ks=Y.utils.toArray,js=Y.utils.clamp,xf=Y.core.context||La,cf=Y.core.suppressOverwrites||La,Mf=ve.history.scrollRestoration||"auto",Af=ve.pageYOffset||0,Y.core.globals("ScrollTrigger",d),Le){xs=1,Sl=document.createElement("div"),Sl.style.height="100vh",Sl.style.position="absolute",mv(),q1(),bn.register(Y),d.isTouch=bn.isTouch,Li=bn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),bf=bn.isTouch===1,Vn(ve,"wheel",ml),Df=[ve,Ge,Kt,Le],Y.matchMedia?(d.matchMedia=function(A){var j=Y.matchMedia(),D;for(D in A)j.add(D,A[D]);return j},Y.addEventListener("matchMediaInit",function(){fv(),Uf()}),Y.addEventListener("matchMediaRevert",function(){return dv()}),Y.addEventListener("matchMedia",function(){gr(0,1),Sr("matchMedia")}),Y.matchMedia().add("(orientation: portrait)",function(){return ff(),ff})):console.warn("Requires GSAP 3.11.0 or later"),ff(),Vn(Ge,"scroll",ml);var c=Le.hasAttribute("style"),f=Le.style,m=f.borderTopStyle,v=Y.core.Animation.prototype,y,R;for(v.revert||Object.defineProperty(v,"revert",{value:function(){return this.time(-.01,!0)}}),f.borderTopStyle="solid",y=ri(Le),Un.m=Math.round(y.top+Un.sc())||0,yt.m=Math.round(y.left+yt.sc())||0,m?f.borderTopStyle=m:f.removeProperty("border-top-style"),c||(Le.setAttribute("style",""),Le.removeAttribute("style")),uc=setInterval(dy,250),Y.delayedCall(.5,function(){return dc=0}),Vn(Ge,"touchcancel",La),Vn(Le,"touchstart",La),hc(Vn,Ge,"pointerdown,touchstart,mousedown",sy),hc(Vn,Ge,"pointerup,touchend,mouseup",oy),vf=Y.utils.checkPrefix("transform"),wc.push(vf),pl=lt(),jc=Y.delayedCall(.2,gr).pause(),yl=[Ge,"visibilitychange",function(){var A=ve.innerWidth,j=ve.innerHeight;Ge.hidden?(ay=A,iy=j):(ay!==A||iy!==j)&&As()},Ge,"DOMContentLoaded",gr,ve,"load",gr,ve,"resize",As],fc(Vn),ye.forEach(function(A){return A.enable(0,1)}),R=0;R<be.length;R+=3)mc(qn,be[R],be[R+1]),mc(qn,be[R],be[R+2])}else if(Ge){var k=function A(){d.enable(),Ge.removeEventListener("DOMContentLoaded",A)};Ge.addEventListener("DOMContentLoaded",k)}}},d.config=function(c){"limitCallbacks"in c&&(uf=!!c.limitCallbacks);var f=c.syncInterval;f&&clearInterval(uc)||(uc=f)&&setInterval(dy,f),"ignoreMobileResize"in c&&(bf=d.isTouch===1&&c.ignoreMobileResize),"autoRefreshEvents"in c&&(fc(qn)||fc(Vn,c.autoRefreshEvents||"none"),ev=(c.autoRefreshEvents+"").indexOf("resize")===-1)},d.scrollerProxy=function(c,f){var m=zt(c),v=be.indexOf(m),y=xr(m);~v&&be.splice(v,y?6:2),f&&(y?Ba.unshift(ve,f,Le,f,Kt,f):Ba.unshift(m,f))},d.clearMatchMedia=function(c){ye.forEach(function(f){return f._ctx&&f._ctx.query===c&&f._ctx.kill(!0,!0)})},d.isInViewport=function(c,f,m){var v=(Wt(c)?zt(c):c).getBoundingClientRect(),y=v[m?yr:vr]*f||0;return m?v.right-y>0&&v.left+y<ve.innerWidth:v.bottom-y>0&&v.top+y<ve.innerHeight},d.positionInViewport=function(c,f,m){Wt(c)&&(c=zt(c));var v=c.getBoundingClientRect(),y=v[m?yr:vr],R=f==null?y/2:f in Mc?Mc[f]*y:~f.indexOf("%")?parseFloat(f)*y/100:parseFloat(f)||0;return m?(v.left+R)/ve.innerWidth:(v.top+R)/ve.innerHeight},d.killAll=function(c){if(ye.slice(0).forEach(function(m){return m.vars.id!=="ScrollSmoother"&&m.kill()}),c!==!0){var f=_r.killAll||[];_r={},f.forEach(function(m){return m()})}},d})();ge.version="3.15.1";ge.saveStyles=function(d){return d?ks(d).forEach(function(s){if(s&&s.style){var u=Zt.indexOf(s);u>=0&&Zt.splice(u,5),Zt.push(s,s.style.cssText,s.getBBox&&s.getAttribute("transform"),Y.core.getCache(s),xf())}}):Zt};ge.revert=function(d,s){return Uf(!d,s)};ge.create=function(d,s){return new ge(d,s)};ge.refresh=function(d){return d?As(!0):(pl||ge.register())&&gr(!0)};ge.update=function(d){return++be.cache&&si(d===!0?2:0)};ge.clearScrollMemory=hv;ge.maxScroll=function(d,s){return Ua(d,s?yt:Un)};ge.getScrollFunc=function(d,s){return qi(zt(d),s?yt:Un)};ge.getById=function(d){return Sf[d]};ge.getAll=function(){return ye.filter(function(d){return d.vars.id!=="ScrollSmoother"})};ge.isScrolling=function(){return!!ua};ge.snapDirectional=Lf;ge.addEventListener=function(d,s){var u=_r[d]||(_r[d]=[]);~u.indexOf(s)||u.push(s)};ge.removeEventListener=function(d,s){var u=_r[d],c=u&&u.indexOf(s);c>=0&&u.splice(c,1)};ge.batch=function(d,s){var u=[],c={},f=s.interval||.016,m=s.batchMax||1e9,v=function(k,A){var j=[],D=[],E=Y.delayedCall(f,function(){A(j,D),j=[],D=[]}).pause();return function(I){j.length||E.restart(!0),j.push(I.trigger),D.push(I),m<=j.length&&E.progress(1)}},y;for(y in s)c[y]=y.substr(0,2)==="on"&&st(s[y])&&y!=="onRefreshInit"?v(y,s[y]):s[y];return st(m)&&(m=m(),Vn(ge,"refresh",function(){return m=s.batchMax()})),ks(d).forEach(function(R){var k={};for(y in c)k[y]=c[y];k.trigger=R,u.push(ge.create(k))}),u};var yy=function(s,u,c,f){return u>f?s(f):u<0&&s(0),c>f?(f-u)/(c-u):c<0?u/(u-c):1},mf=function d(s,u){u===!0?s.style.removeProperty("touch-action"):s.style.touchAction=u===!0?"auto":u?"pan-"+u+(bn.isTouch?" pinch-zoom":""):"none",s===Kt&&d(Le,u)},bc={auto:1,scroll:1},ex=function(s){var u=s.event,c=s.target,f=s.axis,m=(u.changedTouches?u.changedTouches[0]:u).target,v=m._gsap||Y.core.getCache(m),y=lt(),R;if(!v._isScrollT||y-v._isScrollT>2e3){for(;m&&m!==Le&&(m.scrollHeight<=m.clientHeight&&m.scrollWidth<=m.clientWidth||!(bc[(R=oa(m)).overflowY]||bc[R.overflowX]));)m=m.parentNode;v._isScroll=m&&m!==c&&!xr(m)&&(bc[(R=oa(m)).overflowY]||bc[R.overflowX]),v._isScrollT=y}(v._isScroll||f==="x")&&(u.stopPropagation(),u._gsapAllow=!0)},pv=function(s,u,c,f){return bn.create({target:s,capture:!0,debounce:!1,lockAxis:!0,type:u,onWheel:f=f&&ex,onPress:f,onDrag:f,onScroll:f,onEnable:function(){return c&&Vn(Ge,bn.eventTypes[0],by,!1,!0)},onDisable:function(){return qn(Ge,bn.eventTypes[0],by,!0)}})},nx=/(input|label|select|textarea)/i,vy,by=function(s){var u=nx.test(s.target.tagName);(u||vy)&&(s._gsapAllow=!0,vy=u)},tx=function(s){mr(s)||(s={}),s.preventDefault=s.isNormalizer=s.allowClicks=!0,s.type||(s.type="wheel,touch"),s.debounce=!!s.debounce,s.id=s.id||"normalizer";var u=s,c=u.normalizeScrollX,f=u.momentum,m=u.allowNestedScroll,v=u.onRelease,y,R,k=zt(s.target)||Kt,A=Y.core.globals().ScrollSmoother,j=A&&A.get(),D=Li&&(s.content&&zt(s.content)||j&&s.content!==!1&&!j.smooth()&&j.content()),E=qi(k,Un),I=qi(k,yt),Z=1,W=(bn.isTouch&&ve.visualViewport?ve.visualViewport.scale*ve.visualViewport.width:ve.outerWidth)/ve.innerWidth,Se=0,Ne=st(f)?function(){return f(y)}:function(){return f||2.8},ee,V,Ke=pv(k,s.type,!0,m),ue=function(){return V=!1},U=La,cn=La,un=function(){R=Ua(k,Un),cn=js(Li?1:0,R),c&&(U=js(0,Ua(k,yt))),ee=br},Q=function(){D._gsap.y=_s(parseFloat(D._gsap.y)+E.offset)+"px",D.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(D._gsap.y)+", 0, 1)",E.offset=E.cacheID=0},Ue=function(){if(V){requestAnimationFrame(ue);var P=_s(y.deltaY/2),re=cn(E.v-P);if(D&&re!==E.v+E.offset){E.offset=re-E.v;var x=_s((parseFloat(D&&D._gsap.y)||0)-E.offset);D.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+x+", 0, 1)",D._gsap.y=x+"px",E.cacheID=be.cache,si()}return!0}E.offset&&Q(),V=!0},J,et,nn,ze,L=function(){un(),J.isActive()&&J.vars.scrollY>R&&(E()>R?J.progress(1)&&E(R):J.resetTo("scrollY",R))};return D&&Y.set(D,{y:"+=0"}),s.ignoreCheck=function(H){return Li&&H.type==="touchmove"&&Ue()||Z>1.05&&H.type!=="touchstart"||y.isGesturing||H.touches&&H.touches.length>1},s.onPress=function(){V=!1;var H=Z;Z=_s((ve.visualViewport&&ve.visualViewport.scale||1)/W),J.pause(),H!==Z&&mf(k,Z>1.01?!0:c?!1:"x"),et=I(),nn=E(),un(),ee=br},s.onRelease=s.onGestureStart=function(H,P){if(E.offset&&Q(),!P)ze.restart(!0);else{be.cache++;var re=Ne(),x,qe;c&&(x=I(),qe=x+re*.05*-H.velocityX/.227,re*=yy(I,x,qe,Ua(k,yt)),J.vars.scrollX=U(qe)),x=E(),qe=x+re*.05*-H.velocityY/.227,re*=yy(E,x,qe,Ua(k,Un)),J.vars.scrollY=cn(qe),J.invalidate().duration(re).play(.01),(Li&&J.vars.scrollY>=R||x>=R-1)&&Y.to({},{onUpdate:L,duration:re})}v&&v(H)},s.onWheel=function(){J._ts&&J.pause(),lt()-Se>1e3&&(ee=0,Se=lt())},s.onChange=function(H,P,re,x,qe){if(br!==ee&&un(),P&&c&&I(U(x[2]===P?et+(H.startX-H.x):I()+P-x[1])),re){E.offset&&Q();var vt=qe[2]===re,bt=vt?nn+H.startY-H.y:E()+re-qe[1],tn=cn(bt);vt&&bt!==tn&&(nn+=tn-bt),E(tn)}(re||P)&&si()},s.onEnable=function(){mf(k,c?!1:"x"),ge.addEventListener("refresh",L),Vn(ve,"resize",L),E.smooth&&(E.target.style.scrollBehavior="auto",E.smooth=I.smooth=!1),Ke.enable()},s.onDisable=function(){mf(k,!0),qn(ve,"resize",L),ge.removeEventListener("refresh",L),Ke.kill()},s.lockAxis=s.lockAxis!==!1,y=new bn(s),y.iOS=Li,Li&&!E()&&E(1),Li&&Y.ticker.add(La),ze=y._dc,J=Y.to(y,{ease:"power4",paused:!0,inherit:!1,scrollX:c?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:gv(E,E(),function(){return J.pause()})},onUpdate:si,onComplete:ze.vars.onComplete}),y};ge.sort=function(d){if(st(d))return ye.sort(d);var s=ve.pageYOffset||0;return ge.getAll().forEach(function(u){return u._sortY=u.trigger?s+u.trigger.getBoundingClientRect().top:u.start+ve.innerHeight}),ye.sort(d||function(u,c){return(u.vars.refreshPriority||0)*-1e6+(u.vars.containerAnimation?1e6:u._sortY)-((c.vars.containerAnimation?1e6:c._sortY)+(c.vars.refreshPriority||0)*-1e6)})};ge.observe=function(d){return new bn(d)};ge.normalizeScroll=function(d){if(typeof d>"u")return mt;if(d===!0&&mt)return mt.enable();if(d===!1){mt&&mt.kill(),mt=d;return}var s=d instanceof bn?d:tx(d);return mt&&mt.target===s.target&&mt.kill(),xr(s.target)&&(mt=s),s};ge.core={_getVelocityProp:yf,_inputObserver:pv,_scrollers:be,_proxies:Ba,bridge:{ss:function(){ua||Sr("scrollStart"),ua=lt()},ref:function(){return rt}}};iv()&&Y.registerPlugin(ge);Yn.registerPlugin(ge);function yv(){return typeof window>"u"?!0:window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1}function ax(d){we.useEffect(()=>{if(typeof window>"u"||yv()){window.__lenis=null;return}const s=new A1({duration:1.05,easing:c=>Math.min(1,1.001-Math.pow(2,-10*c)),smoothWheel:!0,wheelMultiplier:.95,touchMultiplier:1.35});window.__lenis=s,s.on("scroll",ge.update);const u=c=>{s.raf(c*1e3)};return Yn.ticker.add(u),Yn.ticker.lagSmoothing(0),()=>{Yn.ticker.remove(u),s.destroy(),window.__lenis===s&&(window.__lenis=null)}},[]),we.useEffect(()=>{window.__lenis?window.__lenis.scrollTo(0,{immediate:!0}):typeof window<"u"&&window.scrollTo({top:0,behavior:"auto"});const s=window.requestAnimationFrame(()=>{ge.refresh()});return()=>window.cancelAnimationFrame(s)},[d])}function ix(d,s){we.useEffect(()=>{const u=d.current;if(!u||yv())return;const c=Yn.context(()=>{const f=Yn.utils.toArray(".hero__content > *",u);f.length>0&&Yn.fromTo(f,{opacity:0,y:16},{opacity:1,y:0,duration:.52,stagger:.055,ease:"power3.out",clearProps:"transform,opacity"});const m=u.querySelector(".portrait-frame"),v=u.querySelector(".portrait-frame img");m&&Yn.fromTo(m,{opacity:0,y:18,scale:.985},{opacity:1,y:0,scale:1,duration:.62,delay:.08,ease:"power3.out",clearProps:"transform,opacity"}),m&&v&&Yn.fromTo(v,{yPercent:-3,scale:1.05},{yPercent:5,scale:1.05,ease:"none",scrollTrigger:{trigger:m,start:"top bottom",end:"bottom top",scrub:.5}});const y=Yn.utils.toArray(".page-head > *",u);y.length>0&&Yn.fromTo(y,{opacity:0,y:14},{opacity:1,y:0,duration:.46,stagger:.05,ease:"power3.out",clearProps:"transform,opacity"});const R=Yn.utils.toArray(".panorama-card__frame img",u);for(const D of R){const E=D.closest(".panorama-card__frame");E&&Yn.fromTo(D,{yPercent:-4,scale:1.05},{yPercent:4,scale:1.01,ease:"none",scrollTrigger:{trigger:E,start:"top bottom",end:"bottom top",scrub:.6}})}const k=Yn.utils.toArray(".section-header",u);for(const D of k)Yn.fromTo(D,{opacity:0,y:12},{opacity:1,y:0,duration:.44,ease:"power2.out",clearProps:"transform,opacity",scrollTrigger:{trigger:D,start:"top 90%",once:!0}});const j=Yn.utils.toArray(".dispatch-bar, .panorama-card, .card, .media-card, .article-lead, .article-row-thumb, .article-card, .row, .faq-item, .author-card, .diagram-figure",u);if(j.length>0){const D=j.filter(E=>E.getBoundingClientRect().top>window.innerHeight*.92);D.length>0&&Yn.set(D,{opacity:0,y:18}),ge.batch(D,{start:"top 92%",once:!0,onEnter:E=>{Yn.to(E,{opacity:1,y:0,duration:.48,stagger:.055,ease:"power3.out",overwrite:!0,clearProps:"transform,opacity"})}})}},u);return()=>c.revert()},[d,s])}function rx(){const[d,s]=we.useState(0);return we.useEffect(()=>{let u=0;const c=()=>{u=0;const v=document.documentElement.scrollHeight-window.innerHeight;if(v<=12){s(0);return}s(Math.min(1,Math.max(0,window.scrollY/v)))},f=()=>{u||(u=window.requestAnimationFrame(c))};return c(),window.addEventListener("scroll",f,{passive:!0}),window.addEventListener("resize",f,{passive:!0}),()=>{window.removeEventListener("scroll",f),window.removeEventListener("resize",f),u&&window.cancelAnimationFrame(u)}},[]),l.jsx("div",{className:"scroll-progress","aria-hidden":"true",children:l.jsx("div",{className:"scroll-progress__bar",style:{transform:`scaleX(${d})`}})})}function en({children:d,className:s=""}){return s?l.jsx("div",{className:s,children:d}):l.jsx(l.Fragment,{children:d})}function lx(){return null}const xy=[{path:"/",key:"home"},{path:"/biography",key:"biography"},{path:"/vision",key:"vision"},{path:"/initiatives",key:"initiatives"},{path:"/media",key:"media"},{path:"/articles",key:"articles"},{path:"/press",key:"press"}];function sx(){const{locale:d,theme:s,pathname:u,navigate:c,toggleLocale:f,toggleTheme:m}=ba(),v=Ia(d),[y,R]=we.useState(!1);we.useEffect(()=>{const A=()=>R(window.scrollY>20);return A(),window.addEventListener("scroll",A,{passive:!0}),()=>window.removeEventListener("scroll",A)},[]);const k=A=>A==="/"?u==="/":A==="/articles"?u.startsWith("/articles"):u===A;return l.jsxs(l.Fragment,{children:[l.jsx("div",{className:"top-accent","aria-hidden":"true"}),l.jsxs("header",{className:`header${y?" is-scrolled":""}`,children:[l.jsxs("div",{className:"header__inner",children:[l.jsxs("a",{href:"/",className:"identity-mark","aria-label":Me.displayName[d],onClick:A=>{A.preventDefault(),c("/")},children:[l.jsx("span",{className:"identity-mark__monogram","aria-hidden":"true",children:l.jsx(Xy,{size:34})}),l.jsx("span",{className:"identity-mark__divider","aria-hidden":"true"}),l.jsxs("span",{className:"identity-mark__signature-wrap",children:[l.jsx("span",{className:"identity-mark__signature",children:Me.displayName[d]}),l.jsx("svg",{className:"identity-mark__flourish",viewBox:"0 0 120 8",preserveAspectRatio:"none","aria-hidden":"true",children:l.jsx("path",{d:"M2 5.5 C 34 1.5, 84 1.5, 118 4.5",fill:"none",stroke:"var(--brass)",strokeWidth:"1.4",strokeLinecap:"round",strokeOpacity:"0.72"})})]})]}),l.jsx("nav",{className:"nav","aria-label":"Main navigation",children:xy.map(A=>l.jsx("a",{href:A.path,className:`nav__link${k(A.path)?" is-active":""}`,onClick:j=>{j.preventDefault(),c(A.path)},children:v.nav[A.key]},A.path))}),l.jsxs("div",{className:"controls",children:[l.jsxs("button",{type:"button",className:"ctrl-btn",onClick:f,"aria-label":"Switch language",children:[l.jsx(a1,{size:14,strokeWidth:1.7,"aria-hidden":"true"}),l.jsx("span",{children:d==="ar"?"EN":"عربي"})]}),l.jsx("button",{type:"button",className:"ctrl-btn",onClick:m,"aria-label":"Toggle theme",title:s==="light"?"الوضع الداكن":"الوضع النهاري",children:s==="light"?l.jsx(i1,{size:15,strokeWidth:1.7,"aria-hidden":"true"}):l.jsx(r1,{size:15,strokeWidth:1.7,"aria-hidden":"true"})})]})]}),l.jsx("nav",{className:"mobile-nav","aria-label":"Mobile navigation",children:xy.map(A=>l.jsx("a",{href:A.path,className:`nav__link${k(A.path)?" is-active":""}`,onClick:j=>{j.preventDefault(),c(A.path)},children:v.nav[A.key]},A.path))}),l.jsx(rx,{})]})]})}function ox(){const{locale:d}=ba(),s=Ia(d),u=[{label:"nisronix.com",href:Me.links.nisronix},{label:"LinkedIn",href:Me.links.linkedin},{label:"Facebook",href:Me.links.facebookOfficial},{label:"GitHub",href:Me.links.github},{label:"YouTube",href:Me.links.youtube},{label:"PyPI",href:Me.links.pypi},{label:Me.emailOfficial,href:`mailto:${Me.emailOfficial}`}];return l.jsx("footer",{className:"footer",children:l.jsxs("div",{className:"footer__inner",children:[l.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:10},children:[l.jsx(Xy,{size:24}),l.jsx("span",{children:s.footer.rights})]}),l.jsxs("div",{className:"footer__links ltr",children:[u.map(c=>l.jsx("a",{href:c.href,target:c.href.startsWith("http")?"_blank":void 0,rel:c.href.startsWith("http")?"noreferrer noopener":void 0,children:c.label},c.label)),l.jsxs("a",{href:"/rss.xml",target:"_blank",rel:"noreferrer noopener",style:{display:"inline-flex",alignItems:"center",gap:4},children:[l.jsx(Cy,{size:12,"aria-hidden":"true"}),l.jsx("span",{children:"RSS"})]}),l.jsx("a",{href:"/llms.txt",target:"_blank",rel:"noreferrer noopener",children:"llms.txt"})]})]})})}const pr=[{id:"naharak-saeed",program:{ar:"برنامج «نهارك سعيد»",en:"“Naharak Saeed” Show"},network:{ar:"قناة النيل لايف — التلفزيون المصري",en:"Nile Life TV — Egyptian Television"},year:"2024",roleTitle:{ar:"مؤسس مبادرة تكنو إيجيبت",en:"Founder, Techno Egypt Initiative"},summary:{ar:"حوار تلفزيوني كامل حول تأسيس مبادرة تكنو إيجيبت، وبناء بنك الكوادر والأفكار التكنولوجية بالتعاون مع IEEE وجامعة النيل، ونشر الوعي بالأمن القومي التكنولوجي والتحول الرقمي.",en:"Full broadcast interview on founding Techno Egypt, building a youth technology talent bank with IEEE Egypt and Nile University, and advancing technological national security."},quote:{ar:"«هدفنا بناء أكبر بنك للكوادر والأفكار التكنولوجية والهندسية، ورفع الوعي بالأمن القومي التكنولوجي والتحول الرقمي لكل التخصصات.»",en:"“Our goal is building a national talent bank of technical cadres and raising awareness of technological national security across every discipline.”"},stillSrc:"/assets/gallery/ms_20.jpg",youtubeId:"ijuhLEXahdU",youtubeUrl:"https://youtu.be/ijuhLEXahdU"},{id:"extra-news",program:{ar:"لقاء «إكسترا نيوز» — مصر الرقمية",en:"Extra News — Digital Egypt Coverage"},network:{ar:"قناة إكسترا نيوز (Extra News)",en:"Extra News TV"},year:"2025",roleTitle:{ar:"متحدث حول التحول الرقمي ومبادرة سفراء التكنولوجيا لحياة كريمة",en:"Speaker on Digital Transformation & Tech Ambassadors"},summary:{ar:"تغطية إخبارية مباشرة ضمن فعاليات وزارة الاتصالات وتكنولوجيا المعلومات حول إطلاق النموذج التجريبي لمبادرة «سفراء التكنولوجيا لحياة كريمة» ضمن المبادرة الوطنية «سفراء مصر الرقمية».",en:"Broadcast news coverage during MCIT’s launch of the “Technology Ambassadors for Hayah Karima” pilot under the national Digital Egypt Ambassadors initiative."},quote:{ar:"«نقل التكنولوجيا والوعي الرقمي إلى قلب المجتمع والقرى هو المعنى الحقيقي للتنمية الشاملة.»",en:"“Bringing practical technology and digital literacy to communities across Egypt is the real meaning of inclusive development.”"},stillSrc:"/assets/gallery/ms_21.jpg"},{id:"masr-el-mostaqbal",program:{ar:"برنامج «مصر المستقبل»",en:"“Masr El-Mostaqbal” (Egypt of the Future)"},network:{ar:"القناة الفضائية المصرية",en:"Al-Masriya (Egyptian Satellite Channel)"},year:"2024",roleTitle:{ar:"مهندس روبوتات ومؤسس مبادرة تكنو إيجيبت",en:"Robotics Engineer & Techno Egypt Founder"},summary:{ar:"حوار حول دور الذكاء الاصطناعي والتكنولوجيا كمعيار فاصل بين الدول النامية والمتقدمة، وكيفية توحيد جهود المبادرات والكيانات الشبابية على رؤية واضحة.",en:"Studio discussion on AI and technology as the defining gap between developing and advanced nations, and aligning youth initiatives around a clear national vision."},quote:{ar:"«الفرق بين الدول النامية والدول المتقدمة اليوم هو مدى معرفتهم بالتكنولوجيا والذكاء الاصطناعي ومن بدأ الأول.»",en:"“The divide between developing and advanced nations today is technological mastery, AI readiness, and who moves first.”"},stillSrc:"/assets/gallery/ms_17.jpg"},{id:"alam-mowazi",program:{ar:"برنامج «عالم موازي» (بث مباشر)",en:"“Alam Mowazi” (Live Studio)"},network:{ar:"قناة النيل الثقافية",en:"Nile Cultural TV"},year:"2024",roleTitle:{ar:"مهندس ميكاترونكس · نائب لجنة التدريب المركزية",en:"Mechatronics Engineer · Central Training Committee Vice Chair"},summary:{ar:"حوار مباشر حول تخصص هندسة الميكاترونكس والذكاء الاصطناعي، ونتائج المشروع القومي للتدريب والتأهيل (+10,000 متدرب)، وأهمية الانضباط وتحليل الفجوات التدريبية (TNA).",en:"Live studio interview on Mechatronics & AI careers, scaling the National Training & Qualification Project (10,000+ trainees), and institutional discipline."},quote:{ar:"«الانضباط هو أساس عملية النجاح؛ وكل المؤسسات التي تعاملنا معها تبحث عن مصلحة الشباب والمواطن المصري.»",en:"“Discipline is the foundation of lasting success; every institution we worked with shares the mission of serving youth and citizens.”"},stillSrc:"/assets/gallery/ms_18.jpg"},{id:"radio-misr",program:{ar:"استضافات الإذاعة المصرية",en:"Egyptian National Radio Broadcasts"},network:{ar:"الإذاعة المصرية — حوارات تكنولوجيا وشباب",en:"Egyptian Radio — Tech & Youth Briefings"},year:"2024",roleTitle:{ar:"متحدث تقني وكادر شبابي",en:"Tech Speaker & Youth Cadre"},summary:{ar:"لقاءات إذاعية على الهواء حول دور المبادرات الشبابية في نشر الوعي التكنولوجي وتأهيل الخريجين لسوق العمل الحديث.",en:"Live radio studio interviews discussing youth technical literacy and preparing graduates for the modern digital economy."},quote:{ar:"«التكنولوجيا أداة تمكين حقيقية لكل شاب مستعد يتعلم ويطوّر تخصصه.»",en:"“Technology is a practical force multiplier for every young graduate willing to learn and modernize their field.”"},stillSrc:"/assets/gallery/ms_40.jpg"}],Ln=[{id:"saudi-ai-program-2026",src:"/assets/media/saudi_ai_program_2026.jpg",year:"2026",title:{ar:"تنفيذ المحتوى الفني للبرنامج المهني للذكاء الاصطناعي بالمملكة العربية السعودية",en:"Open-Source AI Models Professional Program — Saudi Arabia"},context:{ar:"لقطة توثيقية من بدء تسجيل وتنفيذ المحتوى العلمي للبرنامج المهني المتخصص في استخدام التقنيات مفتوحة المصدر لتطوير نماذج الذكاء الاصطناعي للمملكة العربية السعودية.",en:"Documentary frame from filming the technical curriculum for a specialized professional program on building AI models with open-source technologies in Saudi Arabia."}},{id:"mcit-panel",src:"/assets/gallery/ms_15.jpg",year:"يوليو 2025",title:{ar:"ندوة وزارة الاتصالات مع د. غادة لبيب نائب الوزير",en:"MCIT Panel with Deputy Minister Dr. Ghada Labib"},context:{ar:"ندوة «واقع وآفاق الرقمنة والذكاء الاصطناعي في مصر» بمقر وزارة الاتصالات وتكنولوجيا المعلومات (6 يوليو 2025).",en:"Featured speaker on “Reality & Horizons of Digitization and AI in Egypt” at MCIT HQ (July 6, 2025)."}},{id:"minister-youth-briefing",src:"/assets/gallery/ms_10.jpg",year:"2024",title:{ar:"عرض مبادرة تكنو إيجيبت على معالي د. أشرف صبحي وزير الشباب والرياضة",en:"Presenting Techno Egypt to H.E. Dr. Ashraf Sobhy, Minister of Youth & Sports"},context:{ar:"لقاء عرض خطط المبادرة أمام معالي وزير الشباب والرياضة وقيادات الوزارة واتحاد بشبابها.",en:"Formal briefing presenting Techno Egypt’s youth technical training roadmap to the Minister of Youth & Sports and ministry leadership."}},{id:"egyptian-tax-authority",src:"/assets/gallery/ms_03.jpg",year:"2025",title:{ar:"ورشة الذكاء الاصطناعي بمركز تدريب مصلحة الضرائب المصرية",en:"AI in Finance & Business Workshop — Egyptian Tax Authority"},context:{ar:"تقديم ورشة «AI in Finance & Business 101: Zero to Hero» بقاعة مركز تدريب مصلحة الضرائب (وزارة المالية).",en:"Delivering “AI in Finance & Business 101: Zero to Hero” at the Egyptian Tax Authority Training Center (Ministry of Finance)."}},{id:"un-habitat-wuf",src:"/assets/gallery/ms_28.jpg",year:"2024",title:{ar:"المشاركة في المنتدى الحضري العالمي (UN-Habitat World Urban Forum)",en:"UN-Habitat World Urban Forum Participation"},context:{ar:"حضور ومشاركة ضمن فعاليات المنتدى الحضري العالمي للأمم المتحدة حول المدن الذكية والتحول الرقمي المستدام.",en:"Participating in the UN-Habitat World Urban Forum sessions on smart cities and sustainable digital transformation."}},{id:"omc-libya-shield-stage",src:"/assets/gallery/ms_33.jpg",year:"2025",title:{ar:"التكريم على منصة منظومة عمال مصر مع الوفد الليبي",en:"Official Shield Presentation — OMC Group & Libyan Delegation"},context:{ar:"تسلّم درع التكريم خلال برنامج الأمن السيبراني وتكنولوجيا المعلومات بمشاركة قيادات عمال مصر والجانب الليبي.",en:"Receiving official honors during the Cybersecurity & IT executive training program with OMC Group and Libyan leadership."}},{id:"youth-parliament-civic",src:"/assets/gallery/ms_50.jpg",year:"2024",title:{ar:"الإدارة المركزية للبرلمان والتعليم المدني — وزارة الشباب والرياضة",en:"Central Administration for Parliament & Civic Education — Ministry of Youth"},context:{ar:"تقديم جلسات التوعية التكنولوجية والتمكين الشبابي بالتعاون مع مديرية الشباب والرياضة بالجيزة.",en:"Delivering technology awareness and youth empowerment sessions with the Ministry of Youth & Sports (Giza)."}},{id:"omc-cyber-keynote",src:"/assets/gallery/ms_26.jpg",year:"2025",title:{ar:"محاضرة الأمن السيبراني والتحول الرقمي — مجموعة عمال مصر",en:"Cybersecurity & Digital Transformation Keynote — OMC Group"},context:{ar:"كلمة رئيسية ضمن البرامج التدريبية الإقليمية للمجموعة بحضور المتدربين والوفود.",en:"Keynote session during regional capacity-building programs at OMC Group."}},{id:"ieee-genzeurs",src:"/assets/gallery/ms_27.jpg",year:"2024",title:{ar:"هاكاثون GenZeurs — بالشراكة مع IEEE Egypt وجامعة النيل",en:"GenZeurs Hackathon — IEEE Egypt & Nile University"},context:{ar:"المشاركة والتنظيم التقني في هاكاثون الابتكار الرقمي والإلكترونيات لرواد الأعمال الشباب.",en:"Technical co-organization and mentorship at the GenZeurs digital and electronics pre-startup hackathon."}},{id:"national-hall-audience",src:"/assets/gallery/ms_49.jpg",year:"2024–2025",title:{ar:"الملتقيات الجماهيرية والمؤتمرات الشبابية الكبرى",en:"National Youth Conferences & Mass Technical Forums"},context:{ar:"مشاركة وتنظيم فعاليات تدريبية وتأهيلية بحضور مئات الطلاب والمهندسين.",en:"Co-organizing and addressing large-scale national qualification forums across Egyptian governorates."}},{id:"ai-stage-session",src:"/assets/gallery/ms_55.jpg",year:"2025",title:{ar:"جلسات تطبيقات الذكاء الاصطناعي وبناء الأنظمة",en:"Applied Artificial Intelligence & Systems Keynotes"},context:{ar:"شرح عملي لكيفية توظيف الذكاء الاصطناعي في الأعمال والهندسة وسوق العمل.",en:"Practical workshops translating AI engineering into real business and industrial workflows."}},{id:"auditorium-cohort",src:"/assets/gallery/ms_37.jpg",year:"2024",title:{ar:"خريجو وفرق العمل في البرامج التدريبية",en:"Training Cohorts & Engineering Student Teams"},context:{ar:"صورة جماعية مع إحدى الدفعات المشاركة في برامج التأهيل التكنولوجي والهندسي.",en:"Cohort group photo following applied technology and entrepreneurship workshops."}},{id:"honors-wall",src:"/assets/gallery/ms_16.jpg",year:"2025",title:{ar:"أرشيف الدروع والتكريمات الرسمية",en:"Archive of Official Shields & Recognitions"},context:{ar:"لقطة من مقر عرض الدروع والشهادات الصادرة عن الجهات الوطنية والإقليمية.",en:"Inspecting the documented collection of national and regional institutional honors."}}],Ii=[{id:"air-force",src:"/assets/honors/army_certificate.jpg",year:"2026",title:{ar:"شهادة تقدير رسمية من القوات الجوية المصرية",en:"Egyptian Air Force Certificate of Appreciation"},issuer:{ar:"الكتيبة 5 مهندسين مطارات — القوات الجوية المصرية",en:"5th Airfield Engineering Battalion — Egyptian Air Force"},detail:{ar:"تقديراً للأداء الهندسي وتطوير نظام الإمداد والمخازن ونقاط الصرف الداخلي أوفلاين خلال الخدمة الوطنية.",en:"Awarded for engineering an offline-first internal supply, inventory, and POS system during national military service."}},{id:"syndicate-giza-2026",src:"/assets/gallery/ms_04.jpg",year:"2026",title:{ar:"قرار تشكيل اللجنة الإلكترونية ولجنة شباب المهندسين — نقابة المهندسين بالجيزة (2026)",en:"Official Appointment — Electronic & Young Engineers Committees, Giza Syndicate (2026)"},issuer:{ar:"نقابة المهندسين المصرية — النقابة الفرعية بالجيزة",en:"Egyptian Syndicate of Engineers — Giza Sub-Syndicate"},detail:{ar:"الوثيقة الرسمية لتشكيل اللجان النوعية بالنقابة الفرعية بالجيزة لعام 2026 (عضوية اللجنة الإلكترونية إلى جانب لجنة شباب المهندسين).",en:"Official 2026 committee formation record appointing Eng. Mohamed Shaban to both the Electronic Committee and the Young Engineers Committee."}},{id:"exxonmobil",src:"/assets/honors/exxonmobil_award.jpg",year:"2024",title:{ar:"شهادة تقدير وجائزة إكسون موبيل GESR — منصة Merkato",en:"ExxonMobil GESR Award — Merkato Industrial"},issuer:{ar:"إكسون موبيل مصر ومؤسسة مصر الخير (GESR)",en:"ExxonMobil Egypt & Misr El-Kheir (GESR)"},detail:{ar:"تكريم برنامج ريادة الأعمال الصناعية والتكنولوجية عن منصة Merkato الصناعية.",en:"Recognized for industrial SaaS and supply-chain innovation under the GESR entrepreneurship track."}},{id:"libya-shield",src:"/assets/honors/shield_libya.jpg",year:"2025",title:{ar:"درع وزير العمل الليبي ومنظومة عمال مصر (OMC)",en:"Libyan Minister of Labor & OMC Group Shield"},issuer:{ar:"د.م/ عبدالله الشارف (وزير العمل الليبي) · م/ هيثم حسين (رئيس عمال مصر)",en:"Libyan Ministry of Labor & Rehabilitation · OMC Group Chairman"},detail:{ar:"تقديراً لإثراء البرنامج التدريبي في «الأمن السيبراني وتكنولوجيا المعلومات» للكوادر الإقليمية.",en:"Honored for enriching the regional Cybersecurity & Information Technology capacity-building program."}},{id:"morocco-shield",src:"/assets/honors/shield_morocco.jpg",year:"2025",title:{ar:"درع غرفة التجارة والصناعة والخدمات للدار البيضاء–سطات",en:"Casablanca–Settat Chamber of Commerce Shield (Morocco)"},issuer:{ar:"المملكة المغربية — غرفة التجارة والصناعة والخدمات (CCISCS)",en:"Kingdom of Morocco — CCISCS"},detail:{ar:"درع الوفد المغربي الرسمي خلال لقاءات التعاون الصناعي والتحول الرقمي الإقليمي.",en:"Official delegation shield presented during regional industrial and digital-transformation briefings."}},{id:"tahya-misr",src:"/assets/honors/shield_tahya_misr.jpg",year:"2024",title:{ar:"درع اتحاد طلاب تحيا مصر (تحت رعاية وزير الشباب والرياضة)",en:"Tahya Misr Students Union Shield (Ministry of Youth & Sports)"},issuer:{ar:"تحت رعاية معالي الدكتور أشرف صبحي — وزير الشباب والرياضة",en:"Under the auspices of H.E. Dr. Ashraf Sobhy, Minister of Youth & Sports"},detail:{ar:"تقديراً للبصمة المتميزة في العمل العام والبرامج التدريبية خلال موسم أنشطة 2024.",en:"Honored for public service and national student training programs during the 2024 season."}},{id:"egyptian-board",src:"/assets/honors/shield_egyptian_board.jpg",year:"2024",title:{ar:"درع أكاديمية البورد المصري",en:"Egyptian Board Academy Honor Shield"},issuer:{ar:"أكاديمية البورد المصري — المنحة المدعمة لطلاب الجامعات",en:"Egyptian Board Academy — University Scholarship Track"},detail:{ar:"تكريم للمشاركة في تقديم ورش تطبيقات الذكاء الاصطناعي وإدارة الوقت لطلاب الجامعات.",en:"Recognized for delivering applied AI and productivity workshops in the university scholarship program."}},{id:"ieee-nile-cert",src:"/assets/gallery/ms_31.jpg",year:"2024",title:{ar:"تكريم جامعة النيل وفرع IEEE Egypt",en:"Nile University & IEEE Egypt Recognition"},issuer:{ar:"جامعة النيل · IEEE Egypt Computer Society & Consultants Network",en:"Nile University · IEEE Egypt"},detail:{ar:"تكريم رسمي للمشاركة في ورش التحول الرقمي وفعاليات تكنو إيجيبت بجامعة النيل.",en:"Official recognition for co-delivering digital transformation workshops and Techno Egypt tracks at Nile University."}}],cx=`---
slug: technology-as-measure-of-progress
status: published
publishDate: "2026-12-21"
category: policy
featured: true
cover: "/assets/articles/cover-tech-policy.jpg"
sourceNote_ar: "مستلهم من خاتمة موسوعة مهندس الذكاء الاصطناعي الميداني (FDE) وخارطة طريق العقد 2026–2035"
sourceNote_en: "Adapted from the Epilogue of the FDE Enterprise AI Encyclopedia and the 2026–2035 Sovereign Horizon"
title_ar: "لماذا أصبحت التكنولوجيا اليوم هي المعيار الفاصل بين الدول؟"
title_en: "Why Technology Has Become the Defining Divide Between Nations"
excerpt_ar: "قراءة معمّقة في التحول من استهلاك البرمجيات المستوردة إلى امتلاك البنية التحتية الرقمية، والمبادئ الخمسة للسيادة التقنية للمؤسسات والدول."
excerpt_en: "A grounded analysis of moving from passive software consumption to owning resilient digital infrastructure, plus five sovereign engineering principles."
readTime_ar: "7 دقائق قراءة"
readTime_en: "7 min read"
relatedUrl: "https://moshaban.me/vision/"
relatedLabel: "الرؤية والملفات"
---
لعقود طويلة، كان الميزان اللي يفرّق بين دولة متقدمة ودولة نامية واضحاً ومادياً: كمية المصانع الثقيلة، وحجم الموانئ، والموارد الطبيعية في باطن الأرض. لكن خلال السنوات الأخيرة، تغيّر القانون الحاكم للاقتصاد والنفوذ العالمي جذرياً: لم تعد الصناعة وحدها تكفي، بل أصبحت **القدرة على امتلاك التكنولوجيا والذكاء الاصطناعي وتشغيلهما بإرادتك الكاملة** هي المعيار الفاصل بين من يملك قراره ومن ينتظر تحديثات غيره.

السؤال العملي اللي يهمنا في مصر والعالم العربي مش سؤالاً فلسفياً: هل نكتفي بشراء اشتراكات سحابية جاهزة وتطبيقات مستوردة لكل قطاع حيوي، ولا نبني قدراتنا الهندسية ومراكز بياناتنا وأنظمتنا المحلية بإيدينا؟

## الفارق الحقيقي بين «المستخدم» و«المالك» في العصر الرقمي

لما مؤسسة أو دولة بتبني تشغيلها اليومي بالكامل على منصات خارجية مغلقة، بتظهر ثلاث مخاطر استراتيجية حقيقية وقت الأزمات أو التقلبات الاقتصادية:

- **خطر الانقطاع والاعتماد الأحادي:** تغيير شروط خدمة، أو ارتفاع مفاجئ في أسعار العملة والاشتراكات، أو عطل في كابل أو مزود خارجي قد يشلّ أعمال عشرات الشركات في ساعة واحدة.
- **نزيف البيانات المؤسسية:** كل استعلام وكل ملف وكل محادثة تمر عبر خوادم خارجية بدون ضوابط تعني أن ذاكرة المؤسسة وخبراتها التشغيلية لم تعد محصورة داخل حدودها.
- **تآكل الكفاءة الهندسية المحلية:** الاعتماد الدائم على «الاستيراد الجاهز» يحوّل المهندسين في السوق إلى مجرد مشغّلي لوحات تحكم، بدل أن يكونوا مصممين ومطورين للأنظمة العميقة.

> الفرق بين الدول النامية والدول المتقدمة اليوم لم يعد الصناعة وحدها، بل مدى امتلاكها للتكنولوجيا والذكاء الاصطناعي ومن يبدأ أولاً. وعندنا عقول شابة قادرة تضع مصر في مصاف الدول المتقدمة برؤية واضحة وانضباط حقيقي.

## جدول المقارنة: استهلاك التكنولوجيا مقابل توطينها

| البُعد الاستراتيجي | نموذج الاستهلاك الكامل | نموذج التوطين والسيادة العملية |
|---|---|---|
| مكان البيانات الحساسة | خوادم طرف ثالث خارج الحدود | داخل البنية المحلية أو سحابة إقليمية خاضعة للقانون |
| تكلفة العملة الأجنبية | فاتورة شهرية متصاعدة بلا سقف | استثمار تأسيسي محلي وتكلفة تشغيل مستقرة |
| سرعة التخصيص | مرتبط بخارطة طريق شركة أجنبية | تعديل فوري يناسب القوانين واللغة العربية |
| بناء الكوادر الوطنية | مهارات تشغيل واستخدام فقط | مهندسو نظم وذكاء اصطناعي قادرون على التصدير |

## خمسة مبادئ عملية للسيادة التقنية (مستخلصة من الميدان)

في خاتمة *موسوعة مهندس الذكاء الاصطناعي الميداني*، لخّصنا ميثاق العمل العملي في خمس قواعد لا تعتمد على الشعارات بل على التنفيذ اليومي داخل الشركات والجهات:

### 1. السيادة قبل السهولة المؤقتة
الاشتراك السحابي السريع يبدو سهلاً في الأسبوع الأول، لكن أي بيانات مالية أو قانونية أو حكومية يجب أن تُصمَّم معماريتها بحيث تظل السيطرة والمفاتيح بيد المؤسسة نفسها.

### 2. التحقق الحتمي قبل الثقة العمياء
النماذج الذكية أدوات قوية في الفهم والتلخيص، لكن الحسابات والضرائب والصلاحيات يجب أن تُحكم بقواعد كود حتمية وقابلة للتدقيق بنسبة 100%.

### 3. قدسية زمن الاستجابة والاستمرارية
النظام الذي يتوقف عند أول ضعف في الإنترنت أو ضغط مستخدمين لا يصلح للمصانع ولا للمؤسسات الميدانية؛ التوطين الحقيقي يعني بناء برمجيات تتحمل واقع البنية التحتية اليومي.

### 4. الاستثمار في اللغة العربية من الجذور
لا يكفي تعريب واجهة مستخدم؛ القوة الحقيقية في بناء محركات قراءة مستندات عربية، وفهم لهجات، والمساهمة الفعلية في الأدوات العالمية مفتوحة المصدر لتحسين دعم العربية.

### 5. التسليم الميداني لا الوعود النظرية
المؤتمرات مفيدة للتوعية، لكن التقدم الحقيقي يُقاس بعدد الأنظمة الشغالة فعلياً داخل المصانع والشركات والجهات الحكومية وبعدد الشباب المؤهل الذي يبنيها.

## خارطة 2026–2035: أين تقع فرصتنا الأكبر؟

مصر والعالم العربي لديهم ميزة ديموغرافية ضخمة: مئات الآلاف من الشباب المتعطش للتعلم في الهندسة والحاسبات والإدارة. إذا وجّهنا هذه الطاقة نحو **الهندسة التطبيقية**، وبنينا شركات برمجيات وذكاء اصطناعي تنافس إقليمياً وعالمياً، سننتقل خلال العقد القادم من سوق مستهلك للتكنولوجيا إلى شريك ومصدّر حقيقي للحلول والخبرات.

---EN---

For decades, the divide between advanced and developing nations was measured largely in physical assets: heavy industry, ports, and natural resources. Over the past few years, the governing equation shifted decisively. Industrial capacity alone is no longer enough; **owning, understanding, and operating core software and AI infrastructure on your own terms** now defines economic resilience and strategic autonomy.

For Egypt and the Arab world, the practical question is straightforward: do we remain perpetual subscribers to closed external stacks across every vital sector, or do we build local engineering depth and sovereign systems ourselves?

## Consumer vs. Owner in the Digital Economy

When enterprises or public agencies run core operations entirely on opaque third-party clouds, three structural risks emerge immediately:

- **Single-point dependency:** Pricing shocks, FX volatility, policy changes, or external outages can freeze daily operations overnight.
- **Institutional data bleed:** Every unmanaged document or operational query routed outside organizational boundaries erodes institutional memory and compliance posture.
- **Engineering atrophy:** Perpetual turnkey purchasing reduces local talent to dashboard operators instead of systems architects who can build and export.

> The divide between developing and advanced nations today is no longer industry alone, but technological mastery, AI readiness, and who starts first. With clear vision and real discipline, our youth can place Egypt among leading nations.

## Consumption vs. Practical Localization

| Strategic Dimension | Pure Consumption Model | Practical Localization & Sovereignty |
|---|---|---|
| Sensitive Data Residency | External third-party clouds | Local infrastructure or compliant regional hosting |
| Foreign-Currency Spend | Unbounded rising monthly seats/tokens | Predictable local investment and stable operating cost |
| Customization Speed | Tied to foreign vendor roadmaps | Rapid adaptation to Arabic workflows and local laws |
| National Talent Impact | End-user configuration skills only | Systems and AI engineers capable of global export |

## Five Field Principles of Technological Sovereignty

In the epilogue of the *FDE Enterprise AI Encyclopedia*, we distilled field execution into five grounded principles:

### 1. Sovereignty Over Short-Term Convenience
Consumer cloud tools feel effortless in week one, yet financial, legal, and institutional data must be architected so keys and storage stay under organizational ownership.

### 2. Deterministic Verification Over Blind Trust
Language models excel at synthesis and triage, while arithmetic, statutory rules, and access control must remain strictly deterministic and auditable.

### 3. Resilience Under Real-World Conditions
Software that breaks whenever connectivity dips cannot run factories or field branches. True engineering fits daily infrastructure realities.

### 4. Arabic Support From the Core Outward
Translating buttons is not localization. Real ownership means building strong Arabic document pipelines, dialect-aware agents, and upstream open-source fixes.

### 5. Shipped Systems Over Conference Slides
Progress is measured not by announcements, but by live deployed systems running inside factories, banks, and institutions—and by the young engineers who build them.

## The 2026–2035 Window

Egypt and MENA hold an extraordinary demographic advantage: hundreds of thousands of ambitious young engineers and graduates. Channeling that energy into applied systems engineering and competitive regional software firms is how we move over the next decade from consuming technology to exporting it.
`,ux=`---
slug: sovereign-offline-ai-for-enterprises
status: published
publishDate: "2026-12-20"
category: enterprise-ai
featured: true
cover: "/assets/articles/cover-sovereign-ai.jpg"
sourceNote_ar: "مقتطف هندسي من الباب الثاني في موسوعة مهندس الذكاء الاصطناعي الميداني (البنية السيادية وفيزياء كروت الشاشة)"
sourceNote_en: "Engineering excerpt from Part II of the FDE Enterprise AI Encyclopedia (Sovereign Inference & GPU Physics)"
title_ar: "ليه الشركات الكبرى والبنوك بتتجه للذكاء الاصطناعي الأوفلاين؟"
title_en: "Why Enterprises and Banks Are Moving to Offline-First Sovereign AI"
excerpt_ar: "تشريح هندسي وعملي للفرق بين السحابة العامة والذكاء الاصطناعي المعزول أوفلاين: معمارية vLLM و Ollama، وحسابات VRAM و KV Cache، ومنع تسريب البيانات."
excerpt_en: "An engineering breakdown of air-gapped enterprise AI: vLLM vs. Ollama, VRAM and KV Cache budgeting, and zero-egress data protection."
readTime_ar: "8 دقائق قراءة"
readTime_en: "8 min read"
relatedUrl: "https://nisronix.com"
relatedLabel: "nisronix.com"
---
أول سؤال بتسأله أي إدارة أمن معلومات أو مجلس إدارة في بنك أو شركة صناعية كبرى لما تعرض عليهم مشروع ذكاء اصطناعي مش «إيه أحدث موديل؟»، بل سؤال واحد حاسم: **«بيانات العملاء والعقود والفواتير هتروح فين بالظبط؟»**

في المرحلة الأولى من موجة الذكاء الاصطناعي، شركات كتير سمحت للموظفين يرفعوا ملفات حساسة على حسابات سحابية عامة. لكن خلال 2025 و 2026 ومع تشديد قوانين حماية البيانات (PDPL) في مصر والسعودية والإمارات وارتفاع فواتير الـ APIs بالدولار، اتقلب الاتجاه بقوة نحو **الذكاء الاصطناعي السيادي المعزول (On-Premise / Air-Gapped AI)**.

[diagram:sovereign-offline-stack]

## ليه السحابة العامة بتصطدم بحائط في القطاعات المنظمة؟

ثلاثة أسباب عملية بتخلي البنوك والجهات الحكومية ومكاتب المحاماة والمصانع ترفض خروج بياناتها للشبكة العامة:

- **الامتثال القانوني والرقابي:** بيانات البطاقات الشخصية، وكشوف الحسابات، وعقود المناقصات محكومة بقواعد إقامة بيانات صارمة لا تسمح بإرسالها عبر خوادم خارجية.
- **اقتصاديات التكلفة عند الحجم الحقيقي:** لما يكون عندك 150 موظفاً أو مئات الآلاف من المستندات، تكلفة التوكنز الشهرية والاشتراكات بتتحول لبند مفتوح يتضاعف كل ربع سنة، بينما الخادم المحلي بتكون تكلفته ثابتة ومحسوبة.
- **الاستقلالية التشغيلية:** لو انقطع الإنترنت أو تغيّرت سياسات مزود خارجي، أنظمة المؤسسة المحلية تظل تعمل بكامل طاقتها بدون توقف.

## كيف تعمل البنية المعزولة من الداخل؟ (مقتطف من الباب الثاني)

تشغيل ذكاء اصطناعي أوفلاين للمؤسسات مش مجرد تنصيب برنامج على جهاز عادي؛ هو منظومة طبقية محكمة تتكون من 4 مكونات متكاملة:

### 1. اختيار محرك الاستدلال الصح: Ollama أم vLLM؟
من أكثر الأخطاء شيوعاً استخدام أداة تطوير فردية لتشغيل 200 موظف متزامن. في الإنتاج الفعلي بنفرّق بوضوح بين المحركين:

| المعيار الهندسي | Ollama | vLLM / TensorRT-LLM |
|---|---|---|
| الاستخدام المثالي | الأجهزة الفردية، الفروع الصغيرة، والتجارب | الخوادم المركزية وضغط المستخدمين المتزامن |
| إدارة الطلبات المتزامنة | طابور بسيط محدود التوازي | Continuous Batching + PagedAttention |
| استغلال ذاكرة الـ VRAM | جيد لعدد قليل من المستخدمين | عالٍ جداً ويمنع تشتت الذاكرة (Fragmentation) |
| التكامل الاحتياطي | ممتاز كـ Fallback محلي سريع | المحرك الأساسي لبيئات الإنتاج الكبرى |

### 2. فيزياء ذاكرة الـ VRAM وقاعدة سقف الـ 92%
الخطأ اللي بيوقع الخوادم المحلية فجأة (OOM Crash) إن المهندس يحسب حجم أوزان النموذج فقط وينسى **ذاكرة الـ KV Cache** اللي بتكبر مع كل مستخدم متزامن ومع طول المستند العربي المرسل في السياق. القاعدة الميدانية اللي بنطبقها في أنظمة \`Nisronix\` هي:
- تكميم متوازن (AWQ / INT4 / FP8) يحافظ على دقة العربية ويقلل استهلاك الذاكرة بأكثر من النصف.
- وضع «حاكم موارد» (System Governor) يمنع تجاوز استهلاك الـ VRAM نسبة **92%** عبر تنظيم الطابور و Chunked Prefill بدل انهيار الخادم.

### 3. طبقة الحماية الحتمية (ai-io-guard) قبل وبعد النموذج
حتى داخل الشبكة المعزولة، لا يُترك النموذج بلا قيود. قبل دخول أي استعلام يتم التحقق من صلاحية الموظف (RBAC) وفحص حقن الأوامر، وبعد التوليد يتم تنقيح البيانات الشخصية وإلزام النموذج بمخرجات منظمة (Constrained JSON Decoding) وتسجيل العملية في سجل تدقيق غير قابل للتعديل.

> السيادة التقنية الحقيقية لا تعني التضحية بالذكاء أو السرعة؛ النماذج المفتوحة الحديثة المضبوطة محلياً بتقدم دقة ممتازة في العربية وبزمن استجابة أقل من ثانية وبتكلفة ثابتة.

## متى يكون الأوفلاين هو القرار الصح لشركتك؟

اختر البنية المحلية المعزولة فوراً إذا كانت مؤسستك تقع في أحد هذه المسارات: بنوك وشركات مالية، جهات حكومية ورقابية، مكاتب محاماة ومراجعة، مستشفيات، أو مجموعات صناعية وتجارية يتجاوز فريقها النشط 40–50 مستخدماً أو تعالج آلاف المستندات الحساسة شهرياً.

---EN---

The first question any CISO or executive board at a bank or industrial group asks about an AI proposal is never "which model tops the leaderboard?" It is always: **"Where exactly do our customer records, contracts, and financial data go?"**

Early in the AI wave, teams tolerated staff pasting sensitive files into public cloud chats. Between stricter MENA data protection laws (PDPL across Egypt, Saudi Arabia, and the UAE) and unbounded USD token bills, enterprise architecture has shifted decisively toward **Offline-First Sovereign AI**.

[diagram:sovereign-offline-stack]

## Why Public Cloud AI Hits a Wall in Regulated Sectors

Three operational realities push banks, public agencies, law firms, and factories toward air-gapped or on-premise inference:

- **Regulatory compliance:** National IDs, account ledgers, and tender specifications are governed by strict data-residency mandates.
- **Predictable unit economics:** At 100+ active staff or massive daily document volumes, per-token cloud bills grow linearly without ceiling, whereas owned local GPUs deliver fixed amortized cost.
- **Operational continuity:** Local inference keeps working cleanly even during external connectivity outages or vendor policy changes.

## Inside a Sovereign Offline Stack (Part II Excerpt)

Running production offline AI is not simply installing a model on a workstation. It is a disciplined four-layer stack:

### 1. Choosing the Right Inference Engine: Ollama vs. vLLM
A common deployment mistake is serving 150 concurrent staff through a single-user local runner. Production engineering separates the two roles cleanly:

| Engineering Factor | Ollama | vLLM / TensorRT-LLM |
|---|---|---|
| Ideal Role | Workstations, small branches, rapid fallback | Central enterprise servers under concurrent load |
| Concurrency | Limited serial/small queue | Continuous Batching + PagedAttention |
| VRAM Efficiency | Good for light traffic | High utilization with minimal fragmentation |
| Production Pattern | Reliable local fallback node | Primary high-throughput serving engine |

### 2. VRAM Physics & the 92% Governor Rule
Most local GPU server crashes (OOM) happen because teams size hardware only for model weights while ignoring **KV Cache growth** across concurrent sessions and long Arabic contexts. Our production blueprint enforces:
- Balanced quantization (FP8 / AWQ INT4) preserving Arabic quality while cutting memory footprint by over 50%.
- A deterministic **92% VRAM governor** with chunked prefill and bounded queuing so peak traffic queues smoothly instead of crashing the node.

### 3. Deterministic I/O Guardrails (\`ai-io-guard\`)
Even inside an air-gapped LAN, models never run unchecked. Every query passes RBAC scoping and prompt-injection screening on ingress, plus constrained JSON decoding, PII redaction, and immutable audit logging on egress.

> Data sovereignty does not require sacrificing speed or quality; modern open-weights models deployed locally deliver sub-second Arabic responsiveness at fixed cost.

## When Offline AI Is the Right Call

Choose local sovereign infrastructure immediately if you operate in banking, government, legal/audit, healthcare, or an enterprise group with 50+ active users or high-sensitivity daily archives.
`,dx=`---
slug: what-is-forward-deployed-engineering
status: published
publishDate: "2026-12-20"
category: fde
featured: true
cover: "/assets/articles/cover-fde-engineering.jpg"
sourceNote_ar: "مقتطف تأسيسي من الباب الأول في موسوعة مهندس الذكاء الاصطناعي الميداني (بروتوكول الاكتشاف في 48 ساعة)"
sourceNote_en: "Foundational excerpt from Part I of the FDE Enterprise AI Encyclopedia (The 48-Hour Enterprise Discovery Protocol)"
title_ar: "يعني إيه مهندس حلول ميداني (FDE)؟ وليه السوق محتاجه أكتر من المبرمج التقليدي؟"
title_en: "What Is a Forward Deployed Engineer (FDE) and Why Enterprises Need One"
excerpt_ar: "شرح عملي لدور مهندس الحلول الميداني، ومصفوفة الاستكشاف الطبقي في أول 48 ساعة داخل أي مؤسسة لتحويل المشكلات الواقعية لأنظمة إنتاجية."
excerpt_en: "A practical breakdown of Forward Deployed Engineering and the 7-layer 48-hour enterprise triage framework for turning real bottlenecks into live systems."
readTime_ar: "8 دقائق قراءة"
readTime_en: "8 min read"
relatedUrl: "https://nisronix.com"
relatedLabel: "nisronix.com"
---
لما تدخل أي شركة كبيرة أو مصنع أو هيئة حكومية في مصر والخليج، غالباً هتلاقي نفس المشهد: ملايين اتصرفت على برمجيات جاهزة أو عقود تطوير تقليدية، ومع ذلك الموظفين ما زالوا يخلصوا الشغل الحقيقي على شيتات إكسيل ومجموعات واتساب!

المشكلة هنا مش إن المبرمجين مش شاطرين، بل إن **نموذج التطوير المعزول** نفسه مكسور: العميل بيحكي مشكلته لمدير مبيعات، ومدير المبيعات ينقلها لمحلل أعمال، ومحلل الأعمال يكتب ملف متطلبات يبعته لمبرمج عمره ما شاف أرض المصنع ولا قعد جنب الموظف اللي هيستخدم النظام. النتيجة الحتمية بعد 6 شهور؟ نظام شكله حلو في العرض التقديمي لكنه منفصل تماماً عن الواقع.

هنا ظهر دور **مهندس الحلول الميداني (Forward Deployed Engineer — FDE)** كأهم دور هندسي في عصر الذكاء الاصطناعي التطبيقي.

[diagram:fde-vs-traditional]

## الفرق الجوهري بين المبرمج التقليدي ومهندس الحلول الميداني

| بُعد المقارنة | المبرمج التقليدي المعزول | مهندس الحلول الميداني (FDE) |
|---|---|---|
| نقطة البداية | تذكرة مهام جاهزة (Jira Ticket) | نزول الميدان وملاحظة التشغيل الحقيقي |
| العلاقة مع العميل | غير مباشرة عبر 3 طبقات إدارية | مباشرة مع صانع القرار والموظف المنفّذ |
| مقياس النجاح | «الكود خلص ومفيش أخطاء بناء» | «زمن العملية نزل من 4 ساعات لـ 10 دقائق» |
| التعامل مع البيانات | يفترض وجود API نظيف وموثق | يتعامل مع أنظمة قديمة وملفات ناقصة ويبني جسوراً آمنة |
| سرعة الأثر الأول | شهور طويلة قبل أول تجربة فعلية | نسخة تشغيلية أولية على بيانات حقيقية خلال أيام |

## مصفوفة الاستكشاف الطبقي في أول 48 ساعة (مقتطف من الباب الأول)

أخطر فخ يقع فيه أي مهندس هو البدء بكتابة الكود قبل تشخيص البيئة الحقيقية للمؤسسة. في *موسوعة مهندس الذكاء الاصطناعي الميداني* نطبق **فحصاً سريعاً من 7 طبقات** خلال أول يومين داخل أي مؤسسة:

### 1. طبقة المشكلة التجارية المقاسة
تحديد اختناق واحد مؤلم يمكن قياسه بوضوح: كم ساعة تضيع أسبوعياً؟ كم طلب عميل يتأخر؟ وما تكلفة الخطأ البشري الواحد؟

### 2. طبقة المستخدم اليومي والأنظمة الظلّية
الجلوس ساعتين بجانب الموظف لمراقبة «الشغل الحقيقي» (ملفات الإكسيل الجانبية، الدفاتر، والواتساب) لأن هذه الأنظمة الظلّية هي الدليل الصادق على فشل البرامج القديمة.

### 3. طبقة البيانات والملفات الخام
فحص عينة حقيقية من المستندات وقواعد البيانات فوراً (ليس عينة تجريبية نظيفة) لاكتشاف مشاكل الترميز العربي أو الجداول الممسوحة أو التكرار مبكراً.

### 4. طبقة البنية التحتية والعتاد والشبكة
التأكد من قيود الإنترنت، جدران الحماية، إمكانيات الخوادم المحلية (CPU/GPU/RAM)، وهل البيئة تحتاج تشغيلاً أوفلاين بالكامل.

### 5. طبقة الصلاحيات والأمان (RBAC & Compliance)
من يحق له رؤية ماذا؟ وما هي القوانين المنظمة للبيانات قبل نقل بايت واحد؟

### 6. طبقة التكامل مع الأنظمة القائمة
هل للـ ERP أو الـ CRM واجهة API؟ أم نحتاج جسر قراءة آمن بدون API؟

### 7. طبقة تسليم اليوم الثاني (Day-2 Ownership)
من سيشغّل ويراقب النظام بعد مغادرة المهندس؟ وكيف نضمن بقاء الدقة ثابتة؟

> قيمة مهندس الـ FDE ليست في عدد الأسطر التي يكتبها، بل في قدرته على ترجمة الفوضى التشغيلية إلى نظام بسيط وآمن يشتغل كل يوم تحت الضغط.

## ليه الطلب على هذا الدور يتضاعف في 2026–2027؟

أدوات البرمجة بالذكاء الاصطناعي سهّلت كتابة الكود الروتيني، لكنها لم تحلّ أصعب جزء في المعادلة: **فهم واقع المؤسسة، واختيار المعمارية الصحيحة، وإثبات العائد على الأرض**. عشان كده الشركات الكبرى النهاردة بتدور على المهندس اللي يجمع بين العمق الهندسي، والذكاء التشغيلي، والقدرة على التحدث بلغة صاحب القرار.

---EN---

Walk into almost any large company, factory, or public agency across Egypt and the GCC and you will see the same paradox: millions spent on off-the-shelf software or traditional dev contracts, while frontline staff still run real operations on side spreadsheets and WhatsApp groups.

The issue is rarely developer skill; it is the **siloed handoff model**. A client explains pain to sales, sales hands notes to a business analyst, and the analyst writes a spec for an engineer who has never seen the factory floor or shadowed the daily operator. Six months later, an impressive demo ships—and nobody uses it.

That exact failure mode gave rise to the **Forward Deployed Engineer (FDE)**, the highest-leverage engineering role in applied enterprise AI.

[diagram:fde-vs-traditional]

## Traditional Developer vs. Forward Deployed Engineer

| Dimension | Siloed Traditional Developer | Forward Deployed Engineer (FDE) |
|---|---|---|
| Starting Point | Pre-written Jira ticket | Direct field observation on the operational floor |
| Stakeholder Loop | Indirect through 3 handoff layers | Direct with executive sponsor and frontline operators |
| Definition of Done | "Build passes and PR merged" | "Workflow cut from 4 hours to 10 minutes in production" |
| Data Reality | Assumes clean documented APIs | Handles messy legacy ERPs and uncleaned Arabic archives |
| Time to First Impact | Months before real user contact | Working pilot on live production data in days |

## The 7-Layer 48-Hour Enterprise Triage (Part I Excerpt)

Before writing line one of code, an FDE audits seven concrete layers inside the organization during the first 48 hours:

### 1. Measurable Business Bottleneck
Isolate one painful, quantifiable workflow: hours lost weekly, lead response lag, or error cost.

### 2. Frontline Operators & Shadow Systems
Shadow real staff for two hours. Side Excel sheets and WhatsApp groups reveal exactly where legacy software broke down.

### 3. Raw Data Inspection
Audit real production PDFs and database tables on day one—never sanitized demo files—to catch Arabic encoding issues and duplicate records early.

### 4. Infrastructure & Hardware Topology
Verify network policies, firewalls, local server CPU/GPU headroom, and offline-first constraints.

### 5. Security, RBAC & Compliance
Define least-privilege data boundaries and regulatory constraints before moving a single byte.

### 6. Legacy Integration Surface
Determine whether existing ERP/CRM tools expose APIs or require a guarded read-only bridge.

### 7. Day-2 Operations & Ownership
Establish telemetry, runbooks, and internal IT ownership so the system keeps thriving after handover.

> An FDE is not valued by lines of code written, but by turning operational chaos into calm, reliable production software.

## Why Demand Is Accelerating in 2026–2027

AI coding tools commoditized boilerplate code, but they did not replace field judgment, architectural trade-offs, or institutional trust. Engineers who combine deep systems mastery with operational clarity are the rarest asset in the market.
`,fx=`---
slug: bridging-universities-and-modern-tech-market
status: published
publishDate: "2026-12-19"
category: youth
featured: false
cover: "/assets/articles/cover-youth-education.jpg"
sourceNote_ar: "رؤية ميدانية من تجربة مبادرة «تكنو إيجيبت» والعمل التدريبي مع أكثر من 20 جامعة مصرية"
sourceNote_en: "Field perspective from founding Techno Egypt and mentoring students across 20+ Egyptian universities"
title_ar: "إزاي نقفّل الفجوة بين الدراسة الجامعية وسوق التكنولوجيا الحديث؟"
title_en: "How to Bridge the Gap Between University Classrooms and Modern Tech Industry"
excerpt_ar: "خارطة طريق عملية للطلاب والجامعات لسد الفجوة بين المنهج النظري ومتطلبات سوق الذكاء الاصطناعي والهندسة التطبيقية في 2026–2027."
excerpt_en: "A practical roadmap for students and universities to close the gap between academic theory and modern AI and engineering industry expectations."
readTime_ar: "7 دقائق قراءة"
readTime_en: "7 min read"
relatedUrl: "https://moshaban.me/initiatives/"
relatedLabel: "مبادرة تكنو إيجيبت"
---
كل سنة بيتخرج من جامعات مصر والعالم العربي عشرات الآلاف من طلاب الهندسة والحاسبات والتجارة والإعلام، وفي نفس الوقت بنسمع نفس الشكوى من الطرفين: **الشباب بيقول «مفيش شغل لحديثي التخرج»، والشركات بتقول «مش لاقيين مهندس جاهز يشتغل على مشروع حقيقي»!**

المفارقة دي ما بتتحلش باللوم المتبادل؛ بتتحل لما نفهم إن الجامعة بتدّيك «الأساس العلمي والانضباط الفكري»، بينما سوق التكنولوجيا الحديث بيحتاج **جسر تطبيقي** يحوّل الأساس ده لمهارة إنتاج حقيقية قبل يوم التخرج مش بعده.

[diagram:university-to-industry-bridge]

## أين تقع الفجوة الحقيقية بالظبط؟

من خلال الاحتكاك المباشر بآلاف الطلاب في مبادرة «تكنو إيجيبت» وورش IEEE وجامعة النيل ومقابلات التوظيف الفعلية، الفجوة دايماً محصورة في أربع نقاط محددة:

| ما يتعلمه الطالب في المدرج | ما يطلبه سوق العمل الفعلي | كيفية سد الفجوة قبل التخرج |
|---|---|---|
| حل مسألة مثالية على ورق | التعامل مع بيانات ناقصة وأخطاء تشغيل | بناء 3 مشاريع حقيقية على بيانات واقعية |
| مشروع تخرج يُسلَّم وينتهي يوم المناقشة | نظام منشور ويعمل باستقرار وقابل للصيانة | رفع المشروع حيّاً مع توثيق واختبارات حقيقية |
| العمل الفردي المنعزل | العمل ضمن فريق بـ Git ومراجعة كود | المشاركة في مجتمعات تقنية والمصدر المفتوح |
| لغة تقنية بحتة | شرح القيمة والأثر لصاحب القرار غير التقني | التدرب على العروض التقديمية وكتابة المواصفات |

## خطة عملية من 4 خطوات لكل طالب جامعي النهاردة

### 1. لا تهمل الأساسيات بحجة أدوات الذكاء الاصطناعي
أكبر فخ بيقع فيه طلاب 2026 هو الاعتماد على أدوات الـ AI في كتابة الكود بدون فهم لـ Data Structures أو الشبكات أو قواعد البيانات أو أنظمة التحكم. الذكاء الاصطناعي يضاعف قدرات من يفهم الأساسيات، ويكشف بسرعة من لا يملك أساساً.

### 2. حوّل كل مادة أو مشروع إلى «دليل عمل» (Proof of Work)
بدل ما تضيع 6 شهور في جمع 20 شهادة حضور، اختار مشكلة حقيقية في محيطك (في الكلية، في مصنع صغير، أو في أداة مفتوحة المصدر)، وابني لها حلاً شغالاً فعلاً، وارفعه على GitHub بشرح واضح ولقطات شاشة واختبارات.

### 3. انفتح على التخصصات الأخرى ولا تحبس نفسك في قوقعة
التكنولوجيا النهاردة بتخدم الاقتصاد، والإعلام، والطب، والصناعة، والسياسة. لما طالب هندسة يشتغل في هاكاثون مع طالب تجارة وطالب تصميم، بيتعلم لغة السوق الحقيقية اللي هيشتغل بها باقي حياته.

### 4. استثمر في البرامج الوطنية والدولية والعمل التطوعي المنظم
عندنا في مصر فرص حقيقية ومجانية عالية القيمة (مثل برامج NTI وأكاديمية هواوي ومبادرات وزارة الاتصالات و IEEE والأنشطة الطلابية الجادة). القيمة الحقيقية فيها مش الشهادة الورقية، بل الشبكة البشرية والخبرة العملية اللي بتخرج بيها.

> التكنولوجيا مش حكر على خريجي الهندسة والحاسبات، وسوق العمل لا يبحث عن حافظين للمناهج، بل عن شباب يملك عقلاً منظماً ودليل تنفيذ حقيقي على الأرض.

## مسؤوليتنا المشتركة (شركات، جامعات، ومبادرات)

سد الفجوة دي مسؤولية ثلاثية: الجامعة تحدّث المشاريع التطبيقية، والشركات تفتح فرص تدريب ميداني حقيقية بدل «التدريب الصوري»، والمبادرات الشبابية والنقابات المهنية تكمّل الجسر بورش عملية يقودها مهندسون شغالين فعلياً في الصناعة.

---EN---

Every year, tens of thousands of graduates leave Egyptian and Arab universities across engineering, computer science, business, and media—yet both sides voice the exact same frustration: **graduates say there are no entry-level roles, while companies say they cannot find engineers ready to ship production work.**

Blaming either side solves nothing. Universities provide scientific foundations and structured thinking; modern industry requires an **applied bridge** that turns theory into real execution before graduation day.

[diagram:university-to-industry-bridge]

## Where the Gap Actually Lives

From mentoring thousands of students through Techno Egypt, IEEE workshops, and real hiring interviews, the gap consistently comes down to four concrete mismatches:

| University Classroom | Real Industry Expectation | How to Close It Before Graduation |
|---|---|---|
| Clean theoretical exercises | Noisy real-world data and edge cases | Ship 3 applied projects on real data |
| Capstone archived after defense | Deployed, tested, maintainable software | Publish live demos with docs and real tests |
| Solo assignments | Team Git workflows and code reviews | Contribute to open source and structured clubs |
| Pure technical jargon | Explaining ROI to non-technical leaders | Practice crisp specs and executive pitches |

## Four Concrete Steps for Every University Student Today

### 1. Never Skip Fundamentals Because of AI Coding Tools
The biggest trap facing students in 2026 is letting AI generate code without mastering systems, databases, networking, or control logic. AI multiplies engineers with strong foundations and exposes those without them.

### 2. Build Proof of Work Instead of Certificate Piles
Instead of collecting twenty attendance certificates, solve one real problem around you—in your faculty, a local business, or an open-source repository—ship it cleanly on GitHub, and document the results.

### 3. Collaborate Across Disciplines
Modern technology powers finance, healthcare, manufacturing, media, and public policy. Teaming up across engineering, business, and design in hackathons builds the real-world fluency employers hire for.

### 4. Leverage National Programs and Serious Communities
High-impact tracks such as NTI, Huawei Talent Academy, MCIT initiatives, and IEEE chapters offer far more than paper certificates—they give you applied mentors and a real professional network.

> Modern employers do not hire memorized syllabi; they hire disciplined thinkers backed by verifiable proof of work.

## A Shared Responsibility

Closing this gap takes three aligned actors: universities modernizing applied labs, enterprises offering genuine field internships rather than checkbox tours, and youth initiatives and syndicates bringing active practitioners directly into student communities.
`,hx=`---
slug: arabic-voice-and-whatsapp-agents-in-business
status: published
publishDate: "2026-12-18"
category: enterprise-ai
featured: false
cover: "/assets/articles/cover-voice-automation.jpg"
sourceNote_ar: "مقتطف تقني من الباب السادس في موسوعة مهندس الذكاء الاصطناعي الميداني (ميزانية زمن الصوت تحت 500ms واللهجات العربية)"
sourceNote_en: "Technical excerpt from Part VI of the FDE Enterprise AI Encyclopedia (Sub-500ms Voice Latency & Arabic Dialects)"
title_ar: "وكلاء الصوت وواتساب باللهجة المصرية والخليجية: إزاي بتغيّر المبيعات وخدمة العملاء؟"
title_en: "Arabic Dialect Voice and WhatsApp AI Agents: Transforming Sales and Support"
excerpt_ar: "الهندسة الحقيقية وراء وكلاء الصوت وواتساب بالعربية: ميزانية الـ 500 مللي ثانية، المقاطعة الحية (Barge-In)، وفهم اللهجات، والربط المباشر بالـ CRM."
excerpt_en: "The real architecture behind Arabic Voice and WhatsApp agents: sub-500ms latency budgets, Silero VAD barge-in, dialect handling, and live CRM grounding."
readTime_ar: "8 دقائق قراءة"
readTime_en: "8 min read"
relatedUrl: "https://nisronix.com"
relatedLabel: "nisronix.com"
---
في السوق المصري والخليجي، أكثر من 80% من صفقات المبيعات واستفسارات العملاء بتبدأ عبر **مكالمة هاتفية أو رسالة واتساب صوتية أو نصية**. ومع ذلك، لما شركة تحط «بوت تقليدي» يرد بقوائم أرقام جافة «اضغط 1 للمبيعات واضغط 2 للشكاوى»، العميل بيقفل المكالمة في أول 10 ثوانٍ.

الجيل الجديد من **وكلاء الصوت وواتساب بالذكاء الاصطناعي** غيّر المعادلة بالكامل، لكن الفرق بين وكيل «يتكلم بشكل طبيعي ويقفل مبيعات فعلاً» ووكيل «بطيء ومزعج» مش في التسويق، بل في **أربع تفاصيل هندسية دقيقة** بنشرحها من واقع التنفيذ الفعلي.

[diagram:arabic-voice-whatsapp-flow]

## 1. ميزانية الـ 500 مللي ثانية (ليه التأخير بيقتل المكالمة؟)

في المحادثة البشرية الطبيعية، أي صمت يتجاوز ثانية ونصف بعد ما العميل يخلص كلامه بيخليه يحس إن الخط قطع أو إنه بيكلم آلة بطيئة. في الباب السادس من *موسوعة FDE* بنلتزم بميزانية زمنية صارمة تحت **500–650 مللي ثانية** للمكالمة الحية:

| مرحلة خط الصوت الحي | الميزانية الزمنية المستهدفة | السر الهندسي لتقليل التأخير |
|---|---|---|
| كشف انتهاء كلام العميل (VAD) | 60–90 ms | Silero VAD محلي مع ضبط عتبة الصمت للهجات |
| تحويل الصوت لنص (Streaming ASR) | 120–160 ms | بث متدفق (Streaming) بدل انتظار نهاية الجملة |
| التفكير والبحث في الـ CRM | 150–220 ms | نموذج سريع موجه + كاش للأسعار والمنتجات |
| تحويل النص لصوت (Streaming TTS) | 110–150 ms | بدء تشغيل أول مقطع صوتي فور توليد أول 4 كلمات |

## 2. هندسة المقاطعة الحية (Barge-In) وإلغاء الصدى

العميل في المكالمة الحقيقية ما بيستناش الوكيل يخلص خطبة طويلة؛ ممكن يقطعه في نص الجملة ويقول «لأ استنى أنا قصدي فرع أكتوبر». لو الوكيل استمر يتكلم فوق العميل بتتحول المكالمة لتجربة كارثية. الحل الصحيح يجمع بين **إلغاء الصدى الصوتي (AEC)** وبين إيقاف بث الصوت فوراً (\`Clear Audio Buffer\`) خلال أقل من 80 مللي ثانية بمجرد رصد صوت العميل عبر VAD.

## 3. فهم اللهجة المصرية والخليجية والرد ببيانات حقيقية لا باختراعات

أكبر خطأ في وكلاء المبيعات هو ترك النموذج يرد «من دماغه» بأسعار أو عروض غير موجودة. المعمارية المنضبطة تفصل بوضوح بين **اللسان** و**الحقيقة**:
- **اللسان (Dialect Layer):** يفهم المصطلحات اليومية («عايز أعرف بكام»، «في توصيل للرياض؟»، «ابعتلي اللوكيشن») ويرد بلغة طبيعية دافئة ومهنية تناسب هوية الشركة.
- **الحقيقة (CRM / ERP Grounding):** كل سعر، وموعد حجز، وتوفر مخزون يُقرأ لحظياً من قاعدة بيانات الشركة عبر أدوات محددة، ويسجَّل ملخص المكالمة تلقائياً داخل الـ CRM.

## 4. متى يتحول العميل لموظف بشري بسلاسة؟

الوكيل الناجح يعرف حدوده بذكاء:
- يجيب فوراً على مدار الساعة (24/7) عن الاستفسارات المتكررة، وتأهيل العملاء، وحجز المواعيد، ومتابعة الطلبات.
- يحوّل فوراً إلى موظف مبيعات أو دعم فني في الحالات المعقدة أو الشكاوى الحساسة، مع إرسال **ملخص من 4 أسطر** للموظف حتى لا يضطر العميل لإعادة قصته من البداية.

> العميل لا يهتم إن كان يرد عليه إنسان أم ذكاء اصطناعي، بقدر ما يهتم أن يجد رداً فورياً، يفهم لهجته، ويعطيه معلومة صحيحة دون لف ودوران.

## الخلاصة التجارية لأصحاب الشركات

في قطاعات العقارات، والعيادات، والتجارة الإلكترونية، والشحن، والصناعة، تشغيل وكيل صوت وواتساب مضبوط هندسياً يقلل زمن الرد الأول من ساعات إلى أقل من 5 ثوانٍ، ويضاعف نسبة تحويل العملاء المهتمين الذين كانوا يتسربون خارج مواعيد العمل الرسمية.

---EN---

Across Egypt and the GCC, more than 80% of inbound sales inquiries and support requests arrive via **phone calls or WhatsApp voice and text messages**. Yet traditional rigid IVR menus ("Press 1 for sales...") cause callers to hang up inside ten seconds.

Dialect-aware **Arabic Voice and WhatsApp AI Agents** change that equation—but the difference between an agent that closes deals naturally and an awkward robotic demo comes down to **four strict engineering details**.

[diagram:arabic-voice-whatsapp-flow]

## 1. The Sub-500ms Voice Latency Budget

In natural human conversation, any pause longer than 1.5 seconds feels broken. In Part VI of the *FDE Encyclopedia*, real-time voice pipelines are budgeted aggressively around **500–650 ms end-to-end**:

| Pipeline Stage | Target Budget | Engineering Technique |
|---|---|---|
| End-of-Turn Detection (VAD) | 60–90 ms | Local Silero VAD tuned for conversational pacing |
| Streaming Speech-to-Text | 120–160 ms | Incremental streaming transcription |
| Reasoning & CRM Lookup | 150–220 ms | Fast routed model + cached live catalog lookups |
| Streaming Text-to-Speech | 110–150 ms | First-audio-byte playback after initial phrase |

## 2. True Full-Duplex Barge-In & Echo Cancellation

Real customers interrupt mid-sentence ("Wait, I meant the October branch"). Without **Acoustic Echo Cancellation (AEC)** and instant audio-buffer flushing within 80 ms of VAD detection, the agent talks over the caller and breaks trust immediately.

## 3. Dialect Fluency Grounded in Live CRM Truth

Never allow a sales agent to invent prices or promotions. Clean architecture separates **conversational fluency** from **source of truth**:
- **Dialect Layer:** Understands everyday Egyptian, Gulf, and Modern Standard Arabic voice notes and replies naturally in the brand's tone.
- **CRM Grounding:** Every price, slot, and stock status is fetched live from the company's database via scoped tools, and every transcript/summary logs automatically into the CRM.

## 4. Seamless Human Escalation

A well-engineered agent handles 24/7 qualification, FAQs, booking, and order status—and escalates sensitive complaints or high-value closing negotiations directly to a human rep accompanied by a crisp four-line brief so the customer never repeats themselves.

> Customers care far less about whether AI or a human answered than whether their dialect was understood and their question solved accurately in seconds.

## Commercial Takeaway

In real estate, clinics, logistics, and B2B commerce, properly engineered Arabic voice and WhatsApp agents drop first-response time from hours to under five seconds—capturing high-intent leads that used to vanish after business hours.
`,mx=`---\r
slug: no-api-erp-and-legacy-automation\r
status: published\r
publishDate: "2026-12-17"\r
category: fde\r
featured: false\r
cover: "/assets/articles/cover-erp-bridge.jpg"\r
sourceNote_ar: "مقتطف هندسي من البابين الأول والثامن في موسوعة مهندس الذكاء الاصطناعي الميداني (الأنظمة القديمة وجسور الأتمتة الآمنة)"\r
sourceNote_en: "Engineering excerpt from Parts I & VIII of the FDE Enterprise AI Encyclopedia (Legacy Bridges & Safe Desktop Automation)"\r
title_ar: "أتمتة الشركات اللي أنظمتها قديمة بدون API: دروس من أرض المصنع والعمليات"\r
title_en: "Automating Legacy Enterprise ERPs Without APIs: Field Lessons"\r
excerpt_ar: "إزاي تربط أنظمة المحاسبة والمخازن القديمة المغلقة بالذكاء الاصطناعي والواتساب ولوحات القيادة بأمان كامل وبدون تعطيل التشغيل اليومي."\r
excerpt_en: "How to connect closed legacy ERP and inventory systems to modern AI workflows and dashboards safely without disrupting daily operations."\r
readTime_ar: "7 دقائق قراءة"\r
readTime_en: "7 min read"\r
relatedUrl: "https://nisronix.com"\r
relatedLabel: "nisronix.com"\r
---\r
واحدة من أكبر الفجوات بين الكورسات النظرية وأرض الواقع في مصر والشرق الأوسط: الكورسات بتفترض إن كل شركة عندها REST API حديث وموثق و Webhooks جاهزة. لكن لما تنزل أرض المصنع أو شركة توزيع شغالة بقالها 15 سنة، بتكتشف إن نظام الـ ERP أو المحاسبة برنامج سطح مكتب قديم مغلق، مفيهوش API، والشركة اللي باعته إما قفلت أو بتطلب مبلغ فلكي لكل تعديل!\r
\r
هل الحل إن الشركة ترمي نظامها وتقعد سنتين تنقل لـ ERP جديد بملايين وتوقف شغلها؟ في أغلب الحالات: **لأ تماماً**. الحل الهندسي الأذكى هو بناء **جسر أتمتة محكوم (Guarded No-API Bridge)**.\r
\r
[diagram:no-api-erp-bridge]\r
\r
## الأنماط الأربعة الآمنة للتكامل بدون API\r
\r
قبل ما تلمس النظام القديم، لازم تختار أقل مستوى تداخل ممكن يضمن صفر مخاطر على البيانات المحاسبية:\r
\r
| نمط الجسر | متى نستخدمه؟ | مستوى الأمان والاعتمادية |\r
|---|---|---|\r
| 1. نسخة قراءة فقط (Read-Only Replica / View) | للتقارير الحية، المخزون، والـ RAG | الأعلى أماناً (صفر تأثير على النظام القديم) |\r
| 2. مراقبة الملفات والتقارير المصدّرة (File/CSV Drop) | للأنظمة المغلقة التي تصدّر تقارير مجدولة | ممتاز وبسيط وبدون تعديل في قاعدة البيانات |\r
| 3. طابور أحداث وسيط (CDC / Outbox Queue) | عند الحاجة لمزامنة لحظية مع واتساب والـ CRM | عالٍ جداً ويمنع تكرار العمليات (Idempotent) |\r
| 4. أتمتة الواجهة المنضبطة (Guarded Desktop / CUA) | عند الحاجة لإدخال قيود لا يوجد لها طريق آخر | مقبول فقط مع تحقق مزدوج وموافقة بشرية قبل الحفظ |\r
\r
## قواعد السلامة الميدانية مع الأنظمة القديمة\r
\r
### 1. ممنوع الكتابة المباشرة العشوائية في جداول الـ ERP القديم\r
الكتابة المباشرة داخل جداول محاسبية قديمة تتجاوز شروط التحقق الداخلية في البرنامج (Stored Triggers / Ledger Balances) وقد تسبب فروقاً مالية يصعب تتبعها. قاعدة القراءة فقط (Read-Only) تحل 80% من احتياجات الذكاء الاصطناعي والتقارير وخدمة العملاء بأمان 100%.\r
\r
### 2. مبدأ عدم التكرار (Idempotency) والطوابير المتينة\r
لو الجسر انقطع في نص مزامنة فاتورة أو تحديث مخزون، لازم لما يرجع ما ينشئش نفس الفاتورة مرتين. كل حدث بيمر عبر مفتاح فريد (\`idempotency_key\`) وسجل حالة واضح (معلق / ناجح / فشل ويحتاج مراجعة).\r
\r
### 3. سجل تدقيق كامل قابل للتراجع\r
أي عملية أتمتة تلمس طلبيات عملاء أو فواتير لازم تسيب أثر واضح: مين اللي أطلق العملية، إيه البيانات اللي اتقرأت، وإمتى اتنفذت، مع تنبيه فوري للمشرف عند أي شذوذ في الأرقام.\r
\r
> التحول الرقمي الذكي مش إنك تهدّ اللي شغال وتبدأ من الصفر؛ الذكاء إنك تبني طبقة حديثة وآمنة فوق أصولك القائمة وتظهر النتيجة للإدارة خلال أسابيع.\r
\r
## النتيجة على أرض المصنع والشركة\r
\r
بالأسلوب ده، بتقدر الشركة تحافظ على استقرار نظامها المالي القديم اللي موظفينها حافظينه، وفي نفس الوقت تشغّل فوقه وكيل واتساب يرد بالأسعار والمخزون الحقيقي، ولوحة قيادة حية للإدارة العليا، وتنبيهات فورية لنقص الخامات أو تأخر التحصيل.\r
\r
---EN---\r
\r
One of the sharpest gaps between online tutorials and enterprise reality across MENA is the assumption that every company has a clean, documented REST API. Walk into a 15-year-old manufacturer or distributor and you will usually find a closed desktop ERP with zero API—whose original vendor either vanished or quotes a fortune for simple exports.\r
\r
Ripping and replacing a working core ERP takes 18–24 months and carries massive operational risk. In most cases, the smarter engineering path is building a **Guarded No-API Automation Bridge**.\r
\r
[diagram:no-api-erp-bridge]\r
\r
## Four Safe Integration Patterns Without an Official API\r
\r
Always choose the least-invasive bridge that protects accounting integrity:\r
\r
| Bridge Pattern | Best Fit | Safety & Reliability |\r
|---|---|---|\r
| 1. Read-Only SQL View / Replica | Live dashboards, stock lookups, RAG | Highest safety (zero mutation risk) |\r
| 2. Scheduled Export / Drop Folder | Closed ERPs that export CSV/Excel reports | Simple, zero schema risk |\r
| 3. Outbox / Event Queue Bridge | Near-real-time CRM and WhatsApp triggers | High reliability with idempotency |\r
| 4. Guarded Desktop / CUA Automation | Write-backs with no alternate interface | Safe only with validation + human approval |\r
\r
## Non-Negotiable Safety Rules for Legacy ERPs\r
\r
### 1. Never Mutate Legacy Accounting Tables Blindly\r
Direct SQL writes bypass internal ledger triggers and integrity rules inside legacy ERPs. A strictly **Read-Only** bridge already unlocks 80% of enterprise AI value—quoting, customer status, stock visibility, and executive analytics—with zero corruption risk.\r
\r
### 2. Idempotent Queues Prevent Duplicate Orders\r
Networks drop and services restart. Every synced record must carry a deterministic \`idempotency_key\` inside a durable queue so retries never create duplicate invoices or double stock deductions.\r
\r
### 3. Immutable Audit Trails & Anomaly Alerts\r
Every automated sync logs who triggered it, what payload moved, and when—raising an instant alert whenever totals or formats deviate from expected bounds.\r
\r
> Smart modernization does not tear down working financial cores; it wraps them in a safe, auditable layer that delivers live AI value in weeks.\r
\r
## Operational Impact\r
\r
Companies keep the accounting stability their teams trust while instantly gaining live WhatsApp pricing/inventory replies, real-time executive KPIs, and proactive stockout alerts on top.\r
`,gx=`---\r
slug: why-offline-first-systems-win-in-the-field\r
status: published\r
publishDate: "2026-12-16"\r
category: engineering\r
featured: false\r
cover: "/assets/articles/cover-offline-field.jpg"\r
sourceNote_ar: "مقتطف هندسي من البابين السابع والثالث عشر في موسوعة مهندس الذكاء الاصطناعي الميداني (المرونة الميدانية ومزامنة CRDTs)"\r
sourceNote_en: "Engineering excerpt from Parts VII & XIII of the FDE Enterprise AI Encyclopedia (Edge Resilience & Offline-First CRDT Sync)"\r
title_ar: "التحول الرقمي الحقيقي: ليه الأنظمة اللي بتشتغل أوفلاين بتكسب وقت الضغط؟"\r
title_en: "Real Digital Transformation: Why Offline-First Systems Win Under Field Pressure"\r
excerpt_ar: "دروس ميدانية في تصميم أنظمة المخازن ونقاط الصرف والفروع والمواقع الصناعية اللي بتفضل شغالة بكفاءة 100% حتى لو انقطع الإنترنت بالكامل."\r
excerpt_en: "Field architecture lessons for building inventory, POS, branch, and industrial edge systems that keep running smoothly with zero connectivity."\r
readTime_ar: "7 دقائق قراءة"\r
readTime_en: "7 min read"\r
relatedUrl: "https://moshaban.me/initiatives/"\r
relatedLabel: "الأعمال الهندسية"\r
---\r
أسهل حاجة إنك تبني تطبيق ويب سريع على إنترنت فايبر جوه مكتب مكيف. لكن أول ما تنزل بمشروعك لمخزن في منطقة صناعية، أو نقطة صرف مزدحمة، أو موقع ميداني معزول، بتكتشف الحقيقة القاسية: **لو النظام بيوقف شاشة الموظف مع كل تقطيعة نت 10 ثواني، الموظفين هيرموا النظام ويرجعوا للورق والقلم في أول أسبوع.**\r
\r
خلال بناء وتشغيل أنظمة إدارة مخازن ونقاط صرف ميدانية وأنظمة صناعية تعمل في بيئات عالية الانضباط، اتأكدت عندي قاعدة هندسية لا استثناء فيها: **التشغيل المحلي أولاً (Offline-First) مش «ميزة إضافية»، بل هو أساس الموثوقية.**\r
\r
[diagram:sovereign-offline-stack]\r
\r
## الفرق المعماري بين «سحابي فقط» و «أوفلاين أولاً»\r
\r
| عنصر التشغيل | نظام سحابي فقط (Cloud-Only) | نظام محلي أولاً (Offline-First) |\r
|---|---|---|\r
| سرعة استجابة الشاشة | مرتبطة بزمن الشبكة (300–2000ms) | فورية من القاعدة المحلية (< 15ms) |\r
| عند انقطاع الإنترنت | توقف تام وطوابير عملاء | يستمر البيع والصرف والجرد بلا انقطاع |\r
| حفظ البيانات | خطر ضياع العملية في منتصف الإرسال | كتابة مضمونة محلياً (WAL + ACID) ثم مزامنة |\r
| تضارب الفروع عند عودة الشبكة | أخطاء كتابة فوق البيانات القديمة | مزامنة ذكية خالية من التصادم (CRDT / Event Log) |\r
\r
## ثلاثة أعمدة لبناء نظام أوفلاين لا يفقد سطراً واحداً (مقتطف من الباب الثالث عشر)\r
\r
### 1. قاعدة بيانات محلية حقيقية مع وضع WAL\r
كل عملية صرف أو بيع أو جرد تُكتب أولاً في قاعدة محلية متينة (مثل SQLite في وضع \`WAL\` أو PostgreSQL محلي) على الجهاز أو الخادم الفرعي، بحيث لو انقطعت الكهرباء أو الشبكة في جزء من الثانية تظل البيانات سليمة 100% دون تلف.\r
\r
### 2. طابور مزامنة غير قابل للتصادم (Event Log & CRDTs)\r
الخطأ الشائع إن المهندس يعمل «نسخ ولصق» للرصيد النهائي بين الفرع والسيرفر الرئيسي، فلو فرعين صرفوا من نفس الصنف وقت انقطاع النت واحد بيمسح شغل التاني! الحل الهندسي الصحيح هو تسجيل **الأحداث التفاضلية (Delta Events: \`-5 قطع\`، \`+20 قطعة\`)** مع أختام زمنية منطقية ومعرفات فريدة (UUID) بحيث تندمج العمليات تلقائياً عند عودة الاتصال بدون أي فقدان.\r
\r
### 3. تحديثات آمنة وقابلة للتراجع (A/B Updates & Watchdogs)\r
في البيئات الميدانية وأجهزة الحافة (Edge Devices)، التحديث العشوائي عن بُعد قد يوقف الجهاز في موقع بعيد. استخدام أقسام تحديث ثنائية (A/B Rollback) ومراقب صحة محلي (Watchdog) يضمن إن لو تحديث فشل، الجهاز يرجع تلقائياً للنسخة المستقرة في ثوانٍ.\r
\r
> التكنولوجيا الناجحة في الميدان هي اللي الموظف ما يحسش بوجودها وقت الضغط؛ بتستجيب في لحظتها وما بتخزلوش أبداً لما الشبكة تقع.\r
\r
## الخلاصة\r
\r
سواء كنت بتبني نظام مخازن لمصنع، أو نقاط بيع لسلسلة فروع، أو أداة ذكاء اصطناعي ميدانية على الحافة، صمّم القراءة والكتابة محلياً أولاً، واجعل السحابة طبقة مزامنة وتقارير مركزية لا نقطة فشل وحيدة.\r
\r
---EN---\r
\r
Building a fast web app on fiber internet inside an air-conditioned office is easy. Deploying that same software inside an industrial warehouse, a busy POS counter, or a secured field site reveals a hard truth: **if a 10-second network hiccup freezes the operator's screen, staff abandon the software and return to paper ledgers within a week.**\r
\r
From engineering offline inventory, POS, and field platforms under strict operational reliability requirements, one rule holds without exception: **Offline-First is not a bonus feature; it is the foundation of field reliability.**\r
\r
[diagram:sovereign-offline-stack]\r
\r
## Cloud-Only vs. Offline-First Architecture\r
\r
| Operational Dimension | Cloud-Only App | Offline-First Architecture |\r
|---|---|---|\r
| UI Responsiveness | Network-bound (300–2000ms) | Instant local read/write (< 15ms) |\r
| Connectivity Drop | Hard halt & customer queues | Uninterrupted sales, stock & dispatch |\r
| Data Durability | Risk of half-sent requests | Durable local ACID/WAL commit before sync |\r
| Multi-Branch Reconnect | Last-write-wins overwrites | Conflict-free delta sync (Event Log / CRDT) |\r
\r
## Three Pillars of Zero-Data-Loss Offline Systems (Part XIII Excerpt)\r
\r
### 1. Real Local Persistence With WAL Mode\r
Every transaction commits first to a durable local store (SQLite WAL or local PostgreSQL) on the branch node so sudden power or link drops never corrupt operational state.\r
\r
### 2. Conflict-Free Delta Sync (Event Logs & CRDTs)\r
Never sync overwritten totals across branches. Record immutable delta events (\`-5 units\`, \`+20 units\`) tagged with unique IDs and logical clocks so concurrent offline branches merge cleanly the moment connectivity returns.\r
\r
### 3. Resilient Rollbacks & Health Watchdogs\r
On remote edge servers and industrial terminals, dual-partition (A/B) rollbacks and local health watchdogs guarantee a bad update automatically reverts to the last known-good version without needing an engineer on site.\r
\r
> Great field software becomes invisible under pressure: instant on every click, unshaken when the network drops.\r
\r
## Takeaway\r
\r
For factories, branch retail, and edge AI deployments, engineer local reads and writes first—making the cloud a central sync and analytics hub rather than a single point of failure.\r
`,px='---\nslug: improving-arabic-in-global-open-source\nstatus: published\npublishDate: "2026-12-15"\ncategory: engineering\nfeatured: false\ncover: "/assets/articles/cover-opensource-docs.jpg"\nsourceNote_ar: "توثيق تجربة مساهمة هندسية حقيقية في مكتبة pypdf العالمية (PR #4686) وحزم عربية مفتوحة المصدر"\nsourceNote_en: "Documenting a real upstream engineering contribution to py-pdf/pypdf (#4686) and open-source Arabic tooling"\ntitle_ar: "توطين التكنولوجيا من الجذور: ليه لازم نشارك في تطوير الأدوات العالمية لدعم العربية؟"\ntitle_en: "Localizing Technology at the Roots: Why Arabic Engineers Must Contribute Upstream"\nexcerpt_ar: "قصة إصلاح فك تشفير الرموز العربية /afii في مكتبة pypdf العالمية وفق معيار ISO/IEC 10036، ولماذا يختصر المصدر المفتوح سنوات على كل مطوري المنطقة."\nexcerpt_en: "Inside fixing ISO/IEC 10036 Arabic /afii glyph decoding in py-pdf/pypdf (#4686) and why upstream open-source work elevates the entire Arabic ecosystem."\nreadTime_ar: "7 دقائق قراءة"\nreadTime_en: "7 min read"\nrelatedUrl: "https://github.com/py-pdf/pypdf/pull/4686"\nrelatedLabel: "py-pdf/pypdf#4686"\n---\nكتير من المطورين والشركات في العالم العربي بيشتكوا يومياً إن الأدوات العالمية بتبوّظ النصوص العربية: ملفات PDF بتطلع حروفها متقطعة ومقلوبة، ومستندات Word بيتلخبط فيها اتجاه الـ RTL، ونماذج الذكاء الاصطناعي بتغلط في الأرقام العربية. لكن السؤال الصعب: **بدل ما نشتكي أو نكتب ترقيعات مؤقتة جوه كل مشروع لوحده، ليه ما نصلّحش المشكلة في الجذر داخل المكتبات العالمية المفتوحة المصدر نفسها؟**\n\nمؤخراً فتحت مساهمة هندسية مباشرة (`PR #4686`) في مكتبة **`pypdf`** العالمية (أشهر مكتبة Python لقراءة ملفات PDF، عليها ملايين التحميلات شهرياً وأكثر من 10 آلاف نجمة على GitHub) لحل مشكلة مفتوحة بقالها سنين (Issue `#1381`) خاصة بالملفات العربية القديمة.\n\n[diagram:arabic-pdf-pipeline]\n\n## إيه كانت المشكلة الحقيقية في ملفات PDF العربية القديمة؟\n\nكتير من الوثائق الرسمية، والكتب المطبوعة، وتقارير الجامعات والهيئات العربية المصدّرة بخطوط TrueType/Type1 قديمة ما بيكونش فيها جدول `/ToUnicode CMap`. لما أي برنامج بيحاول يقرأها، بيلاقي أسماء رموز (Glyph Names) طبقاً لمعيار **ISO/IEC 10036 (AFII)** من النطاق `/afii62753` لحد `/afii62841` — ولأن قائمة Adobe الافتراضية (`glyphlist.txt`) ما بتغطيش النطاق ده، كانت النتيجة نص مشوه مليان أسماء `/afii62764/afii62824/...` بدل الكلام العربي!\n\n## كيف اشتغلنا على الإصلاح الهندسي المنهجي؟\n\nفي المساهمة المفتوحة المصدر مع مراجعي المكتبة العالميين، ما ينفعش تخمّن حرف واحد. مشينا بخطوات علمية دقيقة:\n\n- **بناء خريطة كاملة متصلة من 89 رمزاً:** ربطنا كل رمز في النطاق `/afii62753`–`/afii62841` بقيمته الدقيقة في Unicode Arabic Presentation Forms-B (`U+FE82`–`U+FEFC`) استناداً للمصدر المعياري الرسمي **سجل ISO/IEC 10036 (`10036ra.org`)**.\n- **مراجعة دقيقة لأدق الحالات الخلافية:** أثناء المراجعة التقنية مع مجتمع `pypdf` (`@Master-Norna` و `@stefan6419846`)، راجعنا الرمز `/afii62814` الذي كان فيه تكرار خاطئ في بعض قوائم IBM القديمة، وتم حسمه وتصحيحه بدقة إلى `U+FEDB` (حرف الكاف في بداية الكلمة `kafinitialarabic`) لتكتمل القائمة الـ 89 بلا أي فجوة.\n- **اختبار حقيقي على ملف عربي واقعي (`02voc.pdf`):** بدل الاكتفاء باختبارات نظرية، تحققنا من استخراج النص العربي الفعلي في الصفحة الثانية (الشكل 2.2) بحيث اختفت كل رموز `/afii` وخرجت الجملة العربية كاملة ومقروءة.\n\n## ليه المساهمة في المصدر المفتوح استثمار استراتيجي لينا كعرب؟\n\n| الفائدة | أثر الترقيعة الخاصة (Private Patch) | أثر الإصلاح في المصدر المفتوح (Upstream PR) |\n|---|---|---|\n| عدد المستفيدين | مشروع واحد فقط داخل شركتك | ملايين المطورين والشركات والجامعات العربية |\n| الصيانة المستقبلية | تنكسر مع كل تحديث للمكتبة | تُصان وتُختبر تلقائياً في CI المكتبة للأبد |\n| السمعة الهندسية | غير مرئية للسوق العالمي | دليل موثق ومراجع عالمياً على الكفاءة الهندسية |\n| دعم الذكاء الاصطناعي | يظل الـ RAG العربي ضعيفاً عالمياً | تتحسن دقة أدوات الـ RAG العربية في كل مكان |\n\n> توطين التكنولوجيا الحقيقي يبدأ حين ينتقل المهندس العربي من مقعد المستهلك الشاكي إلى مقعد المساهم الذي يضبط المعايير العالمية بيده.\n\n## الخطوة القادمة للمطورين والشركات العربية\n\nلو واجهت مشكلة متكررة مع اللغة العربية في أي أداة مفتوحة المصدر (PDF، OCR، DOCX، أو فهرسة)، وثّقها بملف اختبار صغير واضح وافتح Pull Request نظيف. نفس المبدأ ده هو اللي بنينا عليه أدواتنا المفتوحة المنشورة على PyPI و npm مثل `arabic-pdf-rag` و `arabic-docx-healer` و `ai-io-guard` و `mena-domain-primitives`.\n\n---EN---\n\nDevelopers and organizations across the Arab world complain daily that global software mishandles Arabic: PDF extractors output broken reversed characters, Word processors scramble RTL layouts, and AI pipelines misread Arabic numbers. Instead of writing isolated private workarounds in every project, **fixing the root defect upstream inside global open-source libraries upgrades the entire Arabic ecosystem at once.**\n\nI recently submitted an upstream engineering fix (`PR #4686`) to **`pypdf`** (Python\'s most widely deployed PDF library, with millions of monthly downloads and 10k+ GitHub stars) to resolve a long-standing Arabic extraction defect (`Issue #1381`).\n\n[diagram:arabic-pdf-pipeline]\n\n## What Actually Broke Legacy Arabic PDFs?\n\nMany official Arabic reports, academic papers, and archived documents built with legacy TrueType/Type1 fonts omit a `/ToUnicode` CMap. Instead, they store **ISO/IEC 10036 (AFII)** glyph names across `/afii62753`–`/afii62841`. Because Adobe\'s standard `glyphlist.txt` omits those Arabic positional forms, extractors dumped raw `/afii62764/afii62824` strings instead of readable Arabic.\n\n## Inside the Upstream Verification Process\n\nUpstream maintainers rightly demand rigor—zero guesswork:\n\n- **Complete 89-entry contiguous table:** Mapped `/afii62753`–`/afii62841` to Unicode Arabic Presentation Forms-B (`U+FE82`–`U+FEFC`) directly against the authoritative **ISO/IEC 10036 Registry (`10036ra.org`)**.\n- **Collaborative peer review:** Working with `pypdf` reviewers (`@stefan6419846` and `@Master-Norna`), we resolved an upstream duplicate artifact on `/afii62814` (confirming `U+FEDB`, `ARABIC LETTER KAF INITIAL FORM`) and tightened docstring citations.\n- **Real-world regression test (`02voc.pdf`):** Verified on an authentic multi-page Arabic PDF from issue `#1381` that zero raw `/afii` tokens remain and the full Arabic figure caption extracts cleanly.\n\n## Private Workaround vs. Upstream Open-Source Fix\n\n| Impact Dimension | Private Local Patch | Upstream Open-Source PR |\n|---|---|---|\n| Reach | One company\'s codebase | Millions of developers, universities & pipelines |\n| Maintenance | Breaks on every library upgrade | Maintained & tested permanently in upstream CI |\n| Engineering Credibility | Invisible externally | Peer-reviewed public proof of mastery |\n| Arabic AI Ecosystem | Arabic RAG stays fragile | Improves Arabic RAG quality globally |\n\n> Real technology localization begins when regional engineers move from complaining consumers to upstream contributors shaping global standards.\n\n## Moving Forward\n\nThat exact philosophy drives our published open-source tools on PyPI and npm (`arabic-pdf-rag`, `arabic-docx-healer`, `ai-io-guard`, and `mena-domain-primitives`)—solving real Arabic and MENA production problems cleanly at the foundation.\n',yx=`---\r
slug: ai-unit-economics-local-vs-cloud-tco\r
status: published\r
publishDate: 2026-12-25\r
category: enterprise-ai\r
featured: false\r
title_ar: حساب التكلفة الحقيقية: إمتى الذكاء الاصطناعي المحلي أوفر من السحابة؟\r
title_en: AI Unit Economics: When Local Infrastructure Beats Cloud APIs\r
excerpt_ar: مقارنة عملية بلغة الأرقام والإدارة بين تكلفة اشتراكات الـ API السحابية المتصاعدة وبين الاستثمار في خادم ذكاء اصطناعي محلي داخل الشركة.\r
excerpt_en: A practical executive comparison between scaling cloud token bills and investing in dedicated local AI infrastructure.\r
readTime_ar: 5 دقائق قراءة\r
readTime_en: 5 min read\r
relatedUrl: https://nisronix.com\r
relatedLabel: Nisronix Systems\r
cover: "/assets/articles/cover-sovereign-ai.jpg"\r
---\r
\r
\r
[diagram:local-vs-cloud-tco]\r
\r
## الفاتورة اللي بتكبر فجأة\r
\r
في بداية أي مشروع ذكاء اصطناعي، استخدام API سحابي بيكون أسهل وأرخص خيار للتجربة. لكن أول ما المشروع ينجح ويدخل عليه 100 أو 500 موظف يومياً مع آلاف المستندات والمكالمات، الفاتورة الشهرية بتبدأ تقفز بشكل غير متوقع.\r
\r
## إمتى يكون التشغيل المحلي أذكى مالياً؟\r
\r
من واقع حسابات التكلفة الكلية للملكية (TCO) في مشاريعنا:\r
- لو استخدامك تجريبي أو متقطع لعدد محدود من المستخدمين، السحابة أرخص وأسرع للبداية.\r
- لو عندك تشغيل يومي كثيف، أو مستندات حساسة، أو صوتيات ومحادثات مستمرة، خادم محلي واحد بيغطي تكلفته خلال شهور قليلة وبعدها بتشتغل بتكلفة تشغيل شبه ثابتة.\r
\r
## القاعدة الذهبية للمدير المالي والتقني\r
\r
ابدأ صح بقياس حجم الاستخدام الحقيقي لمدة 30 يوم، وبعدها قرر هل تمشي سحابي، ولا محلي بالكامل، ولا نموذج هجين يجمع بين الاتنين بأقل تكلفة وأعلى أمان.\r
\r
---EN---\r
\r
\r
[diagram:local-vs-cloud-tco]\r
\r
## The Bill That Grows Overnight\r
\r
Cloud APIs are the fastest and cheapest way to launch a pilot. Yet the moment a system scales to hundreds of daily users and thousands of documents, variable token costs compound quickly.\r
\r
## When Local Infrastructure Wins Financially\r
\r
Based on real enterprise TCO modeling:\r
- For light or experimental usage, cloud APIs stay cheaper.\r
- For high-volume daily document intelligence, voice agents, or regulated workloads, a dedicated local server reaches break-even in months and then runs at predictable fixed cost.\r
\r
## The Executive Rule of Thumb\r
\r
Measure 30 days of real usage first, then choose intentionally between cloud, local-only, or hybrid routing.\r
`,vx=`---\r
slug: spec-driven-development-with-ai\r
status: published\r
publishDate: 2026-12-28\r
category: fde\r
featured: false\r
title_ar: ليه كتابة المواصفات الأول بتنقذ مشاريع الذكاء الاصطناعي من الفوضى؟\r
title_en: Why Spec-Driven Development Saves AI Projects from Chaos\r
excerpt_ar: خلاصة تجربة عملية مع التطوير السريع بالذكاء الاصطناعي: السرعة بدون مواصفات واضحة بتنتج فوضى أسرع، مش منتج أنجح.\r
excerpt_en: Practical lessons from AI-accelerated engineering: speed without clear specifications only ships chaos faster.\r
readTime_ar: 4 دقائق قراءة\r
readTime_en: 4 min read\r
cover: "/assets/articles/cover-fde-engineering.jpg"\r
---\r
\r
\r
[diagram:fde-vs-traditional]\r
\r
## فخ السرعة الوهمية\r
\r
أدوات البرمجة بالذكاء الاصطناعي خلّت كتابة آلاف السطور من الكود تاخد دقايق. المشكلة إن كثير من الفرق بتندفع للتنفيذ قبل ما تتفق على إيه المطلوب بالظبط، والنتيجة بتكون مشروع مليان أخطاء خفية ومحتاج يتعاد من الأول.\r
\r
## الحل: المواصفات قبل الكود\r
\r
قبل ما تكتب سطر واحد في أي مشروع مهم، خصص وقت قصير تكتب فيه ورقة مواصفات واضحة من صفحة أو صفحتين بتجاوب على 4 أسئلة:\r
- إيه المشكلة المحددة اللي بنحلها ومين المستخدم الفعلي؟\r
- إيه البيانات الحقيقية المتاحة وإيه اللي لسه ناقص؟\r
- إيه الحدود الأمنية وحالات الخطأ اللي لازم النظام يقف عندها بأمان؟\r
- إزاي هنختبر النظام فعلياً علشان نعرف إنه خلص؟\r
\r
## النتيجة\r
\r
ساعة واحدة في كتابة مواصفات دقيقة بتوفّر أسابيع من الترقيع وإعادة البناء.\r
\r
---EN---\r
\r
\r
[diagram:fde-vs-traditional]\r
\r
## The Trap of False Speed\r
\r
AI coding tools can generate thousands of lines in minutes. Without clear agreement on what is being built, that speed simply multiplies architectural drift and rework.\r
\r
## The Discipline: Specs Before Code\r
\r
Before writing code on any serious system, write a short, crisp specification answering four questions:\r
- What exact operational problem are we solving, and for whom?\r
- What real data exists today, and what is missing?\r
- What security boundaries and failure modes must fail closed?\r
- How will we verify completion objectively?\r
\r
## The Result\r
\r
One focused hour on clear specifications routinely saves weeks of costly rework.\r
`,bx=`---\r
slug: digital-twins-and-smart-factories-in-mena\r
status: published\r
publishDate: 2027-01-01\r
category: enterprise-ai\r
featured: false\r
title_ar: المصانع الذكية والتوائم الرقمية: فرصة الصناعة في مصر والخليج\r
title_en: Smart Factories and Digital Twins: The Industrial Opportunity in Egypt and the GCC\r
excerpt_ar: كيف تحوّل الرؤية الحاسوبية، وإنترنت الأشياء الصناعي، والصيانة التنبؤية خطوط الإنتاج التقليدية لمصانع أكثر كفاءة وأقل أعطالاً.\r
excerpt_en: How computer vision inspection, industrial IoT, and predictive maintenance help traditional factories cut downtime and boost yield.\r
readTime_ar: 5 دقائق قراءة\r
readTime_en: 5 min read\r
cover: "/assets/articles/cover-fde-engineering.jpg"\r
---\r
\r
\r
[diagram:no-api-erp-bridge]\r
\r
## الصناعة هي العمود الفقري\r
\r
التحول الرقمي في الصناعة مش رفاهية، ده فرق مباشر في هامش الربح والقدرة على التصدير. ساعة توقف واحدة غير مخطط لها في خط إنتاج ممكن تكلّف المصنع مئات الآلاف.\r
\r
## ثلاث تقنيات جاهزة للتطبيق اليوم في مصانعنا\r
\r
- **الفحص البصري الآلي (Computer Vision):** كاميرات ذكية على خط الإنتاج بتكتشف العيوب التصنيعية بدقة عالية وبسرعة تفوق العين المجردة.\r
- **الصيانة التنبؤية:** قراءة بيانات الحرارة والاهتزاز والتيار من الماكينات للتنبيه قبل حدوث العطل بأيام مش بعد ما الخط يقف.\r
- **التسعير وربط خطوط الإنتاج بالمبيعات:** ربط قدرات المصنع الحقيقية وتكلفة الخامات مباشرة بفرق المبيعات علشان عرض السعر يطلع بدقة وفي دقايق.\r
\r
## فرصة المنطقة العربية\r
\r
المصانع اللي تبدأ تدريجياً بتطبيق هذه الأدوات على خط واحد وتقيس العائد الحقيقي، هي اللي هتتصدر التصدير والمنافسة في السنوات الجاية.\r
\r
---EN---\r
\r
\r
[diagram:no-api-erp-bridge]\r
\r
## Industry Is the Backbone\r
\r
Industrial digital transformation is not luxury tech; it directly drives margins and export competitiveness. A single unplanned production line halt can cost a factory dearly.\r
\r
## Three Technologies Ready Today\r
\r
- **Automated Visual Inspection:** Edge cameras detecting defects at line speed.\r
- **Predictive Maintenance:** Monitoring vibration, heat, and current telemetry to catch failures days before breakdown.\r
- **Connected Quoting & Operations:** Linking real factory capacity and material costs directly to sales quoting.\r
\r
## The Regional Opportunity\r
\r
Factories that start practically on one line, measure real ROI, and scale methodically will lead regional exports over the next decade.\r
`,xx=`---\r
slug: mechatronics-mindset-in-modern-software\r
status: published\r
publishDate: 2027-01-04\r
category: youth\r
featured: false\r
title_ar: إزاي عقلية مهندس الميكاترونكس بتخليك تبني برمجيات أمتن وأكثر انضباطاً؟\r
title_en: How a Mechatronics Mindset Makes You a Stronger Software and AI Engineer\r
excerpt_ar: ليه دراسة الأنظمة المتكاملة ودوائر التحكم المادية بتمنح المهندس ميزة حقيقية في تصميم أنظمة الذكاء الاصطناعي والبرمجيات الإنتاجية.\r
excerpt_en: Why training in integrated physical control systems gives engineers a real edge when architecting production AI software.\r
readTime_ar: 4 دقائق قراءة\r
readTime_en: 4 min read\r
cover: "/assets/articles/cover-youth-education.jpg"\r
---\r
\r
\r
[diagram:university-to-industry-bridge]\r
\r
## البرمجيات والعتاد مش عالمين منفصلين\r
\r
كثير من الناس بتسأل: إيه علاقة هندسة الميكاترونكس ببناء البرمجيات وأنظمة الذكاء الاصطناعي؟ الحقيقة إن الميكاترونكس في جوهرها هي **هندسة الأنظمة المتكاملة**: إزاي تركّب ميكانيكا وكهرباء وتحكم وبرمجة في منظومة واحدة تشتغل بتناغم.\r
\r
## ثلاث عادات هندسية بتفرق في السوفتوير\r
\r
1. **مبدأ الإغلاق الآمن (Fail-Closed):** في الماكينات، لو حساس فصل الماكينة بتقف بأمان ما بتخمنش. نفس القاعدة لما تطبقها في الذكاء الاصطناعي بتمنع الكوارث الأمنية.\r
2. **التفكير في النظام كله:** مش بتبص لسطر الكود لوحده، بتبص للتدفق الكامل من المستخدم للواجهة للخادم لقاعدة البيانات للتكلفة.\r
3. **الاختبار في العالم الحقيقي:** النموذج اللي بينجح في المعمل لازم يثبت نفسه في الميدان تحت ضغط فعلي.\r
\r
## نصيحة لطلبة الهندسة\r
\r
ما تعتبرش خلفيتك الهندسية عائق لو دخلت مجال البرمجيات والذكاء الاصطناعي؛ بالعكس، دي ميزة نادرة بتخليك تشوف الصورة الكاملة اللي غيرك ما بياخدش باله منها.\r
\r
---EN---\r
\r
\r
[diagram:university-to-industry-bridge]\r
\r
## Hardware and Software Share One Discipline\r
\r
People often ask how Mechatronics connects to software and AI engineering. At its core, Mechatronics is systems integration: orchestrating mechanics, electronics, control theory, and software into one reliable whole.\r
\r
## Three Engineering Habits That Transfer Directly\r
\r
1. **Fail-Closed Discipline:** In physical machines, a failed sensor triggers a safe stop rather than a guess. Applying that habit to AI prevents data leaks.\r
2. **End-to-End Systems Thinking:** Seeing the entire flow from user to interface, server, database, and cost.\r
3. **Field Validation:** A model that passes on a bench must still prove itself under real operational conditions.\r
\r
## A Note to Engineering Students\r
\r
Your physical engineering background is never a detour in software or AI. It is a rare advantage that helps you see the whole system clearly.\r
`,_x=`---\r
slug: why-rag-fails-on-arabic-documents\r
status: published\r
publishDate: "2026-12-21"\r
category: enterprise-ai\r
featured: true\r
cover: "/assets/articles/cover-arabic-rag.jpg"\r
sourceNote_ar: "مقتطف معمّق من الباب الثالث في موسوعة مهندس الذكاء الاصطناعي الميداني (استيعاب العربية وخوارزمية RRF رباعية الطبقات)"\r
sourceNote_en: "Deep excerpt from Part III of the FDE Enterprise AI Encyclopedia (Arabic Ingestion, Contextual Headers & Hybrid RRF)"\r
title_ar: "ليه أنظمة البحث الذكي (RAG) بتفشل مع المستندات العربية، وإزاي بنحل المشكلة؟"\r
title_en: "Why RAG Systems Fail on Arabic Documents and How to Fix Them"\r
excerpt_ar: "تشريح هندسي لأسباب فشل أنظمة الـ RAG في العقود واللوائح العربية: تطبيع اليونيكود، التقطيع البنيوي، حقن الترويسات، والبحث الهجين بخوارزمية RRF."\r
excerpt_en: "An engineering deep-dive into Arabic RAG failures—Unicode normalization, contextual header injection, Hybrid RRF (k=60), and pre-injection ACL security."\r
readTime_ar: "8 دقائق قراءة"\r
readTime_en: "8 min read"\r
relatedUrl: "https://github.com/m0shaban/arabic-pdf-rag"\r
relatedLabel: "arabic-pdf-rag"\r
---\r
كتير من الشركات والبنوك والجهات في مصر والخليج بتجرب تبني نظام بحث ذكي (RAG) على عقودها ولوائحها العربية، وبعد أسابيع من الشغل بتتفاجئ إن النظام بيجاوب إجابات ناقصة أو بيخترع أرقاماً وبنوداً مش موجودة في الملفات.\r
\r
الخطأ الشائع إن الإدارة بتلوم نموذج الذكاء الاصطناعي نفسه وتجري تدفع اشتراكاً أغلى، مع إن **أكثر من 80% من أخطاء الـ RAG العربي بتحصل قبل ما النص يوصل للنموذج اللغوي أصلاً**: في مراحل الاستخراج، والتطبيع اللغوي، والتقطيع، والاسترجاع الهجين.\r
\r
[diagram:arabic-pdf-pipeline]\r
\r
## 1. أين ينكسر النص العربي قبل الفهرسة؟\r
\r
في الباب الثالث من *موسوعة مهندس الذكاء الاصطناعي الميداني*، نرصد أربع نقاط فشل متكررة في كل مشروع عربي تقريباً:\r
\r
### أ. تشويه خطوط PDF القديمة ورموز \`/afii\`\r
ملفات PDF المصدّرة من أنظمة محاسبة أو أرشيفات قديمة غالباً بتفتقد جدول \`/ToUnicode\` أو بتحفظ الحروف بالترتيب البصري المقلوب (Visual Order) بدل الترتيب المنطقي (Logical RTL)، فبتتحول كلمة «الإدارة» إلى حروف متقطعة معكوسة لا يستطيع محرك البحث العثور عليها.\r
\r
### ب. فوضى اليونيكود في الكتابة العربية اليومية\r
الموظف الواحد قد يكتب في نفس المستند «الإداره»، «الادارة»، «الإدارة»، وأحياناً بالتشكيل أو الكشيدة (\`ـــــ\`) أو بأرقام هندية (\`٢٠٢٦\`) مقابل عربية (\`2026\`). بدون **طبقة تطبيع عربية ذكية (Arabic Normalization)** في فهرس البحث (مع الحفاظ على النص الأصلي للعرض)، تضيع نصف النتائج المطابقة.\r
\r
### ج. التقطيع الأعمى وحقن الترويسات السياقية (Contextual Header Injection)\r
لو قطّعت عقداً من 60 صفحة كل 500 حرف عشوائياً، هتلاقي فقرة بتقول «تُطبق غرامة 5% عند التأخير» مفصولة تماماً عن عنوان الباب («الباب الرابع: توريد الخامات — عقد رقم 2025/14»). الحل هو **التقطيع البنيوي + حقن الترويسة السياقية** في رأس كل قطعة حتى يعرف محرك البحث بالضبط لأي عقد وأي بند تنتمي هذه الفقرة.\r
\r
### د. الاعتماد على بحث المتجهات وحده (Vector-Only Trap)\r
البحث بالمتجهات (Dense Vectors) ممتاز في فهم المعنى، لكنه ضعيف جداً أمام أرقام القرارات الدقيقة، وأكواد الأصناف، وأرقام المواد القانونية. عشان كده بنستخدم **البحث الهجين المدمج بخوارزمية Reciprocal Rank Fusion (RRF)** بثابت التنعيم المعتمد \`k = 60\` لجمع دقة البحث المعجمي (BM25) مع عمق البحث الدلالي، ثم إعادة الترتيب بـ Reranker متعدد اللغات.\r
\r
## 2. مقارنة بين النهج الافتراضي والنهج الهندسي الصحيح\r
\r
| المرحلة | النهج الافتراضي الشائع | النهج الهندسي للمستندات العربية (FDE) |\r
|---|---|---|\r
| استخراج النص | قارئ PDF عام بدون معالجة BiDi | فك رموز \`/afii\` وإعادة ترتيب RTL والحفاظ على الجداول |\r
| المعالجة اللغوية | بدون تطبيع أو بتجذير جاف يشوّه المعنى | تطبيع الألف والياء والأرقام في الفهرس مع حفظ النص الأصلي |\r
| التقطيع (Chunking) | تقطيع عشوائي كل 500 حرف | تقطيع يحترم المواد والجداول + حقن الترويسة السياقية |\r
| الاسترجاع | بحث متجهات فقط (Vector-only) | بحث هجين (Arabic BM25 + Dense Vectors + RRF \`k=60\` + Reranker) |\r
| الصلاحيات والأمان | تصفية بعد استرجاع النتائج (ثغرة خطيرة) | تصفية إلزامية بـ ACL/RBAC داخل الاستعلام قبل الحقن |\r
\r
## 3. مقياس ثالوث الجودة (RAG Triad) قبل الإطلاق\r
\r
قبل ما تعلن إن نظام البحث جاهز للاستخدام في الشركة، اختبره على 50 سؤالاً حقيقياً من موظفيك وفق ثلاث معايير قياسية (من الباب العاشر):\r
- **ملاءمة السياق (Context Relevance):** هل القطع المسترجعة تحتوي فعلاً على المعلومة المطلوبة؟\r
- **الأمانة ونفي الهلوسة (Faithfulness / Groundedness):** هل كل جملة في الإجابة مسندة لرقم صفحة وبند موجود فعلاً في السياق المسترجع؟\r
- **ملاءمة الإجابة (Answer Relevancy):** هل أجاب النظام مباشرة وبوضوح على سؤال الموظف؟\r
\r
> جودة الإجابة في أنظمة المؤسسات لا تبدأ باختيار أكبر نموذج لغوي، بل بنظافة كل سطر عربي يدخل الفهرس وبانضباط طبقة الاسترجاع.\r
\r
## الخلاصة العملية\r
\r
قبل ما تصرف ميزانية إضافية على تغيير النموذج اللغوي، افتح النص الخام اللي بيستخرجه نظامك من 10 ملفات عربية حقيقية. لو النص الخام مقلوب أو الجداول مكسورة، فإصلاح طبقة الاستخراج والبحث الهجين هيرفع دقة نظامك فوراً بأكثر من الضعف.\r
\r
---EN---\r
\r
Enterprises, banks, and agencies across Egypt and the GCC frequently build RAG systems over Arabic contracts and policies—only to see missed clauses and invented figures in production.\r
\r
Teams often respond by upgrading to a more expensive LLM, yet **over 80% of Arabic RAG failures occur before a single token reaches the model**: during extraction, Unicode normalization, chunking, and retrieval.\r
\r
[diagram:arabic-pdf-pipeline]\r
\r
## 1. Four Points Where Arabic Pipelines Break\r
\r
Part III of the *FDE Enterprise AI Encyclopedia* isolates four recurring failure modes across Arabic enterprise deployments:\r
\r
### A. Legacy PDF Glyphs & Visual RTL Ordering\r
Older Arabic PDFs and ERP exports frequently omit \`/ToUnicode\` CMaps or store glyphs in reversed visual order, turning readable contracts into unusable \`/afii\` strings or backwards words.\r
\r
### B. Arabic Orthographic & Numeral Variance\r
Real corporate archives mix Alef forms, Teh Marbuta/Heh endings, optional diacritics, Tatweel stretches, and Eastern/Western numerals (\`٢٠٢٦\` vs \`2026\`). Dedicated search-index normalization (while keeping raw display text intact) dramatically boosts recall.\r
\r
### C. Blind Chunking vs. Contextual Header Injection\r
Splitting a 60-page contract every 500 characters detaches penalty clauses from their governing contract number and section header. Structure-aware chunking with **Contextual Header Injection** prepends document/section lineage to every chunk so retrieval stays grounded.\r
\r
### D. The Vector-Only Retrieval Trap\r
Pure dense vector search captures meaning but routinely misses exact regulation numbers, SKU codes, and legal article IDs. **Hybrid Search fused via Reciprocal Rank Fusion (\`RRF\`, \`k = 60\`)** combines lexical BM25 precision with semantic vectors and a multilingual reranker.\r
\r
## 2. Default Generic RAG vs. Arabic-First Engineering\r
\r
| Stage | Generic Default RAG | Arabic-First Enterprise Pipeline (FDE) |\r
|---|---|---|\r
| Extraction | Generic parser without BiDi repair | ISO/IEC 10036 \`/afii\` decode, RTL shaping, table preservation |\r
| Normalization | None or destructive stemming | Dual-track normalization for search + raw text for citation |\r
| Chunking | Fixed 500-char windows | Clause/table-aware chunks + Contextual Header Injection |\r
| Retrieval | Vector similarity only | Arabic BM25 + Dense Vectors + RRF (\`k=60\`) + Reranker |\r
| Access Control | Post-retrieval filtering (leak risk) | Pre-injection ACL/RBAC enforced inside the database query |\r
\r
## 3. Verifying With the RAG Triad Before Go-Live\r
\r
Benchmark against 50 authentic employee questions across three metrics: **Context Relevance**, **Faithfulness / Groundedness** (mandatory page/clause citation), and **Answer Relevancy**.\r
\r
> Enterprise RAG accuracy does not start with a bigger LLM; it starts with clean Arabic text entering a hybrid, permission-scoped index.\r
`,Sx=`---\r
slug: mcp-protocol-and-rbac-in-enterprise-ai\r
status: published\r
publishDate: "2026-12-20"\r
category: fde\r
featured: true\r
cover: "/assets/articles/cover-mcp-rbac.jpg"\r
sourceNote_ar: "مقتطف أمني ومعماري من البابين الرابع والتاسع في موسوعة مهندس الذكاء الاصطناعي الميداني (عقود أدوات MCP ودفاعات OWASP LLM)"\r
sourceNote_en: "Security & architecture excerpt from Parts IV & IX of the FDE Enterprise AI Encyclopedia (MCP Tool Boundaries & OWASP LLM Defenses)"\r
title_ar: "بروتوكول MCP وإدارة الصلاحيات (RBAC): إزاي نربط الذكاء الاصطناعي ببيانات الشركة بأمان؟"\r
title_en: "MCP and Enterprise RBAC: Connecting AI to Company Data Without Risk"\r
excerpt_ar: "الدليل العملي لتأمين وكلاء الذكاء الاصطناعي في المؤسسات: عزل أدوات MCP، وفرض صلاحيات RBAC الحتمية، وسد ثغرة اختلاط الأوامر بالبيانات."\r
excerpt_en: "A practical enterprise security blueprint for MCP agents: deterministic RBAC, Control-Data Collapse defense, sandboxed tool contracts, and tamper-evident audit logs."\r
readTime_ar: "8 دقائق قراءة"\r
readTime_en: "8 min read"\r
relatedUrl: "https://github.com/m0shaban/ai-io-guard"\r
relatedLabel: "ai-io-guard"\r
---\r
لما شركة تقرر توصل مساعد ذكاء اصطناعي بقواعد بياناتها الداخلية وأنظمة المبيعات والموارد البشرية، بيظهر فوراً أخطر سؤال أمني في المشروع كله: **إزاي نضمن إن موظف المبيعات ما يقدرش يسأل المساعد عن مرتبات الإدارة العليا، أو إن ملف PDF خارجي ما يخدعش الوكيل ويخليه يسرّب بيانات العملاء؟**\r
\r
كتير من النماذج التجريبية بتتبني بحساب خدمة «مدير عام» واحد للذكاء الاصطناعي يقرأ كل الجداول، وبيعتمدوا على سطر مكتوب في الـ System Prompt بيقول «من فضلك لا تعرض بيانات سرية». في عالم أمن المعلومات، ده مش أمان؛ دي ثغرة مفتوحة.\r
\r
[diagram:mcp-rbac-guard]\r
\r
## 1. فيزياء الخطر: قانون اختلاط الأوامر بالبيانات (Control-Data Collapse)\r
\r
في الباب التاسع من *موسوعة FDE*، بنوضح إن الخطر الجوهري في النماذج اللغوية إنها ما بتفرقش بنيوياً بين «التعليمات الرسمية» و«البيانات القادمة من الخارج»؛ الكل بيدخل كسلسلة توكنز واحدة. لذلك، أي محاولة لتأمين البيانات عن طريق «إقناع النموذج بالكلام» مصيرها الفشل أمام هجمات حقن الأوامر المباشرة وغير المباشرة (OWASP LLM01).\r
\r
## 2. كيف يعمل بروتوكول MCP بأمان داخل المؤسسات؟\r
\r
بروتوكول **MCP (Model Context Protocol)** أعطانا معياراً هندسياً ممتازاً لتعريف الأدوات والموارد اللي يقدر الذكاء الاصطناعي يناديها بطريقة منظمة بدل الكود العشوائي. لكن عشان يكون MCP صالحاً للإنتاج في بنك أو شركة كبرى، لازم تحيطه **أربع بوابات حتمية في الكود نفسه**:\r
\r
### أ. تمرير هوية المستخدم وصلاحياته (Scoped Least-Privilege RBAC)\r
ممنوع استخدام مفتاح Admin موحد للأدوات. كل استدعاء لأداة MCP لازم يحمل رمز هوية المستخدم الحقيقي (JWT / Session Scope)، وتقوم قاعدة البيانات نفسها بفرض سياسة الصفوف (Row-Level Security / ACL) بحيث لا تعود للنموذج من الأساس أي معلومة لا يملك الموظف صلاحية رؤيتها.\r
\r
### ب. فصل أدوات القراءة عن أدوات التعديل (Read vs. Write Split)\r
أدوات الاستعلام (\`get_invoice\`, \`search_catalog\`) يمكن تشغيلها تلقائياً ضمن صلاحية الموظف، بينما أي أداة تغيّر حالة أو ترسل أموالاً أو بريدًا خارجياً (\`approve_payment\`, \`update_ledger\`) تبقى محظورة افتراضياً وتمر عبر بوابة **موافقة بشرية صريحة (Human-in-the-Loop)**.\r
\r
### ج. عزل التنفيذ وحماية المدخلات والمخرجات (\`ai-io-guard\`)\r
- فحص المدخلات ضد أنماط حقن الأوامر ومحارف اليونيكود الخفية قبل وصولها للوكيل.\r
- تشغيل أي أدوات تعالج ملفات أو أكواد داخل حاويات معزولة (Sandboxed Containers) بحدود ذاكرة ووقت صارمة وبلا وصول غير مصرح للشبكة.\r
- تنقيح المخرجات (PII Redaction) تلقائياً لمنع تسريب الأرقام القومية أو مفاتيح الـ API في الردود أو ملفات الـ Logs.\r
\r
### د. سجل تدقيق مشفر غير قابل للتعديل (Tamper-Evident Audit Chain)\r
كل استدعاء أداة يُسجَّل بالهوية، والوقت، والمدخلات، والنتيجة في سلسلة تدقيق محمية بتجزئة تراكمية (HMAC-SHA256) تمكّن فريق الأمن من مراجعة أي حادثة بدقة تامة.\r
\r
## 3. مقارنة بين الربط العشوائي والربط المحكوم بـ MCP + RBAC\r
\r
| المعيار الأمني | ربط مباشر بحساب Admin + Prompt | ربط محكوم بـ MCP + RBAC + Guardrails |\r
|---|---|---|\r
| عزل البيانات بين الأقسام | يعتمد على «أدب النموذج» فقط | مفروض حتمياً في قاعدة البيانات (RLS/ACL) |\r
| مقاومة حقن الأوامر | ضعيفة جداً | وسوم حدودية + فحص مدخلات + أدوات مقيدة |\r
| عمليات الكتابة والتعديل | مخاطرة تنفيذ قرارات غير مقصودة | فصل كامل وموافقة بشرية إلزامية (HITL) |\r
| الامتثال والتدقيق | صعب تتبع من سأل عن ماذا | سجل تدقيق مشفر لكل مستخدم ولكل أداة |\r
\r
> القاعدة الذهبية في أنظمة المؤسسات: الذكاء الاصطناعي لا يُعطى أبداً صلاحية واحدة أعلى من الموظف الذي يجلس أمام الشاشة.\r
\r
## الخلاصة\r
\r
بروتوكول MCP يختصر شهوراً من كود الربط المكرر، وعندما ندمجه مع RBAC حتمي وحاويات معزولة وبوابة \`ai-io-guard\` نحصل على وكيل مؤسسي سريع ومفيد ومعتمد من إدارات أمن المعلومات.\r
\r
---EN---\r
\r
When an enterprise wires an AI assistant to internal databases, CRM, and HR systems, one non-negotiable security question dominates: **how do you guarantee a sales rep cannot query executive payroll, and that an external PDF cannot trick the agent into exfiltrating client records?**\r
\r
Too many pilots wire a single super-admin service key to the model and write "please do not reveal confidential data" in the system prompt. In security engineering, polite prose is not an access boundary.\r
\r
[diagram:mcp-rbac-guard]\r
\r
## 1. The Root Physics: Control-Data Collapse\r
\r
As detailed in Part IX of the *FDE Encyclopedia*, LLMs process trusted system instructions and untrusted external text inside one unified token stream. Relying on prompt wording alone will always fail against direct or indirect Prompt Injection (OWASP LLM01).\r
\r
## 2. Four Deterministic Gates Around Production MCP\r
\r
The **Model Context Protocol (MCP)** standardizes how AI agents call enterprise tools cleanly—but production readiness demands four code-enforced boundaries around every MCP server:\r
\r
### A. User-Scoped Least-Privilege RBAC\r
Never run tools under a shared super-admin key. Pass the authenticated employee's identity token into every tool call and enforce Row-Level Security / ACL filtering at the database layer before data ever enters the LLM context.\r
\r
### B. Strict Read vs. Write Tool Separation\r
Read tools run automatically inside the user's scope; any state-mutating or external-sending action requires explicit Human-in-the-Loop confirmation.\r
\r
### C. Sandboxed Execution & \`ai-io-guard\`\r
Screen inputs for injection vectors and hidden Unicode characters, isolate file/code tools in resource-capped containers, and apply deterministic PII/secret redaction on all outputs and logs.\r
\r
### D. Tamper-Evident Audit Chains\r
Record user identity, timestamp, tool name, and outcome in an append-only HMAC-SHA256 audit log so security teams can trace every interaction.\r
\r
## 3. Ad-Hoc Integration vs. Scoped MCP + RBAC\r
\r
| Security Dimension | Shared Admin Key + Prompt | Scoped MCP + RBAC + Guardrails |\r
|---|---|---|\r
| Cross-Department Isolation | Relies on model obedience | Enforced deterministically in DB (RLS/ACL) |\r
| Prompt Injection Defense | Fragile | Input shields, boundary tags, scoped tools |\r
| Mutating Actions | High unintended-action risk | Explicit Human-in-the-Loop approval gate |\r
| Auditability | Opaque shared logs | Cryptographically chained per-user audit log |\r
\r
> Golden rule of enterprise AI: never grant an AI agent a single permission broader than the employee sitting at the screen.\r
`,Ax=`---\r
slug: why-80-percent-of-enterprise-ai-demos-fail\r
status: published\r
publishDate: "2026-12-19"\r
category: fde\r
featured: false\r
cover: "/assets/articles/cover-demo-to-prod.jpg"\r
sourceNote_ar: "مقتطف ميداني من البابين الخامس والعاشر في موسوعة مهندس الذكاء الاصطناعي الميداني (المواصفات القابلة للتنفيذ واختبارات Zero-Mock)"\r
sourceNote_en: "Field excerpt from Parts V & X of the FDE Enterprise AI Encyclopedia (Spec-Driven Development & Zero-Mock Production Evals)"\r
title_ar: "ليه 80% من تجارب الذكاء الاصطناعي في الشركات بتقف عند الديمو وما بتوصلش للإنتاج؟"\r
title_en: "Why 80% of Enterprise AI Demos Never Reach Production"\r
excerpt_ar: "تشريح صريح للفجوة بين العروض التقديمية المبهرة والأنظمة التشغيلية الحقيقية، مع منهجية الانتقال المنضبط من التجربة للإنتاج (Spec + Zero-Mock + Canary)."\r
excerpt_en: "An honest breakdown of why boardroom AI demos stall and the exact engineering bridge to production: executable specs, zero-mock tests, and shadow/canary rollouts."\r
readTime_ar: "8 دقائق قراءة"\r
readTime_en: "8 min read"\r
relatedUrl: "https://nisronix.com"\r
relatedLabel: "nisronix.com"\r
---\r
في كل مؤتمر وفي كل اجتماع مجلس إدارة بنشوف عروض ذكاء اصطناعي مبهرة بتشتغل في 3 دقائق على 5 ملفات نظيفة. الإدارة بتصفق وتتحمس، وبعد 3 شهور المشروع بيتوقف بهدوء والموظفين بيرجعوا تاني للإكسيل والواتساب.\r
\r
السؤال اللي لازم أي صاحب شركة أو مدير تقني يواجهه بصراحة: **ليه نسبة الفشل في الانتقال من الـ POC (إثبات الفكرة) إلى الإنتاج الفعلي عالية بالشكل ده؟**\r
\r
الإجابة الهندسية المباشرة: **الديمو يُصمَّم لإثبات أفضل سيناريو ممكن (Happy Path)، بينما الإنتاج يُقاس بقدرته على الصمود في أسوأ سيناريو بيحصل الساعة 2 الضهر وقت ضغط الشغل.**\r
\r
[diagram:fde-vs-traditional]\r
\r
## 1. الأسباب الخمسة الحقيقية وراء موت التجارب قبل الإنتاج\r
\r
### 1. البيانات الحقيقية لا تشبه ملفات الديمو\r
في الديمو بتجرّب على 5 ملفات PDF نظيفة؛ في الإنتاج بتلاقي فواتير متصورة بموبايل في إضاءة ضعيفة، وعقود قديمة بـ 3 خطوط عربية مختلفة، وجداول مكررة وأسماء عملاء مكتوبة بـ 4 طرق.\r
\r
### 2. البدء بالكود بدون وثيقة مواصفات قابلة للقياس (Spec-Driven)\r
المشروع يبدأ بجملة عامة «عايزين شات بوت للشركة» بدون تحديد دقيق: إيه الأسئلة المسموحة؟ إيه الحد الأقصى لزمن الرد؟ إيه اللي يحصل لما النموذج ما يعرفش الإجابة؟ بدون مواصفة مكتوبة بيحصل **انحراف مستمر (Context Drift)** حتى ينتهي المشروع لشيء لا يطلبه أحد.\r
\r
### 3. خدعة الاختبارات الوهمية (Mocked Testing)\r
فرق كثيرة تكتب اختبارات تستخدم بيانات وردوداً وهمية لتسريع التطوير، فتمر كل الاختبارات بنجاح، ثم ينهار النظام في أول ساعة تشغيل حقيقي بسبب الـ Latency أو الـ Rate Limits أو صلاحيات المستخدمين.\r
\r
### 4. تجاهل تجربة الموظف اليومية (Friction Kills Adoption)\r
لو الموظف مضطر يفتح 3 شاشات وينسخ أرقاماً يدوياً عشان يستخدم أداة الذكاء الاصطناعي، هيتجاهلها مهما كانت دقتها 99%. الأداة الناجحة تدخل داخل مسار عمله اليومي وتوفر عليه خطوات مش تزوّدها.\r
\r
### 5. غياب خطة الإطلاق التدريجي (Shadow & Canary)\r
نقل 200 موظف فجأة لنظام جديد بدون فترة تشغيل متوازي (Shadow Mode) يخلق مقاومة داخلية وفقدان ثقة من أول خطأ صغير.\r
\r
## 2. الديمو التجريبي مقابل النظام الإنتاجي\r
\r
| عنصر القياس | ديمو قاعة الاجتماعات | نظام إنتاجي فعلي (Production) |\r
|---|---|---|\r
| عينة البيانات | 5 ملفات نظيفة مختارة بعناية | آلاف الملفات الناقصة والمتنوعة |\r
| عند عدم التأكد | يخترع إجابة مقنعة الشكل (هلوسة) | يعترف بعدم التوفر ويحوّل للموظف أو المصدر |\r
| الاختبار والتقييم | «جربته مرتين واشتغل كويس» | اختبارات Zero-Mock على 100+ حالة حقيقية |\r
| الأمان والصلاحيات | حساب تجريبي مفتوح للكل | RBAC كامل + عزل بيانات + سجل تدقيق |\r
| الإطلاق والمراقبة | تسليم لمرة واحدة | إطلاق تدريجي Canary + لوحة مراقبة يومية |\r
\r
## 3. كيف تنقل مشروعك بذكاء من فكرة لإنتاج في 4 أسابيع؟\r
\r
- **الأسبوع 1 (التشخيص والمواصفة):** اختار مشكلة واحدة مؤلمة ومقاسة، افحص بياناتها الحقيقية، واكتب مواصفة من صفحتين بمقاييس نجاح واضحة.\r
- **الأسبوع 2 (بناء النواة والـ Guardrails):** ابني خط المعالجة الحقيقي مع الصلاحيات والبدائل الحتمية بدون تزييف.\r
- **الأسبوع 3 (التشغيل الصامت — Shadow Mode):** شغّل النظام بالتوازي مع 5 موظفين فعليين على حالات حقيقية وقِس الدقة والزمن والعيوب يومياً.\r
- **الأسبوع 4 (الإطلاق التدريجي وتسليم اليوم الثاني):** افتح النظام لقسم كامل مع لوحة مراقبة وتدريب عملي مختصر للفريق.\r
\r
> الديمو يبيع الفكرة في اجتماع، لكن المواصفة المنضبطة والاختبار الحقيقي والتشغيل التدريجي هي اللي بتخلي النظام يدرّ عائداً بعد الاجتماع بشهور وسنين.\r
\r
---EN---\r
\r
Across conferences and boardrooms, AI demos look effortless on five hand-picked files. Leadership applauds, budgets open—and three months later the pilot quietly stalls while staff return to spreadsheets and WhatsApp.\r
\r
The engineering reason is simple: **a demo optimizes for the best-case happy path, while production survives the worst-case edge case at peak operational load.**\r
\r
[diagram:fde-vs-traditional]\r
\r
## 1. Five Real Reasons Pilots Stall Before Launch\r
\r
### 1. Real Enterprise Data Looks Nothing Like Demo Files\r
Demos run on five clean PDFs; production runs on dimly lit phone scans, mixed Arabic fonts, duplicate client records, and broken tables.\r
\r
### 2. Coding Without an Executable Specification\r
Vague goals like "build an internal chatbot" without hard latency budgets, escalation rules, and measurable targets guarantee architectural drift.\r
\r
### 3. The Mocked-Testing Illusion\r
Validating against synthetic mocks hides retrieval errors, permissions bugs, and concurrency bottlenecks until launch morning.\r
\r
### 4. Daily Operator Friction\r
If an AI tool adds extra clicks to a busy employee's workflow, adoption collapses regardless of model benchmarks.\r
\r
### 5. All-at-Once Rollouts Without Shadow Mode\r
Switching an entire department overnight without parallel Shadow/Canary validation turns minor early bugs into permanent distrust.\r
\r
## 2. Boardroom Demo vs. Production System\r
\r
| Criterion | Boardroom Demo | Production Enterprise System |\r
|---|---|---|\r
| Input Data | 5 curated clean samples | Thousands of messy, incomplete records |\r
| Uncertainty | Confident hallucination | Explicit refusal + source link / human handoff |\r
| Verification | "Worked twice in testing" | Zero-Mock eval suite across 100+ real cases |\r
| Security | Shared sandbox token | Enforced RBAC, isolation, and immutable logs |\r
| Rollout | One-off handoff | Shadow -> Canary rollout + daily telemetry |\r
\r
## 3. A Four-Week Bridge From Pilot to Production\r
\r
Week 1: Diagnose one measurable bottleneck on real data and lock a two-page spec. Week 2: Build the guarded core with real permissions. Week 3: Run Shadow Mode with five frontline staff on real daily tickets. Week 4: Launch department-wide with monitoring and Day-2 ownership.\r
\r
> Demos win applause in a boardroom; specifications, zero-mock tests, and disciplined rollouts keep systems profitable long after launch.\r
`,Ex=`---\r
slug: pdpl-data-protection-egypt-saudi-uae\r
status: published\r
publishDate: "2026-12-18"\r
category: policy\r
featured: false\r
cover: "/assets/articles/cover-pdpl-compliance.jpg"\r
sourceNote_ar: "مقتطف حوكمة وأمن سيادي من الباب التاسع في موسوعة مهندس الذكاء الاصطناعي الميداني (الامتثال والتشفير والتدقيق)"\r
sourceNote_en: "Governance & sovereign security excerpt from Part IX of the FDE Enterprise AI Encyclopedia (Compliance, Encryption & Auditability)"\r
title_ar: "قوانين حماية البيانات في مصر والسعودية والإمارات (PDPL): إيه معناها عملياً للشركات؟"\r
title_en: "Data Protection Laws in Egypt, Saudi Arabia, and the UAE: Practical Meaning for Enterprises"\r
excerpt_ar: "دليل عملي لمديري التقنية وأصحاب الشركات حول ترجمة تشريعات حماية البيانات الشخصية في مصر والخليج إلى قرارات هندسية واضحة في مشاريع الذكاء الاصطناعي."\r
excerpt_en: "A practical guide for CTOs and founders translating Egyptian, Saudi, and UAE Personal Data Protection Laws into concrete AI architecture decisions."\r
readTime_ar: "7 دقائق قراءة"\r
readTime_en: "7 min read"\r
relatedUrl: "https://nisronix.com"\r
relatedLabel: "nisronix.com"\r
---\r
خلال السنوات الأخيرة، انتقلت قوانين حماية البيانات الشخصية (**PDPL**) في مصر (قانون رقم 151 لسنة 2020 ولائحته) والمملكة العربية السعودية (نظام حماية البيانات الشخصية تحت إشراف سدايا SDAIA) والإمارات العربية المتحدة من مرحلة التوعية النظرية إلى **مرحلة الالتزام والتطبيق العملي في العقود والمناقصات والتدقيق**.\r
\r
بالنسبة لأي مدير تقني أو مؤسس شركة بيبني أو بيشتري حلول ذكاء اصطناعي في المنطقة النهاردة، ده معناه إن العشوائية في رفع ملفات العملاء، أو أرقام الهويات، أو التسجيلات الصوتية على حسابات ذكاء اصطناعي عامة بقت مخاطرة قانونية وتجارية حقيقية ممكن تكلّف الشركة غرامات أو خسارة عميل استراتيجي.\r
\r
[diagram:sovereign-offline-stack]\r
\r
## 1. أربعة مبادئ مشتركة يجب أن تنعكس في كود نظامك\r
\r
برغم الاختلافات التفصيلية بين تشريعات مصر والسعودية والإمارات، الأربعة مبادئ الأساسية التالية مشتركة بينها وتترجم مباشرة لقرارات هندسية:\r
\r
### أ. إقامة البيانات وضوابط النقل عبر الحدود\r
البيانات الشخصية والحساسة (المالية، الصحية، أرقام الهويات، والسجلات الوظيفية) لا يجوز نقلها خارج الدولة إلا بضوابط قانونية ومستوى حماية مكافئ. هندسياً: **الاستضافة المحلية (On-Premise) أو السحابة الإقليمية داخل الدولة** تزيل هذا الخطر من جذوره.\r
\r
### ب. تقليل البيانات وحجب المعلومات الشخصية (PII Minimization)\r
لا ترسل للنموذج بيانات أكثر مما يحتاجه للإجابة. استخدام طبقة تنقيح حتمية (Deterministic PII Redaction مثل \`ai-io-guard\`) قبل أي استدعاء يحجب الأرقام القومية وأرقام البطاقات والهواتف تلقائياً قبل مغادرة الخادم أو دخول ملفات الـ Logs.\r
\r
### ج. منع استخدام بيانات عملائك في تدريب نماذج الغير\r
النسخ المجانية أو الاستهلاكية من خدمات الذكاء الاصطناعي غالباً تحتفظ بالمحادثات لتحسين نماذجها. الشركات الملتزمة تعتمد إما على تشغيل محلي كامل، أو واجهات مؤسسية باتفاقيات عدم احتفاظ بالبيانات (\`Zero Data Retention\`) موثقة تعاقدياً.\r
\r
### د. التشفير وحق المساءلة وسجلات التدقيق\r
تشفير البيانات المخزنة (\`Encryption at Rest\` باستخدام LUKS/AES-256) وأثناء النقل (\`TLS 1.3\`)، مع الاحتفاظ بسجل تدقيق واضح يثبت من وصل إلى البيانات ومتى ولأي غرض.\r
\r
## 2. مقارنة عملية لخيارات نشر الذكاء الاصطناعي تحت PDPL\r
\r
| خيار التشغيل | ملاءمة البيانات الحساسة | السيطرة على مكان التخزين | جاهزية الامتثال لـ PDPL |\r
|---|---|---|---|\r
| حسابات AI استهلاكية عامة | غير مقبول للبيانات الحساسة | منخفضة (خارج سيطرة المؤسسة) | مخاطرة قانونية وتجارية عالية |\r
| API سحابي مؤسسي إقليمي | مناسب بضوابط وتنقيح PII | متوسطة (منطقة جغرافية محددة) | جيدة مع اتفاقية DPA + Zero Retention |\r
| تشغيل محلي معزول (On-Premise) | مثالي للبنوك والجهات والقطاعات المنظمة | كاملة 100% داخل شبكة المؤسسة | أعلى مستوى امتثال وسيادة وأمان |\r
\r
## 3. قائمة تدقيق سريعة في 5 خطوات لشركتك هذا الشهر\r
\r
- صنّف بيانات شركتك لثلاث درجات واضحة: **عامة** (كتالوجات ومحتوى تسويقي)، **داخلية** (عمليات وتقارير)، و**حساسة جداً** (هويات عملاء، عقود، ومالية).\r
- امنع تقنياً وإدارياً لصق البيانات «الحساسة جداً» في حسابات ذكاء اصطناعي شخصية للموظفين.\r
- فعّل بوابة تنقيح تلقائي للبيانات الشخصية (PII Redaction) قبل أي استعلام خارجي.\r
- تأكد من وجود اتفاقية معالجة بيانات (\`DPA\`) وسياسة عدم تدريب (\`Zero Retention\`) مع أي مزود سحابي.\r
- للبيانات السيادية أو البنكية أو القانونية، اعتمد معمارية تشغيل محلي معزول (On-Premise) من اليوم الأول.\r
\r
> الامتثال لقوانين حماية البيانات ليس عائقاً يبطّئ الابتكار؛ بل هو التصميم الهندسي الصحيح الذي يكسبك ثقة العملاء الكبار ويفتح لك باب العقود المؤسسية والحكومية في مصر والخليج.\r
\r
---EN---\r
\r
Personal Data Protection Laws (**PDPL**) across Egypt (Law No. 151/2020), Saudi Arabia (SDAIA PDPL), and the UAE have moved firmly from policy papers into procurement checklists, audit reviews, and enterprise contracts.\r
\r
For CTOs and founders deploying AI across MENA, letting staff paste customer IDs, contracts, or call recordings into consumer AI accounts is now a concrete regulatory and commercial liability.\r
\r
[diagram:sovereign-offline-stack]\r
\r
## 1. Four Shared Principles That Translate Directly Into Code\r
\r
### A. Data Residency & Cross-Border Controls\r
Regulated personal, financial, and health records cannot leave national jurisdictions without strict legal safeguards. **On-premise hosting or compliant in-country cloud zones** solve residency cleanly at the infrastructure layer.\r
\r
### B. Data Minimization & Deterministic PII Redaction\r
Never send more personal data than a workflow needs. Deterministic redaction gates (\`ai-io-guard\`) strip national IDs, card numbers, and phone numbers automatically before egress or logging.\r
\r
### C. Zero Third-Party Model Training\r
Consumer AI tiers often retain prompts to improve vendor models. Compliant enterprises run either fully local inference or contracted enterprise endpoints with verified **Zero Data Retention**.\r
\r
### D. Encryption & Audit Accountability\r
Enforce strong encryption at rest and in transit alongside immutable per-user audit trails proving who accessed what record and why.\r
\r
## 2. Deployment Options Compared Under MENA PDPL\r
\r
| Deployment Mode | Sensitive Data Fit | Storage Control | PDPL Readiness |\r
|---|---|---|---|\r
| Consumer AI Accounts | Unacceptable for regulated data | Low (external cloud) | High compliance risk |\r
| Regional Enterprise API | Viable with PII redaction + DPA | Medium (in-region) | Strong with Zero Retention |\r
| Local / On-Premise AI | Ideal for banking & regulated orgs | 100% inside organization | Highest compliance & sovereignty |\r
\r
## 3. Five-Step Readiness Checklist\r
\r
Classify data into three tiers (public, internal, restricted), block restricted records from consumer AI chats, enforce automated PII redaction, verify vendor DPA/Zero-Retention terms, and deploy local sovereign inference for core financial, legal, and public workloads.\r
\r
> Compliance is not a brake on innovation—it is the engineering foundation that wins enterprise and government trust across Egypt and the GCC.\r
`,wx=`---
slug: first-48-hours-of-an-fde-in-enterprise
status: published
publishDate: "2027-01-07"
category: fde
featured: false
cover: "/assets/articles/cover-fde-engineering.jpg"
title_ar: "أول 48 ساعة لمهندس الحلول داخل مؤسسة جديدة: إزاي تفهم المشكلة الحقيقية قبل كتابة سطر كود؟"
title_en: "A Forward Deployed Engineer's First 48 Hours Inside an Enterprise"
excerpt_ar: "خطة ميدانية عملية لكشف الاختناقات الحقيقية في أول يومين داخل أي مصنع أو شركة قبل فتح محرر الأكواد."
excerpt_en: "A field checklist for uncovering the real operational bottlenecks inside any organization before writing a single line of code."
readTime_ar: "4 دقائق قراءة"
readTime_en: "4 min read"
relatedUrl: "https://nisronix.com"
relatedLabel: "nisronix.com"
---
أكبر غلطة بيقع فيها المهندس لما يدخل شركة جديدة إنه يفتح اللابتوب ويبدأ يبني في أول ساعة بناءً على كلام اجتماع واحد. في الواقع، الوصف اللي بتسمعه في قاعة الإدارة غالباً بيكون مختلف عن اللي بيحصل فعلياً على مكتب الموظف.

[diagram:fde-vs-traditional]

## ماذا يفعل مهندس الحلول في أول 48 ساعة؟

- الجلوس بجانب الموظف الفعلي لمدة ساعتين وملاحظة الخطوات اللي بتتكرر يومياً على شاشته بدون مقاطعة.
- حصر «الأنظمة الظلّية» (ملفات إكسيل الجانبية، مجموعات الواتساب، والدفاتر الورقية) لأنها بتكشف أين فشل النظام الحالي.
- قياس خط الأساس بالأرقام: كام دقيقة بياخد الإجراء دلوقتي، وكم خطأ بيحصل في الأسبوع؟
- كتابة وثيقة مواصفات مختصرة من صفحتين يتفق عليها صاحب القرار ومدير التشغيل قبل البدء في التنفيذ.

> ساعتان من الملاحظة الميدانية الصادقة توفران شهرين من بناء ميزات لا يستخدمها أحد.

## النتيجة بعد 48 ساعة

بتخرج بخريطة واضحة للبيانات، ونقطة ألم واحدة عالية العائد، وموافقة فعلية من الناس اللي هتستخدم النظام يوم الإطلاق.

---EN---

The biggest mistake an engineer can make when entering a new organization is opening a code editor in hour one based solely on a boardroom briefing. What executives describe rarely matches what frontline operators do under daily pressure.

[diagram:fde-vs-traditional]

## What an FDE Does in the First 48 Hours

- Shadow the actual operator for two hours and watch every manual copy-paste and workaround without interrupting.
- Inventory shadow workflows (side spreadsheets, WhatsApp groups, paper logs) because they show exactly where existing software failed.
- Capture baseline numbers: how many minutes the task takes today and how often errors occur.
- Write a crisp two-page specification signed off by both leadership and operations before building.

> Two hours of honest field observation prevent two months of building features nobody adopts.

## Outcome After 48 Hours

You leave with a verified data map, one high-ROI bottleneck to solve first, and genuine buy-in from the people who will run the system.
`,Tx=`---
slug: preventing-prompt-injection-and-data-leaks
status: published
publishDate: "2027-01-11"
category: engineering
featured: false
cover: "/assets/articles/cover-sovereign-ai.jpg"
title_ar: "تأمين أنظمة الذكاء الاصطناعي ضد حقن الأوامر (Prompt Injection) وتسريب البيانات بلغة مبسطة"
title_en: "Defending Enterprise AI Against Prompt Injection and Data Leakage"
excerpt_ar: "شرح عملي لأشهر هجمات استغلال نماذج الذكاء الاصطناعي في الشركات، وكيفية إغلاقها بطبقات فحص حتمية."
excerpt_en: "A clear explanation of how prompt injection exploits enterprise AI agents and how deterministic guardrails shut it down."
readTime_ar: "5 دقائق قراءة"
readTime_en: "5 min read"
relatedUrl: "https://github.com/m0shaban/prompt-shield-guard"
relatedLabel: "prompt-shield-guard"
---
لما الذكاء الاصطناعي يقرأ مستندات خارجية أو رسائل عملاء، بيظهر خطر جديد اسمه «حقن الأوامر» (Prompt Injection): مستند يبدو عادياً لكنه يحتوي نصاً مخفياً يأمر النموذج بتجاهل قواعد الشركة وإرسال بيانات حساسة.

[diagram:mcp-rbac-guard]

## كيف نغلق هذه الثغرة هندسياً؟

- فصل واضح بين «التعليمات النظامية» و«البيانات غير الموثوقة» القادمة من المستخدم أو الملفات الخارجية.
- تشغيل بوابة فحص حتمية قبل النموذج (Input Shield) تكتشف محاولات تجاوز القواعد وأنماط التلاعب.
- عدم منح النموذج قدرة تنفيذ إجراءات خطرة (مثل إرسال بريد خارجي أو تعديل سجل مالي) بدون تأكيد صريح أو صلاحية محددة.
- تنقيح المخرجات تلقائياً من الأرقام القومية والمفاتيح السرية وأرقام الحسابات قبل عرضها أو تسجيلها.

> لا تعتمد على حسن نية النموذج لحماية أسرار شركتك؛ اجعل الحماية كوداً حتمياً يقف حول النموذج.

## الخلاصة

تأمين الذكاء الاصطناعي يشبه تماماً تأمين قواعد البيانات ضد SQL Injection قبل عشرين عاماً: الحل ليس تعليم النموذج فقط، بل بناء حدود معمارية واضحة لا يمكن تجاوزها.

---EN---

Whenever an AI agent reads external emails, resumes, or uploaded PDFs, a subtle vulnerability appears: Prompt Injection. A seemingly normal document embeds hidden instructions telling the model to ignore company policy and exfiltrate sensitive records.

[diagram:mcp-rbac-guard]

## How to Close This Vector Deterministically

- Strictly separate trusted system instructions from untrusted user and document payloads.
- Place a deterministic input guard in front of the model to catch override patterns and policy bypasses.
- Require explicit human approval or tightly scoped permissions before any write or external-send tool executes.
- Apply output PII and secret redaction before returning answers or writing telemetry logs.

> Never rely on a model's goodwill to guard corporate secrets; enforce security deterministically around the model.

## Takeaway

Securing enterprise AI follows the same discipline SQL security learned decades ago: never trust raw input, and enforce strict architectural boundaries in code.
`,Nx=`---
slug: small-specialized-models-vs-giant-llms
status: published
publishDate: "2027-01-14"
category: enterprise-ai
featured: false
cover: "/assets/articles/cover-sovereign-ai.jpg"
title_ar: "اختيار النموذج المناسب لشركتك: ليه النماذج الصغيرة المتخصصة بتغلب النماذج الضخمة أحياناً؟"
title_en: "Choosing the Right Model: Why Small Specialized Models Often Beat Giant LLMs"
excerpt_ar: "مقارنة عملية في السرعة والتكلفة والخصوصية بين النماذج الضخمة والنماذج المتخصصة الصغيرة في مهام المؤسسات اليومية."
excerpt_en: "A practical comparison of latency, cost, and privacy between frontier giants and focused small models for daily enterprise workflows."
readTime_ar: "4 دقائق قراءة"
readTime_en: "4 min read"
relatedUrl: "https://nisronix.com"
relatedLabel: "nisronix.com"
---
في تفكير شائع إن «النموذج الأكبر دائماً أفضل». لكن على أرض التشغيل الفعلي، أغلب مهام الشركات اليومية زي تصنيف الفواتير، واستخراج بيانات العقود، والرد على استفسارات العملاء المتكررة، ما بتحتاجش نموذجاً عملاقاً يكلّف ثروة ويستغرق 8 ثوانٍ في كل رد.

[diagram:local-vs-cloud-tco]

## مقارنة عملية في بيئة التشغيل

| المعيار | نموذج عملاق عام (Frontier LLM) | نموذج صغير متخصص محلي (SLM) |
|---|---|---|
| سرعة الاستجابة | متوسطة إلى بطيئة | فورية (أقل من ثانية) |
| التكلفة عند الضغط العالي | تتضاعف مع كل استعلام | ثابتة على خادم محلي واحد |
| خصوصية البيانات | تمر عبر خوادم خارجية | تبقى 100% داخل الشبكة |
| أفضل استخدام | تحليل استراتيجي وتخطيط معقّد | استخراج، تصنيف، RAG، وأتمتة يومية |

> الذكاء الهندسي الحقيقي هو التوجيه الذكي (Model Routing): نموذج سريع محلي لـ 85% من المهام، ونموذج أكبر فقط للحالات المعقدة.

## القاعدة العملية

صمّم نظامك بحيث يسهل تبديل النموذج لكل مهمة دون إعادة كتابة التطبيق. بهذا الأسلوب تقلل التكلفة بأكثر من 60% وتحافظ على سرعة استجابة يشعر بها المستخدم فوراً.

---EN---

A common misconception in enterprise AI is that the largest frontier model is always the right choice. In daily operations, however, most workloads—invoice extraction, ticket routing, structured RAG, and customer support—do not need a giant model costing high token fees and taking seconds to respond.

[diagram:local-vs-cloud-tco]

## Operational Comparison

| Dimension | Giant Frontier LLM | Local Specialized Small Model (SLM) |
|---|---|---|
| Latency | Moderate to slow | Sub-second response |
| Cost at High Volume | Scales linearly per token | Fixed on owned hardware |
| Data Privacy | External API transfer | 100% inside local network |
| Best Fit | Complex reasoning & synthesis | Extraction, classification, RAG, daily ops |

> Real systems engineering uses smart routing: a fast local model for 85% of routine tasks, and a heavier model only when genuine complexity demands it.

## Practical Rule

Architect your platform so each workflow stage can swap models cleanly. That single design choice frequently cuts AI spend by over 60% while noticeably improving responsiveness.
`,Cx=`---
slug: human-in-the-loop-ai-governance
status: published
publishDate: "2027-01-18"
category: fde
featured: false
cover: "/assets/articles/cover-voice-automation.jpg"
title_ar: "كيف تصمّم نظام ذكاء اصطناعي يبقى فيه الإنسان صاحب القرار النهائي (Human-in-the-Loop)؟"
title_en: "Designing Human-in-the-Loop AI Systems Where People Keep Final Authority"
excerpt_ar: "إزاي نوزّع الأدوار بذكاء بين سرعة الذكاء الاصطناعي ومسؤولية الموظف البشري في القرارات المالية والقانونية والحساسة."
excerpt_en: "How to combine AI execution speed with human judgment in financial, legal, and high-stakes operational workflows."
readTime_ar: "4 دقائق قراءة"
readTime_en: "4 min read"
relatedUrl: "https://nisronix.com"
relatedLabel: "nisronix.com"
---
الشركات الواعية لا تبحث عن ذكاء اصطناعي يتصرف بمفرده في أموالها وعقودها؛ هي تبحث عن نظام ينجز 90% من العمل الروتيني المرهق ويضع الملخص الموثق أمام الموظف ليضغط «اعتماد» أو «تعديل» في ثوانٍ.

[diagram:arabic-voice-whatsapp-flow]

## ثلاثة مستويات واضحة لتوزيع القرار

- إجراءات منخفضة المخاطر (تلقائية بالكامل): الرد على سؤال عام، تصنيف تذكرة دعم، أو تلخيص اجتماع داخلي.
- إجراءات متوسطة المخاطر (مسودة جاهزة تنتظر الاعتماد): صياغة عرض سعر، تجهيز رد رسمي لعميل كبير، أو اقتراح قيد محاسبي.
- إجراءات عالية المخاطر (محظورة تلقائياً دون موافقة مزدوجة): تحويلات مالية، تعديل شروط عقد، أو حذف سجلات رسمية.

> أفضل أنظمة الذكاء الاصطناعي في المؤسسات لا تلغي الإنسان، بل ترفع طاقته الإنتاجية خمسة أضعاف مع إبقاء المسؤولية واضحة.

## الخلاصة

تحديد «أين يتوقف الوكيل ويستلم الإنسان» قبل كتابة الكود هو ما يمنح الإدارة الثقة الكاملة في اعتماد النظام داخل العمل اليومي.

---EN---

Mature organizations do not want autonomous AI making unsupervised financial or legal commitments. They want systems that complete 90% of tedious preparation and present a verified summary so a human expert can approve or adjust in seconds.

[diagram:arabic-voice-whatsapp-flow]

## Three Clear Decision Tiers

- Low-risk tasks (fully automated): routing tickets, summarizing internal notes, answering standard FAQ inquiries.
- Medium-risk tasks (draft + one-click approval): preparing quotes, drafting VIP customer responses, proposing ledger entries.
- High-risk actions (blocked without explicit sign-off): financial disbursements, contract edits, or record deletions.

> The best enterprise AI systems do not replace human accountability; they multiply human throughput while keeping authority crystal clear.

## Takeaway

Defining exact handoff boundaries before writing code is what earns executive trust and drives real adoption on the floor.
`,jx=`---
slug: will-ai-replace-engineers-honest-answer
status: published
publishDate: "2027-01-21"
category: youth
featured: false
cover: "/assets/articles/cover-youth-education.jpg"
title_ar: "هل الذكاء الاصطناعي هيلغي وظائف المهندسين؟ الإجابة الصريحة من واقع السوق"
title_en: "Will AI Replace Engineers? An Honest Answer From the Field"
excerpt_ar: "قراءة واقعية بعيدة عن التهويل حول المهارات الهندسية اللي بتتراجع والمهارات اللي الطلب عليها بيتضاعف في سوق 2026–2027."
excerpt_en: "A grounded look beyond hype at which routine engineering tasks are shrinking and which high-leverage roles are growing fast."
readTime_ar: "4 دقائق قراءة"
readTime_en: "4 min read"
relatedUrl: "https://moshaban.me/vision/"
relatedLabel: "الرؤية والملفات"
---
كل أسبوع بيتكرر نفس السؤال من طلاب الهندسة والحاسبات: هل الذكاء الاصطناعي هيلغي شغلنا؟ الإجابة الصريحة من واقع السوق والشركات: الذكاء الاصطناعي لن يلغي «المهندس»، لكنه بيلغي بالفعل دور «المنفّذ الروتيني» اللي بيكتب نفس الكود المكرر من غير فهم للمشكلة أو النظام.

[diagram:university-to-industry-bridge]

## ماذا يتراجع وماذا يرتفع الطلب عليه؟

- الأدوار المتراجعة: نسخ شاشات مكررة، كتابة كود نمطي معزول بدون فهم لاحتياج العمل، وتنفيذ أوامر حرفية بلا مسؤولية عن النتيجة.
- الأدوار المتصاعدة بقوة: مهندس النظم والحلول (Systems & FDE)، التحقق من الجودة والأمان، ربط الأنظمة القديمة بالحديثة، وترجمة مشكلات المؤسسات لبنية تقنية متينة.

> الذكاء الاصطناعي يكتب السطور بسرعة، لكن المهندس هو من يتحمل مسؤولية المعمارية، والأمان، وتكلفة التشغيل، والنتيجة على أرض الواقع.

## نصيحة عملية لكل طالب وخريج

لا تخف من أدوات الذكاء الاصطناعي ولا تستخدمها كعكاز يضعف أساسك. اتعلم الأساسيات الهندسية بعمق، واستخدم الذكاء الاصطناعي عشان تبني في أسبوع ما كان يحتاج شهراً، وركز على حل مشكلات حقيقية لناس وشركات حقيقية.

---EN---

Every week engineering and CS students ask the same question: will AI eliminate our careers? The honest answer from active hiring and enterprise projects is clear: AI will not replace true engineers, but it is rapidly shrinking purely repetitive coding roles disconnected from real systems.

[diagram:university-to-industry-bridge]

## What Is Shrinking vs. Growing

- Shrinking: boilerplate UI cloning, isolated copy-paste coding without business context, and unverified output generation.
- Growing fast: systems and forward-deployed engineering, security and reliability verification, legacy integration, and translating messy institutional needs into resilient architecture.

> AI generates lines of code quickly, but engineers remain accountable for architecture, security, reliability, and real-world outcomes.

## Advice for Students and Graduates

Do not fear AI tools and do not let them hollow out your fundamentals. Master core systems thinking, use AI as a force multiplier to ship faster, and focus on solving concrete problems for real users.
`,Dx=`---
slug: hybrid-search-for-arabic-archives
status: published
publishDate: "2027-01-25"
category: engineering
featured: false
cover: "/assets/articles/cover-opensource-docs.jpg"
title_ar: "البحث الهجين (Hybrid Search): لماذا يتفوق الجمع بين البحث بالكلمات والمعنى في الأرشيفات العربية؟"
title_en: "Hybrid Search for Arabic Archives: Combining Lexical Precision and Semantic Recall"
excerpt_ar: "لماذا يفشل البحث الدلالي وحده مع أرقام القرارات والعقود العربية، وكيف يحقق البحث الهجين أعلى دقة استرجاع."
excerpt_en: "Why pure vector search misses exact Arabic contract numbers and clauses, and why BM25 + semantic fusion wins in production."
readTime_ar: "4 دقائق قراءة"
readTime_en: "4 min read"
relatedUrl: "https://github.com/m0shaban/arabic-pdf-rag"
relatedLabel: "arabic-pdf-rag"
---
لما موظف قانوني أو مالي يبحث داخل أرشيف فيه مئات الآلاف من المستندات عن «المادة 14 من اللائحة رقم 2024/88»، البحث بالمتجهات وحده (Vector Search) غالباً بيجيب فقرات قريبة في المعنى لكنها من لائحة تانية تماماً!

[diagram:arabic-pdf-pipeline]

## سر قوة البحث الهجين في العربية

البحث الهجين يجمع بين محركين يكملان بعضهما في نفس الاستعلام:
- **البحث المعجمي (BM25 / Full-Text):** يصطاد الأرقام الدقيقة، وأكواد الأصناف، وأسماء الجهات، وأرقام المواد القانونية بنسبة تطابق 100%.
- **البحث الدلالي (Dense Vectors):** يفهم المعنى حتى لو استخدم الموظف لفظاً مختلفاً (مثلاً بحث عن «شروط الفسخ» والمستند مكتوب فيه «إنهاء التعاقد»).
- **دمج الترتيب (Reciprocal Rank Fusion + Reranker):** يعيد ترتيب النتائج بحيث يظهر المستند الدقيق فعلاً في أول ثلاث نتائج.

> في المستندات العربية الرسمية، الدقة الحرفية للأرقام والتواريخ لا تقل أهمية عن فهم المعنى العام.

## الخلاصة الهندسية

لو بتبني نظام بحث مؤسسي في 2026، لا تعتمد على قاعدة متجهات منفصلة فقط؛ ابدأ بـ PostgreSQL مع Full-Text عربي مطبّع + \`pgvector\` ودمج RRF، هتحصل على دقة أعلى وبنية أبسط وأسهل في الصيانة.

---EN---

When a legal or finance analyst searches a massive archive for "Article 14 of Regulation 2024/88," pure vector search frequently retrieves semantically similar clauses from the wrong regulation altogether.

[diagram:arabic-pdf-pipeline]

## Why Hybrid Search Wins on Arabic Archives

Hybrid retrieval pairs two complementary engines in a single query:
- **Lexical Search (BM25 / Full-Text):** Captures exact regulation numbers, SKU codes, organization names, and clause IDs with 100% precision.
- **Semantic Search (Dense Vectors):** Understands intent even when synonyms or different phrasing appear across Arabic documents.
- **Rank Fusion (RRF + Reranker):** Combines both ranked lists so the exact governing document rises cleanly into the top three results.

> In official Arabic archives, exact numeric and clause fidelity matters just as much as semantic meaning.

## Engineering Takeaway

Before deploying a separate standalone vector store, combine normalized Arabic Full-Text search with \`pgvector\` and Reciprocal Rank Fusion inside PostgreSQL for higher accuracy and simpler operations.
`,Mx=`---
slug: e-invoicing-and-digital-tax-compliance-ai
status: published
publishDate: "2027-01-28"
category: policy
featured: false
cover: "/assets/articles/cover-tech-policy.jpg"
title_ar: "الفاتورة الإلكترونية والامتثال الضريبي الرقمي: كيف يخدم الذكاء الاصطناعي الدقة دون هلوسة؟"
title_en: "E-Invoicing and Digital Tax Compliance: Using AI for Accuracy Without Hallucination"
excerpt_ar: "دور الأتمتة المنضبطة والذكاء الاصطناعي في مساعدة الفرق المالية والضريبية على مراجعة الفواتير واكتشاف الأخطاء مبكراً."
excerpt_en: "How deterministic validation and applied AI help finance and tax teams catch invoice discrepancies early without hallucination risk."
readTime_ar: "4 دقائق قراءة"
readTime_en: "4 min read"
relatedUrl: "https://moshaban.me/media/"
relatedLabel: "المركز الإعلامي"
---
التحول إلى الفاتورة الإلكترونية والإيصال الإلكتروني في مصر والسعودية والمنطقة غيّر طبيعة العمل المالي والضريبي جذرياً. التحدي اليوم لم يعد إدخال البيانات فقط، بل مراجعة آلاف الفواتير والبنود الضريبية بدقة وسرعة قبل تقديم الإقرارات.

[diagram:no-api-erp-bridge]

## أين ينجح الذكاء الاصطناعي في العمل الضريبي والمالي؟

- مطابقة الفواتير وأكواد السلع والخدمات تلقائياً واكتشاف الفروق الحسابية قبل الرفع.
- تلخيص التحديثات الدورية في التعليمات واللوائح مع الإشارة المباشرة لنص القرار الأصلي.
- تنبيه المراجع المالي للحالات الشاذة (فواتير مكررة، أرقام تسجيل غير مطابقة، أو نسب ضريبة مختلفة).

## القاعدة الحاسمة: صفر هلوسة في الأرقام

الحسابات والضرائب والجمع والطرح لا تُترك أبداً للنموذج اللغوي؛ النموذج يفهم النص ويصنّف المستند، بينما محرك قواعد حتمي (Deterministic Rules Engine) هو من يراجع الأرقام والمعادلات والامتثال القانوني بدقة 100%.

> في الملفات المالية والضريبية، التكنولوجيا أداة لضبط الدقة وتوفير وقت المراجع البشري، وليست بديلاً عن المراجعة القانونية المنضبطة.

---EN---

E-invoicing and digital receipt mandates across Egypt, Saudi Arabia, and MENA have reshaped daily financial operations. The challenge is no longer data entry alone, but auditing thousands of line items and tax codes accurately before filing deadlines.

[diagram:no-api-erp-bridge]

## Where Applied AI Adds Real Value

- Automating invoice and item-code reconciliation to flag discrepancies before submission.
- Summarizing regulatory updates with direct citations back to official circulars.
- Highlighting anomalies for human reviewers: duplicate invoices, mismatched tax IDs, or inconsistent VAT rates.

## The Non-Negotiable Rule: Zero Hallucination in Numbers

Arithmetic, VAT calculations, and statutory checks must never be delegated to a probabilistic LLM. Use AI to classify and extract documents, and use a deterministic rules engine to verify every figure with 100% accuracy.

> In finance and taxation, technology exists to elevate accuracy and free up human reviewers, never to gamble on probabilistic math.
`,zx=`---
slug: building-proof-of-work-not-just-a-cv
status: published
publishDate: "2027-02-01"
category: youth
featured: false
cover: "/assets/articles/cover-youth-education.jpg"
title_ar: "نصيحة لكل شاب في الجامعة النهاردة: ابني «دليل عمل» مش مجرد «كلام في الـ CV»"
title_en: "Advice for University Students Today: Build Proof of Work, Not Just a Resume"
excerpt_ar: "ليه الشركات والمؤسسات بقت بتحكم على الشاب بالمشاريع الحية والروابط الموثقة أكتر من عدد السطور في السيرة الذاتية."
excerpt_en: "Why modern employers and founders evaluate students by live shipped projects and public proof rather than buzzwords on a CV."
readTime_ar: "4 دقائق قراءة"
readTime_en: "4 min read"
relatedUrl: "https://moshaban.me/initiatives/"
relatedLabel: "المبادرات والأعمال"
---
لما بنراجع عشرات السير الذاتية لخريجين جدد، بنلاقي 90% منها متشابهة تقريباً: نفس قائمة الكورسات، ونفس الكلمات العامة، ونفس مشاريع التدريب المنسوخة. اللي بيخلي شاب واحد يتقبل في نفس اليوم مش طول الـ CV، بل وجود «دليل عمل» حقيقي يقدر أي حد يفتحه ويجربه في دقيقة.

[diagram:university-to-industry-bridge]

## يعني إيه «دليل عمل» عملي؟

- مشروع حقيقي منشور ومفتوح (على GitHub أو موقع حي) بيحل مشكلة واضحة حتى لو بسيطة، ومعاه شرح نظيف لطريقة تشغيله.
- مساهمة حقيقية في أداة مفتوحة المصدر أو مبادرة طلابية منظمة زي «تكنو إيجيبت» أو فرق IEEE تركت أثراً قابلاً للقياس.
- مقال أو ملخص تقني كتبته بإيدك تشرح فيه مشكلة واجهتك وإزاي حليتها عملياً.

> سطر واحد في سيرتك الذاتية يودّي لمشروع شغال فعلاً أقوى من صفحتين مليانين شعارات وشهادات حضور.

## ابدأ من الأسبوع ده

اختر مشكلة صغيرة بتواجهك في كليتك أو في شغل قريب منك، ابني لها حلاً نظيفاً وموثقاً، وانشره بشرح بسيط. بعد ثلاثة مشاريع من النوع ده، مش هتحتاج تشرح لحد إنك شاطر؛ شغلك هو اللي هيتكلم عنك.

---EN---

When reviewing dozens of graduate resumes, 90% look identical: the same course lists, the same buzzwords, and the same cloned tutorial projects. What makes one candidate stand out immediately is verifiable Proof of Work that anyone can inspect and test in sixty seconds.

[diagram:university-to-industry-bridge]

## What Real Proof of Work Looks Like

- A live shipped project or open-source repository solving one real problem cleanly, complete with clear documentation.
- Measurable execution inside structured student initiatives like Techno Egypt or IEEE chapters.
- A crisp technical essay written in your own voice explaining a real failure you debugged and how you solved it.

> One link to a working system you built carries more weight than two pages of attendance certificates.

## Start This Week

Pick one real friction point in your faculty or local business, ship a clean solution for it, and document how it works. After three shipped artifacts like that, you will never have to convince anyone of your capability—your work speaks first.
`,Rx=`---\r
slug: zero-mock-testing-in-production-ai\r
status: published\r
publishDate: "2027-02-04"\r
category: fde\r
featured: false\r
cover: "/assets/articles/cover-demo-to-prod.jpg"\r
title_ar: "الاختبارات الحقيقية بدون تزييف (Zero-Mock Testing): إزاي تضمن إن نظامك ما يقعش يوم الإطلاق؟"\r
title_en: "Zero-Mock Testing for Enterprise AI: How to Ship Systems That Survive Launch Day"\r
excerpt_ar: "ليه الاختبارات المبنية على بيانات وهمية بتخدع فرق التطوير، وإزاي تبني اختبارات واقعية تكشف الأخطاء قبل العميل."\r
excerpt_en: "Why mocked test suites create false confidence in AI projects, and how realistic end-to-end tests expose failures before customers do."\r
readTime_ar: "4 دقائق قراءة"\r
readTime_en: "4 min read"\r
relatedUrl: "https://github.com/m0shaban/ai-io-guard"\r
relatedLabel: "ai-io-guard"\r
---\r
أكبر كذبة مريحة في مشاريع البرمجيات والذكاء الاصطناعي هي إن «كل الاختبارات خضراء» بينما نصفها مبني على ردود وهمية (Mocks) لا تشبه قاعدة البيانات الحقيقية ولا ضغط المستخدمين.\r
\r
[diagram:fde-vs-traditional]\r
\r
## ماذا نختبر فعلياً قبل التسليم؟\r
\r
- مستندات عربية حقيقية غير منظفة (فواتير ممسوحة، عقود طويلة، وجداول مكسورة).\r
- حالات الفشل المتعمدة: انقطاع الاتصال، انتهاء مهلة النموذج، وصلاحيات مستخدم محدودة.\r
- اختبار التحميل والزمن الفعلي (Latency) وليس متوسط استجابة لطلب واحد.\r
\r
> الاختبار الوهمي يختبر افتراضاتك فقط؛ الاختبار الحقيقي يختبر النظام الذي سيعيش معه العميل.\r
\r
---EN---\r
\r
One of the most expensive illusions in enterprise software is a green CI pipeline built mostly on synthetic mocks that never touch real data, latency, or permissions.\r
\r
[diagram:fde-vs-traditional]\r
\r
## What Zero-Mock Verification Actually Tests\r
\r
- Uncleaned production-like documents: scanned invoices, long contracts, and multi-column tables.\r
- Deliberate fault injection: dropped connections, model timeouts, and restricted user roles.\r
- Real concurrency and p95 latency rather than single-request averages.\r
\r
> Mocked tests verify your assumptions; real integration tests verify the system your client will rely on.\r
`,Ox=`---\r
slug: llm-failover-and-resilience-architecture\r
status: published\r
publishDate: "2027-02-08"\r
category: fde\r
featured: false\r
cover: "/assets/articles/cover-offline-field.jpg"\r
title_ar: "لماذا تحتاج أنظمة الذكاء الاصطناعي لخطط طوارئ وتحويل تلقائي (Failover) عند تعطل النماذج؟"\r
title_en: "Why Production AI Systems Need Automated Failover and Circuit Breakers"\r
excerpt_ar: "إزاي تضمن استمرار عمل شركتك حتى لو تعطل مزود النموذج السحابي أو ارتفعت أوقات الاستجابة فجأة."\r
excerpt_en: "How circuit breakers, multi-provider routing, and local fallback keep enterprise AI running during cloud API outages."\r
readTime_ar: "4 دقائق قراءة"\r
readTime_en: "4 min read"\r
relatedUrl: "https://github.com/m0shaban/llm-failover-router"\r
relatedLabel: "llm-failover-router"\r
---\r
لو نظام خدمة العملاء أو المبيعات عندك مربوط بنموذج سحابي واحد فقط، فأي عطل لمدة ساعتين عند المزود يعني توقف عملك بالكامل.\r
\r
[diagram:sovereign-offline-stack]\r
\r
## ثلاث قواعد لهندسة الاعتمادية في الذكاء الاصطناعي\r
\r
- استخدام قاطع دائرة (Circuit Breaker) يكتشف الأعطال أو البطء الشديد خلال ثوانٍ ويحوّل تلقائياً للمسار البديل.\r
- وجود نموذج محلي احتياطي (Local Fallback) يتولى المهام الحرجة فوراً عند انقطاع الإنترنت أو المزود.\r
- تحديد سقف تكلفة وزمن لكل استعلام حتى لا تستنزف محاولات الإعادة الميزانية.\r
\r
> النظام الإنتاجي لا يفترض أن الـ API الخارجي سيعمل 100% من الوقت، بل يُصمَّم ليبقى واقفاً حتى عند تعطله.\r
\r
---EN---\r
\r
If your sales or operations workflow depends on a single external LLM endpoint, a two-hour provider outage halts your entire floor.\r
\r
[diagram:sovereign-offline-stack]\r
\r
## Three Resilience Rules for Enterprise AI\r
\r
- Place a deterministic circuit breaker that detects elevated error rates or timeouts in seconds and reroutes automatically.\r
- Keep a local fallback model ready for critical tasks when external networks or cloud APIs degrade.\r
- Cap retries, latency budgets, and token spend per request so transient faults never cascade.\r
\r
> Production systems never assume external APIs stay up 100% of the time; they are engineered to degrade gracefully.\r
`,kx=`---\r
slug: multi-agent-workflows-when-they-help\r
status: published\r
publishDate: "2027-02-11"\r
category: fde\r
featured: false\r
cover: "/assets/articles/cover-fde-engineering.jpg"\r
title_ar: "من الوكيل الواحد لفرق الوكلاء المتعاونين (Multi-Agent): متى يفيد التعقيد ومتى يضر؟"\r
title_en: "Single Agent vs. Multi-Agent Workflows: When Added Complexity Pays Off"\r
excerpt_ar: "معيار عملي يحدد متى يكفي مسار منظم واحد ومتى تحتاج فعلاً لتقسيم العمل بين عدة وكلاء متخصصين."\r
excerpt_en: "A practical decision rule for knowing when a single structured workflow beats a complex multi-agent orchestration."\r
readTime_ar: "4 دقائق قراءة"\r
readTime_en: "4 min read"\r
relatedUrl: "https://nisronix.com"\r
relatedLabel: "nisronix.com"\r
---\r
الترند الحالي بيدفع ناس كتير لبناء 6 وكلاء ذكاء اصطناعي يتكلموا مع بعض لحل مهمة كان ممكن خطوة واحدة منظمة تحلها في ثانيتين وبربع التكلفة.\r
\r
[diagram:fde-vs-traditional]\r
\r
## متى نختار وكيل واحد ومتى نقسّم الأدوار؟\r
\r
| السيناريو | الاختيار الأفضل | السبب الهندسي |\r
|---|---|---|\r
| استخراج بيانات أو رد CRM مباشر | مسار منظم + وكيل واحد | أسرع، أرخص، وأسهل في التتبع |\r
| مراجعة عقود معقّدة أو بحث متعدد المصادر | وكيل تنفيذ + وكيل تدقيق مستقل | فصل التنفيذ عن المراجعة يقلل الهلوسة |\r
| عمليات مالية وقانونية حساسة | كود حتمي + موافقة بشرية | لا تُترك القرارات الحساسة لنقاش مفتوح بين نماذج |\r
\r
> التعقيد المعماري ليس ميزة؛ كل وكيل إضافي تضيفه يجب أن يثبت أنه يرفع الدقة بشكل مقاس.\r
\r
---EN---\r
\r
Current hype pushes teams to chain six autonomous agents together for a task a single deterministic workflow solves in two seconds at a quarter of the cost.\r
\r
[diagram:fde-vs-traditional]\r
\r
## When to Keep It Simple vs. Split Roles\r
\r
| Scenario | Recommended Pattern | Engineering Rationale |\r
|---|---|---|\r
| Extraction or CRM replies | Structured workflow + single agent | Lower latency, lower cost, clear debugging |\r
| Complex contract review | Executor + independent verifier agent | Separating drafting from auditing reduces errors |\r
| Financial & statutory ops | Deterministic code + human sign-off | High-stakes logic must not rely on agent debates |\r
\r
> Architectural complexity is a cost, not a trophy; every added agent must earn its place with measurable accuracy gains.\r
`,Lx=`---\r
slug: measuring-ai-roi-before-building\r
status: published\r
publishDate: "2027-02-15"\r
category: fde\r
featured: false\r
cover: "/assets/articles/cover-sovereign-ai.jpg"\r
title_ar: "كيف تحسب العائد على الاستثمار (ROI) لمشروع ذكاء اصطناعي قبل ما تبدأ فيه؟"\r
title_en: "How to Calculate Enterprise AI ROI Before Writing Line One of Code"\r
excerpt_ar: "معادلة بسيطة وواقعية تساعد المدير التنفيذي والمهندس على تقييم جدوى أي مشروع ذكاء اصطناعي بالأرقام."\r
excerpt_en: "A straightforward financial framework for evaluating whether an enterprise AI initiative will actually pay back."\r
readTime_ar: "4 دقائق قراءة"\r
readTime_en: "4 min read"\r
relatedUrl: "https://nisronix.com"\r
relatedLabel: "nisronix.com"\r
---\r
أنجح مشاريع الذكاء الاصطناعي تبدأ بجدول أرقام بسيط مش بعرض شرائح مبهر. قبل ما تكتب سطر كود، اسأل ثلاثة أسئلة مالية واضحة: كم ساعة موظف بنوفّر شهرياً؟ كم عميل إضافي بنلحق نرد عليه؟ وكم تكلفة التشغيل المستمرة بعد الإطلاق؟\r
\r
[diagram:local-vs-cloud-tco]\r
\r
## المعادلة الميدانية السريعة\r
\r
- احسب التكلفة الحالية للعملية اليدوية (ساعات الفريق + نسبة الأخطاء + الفرص الضائعة بسبب بطء الرد).\r
- احسب التكلفة الكلية للحل لمدة 12 شهراً (البناء + الخوادم أو الـ APIs + الصيانة وتدريب الفريق).\r
- لا تبدأ إلا في المشاريع التي تغطي تكلفتها خلال 3 إلى 9 أشهر بأثر واضح يقيسه مدير التشغيل بنفسه.\r
\r
> المشروع الذي لا تستطيع قياس أثره في جدول بسيط، لن تستطيع إثبات نجاحه للإدارة بعد 6 أشهر.\r
\r
---EN---\r
\r
The strongest enterprise AI projects begin with a simple spreadsheet, not a flashy deck. Before writing code, answer three concrete financial questions: how many staff hours are saved monthly, how much revenue is recovered through faster response, and what is the ongoing 12-month operating cost?\r
\r
[diagram:local-vs-cloud-tco]\r
\r
## The Quick Field Formula\r
\r
- Measure the baseline manual cost (staff hours, error rework, and leads lost to slow replies).\r
- Sum the full 12-month TCO (build, hosting or API usage, monitoring, and team onboarding).\r
- Prioritize workflows that pay back inside 3 to 9 months with metrics the operations lead can verify directly.\r
\r
> If you cannot measure an AI project's impact in a simple table before launch, you will not be able to defend it six months later.\r
`,Ux=`---\r
slug: day-2-operations-after-handover\r
status: published\r
publishDate: "2027-02-18"\r
category: fde\r
featured: false\r
cover: "/assets/articles/cover-erp-bridge.jpg"\r
title_ar: "تسليم اليوم الثاني (Day-2 Operations): كيف يضمن المهندس إن النظام يشتغل بكفاءة بعد ما يمشي؟"\r
title_en: "Day-2 Operations: Keeping Deployed AI Systems Reliable After Handover"\r
excerpt_ar: "ليه كتير من الأنظمة بتتدهور بعد شهرين من التسليم، وإيه التجهيزات اللي بتخلي النظام يعيش ويكبر بسلاسة."\r
excerpt_en: "Why deployed systems degrade weeks after launch and the operational runbooks, telemetry, and ownership practices that prevent decay."\r
readTime_ar: "4 دقائق قراءة"\r
readTime_en: "4 min read"\r
relatedUrl: "https://nisronix.com"\r
relatedLabel: "nisronix.com"\r
---\r
الاختبار الحقيقي لأي مهندس حلول مش يوم ما النظام يشتغل وهو واقف جنبه، بل بعد 90 يوماً لما تتغير ملفات العملاء ويحصل تحديث في نظام الشركة ويظل كل شيء يعمل بانضباط.\r
\r
[diagram:no-api-erp-bridge]\r
\r
## قائمة تسليم اليوم الثاني الأساسية\r
\r
- لوحة مراقبة مبسطة تظهر حالة الخدمة، وزمن الاستجابة، ونسبة الإجابات التي احتاجت تدخلاً بشرياً.\r
- دليل تشغيل وصيانة واضح (Runbook) باللغة التي يفهمها فريق الـ IT الداخلي.\r
- نسخ احتياطي آلي مجرَّب فعلياً ونسخ محفوظة من الإعدادات والـ Prompts.\r
\r
> التسليم الاحترافي يبدأ حين يتمكن فريق العميل من تشغيل النظام بثقة دون الاتصال بك كل صباح.\r
\r
---EN---\r
\r
The real test of a solutions engineer is not launch day while standing beside the server, but day 90 when document formats shift and internal tools update—and the system keeps running cleanly.\r
\r
[diagram:no-api-erp-bridge]\r
\r
## The Day-2 Handover Checklist\r
\r
- A clear operational dashboard tracking uptime, response latency, and human-escalation rates.\r
- A plain-language runbook written specifically for the client's internal IT team.\r
- Tested automated backups plus versioned prompts, schemas, and rollback procedures.\r
\r
> True professional handover means the client's team operates the system confidently without calling you every morning.\r
`,Bx=`---\r
slug: ai-in-proptech-and-real-estate-mena\r
status: published\r
publishDate: "2027-02-22"\r
category: enterprise-ai\r
featured: false\r
cover: "/assets/articles/cover-voice-automation.jpg"\r
title_ar: "الذكاء الاصطناعي في قطاع العقارات والـ PropTech: من متابعة العملاء لإدارة الأصول"\r
title_en: "Applied AI in MENA PropTech: From Lead Qualification to Asset Operations"\r
excerpt_ar: "أين يصنع الذكاء الاصطناعي فرقاً حقيقياً في شركات التطوير والوساطة العقارية في مصر والخليج بعيداً عن الدعاية."\r
excerpt_en: "Where applied AI creates real commercial returns for real estate developers and brokerages across Egypt and the GCC."\r
readTime_ar: "4 دقائق قراءة"\r
readTime_en: "4 min read"\r
relatedUrl: "https://nisronix.com"\r
relatedLabel: "nisronix.com"\r
---\r
قطاع العقارات في مصر والخليج من أسرع القطاعات استجابة للذكاء الاصطناعي العملي؛ لأن تأخر الرد على عميل مهتم لمدة ساعتين كافٍ لانتقاله إلى مطور منافس.\r
\r
[diagram:arabic-voice-whatsapp-flow]\r
\r
## ثلاثة تطبيقات عالية العائد في العقارات\r
\r
- تأهيل العملاء عبر واتساب والصوت باللهجة المحلية على مدار الساعة مع قراءة الوحدات والأسعار الحقيقية من الـ CRM.\r
- مطابقة تفضيلات العميل (الميزانية، الموقع، وخطط التقسيط) تلقائياً مع المخزون المتاح وتحديث المبيعات بملخص جاهز.\r
- إدارة عقود الإيجار والصيانة وتنبيهات الأقساط تلقائياً بدون تدخل يدوي متكرر.\r
\r
> في السوق العقاري، سرعة الرد الدقيقة والمربوطة بالمخزون الحقيقي تتحول مباشرة إلى مبيعات مغلقة.\r
\r
---EN---\r
\r
Real estate across Egypt and the GCC is one of the highest-ROI markets for applied AI: a two-hour delay replying to a qualified buyer often sends that deal to a competitor.\r
\r
[diagram:arabic-voice-whatsapp-flow]\r
\r
## Three High-ROI PropTech Applications\r
\r
- 24/7 dialect-aware WhatsApp and voice qualification grounded in live CRM unit availability and payment plans.\r
- Automated buyer-to-inventory matching that hands human brokers a crisp, verified closing brief.\r
- Proactive lease renewals, installment reminders, and maintenance triage integrated with property management systems.\r
\r
> In real estate, accurate real-time responsiveness tied to live inventory converts directly into closed deals.\r
`,Ix=`---\r
slug: ai-in-logistics-and-supply-chain-mena\r
status: published\r
publishDate: "2027-02-25"\r
category: enterprise-ai\r
featured: false\r
cover: "/assets/articles/cover-erp-bridge.jpg"\r
title_ar: "الذكاء الاصطناعي في اللوجستيات والشحن وسلاسل الإمداد في مصر والشرق الأوسط"\r
title_en: "Applied AI in MENA Logistics, Freight, and Supply Chain Operations"\r
excerpt_ar: "كيف تساعد الأتمتة واستخراج مستندات الشحن وتحديثات العملاء التلقائية شركات اللوجستيات على تقليل التأخير والتكلفة."\r
excerpt_en: "How automated customs document extraction, shipment tracking, and proactive client updates eliminate friction in MENA logistics."\r
readTime_ar: "4 دقائق قراءة"\r
readTime_en: "4 min read"\r
relatedUrl: "https://nisronix.com"\r
relatedLabel: "nisronix.com"\r
---\r
شركات الشحن وسلاسل الإمداد تتعامل يومياً مع مئات بوالص الشحن والفواتير التجارية ومستندات التخليص الجمركي، وخطأ واحد في رقم حاوية أو وزن إجمالي يوقف شحنة كاملة في الميناء.\r
\r
[diagram:no-api-erp-bridge]\r
\r
## أين يحقق الذكاء الاصطناعي أسرع أثر؟\r
\r
- استخراج ومطابقة بيانات بوالص الشحن والفواتير تلقائياً واكتشاف الفروق قبل التقديم الجمركي.\r
- إرسال تحديثات فورية للعملاء على واتساب عن حالة الشحنة دون إشغال فريق التشغيل بعشرات المكالمات المتكررة.\r
- تنبيه الإدارة مبكراً لأي تأخير متوقع في المسارات أو نقص مخزون في الفروع.\r
\r
> في اللوجستيات، توفير ساعة في مراجعة المستندات يمنع أياماً من غرامات الأرضيات والتأخير.\r
\r
---EN---\r
\r
Freight forwarders and supply chain operators process hundreds of bills of lading, commercial invoices, and customs declarations daily—where a single typo in a container ID can hold an entire shipment at port.\r
\r
[diagram:no-api-erp-bridge]\r
\r
## Fastest Operational Wins in Logistics\r
\r
- Automated extraction and cross-checking of shipping documents to flag mismatches before customs filing.\r
- Instant WhatsApp shipment status updates powered by live ERP tracking instead of manual status calls.\r
- Early anomaly alerts for route delays, port bottlenecks, and branch stockouts.\r
\r
> In logistics, catching one document discrepancy in minutes saves days of demurrage and client friction.\r
`,Hx=`---\r
slug: digital-forensics-and-legal-document-ai\r
status: published\r
publishDate: "2027-03-01"\r
category: enterprise-ai\r
featured: false\r
cover: "/assets/articles/cover-arabic-rag.jpg"\r
title_ar: "التحقيق الرقمي وفحص الملفات القانونية بالذكاء الاصطناعي المحلي دون تسريب"\r
title_en: "Local AI for Legal Review and Digital Forensics Without Cloud Exposure"\r
excerpt_ar: "كيف تساعد الأنظمة المعزولة مكاتب المحاماة وإدارات المراجعة في بناء خطوط زمنية ومقارنة العقود بأمان تام."\r
excerpt_en: "How offline enterprise AI helps legal and compliance teams build evidence timelines and diff contracts with complete confidentiality."\r
readTime_ar: "4 دقائق قراءة"\r
readTime_en: "4 min read"\r
relatedUrl: "https://nisronix.com"\r
relatedLabel: "nisronix.com"\r
---\r
مكاتب المحاماة وإدارات المراجعة الداخلية تتعامل مع أشد الملفات حساسية: عقود، مراسلات، محاضر، وأدلة رقمية لا يجوز بأي حال رفعها لخدمة سحابية خارجية.\r
\r
[diagram:arabic-pdf-pipeline]\r
\r
## ما الذي تقدمه الأدوات المحلية المنضبطة؟\r
\r
- مقارنة نسختين من عقد طويل (PDF/Word) وكشف التعديلات الدقيقة في البنود والأرقام خلال ثوانٍ.\r
- استخراج خط زمني موثق للأحداث من مئات المراسلات والمرفقات مع ربط كل سطر بمصدره الأصلي.\r
- تشغيل كامل أوفلاين داخل المكتب مع ضمان سلسلة التحقق (Chain of Custody) وسجلات التدقيق.\r
\r
> القاعدة في الملفات القانونية: لا قيمة لأي ملخص ذكي ما لم يُشِر بدقة إلى رقم الصفحة والفقرة الأصلية.\r
\r
---EN---\r
\r
Law firms and internal audit teams handle the most confidential artifacts in any organization—contracts, correspondence, and evidentiary archives that can never be uploaded to public cloud APIs.\r
\r
[diagram:arabic-pdf-pipeline]\r
\r
## What Local Deterministic Tools Deliver\r
\r
- Instant semantic and literal diffing across long Arabic/English PDF and Word contract revisions.\r
- Automated chronological evidence timelines across hundreds of files with exact source provenance.\r
- 100%-offline execution inside the firm's perimeter preserving strict confidentiality and audit trails.\r
\r
> In legal intelligence, an AI summary is worthless unless every claim links back to an exact page and clause.\r
`,Gx=`---\r
slug: factory-catalogs-and-instant-pricing-ai\r
status: published\r
publishDate: "2027-03-04"\r
category: enterprise-ai\r
featured: false\r
cover: "/assets/articles/cover-voice-automation.jpg"\r
title_ar: "كيف تحوّل كتالوجات المصانع والتسعير المعقّد إلى نظام ذكي يرد في ثوانٍ؟"\r
title_en: "Turning Complex Industrial Catalogs and Pricing Sheets Into Instant Quoting"\r
excerpt_ar: "مشكلة تأخر عروض الأسعار في المصانع والموزعين، وإزاي بنبني محرك تسعير منضبط مدعوم بالذكاء الاصطناعي."\r
excerpt_en: "How industrial manufacturers eliminate quoting delays by pairing natural-language inquiry intake with deterministic pricing engines."\r
readTime_ar: "4 دقائق قراءة"\r
readTime_en: "4 min read"\r
relatedUrl: "https://nisronix.com"\r
relatedLabel: "nisronix.com"\r
---\r
في كتير من المصانع وشركات التوزيع الصناعي، العميل يطلب عرض سعر لـ 15 صنف بمواصفات ومقاسات مختلفة، فيضطر مهندس المبيعات يقعد يومين يفتّش في 4 ملفات PDF وجداول أسعار قديمة.\r
\r
[diagram:no-api-erp-bridge]\r
\r
## الحل الهندسي الصحيح للتسعير الصناعي\r
\r
- الذكاء الاصطناعي يقرأ طلب العميل (سواء رسالة واتساب أو ملف إكسيل أو صوت) ويستخرج الأصناف والكميات والمواصفات.\r
- محرك تسعير حتمي يقرأ الأسعار الرسمية ونسب الخصم والمخزون الفعلي من قاعدة البيانات بدون أي اجتهاد أو هلوسة.\r
- يصدر عرض سعر مبدئي منسق ينتظر ضغطة اعتماد واحدة من مسؤول المبيعات خلال دقائق بدل يومين.\r
\r
> السرعة في إرسال عرض سعر دقيق هي نصف معركة إغلاق الصفقات الصناعية.\r
\r
---EN---\r
\r
In industrial manufacturing and distribution, a customer requests a quote for 15 technical SKUs—and sales engineers spend two days hunting across PDF catalogs and spreadsheets.\r
\r
[diagram:no-api-erp-bridge]\r
\r
## The Right Architecture for Industrial Quoting\r
\r
- AI parses the inbound WhatsApp message, email, or Excel BOQ into normalized SKU specs and quantities.\r
- A deterministic pricing engine fetches live rates, volume tiers, and stock availability with zero hallucinated math.\r
- A formatted draft quote lands in the sales rep's queue for one-click approval in minutes instead of days.\r
\r
> Delivering an accurate quote first wins half the industrial sales battle.\r
`,qx=`---\r
slug: technological-national-security-explained\r
status: published\r
publishDate: "2027-03-08"\r
category: policy\r
featured: false\r
cover: "/assets/articles/cover-tech-policy.jpg"\r
title_ar: "الأمن القومي التكنولوجي بلغة بسيطة: ليه حماية البيانات قضية اقتصاد وأمن وطني؟"\r
title_en: "Technological National Security Explained Simply: Why Data Protection Is Economic Security"\r
excerpt_ar: "توضيح عملي لارتباط امتلاك البنية الرقمية وحماية بيانات المؤسسات باستقرار الاقتصاد والقرار الوطني."\r
excerpt_en: "A clear look at why owning resilient digital infrastructure and protecting institutional data directly anchors national economic security."\r
readTime_ar: "4 دقائق قراءة"\r
readTime_en: "4 min read"\r
relatedUrl: "https://moshaban.me/vision/"\r
relatedLabel: "الرؤية والملفات"\r
---\r
مفهوم الأمن القومي اليوم لم يعد يقتصر على الحدود الجغرافية فقط؛ بل امتد ليشمل سلاسل البرمجيات، ومراكز البيانات، وأنظمة الدفع، وبيانات الصحة والطاقة والضرائب.\r
\r
[diagram:sovereign-offline-stack]\r
\r
## ثلاثة أعمدة عملية للأمن التكنولوجي\r
\r
- توطين الكفاءات الهندسية القادرة على بناء وصيانة الأنظمة الحرجة محلياً.\r
- تقليل الاعتماد الأحادي على خدمات مغلقة خارجية في الملفات الحساسة والبيانات السيادية.\r
- رفع الوعي السيبراني داخل المؤسسات غير التقنية لأن أغلب الاختراقات تبدأ بخطأ بشري بسيط.\r
\r
> الدولة والمؤسسة التي تملك أدواتها وتفهم أنظمتها من الداخل هي الأكثر قدرة على حماية قرارها واقتصادها.\r
\r
---EN---\r
\r
National security today extends well beyond physical borders into software supply chains, data centers, payment rails, and energy, healthcare, and tax infrastructure.\r
\r
[diagram:sovereign-offline-stack]\r
\r
## Three Practical Pillars of Tech Security\r
\r
- Developing domestic engineering talent capable of building and auditing critical systems locally.\r
- Avoiding single-vendor external dependency for sensitive institutional and sovereign data.\r
- Raising everyday cybersecurity awareness inside non-technical teams, where most breaches begin.\r
\r
> Nations and organizations that understand and control their core digital systems are far better positioned to safeguard their economies.\r
`,Yx=`---\r
slug: govtech-reengineering-citizen-services\r
status: published\r
publishDate: "2027-03-11"\r
category: policy\r
featured: false\r
cover: "/assets/articles/cover-pdpl-compliance.jpg"\r
title_ar: "التحول الرقمي الحكومي: كيف ننتقل من رقمنة الأوراق إلى إعادة هندسة الخدمة للمواطن؟"\r
title_en: "GovTech Modernization: Moving From Digitized Paperwork to Re-Engineered Citizen Services"\r
excerpt_ar: "الفرق الجوهري بين تصوير استمارة ورقية على الإنترنت وبين تبسيط الإجراء نفسه بحيث ينجز المواطن خدمته في دقائق."\r
excerpt_en: "Why putting a paper form online is not digital transformation, and how workflow redesign cuts friction for citizens and staff alike."\r
readTime_ar: "4 دقائق قراءة"\r
readTime_en: "4 min read"\r
relatedUrl: "https://moshaban.me/vision/"\r
relatedLabel: "الرؤية والملفات"\r
---\r
أخطر فخ في التحول الرقمي الحكومي هو نقل نفس التعقيد الورقي والـ 7 توقيعات إلى موقع إلكتروني بطيء. المواطن لا يشعر بنجاح التحول الرقمي إلا حين يقل عدد الزيارات والمستندات المكررة.\r
\r
[diagram:no-api-erp-bridge]\r
\r
## مبادئ إعادة هندسة الخدمة الرقمية\r
\r
- قاعدة «اطلب المستند مرة واحدة» (Once-Only Principle): الربط الآمن بين الجهات يغني المواطن عن إعادة تقديم بيانات تملكها الدولة بالفعل.\r
- تصميم الخدمة مع الموظف الذي ينفذها يومياً لضمان سلاسة الاعتماد وتقليل الاختناقات.\r
- قياس زمن إنهاء الخدمة قبل وبعد التحول كمعيار النجاح الوحيد.\r
\r
> التحول الرقمي الحقيقي يختصر الإجراء ويحترم وقت المواطن والموظف معاً.\r
\r
---EN---\r
\r
The biggest trap in public-sector digitization is copying a seven-signature paper bottleneck onto a slow web portal. Citizens only feel digital transformation when redundant visits and duplicate paperwork disappear.\r
\r
[diagram:no-api-erp-bridge]\r
\r
## Principles of Service Re-Engineering\r
\r
- The Once-Only Principle: secure inter-agency integration eliminates forcing citizens to re-submit records the state already holds.\r
- Co-designing workflows with frontline civil servants to remove operational bottlenecks.\r
- Measuring end-to-end service completion time before and after deployment as the primary KPI.\r
\r
> Real digital transformation simplifies the underlying process and respects both citizens' and civil servants' time.\r
`,Vx=`---\r
slug: syndicates-and-engineers-in-ai-era\r
status: published\r
publishDate: "2027-03-15"\r
category: policy\r
featured: false\r
cover: "/assets/articles/cover-tech-policy.jpg"\r
title_ar: "دور النقابات المهنية في مواكبة ثورة الذكاء الاصطناعي وحماية مستقبل المهندسين"\r
title_en: "The Role of Engineering Syndicates in Navigating the AI Era"\r
excerpt_ar: "كيف تتحول النقابات المهنية من مجرد جهات خدمية إلى منصات عملية لتأهيل المهندسين وربطهم بالتقنيات الحديثة."\r
excerpt_en: "How professional engineering syndicates can evolve into active technical hubs that upskill engineers and modernize member services."\r
readTime_ar: "4 دقائق قراءة"\r
readTime_en: "4 min read"\r
relatedUrl: "https://moshaban.me/initiatives/"\r
relatedLabel: "المبادرات والأعمال"\r
---\r
النقابات المهنية، وفي مقدمتها نقابة المهندسين، تمتلك شبكة هائلة من الخبرات والكوادر الشابة. التحدي اليوم هو تحويل هذا الثقل إلى مسارات تأهيل حقيقية تواكب سرعة سوق الذكاء الاصطناعي والتحول الرقمي.\r
\r
[diagram:university-to-industry-bridge]\r
\r
## ثلاث مبادرات عملية داخل العمل النقابي\r
\r
- رقمنة الخدمات النقابية بالكامل لتسهيل الإجراءات على مئات الآلاف من المهندسين في كل المحافظات.\r
- تنظيم مسارات تدريبية تطبيقية متخصصة لكل شعبة هندسية حول توظيف الذكاء الاصطناعي في التصميم والتشغيل والإنتاج.\r
- ربط المهندسين الشباب بالشركات الصناعية ورواد الأعمال عبر منصات توظيف ومشاريع حقيقية.\r
\r
> النقابة القوية في العصر الرقمي هي التي تضيف قيمة مهنية ومعرفية حقيقية لمهندسها كل عام.\r
\r
---EN---\r
\r
Professional syndicates—led by the Syndicate of Engineers—bring together vast domain expertise and young engineering talent. The opportunity today is turning that network into practical modernization and upskilling tracks.\r
\r
[diagram:university-to-industry-bridge]\r
\r
## Three Concrete Syndicate Priorities\r
\r
- End-to-end digitization of member services to save time for engineers across every governorate.\r
- Discipline-specific applied AI workshops tailored to mechatronics, civil, electrical, and industrial engineers.\r
- Connecting young graduates directly to industrial groups and technology founders through structured initiatives.\r
\r
> A modern syndicate earns member loyalty by delivering tangible technical and career value every single year.\r
`,Xx=`---\r
slug: technology-for-non-engineering-students\r
status: published\r
publishDate: "2027-03-18"\r
category: youth\r
featured: false\r
cover: "/assets/articles/cover-youth-education.jpg"\r
title_ar: "ليه التكنولوجيا النهاردة ضرورية لطالب الإعلام والسياسة والاقتصاد والتجارة مش للمهندسين بس؟"\r
title_en: "Why Technology Literacy Matters Just as Much for Media, Economics, and Law Students"\r
excerpt_ar: "أكبر خطأ يقع فيه طلاب الكليات النظرية هو تصور إن الذكاء الاصطناعي والبيانات «شغل مهندسين فقط»."\r
excerpt_en: "Why non-engineering graduates who master data and AI workflows gain a decisive advantage in media, policy, finance, and law."\r
readTime_ar: "4 دقائق قراءة"\r
readTime_en: "4 min read"\r
relatedUrl: "https://moshaban.me/media/"\r
relatedLabel: "المركز الإعلامي"\r
---\r
في كل لقاء مع شباب الجامعات بكرر نفس الفكرة: التكنولوجيا ما بقتش تخصصاً منعزلاً داخل كلية الهندسة والحاسبات؛ هي بقت «لغة العمل الأساسية» في الإعلام والاقتصاد والقانون والسياسة والإدارة.\r
\r
[diagram:university-to-industry-bridge]\r
\r
## كيف يرفع الطالب غير الهندسي قيمته في السوق؟\r
\r
- طالب الاقتصاد والتجارة: تحليل البيانات وأتمتة التقارير المالية وفهم أدوات الـ BI والذكاء الاصطناعي.\r
- طالب الإعلام والسياسة: التحقق من المصادر، وفهم الخوارزميات وصناعة الرأي العام، وأمن المعلومات.\r
- طالب القانون: فهم عقود البرمجيات، وقوانين حماية البيانات (PDPL)، والملكية الفكرية الرقمية.\r
\r
> الشاب اللي بيجمع بين تخصصه الإنساني أو التجاري وبين فهم عملي للتكنولوجيا بيكون الأندر والأكثر طلباً في أي مؤسسة.\r
\r
---EN---\r
\r
In every university talk I repeat the same message: technology is no longer isolated inside engineering faculties—it has become the operating language of media, economics, law, policy, and management.\r
\r
[diagram:university-to-industry-bridge]\r
\r
## How Non-Engineering Students Gain an Immediate Edge\r
\r
- Economics & Commerce: data analysis, automated financial reporting, BI dashboards, and applied AI tools.\r
- Media & Political Science: digital verification, audience analytics, platform dynamics, and information security.\r
- Law: software licensing, data protection compliance (PDPL), and digital intellectual property.\r
\r
> Professionals who combine domain mastery in business, law, or media with practical tech fluency are among the most valuable people in any room.\r
`,Qx=`---\r
slug: lessons-from-founding-techno-egypt\r
status: published\r
publishDate: "2027-03-22"\r
category: youth\r
featured: false\r
cover: "/assets/articles/cover-youth-education.jpg"\r
title_ar: "دروس من تأسيس مبادرة «تكنو إيجيبت»: إزاي تبني مجتمعاً شبابياً يطلع نتائج حقيقية؟"\r
title_en: "Lessons From Founding Techno Egypt: Building a Youth Tech Community That Delivers"\r
excerpt_ar: "خلاصة تجربة ميدانية في إطلاق مبادرة شبابية تقنية وربطها بخبراء من أكثر من 20 جامعة وشراكات دولية."\r
excerpt_en: "Practical lessons from building Techno Egypt—from structuring hands-on workshops to partnering with IEEE and 45+ industry experts."\r
readTime_ar: "4 دقائق قراءة"\r
readTime_en: "4 min read"\r
relatedUrl: "https://moshaban.me/initiatives/"\r
relatedLabel: "مبادرة تكنو إيجيبت"\r
---\r
إطلاق مبادرة شبابية سهل في أول أسبوع، لكن الاستمرار وتقديم محتوى عملي يترك أثراً حقيقياً في آلاف الطلاب هو التحدي الأصعب. من تجربة تأسيس «تكنو إيجيبت» وتنظيم ورش ومسابقات مع IEEE وخبراء من أكثر من 20 جامعة، هذه أهم 4 دروس تعلّمتها على الأرض:\r
\r
[diagram:university-to-industry-bridge]\r
\r
## أربعة دروس لبناء مبادرة شبابية ناجحة\r
\r
- ابدأ باحتياج واضح ومحدد (التطبيق العملي وسوق العمل) مش مجرد محاضرات تحفيزية عامة.\r
- استعن بخبراء يعملون فعلياً في الصناعة عشان الطالب يسمع واقع الشغل مش تنظير الكتب.\r
- الشراكات المؤسسية (IEEE، الجامعات، والوزارات) تضاعف الأثر وتفتح أبواباً حقيقية للشباب.\r
- قِس نجاح الفعالية بعدد المشاريع والفرص اللي خرجت منها مش بس بعدد صور القاعة.\r
\r
> المبادرة الصادقة تعيش وتكبر حين يشعر كل طالب حضرها إنه خرج بمهارة حقيقية يقدر يشتغل بها.\r
\r
---EN---\r
\r
Launching a student initiative is easy in week one; sustaining real applied value across thousands of students is the hard part. From founding Techno Egypt and running workshops with IEEE and 45+ experts across 20+ Egyptian universities, four lessons stand out:\r
\r
[diagram:university-to-industry-bridge]\r
\r
## Four Lessons for Impactful Youth Initiatives\r
\r
- Anchor every event on one concrete skill gap rather than generic motivational talks.\r
- Bring practitioners who ship real systems daily so students hear field reality, not textbook theory.\r
- Institutional partnerships (IEEE, universities, ministries) multiply reach and open real career doors.\r
- Measure impact by shipped projects and opportunities unlocked, not just auditorium photos.\r
\r
> A community endures when every student walks out with a usable skill they did not have that morning.\r
`,Px=`---\r
slug: postgres-vs-vector-databases-for-ai\r
status: published\r
publishDate: "2027-03-25"\r
category: engineering\r
featured: false\r
cover: "/assets/articles/cover-arabic-rag.jpg"\r
title_ar: "قواعد البيانات الحديثة للذكاء الاصطناعي: متى تكفي PostgreSQL ومتى تحتاج Vector Database منفصلة؟"\r
title_en: "PostgreSQL + pgvector vs. Dedicated Vector Databases: Making the Right Call"\r
excerpt_ar: "مقارنة هندسية صريحة لتقليل تعقيد البنية التحتية في مشاريع الذكاء الاصطناعي المؤسسية."\r
excerpt_en: "An honest architectural comparison helping teams avoid unnecessary infrastructure sprawl when building enterprise RAG."\r
readTime_ar: "4 دقائق قراءة"\r
readTime_en: "4 min read"\r
relatedUrl: "https://github.com/m0shaban"\r
relatedLabel: "github.com/m0shaban"\r
---\r
كتير من الفرق التقنية بتضيف قاعدة بيانات متجهات منفصلة في أول يوم مشروع، فتلاقي نفسها فجأة بتدير نظامين منفصلين وتزامن صلاحيات المستخدمين بينهما وتدفع فاتورتي استضافة على حجم بيانات لا يتجاوز مئات الآلاف من الفقرات.\r
\r
[diagram:arabic-pdf-pipeline]\r
\r
## مقارنة عملية لاتخاذ القرار\r
\r
| المعيار | PostgreSQL + pgvector | قاعدة متجهات منفصلة (Dedicated) |\r
|---|---|---|\r
| عزل الصلاحيات (RBAC) | في نفس الاستعلام (JOIN مباشر) | يحتاج مزامنة معقدة للـ Metadata |\r
| البحث الهجين (BM25 + Vector) | مدمج بسلاسة في قاعدة واحدة | يتطلب طبقة دمج إضافية غالباً |\r
| حجم البيانات الأمثل | حتى عشرات الملايين مع فهرسة HNSW | مئات الملايين ومليارات المتجهات الموزعة |\r
| سهولة التشغيل الأوفلاين | ممتازة وبسيطة جداً | تتطلب إدارة عنقود إضافي |\r
\r
> ابدأ بـ PostgreSQL + \`pgvector\` وغطّي 95% من حالات الشركات ببساطة وأمان، ولا تنتقل لنظام منفصل إلا حين يفرض عليك حجم البيانات ذلك فعلاً.\r
\r
---EN---\r
\r
Many teams add a standalone vector database on day one, immediately inheriting dual-database sync bugs, duplicated RBAC filtering, and extra hosting bills for datasets that fit easily in a single relational node.\r
\r
[diagram:arabic-pdf-pipeline]\r
\r
## Practical Architecture Comparison\r
\r
| Criterion | PostgreSQL + pgvector | Dedicated Vector Database |\r
|---|---|---|\r
| RBAC & Tenant Filtering | Single transactional SQL JOIN | Requires continuous metadata sync |\r
| Hybrid Search (BM25 + Vector) | Native inside one engine | Often needs external fusion layer |\r
| Sweet Spot Scale | Up to tens of millions via HNSW | Hundreds of millions to billions distributed |\r
| Offline Enterprise Ops | Simple, battle-tested | Extra cluster to secure and maintain |\r
\r
> Start with PostgreSQL + \`pgvector\` to cover 95% of enterprise workloads cleanly; only add a dedicated vector cluster when measured scale truly demands it.\r
`,Fx=`---\r
slug: applied-ai-engineer-roadmap-2027\r
status: published\r
publishDate: "2027-03-29"\r
category: engineering\r
featured: false\r
cover: "/assets/articles/cover-opensource-docs.jpg"\r
title_ar: "خريطة مهارات مهندس الذكاء الاصطناعي التطبيقي في 2027: ما الذي سيبقى وما الذي سيختفي؟"\r
title_en: "The Applied AI Engineer Skills Map for 2027: What Endures and What Fades"\r
excerpt_ar: "خارطة طريق عملية للمهارات الهندسية الأساسية اللي بتصنع فارقاً حقيقياً في سوق الذكاء الاصطناعي خلال السنوات القادمة."\r
excerpt_en: "A grounded roadmap separating durable systems-engineering fundamentals from short-lived prompt tricks heading into 2027."\r
readTime_ar: "4 دقائق قراءة"\r
readTime_en: "4 min read"\r
relatedUrl: "https://github.com/m0shaban"\r
relatedLabel: "github.com/m0shaban"\r
---\r
الأدوات والمكتبات في الذكاء الاصطناعي بتتغير كل ثلاثة أشهر، لكن المهارات الهندسية اللي بتخلي الشركات تعتمد عليك وتدفع لك بسخاء ثابتة وواضحة.\r
\r
[diagram:mcp-rbac-guard]\r
\r
## المهارات الخمس التي ستصمد في 2027 وما بعدها\r
\r
- **هندسة البيانات وتنظيفها:** فهم المستندات والجداول واللغة العربية والبحث الهجين.\r
- **الأمان والصلاحيات الحتمية:** RBAC، وحماية الأوامر، وعزل البيانات، والتشغيل المحلي الآمن.\r
- **الاختبار والتقييم المقاس (Evals & Zero-Mock Testing):** إثبات الدقة والسرعة والتكلفة بالأرقام.\r
- **التكامل الميداني مع أنظمة الواقع:** ربط الذكاء الاصطناعي بالـ ERP والـ CRM والقنوات التشغيلية.\r
- **كتابة المواصفات والتواصل مع صناع القرار:** تحويل مشكلة تجارية غامضة لنظام واضح يعمل كل يوم.\r
\r
> النماذج تتطور كل شهر، لكن المهندس الذي يعرف كيف يحوّل النموذج إلى نظام آمن ومربح يظل هو العملة الأندر في السوق.\r
\r
---EN---\r
\r
AI frameworks churn every quarter, yet the underlying engineering skills enterprises actually pay for remain remarkably durable.\r
\r
[diagram:mcp-rbac-guard]\r
\r
## Five Skills That Will Endure Through 2027\r
\r
- **Data & Document Engineering:** Clean extraction, Arabic/multilingual normalization, and hybrid retrieval.\r
- **Deterministic Security:** RBAC, prompt-injection defense, PII redaction, and offline deployment.\r
- **Evaluation & Zero-Mock Testing:** Proving accuracy, latency, and unit economics with hard numbers.\r
- **Field Integration:** Connecting AI cleanly into real ERPs, CRMs, and daily staff workflows.\r
- **Specification & Executive Clarity:** Turning ambiguous business pain into resilient shipped software.\r
\r
> Models evolve every month, but engineers who turn models into secure, profitable production systems remain the rarest asset in technology.\r
`,Zx=`---\r
slug: arab-cyber-physical-systems-morocco-egypt\r
status: published\r
publishDate: "2026-12-22"\r
category: perspectives\r
featured: true\r
cover: "/assets/articles/cover-arab-cps-integration.jpg"\r
sourceNote_ar: "رؤية شخصية مستخلصة من تجربتي في ملف التحول الرقمي بمؤتمر الاستثمار المصري المغربي وتكريم غرفة التجارة والصناعة بالدار البيضاء سطات"\r
sourceNote_en: "Personal perspective from leading the digital transformation track at the Egyptian-Moroccan Investment Conference and Casablanca-Settat recognition"\r
title_ar: "المعادلة العربية المفقودة: كيف نبني أنظمة سيبرانية-فيزيائية عربية بتكامل الصناعة والذكاء الاصطناعي؟"\r
title_en: "The Missing Arab Equation: Building Arab Cyber-Physical Systems Through Industrial and AI Integration"\r
excerpt_ar: "من تجربة مؤتمر الاستثمار المصري المغربي: لماذا لن نحقق السيادة التقنية كجزر منعزلة، وكيف نجمع التصنيع الثقيل بالعقول البرمجية والذكاء الاصطناعي في معادلة عربية واحدة."\r
excerpt_en: "Reflections from the Egyptian-Moroccan Investment Conference on why isolated markets fail, and how combining localized heavy manufacturing with AI software unlocks Arab Cyber-Physical Systems."\r
readTime_ar: "6 دقائق قراءة"\r
readTime_en: "6 min read"\r
relatedUrl: "https://moshaban.me/vision/"\r
relatedLabel: "الرؤية والملفات"\r
---\r
لما كنت بنظّم ملف التحول الرقمي ضمن فعاليات **مؤتمر الاستثمار المصري المغربي** وتشرفت بتكريم **المملكة المغربية وغرفة التجارة والصناعة والخدمات لجهة الدار البيضاء سطات**، لاحظت حاجة أعمق بكتير من مجرد تبادل تجاري تقليدي بين دولتين عربيتين. لاحظت إننا كعالم عربي بنملك قطعتين أساسيتين من أهم معادلة تكنولوجية في القرن الحادي والعشرين، لكن كل قطعة شغالة في جزيرة لوحدها.\r
\r
في المغرب، هناك بنية صناعية ثقيلة ومتميزة استطاعت توطين سلاسل إمداد حقيقية في صناعة السيارات والطيران والمكونات الميكانيكية الدقيقة. وفي مصر، هناك قاعدة بشرية ضخمة من المهندسين والمبرمجين وباحثي الذكاء الاصطناعي والشركات الناشئة القادرة على بناء برمجيات وأنظمة ذكية بتكلفة تنافسية وجودة عالية.\r
\r
## لماذا لا تكفي الصناعة وحدها ولا البرمجيات وحدها؟\r
\r
العالم الصناعي النهارده تجاوز مرحلة «المصنع الميكانيكي المعزول» وتجاوز كمان مرحلة «التطبيق البرمجي المعزول». القيمة الاقتصادية الحقيقية والتفوق التكنولوجي بقوا في منطقة التقاطع: **الأنظمة السيبرانية-الفيزيائية (Cyber-Physical Systems - CPS)**، يعني آلات وخطوط إنتاج ومعدات حقيقية متصلة بأجهزة استشعار ونماذج ذكاء اصطناعي محلية (Edge AI) تراقب وتحلل وتقرر في أجزاء من الثانية.\r
\r
- **التصنيع الثقيل بدون طبقة ذكاء وبرمجيات محلية:** يظل معتمداً على أنظمة تحكم وتشغيل مستوردة، ويفقد الجزء الأكبر من هامش الربح المضاف في مرحلة التشغيل والصيانة الذكية.\r
- **البرمجيات والذكاء الاصطناعي بدون مصانع وخطوط إنتاج حقيقية:** تظل محصورة في تطبيقات استهلاكية أو نماذج تجريبية بعيدة عن العمق الصناعي والأمن القومي الإنتاجي.\r
\r
> الصناعة الثقيلة وتوطين الهاردوير في المغرب + العقول البرمجية والذكاء الاصطناعي في مصر = أنظمة سيبرانية-فيزيائية عربية قادرة تنافس أكبر الكيانات التكنولوجية في العالم. مستقبلنا الحقيقي في السيادة التقنية، وده مستحيل يتحقق طول ما بنشتغل في جزر منعزلة.\r
\r
## من الثورة الصناعية الرابعة إلى الخامسة: المحرك وعجلة القيادة\r
\r
في نقاشاتنا الهندسية حول مستقبل المصانع في المنطقة العربية، دايماً بفرق بين مفهومين الناس بتخلط بينهم:\r
\r
| البُعد التشغيلي | الثورة الصناعية الرابعة (Industry 4.0) | الثورة الصناعية الخامسة (Industry 5.0) |\r
|---|---|---|\r
| الدور داخل المصنع | المحرك (الأتمتة، إنترنت الأشياء، البيانات الضخمة) | عجلة القيادة (الإنسان في المركز، المرونة، الاستدامة) |\r
| الهدف الأساسي | رفع الكفاءة القصوى وتقليل التدخل البشري | بناء منظومة مرنة تتحمل الأزمات وتخدم الإنسان |\r
| نقطة الضعف الشائعة | هشاشة تشغيلية لو تعطل جزء أو تغيّر السوق فجأة | تحتاج هندسة متوازنة تجمع الروبوتات التعاونية والتوائم الرقمية |\r
| العائد الاستراتيجي | تضمن بقاءك داخل المنافسة | تضمن قيادتك للمستقبل بمنتج عربي متكامل |\r
\r
الكفاءة القصوى بدون مرونة بشرية بتنتج هشاشة تشغيلية. لذلك لما نتكلم عن تكامل صناعي وتقني بين مصر والمغرب والخليج، الهدف مش استبدال العامل أو المهندس، بل تزويده بأدوات **التوأم الرقمي (Digital Twin)** والرؤية الحاسوبية الطرفية والبرمجيات الصناعية اللي ترفع جودة الإنتاج وتقلل الهدر.\r
\r
## ثلاث خطوات عملية للخروج من «الجزر المنعزلة»\r
\r
عشان الكلام ما يفضلش في إطار التمنيات أو بيانات المؤتمرات، فيه ثلاث مسارات عملية نقدر نشتغل عليها فوراً كشركات ومهندسين ومؤسسات:\r
\r
### 1. فرق هندسية مشتركة لحل مشاكل مصانع حقيقية\r
بدل ما كل دولة تشتري نظام إدارة مصانع أو فحص جودة بالرؤية الحاسوبية من مورد أجنبي بتكلفة ضخمة، نقدر نجمع مهندسي الميكاترونكس والإنتاج مع فرق الذكاء الاصطناعي والبرمجيات لتطوير وحدات فحص جودة وصيانة تنبؤية عربية مجرّبة على خطوط إنتاج فعلية.\r
\r
### 2. بنية تحتية صناعية تعمل أوفلاين (Edge & On-Premise)\r
المصنع الحديث لا يقبل إن خط الإنتاج يتوقف لو الإنترنت فصل أو لو شركة سحابية غيّرت سياستها. بناء الأنظمة الصناعية الذكية على خوادم طرفية داخل المصنع بيضمن سرعة الاستجابة ويحمي أسرار التصميم والإنتاج.\r
\r
### 3. توحيد المواصفات وتبادل الكوادر الشابة\r
تعاون غرف التجارة، ونقابات المهندسين، والمبادرات الشبابية التقنية بين مصر والمغرب والخليج يخلق سوقاً عربياً واحداً كبيراً يكفي لتمويل البحث والتطوير بدل ما كل شركة ناشئة تختنق داخل سوق محلي محدود.\r
\r
العمل على الأرض علّمني إن القدرات موجودة فعلاً بين إيدينا، لكن الفارق كله في **إرادة الربط والتنفيذ المشترك**. وربنا يوفقنا جميعاً نكون جزءاً صادقاً من الجسر ده.\r
\r
---EN---\r
While organizing the digital transformation track during the **Egyptian-Moroccan Investment Conference** and receiving an honor shield from the **Kingdom of Morocco and the Casablanca-Settat Chamber of Commerce and Industry**, one realization stood out far beyond conventional trade agreements. Across the Arab world, we already hold both halves of the defining technological equation of this century, yet each half still operates in isolation.\r
\r
Morocco has built an impressive heavy-manufacturing base, localizing deep supply chains across automotive, aerospace, and precision mechanical engineering. Egypt holds one of the largest pools of software engineers, applied AI builders, and technical founders in the region.\r
\r
## Why Hardware Alone or Software Alone Is No Longer Enough\r
\r
Modern industry has moved past isolated mechanical factories and past isolated consumer apps. Real economic leverage now lives at the intersection: **Cyber-Physical Systems (CPS)**, where physical machinery and production lines connect directly to sensors and local Edge AI models that inspect, reason, and act in milliseconds.\r
\r
- **Heavy manufacturing without local software and AI layers** stays dependent on foreign control stacks and surrenders the highest-margin operational layer.\r
- **Software and AI without industrial grounding** remains trapped in lightweight demos instead of solving durable, high-value production problems.\r
\r
> Heavy industry and localized hardware in Morocco + software minds and applied AI in Egypt = Arab Cyber-Physical Systems capable of competing globally. Technological sovereignty will never happen while we keep operating in isolated islands.\r
\r
## Industry 4.0 vs. Industry 5.0: The Engine and the Steering Wheel\r
\r
In smart manufacturing, extreme efficiency without human adaptability creates systemic fragility.\r
\r
| Operational Dimension | Industry 4.0 | Industry 5.0 |\r
|---|---|---|\r
| Role in the Factory | The Engine (IIoT, automation, data pipelines) | The Steering Wheel (human intent, resilience, sustainability) |\r
| Core Priority | Maximum throughput and lights-out efficiency | Anti-fragile operations combining humans, cobots, and Digital Twins |\r
| Strategic Result | Keeps you in the game | Positions you to lead the future |\r
\r
## Three Practical Steps Out of Isolation\r
\r
### 1. Joint Applied Engineering Teams on Real Factory Floors\r
Pairing industrial and mechatronics engineers with applied AI teams to ship real computer-vision quality inspection and predictive maintenance directly on regional production lines.\r
\r
### 2. Offline-First Edge Infrastructure\r
Production lines cannot pause when an internet link drops or an external cloud provider changes terms. Running inference on local industrial edge hardware protects trade secrets and guarantees sub-second latency.\r
\r
### 3. Shared Regional Market Scale\r
Connecting chambers of commerce, engineering syndicates, and youth technical networks across Egypt, Morocco, and the GCC creates enough shared market scale to sustain genuine R&D rather than isolated pilot projects.\r
\r
The talent and industrial base already exist across our region. The missing ingredient is disciplined execution that connects them.\r
`,Wx=`---\r
slug: from-karate-injury-and-service-to-applied-ai\r
status: published\r
publishDate: "2026-12-22"\r
category: perspectives\r
featured: false\r
cover: "/assets/articles/cover-resilience-field-journey.jpg"\r
sourceNote_ar: "خلاصة تجارب شخصية موثّقة بين منشوراتي على لينكدإن وحوار مجلة 30.30 ومجتمع IEEE أكتوبر"\r
sourceNote_en: "Personal reflections drawn from documented milestones across LinkedIn, Magazine 30.30, and IEEE October"\r
title_ar: "كيف تتحول الظروف الصعبة لوقود عمل: من إصابة الكاراتيه والورش وسنة الجيش إلى بناء الأنظمة الحقيقية"\r
title_en: "Turning Constraints into Leverage: From a Karate Injury, Workshops, and Military Service to Real Systems"\r
excerpt_ar: "دروس واقعية من رحلة عملية لم تكن سهلة: كيف تعلّمت تطويع التوقف الإجباري والتدريب الميداني وسنة الخدمة العسكرية لبناء أنظمة فعلية بدل الانتظار."\r
excerpt_en: "Honest lessons from an unconventional engineering journey: turning an athletic injury, factory floor training, and national service into discipline and shipped production systems."\r
readTime_ar: "6 دقائق قراءة"\r
readTime_en: "6 min read"\r
relatedUrl: "https://moshaban.me/biography/"\r
relatedLabel: "السيرة والمسيرة"\r
---\r
كثير من الناس لما يشوفوا صورة في مؤتمر أو شهادة تكريم أو نظام ذكاء اصطناعي شغال في شركة، يتخيلوا إن الطريق كان ممهداً وواضحاً من أول يوم. الحقيقة اللي أحب أشاركها بصدق مع كل طالب ومهندس شاب إن أهم المحطات اللي شكّلتني مكنتش لحظات الراحة، بل اللحظات اللي حسيت فيها إن خطتي اتكسرت وإن الظروف مش في صالحي.\r
\r
## المحطة الأولى: لما إصابة في نهائي كاراتيه تغيّر اتجاهك بالكامل\r
\r
قبل ما أدخل عالم البرمجيات والذكاء الاصطناعي بسنوات، كانت الرياضة جزءاً أساسياً من حياتي بين الكاراتيه وتدريب السباحة للصغار والكبار. في نهائي إحدى بطولات الكاراتيه، تعرضت لإصابة قوية في الركبة أجبرتني على التوقف عن اللعب لفترة طويلة.\r
\r
في البداية، الإحساس بالعجز صعب جداً على أي شاب. لكن مع دعم الأهل والأصدقاء، ونصائح الأطباء، وتوجيه مدربين وأبطال سبقوني، اكتشفت إن التوقف الجسدي ده فتح لي مساحة جديدة تماماً: **القراءة العميقة، والانخراط في العمل التطوعي وتنظيم الفعاليات، وتعلم مهارات خارج المنهج** زي التصميم والتسويق والتواصل وبناء الفرق. ساعتها اتغير مفهومي تماماً عن النجاح: بدل ما أكون شخص بيدوّر على مصلحته وبس، بدأت أستشعر قيمة إنك تكون نافع للي حواليك.\r
\r
## المحطة الثانية: ما تعلّمه لك الورش والمصانع قبل كتابة أول سطر كود\r
\r
خلال سنوات دراسة هندسة الميكاترونكس، مكنتش مقتنع إن المحاضرات لوحدها كافية. نزلت أتدرب في أماكن مختلفة تماماً: **مصانع الهيئة العربية للتصنيع، وورش السكة الحديد، ومصانع ماكينات CNC**، وفي نفس الوقت كنت شغال في تدريب السباحة، واتدرجت في العمل الطلابي من رئيس لجنة رياضية لنائب رئيس ثم رئيس اتحاد طلاب، ومن عضو في Pi Creation وIEEE حتى رئاسة IEEE RAS والمسؤولية الإدارية في شبكة استشاريي IEEE مصر.\r
\r
التجربة المتنوعة دي علّمتني درسين مش بيتدرسوا في الكتب:\r
- **التواصل مع البشر أهم من الكود المعزول:** لما تدرّب طفل أو شاب على السباحة، أو تقف وسط فنيين في ورشة سكة حديد، بتتعلّم تشرح الأفكار المعقدة ببساطة وتسمع للناس قبل ما تفرض عليهم حلولك.\r
- **الميكاترونكس طريقة تفكير قبل ما تكون شهادة:** إنك تشوف النظام كامل على بعضه (ميكانيكا + كهرباء + تحكم + برمجة + مستخدم نهائي)، وده نفسه اللي خلا شغلي لاحقاً في أنظمة الذكاء الاصطناعي أقرب للواقع التشغيلي منه للعروض التقديمية.\r
\r
## المحطة الثالثة: «سنتين هيضيعوا من عمري!» — أكبر درس في الانضباط\r
\r
أول ما اتخرجت في 2024 وجالي الاستدعاء للخدمة العسكرية في **القوات الجوية المصرية (سلاح المهندسين - هندسة المطارات)**، أعترف إن أول فكرة جت في بالي زي أي خريج شغوف بالتكنولوجيا كانت: *«قطار الذكاء الاصطناعي بيجري بسرعة جنونية، كده سنتين هيضيعوا من عمري!»*.\r
\r
لكن الحقيقة اللي عشتها على الأرض كانت العكس تماماً. السنة دي مكنتش مجرد تأدية واجب بنخلصه وخلاص، بل كانت **مدرسة حقيقية في الانضباط، والالتزام، والعمل تحت ضغط في بيئة ما تقبلش التهاون في التفاصيل**.\r
\r
> التحدي الحقيقي مكنش في الظروف، كان في إزاي أطوّعها لصالحي.\r
\r
بدل ما أستسلم للإحباط، قررت أستثمر كل ساعة متاحة بجدية:\r
- داخل الخدمة، صممت وبنيت نظام نقاط صرف وإدارة مخازن متكامل يعمل أوفلاين بالكامل على \`.NET 8 / WPF\` يناسب بيئة عمل عالية الحساسية، وتشرفت بالحصول على **شهادة تقدير رسمية** من القيادة.\r
- وفي أوقات الإجازات، طوّرت قدراتي في بناء أنظمة RAG المحلية أوفلاين، ووكلاء الذكاء الاصطناعي للشركات، ومشاريع الرؤية الحاسوبية الطرفية، وانضممت للعمل التطوعي باللجنة الإلكترونية في نقابة المهندسين بالجيزة.\r
\r
## مقارنة صادقة: عقلية «انتظار الظروف المثالية» مقابل «تطويع الواقع»\r
\r
| الموقف | عقلية الانتظار والتأجيل | عقلية التطويع والإتقان |\r
|---|---|---|\r
| عند حدوث تعثر أو إصابة | التوقف الكامل وانتظار عودة الوضع القديم | تحويل وقت التوقف لبناء مهارات ومسار موازٍ |\r
| أثناء الدراسة أو التدريب | الاكتفاء بالمنهج النظري حتى التخرج | النزول للورش والمجتمع وتجربة أكثر من مجال |\r
| في بيئة عمل مقيدة أو أوفلاين | الشكوى من نقص الأدوات والإنترنت | بناء أنظمة صلبة تشتغل فعلياً تحت القيود دي |\r
| نظرتك لرحلتك اليوم | البحث عن ألقاب ضخمة بسرعة | السعي الهادئ، التعلم كل يوم، وترك الأثر والتوفيق على الله |\r
\r
## رسالة أخيرة لكل شاب في بداية طريقه\r
\r
أنا لسه في أول الطريق وبتعلّم كل يوم زي أي شاب بيسعى. لكن لو فيه خلاصة واحدة أتمنى تفتكرها لما الدنيا تقفل في وشك أو تلاقي نفسك في ظرف مختلف عن خطتك: **الظروف الصعبة مش بتعطّلك عن طريقك، هي غالباً اللي بتبني الشخصية والانضباط اللي هتحتاجهم لما توصل.** اشتغل بإتقان في المكان اللي أنت فيه دلوقتي، وسيب الباقي على ربنا.\r
\r
---EN---\r
When people see a conference photo, a certificate, or a deployed AI system, it is easy to assume the road was smooth from day one. In reality, the moments that shaped me most were never the comfortable ones; they were the moments when my plans broke and circumstances forced a reset.\r
\r
## 1. When a Karate Injury Redirected Everything\r
\r
Years before working on enterprise AI, sports were central to my routine through karate and coaching swimming for children and adults. A serious knee injury during a karate tournament final forced an abrupt pause.\r
\r
That forced pause opened an unexpected door: deep reading, volunteering, organizing events, and picking up skills beyond my academic syllabus. It shifted how I defined progress—from chasing personal milestones to becoming genuinely useful to the people around me.\r
\r
## 2. What Factory Floors Teach Before You Write Production Code\r
\r
During my Mechatronics studies, I sought hands-on exposure wherever I could find it: training at the **Arab Organization for Industrialization**, **Egyptian National Railways workshops**, and **CNC factories**, alongside student leadership and **IEEE**. Standing beside technicians on a shop floor or coaching young swimmers teaches something no textbook covers: how to listen first, explain complex systems plainly, and respect real operational constraints.\r
\r
## 3. “Two Years Wasted!” — Turning National Service into Discipline\r
\r
When I graduated in 2024 and received my call-up to the **Egyptian Air Force (Airfield Engineering)**, my first reaction matched any young tech graduate: fear that the fast-moving AI wave would leave me behind.\r
\r
> The real challenge was never the circumstances; it was learning how to turn them to my advantage.\r
\r
Instead of waiting for ideal conditions, I treated that year as a school of operational discipline. Inside service, I engineered an offline-first \`.NET 8 / WPF\` inventory and POS platform built for strict reliability, earning an official Certificate of Merit. During off-duty hours, I kept building offline RAG architectures, edge computer vision prototypes, and contributing through the Giza Syndicate of Engineers.\r
\r
## A Grounded Note to Anyone Starting Out\r
\r
I am still early in the journey and learning every day. If one lesson is worth passing on, it is this: hard constraints rarely derail your path—more often, they build the discipline and craftsmanship you will need once real responsibility arrives. Do sincere, thorough work wherever you stand today, and trust God with the outcome.\r
`,Kx=`---\r
slug: foreign-api-dependency-and-ugly-20-percent\r
status: published\r
publishDate: "2026-12-22"\r
category: perspectives\r
featured: false\r
cover: "/assets/articles/cover-api-sovereignty-bridge.jpg"\r
sourceNote_ar: "خلاصة سلسلة كتاباتي التقنية على لينكدإن حول السيادة التقنية، و«الـ 20% الصعبة»، ونهاية البرمجيات التقليدية"\r
sourceNote_en: "Distilled from my LinkedIn engineering essays on API sovereignty, the Ugly 20%, and the end of commoditized software"\r
title_ar: "الماسورة ممكن تتقفل فجأة: لماذا يُعدّ الاعتماد الكامل على الـ APIs الأجنبية انتحاراً هندسياً؟"\r
title_en: "The Pipe Could Shut Off Overnight: Why Foreign API Dependency Is Engineering Suicide"\r
excerpt_ar: "لماذا بناء أنظمة شركتك على واجهات برمجية خارجية يشبه بناء عمارة على أرض إيجار، وأين تعيش «الـ 20% الصعبة» التي تصنع القيمة الحقيقية للمهندسين والشركات."\r
excerpt_en: "Why building core operations on foreign cloud APIs is like building a tower on rented land, and why lasting engineering value lives inside the ugly 20%."\r
readTime_ar: "7 دقائق قراءة"\r
readTime_en: "7 min read"\r
relatedUrl: "https://nisronix.com/"\r
relatedLabel: "نسرونكس (Nisronix)"\r
---\r
كل ما تحصل أزمة جيوسياسية، أو قرار تنظيمي مفاجئ في دولة كبرى بخصوص قيود تصدير التكنولوجيا والنماذج الذكية، أو حتى تعديل صامت في أسعار وسياسات مزود سحابي عالمي، بتتكرر نفس الحقيقة اللي بحذّر منها في كل نقاش مع مؤسسي الشركات ومديري تقنية المعلومات: **«الماسورة ممكن تتقفل فجأة»**.\r
\r
لما تبني قلب التشغيل في مؤسستك أو منتجك الأساسي بالكامل على واجهة برمجية (\`API\`) أجنبية واحدة ومغلقة بدون بديل محلي أو معمارية مرنة، فأنت حرفياً **بتبني عمارتك على أرض إيجار**. قرار إداري أو تنظيمي في قارة تانية، أو تقلب حاد في سعر الصرف، ممكن يشلّ تشغيل شركتك بين يوم وليلة.\r
\r
## لماذا تفشل أغلب مشاريع الذكاء الاصطناعي السحابية في الميدان؟\r
\r
البيانات الميدانية وتقارير السوق العالمية بتكشف فجوة ضخمة: شركات كتير بتدفع اشتراكات سحابية ضخمة في أدوات ذكاء اصطناعي، لكن نسبة صغيرة جداً هي اللي بتشوف عائد مالي حقيقي ومستقر. السبب نادراً ما يكون في «قوة الموديل»، السبب غالباً في ثلاث نقاط:\r
\r
1. **التعامل مع الذكاء الاصطناعي كاشتراك إنترنت جديد:** الإدارة تشتري أداة دردشة جاهزة وتنتظر معجزة، بدون إعادة تصميم خط العمل الحقيقي أو تنظيف البيانات الداخلية.\r
2. **معادلة التكلفة التراكمية (5-Year TCO):** في شركة متوسطة فيها 200 موظف معرفي، فاتورة الـ APIs السحابية على مدار 5 سنوات قد تتراوح بين **171 ألفاً إلى 840 ألف دولار** مع خروج البيانات خارج الحدود، بينما خادم محلي مخصص (\`On-Premise GPU Cluster\`) بتكلفة تأسيسية في حدود **18.5 ألف دولار** قد يغطي تكلفته في أقل من 5 أشهر بـ **صفر تسريب بيانات**.\r
3. **وهم «الكود في 48 ساعة»:** أدوات توليد الكود بالذكاء الاصطناعي خلت كتابة أول 80% من أي تطبيق تأخذ يومين أو ثلاثة فعلاً، لكن **برمجيات المؤسسات الحقيقية لا تعيش في أول 80%، بل تعيش في «الـ 20% الصعبة» (\`The Ugly 20%\`)**.\r
\r
> كتابة أول 80% من المشروع بقت بتاخد تلات أيام. لكن برمجيات المؤسسات الحقيقية بتعيش في الـ 20% الصعبة: الصلاحيات، الحالات الاستثنائية، ضغط التشغيل، الامتثال القانوني، وإيه اللي هيحصل لما مزود الموديل يغيّر أوزان الـ API بصمت.\r
\r
## نهاية البرمجيات النمطية وصعود «الخدمة كبرمجيات»\r
\r
في عالم تقدر فيه تولّد واجهة تطبيق أو نموذجاً تجريبياً بضغطة زر، المنتج النمطي السهل (\`Commoditized Software\`) قيمته السوقية بتقترب من الصفر. لكن دي مش نهاية هندسة البرمجيات؛ دي نهاية الكود السطحي وبداية عصر المسؤولية التشغيلية الحقيقية:\r
\r
**مفيش شركة أو بنك هيقاضي نموذج لغوي لو السيستم وقع أو بيانات العملاء اتسربت.** قيمتك الحقيقية كمهندس أو كشركة هندسة حلول بتظهر في أربعة خنادق يصعب تقليدها:\r
- **الربط مع الهاردوير والواقع التشغيلي:** أنظمة المصانع والمخازن والمستشعرات.\r
- **التشغيل المحلي والطرفي (\`On-Premise & Edge AI\`):** خوادم داخلية محكومة بميزانية ذاكرة وزمن استجابة دقيق.\r
- **المساءلة واتفاقيات مستوى الخدمة (\`Accountability & SLAs\`):** حواجز أمان حتمية (مثل تحليل AST لاستعلامات SQL ومفاتيح التوقيع المشفّرة وبوابات الموافقة البشرية).\r
- **الحلول القطاعية العميقة (\`Hyper-Vertical\`):** فهم القوانين المحلية واللغة العربية وتعقيدات أنظمة ERP القائمة بدون هدمها.\r
\r
## مصفوفة القرار للمؤسسات: تبني أم تشتري أم تشارك؟\r
\r
| الخيار | متى يكون صحيحاً؟ | المكسب الأساسي | نقطة الخطر إذا أُسيء استخدامه |\r
|---|---|---|---|\r
| **البناء الداخلي (Build)** | لما يكون النظام هو ميزتك التنافسية الجوهرية | تحكم كامل في الكود والخارطة | استنزاف تركيز الشركة وتحويلها لمصنع برمجيات |\r
| **الشراء الجاهز (Buy)** | في الخدمات النمطية (رواتب، محاسبة قياسية) | سرعة التشغيل الفوري | تكدّس 15 لوحة تحكم منفصلة وتآكل التميّز |\r
| **الشراكة الهندسية (Partner)** | أنظمة ذكاء اصطناعي مخصصة، RAG محلي، وكلاء تشغيل | حل مفصّل بملكية بيانات كاملة دون عبء تشغيل فريق ضخم | اختيار شريك يبيع عروضاً تقديمية بدل هندسة إنتاج |\r
\r
## الثلاث ركائز للخروج من فخ «الأرض الإيجار»\r
\r
عشان نبني أنظمة عربية ومؤسسية ما تتشلّش عند أول أزمة خارجية، المعمارية السليمة تقوم على ثلاث قواعد:\r
1. **ذكاء اصطناعي سيادي مفتوح الأوزان:** تشغيل نماذج مفتوحة المصدر محلياً للبيانات الحساسة، مع منع أي تخمين بلا إثبات مرجعي (\`Visual Grounding\`: يا يثبت المعلومة من المستند الأصلي، يا يرفض الإجابة).\r
2. **معمارية محايدة للموديلات (\`Model-Agnostic Orchestration\`):** طبقة توجيه داخلية تفصل منطق العمل عن اسم الموديل، فتقدر تبدّل النموذج في دقائق بدون إعادة كتابة النظام.\r
3. **ذكاء اصطناعي مقتصد (\`Frugal Edge AI\`):** عدم إهدار نماذج ضخمة في قرارات تصنيف بسيطة، بل تقسيم العمل بين نماذج قرار سريعة ورخيصة (\`System 1\`) ونماذج استدلال عميق عند الحاجة فقط (\`System 2\`).\r
\r
في النهاية، القاعدة اللي بشتغل بيها دايماً بسيطة وواضحة: **التكنولوجيا هي الأداة، والإنسان هو الهدف، والمعمارية الهندسية السليمة هي الجسر بينهما.**\r
\r
---EN---\r
Whenever a geopolitical shock, export restriction, or silent cloud API pricing change hits the industry, the same engineering reality resurfaces: **the external pipe can shut off overnight**.\r
\r
Building the core operations of an enterprise on a single closed foreign cloud API without a local fallback is like building a tower on rented land. One policy change in another continent—or one currency spike—can paralyze operations overnight.\r
\r
## Why Most Cloud AI Projects Stall in Production\r
\r
Industry benchmarks keep revealing the same gap: most organizations pay for AI subscriptions, while only a minority capture real financial impact. The bottleneck is rarely model intelligence:\r
\r
1. **Treating AI like an internet subscription:** Buying a chat interface instead of redesigning workflows and cleaning operational data.\r
2. **5-Year TCO math:** For 200 knowledge workers, five years of cloud API bills can reach **$171k–$840k** while sending sensitive records outside company borders. A dedicated on-premise GPU cluster (~$18.5k CAPEX) can pay for itself in under five months with zero cloud egress.\r
3. **The 48-hour coding illusion:** AI coding tools made the first 80% of an app trivial. Real enterprise software lives in **the ugly 20%**: access control, edge cases, latency spikes, compliance, and silent upstream API drift.\r
\r
> Writing the first 80% takes three days now. Enterprise software lives in the ugly 20%: access control, edge cases, latency spikes, compliance, and what happens when your model provider quietly alters API weights.\r
\r
## The End of Commoditized Software\r
\r
No bank or regulated enterprise can sue an LLM when a production system goes down or leaks data. Durable engineering value now lives in four moats: **hardware integration**, **on-premise and edge AI**, **deterministic accountability and SLAs**, and **hyper-vertical domain mastery**.\r
\r
## Build vs. Buy vs. Partner\r
\r
| Strategy | Best Fit | Advantage | Primary Risk |\r
|---|---|---|---|\r
| **Build** | Core proprietary moat | Full control | Drains focus into running a software factory |\r
| **Buy** | Pure commodities (payroll, standard accounting) | Immediate speed | Tool sprawl and zero differentiation |\r
| **Partner** | Bespoke AI, private RAG, ERP bridges | Tailored leverage with full data ownership | Choosing demo vendors over production engineers |\r
\r
## Three Pillars Off Rented Land\r
\r
1. **Sovereign Local Inference & Visual Grounding:** Keep sensitive records on-premise and require systems to cite exact source evidence or abstain.\r
2. **Model-Agnostic Orchestration:** Decouple business logic from any single model vendor so models can be swapped in minutes.\r
3. **Frugal System 1 / System 2 Split:** Use fast, deterministic typed classifiers for high-volume routing and reserve heavy LLMs for genuine reasoning.\r
\r
**Technology is the tool. People are the goal. Architecture is the bridge.**\r
`,Jx=`---\r
slug: dumb-cameras-to-edge-ai-industrial-safety\r
status: published\r
publishDate: "2026-12-22"\r
category: perspectives\r
featured: false\r
cover: "/assets/articles/cover-edge-vision-plc-safety.jpg"\r
sourceNote_ar: "رؤية هندسية مستخلصة من مقالاتي التقنية على لينكدإن حول الرؤية الحاسوبية الطرفية والسلامة الصناعية ونموذج System 1 / System 2"\r
sourceNote_en: "Engineering perspective distilled from my LinkedIn articles on 3-layer industrial edge vision safety and System 1 / System 2 AI design"\r
title_ar: "كاميرات المصنع «غبية» لو بتصوّر الحادثة بعد وقوعها: رؤية هندسية للسلامة الصناعية بالذكاء الاصطناعي الطرفي"\r
title_en: "Your Factory Cameras Are Dumb If They Only Record Accidents: A 3-Layer Edge AI Architecture for Safety"\r
excerpt_ar: "كيف نحول كاميرات المراقبة الصامتة إلى حارس سلامة مبرمج يتصل مباشرة بوحدة الـ PLC لإيقاف الماكينة في أقل من ثانيتين وحماية حياة العامل."\r
excerpt_en: "How to transform passive CCTV cameras into a 3-layer local Edge AI safety loop connected directly to machine PLCs to stop hazards in under two seconds."\r
readTime_ar: "6 دقائق قراءة"\r
readTime_en: "6 min read"\r
relatedUrl: "https://moshaban.me/initiatives/"\r
relatedLabel: "المبادرات والأعمال"\r
---\r
لو مصنعك فيه 100 كاميرا مراقبة عالية الدقة، وحصلت إصابة لعامل النهارده، فالكاميرات دي للأسف **«غبية»**؛ لأنها مجرد أداة أرشفة بتوثّق الكارثة بعد ما تحصل عشان نشوفها في التحقيق، بدل ما تمنعها قبل ما تقع بجزء من الثانية.\r
\r
من خلفية هندسة الميكاترونكس والتحكم الصناعي، بشوف إن أسمى تطبيق للذكاء الاصطناعي في المصانع مش المراقبة البوليسية للموظفين ولا تقارير إبهار في غرفة الاجتماعات؛ بل تحويل الكاميرات الموجودة بالفعل إلى **حارس أمان شخصي مبرمج يضمن إن كل عامل يرجع بيته لأسرته سليم**.\r
\r
> الذكاء الاصطناعي في بيئة العمل ليس أداة للتجسس على الموظفين؛ إنه حارس سلامة مبرمج يضمن عودة كل عامل إلى أسرته بأمان.\r
\r
## المعمارية الثلاثية للسلامة الصناعية الطرفية (3-Layer Edge Vision)\r
\r
عشان منظومة الرؤية الحاسوبية تشتغل فعلاً في مصنع حقيقي بدون إنذارات كاذبة وبدون تأخير سحابي قاتل، لازم تتبني على ثلاث طبقات متكاملة تشتغل كلها **محلياً على الطرف (\`Edge\`)**:\r
\r
### الطبقة الأولى: الإدراك الهندسي الدقيق (\`Perception\`)\r
لا نكتفي باكتشاف مربع حول «شخص». نستخدم نماذج كشف سريعة مثل **YOLO** مدمجة مع تقدير الوضعية الحركية (**17-Joint Pose Estimation**) لتتبع زوايا الهيكل الحركي للعامل، ووضعية رفع الأحمال، وحساب المسافة الفعلية بالسنتيمتر بين يد العامل ومنطقة الخطر أو شفرة الماكينة.\r
\r
### الطبقة الثانية: الاستدلال السياقي ومنع الإنذارات الكاذبة (\`Contextual Reasoning\`)\r
أكبر سبب يخلي مديري المصانع يطفّوا أنظمة الإنذار الذكية هو كثرة الإنذارات الكاذبة. الطبقة التانية بتفهم السياق قبل ما تاخد قرار:\r
- لو الكاميرا رصدت شرارة أو دخان في منطقة لحام، النظام يتأكد لحظياً من سجل التصاريح: هل العامل ده معاه **تصريح عمل ساخن (\`Hot Work Permit\`)** ساري دلوقتي؟ لو نعم، يسجّل النشاط بشكل طبيعي بدون إيقاف خط الإنتاج. لو لا، يفعّل حالة الطوارئ فوراً.\r
\r
### الطبقة الثالثة: الفعل اللحظي المتصل بوحدة الـ PLC (\`< 2 Seconds Action\`)\r
المعالجة كلها بتتم محلياً داخل المصنع (\`Zero Cloud Round-Trip\`)، وفي حالة وجود خطر حقيقي، يرسل النظام أمراً برمجياً مباشراً لوحدة التحكم المنطقي القابلة للبرمجة (**PLC**) لإيقاف الماكينة فوراً قبل وقوع الإصابة.\r
\r
## مبدأ «System 1 مقابل System 2» في هندسة الإنتاج\r
\r
نفس الفلسفة الهندسية دي اللي شرحتها في كتاباتي حول **النظام الأول والنظام الثاني** (مستلهمة من دانيال كانمان) هي اللي بتفرّق بين نظام إنتاجي صلب ومشروع تجريبي مكلف وبطيء:\r
\r
| المعيار الهندسي | System 1 (نماذج القرار والطرفية السريعة) | System 2 (النماذج اللغوية الكبيرة LLMs) |\r
|---|---|---|\r
| الاستخدام الصحيح | كشف الخطر، توجيه الفواتير، التصنيف المهيكل، أوامر PLC | التحليل العميق، كتابة التقارير، التحقيق في الأسباب الجذرية |\r
| زمن الاستجابة | أجزاء من الثانية (مللي ثانية محلياً) | ثوانٍ كاملة عبر استدلال متسلسل |\r
| الموثوقية والمخرجات | مخرجات مهيكلة (\`Typed Output\`) بنسبة ثقة واضحة لا تكسر الـ Parser | نصوص مرنة تحتاج طبقات تحقق وحوكمة |\r
| التكلفة التشغيلية | أرخص بمئات المرات وتعمل أوفلاين | مكلفة إذا أُهدرت في قرارات روتينية متكررة |\r
\r
الذكاء الاصطناعي المؤسسي الحقيقي مش واجهة دردشة نبهر بيها الناس وخلاص؛ الشطارة الهندسية الحقيقية إنك تختار النموذج الصح للوظيفة الصح، وتبني منظومة سريعة ورخيصة وما تقعش تحت ضغط التشغيل اليومي.\r
\r
## لماذا التشغيل المحلي (Edge) غير قابل للتفاوض في المصانع؟\r
\r
1. **الزمن الحرج (\`Deterministic Latency\`):** إرسال فيديو لسحابة خارجية وانتظار الرد يعني إن الحادثة وقعت بالفعل قبل وصول الأمر للماكينة.\r
2. **سرية خطوط الإنتاج:** بث صور خطوط الإنتاج والتصميمات الصناعية لخوادم خارجية خطر مباشر على الملكية الفكرية للمصنع.\r
3. **الاستمرارية بدون إنترنت:** الخط الصناعي لا يتوقف لو كابل الإنترنت الخارجي فصل.\r
\r
ربط هندسة الميكاترونكس والتحكم (\`PLC\`) بالرؤية الحاسوبية الطرفية هو النموذج العملي لكيف تخدم التكنولوجيا الإنسان أولاً، وتحمي الأرواح والأصول في آنٍ واحد.\r
\r
---EN---\r
If a factory runs 100 high-definition surveillance cameras and a worker still gets injured today, those cameras are effectively **dumb**—they merely archive the tragedy for post-incident review instead of preventing it a fraction of a second earlier.\r
\r
From a mechatronics and industrial control perspective, the highest purpose of workplace AI is not employee surveillance or boardroom demos; it is turning existing camera feeds into a **programmed personal safety guard that ensures every worker returns home safely to their family**.\r
\r
> AI in the workplace is not a tool for spying on employees; it is a programmed personal bodyguard ensuring every worker returns home safely.\r
\r
## The 3-Layer Edge Vision Safety Architecture\r
\r
To work reliably on a real factory floor without alert fatigue or fatal cloud latency, safety vision must run locally across three layers:\r
\r
### 1. Perception (\`YOLO\` + 17-Joint Pose Estimation)\r
Going beyond basic person bounding boxes to track skeletal angles, lifting ergonomics, and centimeter-level proximity between hands and active blades or pinch zones.\r
\r
### 2. Contextual Reasoning\r
False alarms kill adoption on industrial floors. The reasoning layer checks operational context before triggering a halt—for example, verifying whether sparks in a welding bay match an active **Hot Work Permit** rather than triggering a blind shutdown.\r
\r
### 3. Instant Edge Action (\`< 2s\` Direct PLC Interlock)\r
All inference runs on-premise with zero cloud round-trip. When a verified hazard occurs, the edge node dispatches a direct control command to the machine's **PLC** to stop motion before harm happens.\r
\r
## System 1 vs. System 2 in Production AI\r
\r
Real enterprise AI is not a chat box for every problem; it splits work cleanly between **System 1** (fast, typed, low-cost edge/decision models running in milliseconds for routing, safety interlocks, and ERP pipelines) and **System 2** (heavier LLMs reserved for multi-step analysis and root-cause reporting).\r
\r
Combining mechatronics (\`PLC\` actuation) with local edge vision is what applied AI looks like when it protects both human lives and industrial uptime.\r
`,$x=`---\r
slug: air-gapped-hybrid-rag-2m-chunks-systems-engineering\r
status: published\r
publishDate: "2027-04-02"\r
category: enterprise-ai\r
featured: false\r
cover: "/assets/articles/cover-arabic-rag.jpg"\r
sourceNote_ar: "مستخلص من تجربتي العملية في هندسة أنظمة RAG الهجينة المعزولة على أكثر من 2 مليون مقطع مستندي"\r
sourceNote_en: "Distilled from production systems engineering of air-gapped Hybrid RAG across 2M+ document chunks"\r
title_ar: "هندسة أنظمة RAG الهجينة المعزولة على 2 مليون مقطع: كيف تنقذ ذاكرة الـ GPU وتمنع أخطاء SQL؟"\r
title_en: "Air-Gapped Hybrid RAG Over 2M+ Chunks: CPU Intent Routing, AST SQL Guardrails & VRAM Governance"\r
excerpt_ar: "لماذا تنهار خطوط RAG التقليدية عند التوسع داخل الشبكات المغلقة، وثلاث معماريات عملية خفضت استهلاك الذاكرة بأكثر من 93% مع دقة استرجاع تفوق 99%."\r
excerpt_en: "Why naive RAG pipelines OOM inside air-gapped networks, and three systems-engineering patterns that cut memory by >93% while holding >99% retrieval precision."\r
readTime_ar: "6 دقائق قراءة"\r
readTime_en: "6 min read"\r
relatedUrl: "https://nisronix.com/"\r
relatedLabel: "نسرونكس (Nisronix)"\r
---\r
لما تبني نظام بحث واسترجاع ذكي (\`RAG\`) على 500 ملف في تجربة سريعة، أي مكتبة جاهزة هتشتغل وتطلع نتيجة مبهرة. لكن لما تدخل مؤسسة حقيقية فيها **أكثر من 2 مليون مقطع مستندي (\`Chunks\`)** داخل شبكة معزولة بالكامل (\`Air-Gapped\`) بدون سحابة مرنة تنقذك وقت الضغط، بتظهر الحقيقة الهندسية القاسية: انهيارات ذاكرة (\`GPU OOM\`)، وزمن استجابة غير مقبول، وخطر توليد استعلامات \`SQL\` غير آمنة.\r
\r
> لما ما يكونش عندك رفاهية الاعتماد على APIs سحابية مرنة، الهندسة الدقيقة للأنظمة هي اللي بتشيل الحمل التقيل فعلاً.\r
\r
## ثلاث معماريات عملية أنقذت التشغيل الفعلي\r
\r
في تجربة هندسة وبناء أنظمة RAG المعزولة على نطاق ملايين المقاطع، الفارق الحقيقي جاء من ثلاث قرارات هندسية محددة:\r
\r
### 1. توجيه النوايا على المعالج (\`CPU Intent Routing\` < 1ms و 0 MB VRAM)\r
بدل ما نرمي كل طلب وكل تحويل صوتي على بطاقة الرسوميات (\`GPU\`) الثمينة، نقلنا طبقة تصنيف وتوجيه النوايا (\`Semantic Intent Routing\`) والتعرف الصوتي المحلي بالكامل إلى المعالج (\`CPU\`) بزمن استجابة أقل من مللي ثانية، فظلّت ذاكرة الـ \`VRAM\` مخصصة بالكامل للتوليف والتركيب متعدد الوكلاء.\r
\r
### 2. حواجز \`SQL\` على مستوى شجرة التركيب المجردة (\`AST-Level Guardrails\`)\r
استخدام تعبيرات نمطية (\`Regex\`) لمنع استعلامات الحذف أو التعديل في قواعد البيانات سهل اختراقه ومليء بالثغرات. استبدلنا ذلك بمحلل شجرة تركيب مجردة (\`AST Parser\`) يفحص بنية الاستعلام نفسه ويرفض أي \`DDL/DML\` غير مصرح به بشكل حتمي 100%، مع ربط المخرجات ببصمة تتبع داخل مستندات OpenXML.\r
\r
### 3. حكّام الذاكرة وتقييد \`VRAM\` مع البحث الهجين\r
الجمع بين البحث النصي الدقيق (\`BM25\`) والبحث الدلالي (\`Vector Search\`) وإعادة الترتيب (\`Cross-Encoder Re-ranking\`) مع إدارة صارمة للذاكرة وتفريغ دفعي منضبط خفض بصمة الذاكرة بأكثر من **93%** وحافظ على دقة استرجاع تفوق **99%** بدون أي انهيار \`OOM\`.\r
\r
## الخلاصة الهندسية\r
النجاح في الذكاء الاصطناعي المؤسسي المعزول مش في اختيار أكبر موديل، بل في **انضباط المعمارية وإدارة الموارد والحواجز الحتمية**.\r
\r
---EN---\r
Standard RAG pipelines work effortlessly on 500 demo files, then break violently past **2M+ document chunks** inside air-gapped networks due to GPU OOM crashes, tail latency, and unsafe probabilistic SQL generation.\r
\r
> When you cannot fall back on elastic cloud APIs, tight systems engineering does the heavy lifting.\r
\r
## Three Production Patterns That Hold Under Load\r
\r
1. **CPU Intent Routing (\`<1ms\`, \`0 MB VRAM\`):** Move semantic intent routing and local ASR onto CPU so GPU VRAM stays reserved for synthesis.\r
2. **AST-Level SQL Guardrails:** Replace fragile regex filters with deterministic Abstract Syntax Tree parsing that blocks unauthorized DDL/DML before execution.\r
3. **Memory Governors & Hybrid Re-Ranking:** Combine BM25, dense vectors, and Cross-Encoder re-ranking under explicit VRAM throttling to cut memory footprint by **>93%** while holding retrieval precision **>99%** with zero OOM crashes.\r
`,e_=`---\r
slug: data-residency-graphrag-visual-grounding\r
status: published\r
publishDate: "2027-04-05"\r
category: policy\r
featured: false\r
cover: "/assets/articles/cover-pdpl-compliance.jpg"\r
sourceNote_ar: "مستخلص من كتاباتي حول إقامة البيانات والأمن القومي التكنولوجي وذكاء المستندات السيادي"\r
sourceNote_en: "Distilled from my writings on data residency, Egypt's National AI Strategy, and visually grounded GraphRAG"\r
title_ar: "إقامة البيانات كأمن قومي: لماذا تحتاج المؤسسات لـ GraphRAG وإثبات بصري يمنع التخمين؟"\r
title_en: "Data Residency as National Security: Air-Gapped GraphRAG and Visual Grounding for Official Documents"\r
excerpt_ar: "كيف تحمي المؤسسات والجهات الرسمية ذاكرتها القانونية والمالية عبر ربط القرارات بالـ GraphRAG وإلزام النظام بالإثبات البصري من المستند الأصلي أو رفض الإجابة."\r
excerpt_en: "Why pasting legal memos into public tools exports sovereignty, and how on-premise GraphRAG with visual bounding-box grounding eliminates guesswork."\r
readTime_ar: "5 دقائق قراءة"\r
readTime_en: "5 min read"\r
relatedUrl: "https://moshaban.me/vision/"\r
relatedLabel: "الرؤية والملفات"\r
---\r
في معادلات الأمن القومي والمؤسسي الحديث، **سيادة الدولة والمؤسسة لم تعد مجرد حدود جغرافية، بل أصبحت أيضاً حدود مراكز البيانات (\`Data Residency\`)**. نسخ مذكرة قانونية أو تقرير رقابي أو قرار مالي ولصقه في أداة سحابية عامة يعني عملياً تصدير ذاكرة المؤسسة خارج حدودها وسيطرتها.\r
\r
مع توجه الاستراتيجية الوطنية للذكاء الاصطناعي وتوسّع مراكز البيانات المحلية، السؤال العملي لأي جهة منظّمة أو وزارة أو بنك هو: **كيف نبني ذكاء مستندات دقيق لا يُسرّب حرفاً واحداً، ولا يهلوس بمعلومة قانونية واحدة؟**\r
\r
> السيستم ممنوع يخمن؛ يا يثبت المعلومة من المستند الأصلي، يا يرفض الإجابة.\r
\r
## ثلاث ركائز لذكاء المستندات السيادي\r
\r
### 1. \`GraphRAG\` بدل التقطيع النصي الساذج\r
القوانين واللوائح والقرارات الإدارية لا تعيش في فقرات معزولة؛ القرار رقم (ب) يعدّل المادة الثالثة من القانون رقم (أ) ويلغي اللائحة (ج). البحث المتجهي البسيط (\`Naive Vector Chunking\`) يضيع بين التعديلات المتداخلة، بينما بناء رسم بياني معرفي (\`GraphRAG\`) يربط التعديلات والقرارات والتواريخ بصورة هيكلية دقيقة.\r
\r
### 2. الإثبات البصري (\`Visual Grounding\`)\r
في المراجعة القانونية أو المالية، لا يكفي أن يكتب النموذج «بناءً على المستند». الإثبات البصري يُلزم النظام بإرفاق **إطار محدد (\`Bounding Box\`)** فوق السطر والجدول والختم الرسمي على صورة المستند الممسوح ضوئياً (\`Scanned Original\`)، فإن لم يجد دليلاً مباشراً يرفض الإجابة صراحةً.\r
\r
### 3. التشغيل المحلي وسجل التدقيق غير القابل للتعديل (\`Immutable Audit Trail\`)\r
تشغيل النماذج محلياً بنسبة 100% مع سجل تدقيق يوثّق من استعلم، ومتى، وما المستندات التي استند إليها النظام، يحوّل الذكاء الاصطناعي من مخاطرة أمنية إلى أصل مؤسسي موثوق.\r
\r
---EN---\r
In modern institutional and national security, sovereignty is no longer defined only by geographic borders—it is also defined by **Data Residency**. Pasting regulatory memos or financial reports into public cloud chat windows exports institutional memory outside legal jurisdiction.\r
\r
> The system is forbidden from guessing: either it proves the answer directly from the source document, or it abstains.\r
\r
## Three Pillars of Sovereign Document Intelligence\r
\r
1. **GraphRAG Over Naive Chunking:** Laws, decrees, and amendments cross-reference one another; knowledge graphs preserve legal lineage where flat vector similarity fails.\r
2. **Visual Grounding:** Require every extracted claim to highlight the exact line, table cell, or stamp with a colored bounding box on the scanned original—or refuse to answer.\r
3. **100% On-Premise Inference & Immutable Audit Trails:** Keep all weights and records inside local data centers with tamper-evident query logs.\r
`,n_=`---\r
slug: mission-critical-offline-wms-pos-engineering\r
status: published\r
publishDate: "2027-04-08"\r
category: engineering\r
featured: false\r
cover: "/assets/articles/cover-offline-field.jpg"\r
sourceNote_ar: "مستخلص من تجربة تصميم وتشغيل أنظمة إدارة مخازن ونقاط صرف تعمل أوفلاين بالكامل على .NET 8 / WPF"\r
sourceNote_en: "Distilled from engineering and deploying offline-first .NET 8 / WPF warehouse and POS platforms on legacy hardware"\r
title_ar: "هندسة الأنظمة الحرجة أوفلاين: دروس عملية من بناء أنظمة مخازن ونقاط صرف لا تقبل التوقف"\r
title_en: "Engineering Offline Mission-Critical Software: Lessons from High-Reliability .NET 8 WMS & POS Systems"\r
excerpt_ar: "أحياناً التحدي الهندسي الأصعب ليس اختراع فكرة جديدة، بل بناء معمارية صلبة تعمل بسلاسة أوفلاين على أجهزة قديمة وبيئات عالية الانضباط."\r
excerpt_en: "Why the hardest engineering challenge is often building rock-solid offline architecture with strict RBAC, FEFO inventory, Z-reports, and plug-and-play legacy peripherals."\r
readTime_ar: "5 دقائق قراءة"\r
readTime_en: "5 min read"\r
relatedUrl: "https://moshaban.me/initiatives/"\r
relatedLabel: "المبادرات والأعمال"\r
---\r
أحياناً، التحدي الهندسي الحقيقي ليس في اختراع فكرة جديدة تماماً، بل في **بناء معمارية صلبة تعمل بسلاسة وموثوقية تامة في بيئات تشغيلية معقدة لا تقبل التوقف ولا تتصل بالإنترنت**.\r
\r
في تجربة بناء وتشغيل نظام نقاط صرف وإدارة مخازن (\`WMS / POS\`) لبيئات عالية الانضباط والأمان، كان الهدف واضحاً: استقرار يومي مطلق على أجهزة متباينة القدرات، بدون سحابة، وبدون أخطاء محاسبية أو مخزنية.\r
\r
> أحياناً التحدي الهندسي الأصعب ليس اختراع فكرة جديدة، بل بناء معمارية صلبة تعمل بدون توقف في بيئات حقيقية معقدة.\r
\r
## خمسة تفاصيل تصنع الفرق بين برنامج عادي ونظام ميداني صلب\r
\r
### 1. اختيار تقنية تليق بواقع الأجهزة (\`.NET 8\` و \`WPF\`)\r
بدل تشغيل متصفح ثقيل يلتهم الذاكرة على أجهزة مكتبية قديمة، استخدام تطبيق سطح مكتب أصلي مبني على \`.NET 8\` و\`WPF\` يضمن سرعة استجابة فورية وثباتاً عالياً خلال الورديات الطويلة.\r
\r
### 2. إدارة مخزنية منضبطة (\`Bin Location\` و \`Strict FEFO\`)\r
تتبع مواقع الأصناف بدقة داخل المخزن وتطبيق قاعدة الصرف حسب أقرب تاريخ صلاحية (\`First-Expired, First-Out\`) يمنع الهدر والاختناقات قبل حدوثها.\r
\r
### 3. صلاحيات صارمة وإغلاق ورديات حتمي (\`RBAC\` و \`Z-Report\`)\r
فصل واضح بين صلاحيات الكاشير والمشرف وأمين المخزن، مع إغلاق وردية لحظي ومطابقة مالية دقيقة (\`Z-Report\`) تمنع التلاعب وتسهّل الجرد اليومي.\r
\r
### 4. توافق فوري مع الطرفيات القديمة والحديثة (\`Plug & Play\`)\r
في الميدان الحقيقي لن تجد أحدث طابعة حرارية أو قارئ باركود دائماً؛ دعم الطرفيات المتنوعة وأدراج النقدية بدون تعقيدات تعريف هو ما يجعل الفريق الميداني يثق بالنظام من اليوم الأول.\r
\r
### 5. طبقة تحليل وتوقع ذكية تعمل محلياً\r
إضافة رادار تحليلي محلي يتنبأ بنقص الأصناف وهوامش الصرف دون الحاجة لرفع أي سجل مالي خارج الموقع يمنح الإدارة رؤية واضحة وأماناً كاملاً.\r
\r
---EN---\r
Sometimes the hardest engineering challenge is not inventing a flashy concept, but building a rock-solid architecture that runs smoothly under real operational pressure with zero internet dependency.\r
\r
## Five Details That Separate Production Systems from Prototypes\r
\r
1. **Right-Sized Native Runtime (\`.NET 8 / WPF\`):** Fast, predictable performance even on legacy workstation hardware.\r
2. **Strict Inventory Discipline:** Bin location mapping and strict FEFO (First-Expired, First-Out) enforcement.\r
3. **Deterministic Controls:** Granular RBAC and instant shift Z-Report reconciliation.\r
4. **Legacy & Modern Peripheral Plug-and-Play:** Seamless compatibility with thermal printers, barcode scanners, and cash drawers.\r
5. **Local Analytical Forecasting:** On-device shortage prediction without exporting sensitive operational logs to external clouds.\r
`,t_=`---
slug: freelancing-and-future-proof-skills-arab-youth
status: published
publishDate: "2027-04-12"
category: youth
featured: false
cover: "/assets/articles/cover-youth-education.jpg"
sourceNote_ar: "مستلهم من مقالاتي المنشورة على لينكدإن حول تنمية مهارات المستقبل والعمل الحر كمسار مستدام للشباب"
sourceNote_en: "Adapted from my published LinkedIn articles on future-proof skills and sustainable freelancing for youth"
title_ar: "كيف يبني الشاب العربي مهارات المستقبل ويحوّل العمل الحر إلى مسار مهني مستدام؟"
title_en: "How Arab Youth Can Build Future-Proof Skills and Turn Freelancing into a Sustainable Career"
excerpt_ar: "أربع ركائز عملية لبناء مهارات لا تتقادم بسرعة، وخارطة واضحة لمنصات التعلم والبرامج الوطنية والعالمية لربط الدراسة بسوق العمل الحقيقي."
excerpt_en: "Four durable skill pillars and a practical map of local and global learning programs to turn continuous learning and freelancing into lasting careers."
readTime_ar: "5 دقائق قراءة"
readTime_en: "5 min read"
relatedUrl: "https://moshaban.me/initiatives/"
relatedLabel: "مبادرة تكنو إيجيبت"
---
في عالم بيتغير فيه سوق العمل والأدوات التقنية كل بضعة أشهر، السؤال الحقيقي لأي طالب أو خريج شاب مش «أحفظ أنهي لغة برمجة؟»، بل **«إزاي أبني قدرة مستمرة على التعلم والتكيّف وتحويل مهارتي لقيمة حقيقية يطلبها السوق؟»**.

من خلال تجربتي مع آلاف الطلاب في **مبادرة تكنو إيجيبت** وورش **IEEE** وفعاليات الشباب، بشوف إن العمل الحر المنضبط والاستثمار المبكر في المهارات مش مجرد مصدر دخل إضافي، بل هما بوابة حقيقية لبناء خبرة ميدانية حقيقية وتقليل الفجوة بين الجامعة والسوق.

> في عالم سريع التغير، أهم مهارة هي قدرتك على التكيف والتعلم باستمرار وتحويل ما تتعلمه إلى أثر عملي ملموس.

## أربع ركائز لمهارات لا تتقادم بسرعة

1. **الركيزة التقنية العملية:** البرمجة، وتحليل البيانات، وتطبيقات الذكاء الاصطناعي، والأمن السيبراني، مع التركيز على بناء مشاريع حقيقية قابلة للتشغيل لا جمع الشهادات فقط.
2. **التفكير النقدي وحل المشكلات:** القدرة على تفكيك مشكلة غامضة لخطوات قابلة للقياس قبل اختيار الأداة.
3. **التواصل والكتابة الواضحة:** المهندس أو المستقل الذي يشرح الحل بوضوح للعميل أو الفريق يضاعف قيمة عمله التقني.
4. **العمل الجماعي والقيادة الميدانية:** المشاركة في الأنشطة الطلابية والمبادرات التطوعية والتدريب العملي تختصر سنوات من التجربة والخطأ.

## خارطة منصات وبرامج حقيقية للانطلاق

بدل التشتت بين مئات الروابط، يكفي اختيار مسار واحد والالتزام به عبر برامج موثوقة:
- **برامج ومؤسسات وطنية وإقليمية:** معهد تكنولوجيا المعلومات (**ITI**)، والمعهد القومي للاتصالات (**NTI**)، وبرامج وزارة الشباب والرياضة، وشبكة **IEEE**، ومنصة **إدراك (Edraak)**.
- **مسارات عالمية تطبيقية:** شهادات Google المهنية، وIBM SkillsBuild، وMicrosoft Learn، ومنصات Coursera وedX وKhan Academy.

ابدأ بمشروع صغير حقيقي يحل مشكلة لجهة أو شركة حولك، ووثّقه بصدق؛ خطوة عملية واحدة متقنة تساوي عشرات الساعات من المشاهدة السلبية.

---EN---
In a market where frameworks shift every few months, the durable advantage for young graduates is not memorizing one tool, but building continuous adaptability and turning skills into tangible real-world work.

> In a fast-changing world, the defining skill is the ability to adapt, learn continuously, and translate knowledge into measurable impact.

## Four Durable Skill Pillars

1. **Applied Technical Craft:** Software engineering, data analysis, applied AI, and cybersecurity grounded in shipped projects rather than certificate collecting.
2. **Critical Problem Solving:** Decomposing ambiguous problems before choosing tools.
3. **Clear Communication:** Explaining complex work plainly to clients and teammates.
4. **Teamwork & Community Leadership:** Student clubs, volunteering, and hackathons compress years of workplace learning.

Pick one trusted track—through **ITI**, **NTI**, **IEEE**, **Edraak**, or global programs like **Google Career Certificates**, **IBM SkillsBuild**, and **Microsoft Learn**—and ship one real project that solves a concrete problem.
`,vv={"enterprise-ai":{ar:"الذكاء الاصطناعي للمؤسسات",en:"Enterprise AI"},fde:{ar:"هندسة الحلول الميدانية",en:"Field Engineering (FDE)"},policy:{ar:"السياسات والسيادة الرقمية",en:"Policy & Sovereignty"},youth:{ar:"الشباب وسوق العمل",en:"Youth & Careers"},engineering:{ar:"الهندسة والمصدر المفتوح",en:"Engineering & Open Source"},perspectives:{ar:"رؤى ووجهات نظر",en:"Perspectives"}},a_={"enterprise-ai":"/assets/articles/cover-sovereign-ai.jpg",fde:"/assets/articles/cover-fde-engineering.jpg",policy:"/assets/articles/cover-tech-policy.jpg",youth:"/assets/articles/cover-youth-education.jpg",engineering:"/assets/articles/cover-opensource-docs.jpg",perspectives:"/assets/articles/cover-tech-policy.jpg"},i_=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],r_=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function l_(d){const s=d.split("-").map(v=>Number.parseInt(v,10));if(s.length!==3||s.some(v=>Number.isNaN(v)))return{ar:d,en:d};const[u,c,f]=s,m=Math.max(0,Math.min(11,c-1));return{ar:`${f} ${i_[m]} ${u}`,en:`${r_[m]} ${f}, ${u}`}}function s_(d){const s=d.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);if(!s)return{meta:{},body:d};const u={};for(const c of s[1].split(/\r?\n/)){const f=c.trim();if(!f||f.startsWith("#"))continue;const m=f.indexOf(":");if(m===-1)continue;const v=f.slice(0,m).trim();let y=f.slice(m+1).trim();(y.startsWith('"')&&y.endsWith('"')||y.startsWith("'")&&y.endsWith("'"))&&(y=y.slice(1,-1)),u[v]=y}return{meta:u,body:s[2]}}function _y(d){return d.replace(/^\|/,"").replace(/\|$/,"").split("|").map(s=>s.trim())}function o_(d){return/^\|?(\s*:?-{2,}:?\s*\|)+\s*:?-{2,}:?\s*\|?$/.test(d.trim())}function Sy(d){const s=[],u=d.split(/\r?\n/);let c=[],f=[],m=[];const v=()=>{c.length&&(s.push({type:"p",text:c.join(" ").trim()}),c=[])},y=()=>{f.length&&(s.push({type:"ul",items:[...f]}),f=[])},R=()=>{if(m.length>=2){const A=_y(m[0]),j=o_(m[1])?2:1,D=m.slice(j).map(_y);s.push({type:"table",headers:A,rows:D})}else m.length===1&&s.push({type:"p",text:m[0]});m=[]};let k=0;for(const A of u){const j=A.trim();if(!j){v(),y(),R();continue}const D=j.match(/^\[diagram:([a-z0-9-]+)\]$/i);if(D){v(),y(),R(),s.push({type:"diagram",id:D[1].toLowerCase()});continue}if(j.startsWith("|")&&j.endsWith("|")){v(),y(),m.push(j);continue}R(),j.startsWith("### ")?(v(),y(),s.push({type:"h3",text:j.slice(4).trim()})):j.startsWith("## ")?(v(),y(),s.push({type:"h2",text:j.slice(3).trim(),id:`sec-${k++}`})):j.startsWith("> ")?(v(),y(),s.push({type:"quote",text:j.slice(2).trim()})):j.startsWith("- ")||j.startsWith("* ")?(v(),f.push(j.slice(2).trim())):(y(),c.push(j))}return v(),y(),R(),s}const c_=Object.assign({"/content/articles/01-technology-as-measure-of-progress.md":cx,"/content/articles/02-sovereign-offline-ai-for-enterprises.md":ux,"/content/articles/03-what-is-forward-deployed-engineering.md":dx,"/content/articles/04-bridging-universities-and-modern-tech-market.md":fx,"/content/articles/05-arabic-voice-and-whatsapp-agents-in-business.md":hx,"/content/articles/06-no-api-erp-and-legacy-automation.md":mx,"/content/articles/07-why-offline-first-systems-win-in-the-field.md":gx,"/content/articles/08-improving-arabic-in-global-open-source.md":px,"/content/articles/09-ai-unit-economics-local-vs-cloud-tco.md":yx,"/content/articles/10-spec-driven-development-with-ai.md":vx,"/content/articles/11-digital-twins-and-smart-factories-in-mena.md":bx,"/content/articles/12-mechatronics-mindset-in-modern-software.md":xx,"/content/articles/13-why-rag-fails-on-arabic-documents.md":_x,"/content/articles/14-mcp-protocol-and-rbac-in-enterprise-ai.md":Sx,"/content/articles/15-why-80-percent-of-enterprise-ai-demos-fail.md":Ax,"/content/articles/16-pdpl-data-protection-egypt-saudi-uae.md":Ex,"/content/articles/17-first-48-hours-of-an-fde-in-enterprise.md":wx,"/content/articles/18-preventing-prompt-injection-and-data-leaks.md":Tx,"/content/articles/19-small-specialized-models-vs-giant-llms.md":Nx,"/content/articles/20-human-in-the-loop-ai-governance.md":Cx,"/content/articles/21-will-ai-replace-engineers-honest-answer.md":jx,"/content/articles/22-hybrid-search-for-arabic-archives.md":Dx,"/content/articles/23-e-invoicing-and-digital-tax-compliance-ai.md":Mx,"/content/articles/24-building-proof-of-work-not-just-a-cv.md":zx,"/content/articles/25-zero-mock-testing-in-production-ai.md":Rx,"/content/articles/26-llm-failover-and-resilience-architecture.md":Ox,"/content/articles/27-multi-agent-workflows-when-they-help.md":kx,"/content/articles/28-measuring-ai-roi-before-building.md":Lx,"/content/articles/29-day-2-operations-after-handover.md":Ux,"/content/articles/30-ai-in-proptech-and-real-estate-mena.md":Bx,"/content/articles/31-ai-in-logistics-and-supply-chain-mena.md":Ix,"/content/articles/32-digital-forensics-and-legal-document-ai.md":Hx,"/content/articles/33-factory-catalogs-and-instant-pricing-ai.md":Gx,"/content/articles/34-technological-national-security-explained.md":qx,"/content/articles/35-govtech-reengineering-citizen-services.md":Yx,"/content/articles/36-syndicates-and-engineers-in-ai-era.md":Vx,"/content/articles/37-technology-for-non-engineering-students.md":Xx,"/content/articles/38-lessons-from-founding-techno-egypt.md":Qx,"/content/articles/39-postgres-vs-vector-databases-for-ai.md":Px,"/content/articles/40-applied-ai-engineer-roadmap-2027.md":Fx,"/content/articles/41-arab-cyber-physical-systems-morocco-egypt.md":Zx,"/content/articles/42-from-karate-injury-and-service-to-applied-ai.md":Wx,"/content/articles/43-foreign-api-dependency-and-ugly-20-percent.md":Kx,"/content/articles/44-dumb-cameras-to-edge-ai-industrial-safety.md":Jx,"/content/articles/45-air-gapped-hybrid-rag-2m-chunks-systems-engineering.md":$x,"/content/articles/46-data-residency-graphrag-visual-grounding.md":e_,"/content/articles/47-mission-critical-offline-wms-pos-engineering.md":n_,"/content/articles/48-freelancing-and-future-proof-skills-arab-youth.md":t_});function u_(d){return d==="policy"||d==="enterprise-ai"||d==="fde"||d==="youth"||d==="engineering"||d==="perspectives"?d:"enterprise-ai"}const d_=Object.entries(c_).map(([d,s])=>{const{meta:u,body:c}=s_(s),f=d.split("/").pop()?.replace(/\.md$/,"")||"article",m=u.slug||f,v=u_(u.category),y=u.publishDate||"2026-12-20",R=u.cover||a_[v],[k,A]=c.split(/\r?\n---EN---\r?\n/);return{slug:m,status:u.status==="draft"?"draft":"published",publishDate:y,dateLabel:l_(y),category:v,categoryLabel:vv[v],featured:u.featured==="true",cover:R,sourceNote:u.sourceNote_ar||u.sourceNote_en?{ar:u.sourceNote_ar||u.sourceNote_en||"",en:u.sourceNote_en||u.sourceNote_ar||""}:void 0,title:{ar:u.title_ar||m,en:u.title_en||u.title_ar||m},excerpt:{ar:u.excerpt_ar||"",en:u.excerpt_en||u.excerpt_ar||""},readTime:{ar:u.readTime_ar||"4 دقائق قراءة",en:u.readTime_en||"4 min read"},relatedUrl:u.relatedUrl||void 0,relatedLabel:u.relatedLabel||void 0,blocks:{ar:Sy(k||""),en:Sy(A||k||"")}}});function Rc(){const d=new Date().toISOString().slice(0,10);return d_.filter(s=>s.status==="published"&&s.publishDate<=d).sort((s,u)=>u.publishDate.localeCompare(s.publishDate))}function f_(d){return Rc().find(s=>s.slug===d)}function h_(d,s=3){const u=Rc().filter(m=>m.slug!==d.slug),c=u.filter(m=>m.category===d.category),f=u.filter(m=>m.category!==d.category);return[...c,...f].slice(0,s)}function m_(d){return typeof window<"u"&&window.location.origin.startsWith("http")?`${window.location.origin}/articles/${d}/`:`https://moshaban.me/articles/${d}/`}var g_=qy();function bv({items:d,index:s,closeLabel:u,onClose:c,onChange:f}){if(we.useEffect(()=>{if(s===null)return;const v=document.body.style.overflow;document.body.style.overflow="hidden",window.__lenis?.stop();const y=R=>{R.key==="Escape"?c():R.key==="ArrowRight"?f((s+1)%d.length):R.key==="ArrowLeft"&&f((s-1+d.length)%d.length)};return window.addEventListener("keydown",y),()=>{document.body.style.overflow=v,window.__lenis?.start(),window.removeEventListener("keydown",y)}},[s,d.length,f,c]),s===null||!d[s]||typeof document>"u")return null;const m=d[s];return g_.createPortal(l.jsx("div",{className:"lightbox-backdrop",role:"dialog","aria-modal":"true","aria-label":m.title,onClick:v=>{v.target===v.currentTarget&&c()},children:l.jsxs("div",{className:"lightbox-box",children:[l.jsxs("div",{className:"lightbox-bar",children:[l.jsxs("div",{children:[l.jsx("strong",{children:m.title}),m.subtitle&&l.jsx("div",{style:{fontSize:13,color:"#d4d4d8",marginTop:4},children:m.subtitle})]}),l.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexShrink:0},children:[d.length>1&&l.jsxs(l.Fragment,{children:[l.jsx("button",{type:"button",className:"ctrl-btn lightbox-ctrl",onClick:()=>f((s-1+d.length)%d.length),"aria-label":"Previous",children:l.jsx(l1,{size:16,"aria-hidden":"true"})}),l.jsxs("span",{className:"mono",style:{fontSize:12,color:"#d4d4d8",padding:"0 4px"},children:[s+1,"/",d.length]}),l.jsx("button",{type:"button",className:"ctrl-btn lightbox-ctrl",onClick:()=>f((s+1)%d.length),"aria-label":"Next",children:l.jsx(s1,{size:16,"aria-hidden":"true"})})]}),l.jsx("button",{type:"button",className:"ctrl-btn lightbox-ctrl",onClick:c,"aria-label":u,children:l.jsx(o1,{size:16,"aria-hidden":"true"})})]})]}),l.jsx("div",{className:"lightbox-stage",children:l.jsx("img",{src:m.src,alt:m.title})})]})}),document.body)}function xc({children:d,className:s="",maxTilt:u=4,style:c}){const f=we.useRef(null),m=we.useRef(0),v=()=>!(typeof window>"u"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||window.matchMedia?.("(pointer: coarse)").matches),y=k=>{if(!v())return;const A=f.current;if(!A)return;const j=A.getBoundingClientRect(),D=(k.clientX-j.left)/j.width,E=(k.clientY-j.top)/j.height,I=(.5-E)*(u*2),Z=(D-.5)*(u*2),W=`${(D*100).toFixed(1)}%`,Se=`${(E*100).toFixed(1)}%`;m.current&&window.cancelAnimationFrame(m.current),m.current=window.requestAnimationFrame(()=>{A.style.setProperty("--mx",W),A.style.setProperty("--my",Se),A.style.transform=`perspective(1000px) rotateX(${I.toFixed(2)}deg) rotateY(${Z.toFixed(2)}deg) translateY(-2px)`})},R=()=>{const k=f.current;k&&(m.current&&window.cancelAnimationFrame(m.current),k.style.transform="",k.style.removeProperty("--mx"),k.style.removeProperty("--my"))};return l.jsx("div",{ref:f,className:`tilt-glass${s?` ${s}`:""}`,style:c,onMouseMove:y,onMouseLeave:R,children:d})}const Ay=[Ry,Oy,ky],Ey=[Nf,Ly,Cf,Uy];function p_(){const{locale:d,navigate:s}=ba(),u=Ia(d),c=d==="ar"?wf:Tf,f=Rc(),m=f[0],[v,y]=we.useState(null),R=[{src:"/assets/media/panorama-banner.jpg",title:d==="ar"?"بانوراما المسيرة الإعلامية والميدانية":"Media, Ministerial & Field Highlights Panorama",subtitle:d==="ar"?"لقاءات القنوات المصرية، والفعاليات مع وزارة الشباب والرياضة، والتكريمات، وندوات تأهيل الشباب.":"Egyptian TV interviews, Ministry of Youth briefings, official honors, and youth leadership sessions."},{src:"/assets/media/mosaic-wall.jpg",title:d==="ar"?"الجدارية الشاملة للمحطات والتكريمات":"Full Career & Public Engagements Mosaic",subtitle:d==="ar"?"تجميعة موثقة للظهور الإعلامي، والفعاليات الوزارية، والهاكاثونات، والوفود الدولية، والشهادات.":"Verified mosaic of national broadcasts, ministerial sessions, hackathons, regional delegations, and honors."}],k=[{id:pr[1].id,src:pr[1].stillSrc,title:pr[1].program[d],meta:pr[1].network[d]},{id:Ln[0].id,src:Ln[0].src,title:Ln[0].title[d],meta:Ln[0].year},{id:Ln[2].id,src:Ln[2].src,title:Ln[2].title[d],meta:Ln[2].year},{id:Ii[0].id,src:Ii[0].src,title:Ii[0].title[d],meta:Ii[0].year},{id:Ln[1].id,src:Ln[1].src,title:Ln[1].title[d],meta:Ln[1].year},{id:Ln[4].id,src:Ln[4].src,title:Ln[4].title[d],meta:Ln[4].year}];return l.jsxs("main",{className:"main",children:[l.jsxs("section",{className:"hero",children:[l.jsx("div",{className:"hero-aura","aria-hidden":"true"}),l.jsxs("div",{className:"hero__content",children:[l.jsxs("span",{className:"section-kicker",children:[l.jsx(c1,{size:13,strokeWidth:1.8,"aria-hidden":"true"}),l.jsx("span",{children:u.hero.kicker})]}),l.jsx("h1",{className:"hero__name",children:Me.displayName[d]}),l.jsx("p",{className:"hero__roles",children:u.hero.roles}),l.jsx("p",{className:"hero__summary",children:u.hero.summary}),l.jsxs("blockquote",{className:"hero__quote",children:[l.jsx("p",{children:u.hero.quote}),l.jsx("cite",{children:u.hero.quoteCite})]}),l.jsxs("div",{className:"hero__actions",children:[l.jsxs("a",{href:"/biography",className:"btn-primary",onClick:A=>{A.preventDefault(),s("/biography")},children:[l.jsx(jy,{size:15,strokeWidth:1.7,"aria-hidden":"true"}),l.jsx("span",{children:u.hero.ctaBio}),l.jsx(c,{size:15,"aria-hidden":"true"})]}),l.jsxs("a",{href:"/media",className:"btn-secondary",onClick:A=>{A.preventDefault(),s("/media")},children:[l.jsx(Dy,{size:15,strokeWidth:1.7,"aria-hidden":"true"}),l.jsx("span",{children:u.hero.ctaMedia})]}),l.jsxs("a",{href:"/press",className:"btn-secondary",onClick:A=>{A.preventDefault(),s("/press")},children:[l.jsx(Es,{size:15,strokeWidth:1.7,"aria-hidden":"true"}),l.jsx("span",{children:u.hero.ctaPress})]})]})]}),l.jsx(xc,{maxTilt:4.5,className:"portrait-tilt",children:l.jsxs("figure",{className:"portrait-frame",style:{margin:0},children:[l.jsx("div",{className:"portrait-frame__media",children:l.jsx("img",{src:"/assets/gallery/ms_01.jpg",alt:Me.fullName[d]})}),l.jsxs("figcaption",{className:"portrait-frame__caption",children:[l.jsx("strong",{children:Me.shortName[d]}),l.jsx("span",{children:u.hero.portraitSub})]})]})})]}),m&&l.jsx(en,{delay:60,children:l.jsxs("a",{href:`/articles/${m.slug}`,className:"dispatch-bar",onClick:A=>{A.preventDefault(),s(`/articles/${m.slug}`)},children:[l.jsxs("div",{className:"dispatch-bar__main",children:[l.jsxs("span",{className:"badge badge--brass",style:{gap:6},children:[l.jsx(ws,{size:12,strokeWidth:1.8,"aria-hidden":"true"}),l.jsx("span",{children:u.home.dispatchLabel})]}),l.jsx("span",{className:"dispatch-bar__title",children:m.title[d]})]}),l.jsxs("span",{className:"dispatch-bar__meta",children:[l.jsx(bl,{size:13,strokeWidth:1.7,"aria-hidden":"true"}),l.jsx("span",{children:m.readTime[d]}),l.jsx(c,{size:14,"aria-hidden":"true"})]})]})}),l.jsx(en,{delay:90,children:l.jsxs("figure",{className:"panorama-card",style:{marginInline:0},children:[l.jsx("button",{type:"button",className:"panorama-card__btn",onClick:()=>y(0),"aria-label":d==="ar"?"فتح بانوراما المسيرة الإعلامية والميدانية بالحجم الكامل":"Open media and field panorama in full size",children:l.jsxs("div",{className:"panorama-card__frame",children:[l.jsx("img",{src:"/assets/media/panorama-banner.jpg",alt:d==="ar"?"بانوراما المسيرة الإعلامية والميدانية للمهندس محمد شعبان إبراهيم العتماني":"Media and field engagements panorama of Eng. Mohamed Shaban Ibrahim El-Atmani",loading:"lazy"}),l.jsxs("span",{className:"panorama-card__zoom",children:[l.jsx(My,{size:13,strokeWidth:1.8,"aria-hidden":"true"}),l.jsx("span",{children:d==="ar"?"عرض الجدارية كاملة":"Expand Panorama"})]})]})}),l.jsxs("figcaption",{className:"panorama-card__bar",children:[l.jsx("span",{className:"panorama-card__caption",children:d==="ar"?"بانوراما موثقة: لقاءات تلفزيونية، وفعاليات وزارية، وتكريمات، وندوات شبابية":"Verified Panorama: National broadcasts, ministerial briefings, honors & youth sessions"}),l.jsxs("a",{href:"/media",className:"section-more",onClick:A=>{A.preventDefault(),s("/media")},children:[l.jsx("span",{children:u.home.mediaMore}),l.jsx(c,{size:14,"aria-hidden":"true"})]})]})]})}),l.jsx(en,{children:l.jsxs("section",{className:"section",children:[l.jsx("div",{className:"section-header",children:l.jsxs("div",{children:[l.jsxs("span",{className:"section-kicker",children:[l.jsx(zy,{size:13,strokeWidth:1.8,"aria-hidden":"true"}),l.jsx("span",{children:u.home.dimsKicker})]}),l.jsx("h2",{className:"section-title",children:u.home.dimsTitle})]})}),l.jsx("div",{className:"grid-3",children:u.home.dims.map((A,j)=>{const D=Ay[j%Ay.length];return l.jsx(en,{delay:j*70,children:l.jsx(xc,{maxTilt:3,style:{height:"100%"},children:l.jsxs("article",{className:"card",style:{height:"100%"},children:[l.jsxs("div",{className:"card__head-row",children:[l.jsx("span",{className:"icon-chip","aria-hidden":"true",children:l.jsx(D,{size:17,strokeWidth:1.65})}),l.jsxs("span",{className:"card__num ltr",children:["/",A.num]})]}),l.jsx("h3",{className:"card__title",children:A.title}),l.jsx("p",{className:"card__body",children:A.body}),l.jsxs("a",{href:A.to,className:"section-more",onClick:E=>{E.preventDefault(),s(A.to)},children:[l.jsx("span",{children:A.cta}),l.jsx(c,{size:14,"aria-hidden":"true"})]})]})})},A.num)})})]})}),l.jsx(en,{children:l.jsxs("section",{className:"section",children:[l.jsxs("div",{className:"section-header",children:[l.jsxs("div",{children:[l.jsxs("span",{className:"section-kicker",children:[l.jsx(Nf,{size:13,strokeWidth:1.8,"aria-hidden":"true"}),l.jsx("span",{children:u.home.visionKicker})]}),l.jsx("h2",{className:"section-title",children:u.home.visionTitle})]}),l.jsxs("a",{href:"/vision",className:"section-more",onClick:A=>{A.preventDefault(),s("/vision")},children:[l.jsx("span",{children:u.home.visionMore}),l.jsx(c,{size:14,"aria-hidden":"true"})]})]}),l.jsx("div",{className:"grid-2",children:Vy.map((A,j)=>{const D=Ey[j%Ey.length];return l.jsx(en,{delay:j%2*70,children:l.jsx(xc,{maxTilt:2.8,style:{height:"100%"},children:l.jsxs("article",{className:"card",style:{height:"100%"},children:[l.jsxs("div",{className:"card__head-row",children:[l.jsx("span",{className:"icon-chip","aria-hidden":"true",children:l.jsx(D,{size:17,strokeWidth:1.65})}),l.jsxs("span",{className:"card__num ltr",children:["/",A.index]})]}),l.jsx("h3",{className:"card__title",children:A.title[d]}),l.jsx("p",{className:"card__body",children:A.thesis[d]})]})})},A.index)})})]})}),l.jsx(en,{children:l.jsxs("section",{className:"section",children:[l.jsxs("div",{className:"section-header",children:[l.jsxs("div",{children:[l.jsxs("span",{className:"section-kicker",children:[l.jsx(By,{size:13,strokeWidth:1.8,"aria-hidden":"true"}),l.jsx("span",{children:u.home.mediaKicker})]}),l.jsx("h2",{className:"section-title",children:u.home.mediaTitle})]}),l.jsxs("a",{href:"/media",className:"section-more",onClick:A=>{A.preventDefault(),s("/media")},children:[l.jsx("span",{children:u.home.mediaMore}),l.jsx(c,{size:14,"aria-hidden":"true"})]})]}),l.jsx("div",{className:"grid-3",children:k.map((A,j)=>l.jsx(en,{delay:j%3*60,children:l.jsxs("button",{type:"button",className:"media-card",style:{width:"100%",height:"100%"},onClick:()=>s("/media"),children:[l.jsx("div",{className:"media-card__frame",children:l.jsx("img",{src:A.src,alt:A.title,loading:"lazy"})}),l.jsxs("div",{className:"media-card__body",children:[l.jsx("h3",{className:"media-card__title",children:A.title}),l.jsx("span",{className:"media-card__meta",children:A.meta})]})]})},A.id))})]})}),l.jsx(en,{children:l.jsxs("section",{className:"section",children:[l.jsxs("div",{className:"section-header",children:[l.jsxs("div",{children:[l.jsxs("span",{className:"section-kicker",children:[l.jsx(ws,{size:13,strokeWidth:1.8,"aria-hidden":"true"}),l.jsx("span",{children:u.home.articlesKicker})]}),l.jsx("h2",{className:"section-title",children:u.home.articlesTitle})]}),l.jsxs("a",{href:"/articles",className:"section-more",onClick:A=>{A.preventDefault(),s("/articles")},children:[l.jsx("span",{children:u.home.articlesMore}),l.jsx(c,{size:14,"aria-hidden":"true"})]})]}),f[0]&&l.jsx(xc,{maxTilt:2.2,style:{marginBottom:"var(--space-4)"},children:l.jsxs("a",{href:`/articles/${f[0].slug}`,className:"article-lead",style:{marginBottom:0},onClick:A=>{A.preventDefault(),s(`/articles/${f[0].slug}`)},children:[l.jsx("div",{className:"article-lead__media",children:l.jsx("img",{src:f[0].cover,alt:f[0].title[d],loading:"lazy"})}),l.jsxs("div",{className:"article-lead__body",children:[l.jsx("span",{className:"badge badge--brass",style:{alignSelf:"flex-start"},children:f[0].categoryLabel[d]}),l.jsx("h3",{className:"article-lead__title",children:f[0].title[d]}),l.jsx("p",{className:"article-lead__excerpt",children:f[0].excerpt[d]}),l.jsxs("div",{className:"article-card__foot",style:{marginTop:8},children:[l.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[l.jsx(Ts,{size:13,strokeWidth:1.7,"aria-hidden":"true"}),l.jsx("span",{children:f[0].dateLabel[d]})]}),l.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6,color:"var(--brass)",fontWeight:600},children:[l.jsx(bl,{size:13,strokeWidth:1.7,"aria-hidden":"true"}),l.jsx("span",{children:f[0].readTime[d]}),l.jsx(c,{size:14,"aria-hidden":"true"})]})]})]})]})}),l.jsx("div",{style:{display:"flex",flexDirection:"column",gap:16},children:f.slice(1,4).map(A=>l.jsxs("a",{href:`/articles/${A.slug}`,className:"article-row-thumb",onClick:j=>{j.preventDefault(),s(`/articles/${A.slug}`)},children:[l.jsx("img",{src:A.cover,alt:A.title[d],className:"article-row-thumb__img",loading:"lazy"}),l.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,minWidth:0},children:[l.jsxs("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"center",gap:8},children:[l.jsx("span",{className:"badge badge--brass",children:A.categoryLabel[d]}),l.jsxs("span",{style:{fontSize:12.5,color:"var(--ink-subtle)",display:"inline-flex",alignItems:"center",gap:4},children:[l.jsx(Ts,{size:12,"aria-hidden":"true"}),l.jsx("span",{children:A.dateLabel[d]})]}),l.jsxs("span",{style:{fontSize:12.5,color:"var(--ink-subtle)",display:"inline-flex",alignItems:"center",gap:4},children:[l.jsx(bl,{size:12,"aria-hidden":"true"}),l.jsx("span",{children:A.readTime[d]})]})]}),l.jsx("h3",{className:"article-card__title",children:A.title[d]}),l.jsx("p",{className:"article-card__excerpt",style:{flex:"none"},children:A.excerpt[d]})]})]},A.slug))})]})}),l.jsx(bv,{items:R,index:v,closeLabel:u.media.close,onClose:()=>y(null),onChange:y})]})}const wy=[Cf,Iy,Ry,jf];function y_(){const{locale:d}=ba(),s=Ia(d);return l.jsxs("main",{className:"main",children:[l.jsxs("div",{className:"page-head",children:[l.jsxs("span",{className:"section-kicker",children:[l.jsx(jy,{size:13,strokeWidth:1.8,"aria-hidden":"true"}),l.jsx("span",{children:s.biography.kicker})]}),l.jsx("h1",{className:"page-title",children:s.biography.title}),l.jsx("p",{className:"page-lede",children:s.biography.lede})]}),l.jsx(en,{children:l.jsxs("section",{className:"section",children:[l.jsx("div",{className:"section-header",children:l.jsx("h2",{className:"section-title",children:s.biography.factsTitle})}),l.jsx("div",{className:"grid-2",children:s.biography.facts.map((u,c)=>{const f=wy[c%wy.length];return l.jsxs("div",{className:"card",style:{padding:"16px 20px",flexDirection:"row",alignItems:"flex-start",gap:14},children:[l.jsx("span",{className:"icon-chip","aria-hidden":"true",children:l.jsx(f,{size:16,strokeWidth:1.65})}),l.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[l.jsx("span",{style:{fontSize:12.5,fontWeight:600,color:"var(--ink-subtle)"},children:u.k}),l.jsx("span",{style:{fontSize:15.5,fontWeight:600,color:"var(--ink)"},children:u.v})]})]},u.k)})})]})}),l.jsx(en,{children:l.jsxs("section",{className:"section",children:[l.jsx("div",{className:"section-header",children:l.jsxs("h2",{className:"section-title",style:{display:"inline-flex",alignItems:"center",gap:10},children:[l.jsx(u1,{size:19,strokeWidth:1.7,style:{color:"var(--brass)"},"aria-hidden":"true"}),l.jsx("span",{children:s.biography.timelineTitle})]})}),l.jsx("div",{className:"rows",children:k1.map(u=>l.jsxs("div",{className:"row",children:[l.jsxs("div",{className:"row__main",children:[l.jsx("span",{className:"row__title",children:u.role[d]}),l.jsx("span",{style:{fontSize:14,fontWeight:600,color:"var(--brass)"},children:u.entity[d]}),l.jsx("span",{className:"row__sub",children:u.summary[d]})]}),l.jsx("span",{className:"row__meta",children:u.period})]},`${u.entity.en}-${u.role.en}`))})]})}),l.jsx(en,{children:l.jsxs("section",{className:"section",children:[l.jsx("div",{className:"section-header",children:l.jsxs("h2",{className:"section-title",style:{display:"inline-flex",alignItems:"center",gap:10},children:[l.jsx(jf,{size:19,strokeWidth:1.7,style:{color:"var(--brass)"},"aria-hidden":"true"}),l.jsx("span",{children:s.biography.credentialsTitle})]})}),l.jsx("div",{className:"grid-2",children:L1[d].map(u=>l.jsxs("div",{className:"card",style:{padding:"14px 18px",flexDirection:"row",alignItems:"flex-start",gap:10},children:[l.jsx(d1,{size:17,strokeWidth:1.7,style:{color:"var(--brass)",flexShrink:0,marginTop:3},"aria-hidden":"true"}),l.jsx("span",{style:{fontSize:14.5,color:"var(--ink-secondary)",lineHeight:1.65},children:u})]},u))})]})}),l.jsx(en,{children:l.jsxs("section",{className:"section",children:[l.jsx("div",{className:"section-header",children:l.jsxs("h2",{className:"section-title",style:{display:"inline-flex",alignItems:"center",gap:10},children:[l.jsx(f1,{size:19,strokeWidth:1.7,style:{color:"var(--brass)"},"aria-hidden":"true"}),l.jsx("span",{children:d==="ar"?"أسئلة شائعة وإجابات مباشرة":"Frequently Asked Questions"})]})}),l.jsx("div",{className:"faq-list",children:O1[d].map(u=>l.jsxs("article",{className:"faq-item",children:[l.jsx("h3",{className:"faq-item__q",children:u.q}),l.jsx("p",{className:"faq-item__a",children:u.a})]},u.q))})]})})]})}const Ty=[Nf,Ly,Cf,Uy];function v_(){const{locale:d}=ba(),s=Ia(d);return l.jsxs("main",{className:"main",children:[l.jsxs("div",{className:"page-head",children:[l.jsxs("span",{className:"section-kicker",children:[l.jsx(zy,{size:13,strokeWidth:1.8,"aria-hidden":"true"}),l.jsx("span",{children:s.vision.kicker})]}),l.jsx("h1",{className:"page-title",children:s.vision.title}),l.jsx("p",{className:"page-lede",children:s.vision.lede})]}),l.jsx("section",{className:"section",children:l.jsx("div",{className:"grid-2",children:Vy.map((u,c)=>{const f=Ty[c%Ty.length];return l.jsx(en,{delay:c%2*70,children:l.jsxs("article",{className:"card",style:{height:"100%"},children:[l.jsxs("div",{className:"card__head-row",children:[l.jsx("span",{className:"icon-chip","aria-hidden":"true",children:l.jsx(f,{size:17,strokeWidth:1.65})}),l.jsxs("span",{className:"card__num ltr",children:["/",u.index]})]}),l.jsx("h2",{className:"card__title",children:u.title[d]}),l.jsx("p",{className:"card__body",children:u.thesis[d]}),l.jsxs("div",{style:{paddingTop:10,borderTop:"1px solid var(--border)"},children:[l.jsx("span",{style:{fontSize:12.5,fontWeight:700,color:"var(--brass)"},children:s.vision.actionLabel}),l.jsx("ul",{className:"card__list",children:u.actions[d].map(m=>l.jsx("li",{children:m},m))})]})]})},u.index)})})})]})}const b_=[{id:"nisronix-enterprise",year:"2025 – 2026",name:{ar:"منصات ذكاء اصطناعي مؤسسية معزولة (أوفلاين بالكامل)",en:"Offline-First Sovereign Enterprise AI Platforms"},context:{ar:"نسرونكس (Nisronix Systems)",en:"Nisronix Systems"},summary:{ar:"أنظمة بحث وتحليل مستندات عربية وتفريغ صوتي محلي تعمل داخل خوادم المؤسسة بدون أي تسريب سحابي.",en:"On-premise Arabic document intelligence, private search, and local speech processing with zero cloud dependency."},outcome:{ar:"تشغيل محلي آمن",en:"100% Offline"}},{id:"alia-crm",year:"2025 – 2026",name:{ar:"منظومة إدارة الأعمال والـ CRM والأتمتة الذكية",en:"Enterprise CRM, Multi-Agent & Workflow Automation"},context:{ar:"قطاع الأعمال والمجموعات الصناعية (ALIA / OMC)",en:"Enterprise & Industrial Groups (ALIA / OMC)"},summary:{ar:"توحيد مسارات المبيعات وتطوير الأعمال ووكلاء واتساب الذكية ولوحات المؤشرات التنفيذية للإدارة العليا.",en:"Unified sales pipelines, Arabic WhatsApp AI agents, workflow automation, and executive BI dashboards."},outcome:{ar:"تشغيل مؤسسي متعدد الشركات",en:"Multi-Entity Ops"}},{id:"airforce-supply",year:"2026",name:{ar:"منظومة الإمداد والمخازن ونقاط الصرف أوفلاين",en:"Air-Gapped Supply, Inventory & POS Platform"},context:{ar:"القوات الجوية المصرية (هندسة المطارات)",en:"Egyptian Air Force (Airfield Engineering)"},summary:{ar:"نظام محلي عالي الاعتمادية لإدارة المخازن ونقاط الصرف يعمل بدون إنترنت لتنظيم العمليات اليومية.",en:"Reliable offline-first inventory and point-of-sale ledger built for local unit service facilities."},outcome:{ar:"شهادة تقدير رسمية",en:"Official Commendation"}},{id:"merkato",year:"2024 – 2025",name:{ar:"منصة Merkato الصناعية (B2B)",en:"Merkato Industrial B2B Platform"},context:{ar:"مجموعة عمال مصر · برنامج إكسون موبيل GESR",en:"OMC Group · ExxonMobil GESR Program"},summary:{ar:"إدارة العمليات التقنية وتطوير المنصة الصناعية التي حصدت تقدير وجائزة إكسون موبيل ومؤسسة مصر الخير GESR.",en:"Technical operations and platform scaling for the industrial marketplace recognized with the ExxonMobil GESR SaaS Prize."},outcome:{ar:"جائزة إكسون موبيل GESR",en:"ExxonMobil GESR Award"}},{id:"oil-skimmer",year:"2024",name:{ar:"وحدة بحرية ذكية لكشط الزيوت وحماية البيئة المائية",en:"Autonomous Marine Oil-Spill Recovery Vessel (USV)"},context:{ar:"هندسة الميكاترونكس والأنظمة المدمجة",en:"Mechatronics & Embedded Control Engineering"},summary:{ar:"نظام ميكاتروني يجمع بين التصميم الميكانيكي والرؤية الحاسوبية والتحكم عن بُعد لاستخلاص البقع الزيتية.",en:"Cyber-physical marine vessel combining mechanical skimming, computer vision slick detection, and telemetry."},outcome:{ar:"نموذج ميداني مكتمل",en:"Field-Tested Hardware"}}],x_=[{id:"sovereign-ai-kit",name:"nisronix/sovereign-ai-kit",registry:"MIT Kit",version:"GitHub",summary:{ar:"بنية تشغيل ذكاء اصطناعي معزولة محلياً مع معالجة المستندات العربية وحماية البيانات.",en:"Air-gapped enterprise AI stack with Arabic document normalization and local data guardrails."},repoUrl:"https://github.com/nisronix/sovereign-ai-kit",liveUrl:"https://github.com/nisronix/sovereign-ai-kit"},{id:"mena-compliance-kit",name:"nisronix/mena-compliance-kit",registry:"MIT Kit",version:"GitHub",summary:{ar:"أدوات تحقق مفتوحة المصدر لقواعد الفاتورة الإلكترونية وحماية البيانات في مصر والخليج.",en:"Open-source validators for Egypt ETA, Saudi ZATCA, and regional PDPL privacy compliance."},repoUrl:"https://github.com/nisronix/mena-compliance-kit",liveUrl:"https://github.com/nisronix/mena-compliance-kit"},{id:"ai-io-guard",name:"ai-io-guard",registry:"PyPI",version:"v0.2.0",summary:{ar:"جدار حماية يعمل أوفلاين لمنع تسريب البيانات الشخصية والبنكية عبر نماذج الذكاء الاصطناعي.",en:"Offline PII redactor and data-boundary firewall for enterprise LLM workflows."},repoUrl:"https://github.com/m0shaban/ai-io-guard",liveUrl:"https://pypi.org/project/ai-io-guard/"},{id:"pypdf-4686",name:"py-pdf/pypdf#4686",registry:"Upstream PR",version:"Open Source",summary:{ar:"مساهمة كود مباشرة في مكتبة pypdf العالمية لإصلاح قراءة ملفات PDF العربية القديمة.",en:"Direct upstream contribution to pypdf decoding legacy Arabic glyph encodings."},repoUrl:"https://github.com/py-pdf/pypdf/pull/4686",liveUrl:"https://github.com/py-pdf/pypdf/pull/4686"},{id:"arabic-docs-suite",name:"arabic-pdf-rag · arabic-docx-healer",registry:"PyPI",version:"Live",summary:{ar:"حزمتان لمعالجة ملفات PDF و Word العربية وإصلاح اتجاه النصوص لأنظمة البحث المؤسسي.",en:"Arabic-first PDF extraction and Word RTL layout repair packages for enterprise RAG."},repoUrl:"https://github.com/m0shaban/arabic-pdf-rag",liveUrl:"https://pypi.org/user/msalatmani/"},{id:"mena-primitives-and-infra",name:"mena-domain-primitives · prompt-shield · llm-failover · robovai-ocr",registry:"npm",version:"PyPI & npm",summary:{ar:"مجموعة أدوات مفتوحة المصدر لأمان الأوامر، واستمرارية تشغيل النماذج، وقراءة المستندات العربية.",en:"Suite of open-source TypeScript and Python utilities for prompt safety, LLM failover, and Arabic OCR."},repoUrl:"https://github.com/m0shaban",liveUrl:"https://www.npmjs.com/~moshaban"}];function __(){const{locale:d,theme:s}=ba(),u=Ia(d),c=s==="light"?"/assets/brand/nisronix-lockup-light.svg":"/assets/brand/nisronix-lockup-dark.svg";return l.jsxs("main",{className:"main",children:[l.jsxs("div",{className:"page-head",children:[l.jsxs("span",{className:"section-kicker",children:[l.jsx(h1,{size:13,strokeWidth:1.8,"aria-hidden":"true"}),l.jsx("span",{children:u.initiatives.kicker})]}),l.jsx("h1",{className:"page-title",children:u.initiatives.title}),l.jsx("p",{className:"page-lede",children:u.initiatives.lede})]}),l.jsx(en,{children:l.jsxs("section",{className:"section",children:[l.jsx("div",{className:"section-header",children:l.jsxs("h2",{className:"section-title",style:{display:"inline-flex",alignItems:"center",gap:10},children:[l.jsx(Oy,{size:19,strokeWidth:1.7,style:{color:"var(--brass)"},"aria-hidden":"true"}),l.jsx("span",{children:u.initiatives.flagshipsTitle})]})}),l.jsxs("div",{className:"grid-2",children:[l.jsxs("article",{className:"card",children:[l.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12},children:[l.jsx("img",{src:c,alt:"Nisronix",style:{height:24,width:"auto"}}),l.jsx("span",{className:"badge badge--brass",children:d==="ar"?"الذراع التكنولوجي":"Tech Company"})]}),l.jsx("h3",{className:"card__title",children:d==="ar"?"نسرونكس: هندسة البرمجيات والذكاء الاصطناعي للمؤسسات":"Nisronix Systems: Custom Software & AI Engineering"}),l.jsx("p",{className:"card__body",children:d==="ar"?"شركة هندسة برمجيات وحلول ذكاء اصطناعي تخدم الشركات والمؤسسات في مصر والخليج: تطوير البرمجيات المخصصة، ووكلاء الصوت وواتساب بالذكاء الاصطناعي بالعربية، وأتمتة أنظمة الـ ERP والعمليات، والمنصات المؤسسية المعزولة أوفلاين بالكامل، وأدوات التحقيق والتحليل الرقمي.":"Custom software and AI engineering company serving Egypt and the GCC: bespoke enterprise platforms, Arabic AI voice and WhatsApp agents, ERP workflow automation, 100%-offline enterprise deployments, and digital forensics."}),l.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:12,paddingTop:6},children:[l.jsxs("a",{href:Me.links.nisronix,target:"_blank",rel:"noreferrer noopener",className:"section-more ltr",children:[l.jsx("span",{children:"nisronix.com"}),l.jsx(ca,{size:14,"aria-hidden":"true"})]}),l.jsxs("a",{href:Me.links.nisronixGithub,target:"_blank",rel:"noreferrer noopener",className:"section-more ltr",children:[l.jsx("span",{children:"github.com/nisronix"}),l.jsx(ca,{size:14,"aria-hidden":"true"})]})]})]}),l.jsxs("article",{className:"card",children:[l.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12},children:[l.jsx("img",{src:"/assets/brand/techno-egypt-logo.jpg",alt:"Techno Egypt",style:{height:36,width:"auto",borderRadius:4,objectFit:"cover"}}),l.jsx("span",{className:"badge badge--brass",children:d==="ar"?"مبادرة شبابية":"Civic Youth Initiative"})]}),l.jsx("h3",{className:"card__title",children:d==="ar"?"مبادرة تكنو إيجيبت (Techno Egypt)":"Techno Egypt Initiative"}),l.jsx("p",{className:"card__body",children:d==="ar"?"مبادرة شبابية أسستها لتأهيل وتمكين الشباب في التكنولوجيا والهندسة والأمن السيبراني وريادة الأعمال. نُفّذت فعالياتها بالشراكة مع IEEE Computer Society R8 و IEEE Egypt بمشاركة أكثر من 45 خبيراً دولياً ومحلياً وطلاب من أكثر من 20 جامعة مصرية، والمشاركة في هاكاثون GenZeurs وقمة الذكاء الاصطناعي مع DotPy، وعُرضت على معالي وزير الشباب والرياضة.":"Youth initiative I founded to empower students and graduates in engineering, cybersecurity, and entrepreneurship, running flagship workshops with IEEE Computer Society R8 and IEEE Egypt (45+ experts across 20+ Egyptian universities), GenZeurs Hackathon, DotPy AI Summit, and a formal briefing with Egypt’s Minister of Youth & Sports."}),l.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:12,paddingTop:6},children:l.jsxs("a",{href:Me.links.technoEgypt,target:"_blank",rel:"noreferrer noopener",className:"section-more",children:[l.jsx("span",{children:d==="ar"?"صفحة مبادرة تكنو إيجيبت":"Techno Egypt Page"}),l.jsx(ca,{size:14,"aria-hidden":"true"})]})})]})]})]})}),l.jsx(en,{children:l.jsxs("section",{className:"section",children:[l.jsx("div",{className:"section-header",children:l.jsxs("h2",{className:"section-title",style:{display:"inline-flex",alignItems:"center",gap:10},children:[l.jsx(Iy,{size:19,strokeWidth:1.7,style:{color:"var(--brass)"},"aria-hidden":"true"}),l.jsx("span",{children:u.initiatives.systemsTitle})]})}),l.jsx("div",{className:"rows",children:b_.map(f=>l.jsxs("div",{className:"row",children:[l.jsxs("div",{className:"row__main",children:[l.jsxs("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"center",gap:8},children:[l.jsx("span",{className:"row__title",children:f.name[d]}),l.jsx("span",{className:"badge badge--brass",children:f.outcome[d]})]}),l.jsx("span",{style:{fontSize:13.5,fontWeight:600,color:"var(--ink-secondary)"},children:f.context[d]}),l.jsx("span",{className:"row__sub",children:f.summary[d]})]}),l.jsx("span",{className:"row__meta ltr",children:f.year})]},f.id))})]})}),l.jsx(en,{children:l.jsxs("section",{className:"section",children:[l.jsxs("div",{className:"section-header",children:[l.jsxs("div",{children:[l.jsxs("h2",{className:"section-title",style:{display:"inline-flex",alignItems:"center",gap:10},children:[l.jsx(ky,{size:19,strokeWidth:1.7,style:{color:"var(--brass)"},"aria-hidden":"true"}),l.jsx("span",{children:u.initiatives.ossTitle})]}),l.jsx("p",{style:{margin:"4px 0 0",fontSize:14,color:"var(--ink-muted)"},children:u.initiatives.ossSub})]}),l.jsxs("a",{href:Me.links.github,target:"_blank",rel:"noreferrer noopener",className:"section-more ltr",children:[l.jsx("span",{children:"github.com/m0shaban"}),l.jsx(ca,{size:14,"aria-hidden":"true"})]})]}),l.jsx("div",{className:"rows",children:x_.map(f=>l.jsxs("a",{href:f.liveUrl,target:"_blank",rel:"noreferrer noopener",className:"row",children:[l.jsxs("div",{className:"row__main",children:[l.jsxs("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"center",gap:8},children:[l.jsx(m1,{size:15,strokeWidth:1.7,style:{color:"var(--brass)"},"aria-hidden":"true"}),l.jsx("span",{className:"row__title mono ltr",style:{fontSize:15},children:f.name}),l.jsxs("span",{className:"badge badge--brass ltr",children:[f.registry," · ",f.version]})]}),l.jsx("span",{className:"row__sub",children:f.summary[d]})]}),l.jsxs("span",{className:"row__meta ltr",children:[l.jsx("span",{children:"GitHub / Live"}),l.jsx(ca,{size:14,"aria-hidden":"true"})]})]},f.id))})]})})]})}function S_(){const{locale:d}=ba(),s=Ia(d),[u,c]=we.useState([]),[f,m]=we.useState(null),v=A=>{c(Ln.map(j=>({src:j.src,title:j.title[d],subtitle:`${j.year} · ${j.context[d]}`}))),m(A)},y=A=>{c(Ii.map(j=>({src:j.src,title:j.title[d],subtitle:`${j.issuer[d]} (${j.year}) | ${j.detail[d]}`}))),m(A)},R=A=>{const j=pr.filter(D=>D.stillSrc);c(j.map(D=>({src:D.stillSrc,title:`${D.program[d]} | ${D.network[d]}`,subtitle:D.quote[d]}))),m(A)},k=A=>{c([{src:"/assets/media/mosaic-wall.jpg",title:d==="ar"?"الجدارية الشاملة للمسيرة الإعلامية والميدانية":"Full Media, Ministerial & Field Mosaic",subtitle:d==="ar"?"تجميعة موثقة لأبرز اللقاءات التلفزيونية، والفعاليات الوزارية، والهاكاثونات، والدروع الرسمية.":"Verified visual archive of TV broadcasts, ministerial sessions, hackathons, and official shields."},{src:"/assets/media/panorama-banner.jpg",title:d==="ar"?"البانر البانورامي العريض":"Wide Editorial Panorama Banner",subtitle:d==="ar"?"نسخة بانورامية عالية الدقة للمحطات الإعلامية والشبابية.":"High-resolution wide panorama of media and youth leadership highlights."}]),m(A)};return l.jsxs("main",{className:"main",children:[l.jsxs("div",{className:"page-head",children:[l.jsxs("span",{className:"section-kicker",children:[l.jsx(By,{size:13,strokeWidth:1.8,"aria-hidden":"true"}),l.jsx("span",{children:s.media.kicker})]}),l.jsx("h1",{className:"page-title",children:s.media.title}),l.jsx("p",{className:"page-lede",children:s.media.lede})]}),l.jsx(en,{children:l.jsxs("figure",{className:"panorama-card",style:{marginInline:0,marginTop:30},children:[l.jsx("button",{type:"button",className:"panorama-card__btn",onClick:()=>k(0),"aria-label":d==="ar"?"فتح الجدارية الشاملة بدقتها الكاملة":"Open full career visual mosaic in full resolution",children:l.jsxs("div",{className:"panorama-card__frame",children:[l.jsx("img",{src:"/assets/media/mosaic-wall.jpg",alt:d==="ar"?"جدارية مجمعة للقاءات التلفزيونية والفعاليات الوزارية والتكريمات للمهندس محمد شعبان العتماني":"Full visual mosaic of TV appearances, ministerial events, and honors of Eng. Mohamed Shaban El-Atmani"}),l.jsxs("span",{className:"panorama-card__zoom",children:[l.jsx(My,{size:13,strokeWidth:1.8,"aria-hidden":"true"}),l.jsx("span",{children:d==="ar"?"تكبير الجدارية كاملة":"View Full Mosaic"})]})]})}),l.jsxs("figcaption",{className:"panorama-card__bar",children:[l.jsx("span",{className:"panorama-card__caption",children:d==="ar"?"الجدارية الشاملة: أكثر من 25 محطة موثقة بين القنوات المصرية والوزارات والمبادرات والتكريمات":"Complete Visual Archive: 25+ documented moments across national TV, ministries, initiatives & honors"}),l.jsx("button",{type:"button",className:"section-more",onClick:()=>k(1),children:l.jsx("span",{children:d==="ar"?"عرض البانر العريض":"View Wide Panorama"})})]})]})}),l.jsx(en,{children:l.jsxs("section",{className:"section",children:[l.jsxs("div",{className:"section-header",children:[l.jsxs("h2",{className:"section-title",style:{display:"inline-flex",alignItems:"center",gap:10},children:[l.jsx(Dy,{size:19,strokeWidth:1.7,style:{color:"var(--brass)"},"aria-hidden":"true"}),l.jsx("span",{children:s.media.tvTitle})]}),l.jsx("span",{className:"mono",style:{fontSize:12.5,color:"var(--ink-subtle)"},children:pr.length})]}),l.jsx("div",{className:"grid-2",children:pr.map((A,j)=>l.jsxs("article",{className:"media-card",children:[l.jsx("div",{className:"media-card__frame",children:A.youtubeId?l.jsx("iframe",{src:`https://www.youtube.com/embed/${A.youtubeId}`,title:A.program[d],allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",allowFullScreen:!0,loading:"lazy"}):l.jsx("button",{type:"button",style:{width:"100%",height:"100%",padding:0},onClick:()=>R(j),"aria-label":A.program[d],children:l.jsx("img",{src:A.stillSrc,alt:A.program[d],loading:"lazy"})})}),l.jsxs("div",{className:"media-card__body",children:[l.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:6,marginBottom:4},children:[l.jsx("span",{className:"badge badge--brass",children:A.network[d]}),l.jsx("span",{className:"badge ltr",children:A.year})]}),l.jsx("h3",{className:"media-card__title",children:A.program[d]}),l.jsx("span",{style:{fontSize:13,fontWeight:600,color:"var(--brass)"},children:A.roleTitle[d]}),l.jsx("p",{className:"media-card__meta",style:{margin:"4px 0"},children:A.summary[d]}),l.jsx("p",{style:{margin:"6px 0 0",paddingInlineStart:12,borderInlineStart:"2px solid var(--brass)",fontSize:13.5,color:"var(--ink)"},children:A.quote[d]}),A.youtubeUrl&&l.jsx("div",{style:{paddingTop:8},children:l.jsxs("a",{href:A.youtubeUrl,target:"_blank",rel:"noreferrer noopener",className:"section-more",children:[l.jsx("span",{children:s.media.watchYoutube}),l.jsx(ca,{size:14,"aria-hidden":"true"})]})})]})]},A.id))})]})}),l.jsx(en,{children:l.jsxs("section",{className:"section",children:[l.jsxs("div",{className:"section-header",children:[l.jsxs("h2",{className:"section-title",style:{display:"inline-flex",alignItems:"center",gap:10},children:[l.jsx(g1,{size:19,strokeWidth:1.7,style:{color:"var(--brass)"},"aria-hidden":"true"}),l.jsx("span",{children:s.media.photosTitle})]}),l.jsx("span",{className:"mono",style:{fontSize:12.5,color:"var(--ink-subtle)"},children:Ln.length})]}),l.jsx("div",{className:"grid-3",children:Ln.map((A,j)=>l.jsxs("button",{type:"button",className:"media-card",onClick:()=>v(j),children:[l.jsx("div",{className:"media-card__frame",children:l.jsx("img",{src:A.src,alt:A.title[d],loading:"lazy"})}),l.jsxs("div",{className:"media-card__body",children:[l.jsx("span",{className:"badge",style:{alignSelf:"flex-start"},children:A.year}),l.jsx("h3",{className:"media-card__title",children:A.title[d]}),l.jsx("span",{className:"media-card__meta",children:A.context[d]})]})]},A.id))})]})}),l.jsx(en,{children:l.jsxs("section",{className:"section",children:[l.jsx("div",{className:"section-header",children:l.jsxs("h2",{className:"section-title",style:{display:"inline-flex",alignItems:"center",gap:10},children:[l.jsx(jf,{size:19,strokeWidth:1.7,style:{color:"var(--brass)"},"aria-hidden":"true"}),l.jsx("span",{children:d==="ar"?`الشهادات والوثائق والدروع الرسمية (${Ii.length})`:`Official Certificates, Documents & Shields (${Ii.length})`})]})}),l.jsx("div",{className:"grid-2",children:Ii.map((A,j)=>l.jsxs("button",{type:"button",className:"media-card",onClick:()=>y(j),children:[l.jsx("div",{className:"media-card__frame",children:l.jsx("img",{src:A.src,alt:A.title[d],loading:"lazy"})}),l.jsxs("div",{className:"media-card__body",children:[l.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:6},children:l.jsx("span",{className:"badge badge--brass",children:A.year})}),l.jsx("h3",{className:"media-card__title",children:A.title[d]}),l.jsx("span",{style:{fontSize:13,fontWeight:600,color:"var(--ink-secondary)"},children:A.issuer[d]}),l.jsx("span",{className:"media-card__meta",children:A.detail[d]})]})]},A.id))})]})}),l.jsx(bv,{items:u,index:f,closeLabel:s.media.close,onClose:()=>m(null),onChange:m})]})}function A_(){const{locale:d,navigate:s}=ba(),u=d==="ar"?wf:Tf;return l.jsxs("aside",{className:"author-card","aria-label":d==="ar"?"عن الكاتب":"About the author",children:[l.jsx("img",{src:"/assets/brand/mohamed-editorial-portrait.jpg",alt:d==="ar"?"بورتريه خطي تحريري للمهندس محمد شعبان إبراهيم العتماني":"Editorial ink line-art portrait of Eng. Mohamed Shaban Ibrahim El-Atmani",className:"author-card__avatar",loading:"lazy"}),l.jsxs("div",{className:"author-card__body",children:[l.jsx("span",{className:"section-kicker",children:d==="ar"?"عن الكاتب":"About the Author"}),l.jsx("h3",{className:"author-card__name",children:Me.fullName[d]}),l.jsx("p",{className:"author-card__bio",children:d==="ar"?"مهندس ميكاترونكس وذكاء اصطناعي، مؤسس شركة «نسرونكس» للبرمجيات والأنظمة الذكية، ومؤسس مبادرة «تكنو إيجيبت»، وعضو لجنة بنقابة المهندسين بالجيزة.":"Mechatronics and Applied AI Engineer, Founder of Nisronix Systems, Founder of Techno Egypt, and committee member at the Giza Syndicate of Engineers."}),l.jsxs("div",{className:"author-card__links",children:[l.jsxs("a",{href:"/biography",className:"section-more",onClick:c=>{c.preventDefault(),s("/biography")},children:[l.jsx("span",{children:d==="ar"?"السيرة الكاملة":"Full Biography"}),l.jsx(u,{size:14,"aria-hidden":"true"})]}),l.jsxs("a",{href:"/press",className:"section-more",onClick:c=>{c.preventDefault(),s("/press")},children:[l.jsx(Es,{size:13,"aria-hidden":"true"}),l.jsx("span",{children:d==="ar"?"تواصل ودعوات":"Press & Contact"})]}),l.jsxs("a",{href:Me.links.nisronix,target:"_blank",rel:"noreferrer noopener",className:"section-more ltr",children:[l.jsx("span",{children:"nisronix.com"}),l.jsx(ca,{size:13,"aria-hidden":"true"})]})]})]})]})}const Nc={"sovereign-offline-stack":{ar:"رسم توضيحي: معمارية الذكاء الاصطناعي المؤسسي المعزول (أوفلاين بالكامل دون مغادرة البيانات للشبكة الداخلية)",en:"Architecture: 100%-Offline Sovereign Enterprise AI Stack with deterministic I/O guardrails and zero cloud egress."},"fde-vs-traditional":{ar:"رسم توضيحي: مقارنة دورة التنفيذ بين نموذج التسليم التقليدي ومهندس الحلول الميداني (FDE)",en:"Comparison: Multi-layer traditional handoffs vs. closed-loop Forward Deployed Engineering (FDE)."},"arabic-voice-whatsapp-flow":{ar:"رسم توضيحي: خط تشغيل وكيل الصوت وواتساب باللهجة المصرية والخليجية مع التحقق من بيانات الـ CRM",en:"Pipeline: Dialect-aware Arabic Voice & WhatsApp AI Agent with CRM verification and human escalation."},"no-api-erp-bridge":{ar:"رسم توضيحي: جسر أتمتة الأنظمة القديمة (ERP) بدون API عبر طبقة معزولة وسجل تدقيق كامل",en:"Architecture: Guarded No-API Legacy ERP Automation Bridge with read-only connectors and full audit logs."},"arabic-pdf-pipeline":{ar:"رسم توضيحي: معالجة ملفات PDF العربية وفك تشفير رموز /afii قبل الفهرسة والبحث الهجين",en:"Pipeline: Legacy Arabic PDF glyph decoding (ISO/IEC 10036 /afii), RTL reordering, and Hybrid RAG indexing."},"university-to-industry-bridge":{ar:"رسم توضيحي: نموذج بناء الجسر العملي بين الدراسة الجامعية وسوق التكنولوجيا الحديث",en:"Framework: Bridging university engineering foundations with open-source proof and field deployment."},"mcp-rbac-guard":{ar:"رسم توضيحي: تأمين أدوات الذكاء الاصطناعي عبر بروتوكول MCP وفحص الصلاحيات (RBAC) وحماية الأوامر",en:"Security Flow: MCP tool execution guarded by prompt-injection defense and strict Role-Based Access Control (RBAC)."},"local-vs-cloud-tco":{ar:"رسم بياني توضيحي: مقارنة التكلفة التراكمية بين السحابة (تتزايد شهرياً) والتشغيل المحلي (نقطة التعادل خلال 9–12 شهراً)",en:"Unit Economics: Cumulative 36-month TCO comparing cloud API scaling vs. fixed local enterprise hardware."}};function E_(d){return d in Nc}function gl({title:d,steps:s,footerNote:u}){const c=s.length,f=760,m=26,v=22,y=(f-m*2-v*(c-1))/c,R=66,k=108;return l.jsxs("svg",{viewBox:`0 0 ${f} 230`,role:"img","aria-label":d,className:"diagram-svg",children:[l.jsx("defs",{children:l.jsx("marker",{id:"brass-arrow",viewBox:"0 0 10 10",refX:"8",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:l.jsx("path",{d:"M 0 1 L 10 5 L 0 9 z",fill:"var(--brass)"})})}),l.jsx("rect",{x:"1",y:"1",width:f-2,height:"228",rx:"10",fill:"var(--bg-surface)",stroke:"var(--border-strong)"}),l.jsx("text",{x:f/2,y:"34",textAnchor:"middle",fill:"var(--ink)",fontSize:"14",fontWeight:"700",children:d}),l.jsx("line",{x1:"26",y1:"48",x2:f-26,y2:"48",stroke:"var(--border)",strokeWidth:"1"}),s.map((A,j)=>{const D=m+j*(y+v),E=D+y/2;return l.jsxs("g",{children:[l.jsx("rect",{x:D,y:R,width:y,height:k,rx:"8",fill:A.accent?"var(--brass-soft)":"var(--bg-subtle)",stroke:A.accent?"var(--brass)":"var(--border-strong)",strokeWidth:A.accent?"1.6":"1"}),l.jsx("text",{x:E,y:R+26,textAnchor:"middle",fill:"var(--brass)",fontSize:"11",fontWeight:"700",fontFamily:"var(--font-mono)",children:A.tag}),l.jsx("text",{x:E,y:R+56,textAnchor:"middle",fill:"var(--ink)",fontSize:"12.5",fontWeight:"700",children:A.label}),l.jsx("text",{x:E,y:R+80,textAnchor:"middle",fill:"var(--ink-muted)",fontSize:"10.5",children:A.sub}),j<c-1&&l.jsx("line",{x1:D+y+3,y1:R+k/2,x2:D+y+v-4,y2:R+k/2,stroke:"var(--brass)",strokeWidth:"1.6",markerEnd:"url(#brass-arrow)"})]},A.tag)}),l.jsx("rect",{x:"26",y:"190",width:f-52,height:"26",rx:"5",fill:"var(--bg-subtle)"}),l.jsx("text",{x:f/2,y:"207",textAnchor:"middle",fill:"var(--ink-secondary)",fontSize:"11",fontWeight:"600",children:u})]})}function w_({id:d,locale:s}){if(!E_(d))return null;const u=s==="ar";let c=null;return d==="sovereign-offline-stack"?c=l.jsx(gl,{title:u?"معمارية الذكاء الاصطناعي المؤسسي المعزول (On-Premise)":"100%-Offline Sovereign Enterprise AI Stack",steps:[{tag:"01",label:u?"بيانات المؤسسة":"Enterprise Data",sub:u?"ERP · PDF · أرشيف":"ERP · PDFs · SQL"},{tag:"02",label:u?"فهرسة عربية محلية":"Local Arabic RAG",sub:u?"OCR + بحث هجين":"OCR + Hybrid Index"},{tag:"03",label:"ai-io-guard",sub:u?"منع تسريب وهلوسة":"PII & Policy Gate",accent:!0},{tag:"04",label:u?"نموذج محلي معزول":"Local LLM Node",sub:u?"صفر اتصال خارجي":"Air-Gapped Inference"}],footerNote:u?"جميع المراحل تعمل داخل شبكة المؤسسة فقط (Zero External Cloud Egress) مع سجل تدقيق كامل لكل استعلام.":"All 4 stages execute strictly inside the enterprise LAN (Zero Cloud Egress) with immutable audit logs."}):d==="fde-vs-traditional"?c=l.jsxs("svg",{viewBox:"0 0 760 250",role:"img","aria-label":Nc[d][s],className:"diagram-svg",children:[l.jsx("rect",{x:"1",y:"1",width:"758",height:"248",rx:"10",fill:"var(--bg-surface)",stroke:"var(--border-strong)"}),l.jsx("text",{x:"380",y:"34",textAnchor:"middle",fill:"var(--ink)",fontSize:"14",fontWeight:"700",children:u?"النموذج التقليدي المعزول مقابل مهندس الحلول الميداني (FDE)":"Traditional Siloed Handoffs vs. Forward Deployed Engineering"}),l.jsx("line",{x1:"26",y1:"48",x2:"734",y2:"48",stroke:"var(--border)"}),l.jsx("text",{x:"36",y:"78",fill:"var(--ink-subtle)",fontSize:"11.5",fontWeight:"700",children:u?"النموذج التقليدي (شهور من التسليمات)":"Traditional Siloed Model (Months of Handoffs)"}),[u?"طلب الإدارة":"Executive Brief",u?"محلل أعمال":"Business Analyst",u?"فريق كود معزول":"Remote Dev Team",u?"نظام بعيد عن الواقع":"Unused Prototype"].map((f,m)=>{const v=36+m*176;return l.jsxs("g",{children:[l.jsx("rect",{x:v,y:"90",width:"154",height:"42",rx:"6",fill:"var(--bg-subtle)",stroke:"var(--border-strong)"}),l.jsx("text",{x:v+77,y:"115",textAnchor:"middle",fill:"var(--ink-muted)",fontSize:"11.5",fontWeight:"600",children:f}),m<3&&l.jsx("line",{x1:v+156,y1:"111",x2:v+174,y2:"111",stroke:"var(--border-strong)",strokeWidth:"1.5",strokeDasharray:"3 3"})]},f)}),l.jsx("text",{x:"36",y:"164",fill:"var(--brass)",fontSize:"11.5",fontWeight:"700",children:u?"نموذج مهندس الحلول الميداني FDE (أيام للتشغيل الفعلي)":"Forward Deployed Engineer (Days to Live Production)"}),[u?"ملاحظة الميدان 48 ساعة":"48h Field Discovery",u?"مواصفة واضحة Spec":"Tight Spec & Guardrails",u?"بناء وتكامل مباشر":"Live Integration",u?"تشغيل مقاس الأثر":"Measured Production ROI"].map((f,m)=>{const v=36+m*176;return l.jsxs("g",{children:[l.jsx("rect",{x:v,y:"176",width:"154",height:"46",rx:"6",fill:"var(--brass-soft)",stroke:"var(--brass)",strokeWidth:"1.4"}),l.jsx("text",{x:v+77,y:"203",textAnchor:"middle",fill:"var(--ink)",fontSize:"11.5",fontWeight:"700",children:f}),m<3&&l.jsx("line",{x1:v+156,y1:"199",x2:v+174,y2:"199",stroke:"var(--brass)",strokeWidth:"1.8"})]},f)})]}):d==="arabic-voice-whatsapp-flow"?c=l.jsx(gl,{title:u?"خط تشغيل وكيل الصوت وواتساب بالعربية":"Arabic Voice & WhatsApp AI Agent Pipeline",steps:[{tag:"IN",label:u?"مكالمة أو واتساب":"Voice / WhatsApp",sub:u?"مصري · خليجي · فصحى":"Egyptian & GCC Dialects"},{tag:"NLU",label:u?"فهم النية والكيانات":"Intent & Entity Engine",sub:u?"تفريغ فوري + سياق":"Low-Latency ASR + NLU"},{tag:"CRM",label:u?"تحقق من الـ CRM":"Live CRM / ERP Check",sub:u?"أسعار ومخزون حقيقي":"Real Stock & Pricing",accent:!0},{tag:"OUT",label:u?"رد دقيق أو تصعيد":"Verified Action",sub:u?"تحويل لموظف عند الحاجة":"Human Handoff Ready"}],footerNote:u?"لا يختلق الوكيل أسعاراً أو مواعيد؛ كل إجابة تُسحب من قاعدة بيانات الشركة وتُسجّل لحظياً في الـ CRM.":"Zero invented quotes or schedules: every reply is grounded in live CRM/ERP records with full escalation."}):d==="no-api-erp-bridge"?c=l.jsx(gl,{title:u?"أتمتة الأنظمة القديمة (Legacy ERP) بدون API رسمي":"Guarded No-API Legacy ERP Automation Bridge",steps:[{tag:"ERP",label:u?"نظام قديم مغلق":"Legacy Desktop ERP",sub:u?"بدون API أو توثيق":"Closed UI / Local DB"},{tag:"GATE",label:u?"طبقة عزل وقراءة":"Guarded Bridge",sub:u?"صلاحية قراءة + تحقق":"Read-Only + Validation",accent:!0},{tag:"QUEUE",label:u?"طابور أحداث آمن":"Idempotent Queue",sub:u?"إعادة محاولة ومنع تكرار":"Retry & Deduplication"},{tag:"AI",label:u?"أتمتة وتقارير حية":"Modern Workflows",sub:u?"واتساب · لوحة قيادة":"Alerts · Dashboards"}],footerNote:u?"قاعدة السلامة: لا تعديل مباشر على قاعدة بيانات النظام القديم دون طبقة تحقق وسجل تدقيق قابل للتراجع.":"Safety rule: never mutate legacy ERP tables directly without validation gates and reversible audit logs."}):d==="arabic-pdf-pipeline"?c=l.jsx(gl,{title:u?"معالجة مستندات PDF العربية وفك تشفير رموز /afii":"Arabic PDF Recovery & ISO/IEC 10036 /afii Pipeline",steps:[{tag:"RAW",label:u?"ملف PDF عربي قديم":"Legacy Arabic PDF",sub:u?"بدون جدول ToUnicode":"Missing ToUnicode CMap"},{tag:"FIX",label:u?"فك رموز /afii":"/afii Glyph Decoder",sub:u?"معيار ISO/IEC 10036":"pypdf Upstream Fix",accent:!0},{tag:"RTL",label:u?"إعادة ترتيب RTL":"Logical RTL Shaping",sub:u?"تصحيح الحروف المعكوسة":"BiDi & Ligature Repair"},{tag:"RAG",label:u?"بحث هجين دقيق":"Hybrid RAG Index",sub:u?"كلمات + دلالة معنوية":"BM25 + Semantic Vectors"}],footerNote:u?"جودة استرجاع الإجابة في أنظمة الذكاء الاصطناعي تبدأ من نظافة النص العربي المستخرج قبل وصوله للنموذج.":"Enterprise RAG accuracy starts with clean Arabic glyph extraction long before the prompt reaches an LLM."}):d==="university-to-industry-bridge"?c=l.jsx(gl,{title:u?"مسار الانتقال من الدراسة الجامعية إلى مهندس جاهز للسوق":"University-to-Market Engineering Readiness Path",steps:[{tag:"01",label:u?"الأساس الهندسي":"Core Foundations",sub:u?"خوارزميات ونظم وتحكم":"Systems, Math & Logic"},{tag:"02",label:u?"مشاريع حقيقية":"Applied Projects",sub:u?"مشكلات فعلية لا تمارين":"Real Problems, Not Demos"},{tag:"03",label:u?"مجتمع ومصدر مفتوح":"Community & OSS",sub:u?"تكنو إيجيبت · GitHub":"Techno Egypt · GitHub",accent:!0},{tag:"04",label:u?"دليل عمل موثق":"Proof of Work",sub:u?"أنظمة تعمل في الإنتاج":"Deployed Production Impact"}],footerNote:u?"الشركات الكبرى تبحث عن دليل تنفيذ حقيقي ومهارة حل المشكلات الميدانية قبل عدد الشهادات النظرية.":"Top employers hire on verifiable proof of work and real problem-solving discipline, not certificate counts."}):d==="mcp-rbac-guard"?c=l.jsx(gl,{title:u?"بروتوكول MCP مع بوابة الصلاحيات (RBAC) ومنع حقن الأوامر":"Zero-Trust MCP Execution with Prompt Shield & RBAC",steps:[{tag:"USER",label:u?"طلب الموظف":"User Query",sub:u?"هوية ودور وظيفي":"Authenticated Identity"},{tag:"GUARD",label:u?"حماية الأوامر":"Prompt Shield",sub:u?"صد حقن الأوامر":"Injection & PII Filter",accent:!0},{tag:"RBAC",label:u?"فحص الصلاحيات":"RBAC Policy Gate",sub:u?"نطاق البيانات المسموح":"Least-Privilege Scope",accent:!0},{tag:"MCP",label:u?"تنفيذ أداة MCP":"Scoped MCP Tool",sub:u?"استجابة موثقة ومراقبة":"Audited Tool Result"}],footerNote:u?"لا يرى نموذج الذكاء الاصطناعي أبداً بيانات تتجاوز صلاحية المستخدم الحقيقية في نظام المؤسسة.":"The LLM never sees or executes beyond the requesting employee’s deterministic RBAC permissions."}):d==="local-vs-cloud-tco"&&(c=l.jsxs("svg",{viewBox:"0 0 760 250",role:"img","aria-label":Nc[d][s],className:"diagram-svg",children:[l.jsx("rect",{x:"1",y:"1",width:"758",height:"248",rx:"10",fill:"var(--bg-surface)",stroke:"var(--border-strong)"}),l.jsx("text",{x:"380",y:"34",textAnchor:"middle",fill:"var(--ink)",fontSize:"14",fontWeight:"700",children:u?"مقارنة التكلفة التراكمية على مدار 36 شهراً (سحابة مقابل محلي)":"36-Month Cumulative TCO: Cloud APIs vs. Local Enterprise AI"}),l.jsx("line",{x1:"26",y1:"48",x2:"734",y2:"48",stroke:"var(--border)"}),l.jsx("line",{x1:"90",y1:"195",x2:"690",y2:"195",stroke:"var(--border-strong)",strokeWidth:"1.5"}),l.jsx("line",{x1:"90",y1:"68",x2:"90",y2:"195",stroke:"var(--border-strong)",strokeWidth:"1.5"}),l.jsx("line",{x1:"90",y1:"152",x2:"690",y2:"152",stroke:"var(--border)",strokeDasharray:"4 4"}),l.jsx("line",{x1:"90",y1:"110",x2:"690",y2:"110",stroke:"var(--border)",strokeDasharray:"4 4"}),l.jsx("path",{d:"M 90 192 L 290 148 L 490 105 L 680 68",fill:"none",stroke:"var(--ink-subtle)",strokeWidth:"2.5",strokeDasharray:"6 4"}),l.jsx("path",{d:"M 90 156 L 290 148 L 490 140 L 680 132",fill:"none",stroke:"var(--brass)",strokeWidth:"3"}),l.jsx("circle",{cx:"290",cy:"148",r:"5.5",fill:"var(--brass)",stroke:"var(--bg-surface)",strokeWidth:"2"}),l.jsx("text",{x:"290",y:"134",textAnchor:"middle",fill:"var(--brass)",fontSize:"11",fontWeight:"700",children:u?"نقطة التعادل (9–12 شهراً)":"Break-Even (Months 9–12)"}),l.jsx("text",{x:"675",y:"84",textAnchor:"end",fill:"var(--ink-muted)",fontSize:"11",fontWeight:"700",children:u?"اشتراكات سحابية + توكنز":"Cloud Seats + Token Scaling"}),l.jsx("text",{x:"675",y:"124",textAnchor:"end",fill:"var(--brass)",fontSize:"11",fontWeight:"700",children:u?"خادم محلي مملوك للمؤسسة":"Owned Local Enterprise Node"}),[[90,u?"شهر 1":"M1"],[290,u?"شهر 12":"M12"],[490,u?"شهر 24":"M24"],[680,u?"شهر 36":"M36"]].map(([f,m])=>l.jsx("text",{x:Number(f),y:"214",textAnchor:"middle",fill:"var(--ink-subtle)",fontSize:"11",fontFamily:"var(--font-mono)",children:m},String(m))),l.jsx("text",{x:"380",y:"236",textAnchor:"middle",fill:"var(--ink-muted)",fontSize:"10.5",children:u?"للفرق التي تتجاوز 50 مستخدماً أو تعالج آلاف المستندات يومياً: التشغيل المحلي يحقق وفراً مستداماً وسيادة كاملة.":"For 50+ active seats or high daily document volume, local inference delivers lasting savings plus full sovereignty."})]})),l.jsxs("figure",{className:"diagram-figure",children:[c,l.jsx("figcaption",{className:"diagram-figure__caption",children:Nc[d][s]})]})}const T_=["all","enterprise-ai","fde","policy","youth","engineering","perspectives"];function Ny({slug:d}){const{locale:s,navigate:u}=ba(),c=Ia(s),f=s==="ar"?Tf:wf,[m,v]=we.useState("all"),[y,R]=we.useState(""),[k,A]=we.useState(!1),j=we.useMemo(()=>Rc(),[]);if(d){const E=f_(d);if(!E)return l.jsxs("main",{className:"main",children:[l.jsxs("button",{type:"button",className:"section-more",onClick:()=>u("/articles"),children:[l.jsx(f,{size:14,"aria-hidden":"true"}),l.jsx("span",{children:c.articles.back})]}),l.jsx("h1",{className:"page-title",style:{marginTop:18},children:"404"})]});const I=m_(E.slug),Z=encodeURIComponent(E.title[s]),W=encodeURIComponent(I),Se=h_(E,3),Ne=()=>{navigator.clipboard?.writeText(I),A(!0),window.setTimeout(()=>A(!1),1500)};return l.jsxs(l.Fragment,{children:[l.jsx(lx,{}),l.jsxs("main",{className:"main",children:[l.jsxs("button",{type:"button",className:"section-more",onClick:()=>u("/articles"),style:{marginBottom:22},children:[l.jsx(f,{size:14,"aria-hidden":"true"}),l.jsx("span",{children:c.articles.back})]}),l.jsxs("article",{className:"prose",children:[l.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,marginBottom:12},children:[l.jsx("span",{className:"badge badge--brass",children:E.categoryLabel[s]}),l.jsxs("span",{className:"badge",style:{gap:5},children:[l.jsx(Ts,{size:11,"aria-hidden":"true"}),l.jsx("span",{children:E.dateLabel[s]})]}),l.jsxs("span",{className:"badge",style:{gap:5},children:[l.jsx(bl,{size:11,"aria-hidden":"true"}),l.jsx("span",{children:E.readTime[s]})]})]}),l.jsx("h1",{className:"page-title",children:E.title[s]}),l.jsx("p",{className:"page-lede",style:{marginBottom:22},children:E.excerpt[s]}),l.jsx("figure",{className:"article-cover",children:l.jsx("img",{src:E.cover,alt:E.title[s]})}),E.sourceNote&&l.jsxs("div",{className:"article-source-note",children:[l.jsx(ws,{size:15,strokeWidth:1.7,style:{color:"var(--brass)",flexShrink:0},"aria-hidden":"true"}),l.jsx("span",{children:E.sourceNote[s]})]}),(()=>{const ee=E.blocks[s].filter(V=>V.type==="h2");return ee.length<3?null:l.jsxs("nav",{className:"article-toc","aria-label":s==="ar"?"فهرس المقال":"Table of contents",children:[l.jsx("span",{className:"article-toc__title",children:s==="ar"?"في هذا المقال":"In this essay"}),l.jsx("ol",{className:"article-toc__list",children:ee.map(V=>l.jsx("li",{children:l.jsx("a",{href:`#${V.id}`,children:V.text})},V.id))})]})})(),E.relatedUrl&&l.jsx("div",{style:{marginBottom:24},children:l.jsxs("a",{href:E.relatedUrl,target:"_blank",rel:"noreferrer noopener",className:"section-more",children:[l.jsxs("span",{children:[c.articles.related,": ",E.relatedLabel||E.relatedUrl]}),l.jsx(ca,{size:14,"aria-hidden":"true"})]})}),E.blocks[s].map((ee,V)=>ee.type==="h2"?l.jsx("h2",{id:ee.id,children:ee.text},V):ee.type==="h3"?l.jsx("h3",{children:ee.text},V):ee.type==="diagram"?l.jsx(w_,{id:ee.id,locale:s},V):ee.type==="table"?l.jsx("div",{className:"table-wrap",children:l.jsxs("table",{className:"prose-table",children:[l.jsx("thead",{children:l.jsx("tr",{children:ee.headers.map((Ke,ue)=>l.jsx("th",{children:Ke},ue))})}),l.jsx("tbody",{children:ee.rows.map((Ke,ue)=>l.jsx("tr",{children:Ke.map((U,cn)=>l.jsx("td",{children:U},cn))},ue))})]})},V):ee.type==="quote"?l.jsx("blockquote",{className:"press-quote",style:{margin:"20px 0"},children:ee.text},V):ee.type==="ul"?l.jsx("ul",{className:"card__list",style:{marginBottom:18,fontSize:15.5},children:ee.items.map((Ke,ue)=>l.jsx("li",{children:Ke},ue))},V):l.jsx("p",{children:ee.text},V)),l.jsxs("div",{style:{marginTop:40,paddingTop:20,borderTop:"1px solid var(--border)",display:"flex",flexWrap:"wrap",alignItems:"center",gap:8},children:[l.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6,fontSize:12.5,fontWeight:600,color:"var(--ink-subtle)",marginInlineEnd:4},children:[l.jsx(p1,{size:13,"aria-hidden":"true"}),l.jsx("span",{children:s==="ar"?"مشاركة:":"Share:"})]}),l.jsxs("button",{type:"button",className:"ctrl-btn",onClick:Ne,children:[k?l.jsx(Hy,{size:14,"aria-hidden":"true"}):l.jsx(Gy,{size:14,"aria-hidden":"true"}),l.jsx("span",{children:k?s==="ar"?"تم نسخ الرابط":"Link copied":s==="ar"?"نسخ رابط المقال":"Copy link"})]}),l.jsxs("a",{href:`https://www.linkedin.com/sharing/share-offsite/?url=${W}`,target:"_blank",rel:"noreferrer noopener",className:"ctrl-btn",children:[l.jsx("span",{children:"LinkedIn"}),l.jsx(ca,{size:13,"aria-hidden":"true"})]}),l.jsxs("a",{href:`https://twitter.com/intent/tweet?text=${Z}&url=${W}`,target:"_blank",rel:"noreferrer noopener",className:"ctrl-btn",children:[l.jsx("span",{children:"X"}),l.jsx(ca,{size:13,"aria-hidden":"true"})]}),l.jsxs("a",{href:`https://wa.me/?text=${Z}%20${W}`,target:"_blank",rel:"noreferrer noopener",className:"ctrl-btn",children:[l.jsx("span",{children:"WhatsApp"}),l.jsx(ca,{size:13,"aria-hidden":"true"})]})]}),l.jsx(A_,{})]}),Se.length>0&&l.jsx(en,{children:l.jsxs("section",{className:"section",children:[l.jsx("div",{className:"section-header",children:l.jsx("h2",{className:"section-title",children:s==="ar"?"مقالات ذات صلة":"Related Articles"})}),l.jsx("div",{className:"article-grid",children:Se.map(ee=>l.jsxs("a",{href:`/articles/${ee.slug}`,className:"article-card",onClick:V=>{V.preventDefault(),u(`/articles/${ee.slug}`)},children:[l.jsx("div",{className:"article-card__cover",children:l.jsx("img",{src:ee.cover,alt:ee.title[s],loading:"lazy"})}),l.jsxs("div",{className:"article-card__body",children:[l.jsx("span",{className:"badge badge--brass",style:{alignSelf:"flex-start"},children:ee.categoryLabel[s]}),l.jsx("h3",{className:"article-card__title",children:ee.title[s]}),l.jsx("p",{className:"article-card__excerpt",children:ee.excerpt[s]}),l.jsxs("div",{className:"article-card__foot",children:[l.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[l.jsx(Ts,{size:12,"aria-hidden":"true"}),l.jsx("span",{children:ee.dateLabel[s]})]}),l.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[l.jsx(bl,{size:12,"aria-hidden":"true"}),l.jsx("span",{children:ee.readTime[s]})]})]})]})]},ee.slug))})]})})]})]})}const D=j.filter(E=>{if(m!=="all"&&E.category!==m)return!1;const I=y.trim().toLowerCase();return I?E.title[s].toLowerCase().includes(I)||E.excerpt[s].toLowerCase().includes(I)||E.title.en.toLowerCase().includes(I):!0});return l.jsxs("main",{className:"main",children:[l.jsxs("div",{className:"page-head",children:[l.jsxs("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:12},children:[l.jsxs("span",{className:"section-kicker",children:[l.jsx(ws,{size:13,strokeWidth:1.8,"aria-hidden":"true"}),l.jsx("span",{children:c.articles.kicker})]}),l.jsxs("a",{href:"/rss.xml",target:"_blank",rel:"noreferrer noopener",className:"ctrl-btn",children:[l.jsx(Cy,{size:14,"aria-hidden":"true"}),l.jsx("span",{children:"RSS"})]})]}),l.jsx("h1",{className:"page-title",children:c.articles.title}),l.jsx("p",{className:"page-lede",children:c.articles.lede})]}),l.jsxs("section",{className:"section",style:{marginTop:32},children:[l.jsxs("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:14,marginBottom:24},children:[l.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:6},children:T_.map(E=>{const I=m===E,Z=E==="all"?s==="ar"?`الكل (${j.length})`:`All (${j.length})`:vv[E][s];return l.jsx("button",{type:"button",className:`ctrl-btn${I?" badge--brass":""}`,style:I?{borderColor:"var(--brass-border)",backgroundColor:"var(--brass-soft)",color:"var(--brass)"}:void 0,onClick:()=>v(E),children:Z},E)})}),l.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8,padding:"0 12px",height:36,borderRadius:"var(--radius-sm)",border:"1px solid var(--border-strong)",backgroundColor:"var(--bg-surface)",minWidth:220},children:[l.jsx(y1,{size:14,style:{color:"var(--ink-subtle)"},"aria-hidden":"true"}),l.jsx("input",{type:"text",value:y,onChange:E=>R(E.target.value),placeholder:s==="ar"?"ابحث في المقالات...":"Search articles...","aria-label":s==="ar"?"ابحث في المقالات":"Search articles",style:{border:"none",background:"transparent",outline:"none",color:"var(--ink)",font:"inherit",fontSize:13.5,width:"100%"}})]})]}),D.length===0?l.jsxs("div",{className:"empty-state",children:[l.jsx(ws,{size:24,strokeWidth:1.6,style:{color:"var(--brass)"},"aria-hidden":"true"}),l.jsx("h2",{className:"article-card__title",children:s==="ar"?"لا توجد مقالات مطابقة لبحثك":"No matching articles found"}),l.jsx("p",{className:"article-card__excerpt",style:{maxWidth:420},children:s==="ar"?"جرّب كلمة بحث مختلفة أو اعرض جميع التصنيفات المتاحة.":"Try another keyword or reset the category filter to browse all essays."}),l.jsx("button",{type:"button",className:"btn-secondary",onClick:()=>{v("all"),R("")},children:s==="ar"?"عرض جميع المقالات":"Show all articles"})]}):l.jsx("div",{className:"article-grid",children:D.map(E=>l.jsxs("a",{href:`/articles/${E.slug}`,className:"article-card",onClick:I=>{I.preventDefault(),u(`/articles/${E.slug}`)},children:[l.jsx("div",{className:"article-card__cover",children:l.jsx("img",{src:E.cover,alt:E.title[s],loading:"lazy"})}),l.jsxs("div",{className:"article-card__body",children:[l.jsx("span",{className:"badge badge--brass",style:{alignSelf:"flex-start"},children:E.categoryLabel[s]}),l.jsx("h2",{className:"article-card__title",children:E.title[s]}),l.jsx("p",{className:"article-card__excerpt",children:E.excerpt[s]}),l.jsxs("div",{className:"article-card__foot",children:[l.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[l.jsx(Ts,{size:12,"aria-hidden":"true"}),l.jsx("span",{children:E.dateLabel[s]})]}),l.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[l.jsx(bl,{size:12,"aria-hidden":"true"}),l.jsx("span",{children:E.readTime[s]})]})]})]})]},E.slug))})]})]})}function N_(){const{locale:d}=ba(),s=Ia(d),[u,c]=we.useState(!1),[f,m]=we.useState(""),[v,y]=we.useState(s.press.tracks[0]),[R,k]=we.useState(""),A=()=>{navigator.clipboard?.writeText(s.press.bioShort),c(!0),window.setTimeout(()=>c(!1),1600)},j=()=>`From: ${f.trim()||"moshaban.me visitor"}
Type: ${v}

${R.trim()||"-"}`,D=Z=>{Z.preventDefault();const W=encodeURIComponent(`[moshaban.me] ${v}`),Se=encodeURIComponent(j());window.location.href=`mailto:${Me.emailOfficial}?subject=${W}&body=${Se}`},E=()=>{const Z=encodeURIComponent(j());window.open(`${Me.whatsapp}?text=${Z}`,"_blank","noopener,noreferrer")},I=[{icon:Es,label:d==="ar"?"البريد الرسمي المباشر":"Direct Official Email",value:Me.emailOfficial,href:`mailto:${Me.emailOfficial}`},{icon:Es,label:d==="ar"?"المكتب الإعلامي والشراكات":"Press & Institutional Inquiries",value:Me.emailPress,href:`mailto:${Me.emailPress}`},{icon:b1,label:"LinkedIn",value:"linkedin.com/in/msalatmani",href:Me.links.linkedin},{icon:Zp,label:d==="ar"?"الصفحة الرسمية على فيسبوك":"Official Facebook Page",value:"facebook.com/MSAlAtmaniOfficial",href:Me.links.facebookOfficial},{icon:Zp,label:d==="ar"?"شركة نسرونكس":"Nisronix Official",value:"nisronix.com",href:Me.links.nisronix},{icon:x1,label:"GitHub",value:"github.com/m0shaban",href:Me.links.github},{icon:_1,label:"YouTube",value:"youtube.com/@msalatmani",href:Me.links.youtube}];return l.jsxs("main",{className:"main",children:[l.jsxs("div",{className:"page-head",children:[l.jsxs("span",{className:"section-kicker",children:[l.jsx(v1,{size:13,strokeWidth:1.8,"aria-hidden":"true"}),l.jsx("span",{children:s.press.kicker})]}),l.jsx("h1",{className:"page-title",children:s.press.title}),l.jsx("p",{className:"page-lede",children:s.press.lede})]}),l.jsx(en,{children:l.jsxs("section",{className:"section",children:[l.jsxs("div",{className:"section-header",children:[l.jsx("h2",{className:"section-title",children:s.press.bioShortTitle}),l.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:[l.jsxs("button",{type:"button",className:"ctrl-btn",onClick:A,children:[u?l.jsx(Hy,{size:14,"aria-hidden":"true"}):l.jsx(Gy,{size:14,"aria-hidden":"true"}),l.jsx("span",{children:u?s.press.copied:s.press.copyBio})]}),l.jsxs("a",{href:"/assets/gallery/ms_01.jpg",download:"Mohamed_Shaban_ElAtmani_Official.jpg",className:"ctrl-btn",children:[l.jsx(lc,{size:14,"aria-hidden":"true"}),l.jsx("span",{children:s.press.downloadPortrait})]}),l.jsxs("a",{href:"/assets/brand/mohamed-editorial-portrait.jpg",download:"Mohamed_Shaban_Editorial_Ink_Portrait.jpg",className:"ctrl-btn",children:[l.jsx(lc,{size:14,"aria-hidden":"true"}),l.jsx("span",{children:d==="ar"?"البورتريه الخطي":"Editorial Ink Portrait"})]}),l.jsxs("a",{href:"/assets/media/panorama-banner.jpg",download:"Mohamed_Shaban_Media_Panorama_Banner.jpg",className:"ctrl-btn",children:[l.jsx(lc,{size:14,"aria-hidden":"true"}),l.jsx("span",{children:d==="ar"?"البانر الإعلامي العريض":"Media Panorama Banner"})]})]})]}),l.jsxs("div",{className:"author-card",style:{marginTop:0},children:[l.jsx("img",{src:"/assets/brand/mohamed-editorial-portrait.jpg",alt:d==="ar"?"بورتريه خطي تحريري للمهندس محمد شعبان إبراهيم العتماني":"Editorial ink line-art portrait of Eng. Mohamed Shaban Ibrahim El-Atmani",className:"author-card__avatar",style:{width:108,height:108}}),l.jsx("blockquote",{className:"press-quote",style:{flex:1,border:"none",padding:"4px 16px"},children:s.press.bioShort})]}),l.jsxs("figure",{className:"panorama-card",style:{marginInline:0,marginTop:18},children:[l.jsx("div",{className:"panorama-card__frame",children:l.jsx("img",{src:"/assets/media/panorama-banner.jpg",alt:d==="ar"?"البانر الإعلامي الرسمي للمهندس محمد شعبان إبراهيم العتماني":"Official media panorama banner of Eng. Mohamed Shaban Ibrahim El-Atmani",loading:"lazy"})}),l.jsxs("figcaption",{className:"panorama-card__bar",children:[l.jsx("span",{className:"panorama-card__caption",children:d==="ar"?"غلاف إعلامي بانورامي جاهز للاستخدام الصحفي وتغطية الندوات والمؤتمرات":"Press-ready panoramic header banner for media coverage, panels, and conference announcements"}),l.jsxs("a",{href:"/assets/media/mosaic-wall.jpg",download:"Mohamed_Shaban_Full_Mosaic_Archive.jpg",className:"section-more",children:[l.jsx(lc,{size:13,"aria-hidden":"true"}),l.jsx("span",{children:d==="ar"?"تحميل الجدارية الكاملة":"Download Full Mosaic"})]})]})]})]})}),l.jsx(en,{children:l.jsxs("section",{className:"section",children:[l.jsx("div",{className:"section-header",children:l.jsx("h2",{className:"section-title",children:s.press.channelsTitle})}),l.jsx("div",{className:"rows",children:I.map(Z=>{const W=Z.icon;return l.jsxs("a",{href:Z.href,target:Z.href.startsWith("http")?"_blank":void 0,rel:Z.href.startsWith("http")?"noreferrer noopener":void 0,className:"row",children:[l.jsxs("span",{className:"row__title",style:{display:"inline-flex",alignItems:"center",gap:10},children:[l.jsx(W,{size:16,strokeWidth:1.7,style:{color:"var(--brass)"},"aria-hidden":"true"}),l.jsx("span",{children:Z.label})]}),l.jsxs("span",{className:"row__meta ltr",children:[l.jsx("span",{children:Z.value}),l.jsx(ca,{size:14,"aria-hidden":"true"})]})]},Z.label)})})]})}),l.jsx(en,{children:l.jsxs("section",{className:"section",children:[l.jsx("div",{className:"section-header",children:l.jsx("h2",{className:"section-title",children:s.press.formTitle})}),l.jsxs("form",{className:"form-stack",onSubmit:D,children:[l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:"press-name",children:s.press.name}),l.jsx("input",{id:"press-name",type:"text",value:f,onChange:Z=>m(Z.target.value)})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:"press-track",children:s.press.track}),l.jsx("select",{id:"press-track",value:v,onChange:Z=>y(Z.target.value),children:s.press.tracks.map(Z=>l.jsx("option",{value:Z,children:Z},Z))})]}),l.jsxs("div",{className:"field",children:[l.jsx("label",{htmlFor:"press-details",children:s.press.details}),l.jsx("textarea",{id:"press-details",rows:4,value:R,onChange:Z=>k(Z.target.value)})]}),l.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10},children:[l.jsxs("button",{type:"submit",className:"btn-primary",children:[l.jsx(Es,{size:15,"aria-hidden":"true"}),l.jsx("span",{children:s.press.sendEmail})]}),l.jsxs("button",{type:"button",className:"btn-secondary",onClick:E,children:[l.jsx(S1,{size:15,"aria-hidden":"true"}),l.jsx("span",{children:s.press.sendWhatsapp})]})]}),l.jsx("p",{style:{margin:0,fontSize:12.5,color:"var(--ink-subtle)"},children:s.press.note})]})]})})]})}function C_(){const{pathname:d,locale:s}=ba(),u=Ia(s),c=we.useRef(null);ax(d),ix(c,`${d}:${s}`),we.useEffect(()=>{const m=`${Me.fullName[s]} | moshaban.me`;d==="/biography"?document.title=`${u.nav.biography} | ${m}`:d==="/vision"?document.title=`${u.nav.vision} | ${m}`:d==="/initiatives"?document.title=`${u.nav.initiatives} | ${m}`:d==="/media"?document.title=`${u.nav.media} | ${m}`:d.startsWith("/articles")?document.title=`${u.nav.articles} | ${m}`:d==="/press"?document.title=`${u.nav.press} | ${m}`:document.title=m},[u.nav,s,d]);const f=()=>{if(d==="/biography")return l.jsx(y_,{});if(d==="/vision")return l.jsx(v_,{});if(d==="/initiatives")return l.jsx(__,{});if(d==="/media")return l.jsx(S_,{});if(d==="/press")return l.jsx(N_,{});if(d==="/articles")return l.jsx(Ny,{});if(d.startsWith("/articles/")){const m=d.replace(/^\/articles\//,"").replace(/\/$/,"");return l.jsx(Ny,{slug:m})}return l.jsx(p_,{})};return l.jsxs("div",{className:"shell",children:[l.jsx(sx,{}),l.jsx("div",{ref:c,className:"page-enter",children:f()},d),l.jsx(ox,{})]})}function j_(){return l.jsx(R1,{children:l.jsx(C_,{})})}D1.createRoot(document.getElementById("root")).render(l.jsx(we.StrictMode,{children:l.jsx(j_,{})}));
