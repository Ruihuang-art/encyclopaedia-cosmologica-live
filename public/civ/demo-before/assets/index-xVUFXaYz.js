(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(a){if(a.ep)return;a.ep=!0;const s=t(a);fetch(a.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zc="170",us={ROTATE:0,DOLLY:1,PAN:2},ls={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},pm=0,fh=1,mm=2,Vh=1,gm=2,Gi=3,Mi=0,yn=1,Cn=2,Yn=0,Ua=1,ri=2,ph=3,mh=4,Hl=5,Da=100,bm=101,vm=102,xm=103,_m=104,Gl=200,Vl=201,Mm=202,ym=203,Wl=204,Fa=205,Sm=206,wm=207,Tm=208,Em=209,Am=210,Rm=211,Pm=212,Cm=213,Lm=214,jl=0,ql=1,Xl=2,bs=3,Kl=4,Yl=5,Jl=6,Zl=7,Wh=0,Dm=1,Im=2,fa=0,jh=1,qh=2,Xh=3,Hc=4,Fm=5,Kh=6,Yh=7,gh="attached",km="detached",Jh=300,vs=301,xs=302,Ql=303,$l=304,Bo=306,Ni=1e3,Xn=1001,To=1002,Ut=1003,Zh=1004,pr=1005,wt=1006,mo=1007,gi=1008,oi=1009,Qh=1010,$h=1011,Sr=1012,Gc=1013,Ki=1014,Kn=1015,Dn=1016,Vc=1017,Wc=1018,_s=1020,ed=35902,td=1021,nd=1022,cn=1023,id=1024,ad=1025,hs=1026,Ms=1027,Nr=1028,jc=1029,sd=1030,qc=1031,Xc=1033,go=33776,bo=33777,vo=33778,xo=33779,ec=35840,tc=35841,nc=35842,ic=35843,ac=36196,sc=37492,rc=37496,oc=37808,lc=37809,cc=37810,uc=37811,hc=37812,dc=37813,fc=37814,pc=37815,mc=37816,gc=37817,bc=37818,vc=37819,xc=37820,_c=37821,_o=36492,Mc=36494,yc=36495,rd=36283,Sc=36284,wc=36285,Tc=36286,wr=2300,Tr=2301,Ul=2302,bh=2400,vh=2401,xh=2402,Nm=2500,Um=0,od=1,Ec=2,Om=3200,ld=3201,cd=0,Bm=1,zn="",qt="srgb",Sn="srgb-linear",zo="linear",At="srgb",ss=7680,_h=519,zm=512,Hm=513,Gm=514,ud=515,Vm=516,Wm=517,jm=518,qm=519,Ac=35044,Mh="300 es",Vi=2e3,Eo=2001;class qa{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const a=n.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let of=1234567;const vr=Math.PI/180,Er=180/Math.PI;function ki(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function on(i,e,t){return Math.max(e,Math.min(t,i))}function hd(i,e){return(i%e+e)%e}function Fg(i,e,t,n,a){return n+(i-e)*(a-n)/(t-e)}function kg(i,e,t){return i!==e?(t-i)/(e-i):0}function Mo(i,e,t){return(1-t)*i+t*e}function Ng(i,e,t,n){return Mo(i,e,1-Math.exp(-t*n))}function Ug(i,e=1){return e-Math.abs(hd(i,e*2)-e)}function Og(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Bg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function zg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Hg(i,e){return i+Math.random()*(e-i)}function Gg(i){return i*(.5-Math.random())}function Vg(i){i!==void 0&&(of=i);let e=of+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wg(i){return i*vr}function jg(i){return i*Er}function qg(i){return(i&i-1)===0&&i!==0}function Xg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yg(i,e,t,n,a){const s=Math.cos,r=Math.sin,o=s(t/2),l=r(t/2),c=s((e+n)/2),u=r((e+n)/2),h=s((e-n)/2),d=r((e-n)/2),f=s((n-e)/2),g=r((n-e)/2);switch(a){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Ii(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ds={DEG2RAD:vr,RAD2DEG:Er,generateUUID:ki,clamp:on,euclideanModulo:hd,mapLinear:Fg,inverseLerp:kg,lerp:Mo,damp:Ng,pingpong:Ug,smoothstep:Og,smootherstep:Bg,randInt:zg,randFloat:Hg,randFloatSpread:Gg,seededRandom:Vg,degToRad:Wg,radToDeg:jg,isPowerOfTwo:qg,ceilPowerOfTwo:Xg,floorPowerOfTwo:Kg,setQuaternionFromProperEuler:Yg,normalize:Lt,denormalize:Ii};class _e{constructor(e=0,t=0){_e.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(on(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*a+e.x,this.y=s*a+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class lt{constructor(e,t,n,a,s,r,o,l,c){lt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,l,c)}set(e,t,n,a,s,r,o,l,c){const u=this.elements;return u[0]=e,u[1]=a,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],b=a[0],m=a[3],p=a[6],v=a[1],M=a[4],_=a[7],E=a[2],w=a[5],T=a[8];return s[0]=r*b+o*v+l*E,s[3]=r*m+o*M+l*w,s[6]=r*p+o*_+l*T,s[1]=c*b+u*v+h*E,s[4]=c*m+u*M+h*w,s[7]=c*p+u*_+h*T,s[2]=d*b+f*v+g*E,s[5]=d*m+f*M+g*w,s[8]=d*p+f*_+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*o*c-n*s*u+n*o*l+a*s*c-a*r*l}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*r-o*c,d=o*l-u*s,f=c*s-r*l,g=t*h+n*d+a*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return e[0]=h*b,e[1]=(a*c-u*n)*b,e[2]=(o*n-a*r)*b,e[3]=d*b,e[4]=(u*t-a*l)*b,e[5]=(a*s-o*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(r*t-n*s)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-a*c,a*l,-a*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(vu.makeScale(e,t)),this}rotate(e){return this.premultiply(vu.makeRotation(-e)),this}translate(e,t){return this.premultiply(vu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const vu=new lt;function Xm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Km(){const i=Ao("canvas");return i.style.display="block",i}const lf={};function ho(i){i in lf||(lf[i]=!0,console.warn(i))}function Jg(i,e,t){return new Promise(function(n,a){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Zg(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Qg(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const pt={enabled:!0,workingColorSpace:Sn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===At&&(i.r=pa(i.r),i.g=pa(i.g),i.b=pa(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===At&&(i.r=xr(i.r),i.g=xr(i.g),i.b=xr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===zn?zo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function pa(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const cf=[.64,.33,.3,.6,.15,.06],uf=[.2126,.7152,.0722],hf=[.3127,.329],df=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ff=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pt.define({[Sn]:{primaries:cf,whitePoint:hf,transfer:zo,toXYZ:df,fromXYZ:ff,luminanceCoefficients:uf,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:cf,whitePoint:hf,transfer:At,toXYZ:df,fromXYZ:ff,luminanceCoefficients:uf,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}});let qs;class Ym{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{qs===void 0&&(qs=Ao("canvas")),qs.width=e.width,qs.height=e.height;const n=qs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=qs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ao("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const a=n.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=pa(s[r]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pa(t[n]/255)*255):t[n]=pa(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $g=0;class dd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(xu(a[r].image)):s.push(xu(a[r]))}else s=xu(a);n.url=s}return t||(e.images[this.uuid]=n),n}}function xu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ym.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let eb=0;class un extends qa{constructor(e=un.DEFAULT_IMAGE,t=un.DEFAULT_MAPPING,n=Xn,a=Xn,s=wt,r=gi,o=cn,l=oi,c=un.DEFAULT_ANISOTROPY,u=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eb++}),this.uuid=ki(),this.name="",this.source=new dd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ni:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case To:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ni:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case To:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Jh;un.DEFAULT_ANISOTROPY=1;class Mt{constructor(e=0,t=0,n=0,a=1){Mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,a,s;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],b=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,_=(f+1)/2,E=(p+1)/2,w=(u+d)/4,T=(h+b)/4,S=(g+m)/4;return M>_&&M>E?M<.01?(n=0,a=.707106781,s=.707106781):(n=Math.sqrt(M),a=w/n,s=T/n):_>E?_<.01?(n=.707106781,a=0,s=.707106781):(a=Math.sqrt(_),n=w/a,s=S/a):E<.01?(n=.707106781,a=.707106781,s=0):(s=Math.sqrt(E),n=T/s,a=S/s),this.set(n,a,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-b)*(h-b)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-b)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jm extends qa{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);const a={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new un(a,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,a=e.textures.length;n<a;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new dd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $t extends Jm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class fd extends un{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kc extends un{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yh extends $t{constructor(e=1,t=1,n=1,a={}){super(e,t,a),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Kc(null,e,t,n),this.texture.isRenderTargetTexture=!0}}class en{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,s,r,o){let l=n[a+0],c=n[a+1],u=n[a+2],h=n[a+3];const d=s[r+0],f=s[r+1],g=s[r+2],b=s[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=b;return}if(h!==b||l!==d||c!==f||u!==g){let m=1-o;const p=l*d+c*f+u*g+h*b,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const E=Math.sqrt(M),w=Math.atan2(E,p*v);m=Math.sin(m*w)/E,o=Math.sin(o*w)/E}const _=o*v;if(l=l*m+d*_,c=c*m+f*_,u=u*m+g*_,h=h*m+b*_,m===1-o){const E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,a,s,r){const o=n[a],l=n[a+1],c=n[a+2],u=n[a+3],h=s[r],d=s[r+1],f=s[r+2],g=s[r+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(a/2),h=o(s/2),d=l(n/2),f=l(a/2),g=l(s/2);switch(r){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],a=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(r-a)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(a+r)/f,this._z=(s+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(s-c)/f,this._x=(a+r)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(r-a)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(on(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,a=e._y,s=e._z,r=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+r*o+a*c-s*l,this._y=a*u+r*l+s*o-n*c,this._z=s*u+r*c+n*l-a*o,this._w=r*u-n*o-a*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,a=this._y,s=this._z,r=this._w;let o=r*e._w+n*e._x+a*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=a,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*a+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=r*h+this._w*d,this._x=n*h+this._x*d,this._y=a*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*a,this.y=s[1]*t+s[4]*n+s[7]*a,this.z=s[2]*t+s[5]*n+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*a+s[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,a=this.z,s=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*a-o*n),u=2*(o*t-s*a),h=2*(s*n-r*t);return this.x=t+l*c+r*h-o*u,this.y=n+l*u+o*c-s*h,this.z=a+l*h+s*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*a,this.y=s[1]*t+s[5]*n+s[9]*a,this.z=s[2]*t+s[6]*n+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,a=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=a*l-s*o,this.y=s*r-n*l,this.z=n*o-a*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _u.copy(this).projectOnVector(e),this.sub(_u)}reflect(e){return this.sub(_u.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(on(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _u=new I,pf=new en;class li{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Pi):Pi.fromBufferAttribute(s,r),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jo.copy(n.boundingBox)),Jo.applyMatrix4(e.matrixWorld),this.union(Jo)}const a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yr),Zo.subVectors(this.max,Yr),Xs.subVectors(e.a,Yr),Ks.subVectors(e.b,Yr),Ys.subVectors(e.c,Yr),Ma.subVectors(Ks,Xs),ya.subVectors(Ys,Ks),Qa.subVectors(Xs,Ys);let t=[0,-Ma.z,Ma.y,0,-ya.z,ya.y,0,-Qa.z,Qa.y,Ma.z,0,-Ma.x,ya.z,0,-ya.x,Qa.z,0,-Qa.x,-Ma.y,Ma.x,0,-ya.y,ya.x,0,-Qa.y,Qa.x,0];return!Mu(t,Xs,Ks,Ys,Zo)||(t=[1,0,0,0,1,0,0,0,1],!Mu(t,Xs,Ks,Ys,Zo))?!1:(Qo.crossVectors(Ma,ya),t=[Qo.x,Qo.y,Qo.z],Mu(t,Xs,Ks,Ys,Zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const $i=[new I,new I,new I,new I,new I,new I,new I,new I],Pi=new I,Jo=new li,Xs=new I,Ks=new I,Ys=new I,Ma=new I,ya=new I,Qa=new I,Yr=new I,Zo=new I,Qo=new I,$a=new I;function Mu(i,e,t,n,a){for(let s=0,r=i.length-3;s<=r;s+=3){$a.fromArray(i,s);const o=a.x*Math.abs($a.x)+a.y*Math.abs($a.y)+a.z*Math.abs($a.z),l=e.dot($a),c=t.dot($a),u=n.dot($a);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const tb=new li,Jr=new I,yu=new I;class Ti{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):tb.setFromPoints(e).getCenter(n);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);const t=Jr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(Jr,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add(yu)),this.expandByPoint(Jr.copy(e.center).sub(yu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ea=new I,Su=new I,$o=new I,Sa=new I,wu=new I,el=new I,Tu=new I;class Ps{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ea)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ea.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ea.copy(this.origin).addScaledVector(this.direction,t),ea.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){Su.copy(e).add(t).multiplyScalar(.5),$o.copy(t).sub(e).normalize(),Sa.copy(this.origin).sub(Su);const s=e.distanceTo(t)*.5,r=-this.direction.dot($o),o=Sa.dot(this.direction),l=-Sa.dot($o),c=Sa.lengthSq(),u=Math.abs(1-r*r);let h,d,f,g;if(u>0)if(h=r*l-o,d=r*o-l,g=s*u,h>=0)if(d>=-g)if(d<=g){const b=1/u;h*=b,d*=b,f=h*(h+r*d+2*o)+d*(r*h+d+2*l)+c}else d=s,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-r*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(r*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=r>0?-s:s,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),a&&a.copy(Su).addScaledVector($o,d),f}intersectSphere(e,t){ea.subVectors(e.center,this.origin);const n=ea.dot(this.direction),a=ea.dot(ea)-n*n,s=e.radius*e.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,s,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,a=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,a=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,r=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,r=(e.min.y-d.y)*u),n>r||s>a||((s>n||isNaN(n))&&(n=s),(r<a||isNaN(a))&&(a=r),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>a)||((o>n||n!==n)&&(n=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,ea)!==null}intersectTriangle(e,t,n,a,s){wu.subVectors(t,e),el.subVectors(n,e),Tu.crossVectors(wu,el);let r=this.direction.dot(Tu),o;if(r>0){if(a)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Sa.subVectors(this.origin,e);const l=o*this.direction.dot(el.crossVectors(Sa,el));if(l<0)return null;const c=o*this.direction.dot(wu.cross(Sa));if(c<0||l+c>r)return null;const u=-o*Sa.dot(Tu);return u<0?null:this.at(u/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class we{constructor(e,t,n,a,s,r,o,l,c,u,h,d,f,g,b,m){we.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,l,c,u,h,d,f,g,b,m)}set(e,t,n,a,s,r,o,l,c,u,h,d,f,g,b,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=a,p[1]=s,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new we().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,a=1/Js.setFromMatrixColumn(e,0).length(),s=1/Js.setFromMatrixColumn(e,1).length(),r=1/Js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,a=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(a),c=Math.sin(a),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=r*u,f=r*h,g=o*u,b=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=g+f*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,g=c*u,b=c*h;t[0]=d+b*o,t[4]=g*o-f,t[8]=r*c,t[1]=r*h,t[5]=r*u,t[9]=-o,t[2]=f*o-g,t[6]=b+d*o,t[10]=r*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,g=c*u,b=c*h;t[0]=d-b*o,t[4]=-r*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=r*u,t[9]=b-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const d=r*u,f=r*h,g=o*u,b=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+b,t[1]=l*h,t[5]=b*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,f=r*c,g=o*l,b=o*c;t[0]=l*u,t[4]=b-d*h,t[8]=g*h+f,t[1]=h,t[5]=r*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-b*h}else if(e.order==="XZY"){const d=r*l,f=r*c,g=o*l,b=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+b,t[5]=r*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=b*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nb,e,ib)}lookAt(e,t,n){const a=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),wa.crossVectors(n,$n),wa.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),wa.crossVectors(n,$n)),wa.normalize(),tl.crossVectors($n,wa),a[0]=wa.x,a[4]=tl.x,a[8]=$n.x,a[1]=wa.y,a[5]=tl.y,a[9]=$n.y,a[2]=wa.z,a[6]=tl.z,a[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],b=n[6],m=n[10],p=n[14],v=n[3],M=n[7],_=n[11],E=n[15],w=a[0],T=a[4],S=a[8],y=a[12],x=a[1],A=a[5],D=a[9],L=a[13],U=a[2],H=a[6],k=a[10],z=a[14],F=a[3],j=a[7],B=a[11],V=a[15];return s[0]=r*w+o*x+l*U+c*F,s[4]=r*T+o*A+l*H+c*j,s[8]=r*S+o*D+l*k+c*B,s[12]=r*y+o*L+l*z+c*V,s[1]=u*w+h*x+d*U+f*F,s[5]=u*T+h*A+d*H+f*j,s[9]=u*S+h*D+d*k+f*B,s[13]=u*y+h*L+d*z+f*V,s[2]=g*w+b*x+m*U+p*F,s[6]=g*T+b*A+m*H+p*j,s[10]=g*S+b*D+m*k+p*B,s[14]=g*y+b*L+m*z+p*V,s[3]=v*w+M*x+_*U+E*F,s[7]=v*T+M*A+_*H+E*j,s[11]=v*S+M*D+_*k+E*B,s[15]=v*y+M*L+_*z+E*V,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],a=e[8],s=e[12],r=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],b=e[7],m=e[11],p=e[15];return g*(+s*l*h-a*c*h-s*o*d+n*c*d+a*o*f-n*l*f)+b*(+t*l*f-t*c*d+s*r*d-a*r*f+a*c*u-s*l*u)+m*(+t*c*h-t*o*f-s*r*h+n*r*f+s*o*u-n*c*u)+p*(-a*o*u-t*l*h+t*o*d+a*r*h-n*r*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],b=e[13],m=e[14],p=e[15],v=h*m*c-b*d*c+b*l*f-o*m*f-h*l*p+o*d*p,M=g*d*c-u*m*c-g*l*f+r*m*f+u*l*p-r*d*p,_=u*b*c-g*h*c+g*o*f-r*b*f-u*o*p+r*h*p,E=g*h*l-u*b*l-g*o*d+r*b*d+u*o*m-r*h*m,w=t*v+n*M+a*_+s*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=v*T,e[1]=(b*d*s-h*m*s-b*a*f+n*m*f+h*a*p-n*d*p)*T,e[2]=(o*m*s-b*l*s+b*a*c-n*m*c-o*a*p+n*l*p)*T,e[3]=(h*l*s-o*d*s-h*a*c+n*d*c+o*a*f-n*l*f)*T,e[4]=M*T,e[5]=(u*m*s-g*d*s+g*a*f-t*m*f-u*a*p+t*d*p)*T,e[6]=(g*l*s-r*m*s-g*a*c+t*m*c+r*a*p-t*l*p)*T,e[7]=(r*d*s-u*l*s+u*a*c-t*d*c-r*a*f+t*l*f)*T,e[8]=_*T,e[9]=(g*h*s-u*b*s-g*n*f+t*b*f+u*n*p-t*h*p)*T,e[10]=(r*b*s-g*o*s+g*n*c-t*b*c-r*n*p+t*o*p)*T,e[11]=(u*o*s-r*h*s-u*n*c+t*h*c+r*n*f-t*o*f)*T,e[12]=E*T,e[13]=(u*b*a-g*h*a+g*n*d-t*b*d-u*n*m+t*h*m)*T,e[14]=(g*o*a-r*b*a-g*n*l+t*b*l+r*n*m-t*o*m)*T,e[15]=(r*h*a-u*o*a+u*n*l-t*h*l-r*n*d+t*o*d)*T,this}scale(e){const t=this.elements,n=e.x,a=e.y,s=e.z;return t[0]*=n,t[4]*=a,t[8]*=s,t[1]*=n,t[5]*=a,t[9]*=s,t[2]*=n,t[6]*=a,t[10]*=s,t[3]*=n,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),a=Math.sin(t),s=1-n,r=e.x,o=e.y,l=e.z,c=s*r,u=s*o;return this.set(c*r+n,c*o-a*l,c*l+a*o,0,c*o+a*l,u*o+n,u*l-a*r,0,c*l-a*o,u*l+a*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,s,r){return this.set(1,n,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){const a=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,c=s+s,u=r+r,h=o+o,d=s*c,f=s*u,g=s*h,b=r*u,m=r*h,p=o*h,v=l*c,M=l*u,_=l*h,E=n.x,w=n.y,T=n.z;return a[0]=(1-(b+p))*E,a[1]=(f+_)*E,a[2]=(g-M)*E,a[3]=0,a[4]=(f-_)*w,a[5]=(1-(d+p))*w,a[6]=(m+v)*w,a[7]=0,a[8]=(g+M)*T,a[9]=(m-v)*T,a[10]=(1-(d+b))*T,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){const a=this.elements;let s=Js.set(a[0],a[1],a[2]).length();const r=Js.set(a[4],a[5],a[6]).length(),o=Js.set(a[8],a[9],a[10]).length();this.determinant()<0&&(s=-s),e.x=a[12],e.y=a[13],e.z=a[14],Ci.copy(this);const c=1/s,u=1/r,h=1/o;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=u,Ci.elements[5]*=u,Ci.elements[6]*=u,Ci.elements[8]*=h,Ci.elements[9]*=h,Ci.elements[10]*=h,t.setFromRotationMatrix(Ci),n.x=s,n.y=r,n.z=o,this}makePerspective(e,t,n,a,s,r,o=Vi){const l=this.elements,c=2*s/(t-e),u=2*s/(n-a),h=(t+e)/(t-e),d=(n+a)/(n-a);let f,g;if(o===Vi)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(o===Eo)f=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,a,s,r,o=Vi){const l=this.elements,c=1/(t-e),u=1/(n-a),h=1/(r-s),d=(t+e)*c,f=(n+a)*u;let g,b;if(o===Vi)g=(r+s)*h,b=-2*h;else if(o===Eo)g=s*h,b=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=b,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Js=new I,Ci=new we,nb=new I(0,0,0),ib=new I(1,1,1),wa=new I,tl=new I,$n=new I,mf=new we,gf=new en;class ci{constructor(e=0,t=0,n=0,a=ci.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const a=e.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],u=a[9],h=a[2],d=a[6],f=a[10];switch(t){case"XYZ":this._y=Math.asin(on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-on(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(on(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-on(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(on(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-on(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gf.setFromEuler(this),this.setFromQuaternion(gf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ci.DEFAULT_ORDER="XYZ";class Yc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ab=0;const bf=new I,Zs=new en,ta=new we,nl=new I,Zr=new I,sb=new I,rb=new en,vf=new I(1,0,0),xf=new I(0,1,0),_f=new I(0,0,1),Mf={type:"added"},ob={type:"removed"},Qs={type:"childadded",child:null},Eu={type:"childremoved",child:null};class Ht extends qa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ab++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();const e=new I,t=new ci,n=new en,a=new I(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new we},normalMatrix:{value:new lt}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(vf,e)}rotateY(e){return this.rotateOnAxis(xf,e)}rotateZ(e){return this.rotateOnAxis(_f,e)}translateOnAxis(e,t){return bf.copy(e).applyQuaternion(this.quaternion),this.position.add(bf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vf,e)}translateY(e){return this.translateOnAxis(xf,e)}translateZ(e){return this.translateOnAxis(_f,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ta.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nl.copy(e):nl.set(e,t,n);const a=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ta.lookAt(Zr,nl,this.up):ta.lookAt(nl,Zr,this.up),this.quaternion.setFromRotationMatrix(ta),a&&(ta.extractRotation(a.matrixWorld),Zs.setFromRotationMatrix(ta),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mf),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ob),Eu.child=e,this.dispatchEvent(Eu),Eu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ta.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ta.multiply(e.parent.matrixWorld)),e.applyMatrix4(ta),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mf),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,e,sb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,rb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(s(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),h=r(e.shapes),d=r(e.skeletons),f=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=a,n;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const a=e.children[n];this.add(a.clone())}return this}}Ht.DEFAULT_UP=new I(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Li=new I,na=new I,Au=new I,ia=new I,$s=new I,er=new I,yf=new I,Ru=new I,Pu=new I,Cu=new I,Lu=new Mt,Du=new Mt,Iu=new Mt;class qn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),Li.subVectors(e,t),a.cross(Li);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,n,a,s){Li.subVectors(a,t),na.subVectors(n,t),Au.subVectors(e,t);const r=Li.dot(Li),o=Li.dot(na),l=Li.dot(Au),c=na.dot(na),u=na.dot(Au),h=r*c-o*o;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,g=(r*u-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,ia)===null?!1:ia.x>=0&&ia.y>=0&&ia.x+ia.y<=1}static getInterpolation(e,t,n,a,s,r,o,l){return this.getBarycoord(e,t,n,a,ia)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ia.x),l.addScaledVector(r,ia.y),l.addScaledVector(o,ia.z),l)}static getInterpolatedAttribute(e,t,n,a,s,r){return Lu.setScalar(0),Du.setScalar(0),Iu.setScalar(0),Lu.fromBufferAttribute(e,t),Du.fromBufferAttribute(e,n),Iu.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(Lu,s.x),r.addScaledVector(Du,s.y),r.addScaledVector(Iu,s.z),r}static isFrontFacing(e,t,n,a){return Li.subVectors(n,t),na.subVectors(e,t),Li.cross(na).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),na.subVectors(this.a,this.b),Li.cross(na).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,s){return qn.getInterpolation(e,this.a,this.b,this.c,t,n,a,s)}containsPoint(e){return qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,a=this.b,s=this.c;let r,o;$s.subVectors(a,n),er.subVectors(s,n),Ru.subVectors(e,n);const l=$s.dot(Ru),c=er.dot(Ru);if(l<=0&&c<=0)return t.copy(n);Pu.subVectors(e,a);const u=$s.dot(Pu),h=er.dot(Pu);if(u>=0&&h<=u)return t.copy(a);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return r=l/(l-u),t.copy(n).addScaledVector($s,r);Cu.subVectors(e,s);const f=$s.dot(Cu),g=er.dot(Cu);if(g>=0&&f<=g)return t.copy(s);const b=f*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(er,o);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return yf.subVectors(s,a),o=(h-u)/(h-u+(f-g)),t.copy(a).addScaledVector(yf,o);const p=1/(m+b+d);return r=b*p,o=d*p,t.copy(n).addScaledVector($s,r).addScaledVector(er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Zm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ta={h:0,s:0,l:0},il={h:0,s:0,l:0};function Fu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ue{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,a=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.toWorkingColorSpace(this,a),this}setHSL(e,t,n,a=pt.workingColorSpace){if(e=hd(e,1),t=on(t,0,1),n=on(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Fu(r,s,e+1/3),this.g=Fu(r,s,e),this.b=Fu(r,s,e-1/3)}return pt.toWorkingColorSpace(this,a),this}setStyle(e,t=qt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){const n=Zm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pa(e.r),this.g=pa(e.g),this.b=pa(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return pt.fromWorkingColorSpace(Rn.copy(this),e),Math.round(on(Rn.r*255,0,255))*65536+Math.round(on(Rn.g*255,0,255))*256+Math.round(on(Rn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(Rn.copy(this),t);const n=Rn.r,a=Rn.g,s=Rn.b,r=Math.max(n,a,s),o=Math.min(n,a,s);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case n:l=(a-s)/h+(a<s?6:0);break;case a:l=(s-n)/h+2;break;case s:l=(n-a)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=qt){pt.fromWorkingColorSpace(Rn.copy(this),e);const t=Rn.r,n=Rn.g,a=Rn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(Ta),this.setHSL(Ta.h+e,Ta.s+t,Ta.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ta),e.getHSL(il);const n=Mo(Ta.h,il.h,t),a=Mo(Ta.s,il.s,t),s=Mo(Ta.l,il.l,t);return this.setHSL(n,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*a,this.g=s[1]*t+s[4]*n+s[7]*a,this.b=s[2]*t+s[5]*n+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new Ue;Ue.NAMES=Zm;let lb=0;class xi extends qa{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lb++}),this.uuid=ki(),this.name="",this.blending=Ua,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=Fa,this.blendEquation=Da,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ua&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wl&&(n.blendSrc=this.blendSrc),this.blendDst!==Fa&&(n.blendDst=this.blendDst),this.blendEquation!==Da&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(t){const s=a(e.textures),r=a(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const a=t.length;n=new Array(a);for(let s=0;s!==a;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Fi extends xi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const sn=new I,al=new _e;class Dt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ac,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)al.fromBufferAttribute(this,t),al.applyMatrix3(e),this.setXY(t,al.x,al.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),a=Lt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),a=Lt(a,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ac&&(e.usage=this.usage),e}}class pd extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class md extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Gt extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let cb=0;const pi=new we,ku=new Ht,tr=new I,ei=new li,Qr=new li,bn=new I;class It extends qa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cb++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xm(e)?md:pd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new lt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return ku.lookAt(e),ku.updateMatrix(),this.applyMatrix4(ku.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let a=0,s=e.length;a<s;a++){const r=e[a];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Gt(n,3))}else{for(let n=0,a=t.count;n<a;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){const s=t[n];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const o=t[s];Qr.setFromBufferAttribute(o),this.morphTargetsRelative?(bn.addVectors(ei.min,Qr.min),ei.expandByPoint(bn),bn.addVectors(ei.max,Qr.max),ei.expandByPoint(bn)):(ei.expandByPoint(Qr.min),ei.expandByPoint(Qr.max))}ei.getCenter(n);let a=0;for(let s=0,r=e.count;s<r;s++)bn.fromBufferAttribute(e,s),a=Math.max(a,n.distanceToSquared(bn));if(t)for(let s=0,r=t.length;s<r;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)bn.fromBufferAttribute(o,c),l&&(tr.fromBufferAttribute(e,c),bn.add(tr)),a=Math.max(a,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,a=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let S=0;S<n.count;S++)o[S]=new I,l[S]=new I;const c=new I,u=new I,h=new I,d=new _e,f=new _e,g=new _e,b=new I,m=new I;function p(S,y,x){c.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,x),d.fromBufferAttribute(s,S),f.fromBufferAttribute(s,y),g.fromBufferAttribute(s,x),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(b.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(A),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(A),o[S].add(b),o[y].add(b),o[x].add(b),l[S].add(m),l[y].add(m),l[x].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let S=0,y=v.length;S<y;++S){const x=v[S],A=x.start,D=x.count;for(let L=A,U=A+D;L<U;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const M=new I,_=new I,E=new I,w=new I;function T(S){E.fromBufferAttribute(a,S),w.copy(E);const y=o[S];M.copy(y),M.sub(E.multiplyScalar(E.dot(y))).normalize(),_.crossVectors(w,y);const A=_.dot(l[S])<0?-1:1;r.setXYZW(S,M.x,M.y,M.z,A)}for(let S=0,y=v.length;S<y;++S){const x=v[S],A=x.start,D=x.count;for(let L=A,U=A+D;L<U;L+=3)T(e.getX(L+0)),T(e.getX(L+1)),T(e.getX(L+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const a=new I,s=new I,r=new I,o=new I,l=new I,c=new I,u=new I,h=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);a.fromBufferAttribute(t,g),s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,m),u.subVectors(r,s),h.subVectors(a,s),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)a.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),u.subVectors(r,s),h.subVectors(a,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new Dt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new It,n=this.index.array,a=this.attributes;for(const o in a){const l=a[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const a={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(a[l]=u,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const a=e.attributes;for(const c in a){const u=a[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sf=new we,es=new Ps,sl=new Ti,wf=new I,rl=new I,ol=new I,ll=new I,Nu=new I,cl=new I,Tf=new I,ul=new I;class Bt extends Ht{constructor(e=new It,t=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,a=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(a,e);const o=this.morphTargetInfluences;if(s&&o){cl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(Nu.fromBufferAttribute(h,e),r?cl.addScaledVector(Nu,u):cl.addScaledVector(Nu.sub(t),u))}t.add(cl)}return t}raycast(e,t){const n=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(s),es.copy(e.ray).recast(e.near),!(sl.containsPoint(es.origin)===!1&&(es.intersectSphere(sl,wf)===null||es.origin.distanceToSquared(wf)>(e.far-e.near)**2))&&(Sf.copy(s).invert(),es.copy(e.ray).applyMatrix4(Sf),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let a;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,b=d.length;g<b;g++){const m=d[g],p=r[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,E=M;_<E;_+=3){const w=o.getX(_),T=o.getX(_+1),S=o.getX(_+2);a=hl(this,p,e,n,c,u,h,w,T,S),a&&(a.faceIndex=Math.floor(_/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const g=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){const v=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);a=hl(this,r,e,n,c,u,h,v,M,_),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,b=d.length;g<b;g++){const m=d[g],p=r[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,E=M;_<E;_+=3){const w=_,T=_+1,S=_+2;a=hl(this,p,e,n,c,u,h,w,T,S),a&&(a.faceIndex=Math.floor(_/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const g=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){const v=m,M=m+1,_=m+2;a=hl(this,r,e,n,c,u,h,v,M,_),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}}}function ub(i,e,t,n,a,s,r,o){let l;if(e.side===yn?l=n.intersectTriangle(r,s,a,!0,o):l=n.intersectTriangle(a,s,r,e.side===Mi,o),l===null)return null;ul.copy(o),ul.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ul);return c<t.near||c>t.far?null:{distance:c,point:ul.clone(),object:i}}function hl(i,e,t,n,a,s,r,o,l,c){i.getVertexPosition(o,rl),i.getVertexPosition(l,ol),i.getVertexPosition(c,ll);const u=ub(i,e,t,n,rl,ol,ll,Tf);if(u){const h=new I;qn.getBarycoord(Tf,rl,ol,ll,h),a&&(u.uv=qn.getInterpolatedAttribute(a,o,l,c,h,new _e)),s&&(u.uv1=qn.getInterpolatedAttribute(s,o,l,c,h,new _e)),r&&(u.normal=qn.getInterpolatedAttribute(r,o,l,c,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new I,materialIndex:0};qn.getNormal(rl,ol,ll,d.normal),u.face=d,u.barycoord=h}return u}class Cs extends It{constructor(e=1,t=1,n=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,r,s,0),g("z","y","x",1,-1,n,t,-e,r,s,1),g("x","z","y",1,1,e,n,t,a,r,2),g("x","z","y",1,-1,e,n,-t,a,r,3),g("x","y","z",1,-1,e,t,n,a,s,4),g("x","y","z",-1,-1,e,t,-n,a,s,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(u,3)),this.setAttribute("uv",new Gt(h,2));function g(b,m,p,v,M,_,E,w,T,S,y){const x=_/T,A=E/S,D=_/2,L=E/2,U=w/2,H=T+1,k=S+1;let z=0,F=0;const j=new I;for(let B=0;B<k;B++){const V=B*A-L;for(let Q=0;Q<H;Q++){const se=Q*x-D;j[b]=se*v,j[m]=V*M,j[p]=U,c.push(j.x,j.y,j.z),j[b]=0,j[m]=0,j[p]=w>0?1:-1,u.push(j.x,j.y,j.z),h.push(Q/T),h.push(1-B/S),z+=1}}for(let B=0;B<S;B++)for(let V=0;V<T;V++){const Q=d+V+H*B,se=d+V+H*(B+1),G=d+(V+1)+H*(B+1),Y=d+(V+1)+H*B;l.push(Q,se,Y),l.push(se,G,Y),F+=6}o.addGroup(f,F,y),f+=F,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ar(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const a=i[t][n];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone():Array.isArray(a)?e[t][n]=a.slice():e[t][n]=a}}return e}function Bn(i){const e={};for(let t=0;t<i.length;t++){const n=Ar(i[t]);for(const a in n)e[a]=n[a]}return e}function hb(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qm(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const ys={clone:Ar,merge:Bn};var db=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wt extends xi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=db,this.fragmentShader=fb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=hb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Jc extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Vi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ea=new I,Ef=new _e,Af=new _e;class Pn extends Jc{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ea.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ea.x,Ea.y).multiplyScalar(-e/Ea.z),Ea.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ea.x,Ea.y).multiplyScalar(-e/Ea.z)}getViewSize(e,t){return this.getViewBounds(e,Ef,Af),t.subVectors(Af,Ef)}setViewOffset(e,t,n,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(vr*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,t-=r.offsetY*n/c,a*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const nr=-90,ir=1;class $m extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Pn(nr,ir,e,t);a.layers=this.layers,this.add(a);const s=new Pn(nr,ir,e,t);s.layers=this.layers,this.add(s);const r=new Pn(nr,ir,e,t);r.layers=this.layers,this.add(r);const o=new Pn(nr,ir,e,t);o.layers=this.layers,this.add(o);const l=new Pn(nr,ir,e,t);l.layers=this.layers,this.add(l);const c=new Pn(nr,ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,a,s,r,o,l]=t;for(const c of t)this.remove(c);if(e===Vi)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,a),e.render(t,s),e.setRenderTarget(n,1,a),e.render(t,r),e.setRenderTarget(n,2,a),e.render(t,o),e.setRenderTarget(n,3,a),e.render(t,l),e.setRenderTarget(n,4,a),e.render(t,c),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,a),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class gd extends un{constructor(e,t,n,a,s,r,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:vs,super(e,t,n,a,s,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class e0 extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new gd(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new Cs(5,5,5),s=new Wt({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Yn});s.uniforms.tEquirect.value=t;const r=new Bt(a,s),o=t.minFilter;return t.minFilter===gi&&(t.minFilter=wt),new $m(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,a){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,a);e.setRenderTarget(s)}}const Uu=new I,pb=new I,mb=new lt;class ra{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const a=Uu.subVectors(n,t).cross(pb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Uu),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||mb.getNormalMatrix(e),a=this.coplanarPoint(Uu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ts=new Ti,dl=new I;class Zc{constructor(e=new ra,t=new ra,n=new ra,a=new ra,s=new ra,r=new ra){this.planes=[e,t,n,a,s,r]}set(e,t,n,a,s,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vi){const n=this.planes,a=e.elements,s=a[0],r=a[1],o=a[2],l=a[3],c=a[4],u=a[5],h=a[6],d=a[7],f=a[8],g=a[9],b=a[10],m=a[11],p=a[12],v=a[13],M=a[14],_=a[15];if(n[0].setComponents(l-s,d-c,m-f,_-p).normalize(),n[1].setComponents(l+s,d+c,m+f,_+p).normalize(),n[2].setComponents(l+r,d+u,m+g,_+v).normalize(),n[3].setComponents(l-r,d-u,m-g,_-v).normalize(),n[4].setComponents(l-o,d-h,m-b,_-M).normalize(),t===Vi)n[5].setComponents(l+o,d+h,m+b,_+M).normalize();else if(t===Eo)n[5].setComponents(o,h,b,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){const t=this.planes,n=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const a=t[n];if(dl.x=a.normal.x>0?e.max.x:e.min.x,dl.y=a.normal.y>0?e.max.y:e.min.y,dl.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(dl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function t0(){let i=null,e=!1,t=null,n=null;function a(s,r){t(s,r),n=i.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function gb(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],b=h[f];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,h[d]=b)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const b=h[f];i.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:a,remove:s,update:r}}class ua extends It{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};const s=e/2,r=t/2,o=Math.floor(n),l=Math.floor(a),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],b=[],m=[];for(let p=0;p<u;p++){const v=p*d-r;for(let M=0;M<c;M++){const _=M*h-s;g.push(_,-v,0),b.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const M=v+c*p,_=v+c*(p+1),E=v+1+c*(p+1),w=v+1+c*p;f.push(M,_,w),f.push(_,E,w)}this.setIndex(f),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(b,3)),this.setAttribute("uv",new Gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ua(e.width,e.height,e.widthSegments,e.heightSegments)}}var bb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,xb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_b=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,wb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Eb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ab=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pb=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Cb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Lb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Db=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ib=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ub=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ob=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,zb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Hb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Gb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Vb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Jb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Qb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$b=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ev=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,av=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ov=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,cv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,mv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,gv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_v=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ev=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Av=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Iv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,kv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,zv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,qv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,$v=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,e1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,t1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,n1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,a1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,r1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,u1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,h1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,m1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const g1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,S1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,w1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,T1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,P1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,C1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,L1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,I1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,k1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,U1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,O1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,B1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,H1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,V1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,j1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,q1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,K1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Y1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ct={alphahash_fragment:bb,alphahash_pars_fragment:vb,alphamap_fragment:xb,alphamap_pars_fragment:_b,alphatest_fragment:Mb,alphatest_pars_fragment:yb,aomap_fragment:Sb,aomap_pars_fragment:wb,batching_pars_vertex:Tb,batching_vertex:Eb,begin_vertex:Ab,beginnormal_vertex:Rb,bsdfs:Pb,iridescence_fragment:Cb,bumpmap_pars_fragment:Lb,clipping_planes_fragment:Db,clipping_planes_pars_fragment:Ib,clipping_planes_pars_vertex:Fb,clipping_planes_vertex:kb,color_fragment:Nb,color_pars_fragment:Ub,color_pars_vertex:Ob,color_vertex:Bb,common:zb,cube_uv_reflection_fragment:Hb,defaultnormal_vertex:Gb,displacementmap_pars_vertex:Vb,displacementmap_vertex:Wb,emissivemap_fragment:jb,emissivemap_pars_fragment:qb,colorspace_fragment:Xb,colorspace_pars_fragment:Kb,envmap_fragment:Yb,envmap_common_pars_fragment:Jb,envmap_pars_fragment:Zb,envmap_pars_vertex:Qb,envmap_physical_pars_fragment:cv,envmap_vertex:$b,fog_vertex:ev,fog_pars_vertex:tv,fog_fragment:nv,fog_pars_fragment:iv,gradientmap_pars_fragment:av,lightmap_pars_fragment:sv,lights_lambert_fragment:rv,lights_lambert_pars_fragment:ov,lights_pars_begin:lv,lights_toon_fragment:uv,lights_toon_pars_fragment:hv,lights_phong_fragment:dv,lights_phong_pars_fragment:fv,lights_physical_fragment:pv,lights_physical_pars_fragment:mv,lights_fragment_begin:gv,lights_fragment_maps:bv,lights_fragment_end:vv,logdepthbuf_fragment:xv,logdepthbuf_pars_fragment:_v,logdepthbuf_pars_vertex:Mv,logdepthbuf_vertex:yv,map_fragment:Sv,map_pars_fragment:wv,map_particle_fragment:Tv,map_particle_pars_fragment:Ev,metalnessmap_fragment:Av,metalnessmap_pars_fragment:Rv,morphinstance_vertex:Pv,morphcolor_vertex:Cv,morphnormal_vertex:Lv,morphtarget_pars_vertex:Dv,morphtarget_vertex:Iv,normal_fragment_begin:Fv,normal_fragment_maps:kv,normal_pars_fragment:Nv,normal_pars_vertex:Uv,normal_vertex:Ov,normalmap_pars_fragment:Bv,clearcoat_normal_fragment_begin:zv,clearcoat_normal_fragment_maps:Hv,clearcoat_pars_fragment:Gv,iridescence_pars_fragment:Vv,opaque_fragment:Wv,packing:jv,premultiplied_alpha_fragment:qv,project_vertex:Xv,dithering_fragment:Kv,dithering_pars_fragment:Yv,roughnessmap_fragment:Jv,roughnessmap_pars_fragment:Zv,shadowmap_pars_fragment:Qv,shadowmap_pars_vertex:$v,shadowmap_vertex:e1,shadowmask_pars_fragment:t1,skinbase_vertex:n1,skinning_pars_vertex:i1,skinning_vertex:a1,skinnormal_vertex:s1,specularmap_fragment:r1,specularmap_pars_fragment:o1,tonemapping_fragment:l1,tonemapping_pars_fragment:c1,transmission_fragment:u1,transmission_pars_fragment:h1,uv_pars_fragment:d1,uv_pars_vertex:f1,uv_vertex:p1,worldpos_vertex:m1,background_vert:g1,background_frag:b1,backgroundCube_vert:v1,backgroundCube_frag:x1,cube_vert:_1,cube_frag:M1,depth_vert:y1,depth_frag:S1,distanceRGBA_vert:w1,distanceRGBA_frag:T1,equirect_vert:E1,equirect_frag:A1,linedashed_vert:R1,linedashed_frag:P1,meshbasic_vert:C1,meshbasic_frag:L1,meshlambert_vert:D1,meshlambert_frag:I1,meshmatcap_vert:F1,meshmatcap_frag:k1,meshnormal_vert:N1,meshnormal_frag:U1,meshphong_vert:O1,meshphong_frag:B1,meshphysical_vert:z1,meshphysical_frag:H1,meshtoon_vert:G1,meshtoon_frag:V1,points_vert:W1,points_frag:j1,shadow_vert:q1,shadow_frag:X1,sprite_vert:K1,sprite_frag:Y1},Ee={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Di={basic:{uniforms:Bn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Bn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Bn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Bn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Bn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Bn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Bn([Ee.points,Ee.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Bn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Bn([Ee.common,Ee.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Bn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Bn([Ee.sprite,Ee.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:Bn([Ee.common,Ee.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:Bn([Ee.lights,Ee.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Di.physical={uniforms:Bn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const fl={r:0,b:0,g:0},ns=new ci,J1=new we;function Z1(i,e,t,n,a,s,r){const o=new Ue(0);let l=s===!0?0:1,c,u,h=null,d=0,f=null;function g(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?t:e).get(M)),M}function b(v){let M=!1;const _=g(v);_===null?p(o,l):_&&_.isColor&&(p(_,1),M=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,M){const _=g(M);_&&(_.isCubeTexture||_.mapping===Bo)?(u===void 0&&(u=new Bt(new Cs(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Ar(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(u)),ns.copy(M.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(J1.makeRotationFromEuler(ns)),u.material.toneMapped=pt.getTransfer(_.colorSpace)!==At,(h!==_||d!==_.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Bt(new ua(2,2),new Wt({name:"BackgroundMaterial",uniforms:Ar(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=pt.getTransfer(_.colorSpace)!==At,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,M){v.getRGB(fl,Qm(i)),n.buffers.color.setClear(fl.r,fl.g,fl.b,M,r)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:b,addToRenderList:m}}function Q1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=d(null);let s=a,r=!1;function o(x,A,D,L,U){let H=!1;const k=h(L,D,A);s!==k&&(s=k,c(s.object)),H=f(x,L,D,U),H&&g(x,L,D,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,_(x,A,D,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function h(x,A,D){const L=D.wireframe===!0;let U=n[x.id];U===void 0&&(U={},n[x.id]=U);let H=U[A.id];H===void 0&&(H={},U[A.id]=H);let k=H[L];return k===void 0&&(k=d(l()),H[L]=k),k}function d(x){const A=[],D=[],L=[];for(let U=0;U<t;U++)A[U]=0,D[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:D,attributeDivisors:L,object:x,attributes:{},index:null}}function f(x,A,D,L){const U=s.attributes,H=A.attributes;let k=0;const z=D.getAttributes();for(const F in z)if(z[F].location>=0){const B=U[F];let V=H[F];if(V===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(V=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(V=x.instanceColor)),B===void 0||B.attribute!==V||V&&B.data!==V.data)return!0;k++}return s.attributesNum!==k||s.index!==L}function g(x,A,D,L){const U={},H=A.attributes;let k=0;const z=D.getAttributes();for(const F in z)if(z[F].location>=0){let B=H[F];B===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(B=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(B=x.instanceColor));const V={};V.attribute=B,B&&B.data&&(V.data=B.data),U[F]=V,k++}s.attributes=U,s.attributesNum=k,s.index=L}function b(){const x=s.newAttributes;for(let A=0,D=x.length;A<D;A++)x[A]=0}function m(x){p(x,0)}function p(x,A){const D=s.newAttributes,L=s.enabledAttributes,U=s.attributeDivisors;D[x]=1,L[x]===0&&(i.enableVertexAttribArray(x),L[x]=1),U[x]!==A&&(i.vertexAttribDivisor(x,A),U[x]=A)}function v(){const x=s.newAttributes,A=s.enabledAttributes;for(let D=0,L=A.length;D<L;D++)A[D]!==x[D]&&(i.disableVertexAttribArray(D),A[D]=0)}function M(x,A,D,L,U,H,k){k===!0?i.vertexAttribIPointer(x,A,D,U,H):i.vertexAttribPointer(x,A,D,L,U,H)}function _(x,A,D,L){b();const U=L.attributes,H=D.getAttributes(),k=A.defaultAttributeValues;for(const z in H){const F=H[z];if(F.location>=0){let j=U[z];if(j===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(j=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(j=x.instanceColor)),j!==void 0){const B=j.normalized,V=j.itemSize,Q=e.get(j);if(Q===void 0)continue;const se=Q.buffer,G=Q.type,Y=Q.bytesPerElement,J=G===i.INT||G===i.UNSIGNED_INT||j.gpuType===Gc;if(j.isInterleavedBufferAttribute){const $=j.data,ne=$.stride,ce=j.offset;if($.isInstancedInterleavedBuffer){for(let Me=0;Me<F.locationSize;Me++)p(F.location+Me,$.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Me=0;Me<F.locationSize;Me++)m(F.location+Me);i.bindBuffer(i.ARRAY_BUFFER,se);for(let Me=0;Me<F.locationSize;Me++)M(F.location+Me,V/F.locationSize,G,B,ne*Y,(ce+V/F.locationSize*Me)*Y,J)}else{if(j.isInstancedBufferAttribute){for(let $=0;$<F.locationSize;$++)p(F.location+$,j.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let $=0;$<F.locationSize;$++)m(F.location+$);i.bindBuffer(i.ARRAY_BUFFER,se);for(let $=0;$<F.locationSize;$++)M(F.location+$,V/F.locationSize,G,B,V*Y,V/F.locationSize*$*Y,J)}}else if(k!==void 0){const B=k[z];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(F.location,B);break;case 3:i.vertexAttrib3fv(F.location,B);break;case 4:i.vertexAttrib4fv(F.location,B);break;default:i.vertexAttrib1fv(F.location,B)}}}}v()}function E(){S();for(const x in n){const A=n[x];for(const D in A){const L=A[D];for(const U in L)u(L[U].object),delete L[U];delete A[D]}delete n[x]}}function w(x){if(n[x.id]===void 0)return;const A=n[x.id];for(const D in A){const L=A[D];for(const U in L)u(L[U].object),delete L[U];delete A[D]}delete n[x.id]}function T(x){for(const A in n){const D=n[A];if(D[x.id]===void 0)continue;const L=D[x.id];for(const U in L)u(L[U].object),delete L[U];delete D[x.id]}}function S(){y(),r=!0,s!==a&&(s=a,c(s.object))}function y(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:S,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function $1(i,e,t){let n;function a(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function r(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let b=0;b<h;b++)g+=u[b]*d[b];t.update(g,n,1)}}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ex(i,e,t,n){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(T){return!(T!==cn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const S=T===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==oi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Kn&&!S)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:E,maxSamples:w}}function tx(i){const e=this;let t=null,n=0,a=!1,s=!1;const r=new ra,o=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||a;return a=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!a||g===null||g.length===0||s&&!m)s?u(null):c();else{const v=s?0:n,M=v*4;let _=p.clippingState||null;l.value=_,_=u(g,d,M,f);for(let E=0;E!==M;++E)_[E]=t[E];p.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){const b=h!==null?h.length:0;let m=null;if(b!==0){if(m=l.value,g!==!0||m===null){const p=f+b*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=f;M!==b;++M,_+=4)r.copy(h[M]).applyMatrix4(v,o),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function nx(i){let e=new WeakMap;function t(r,o){return o===Ql?r.mapping=vs:o===$l&&(r.mapping=xs),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Ql||o===$l)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new e0(l.height);return c.fromEquirectangularTexture(i,r),e.set(r,c),r.addEventListener("dispose",a),t(c.texture,r.mapping)}else return null}}return r}function a(r){const o=r.target;o.removeEventListener("dispose",a);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class Ss extends Jc{constructor(e=-1,t=1,n=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=n-e,r=n+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const mr=4,Rf=[.125,.215,.35,.446,.526,.582],os=20,Ou=new Ss,Pf=new Ue;let Bu=null,zu=0,Hu=0,Gu=!1;const rs=(1+Math.sqrt(5))/2,ar=1/rs,Cf=[new I(-rs,ar,0),new I(rs,ar,0),new I(-ar,0,rs),new I(ar,0,rs),new I(0,rs,-ar),new I(0,rs,ar),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Sh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,a=100){Bu=this._renderer.getRenderTarget(),zu=this._renderer.getActiveCubeFace(),Hu=this._renderer.getActiveMipmapLevel(),Gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,a,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=If(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bu,zu,Hu),this._renderer.xr.enabled=Gu,e.scissorTest=!1,pl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vs||e.mapping===xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bu=this._renderer.getRenderTarget(),zu=this._renderer.getActiveCubeFace(),Hu=this._renderer.getActiveMipmapLevel(),Gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wt,minFilter:wt,generateMipmaps:!1,type:Dn,format:cn,colorSpace:Sn,depthBuffer:!1},a=Lf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lf(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ix(s)),this._blurMaterial=ax(s,e,t)}return a}_compileMaterial(e){const t=new Bt(this._lodPlanes[0],e);this._renderer.compile(t,Ou)}_sceneToCubeUV(e,t,n,a){const o=new Pn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Pf),u.toneMapping=fa,u.autoClear=!1;const f=new Fi({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new Bt(new Cs,f);let b=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,b=!0):(f.color.copy(Pf),b=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):v===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const M=this._cubeSize;pl(a,v*M,p>2?M:0,M,M),u.setRenderTarget(a),b&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,a=e.mapping===vs||e.mapping===xs;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=If()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Df());const s=a?this._cubemapMaterial:this._equirectMaterial,r=new Bt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;pl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,Ou)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let s=1;s<a;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Cf[(a-s-1)%Cf.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,a,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,a,"latitudinal",s),this._halfBlur(r,e,n,n,a,"longitudinal",s)}_halfBlur(e,t,n,a,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Bt(this._lodPlanes[a],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*os-1),b=s/g,m=isFinite(s)?1+Math.floor(u*b):os;m>os&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${os}`);const p=[];let v=0;for(let T=0;T<os;++T){const S=T/b,y=Math.exp(-S*S/2);p.push(y),T===0?v+=y:T<m&&(v+=2*y)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const _=this._sizeLods[a],E=3*_*(a>M-mr?a-M+mr:0),w=4*(this._cubeSize-_);pl(t,E,w,3*_,2*_),l.setRenderTarget(t),l.render(h,Ou)}}function ix(i){const e=[],t=[],n=[];let a=i;const s=i-mr+1+Rf.length;for(let r=0;r<s;r++){const o=Math.pow(2,a);t.push(o);let l=1/o;r>i-mr?l=Rf[r-i+mr-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,b=3,m=2,p=1,v=new Float32Array(b*g*f),M=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let w=0;w<f;w++){const T=w%3*2/3-1,S=w>2?0:-1,y=[T,S,0,T+2/3,S,0,T+2/3,S+1,0,T,S,0,T+2/3,S+1,0,T,S+1,0];v.set(y,b*g*w),M.set(d,m*g*w);const x=[w,w,w,w,w,w];_.set(x,p*g*w)}const E=new It;E.setAttribute("position",new Dt(v,b)),E.setAttribute("uv",new Dt(M,m)),E.setAttribute("faceIndex",new Dt(_,p)),e.push(E),a>mr&&a--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Lf(i,e,t){const n=new $t(i,e,t);return n.texture.mapping=Bo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pl(i,e,t,n,a){i.viewport.set(e,t,n,a),i.scissor.set(e,t,n,a)}function ax(i,e,t){const n=new Float32Array(os),a=new I(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:bd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Df(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function If(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function bd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function sx(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ql||l===$l,u=l===vs||l===xs;if(c||u){let h=e.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Sh(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&a(f)?(t===null&&(t=new Sh(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function a(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function rx(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let a;switch(n){case"WEBGL_depth_texture":a=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=i.getExtension(n)}return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const a=t(n);return a===null&&ho("THREE.WebGLRenderer: "+n+" extension not supported."),a}}}function ox(i,e,t,n){const a={},s=new WeakMap;function r(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const b=d.morphAttributes[g];for(let m=0,p=b.length;m<p;m++)e.remove(b[m])}d.removeEventListener("dispose",r),delete a[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return a[d.id]===!0||(d.addEventListener("dispose",r),a[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const g in d)e.update(d[g],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const b=f[g];for(let m=0,p=b.length;m<p;m++)e.update(b[m],i.ARRAY_BUFFER)}}function c(h){const d=[],f=h.index,g=h.attributes.position;let b=0;if(f!==null){const v=f.array;b=f.version;for(let M=0,_=v.length;M<_;M+=3){const E=v[M+0],w=v[M+1],T=v[M+2];d.push(E,w,w,T,T,E)}}else if(g!==void 0){const v=g.array;b=g.version;for(let M=0,_=v.length/3-1;M<_;M+=3){const E=M+0,w=M+1,T=M+2;d.push(E,w,w,T,T,E)}}else return;const m=new(Xm(d)?md:pd)(d,1);m.version=b;const p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function lx(i,e,t){let n;function a(d){n=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*r),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,d*r,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,b){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],b[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,b,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*b[v];t.update(p,n,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function cx(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function ux(i,e,t){const n=new WeakMap,a=new Mt;function s(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let x=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var f=x;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),b===!0&&(_=2),m===!0&&(_=3);let E=o.attributes.position.count*_,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const T=new Float32Array(E*w*4*h),S=new fd(T,E,w,h);S.type=Kn,S.needsUpdate=!0;const y=_*4;for(let A=0;A<h;A++){const D=p[A],L=v[A],U=M[A],H=E*w*4*A;for(let k=0;k<D.count;k++){const z=k*y;g===!0&&(a.fromBufferAttribute(D,k),T[H+z+0]=a.x,T[H+z+1]=a.y,T[H+z+2]=a.z,T[H+z+3]=0),b===!0&&(a.fromBufferAttribute(L,k),T[H+z+4]=a.x,T[H+z+5]=a.y,T[H+z+6]=a.z,T[H+z+7]=0),m===!0&&(a.fromBufferAttribute(U,k),T[H+z+8]=a.x,T[H+z+9]=a.y,T[H+z+10]=a.z,T[H+z+11]=U.itemSize===4?a.w:1)}}d={count:h,texture:S,size:new _e(E,w)},n.set(o,d),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const b=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",b),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function hx(i,e,t,n){let a=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(a.get(h)!==c&&(e.update(h),a.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;a.get(d)!==c&&(d.update(),a.set(d,c))}return h}function r(){a=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:r}}class Ro extends un{constructor(e,t,n,a,s,r,o,l,c,u=hs){if(u!==hs&&u!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===hs&&(n=Ki),n===void 0&&u===Ms&&(n=_s),super(null,a,s,r,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ut,this.minFilter=l!==void 0?l:Ut,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const n0=new un,Ff=new Ro(1,1),i0=new fd,a0=new Kc,s0=new gd,kf=[],Nf=[],Uf=new Float32Array(16),Of=new Float32Array(9),Bf=new Float32Array(4);function Ur(i,e,t){const n=i[0];if(n<=0||n>0)return i;const a=e*t;let s=kf[a];if(s===void 0&&(s=new Float32Array(a),kf[a]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(s,o)}return s}function mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Qc(i,e){let t=Nf[e];t===void 0&&(t=new Int32Array(e),Nf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2fv(this.addr,e),gn(t,e)}}function px(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;i.uniform3fv(this.addr,e),gn(t,e)}}function mx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4fv(this.addr,e),gn(t,e)}}function gx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Bf.set(n),i.uniformMatrix2fv(this.addr,!1,Bf),gn(t,n)}}function bx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Of.set(n),i.uniformMatrix3fv(this.addr,!1,Of),gn(t,n)}}function vx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Uf.set(n),i.uniformMatrix4fv(this.addr,!1,Uf),gn(t,n)}}function xx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _x(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2iv(this.addr,e),gn(t,e)}}function Mx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3iv(this.addr,e),gn(t,e)}}function yx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4iv(this.addr,e),gn(t,e)}}function Sx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2uiv(this.addr,e),gn(t,e)}}function Tx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3uiv(this.addr,e),gn(t,e)}}function Ex(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4uiv(this.addr,e),gn(t,e)}}function Ax(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_2D_SHADOW?(Ff.compareFunction=ud,s=Ff):s=n0,t.setTexture2D(e||s,a)}function Rx(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||a0,a)}function Px(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTextureCube(e||s0,a)}function Cx(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||i0,a)}function Lx(i){switch(i){case 5126:return dx;case 35664:return fx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return bx;case 35676:return vx;case 5124:case 35670:return xx;case 35667:case 35671:return _x;case 35668:case 35672:return Mx;case 35669:case 35673:return yx;case 5125:return Sx;case 36294:return wx;case 36295:return Tx;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Cx}}function Dx(i,e){i.uniform1fv(this.addr,e)}function Ix(i,e){const t=Ur(e,this.size,2);i.uniform2fv(this.addr,t)}function Fx(i,e){const t=Ur(e,this.size,3);i.uniform3fv(this.addr,t)}function kx(i,e){const t=Ur(e,this.size,4);i.uniform4fv(this.addr,t)}function Nx(i,e){const t=Ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ux(i,e){const t=Ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ox(i,e){const t=Ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bx(i,e){i.uniform1iv(this.addr,e)}function zx(i,e){i.uniform2iv(this.addr,e)}function Hx(i,e){i.uniform3iv(this.addr,e)}function Gx(i,e){i.uniform4iv(this.addr,e)}function Vx(i,e){i.uniform1uiv(this.addr,e)}function Wx(i,e){i.uniform2uiv(this.addr,e)}function jx(i,e){i.uniform3uiv(this.addr,e)}function qx(i,e){i.uniform4uiv(this.addr,e)}function Xx(i,e,t){const n=this.cache,a=e.length,s=Qc(t,a);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let r=0;r!==a;++r)t.setTexture2D(e[r]||n0,s[r])}function Kx(i,e,t){const n=this.cache,a=e.length,s=Qc(t,a);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||a0,s[r])}function Yx(i,e,t){const n=this.cache,a=e.length,s=Qc(t,a);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let r=0;r!==a;++r)t.setTextureCube(e[r]||s0,s[r])}function Jx(i,e,t){const n=this.cache,a=e.length,s=Qc(t,a);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||i0,s[r])}function Zx(i){switch(i){case 5126:return Dx;case 35664:return Ix;case 35665:return Fx;case 35666:return kx;case 35674:return Nx;case 35675:return Ux;case 35676:return Ox;case 5124:case 35670:return Bx;case 35667:case 35671:return zx;case 35668:case 35672:return Hx;case 35669:case 35673:return Gx;case 5125:return Vx;case 36294:return Wx;case 36295:return jx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return Jx}}class Qx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lx(t.type)}}class $x{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zx(t.type)}}class e_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(e,t[o.id],n)}}}const Vu=/(\w+)(\])?(\[|\.)?/g;function zf(i,e){i.seq.push(e),i.map[e.id]=e}function t_(i,e,t){const n=i.name,a=n.length;for(Vu.lastIndex=0;;){const s=Vu.exec(n),r=Vu.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){zf(t,c===void 0?new Qx(o,i,e):new $x(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new e_(o),zf(t,h)),t=h}}}class Ol{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const s=e.getActiveUniform(t,a),r=e.getUniformLocation(t,s.name);t_(s,r,this)}}setValue(e,t,n,a){const s=this.map[t];s!==void 0&&s.setValue(e,n,a)}setOptional(e,t,n){const a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let s=0,r=t.length;s!==r;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){const n=[];for(let a=0,s=e.length;a!==s;++a){const r=e[a];r.id in t&&n.push(r)}return n}}function Hf(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const n_=37297;let i_=0;function a_(i,e){const t=i.split(`
`),n=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const Gf=new lt;function s_(i){pt._getMatrix(Gf,pt.workingColorSpace,i);const e=`mat3( ${Gf.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case zo:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=i.getShaderInfoLog(e).trim();if(n&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const r=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+a_(i.getShaderSource(e),r)}else return a}function r_(i,e){const t=s_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function o_(i,e){let t;switch(e){case jh:t="Linear";break;case qh:t="Reinhard";break;case Xh:t="Cineon";break;case Hc:t="ACESFilmic";break;case Kh:t="AgX";break;case Yh:t="Neutral";break;case Fm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ml=new I;function l_(){pt.getLuminanceCoefficients(ml);const i=ml.x.toFixed(4),e=ml.y.toFixed(4),t=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function u_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function h_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){const s=i.getActiveAttrib(e,a),r=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function fo(i){return i!==""}function Wf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const d_=/^[ \t]*#include +<([\w\d./]+)>/gm;function wh(i){return i.replace(d_,p_)}const f_=new Map;function p_(i,e){let t=ct[e];if(t===void 0){const n=f_.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return wh(t)}const m_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qf(i){return i.replace(m_,g_)}function g_(i,e,t,n){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Xf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function b_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===gm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gi&&(e="SHADOWMAP_TYPE_VSM"),e}function v_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vs:case xs:e="ENVMAP_TYPE_CUBE";break;case Bo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function x_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xs:e="ENVMAP_MODE_REFRACTION";break}return e}function __(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wh:e="ENVMAP_BLENDING_MULTIPLY";break;case Dm:e="ENVMAP_BLENDING_MIX";break;case Im:e="ENVMAP_BLENDING_ADD";break}return e}function M_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function y_(i,e,t,n){const a=i.getContext(),s=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=b_(t),c=v_(t),u=x_(t),h=__(t),d=M_(t),f=c_(t),g=u_(s),b=a.createProgram();let m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fo).join(`
`),p.length>0&&(p+=`
`)):(m=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),p=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fa?"#define TONE_MAPPING":"",t.toneMapping!==fa?ct.tonemapping_pars_fragment:"",t.toneMapping!==fa?o_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,r_("linearToOutputTexel",t.outputColorSpace),l_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fo).join(`
`)),r=wh(r),r=Wf(r,t),r=jf(r,t),o=wh(o),o=Wf(o,t),o=jf(o,t),r=qf(r),o=qf(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=v+m+r,_=v+p+o,E=Hf(a,a.VERTEX_SHADER,M),w=Hf(a,a.FRAGMENT_SHADER,_);a.attachShader(b,E),a.attachShader(b,w),t.index0AttributeName!==void 0?a.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(b,0,"position"),a.linkProgram(b);function T(A){if(i.debug.checkShaderErrors){const D=a.getProgramInfoLog(b).trim(),L=a.getShaderInfoLog(E).trim(),U=a.getShaderInfoLog(w).trim();let H=!0,k=!0;if(a.getProgramParameter(b,a.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,b,E,w);else{const z=Vf(a,E,"vertex"),F=Vf(a,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(b,a.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+z+`
`+F)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(L===""||U==="")&&(k=!1);k&&(A.diagnostics={runnable:H,programLog:D,vertexShader:{log:L,prefix:m},fragmentShader:{log:U,prefix:p}})}a.deleteShader(E),a.deleteShader(w),S=new Ol(a,b),y=h_(a,b)}let S;this.getUniforms=function(){return S===void 0&&T(this),S};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=a.getProgramParameter(b,n_)),x},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i_++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=E,this.fragmentShader=w,this}let S_=0;class w_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,a=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new T_(e),t.set(e,n)),n}}class T_{constructor(e){this.id=S_++,this.code=e,this.usedTimes=0}}function E_(i,e,t,n,a,s,r){const o=new Yc,l=new w_,c=new Set,u=[],h=a.logarithmicDepthBuffer,d=a.vertexTextures;let f=a.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,x,A,D,L){const U=D.fog,H=L.geometry,k=y.isMeshStandardMaterial?D.environment:null,z=(y.isMeshStandardMaterial?t:e).get(y.envMap||k),F=z&&z.mapping===Bo?z.image.height:null,j=g[y.type];y.precision!==null&&(f=a.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const B=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,V=B!==void 0?B.length:0;let Q=0;H.morphAttributes.position!==void 0&&(Q=1),H.morphAttributes.normal!==void 0&&(Q=2),H.morphAttributes.color!==void 0&&(Q=3);let se,G,Y,J;if(j){const St=Di[j];se=St.vertexShader,G=St.fragmentShader}else se=y.vertexShader,G=y.fragmentShader,l.update(y),Y=l.getVertexShaderID(y),J=l.getFragmentShaderID(y);const $=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),ce=L.isInstancedMesh===!0,Me=L.isBatchedMesh===!0,Ne=!!y.map,Oe=!!y.matcap,st=!!z,W=!!y.aoMap,Yt=!!y.lightMap,rt=!!y.bumpMap,et=!!y.normalMap,We=!!y.displacementMap,ht=!!y.emissiveMap,Ke=!!y.metalnessMap,N=!!y.roughnessMap,R=y.anisotropy>0,Z=y.clearcoat>0,ue=y.dispersion>0,fe=y.iridescence>0,le=y.sheen>0,Be=y.transmission>0,Pe=R&&!!y.anisotropyMap,Le=Z&&!!y.clearcoatMap,mt=Z&&!!y.clearcoatNormalMap,ge=Z&&!!y.clearcoatRoughnessMap,Te=fe&&!!y.iridescenceMap,Qe=fe&&!!y.iridescenceThicknessMap,Ye=le&&!!y.sheenColorMap,Fe=le&&!!y.sheenRoughnessMap,dt=!!y.specularMap,Ze=!!y.specularColorMap,Ct=!!y.specularIntensityMap,q=Be&&!!y.transmissionMap,Ae=Be&&!!y.thicknessMap,re=!!y.gradientMap,he=!!y.alphaMap,De=y.alphaTest>0,Ce=!!y.alphaHash,tt=!!y.extensions;let Ot=fa;y.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ot=i.toneMapping);const nn={shaderID:j,shaderType:y.type,shaderName:y.name,vertexShader:se,fragmentShader:G,defines:y.defines,customVertexShaderID:Y,customFragmentShaderID:J,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Me,batchingColor:Me&&L._colorsTexture!==null,instancing:ce,instancingColor:ce&&L.instanceColor!==null,instancingMorph:ce&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Sn,alphaToCoverage:!!y.alphaToCoverage,map:Ne,matcap:Oe,envMap:st,envMapMode:st&&z.mapping,envMapCubeUVHeight:F,aoMap:W,lightMap:Yt,bumpMap:rt,normalMap:et,displacementMap:d&&We,emissiveMap:ht,normalMapObjectSpace:et&&y.normalMapType===Bm,normalMapTangentSpace:et&&y.normalMapType===cd,metalnessMap:Ke,roughnessMap:N,anisotropy:R,anisotropyMap:Pe,clearcoat:Z,clearcoatMap:Le,clearcoatNormalMap:mt,clearcoatRoughnessMap:ge,dispersion:ue,iridescence:fe,iridescenceMap:Te,iridescenceThicknessMap:Qe,sheen:le,sheenColorMap:Ye,sheenRoughnessMap:Fe,specularMap:dt,specularColorMap:Ze,specularIntensityMap:Ct,transmission:Be,transmissionMap:q,thicknessMap:Ae,gradientMap:re,opaque:y.transparent===!1&&y.blending===Ua&&y.alphaToCoverage===!1,alphaMap:he,alphaTest:De,alphaHash:Ce,combine:y.combine,mapUv:Ne&&b(y.map.channel),aoMapUv:W&&b(y.aoMap.channel),lightMapUv:Yt&&b(y.lightMap.channel),bumpMapUv:rt&&b(y.bumpMap.channel),normalMapUv:et&&b(y.normalMap.channel),displacementMapUv:We&&b(y.displacementMap.channel),emissiveMapUv:ht&&b(y.emissiveMap.channel),metalnessMapUv:Ke&&b(y.metalnessMap.channel),roughnessMapUv:N&&b(y.roughnessMap.channel),anisotropyMapUv:Pe&&b(y.anisotropyMap.channel),clearcoatMapUv:Le&&b(y.clearcoatMap.channel),clearcoatNormalMapUv:mt&&b(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&b(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&b(y.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&b(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&b(y.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&b(y.sheenRoughnessMap.channel),specularMapUv:dt&&b(y.specularMap.channel),specularColorMapUv:Ze&&b(y.specularColorMap.channel),specularIntensityMapUv:Ct&&b(y.specularIntensityMap.channel),transmissionMapUv:q&&b(y.transmissionMap.channel),thicknessMapUv:Ae&&b(y.thicknessMap.channel),alphaMapUv:he&&b(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(et||R),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!H.attributes.uv&&(Ne||he),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ne,skinning:L.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Q,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Ne&&y.map.isVideoTexture===!0&&pt.getTransfer(y.map.colorSpace)===At,decodeVideoTextureEmissive:ht&&y.emissiveMap.isVideoTexture===!0&&pt.getTransfer(y.emissiveMap.colorSpace)===At,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Cn,flipSided:y.side===yn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:tt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&y.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return nn.vertexUv1s=c.has(1),nn.vertexUv2s=c.has(2),nn.vertexUv3s=c.has(3),c.clear(),nn}function p(y){const x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(const A in y.defines)x.push(A),x.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(v(x,y),M(x,y),x.push(i.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function v(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function M(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)}function _(y){const x=g[y.type];let A;if(x){const D=Di[x];A=ys.clone(D.uniforms)}else A=y.uniforms;return A}function E(y,x){let A;for(let D=0,L=u.length;D<L;D++){const U=u[D];if(U.cacheKey===x){A=U,++A.usedTimes;break}}return A===void 0&&(A=new y_(i,x,y,s),u.push(A)),A}function w(y){if(--y.usedTimes===0){const x=u.indexOf(y);u[x]=u[u.length-1],u.pop(),y.destroy()}}function T(y){l.remove(y)}function S(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:w,releaseShaderCache:T,programs:u,dispose:S}}function A_(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function a(r,o,l){i.get(r)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:s}}function R_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Kf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yf(){const i=[];let e=0;const t=[],n=[],a=[];function s(){e=0,t.length=0,n.length=0,a.length=0}function r(h,d,f,g,b,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:b,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=b,p.group=m),e++,p}function o(h,d,f,g,b,m){const p=r(h,d,f,g,b,m);f.transmission>0?n.push(p):f.transparent===!0?a.push(p):t.push(p)}function l(h,d,f,g,b,m){const p=r(h,d,f,g,b,m);f.transmission>0?n.unshift(p):f.transparent===!0?a.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||R_),n.length>1&&n.sort(d||Kf),a.length>1&&a.sort(d||Kf)}function u(){for(let h=e,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:a,init:s,push:o,unshift:l,finish:u,sort:c}}function P_(){let i=new WeakMap;function e(n,a){const s=i.get(n);let r;return s===void 0?(r=new Yf,i.set(n,[r])):a>=s.length?(r=new Yf,s.push(r)):r=s[a],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function C_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ue};break;case"SpotLight":t={position:new I,direction:new I,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function L_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let D_=0;function I_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function F_(i){const e=new C_,t=L_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const a=new I,s=new we,r=new we;function o(c){let u=0,h=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,b=0,m=0,p=0,v=0,M=0,_=0,E=0,w=0,T=0;c.sort(I_);for(let y=0,x=c.length;y<x;y++){const A=c[y],D=A.color,L=A.intensity,U=A.distance,H=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=D.r*L,h+=D.g*L,d+=D.b*L;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],L);T++}else if(A.isDirectionalLight){const k=e.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const z=A.shadow,F=t.get(A);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=A.shadow.matrix,v++}n.directional[f]=k,f++}else if(A.isSpotLight){const k=e.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(D).multiplyScalar(L),k.distance=U,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[b]=k;const z=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,z.updateMatrices(A),A.castShadow&&w++),n.spotLightMatrix[b]=z.matrix,A.castShadow){const F=t.get(A);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,n.spotShadow[b]=F,n.spotShadowMap[b]=H,_++}b++}else if(A.isRectAreaLight){const k=e.get(A);k.color.copy(D).multiplyScalar(L),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=k,m++}else if(A.isPointLight){const k=e.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){const z=A.shadow,F=t.get(A);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,F.shadowCameraNear=z.camera.near,F.shadowCameraFar=z.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=A.shadow.matrix,M++}n.point[g]=k,g++}else if(A.isHemisphereLight){const k=e.get(A);k.skyColor.copy(A.color).multiplyScalar(L),k.groundColor.copy(A.groundColor).multiplyScalar(L),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const S=n.hash;(S.directionalLength!==f||S.pointLength!==g||S.spotLength!==b||S.rectAreaLength!==m||S.hemiLength!==p||S.numDirectionalShadows!==v||S.numPointShadows!==M||S.numSpotShadows!==_||S.numSpotMaps!==E||S.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,S.directionalLength=f,S.pointLength=g,S.spotLength=b,S.rectAreaLength=m,S.hemiLength=p,S.numDirectionalShadows=v,S.numPointShadows=M,S.numSpotShadows=_,S.numSpotMaps=E,S.numLightProbes=T,n.version=D_++)}function l(c,u){let h=0,d=0,f=0,g=0,b=0;const m=u.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const M=c[p];if(M.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(m),h++}else if(M.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),r.identity(),s.copy(M.matrixWorld),s.premultiply(m),r.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const _=n.hemi[b];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),b++}}}return{setup:o,setupView:l,state:n}}function Jf(i){const e=new F_(i),t=[],n=[];function a(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function r(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function k_(i){let e=new WeakMap;function t(a,s=0){const r=e.get(a);let o;return r===void 0?(o=new Jf(i),e.set(a,[o])):s>=r.length?(o=new Jf(i),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class vd extends xi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Om,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class r0 extends xi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const N_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function O_(i,e,t){let n=new Zc;const a=new _e,s=new _e,r=new Mt,o=new vd({depthPacking:ld}),l=new r0,c={},u=t.maxTextureSize,h={[Mi]:yn,[yn]:Mi,[Cn]:Cn},d=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:N_,fragmentShader:U_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new It;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Bt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vh;let p=this.type;this.render=function(w,T,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const y=i.getRenderTarget(),x=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Yn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const L=p!==Gi&&this.type===Gi,U=p===Gi&&this.type!==Gi;for(let H=0,k=w.length;H<k;H++){const z=w[H],F=z.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;a.copy(F.mapSize);const j=F.getFrameExtents();if(a.multiply(j),s.copy(F.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(s.x=Math.floor(u/j.x),a.x=s.x*j.x,F.mapSize.x=s.x),a.y>u&&(s.y=Math.floor(u/j.y),a.y=s.y*j.y,F.mapSize.y=s.y)),F.map===null||L===!0||U===!0){const V=this.type!==Gi?{minFilter:Ut,magFilter:Ut}:{};F.map!==null&&F.map.dispose(),F.map=new $t(a.x,a.y,V),F.map.texture.name=z.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const B=F.getViewportCount();for(let V=0;V<B;V++){const Q=F.getViewport(V);r.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),D.viewport(r),F.updateMatrices(z,V),n=F.getFrustum(),_(T,S,F.camera,z,this.type)}F.isPointLightShadow!==!0&&this.type===Gi&&v(F,S),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,x,A)};function v(w,T){const S=e.update(b);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new $t(a.x,a.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,S,d,b,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,S,f,b,null)}function M(w,T,S,y){let x=null;const A=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)x=A;else if(x=S.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const D=x.uuid,L=T.uuid;let U=c[D];U===void 0&&(U={},c[D]=U);let H=U[L];H===void 0&&(H=x.clone(),U[L]=H,T.addEventListener("dispose",E)),x=H}if(x.visible=T.visible,x.wireframe=T.wireframe,y===Gi?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:h[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,S.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const D=i.properties.get(x);D.light=S}return x}function _(w,T,S,y,x){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===Gi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const L=e.update(w),U=w.material;if(Array.isArray(U)){const H=L.groups;for(let k=0,z=H.length;k<z;k++){const F=H[k],j=U[F.materialIndex];if(j&&j.visible){const B=M(w,j,y,x);w.onBeforeShadow(i,w,T,S,L,B,F),i.renderBufferDirect(S,null,L,B,w,F),w.onAfterShadow(i,w,T,S,L,B,F)}}}else if(U.visible){const H=M(w,U,y,x);w.onBeforeShadow(i,w,T,S,L,H,null),i.renderBufferDirect(S,null,L,H,w,null),w.onAfterShadow(i,w,T,S,L,H,null)}}const D=w.children;for(let L=0,U=D.length;L<U;L++)_(D[L],T,S,y,x)}function E(w){w.target.removeEventListener("dispose",E);for(const S in c){const y=c[S],x=w.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}const B_={[jl]:ql,[Xl]:Jl,[Kl]:Zl,[bs]:Yl,[ql]:jl,[Jl]:Xl,[Zl]:Kl,[Yl]:bs};function z_(i,e){function t(){let q=!1;const Ae=new Mt;let re=null;const he=new Mt(0,0,0,0);return{setMask:function(De){re!==De&&!q&&(i.colorMask(De,De,De,De),re=De)},setLocked:function(De){q=De},setClear:function(De,Ce,tt,Ot,nn){nn===!0&&(De*=Ot,Ce*=Ot,tt*=Ot),Ae.set(De,Ce,tt,Ot),he.equals(Ae)===!1&&(i.clearColor(De,Ce,tt,Ot),he.copy(Ae))},reset:function(){q=!1,re=null,he.set(-1,0,0,0)}}}function n(){let q=!1,Ae=!1,re=null,he=null,De=null;return{setReversed:function(Ce){if(Ae!==Ce){const tt=e.get("EXT_clip_control");Ae?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT);const Ot=De;De=null,this.setClear(Ot)}Ae=Ce},getReversed:function(){return Ae},setTest:function(Ce){Ce?$(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(Ce){re!==Ce&&!q&&(i.depthMask(Ce),re=Ce)},setFunc:function(Ce){if(Ae&&(Ce=B_[Ce]),he!==Ce){switch(Ce){case jl:i.depthFunc(i.NEVER);break;case ql:i.depthFunc(i.ALWAYS);break;case Xl:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Kl:i.depthFunc(i.EQUAL);break;case Yl:i.depthFunc(i.GEQUAL);break;case Jl:i.depthFunc(i.GREATER);break;case Zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Ce}},setLocked:function(Ce){q=Ce},setClear:function(Ce){De!==Ce&&(Ae&&(Ce=1-Ce),i.clearDepth(Ce),De=Ce)},reset:function(){q=!1,re=null,he=null,De=null,Ae=!1}}}function a(){let q=!1,Ae=null,re=null,he=null,De=null,Ce=null,tt=null,Ot=null,nn=null;return{setTest:function(St){q||(St?$(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(St){Ae!==St&&!q&&(i.stencilMask(St),Ae=St)},setFunc:function(St,Vn,hi){(re!==St||he!==Vn||De!==hi)&&(i.stencilFunc(St,Vn,hi),re=St,he=Vn,De=hi)},setOp:function(St,Vn,hi){(Ce!==St||tt!==Vn||Ot!==hi)&&(i.stencilOp(St,Vn,hi),Ce=St,tt=Vn,Ot=hi)},setLocked:function(St){q=St},setClear:function(St){nn!==St&&(i.clearStencil(St),nn=St)},reset:function(){q=!1,Ae=null,re=null,he=null,De=null,Ce=null,tt=null,Ot=null,nn=null}}}const s=new t,r=new n,o=new a,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,b=!1,m=null,p=null,v=null,M=null,_=null,E=null,w=null,T=new Ue(0,0,0),S=0,y=!1,x=null,A=null,D=null,L=null,U=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,z=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(F)[1]),k=z>=1):F.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),k=z>=2);let j=null,B={};const V=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),se=new Mt().fromArray(V),G=new Mt().fromArray(Q);function Y(q,Ae,re,he){const De=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(q,Ce),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<re;tt++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Ae,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(Ae+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return Ce}const J={};J[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),$(i.DEPTH_TEST),r.setFunc(bs),rt(!1),et(fh),$(i.CULL_FACE),W(Yn);function $(q){u[q]!==!0&&(i.enable(q),u[q]=!0)}function ne(q){u[q]!==!1&&(i.disable(q),u[q]=!1)}function ce(q,Ae){return h[q]!==Ae?(i.bindFramebuffer(q,Ae),h[q]=Ae,q===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ae),q===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ae),!0):!1}function Me(q,Ae){let re=f,he=!1;if(q){re=d.get(Ae),re===void 0&&(re=[],d.set(Ae,re));const De=q.textures;if(re.length!==De.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,tt=De.length;Ce<tt;Ce++)re[Ce]=i.COLOR_ATTACHMENT0+Ce;re.length=De.length,he=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,he=!0);he&&i.drawBuffers(re)}function Ne(q){return g!==q?(i.useProgram(q),g=q,!0):!1}const Oe={[Da]:i.FUNC_ADD,[bm]:i.FUNC_SUBTRACT,[vm]:i.FUNC_REVERSE_SUBTRACT};Oe[xm]=i.MIN,Oe[_m]=i.MAX;const st={[Gl]:i.ZERO,[Vl]:i.ONE,[Mm]:i.SRC_COLOR,[Wl]:i.SRC_ALPHA,[Am]:i.SRC_ALPHA_SATURATE,[Tm]:i.DST_COLOR,[Sm]:i.DST_ALPHA,[ym]:i.ONE_MINUS_SRC_COLOR,[Fa]:i.ONE_MINUS_SRC_ALPHA,[Em]:i.ONE_MINUS_DST_COLOR,[wm]:i.ONE_MINUS_DST_ALPHA,[Rm]:i.CONSTANT_COLOR,[Pm]:i.ONE_MINUS_CONSTANT_COLOR,[Cm]:i.CONSTANT_ALPHA,[Lm]:i.ONE_MINUS_CONSTANT_ALPHA};function W(q,Ae,re,he,De,Ce,tt,Ot,nn,St){if(q===Yn){b===!0&&(ne(i.BLEND),b=!1);return}if(b===!1&&($(i.BLEND),b=!0),q!==Hl){if(q!==m||St!==y){if((p!==Da||_!==Da)&&(i.blendEquation(i.FUNC_ADD),p=Da,_=Da),St)switch(q){case Ua:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ri:i.blendFunc(i.ONE,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Ua:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ri:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}v=null,M=null,E=null,w=null,T.set(0,0,0),S=0,m=q,y=St}return}De=De||Ae,Ce=Ce||re,tt=tt||he,(Ae!==p||De!==_)&&(i.blendEquationSeparate(Oe[Ae],Oe[De]),p=Ae,_=De),(re!==v||he!==M||Ce!==E||tt!==w)&&(i.blendFuncSeparate(st[re],st[he],st[Ce],st[tt]),v=re,M=he,E=Ce,w=tt),(Ot.equals(T)===!1||nn!==S)&&(i.blendColor(Ot.r,Ot.g,Ot.b,nn),T.copy(Ot),S=nn),m=q,y=!1}function Yt(q,Ae){q.side===Cn?ne(i.CULL_FACE):$(i.CULL_FACE);let re=q.side===yn;Ae&&(re=!re),rt(re),q.blending===Ua&&q.transparent===!1?W(Yn):W(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),r.setFunc(q.depthFunc),r.setTest(q.depthTest),r.setMask(q.depthWrite),s.setMask(q.colorWrite);const he=q.stencilWrite;o.setTest(he),he&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),ht(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(q){x!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),x=q)}function et(q){q!==pm?($(i.CULL_FACE),q!==A&&(q===fh?i.cullFace(i.BACK):q===mm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),A=q}function We(q){q!==D&&(k&&i.lineWidth(q),D=q)}function ht(q,Ae,re){q?($(i.POLYGON_OFFSET_FILL),(L!==Ae||U!==re)&&(i.polygonOffset(Ae,re),L=Ae,U=re)):ne(i.POLYGON_OFFSET_FILL)}function Ke(q){q?$(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function N(q){q===void 0&&(q=i.TEXTURE0+H-1),j!==q&&(i.activeTexture(q),j=q)}function R(q,Ae,re){re===void 0&&(j===null?re=i.TEXTURE0+H-1:re=j);let he=B[re];he===void 0&&(he={type:void 0,texture:void 0},B[re]=he),(he.type!==q||he.texture!==Ae)&&(j!==re&&(i.activeTexture(re),j=re),i.bindTexture(q,Ae||J[q]),he.type=q,he.texture=Ae)}function Z(){const q=B[j];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function ue(){try{i.compressedTexImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function fe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function le(){try{i.texSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Be(){try{i.texSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Le(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function mt(){try{i.texStorage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ge(){try{i.texStorage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Te(){try{i.texImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Qe(){try{i.texImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ye(q){se.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),se.copy(q))}function Fe(q){G.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),G.copy(q))}function dt(q,Ae){let re=c.get(Ae);re===void 0&&(re=new WeakMap,c.set(Ae,re));let he=re.get(q);he===void 0&&(he=i.getUniformBlockIndex(Ae,q.name),re.set(q,he))}function Ze(q,Ae){const he=c.get(Ae).get(q);l.get(Ae)!==he&&(i.uniformBlockBinding(Ae,he,q.__bindingPointIndex),l.set(Ae,he))}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},j=null,B={},h={},d=new WeakMap,f=[],g=null,b=!1,m=null,p=null,v=null,M=null,_=null,E=null,w=null,T=new Ue(0,0,0),S=0,y=!1,x=null,A=null,D=null,L=null,U=null,se.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:$,disable:ne,bindFramebuffer:ce,drawBuffers:Me,useProgram:Ne,setBlending:W,setMaterial:Yt,setFlipSided:rt,setCullFace:et,setLineWidth:We,setPolygonOffset:ht,setScissorTest:Ke,activeTexture:N,bindTexture:R,unbindTexture:Z,compressedTexImage2D:ue,compressedTexImage3D:fe,texImage2D:Te,texImage3D:Qe,updateUBOMapping:dt,uniformBlockBinding:Ze,texStorage2D:mt,texStorage3D:ge,texSubImage2D:le,texSubImage3D:Be,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Le,scissor:Ye,viewport:Fe,reset:Ct}}function Zf(i,e,t,n){const a=H_(n);switch(t){case td:return i*e;case id:return i*e;case ad:return i*e*2;case Nr:return i*e/a.components*a.byteLength;case jc:return i*e/a.components*a.byteLength;case sd:return i*e*2/a.components*a.byteLength;case qc:return i*e*2/a.components*a.byteLength;case nd:return i*e*3/a.components*a.byteLength;case cn:return i*e*4/a.components*a.byteLength;case Xc:return i*e*4/a.components*a.byteLength;case go:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vo:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tc:case ic:return Math.max(i,16)*Math.max(e,8)/4;case ec:case nc:return Math.max(i,8)*Math.max(e,8)/2;case ac:case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _o:case Mc:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case rd:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wc:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function H_(i){switch(i){case oi:case Qh:return{byteLength:1,components:1};case Sr:case $h:case Dn:return{byteLength:2,components:1};case Vc:case Wc:return{byteLength:2,components:4};case Ki:case Gc:case Kn:return{byteLength:4,components:1};case ed:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function G_(i,e,t,n,a,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,R){return f?new OffscreenCanvas(N,R):Ao("canvas")}function b(N,R,Z){let ue=1;const fe=Ke(N);if((fe.width>Z||fe.height>Z)&&(ue=Z/Math.max(fe.width,fe.height)),ue<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const le=Math.floor(ue*fe.width),Be=Math.floor(ue*fe.height);h===void 0&&(h=g(le,Be));const Pe=R?g(le,Be):h;return Pe.width=le,Pe.height=Be,Pe.getContext("2d").drawImage(N,0,0,le,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+le+"x"+Be+")."),Pe}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),N;return N}function m(N){return N.generateMipmaps}function p(N){i.generateMipmap(N)}function v(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(N,R,Z,ue,fe=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let le=R;if(R===i.RED&&(Z===i.FLOAT&&(le=i.R32F),Z===i.HALF_FLOAT&&(le=i.R16F),Z===i.UNSIGNED_BYTE&&(le=i.R8)),R===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(le=i.R8UI),Z===i.UNSIGNED_SHORT&&(le=i.R16UI),Z===i.UNSIGNED_INT&&(le=i.R32UI),Z===i.BYTE&&(le=i.R8I),Z===i.SHORT&&(le=i.R16I),Z===i.INT&&(le=i.R32I)),R===i.RG&&(Z===i.FLOAT&&(le=i.RG32F),Z===i.HALF_FLOAT&&(le=i.RG16F),Z===i.UNSIGNED_BYTE&&(le=i.RG8)),R===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(le=i.RG8UI),Z===i.UNSIGNED_SHORT&&(le=i.RG16UI),Z===i.UNSIGNED_INT&&(le=i.RG32UI),Z===i.BYTE&&(le=i.RG8I),Z===i.SHORT&&(le=i.RG16I),Z===i.INT&&(le=i.RG32I)),R===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(le=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(le=i.RGB16UI),Z===i.UNSIGNED_INT&&(le=i.RGB32UI),Z===i.BYTE&&(le=i.RGB8I),Z===i.SHORT&&(le=i.RGB16I),Z===i.INT&&(le=i.RGB32I)),R===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),Z===i.UNSIGNED_INT&&(le=i.RGBA32UI),Z===i.BYTE&&(le=i.RGBA8I),Z===i.SHORT&&(le=i.RGBA16I),Z===i.INT&&(le=i.RGBA32I)),R===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),R===i.RGBA){const Be=fe?zo:pt.getTransfer(ue);Z===i.FLOAT&&(le=i.RGBA32F),Z===i.HALF_FLOAT&&(le=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(le=Be===At?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function _(N,R){let Z;return N?R===null||R===Ki||R===_s?Z=i.DEPTH24_STENCIL8:R===Kn?Z=i.DEPTH32F_STENCIL8:R===Sr&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ki||R===_s?Z=i.DEPTH_COMPONENT24:R===Kn?Z=i.DEPTH_COMPONENT32F:R===Sr&&(Z=i.DEPTH_COMPONENT16),Z}function E(N,R){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ut&&N.minFilter!==wt?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function w(N){const R=N.target;R.removeEventListener("dispose",w),S(R),R.isVideoTexture&&u.delete(R)}function T(N){const R=N.target;R.removeEventListener("dispose",T),x(R)}function S(N){const R=n.get(N);if(R.__webglInit===void 0)return;const Z=N.source,ue=d.get(Z);if(ue){const fe=ue[R.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&y(N),Object.keys(ue).length===0&&d.delete(Z)}n.remove(N)}function y(N){const R=n.get(N);i.deleteTexture(R.__webglTexture);const Z=N.source,ue=d.get(Z);delete ue[R.__cacheKey],r.memory.textures--}function x(N){const R=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(R.__webglFramebuffer[ue]))for(let fe=0;fe<R.__webglFramebuffer[ue].length;fe++)i.deleteFramebuffer(R.__webglFramebuffer[ue][fe]);else i.deleteFramebuffer(R.__webglFramebuffer[ue]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ue])}else{if(Array.isArray(R.__webglFramebuffer))for(let ue=0;ue<R.__webglFramebuffer.length;ue++)i.deleteFramebuffer(R.__webglFramebuffer[ue]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ue=0;ue<R.__webglColorRenderbuffer.length;ue++)R.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ue]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const Z=N.textures;for(let ue=0,fe=Z.length;ue<fe;ue++){const le=n.get(Z[ue]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),r.memory.textures--),n.remove(Z[ue])}n.remove(N)}let A=0;function D(){A=0}function L(){const N=A;return N>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+a.maxTextures),A+=1,N}function U(N){const R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function H(N,R){const Z=n.get(N);if(N.isVideoTexture&&We(N),N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){const ue=N.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(Z,N,R);return}}t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+R)}function k(N,R){const Z=n.get(N);if(N.version>0&&Z.__version!==N.version){G(Z,N,R);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+R)}function z(N,R){const Z=n.get(N);if(N.version>0&&Z.__version!==N.version){G(Z,N,R);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+R)}function F(N,R){const Z=n.get(N);if(N.version>0&&Z.__version!==N.version){Y(Z,N,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+R)}const j={[Ni]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[To]:i.MIRRORED_REPEAT},B={[Ut]:i.NEAREST,[Zh]:i.NEAREST_MIPMAP_NEAREST,[pr]:i.NEAREST_MIPMAP_LINEAR,[wt]:i.LINEAR,[mo]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},V={[zm]:i.NEVER,[qm]:i.ALWAYS,[Hm]:i.LESS,[ud]:i.LEQUAL,[Gm]:i.EQUAL,[jm]:i.GEQUAL,[Vm]:i.GREATER,[Wm]:i.NOTEQUAL};function Q(N,R){if(R.type===Kn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===wt||R.magFilter===mo||R.magFilter===pr||R.magFilter===gi||R.minFilter===wt||R.minFilter===mo||R.minFilter===pr||R.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,j[R.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,j[R.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,j[R.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,B[R.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,B[R.minFilter]),R.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,V[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ut||R.minFilter!==pr&&R.minFilter!==gi||R.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,a.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function se(N,R){let Z=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",w));const ue=R.source;let fe=d.get(ue);fe===void 0&&(fe={},d.set(ue,fe));const le=U(R);if(le!==N.__cacheKey){fe[le]===void 0&&(fe[le]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),fe[le].usedTimes++;const Be=fe[N.__cacheKey];Be!==void 0&&(fe[N.__cacheKey].usedTimes--,Be.usedTimes===0&&y(R)),N.__cacheKey=le,N.__webglTexture=fe[le].texture}return Z}function G(N,R,Z){let ue=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ue=i.TEXTURE_3D);const fe=se(N,R),le=R.source;t.bindTexture(ue,N.__webglTexture,i.TEXTURE0+Z);const Be=n.get(le);if(le.version!==Be.__version||fe===!0){t.activeTexture(i.TEXTURE0+Z);const Pe=pt.getPrimaries(pt.workingColorSpace),Le=R.colorSpace===zn?null:pt.getPrimaries(R.colorSpace),mt=R.colorSpace===zn||Pe===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let ge=b(R.image,!1,a.maxTextureSize);ge=ht(R,ge);const Te=s.convert(R.format,R.colorSpace),Qe=s.convert(R.type);let Ye=M(R.internalFormat,Te,Qe,R.colorSpace,R.isVideoTexture);Q(ue,R);let Fe;const dt=R.mipmaps,Ze=R.isVideoTexture!==!0,Ct=Be.__version===void 0||fe===!0,q=le.dataReady,Ae=E(R,ge);if(R.isDepthTexture)Ye=_(R.format===Ms,R.type),Ct&&(Ze?t.texStorage2D(i.TEXTURE_2D,1,Ye,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,Ye,ge.width,ge.height,0,Te,Qe,null));else if(R.isDataTexture)if(dt.length>0){Ze&&Ct&&t.texStorage2D(i.TEXTURE_2D,Ae,Ye,dt[0].width,dt[0].height);for(let re=0,he=dt.length;re<he;re++)Fe=dt[re],Ze?q&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Fe.width,Fe.height,Te,Qe,Fe.data):t.texImage2D(i.TEXTURE_2D,re,Ye,Fe.width,Fe.height,0,Te,Qe,Fe.data);R.generateMipmaps=!1}else Ze?(Ct&&t.texStorage2D(i.TEXTURE_2D,Ae,Ye,ge.width,ge.height),q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge.width,ge.height,Te,Qe,ge.data)):t.texImage2D(i.TEXTURE_2D,0,Ye,ge.width,ge.height,0,Te,Qe,ge.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ze&&Ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Ye,dt[0].width,dt[0].height,ge.depth);for(let re=0,he=dt.length;re<he;re++)if(Fe=dt[re],R.format!==cn)if(Te!==null)if(Ze){if(q)if(R.layerUpdates.size>0){const De=Zf(Fe.width,Fe.height,R.format,R.type);for(const Ce of R.layerUpdates){const tt=Fe.data.subarray(Ce*De/Fe.data.BYTES_PER_ELEMENT,(Ce+1)*De/Fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Ce,Fe.width,Fe.height,1,Te,tt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Fe.width,Fe.height,ge.depth,Te,Fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Ye,Fe.width,Fe.height,ge.depth,0,Fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?q&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Fe.width,Fe.height,ge.depth,Te,Qe,Fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Ye,Fe.width,Fe.height,ge.depth,0,Te,Qe,Fe.data)}else{Ze&&Ct&&t.texStorage2D(i.TEXTURE_2D,Ae,Ye,dt[0].width,dt[0].height);for(let re=0,he=dt.length;re<he;re++)Fe=dt[re],R.format!==cn?Te!==null?Ze?q&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,Fe.width,Fe.height,Te,Fe.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Ye,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?q&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Fe.width,Fe.height,Te,Qe,Fe.data):t.texImage2D(i.TEXTURE_2D,re,Ye,Fe.width,Fe.height,0,Te,Qe,Fe.data)}else if(R.isDataArrayTexture)if(Ze){if(Ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Ye,ge.width,ge.height,ge.depth),q)if(R.layerUpdates.size>0){const re=Zf(ge.width,ge.height,R.format,R.type);for(const he of R.layerUpdates){const De=ge.data.subarray(he*re/ge.data.BYTES_PER_ELEMENT,(he+1)*re/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,ge.width,ge.height,1,Te,Qe,De)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Te,Qe,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ye,ge.width,ge.height,ge.depth,0,Te,Qe,ge.data);else if(R.isData3DTexture)Ze?(Ct&&t.texStorage3D(i.TEXTURE_3D,Ae,Ye,ge.width,ge.height,ge.depth),q&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Te,Qe,ge.data)):t.texImage3D(i.TEXTURE_3D,0,Ye,ge.width,ge.height,ge.depth,0,Te,Qe,ge.data);else if(R.isFramebufferTexture){if(Ct)if(Ze)t.texStorage2D(i.TEXTURE_2D,Ae,Ye,ge.width,ge.height);else{let re=ge.width,he=ge.height;for(let De=0;De<Ae;De++)t.texImage2D(i.TEXTURE_2D,De,Ye,re,he,0,Te,Qe,null),re>>=1,he>>=1}}else if(dt.length>0){if(Ze&&Ct){const re=Ke(dt[0]);t.texStorage2D(i.TEXTURE_2D,Ae,Ye,re.width,re.height)}for(let re=0,he=dt.length;re<he;re++)Fe=dt[re],Ze?q&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Te,Qe,Fe):t.texImage2D(i.TEXTURE_2D,re,Ye,Te,Qe,Fe);R.generateMipmaps=!1}else if(Ze){if(Ct){const re=Ke(ge);t.texStorage2D(i.TEXTURE_2D,Ae,Ye,re.width,re.height)}q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Qe,ge)}else t.texImage2D(i.TEXTURE_2D,0,Ye,Te,Qe,ge);m(R)&&p(ue),Be.__version=le.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Y(N,R,Z){if(R.image.length!==6)return;const ue=se(N,R),fe=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Z);const le=n.get(fe);if(fe.version!==le.__version||ue===!0){t.activeTexture(i.TEXTURE0+Z);const Be=pt.getPrimaries(pt.workingColorSpace),Pe=R.colorSpace===zn?null:pt.getPrimaries(R.colorSpace),Le=R.colorSpace===zn||Be===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const mt=R.isCompressedTexture||R.image[0].isCompressedTexture,ge=R.image[0]&&R.image[0].isDataTexture,Te=[];for(let he=0;he<6;he++)!mt&&!ge?Te[he]=b(R.image[he],!0,a.maxCubemapSize):Te[he]=ge?R.image[he].image:R.image[he],Te[he]=ht(R,Te[he]);const Qe=Te[0],Ye=s.convert(R.format,R.colorSpace),Fe=s.convert(R.type),dt=M(R.internalFormat,Ye,Fe,R.colorSpace),Ze=R.isVideoTexture!==!0,Ct=le.__version===void 0||ue===!0,q=fe.dataReady;let Ae=E(R,Qe);Q(i.TEXTURE_CUBE_MAP,R);let re;if(mt){Ze&&Ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,dt,Qe.width,Qe.height);for(let he=0;he<6;he++){re=Te[he].mipmaps;for(let De=0;De<re.length;De++){const Ce=re[De];R.format!==cn?Ye!==null?Ze?q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,De,0,0,Ce.width,Ce.height,Ye,Ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,De,dt,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,De,0,0,Ce.width,Ce.height,Ye,Fe,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,De,dt,Ce.width,Ce.height,0,Ye,Fe,Ce.data)}}}else{if(re=R.mipmaps,Ze&&Ct){re.length>0&&Ae++;const he=Ke(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,dt,he.width,he.height)}for(let he=0;he<6;he++)if(ge){Ze?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Te[he].width,Te[he].height,Ye,Fe,Te[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,dt,Te[he].width,Te[he].height,0,Ye,Fe,Te[he].data);for(let De=0;De<re.length;De++){const tt=re[De].image[he].image;Ze?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,De+1,0,0,tt.width,tt.height,Ye,Fe,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,De+1,dt,tt.width,tt.height,0,Ye,Fe,tt.data)}}else{Ze?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ye,Fe,Te[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,dt,Ye,Fe,Te[he]);for(let De=0;De<re.length;De++){const Ce=re[De];Ze?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,De+1,0,0,Ye,Fe,Ce.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,De+1,dt,Ye,Fe,Ce.image[he])}}}m(R)&&p(i.TEXTURE_CUBE_MAP),le.__version=fe.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function J(N,R,Z,ue,fe,le){const Be=s.convert(Z.format,Z.colorSpace),Pe=s.convert(Z.type),Le=M(Z.internalFormat,Be,Pe,Z.colorSpace),mt=n.get(R),ge=n.get(Z);if(ge.__renderTarget=R,!mt.__hasExternalTextures){const Te=Math.max(1,R.width>>le),Qe=Math.max(1,R.height>>le);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,le,Le,Te,Qe,R.depth,0,Be,Pe,null):t.texImage2D(fe,le,Le,Te,Qe,0,Be,Pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),et(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,fe,ge.__webglTexture,0,rt(R)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,fe,ge.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $(N,R,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,N),R.depthBuffer){const ue=R.depthTexture,fe=ue&&ue.isDepthTexture?ue.type:null,le=_(R.stencilBuffer,fe),Be=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=rt(R);et(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,le,R.width,R.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,le,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,le,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,N)}else{const ue=R.textures;for(let fe=0;fe<ue.length;fe++){const le=ue[fe],Be=s.convert(le.format,le.colorSpace),Pe=s.convert(le.type),Le=M(le.internalFormat,Be,Pe,le.colorSpace),mt=rt(R);Z&&et(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,Le,R.width,R.height):et(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,Le,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Le,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ue=n.get(R.depthTexture);ue.__renderTarget=R,(!ue.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),H(R.depthTexture,0);const fe=ue.__webglTexture,le=rt(R);if(R.depthTexture.format===hs)et(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0);else if(R.depthTexture.format===Ms)et(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function ce(N){const R=n.get(N),Z=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){const ue=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ue){const fe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ue.removeEventListener("dispose",fe)};ue.addEventListener("dispose",fe),R.__depthDisposeCallback=fe}R.__boundDepthTexture=ue}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");ne(R.__webglFramebuffer,N)}else if(Z){R.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ue]),R.__webglDepthbuffer[ue]===void 0)R.__webglDepthbuffer[ue]=i.createRenderbuffer(),$(R.__webglDepthbuffer[ue],N,!1);else{const fe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=R.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,le)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),$(R.__webglDepthbuffer,N,!1);else{const ue=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(N,R,Z){const ue=n.get(N);R!==void 0&&J(ue.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&ce(N)}function Ne(N){const R=N.texture,Z=n.get(N),ue=n.get(R);N.addEventListener("dispose",T);const fe=N.textures,le=N.isWebGLCubeRenderTarget===!0,Be=fe.length>1;if(Be||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=R.version,r.memory.textures++),le){Z.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer[Pe]=[];for(let Le=0;Le<R.mipmaps.length;Le++)Z.__webglFramebuffer[Pe][Le]=i.createFramebuffer()}else Z.__webglFramebuffer[Pe]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Pe=0;Pe<R.mipmaps.length;Pe++)Z.__webglFramebuffer[Pe]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Be)for(let Pe=0,Le=fe.length;Pe<Le;Pe++){const mt=n.get(fe[Pe]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),r.memory.textures++)}if(N.samples>0&&et(N)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Pe=0;Pe<fe.length;Pe++){const Le=fe[Pe];Z.__webglColorRenderbuffer[Pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[Pe]);const mt=s.convert(Le.format,Le.colorSpace),ge=s.convert(Le.type),Te=M(Le.internalFormat,mt,ge,Le.colorSpace,N.isXRRenderTarget===!0),Qe=rt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,Te,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,Z.__webglColorRenderbuffer[Pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),$(Z.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),Q(i.TEXTURE_CUBE_MAP,R);for(let Pe=0;Pe<6;Pe++)if(R.mipmaps&&R.mipmaps.length>0)for(let Le=0;Le<R.mipmaps.length;Le++)J(Z.__webglFramebuffer[Pe][Le],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Le);else J(Z.__webglFramebuffer[Pe],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);m(R)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let Pe=0,Le=fe.length;Pe<Le;Pe++){const mt=fe[Pe],ge=n.get(mt);t.bindTexture(i.TEXTURE_2D,ge.__webglTexture),Q(i.TEXTURE_2D,mt),J(Z.__webglFramebuffer,N,mt,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,0),m(mt)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Pe=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Pe=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Pe,ue.__webglTexture),Q(Pe,R),R.mipmaps&&R.mipmaps.length>0)for(let Le=0;Le<R.mipmaps.length;Le++)J(Z.__webglFramebuffer[Le],N,R,i.COLOR_ATTACHMENT0,Pe,Le);else J(Z.__webglFramebuffer,N,R,i.COLOR_ATTACHMENT0,Pe,0);m(R)&&p(Pe),t.unbindTexture()}N.depthBuffer&&ce(N)}function Oe(N){const R=N.textures;for(let Z=0,ue=R.length;Z<ue;Z++){const fe=R[Z];if(m(fe)){const le=v(N),Be=n.get(fe).__webglTexture;t.bindTexture(le,Be),p(le),t.unbindTexture()}}}const st=[],W=[];function Yt(N){if(N.samples>0){if(et(N)===!1){const R=N.textures,Z=N.width,ue=N.height;let fe=i.COLOR_BUFFER_BIT;const le=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(N),Pe=R.length>1;if(Pe)for(let Le=0;Le<R.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Le=0;Le<R.length;Le++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),Pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[Le]);const mt=n.get(R[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mt,0)}i.blitFramebuffer(0,0,Z,ue,0,0,Z,ue,fe,i.NEAREST),l===!0&&(st.length=0,W.length=0,st.push(i.COLOR_ATTACHMENT0+Le),N.depthBuffer&&N.resolveDepthBuffer===!1&&(st.push(le),W.push(le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,W)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pe)for(let Le=0;Le<R.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Be.__webglColorRenderbuffer[Le]);const mt=n.get(R[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,mt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){const R=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function rt(N){return Math.min(a.maxSamples,N.samples)}function et(N){const R=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function We(N){const R=r.render.frame;u.get(N)!==R&&(u.set(N,R),N.update())}function ht(N,R){const Z=N.colorSpace,ue=N.format,fe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Z!==Sn&&Z!==zn&&(pt.getTransfer(Z)===At?(ue!==cn||fe!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),R}function Ke(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=k,this.setTexture3D=z,this.setTextureCube=F,this.rebindTextures=Me,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=J,this.useMultisampledRTT=et}function o0(i,e){function t(n,a=zn){let s;const r=pt.getTransfer(a);if(n===oi)return i.UNSIGNED_BYTE;if(n===Vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ed)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qh)return i.BYTE;if(n===$h)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===Gc)return i.INT;if(n===Ki)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===td)return i.ALPHA;if(n===nd)return i.RGB;if(n===cn)return i.RGBA;if(n===id)return i.LUMINANCE;if(n===ad)return i.LUMINANCE_ALPHA;if(n===hs)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===Nr)return i.RED;if(n===jc)return i.RED_INTEGER;if(n===sd)return i.RG;if(n===qc)return i.RG_INTEGER;if(n===Xc)return i.RGBA_INTEGER;if(n===go||n===bo||n===vo||n===xo)if(r===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===go)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===go)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ec||n===tc||n===nc||n===ic)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ec)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ic)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===sc||n===rc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ac||n===sc)return r===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===rc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===oc||n===lc||n===cc||n===uc||n===hc||n===dc||n===fc||n===pc||n===mc||n===gc||n===bc||n===vc||n===xc||n===_c)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===oc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_o||n===Mc||n===yc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===_o)return r===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rd||n===Sc||n===wc||n===Tc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===_o)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Sc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class l0 extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Mn extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const V_={type:"move"};class Wu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const b of e.hand.values()){const m=t.getJointPose(b,n),p=this._getHandJoint(c,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(V_)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const W_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class q_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const a=new un,s=e.properties.get(a);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Wt({vertexShader:W_,fragmentShader:j_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new ua(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class X_ extends qa{constructor(e,t){super();const n=this;let a=null,s=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const b=new q_,m=t.getContextAttributes();let p=null,v=null;const M=[],_=[],E=new _e;let w=null;const T=new Pn;T.viewport=new Mt;const S=new Pn;S.viewport=new Mt;const y=[T,S],x=new l0;let A=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Y=M[G];return Y===void 0&&(Y=new Wu,M[G]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(G){let Y=M[G];return Y===void 0&&(Y=new Wu,M[G]=Y),Y.getGripSpace()},this.getHand=function(G){let Y=M[G];return Y===void 0&&(Y=new Wu,M[G]=Y),Y.getHandSpace()};function L(G){const Y=_.indexOf(G.inputSource);if(Y===-1)return;const J=M[Y];J!==void 0&&(J.update(G.inputSource,G.frame,c||r),J.dispatchEvent({type:G.type,data:G.inputSource}))}function U(){a.removeEventListener("select",L),a.removeEventListener("selectstart",L),a.removeEventListener("selectend",L),a.removeEventListener("squeeze",L),a.removeEventListener("squeezestart",L),a.removeEventListener("squeezeend",L),a.removeEventListener("end",U),a.removeEventListener("inputsourceschange",H);for(let G=0;G<M.length;G++){const Y=_[G];Y!==null&&(_[G]=null,M[G].disconnect(Y))}A=null,D=null,b.reset(),e.setRenderTarget(p),f=null,d=null,h=null,a=null,v=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(G){if(a=G,a!==null){if(p=e.getRenderTarget(),a.addEventListener("select",L),a.addEventListener("selectstart",L),a.addEventListener("selectend",L),a.addEventListener("squeeze",L),a.addEventListener("squeezestart",L),a.addEventListener("squeezeend",L),a.addEventListener("end",U),a.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(E),a.renderState.layers===void 0){const Y={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(a,t,Y),a.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new $t(f.framebufferWidth,f.framebufferHeight,{format:cn,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Y=null,J=null,$=null;m.depth&&($=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=m.stencil?Ms:hs,J=m.stencil?_s:Ki);const ne={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:s};h=new XRWebGLBinding(a,t),d=h.createProjectionLayer(ne),a.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new $t(d.textureWidth,d.textureHeight,{format:cn,type:oi,depthTexture:new Ro(d.textureWidth,d.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),se.setContext(a),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function H(G){for(let Y=0;Y<G.removed.length;Y++){const J=G.removed[Y],$=_.indexOf(J);$>=0&&(_[$]=null,M[$].disconnect(J))}for(let Y=0;Y<G.added.length;Y++){const J=G.added[Y];let $=_.indexOf(J);if($===-1){for(let ce=0;ce<M.length;ce++)if(ce>=_.length){_.push(J),$=ce;break}else if(_[ce]===null){_[ce]=J,$=ce;break}if($===-1)break}const ne=M[$];ne&&ne.connect(J)}}const k=new I,z=new I;function F(G,Y,J){k.setFromMatrixPosition(Y.matrixWorld),z.setFromMatrixPosition(J.matrixWorld);const $=k.distanceTo(z),ne=Y.projectionMatrix.elements,ce=J.projectionMatrix.elements,Me=ne[14]/(ne[10]-1),Ne=ne[14]/(ne[10]+1),Oe=(ne[9]+1)/ne[5],st=(ne[9]-1)/ne[5],W=(ne[8]-1)/ne[0],Yt=(ce[8]+1)/ce[0],rt=Me*W,et=Me*Yt,We=$/(-W+Yt),ht=We*-W;if(Y.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(ht),G.translateZ(We),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ne[10]===-1)G.projectionMatrix.copy(Y.projectionMatrix),G.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const Ke=Me+We,N=Ne+We,R=rt-ht,Z=et+($-ht),ue=Oe*Ne/N*Ke,fe=st*Ne/N*Ke;G.projectionMatrix.makePerspective(R,Z,ue,fe,Ke,N),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function j(G,Y){Y===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Y.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(a===null)return;let Y=G.near,J=G.far;b.texture!==null&&(b.depthNear>0&&(Y=b.depthNear),b.depthFar>0&&(J=b.depthFar)),x.near=S.near=T.near=Y,x.far=S.far=T.far=J,(A!==x.near||D!==x.far)&&(a.updateRenderState({depthNear:x.near,depthFar:x.far}),A=x.near,D=x.far),T.layers.mask=G.layers.mask|2,S.layers.mask=G.layers.mask|4,x.layers.mask=T.layers.mask|S.layers.mask;const $=G.parent,ne=x.cameras;j(x,$);for(let ce=0;ce<ne.length;ce++)j(ne[ce],$);ne.length===2?F(x,T,S):x.projectionMatrix.copy(T.projectionMatrix),B(G,x,$)};function B(G,Y,J){J===null?G.matrix.copy(Y.matrixWorld):(G.matrix.copy(J.matrixWorld),G.matrix.invert(),G.matrix.multiply(Y.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Y.projectionMatrix),G.projectionMatrixInverse.copy(Y.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Er*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(x)};let V=null;function Q(G,Y){if(u=Y.getViewerPose(c||r),g=Y,u!==null){const J=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let $=!1;J.length!==x.cameras.length&&(x.cameras.length=0,$=!0);for(let ce=0;ce<J.length;ce++){const Me=J[ce];let Ne=null;if(f!==null)Ne=f.getViewport(Me);else{const st=h.getViewSubImage(d,Me);Ne=st.viewport,ce===0&&(e.setRenderTargetTextures(v,st.colorTexture,d.ignoreDepthValues?void 0:st.depthStencilTexture),e.setRenderTarget(v))}let Oe=y[ce];Oe===void 0&&(Oe=new Pn,Oe.layers.enable(ce),Oe.viewport=new Mt,y[ce]=Oe),Oe.matrix.fromArray(Me.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(Me.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),ce===0&&(x.matrix.copy(Oe.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),$===!0&&x.cameras.push(Oe)}const ne=a.enabledFeatures;if(ne&&ne.includes("depth-sensing")){const ce=h.getDepthInformation(J[0]);ce&&ce.isValid&&ce.texture&&b.init(e,ce,a.renderState)}}for(let J=0;J<M.length;J++){const $=_[J],ne=M[J];$!==null&&ne!==void 0&&ne.update($,Y,c||r)}V&&V(G,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}const se=new t0;se.setAnimationLoop(Q),this.setAnimationLoop=function(G){V=G},this.dispose=function(){}}}const is=new ci,K_=new we;function Y_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Qm(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function a(m,p,v,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),b(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===yn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===yn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,is.copy(_),is.x*=-1,is.y*=-1,is.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),m.envMapRotation.value.setFromMatrix4(K_.makeRotationFromEuler(is)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function J_(i,e,t,n){let a={},s={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){const _=M.program;n.uniformBlockBinding(v,_)}function c(v,M){let _=a[v.id];_===void 0&&(g(v),_=u(v),a[v.id]=_,v.addEventListener("dispose",m));const E=M.program;n.updateUBOMapping(v,E);const w=e.render.frame;s[v.id]!==w&&(d(v),s[v.id]=w)}function u(v){const M=h();v.__bindingPointIndex=M;const _=i.createBuffer(),E=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function h(){for(let v=0;v<o;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const M=a[v.id],_=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,T=_.length;w<T;w++){const S=Array.isArray(_[w])?_[w]:[_[w]];for(let y=0,x=S.length;y<x;y++){const A=S[y];if(f(A,w,y,E)===!0){const D=A.__offset,L=Array.isArray(A.value)?A.value:[A.value];let U=0;for(let H=0;H<L.length;H++){const k=L[H],z=b(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,D+U,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,U),U+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,M,_,E){const w=v.value,T=M+"_"+_;if(E[T]===void 0)return typeof w=="number"||typeof w=="boolean"?E[T]=w:E[T]=w.clone(),!0;{const S=E[T];if(typeof w=="number"||typeof w=="boolean"){if(S!==w)return E[T]=w,!0}else if(S.equals(w)===!1)return S.copy(w),!0}return!1}function g(v){const M=v.uniforms;let _=0;const E=16;for(let T=0,S=M.length;T<S;T++){const y=Array.isArray(M[T])?M[T]:[M[T]];for(let x=0,A=y.length;x<A;x++){const D=y[x],L=Array.isArray(D.value)?D.value:[D.value];for(let U=0,H=L.length;U<H;U++){const k=L[U],z=b(k),F=_%E,j=F%z.boundary,B=F+j;_+=j,B!==0&&E-B<z.storage&&(_+=E-B),D.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=z.storage}}}const w=_%E;return w>0&&(_+=E-w),v.__size=_,v.__cache={},this}function b(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){const M=v.target;M.removeEventListener("dispose",m);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(a[M.id]),delete a[M.id],delete s[M.id]}function p(){for(const v in a)i.deleteBuffer(a[v]);r=[],a={},s={}}return{bind:l,update:c,dispose:p}}class c0{constructor(e={}){const{canvas:t=Km(),context:n=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),b=new Int32Array(4);let m=null,p=null;const v=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qt,this.toneMapping=fa,this.toneMappingExposure=1;const _=this;let E=!1,w=0,T=0,S=null,y=-1,x=null;const A=new Mt,D=new Mt;let L=null;const U=new Ue(0);let H=0,k=t.width,z=t.height,F=1,j=null,B=null;const V=new Mt(0,0,k,z),Q=new Mt(0,0,k,z);let se=!1;const G=new Zc;let Y=!1,J=!1;const $=new we,ne=new we,ce=new I,Me=new Mt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Oe=!1;function st(){return S===null?F:1}let W=n;function Yt(P,X){return t.getContext(P,X)}try{const P={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${zc}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),W===null){const X="webgl2";if(W=Yt(X,P),W===null)throw Yt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let rt,et,We,ht,Ke,N,R,Z,ue,fe,le,Be,Pe,Le,mt,ge,Te,Qe,Ye,Fe,dt,Ze,Ct,q;function Ae(){rt=new rx(W),rt.init(),Ze=new o0(W,rt),et=new ex(W,rt,e,Ze),We=new z_(W,rt),et.reverseDepthBuffer&&d&&We.buffers.depth.setReversed(!0),ht=new cx(W),Ke=new A_,N=new G_(W,rt,We,Ke,et,Ze,ht),R=new nx(_),Z=new sx(_),ue=new gb(W),Ct=new Q1(W,ue),fe=new ox(W,ue,ht,Ct),le=new hx(W,fe,ue,ht),Ye=new ux(W,et,N),ge=new tx(Ke),Be=new E_(_,R,Z,rt,et,Ct,ge),Pe=new Y_(_,Ke),Le=new P_,mt=new k_(rt),Qe=new Z1(_,R,Z,We,le,f,l),Te=new O_(_,le,et),q=new J_(W,ht,et,We),Fe=new $1(W,rt,ht),dt=new lx(W,rt,ht),ht.programs=Be.programs,_.capabilities=et,_.extensions=rt,_.properties=Ke,_.renderLists=Le,_.shadowMap=Te,_.state=We,_.info=ht}Ae();const re=new X_(_,W);this.xr=re,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const P=rt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=rt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(k,z,!1))},this.getSize=function(P){return P.set(k,z)},this.setSize=function(P,X,ee=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=P,z=X,t.width=Math.floor(P*F),t.height=Math.floor(X*F),ee===!0&&(t.style.width=P+"px",t.style.height=X+"px"),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(k*F,z*F).floor()},this.setDrawingBufferSize=function(P,X,ee){k=P,z=X,F=ee,t.width=Math.floor(P*ee),t.height=Math.floor(X*ee),this.setViewport(0,0,P,X)},this.getCurrentViewport=function(P){return P.copy(A)},this.getViewport=function(P){return P.copy(V)},this.setViewport=function(P,X,ee,te){P.isVector4?V.set(P.x,P.y,P.z,P.w):V.set(P,X,ee,te),We.viewport(A.copy(V).multiplyScalar(F).round())},this.getScissor=function(P){return P.copy(Q)},this.setScissor=function(P,X,ee,te){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,X,ee,te),We.scissor(D.copy(Q).multiplyScalar(F).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(P){We.setScissorTest(se=P)},this.setOpaqueSort=function(P){j=P},this.setTransparentSort=function(P){B=P},this.getClearColor=function(P){return P.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor.apply(Qe,arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha.apply(Qe,arguments)},this.clear=function(P=!0,X=!0,ee=!0){let te=0;if(P){let K=!1;if(S!==null){const be=S.texture.format;K=be===Xc||be===qc||be===jc}if(K){const be=S.texture.type,xe=be===oi||be===Ki||be===Sr||be===_s||be===Vc||be===Wc,ke=Qe.getClearColor(),Re=Qe.getClearAlpha(),nt=ke.r,Je=ke.g,He=ke.b;xe?(g[0]=nt,g[1]=Je,g[2]=He,g[3]=Re,W.clearBufferuiv(W.COLOR,0,g)):(b[0]=nt,b[1]=Je,b[2]=He,b[3]=Re,W.clearBufferiv(W.COLOR,0,b))}else te|=W.COLOR_BUFFER_BIT}X&&(te|=W.DEPTH_BUFFER_BIT),ee&&(te|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Le.dispose(),mt.dispose(),Ke.dispose(),R.dispose(),Z.dispose(),le.dispose(),Ct.dispose(),q.dispose(),Be.dispose(),re.dispose(),re.removeEventListener("sessionstart",jo),re.removeEventListener("sessionend",Os),Ei.stop()};function he(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const P=ht.autoReset,X=Te.enabled,ee=Te.autoUpdate,te=Te.needsUpdate,K=Te.type;Ae(),ht.autoReset=P,Te.enabled=X,Te.autoUpdate=ee,Te.needsUpdate=te,Te.type=K}function Ce(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function tt(P){const X=P.target;X.removeEventListener("dispose",tt),Ot(X)}function Ot(P){nn(P),Ke.remove(P)}function nn(P){const X=Ke.get(P).programs;X!==void 0&&(X.forEach(function(ee){Be.releaseProgram(ee)}),P.isShaderMaterial&&Be.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,ee,te,K,be){X===null&&(X=Ne);const xe=K.isMesh&&K.matrixWorld.determinant()<0,ke=jr(P,X,ee,te,K);We.setMaterial(te,xe);let Re=ee.index,nt=1;if(te.wireframe===!0){if(Re=fe.getWireframeAttribute(ee),Re===void 0)return;nt=2}const Je=ee.drawRange,He=ee.attributes.position;let vt=Je.start*nt,Et=(Je.start+Je.count)*nt;be!==null&&(vt=Math.max(vt,be.start*nt),Et=Math.min(Et,(be.start+be.count)*nt)),Re!==null?(vt=Math.max(vt,0),Et=Math.min(Et,Re.count)):He!=null&&(vt=Math.max(vt,0),Et=Math.min(Et,He.count));const Ft=Et-vt;if(Ft<0||Ft===1/0)return;Ct.setup(K,te,ke,ee,Re);let dn,xt=Fe;if(Re!==null&&(dn=ue.get(Re),xt=dt,xt.setIndex(dn)),K.isMesh)te.wireframe===!0?(We.setLineWidth(te.wireframeLinewidth*st()),xt.setMode(W.LINES)):xt.setMode(W.TRIANGLES);else if(K.isLine){let Ge=te.linewidth;Ge===void 0&&(Ge=1),We.setLineWidth(Ge*st()),K.isLineSegments?xt.setMode(W.LINES):K.isLineLoop?xt.setMode(W.LINE_LOOP):xt.setMode(W.LINE_STRIP)}else K.isPoints?xt.setMode(W.POINTS):K.isSprite&&xt.setMode(W.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)xt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))xt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Ge=K._multiDrawStarts,Ai=K._multiDrawCounts,yt=K._multiDrawCount,Zn=Re?ue.get(Re).bytesPerElement:1,va=Ke.get(te).currentProgram.getUniforms();for(let xn=0;xn<yt;xn++)va.setValue(W,"_gl_DrawID",xn),xt.render(Ge[xn]/Zn,Ai[xn])}else if(K.isInstancedMesh)xt.renderInstances(vt,Ft,K.count);else if(ee.isInstancedBufferGeometry){const Ge=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ai=Math.min(ee.instanceCount,Ge);xt.renderInstances(vt,Ft,Ai)}else xt.render(vt,Ft)};function St(P,X,ee){P.transparent===!0&&P.side===Cn&&P.forceSinglePass===!1?(P.side=yn,P.needsUpdate=!0,Ka(P,X,ee),P.side=Mi,P.needsUpdate=!0,Ka(P,X,ee),P.side=Cn):Ka(P,X,ee)}this.compile=function(P,X,ee=null){ee===null&&(ee=P),p=mt.get(ee),p.init(X),M.push(p),ee.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),P!==ee&&P.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();const te=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const be=K.material;if(be)if(Array.isArray(be))for(let xe=0;xe<be.length;xe++){const ke=be[xe];St(ke,ee,K),te.add(ke)}else St(be,ee,K),te.add(be)}),M.pop(),p=null,te},this.compileAsync=function(P,X,ee=null){const te=this.compile(P,X,ee);return new Promise(K=>{function be(){if(te.forEach(function(xe){Ke.get(xe).currentProgram.isReady()&&te.delete(xe)}),te.size===0){K(P);return}setTimeout(be,10)}rt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Vn=null;function hi(P){Vn&&Vn(P)}function jo(){Ei.stop()}function Os(){Ei.start()}const Ei=new t0;Ei.setAnimationLoop(hi),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(P){Vn=P,re.setAnimationLoop(P),P===null?Ei.stop():Ei.start()},re.addEventListener("sessionstart",jo),re.addEventListener("sessionend",Os),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(X),X=re.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,X,S),p=mt.get(P,M.length),p.init(X),M.push(p),ne.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G.setFromProjectionMatrix(ne),J=this.localClippingEnabled,Y=ge.init(this.clippingPlanes,J),m=Le.get(P,v.length),m.init(),v.push(m),re.enabled===!0&&re.isPresenting===!0){const be=_.xr.getDepthSensingMesh();be!==null&&Bs(be,X,-1/0,_.sortObjects)}Bs(P,X,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(j,B),Oe=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Oe&&Qe.addToRenderList(m,P),this.info.render.frame++,Y===!0&&ge.beginShadows();const ee=p.state.shadowsArray;Te.render(ee,P,X),Y===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();const te=m.opaque,K=m.transmissive;if(p.setupLights(),X.isArrayCamera){const be=X.cameras;if(K.length>0)for(let xe=0,ke=be.length;xe<ke;xe++){const Re=be[xe];zs(te,K,P,Re)}Oe&&Qe.render(P);for(let xe=0,ke=be.length;xe<ke;xe++){const Re=be[xe];Gr(m,P,Re,Re.viewport)}}else K.length>0&&zs(te,K,P,X),Oe&&Qe.render(P),Gr(m,P,X);S!==null&&(N.updateMultisampleRenderTarget(S),N.updateRenderTargetMipmap(S)),P.isScene===!0&&P.onAfterRender(_,P,X),Ct.resetDefaultState(),y=-1,x=null,M.pop(),M.length>0?(p=M[M.length-1],Y===!0&&ge.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Bs(P,X,ee,te){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)ee=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||G.intersectsSprite(P)){te&&Me.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ne);const xe=le.update(P),ke=P.material;ke.visible&&m.push(P,xe,ke,ee,Me.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||G.intersectsObject(P))){const xe=le.update(P),ke=P.material;if(te&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Me.copy(P.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Me.copy(xe.boundingSphere.center)),Me.applyMatrix4(P.matrixWorld).applyMatrix4(ne)),Array.isArray(ke)){const Re=xe.groups;for(let nt=0,Je=Re.length;nt<Je;nt++){const He=Re[nt],vt=ke[He.materialIndex];vt&&vt.visible&&m.push(P,xe,vt,ee,Me.z,He)}}else ke.visible&&m.push(P,xe,ke,ee,Me.z,null)}}const be=P.children;for(let xe=0,ke=be.length;xe<ke;xe++)Bs(be[xe],X,ee,te)}function Gr(P,X,ee,te){const K=P.opaque,be=P.transmissive,xe=P.transparent;p.setupLightsView(ee),Y===!0&&ge.setGlobalState(_.clippingPlanes,ee),te&&We.viewport(A.copy(te)),K.length>0&&Jn(K,X,ee),be.length>0&&Jn(be,X,ee),xe.length>0&&Jn(xe,X,ee),We.buffers.depth.setTest(!0),We.buffers.depth.setMask(!0),We.buffers.color.setMask(!0),We.setPolygonOffset(!1)}function zs(P,X,ee,te){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[te.id]===void 0&&(p.state.transmissionRenderTarget[te.id]=new $t(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Dn:oi,minFilter:gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));const be=p.state.transmissionRenderTarget[te.id],xe=te.viewport||A;be.setSize(xe.z,xe.w);const ke=_.getRenderTarget();_.setRenderTarget(be),_.getClearColor(U),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),Oe&&Qe.render(ee);const Re=_.toneMapping;_.toneMapping=fa;const nt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),p.setupLightsView(te),Y===!0&&ge.setGlobalState(_.clippingPlanes,te),Jn(P,ee,te),N.updateMultisampleRenderTarget(be),N.updateRenderTargetMipmap(be),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let He=0,vt=X.length;He<vt;He++){const Et=X[He],Ft=Et.object,dn=Et.geometry,xt=Et.material,Ge=Et.group;if(xt.side===Cn&&Ft.layers.test(te.layers)){const Ai=xt.side;xt.side=yn,xt.needsUpdate=!0,Vr(Ft,ee,te,dn,xt,Ge),xt.side=Ai,xt.needsUpdate=!0,Je=!0}}Je===!0&&(N.updateMultisampleRenderTarget(be),N.updateRenderTargetMipmap(be))}_.setRenderTarget(ke),_.setClearColor(U,H),nt!==void 0&&(te.viewport=nt),_.toneMapping=Re}function Jn(P,X,ee){const te=X.isScene===!0?X.overrideMaterial:null;for(let K=0,be=P.length;K<be;K++){const xe=P[K],ke=xe.object,Re=xe.geometry,nt=te===null?xe.material:te,Je=xe.group;ke.layers.test(ee.layers)&&Vr(ke,X,ee,Re,nt,Je)}}function Vr(P,X,ee,te,K,be){P.onBeforeRender(_,X,ee,te,K,be),P.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(_,X,ee,te,P,be),K.transparent===!0&&K.side===Cn&&K.forceSinglePass===!1?(K.side=yn,K.needsUpdate=!0,_.renderBufferDirect(ee,X,te,K,P,be),K.side=Mi,K.needsUpdate=!0,_.renderBufferDirect(ee,X,te,K,P,be),K.side=Cn):_.renderBufferDirect(ee,X,te,K,P,be),P.onAfterRender(_,X,ee,te,K,be)}function Ka(P,X,ee){X.isScene!==!0&&(X=Ne);const te=Ke.get(P),K=p.state.lights,be=p.state.shadowsArray,xe=K.state.version,ke=Be.getParameters(P,K.state,be,X,ee),Re=Be.getProgramCacheKey(ke);let nt=te.programs;te.environment=P.isMeshStandardMaterial?X.environment:null,te.fog=X.fog,te.envMap=(P.isMeshStandardMaterial?Z:R).get(P.envMap||te.environment),te.envMapRotation=te.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,nt===void 0&&(P.addEventListener("dispose",tt),nt=new Map,te.programs=nt);let Je=nt.get(Re);if(Je!==void 0){if(te.currentProgram===Je&&te.lightsStateVersion===xe)return Hs(P,ke),Je}else ke.uniforms=Be.getUniforms(P),P.onBeforeCompile(ke,_),Je=Be.acquireProgram(ke,Re),nt.set(Re,Je),te.uniforms=ke.uniforms;const He=te.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(He.clippingPlanes=ge.uniform),Hs(P,ke),te.needsLights=qo(P),te.lightsStateVersion=xe,te.needsLights&&(He.ambientLightColor.value=K.state.ambient,He.lightProbe.value=K.state.probe,He.directionalLights.value=K.state.directional,He.directionalLightShadows.value=K.state.directionalShadow,He.spotLights.value=K.state.spot,He.spotLightShadows.value=K.state.spotShadow,He.rectAreaLights.value=K.state.rectArea,He.ltc_1.value=K.state.rectAreaLTC1,He.ltc_2.value=K.state.rectAreaLTC2,He.pointLights.value=K.state.point,He.pointLightShadows.value=K.state.pointShadow,He.hemisphereLights.value=K.state.hemi,He.directionalShadowMap.value=K.state.directionalShadowMap,He.directionalShadowMatrix.value=K.state.directionalShadowMatrix,He.spotShadowMap.value=K.state.spotShadowMap,He.spotLightMatrix.value=K.state.spotLightMatrix,He.spotLightMap.value=K.state.spotLightMap,He.pointShadowMap.value=K.state.pointShadowMap,He.pointShadowMatrix.value=K.state.pointShadowMatrix),te.currentProgram=Je,te.uniformsList=null,Je}function Wr(P){if(P.uniformsList===null){const X=P.currentProgram.getUniforms();P.uniformsList=Ol.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function Hs(P,X){const ee=Ke.get(P);ee.outputColorSpace=X.outputColorSpace,ee.batching=X.batching,ee.batchingColor=X.batchingColor,ee.instancing=X.instancing,ee.instancingColor=X.instancingColor,ee.instancingMorph=X.instancingMorph,ee.skinning=X.skinning,ee.morphTargets=X.morphTargets,ee.morphNormals=X.morphNormals,ee.morphColors=X.morphColors,ee.morphTargetsCount=X.morphTargetsCount,ee.numClippingPlanes=X.numClippingPlanes,ee.numIntersection=X.numClipIntersection,ee.vertexAlphas=X.vertexAlphas,ee.vertexTangents=X.vertexTangents,ee.toneMapping=X.toneMapping}function jr(P,X,ee,te,K){X.isScene!==!0&&(X=Ne),N.resetTextureUnits();const be=X.fog,xe=te.isMeshStandardMaterial?X.environment:null,ke=S===null?_.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Sn,Re=(te.isMeshStandardMaterial?Z:R).get(te.envMap||xe),nt=te.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Je=!!ee.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),He=!!ee.morphAttributes.position,vt=!!ee.morphAttributes.normal,Et=!!ee.morphAttributes.color;let Ft=fa;te.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Ft=_.toneMapping);const dn=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,xt=dn!==void 0?dn.length:0,Ge=Ke.get(te),Ai=p.state.lights;if(Y===!0&&(J===!0||P!==x)){const kn=P===x&&te.id===y;ge.setState(te,P,kn)}let yt=!1;te.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Ai.state.version||Ge.outputColorSpace!==ke||K.isBatchedMesh&&Ge.batching===!1||!K.isBatchedMesh&&Ge.batching===!0||K.isBatchedMesh&&Ge.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ge.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ge.instancing===!1||!K.isInstancedMesh&&Ge.instancing===!0||K.isSkinnedMesh&&Ge.skinning===!1||!K.isSkinnedMesh&&Ge.skinning===!0||K.isInstancedMesh&&Ge.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ge.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ge.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ge.instancingMorph===!1&&K.morphTexture!==null||Ge.envMap!==Re||te.fog===!0&&Ge.fog!==be||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ge.numPlanes||Ge.numIntersection!==ge.numIntersection)||Ge.vertexAlphas!==nt||Ge.vertexTangents!==Je||Ge.morphTargets!==He||Ge.morphNormals!==vt||Ge.morphColors!==Et||Ge.toneMapping!==Ft||Ge.morphTargetsCount!==xt)&&(yt=!0):(yt=!0,Ge.__version=te.version);let Zn=Ge.currentProgram;yt===!0&&(Zn=Ka(te,X,K));let va=!1,xn=!1,xa=!1;const gt=Zn.getUniforms(),Fn=Ge.uniforms;if(We.useProgram(Zn.program)&&(va=!0,xn=!0,xa=!0),te.id!==y&&(y=te.id,xn=!0),va||x!==P){We.buffers.depth.getReversed()?($.copy(P.projectionMatrix),Zg($),Qg($),gt.setValue(W,"projectionMatrix",$)):gt.setValue(W,"projectionMatrix",P.projectionMatrix),gt.setValue(W,"viewMatrix",P.matrixWorldInverse);const zi=gt.map.cameraPosition;zi!==void 0&&zi.setValue(W,ce.setFromMatrixPosition(P.matrixWorld)),et.logarithmicDepthBuffer&&gt.setValue(W,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&gt.setValue(W,"isOrthographic",P.isOrthographicCamera===!0),x!==P&&(x=P,xn=!0,xa=!0)}if(K.isSkinnedMesh){gt.setOptional(W,K,"bindMatrix"),gt.setOptional(W,K,"bindMatrixInverse");const kn=K.skeleton;kn&&(kn.boneTexture===null&&kn.computeBoneTexture(),gt.setValue(W,"boneTexture",kn.boneTexture,N))}K.isBatchedMesh&&(gt.setOptional(W,K,"batchingTexture"),gt.setValue(W,"batchingTexture",K._matricesTexture,N),gt.setOptional(W,K,"batchingIdTexture"),gt.setValue(W,"batchingIdTexture",K._indirectTexture,N),gt.setOptional(W,K,"batchingColorTexture"),K._colorsTexture!==null&&gt.setValue(W,"batchingColorTexture",K._colorsTexture,N));const _a=ee.morphAttributes;if((_a.position!==void 0||_a.normal!==void 0||_a.color!==void 0)&&Ye.update(K,ee,Zn),(xn||Ge.receiveShadow!==K.receiveShadow)&&(Ge.receiveShadow=K.receiveShadow,gt.setValue(W,"receiveShadow",K.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(Fn.envMap.value=Re,Fn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&X.environment!==null&&(Fn.envMapIntensity.value=X.environmentIntensity),xn&&(gt.setValue(W,"toneMappingExposure",_.toneMappingExposure),Ge.needsLights&&mu(Fn,xa),be&&te.fog===!0&&Pe.refreshFogUniforms(Fn,be),Pe.refreshMaterialUniforms(Fn,te,F,z,p.state.transmissionRenderTarget[P.id]),Ol.upload(W,Wr(Ge),Fn,N)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Ol.upload(W,Wr(Ge),Fn,N),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&gt.setValue(W,"center",K.center),gt.setValue(W,"modelViewMatrix",K.modelViewMatrix),gt.setValue(W,"normalMatrix",K.normalMatrix),gt.setValue(W,"modelMatrix",K.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){const kn=te.uniformsGroups;for(let zi=0,di=kn.length;zi<di;zi++){const qr=kn[zi];q.update(qr,Zn),q.bind(qr,Zn)}}return Zn}function mu(P,X){P.ambientLightColor.needsUpdate=X,P.lightProbe.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function qo(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(P,X,ee){Ke.get(P.texture).__webglTexture=X,Ke.get(P.depthTexture).__webglTexture=ee;const te=Ke.get(P);te.__hasExternalTextures=!0,te.__autoAllocateDepthBuffer=ee===void 0,te.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,X){const ee=Ke.get(P);ee.__webglFramebuffer=X,ee.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(P,X=0,ee=0){S=P,w=X,T=ee;let te=!0,K=null,be=!1,xe=!1;if(P){const Re=Ke.get(P);if(Re.__useDefaultFramebuffer!==void 0)We.bindFramebuffer(W.FRAMEBUFFER,null),te=!1;else if(Re.__webglFramebuffer===void 0)N.setupRenderTarget(P);else if(Re.__hasExternalTextures)N.rebindTextures(P,Ke.get(P.texture).__webglTexture,Ke.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const He=P.depthTexture;if(Re.__boundDepthTexture!==He){if(He!==null&&Ke.has(He)&&(P.width!==He.image.width||P.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(P)}}const nt=P.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(xe=!0);const Je=Ke.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Je[X])?K=Je[X][ee]:K=Je[X],be=!0):P.samples>0&&N.useMultisampledRTT(P)===!1?K=Ke.get(P).__webglMultisampledFramebuffer:Array.isArray(Je)?K=Je[ee]:K=Je,A.copy(P.viewport),D.copy(P.scissor),L=P.scissorTest}else A.copy(V).multiplyScalar(F).floor(),D.copy(Q).multiplyScalar(F).floor(),L=se;if(We.bindFramebuffer(W.FRAMEBUFFER,K)&&te&&We.drawBuffers(P,K),We.viewport(A),We.scissor(D),We.setScissorTest(L),be){const Re=Ke.get(P.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+X,Re.__webglTexture,ee)}else if(xe){const Re=Ke.get(P.texture),nt=X||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Re.__webglTexture,ee||0,nt)}y=-1},this.readRenderTargetPixels=function(P,X,ee,te,K,be,xe){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Ke.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&xe!==void 0&&(ke=ke[xe]),ke){We.bindFramebuffer(W.FRAMEBUFFER,ke);try{const Re=P.texture,nt=Re.format,Je=Re.type;if(!et.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-te&&ee>=0&&ee<=P.height-K&&W.readPixels(X,ee,te,K,Ze.convert(nt),Ze.convert(Je),be)}finally{const Re=S!==null?Ke.get(S).__webglFramebuffer:null;We.bindFramebuffer(W.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(P,X,ee,te,K,be,xe){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Ke.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&xe!==void 0&&(ke=ke[xe]),ke){const Re=P.texture,nt=Re.format,Je=Re.type;if(!et.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=P.width-te&&ee>=0&&ee<=P.height-K){We.bindFramebuffer(W.FRAMEBUFFER,ke);const He=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,He),W.bufferData(W.PIXEL_PACK_BUFFER,be.byteLength,W.STREAM_READ),W.readPixels(X,ee,te,K,Ze.convert(nt),Ze.convert(Je),0);const vt=S!==null?Ke.get(S).__webglFramebuffer:null;We.bindFramebuffer(W.FRAMEBUFFER,vt);const Et=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Jg(W,Et,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,He),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,be),W.deleteBuffer(He),W.deleteSync(Et),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,X=null,ee=0){P.isTexture!==!0&&(ho("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,P=arguments[1]);const te=Math.pow(2,-ee),K=Math.floor(P.image.width*te),be=Math.floor(P.image.height*te),xe=X!==null?X.x:0,ke=X!==null?X.y:0;N.setTexture2D(P,0),W.copyTexSubImage2D(W.TEXTURE_2D,ee,0,0,xe,ke,K,be),We.unbindTexture()},this.copyTextureToTexture=function(P,X,ee=null,te=null,K=0){P.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture function signature has changed."),te=arguments[0]||null,P=arguments[1],X=arguments[2],K=arguments[3]||0,ee=null);let be,xe,ke,Re,nt,Je,He,vt,Et;const Ft=P.isCompressedTexture?P.mipmaps[K]:P.image;ee!==null?(be=ee.max.x-ee.min.x,xe=ee.max.y-ee.min.y,ke=ee.isBox3?ee.max.z-ee.min.z:1,Re=ee.min.x,nt=ee.min.y,Je=ee.isBox3?ee.min.z:0):(be=Ft.width,xe=Ft.height,ke=Ft.depth||1,Re=0,nt=0,Je=0),te!==null?(He=te.x,vt=te.y,Et=te.z):(He=0,vt=0,Et=0);const dn=Ze.convert(X.format),xt=Ze.convert(X.type);let Ge;X.isData3DTexture?(N.setTexture3D(X,0),Ge=W.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(N.setTexture2DArray(X,0),Ge=W.TEXTURE_2D_ARRAY):(N.setTexture2D(X,0),Ge=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);const Ai=W.getParameter(W.UNPACK_ROW_LENGTH),yt=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Zn=W.getParameter(W.UNPACK_SKIP_PIXELS),va=W.getParameter(W.UNPACK_SKIP_ROWS),xn=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Ft.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ft.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Re),W.pixelStorei(W.UNPACK_SKIP_ROWS,nt),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Je);const xa=P.isDataArrayTexture||P.isData3DTexture,gt=X.isDataArrayTexture||X.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const Fn=Ke.get(P),_a=Ke.get(X),kn=Ke.get(Fn.__renderTarget),zi=Ke.get(_a.__renderTarget);We.bindFramebuffer(W.READ_FRAMEBUFFER,kn.__webglFramebuffer),We.bindFramebuffer(W.DRAW_FRAMEBUFFER,zi.__webglFramebuffer);for(let di=0;di<ke;di++)xa&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ke.get(P).__webglTexture,K,Je+di),P.isDepthTexture?(gt&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ke.get(X).__webglTexture,K,Et+di),W.blitFramebuffer(Re,nt,be,xe,He,vt,be,xe,W.DEPTH_BUFFER_BIT,W.NEAREST)):gt?W.copyTexSubImage3D(Ge,K,He,vt,Et+di,Re,nt,be,xe):W.copyTexSubImage2D(Ge,K,He,vt,Et+di,Re,nt,be,xe);We.bindFramebuffer(W.READ_FRAMEBUFFER,null),We.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else gt?P.isDataTexture||P.isData3DTexture?W.texSubImage3D(Ge,K,He,vt,Et,be,xe,ke,dn,xt,Ft.data):X.isCompressedArrayTexture?W.compressedTexSubImage3D(Ge,K,He,vt,Et,be,xe,ke,dn,Ft.data):W.texSubImage3D(Ge,K,He,vt,Et,be,xe,ke,dn,xt,Ft):P.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,K,He,vt,be,xe,dn,xt,Ft.data):P.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,K,He,vt,Ft.width,Ft.height,dn,Ft.data):W.texSubImage2D(W.TEXTURE_2D,K,He,vt,be,xe,dn,xt,Ft);W.pixelStorei(W.UNPACK_ROW_LENGTH,Ai),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,yt),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Zn),W.pixelStorei(W.UNPACK_SKIP_ROWS,va),W.pixelStorei(W.UNPACK_SKIP_IMAGES,xn),K===0&&X.generateMipmaps&&W.generateMipmap(Ge),We.unbindTexture()},this.copyTextureToTexture3D=function(P,X,ee=null,te=null,K=0){return P.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ee=arguments[0]||null,te=arguments[1]||null,P=arguments[2],X=arguments[3],K=arguments[4]||0),ho('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,X,ee,te,K)},this.initRenderTarget=function(P){Ke.get(P).__webglFramebuffer===void 0&&N.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?N.setTextureCube(P,0):P.isData3DTexture?N.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?N.setTexture2DArray(P,0):N.setTexture2D(P,0),We.unbindTexture()},this.resetState=function(){w=0,T=0,S=null,We.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}class gr extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class xd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ac,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let a=0,s=this.stride;a<s;a++)this.array[e+a]=t.array[n+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const On=new I;class Rr{constructor(e,t,n,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ii(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ii(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ii(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ii(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),a=Lt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this}setXYZW(e,t,n,a,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),a=Lt(a,this.array),s=Lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Rr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class za extends xi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let sr;const $r=new I,rr=new I,or=new I,lr=new _e,eo=new _e,u0=new we,gl=new I,to=new I,bl=new I,Qf=new _e,ju=new _e,$f=new _e;class Rc extends Ht{constructor(e=new za){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new It;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xd(t,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new Rr(n,3,0,!1)),sr.setAttribute("uv",new Rr(n,2,3,!1))}this.geometry=sr,this.material=e,this.center=new _e(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),u0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-or.z);const n=this.material.rotation;let a,s;n!==0&&(s=Math.cos(n),a=Math.sin(n));const r=this.center;vl(gl.set(-.5,-.5,0),or,r,rr,a,s),vl(to.set(.5,-.5,0),or,r,rr,a,s),vl(bl.set(.5,.5,0),or,r,rr,a,s),Qf.set(0,0),ju.set(1,0),$f.set(1,1);let o=e.ray.intersectTriangle(gl,to,bl,!1,$r);if(o===null&&(vl(to.set(-.5,.5,0),or,r,rr,a,s),ju.set(0,1),o=e.ray.intersectTriangle(gl,bl,to,!1,$r),o===null))return;const l=e.ray.origin.distanceTo($r);l<e.near||l>e.far||t.push({distance:l,point:$r.clone(),uv:qn.getInterpolation($r,gl,to,bl,Qf,ju,$f,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function vl(i,e,t,n,a,s){lr.subVectors(i,t).addScalar(.5).multiply(n),a!==void 0?(eo.x=s*lr.x-a*lr.y,eo.y=a*lr.x+s*lr.y):eo.copy(lr),i.copy(e),i.x+=eo.x,i.y+=eo.y,i.applyMatrix4(u0)}const ep=new I,tp=new Mt,np=new Mt,Z_=new I,ip=new we,xl=new I,qu=new Ti,ap=new we,Xu=new Ps;class h0 extends Bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gh,this.bindMatrix=new we,this.bindMatrixInverse=new we,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xl),this.boundingBox.expandByPoint(xl)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ti),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xl),this.boundingSphere.expandByPoint(xl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,a=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qu.copy(this.boundingSphere),qu.applyMatrix4(a),e.ray.intersectsSphere(qu)!==!1&&(ap.copy(a).invert(),Xu.copy(e.ray).applyMatrix4(ap),!(this.boundingBox!==null&&Xu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Xu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,a=t.count;n<a;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===gh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===km?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,a=this.geometry;tp.fromBufferAttribute(a.attributes.skinIndex,e),np.fromBufferAttribute(a.attributes.skinWeight,e),ep.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const r=np.getComponent(s);if(r!==0){const o=tp.getComponent(s);ip.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Z_.copy(ep).applyMatrix4(ip),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class _d extends Ht{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ha extends un{constructor(e=null,t=1,n=1,a,s,r,o,l,c=Ut,u=Ut,h,d){super(null,r,o,l,c,u,a,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const sp=new we,Q_=new we;class $c{constructor(e=[],t=[]){this.uuid=ki(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,a=this.bones.length;n<a;n++)this.boneInverses.push(new we)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new we;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,a=this.boneTexture;for(let s=0,r=e.length;s<r;s++){const o=e[s]?e[s].matrixWorld:Q_;sp.multiplyMatrices(o,t[s]),sp.toArray(n,s*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new $c(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ha(t,e,e,cn,Kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const a=this.bones[t];if(a.name===e)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,a=e.bones.length;n<a;n++){const s=e.bones[n];let r=t[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new _d),this.bones.push(r),this.boneInverses.push(new we().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let a=0,s=t.length;a<s;a++){const r=t[a];e.bones.push(r.uuid);const o=n[a];e.boneInverses.push(o.toArray())}return e}}class Pc extends Dt{constructor(e,t,n,a=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const cr=new we,rp=new we,_l=[],op=new li,$_=new we,no=new Bt,io=new Ti;class Md extends Bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<n;a++)this.setMatrixAt(a,$_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),op.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(op)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),io.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,a=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=a[r+o]}raycast(e,t){const n=this.matrixWorld,a=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(n),e.ray.intersectsSphere(io)!==!1))for(let s=0;s<a;s++){this.getMatrixAt(s,cr),rp.multiplyMatrices(n,cr),no.matrixWorld=rp,no.raycast(e,_l);for(let r=0,o=_l.length;r<o;r++){const l=_l[r];l.instanceId=s,l.object=this,t.push(l)}_l.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,a=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ha(new Float32Array(a*this.count),a,this.count,Nr,Kn));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=a*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class yd extends xi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Cc=new I,Lc=new I,lp=new we,ao=new Ps,Ml=new Ti,Ku=new I,cp=new I;class eu extends Ht{constructor(e=new It,t=new yd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let a=1,s=t.count;a<s;a++)Cc.fromBufferAttribute(t,a-1),Lc.fromBufferAttribute(t,a),n[a]=n[a-1],n[a]+=Cc.distanceTo(Lc);e.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,a=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(a),Ml.radius+=s,e.ray.intersectsSphere(Ml)===!1)return;lp.copy(a).invert(),ao.copy(e.ray).applyMatrix4(lp);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let b=f,m=g-1;b<m;b+=c){const p=u.getX(b),v=u.getX(b+1),M=yl(this,e,ao,l,p,v);M&&t.push(M)}if(this.isLineLoop){const b=u.getX(g-1),m=u.getX(f),p=yl(this,e,ao,l,b,m);p&&t.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let b=f,m=g-1;b<m;b+=c){const p=yl(this,e,ao,l,b,b+1);p&&t.push(p)}if(this.isLineLoop){const b=yl(this,e,ao,l,g-1,f);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function yl(i,e,t,n,a,s){const r=i.geometry.attributes.position;if(Cc.fromBufferAttribute(r,a),Lc.fromBufferAttribute(r,s),t.distanceSqToSegment(Cc,Lc,Ku,cp)>n)return;Ku.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ku);if(!(l<e.near||l>e.far))return{distance:l,point:cp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const up=new I,hp=new I;class d0 extends eu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let a=0,s=t.count;a<s;a+=2)up.fromBufferAttribute(t,a),hp.fromBufferAttribute(t,a+1),n[a]=a===0?0:n[a-1],n[a+1]=n[a]+up.distanceTo(hp);e.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class f0 extends eu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Sd extends xi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const dp=new we,Th=new Ps,Sl=new Ti,wl=new I;class wd extends Ht{constructor(e=new It,t=new Sd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,a=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(a),Sl.radius+=s,e.ray.intersectsSphere(Sl)===!1)return;dp.copy(a).invert(),Th.copy(e.ray).applyMatrix4(dp);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,b=f;g<b;g++){const m=c.getX(g);wl.fromBufferAttribute(h,m),fp(wl,m,l,a,e,t,this)}}else{const d=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let g=d,b=f;g<b;g++)wl.fromBufferAttribute(h,g),fp(wl,g,l,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function fp(i,e,t,n,a,s,r){const o=Th.distanceSqToPoint(i);if(o<t){const l=new I;Th.closestPointToPoint(i,l),l.applyMatrix4(n);const c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class p0 extends un{constructor(e,t,n,a,s,r,o,l,c){super(e,t,n,a,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class m0{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,a=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(a),t.push(s),a=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let a=0;const s=n.length;let r;t?r=t:r=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(a=Math.floor(o+(l-o)/2),c=n[a]-r,c<0)o=a+1;else if(c>0)l=a-1;else{l=a;break}if(a=l,n[a]===r)return a/(s-1);const u=n[a],d=n[a+1]-u,f=(r-u)/d;return(a+f)/(s-1)}getTangent(e,t){let a=e-1e-4,s=e+1e-4;a<0&&(a=0),s>1&&(s=1);const r=this.getPoint(a),o=this.getPoint(s),l=t||(r.isVector2?new _e:new I);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new I,a=[],s=[],r=[],o=new I,l=new we;for(let f=0;f<=e;f++){const g=f/e;a[f]=this.getTangentAt(g,new I)}s[0]=new I,r[0]=new I;let c=Number.MAX_VALUE;const u=Math.abs(a[0].x),h=Math.abs(a[0].y),d=Math.abs(a[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(a[0],n).normalize(),s[0].crossVectors(a[0],o),r[0].crossVectors(a[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(a[f-1],a[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(on(a[f-1].dot(a[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}r[f].crossVectors(a[f],s[f])}if(t===!0){let f=Math.acos(on(s[0].dot(s[e]),-1,1));f/=e,a[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(a[g],f*g)),r[g].crossVectors(a[g],s[g])}return{tangents:a,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function Td(){let i=0,e=0,t=0,n=0;function a(s,r,o,l){i=s,e=o,t=-3*s+3*r-2*o-l,n=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,c){a(r,o,c*(o-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,c,u,h){let d=(r-s)/c-(o-s)/(c+u)+(o-r)/u,f=(o-r)/u-(l-r)/(u+h)+(l-o)/h;d*=u,f*=u,a(r,o,d,f)},calc:function(s){const r=s*s,o=r*s;return i+e*s+t*r+n*o}}}const Tl=new I,Yu=new Td,Ju=new Td,Zu=new Td;class Ed extends m0{constructor(e=[],t=!1,n="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=a}getPoint(e,t=new I){const n=t,a=this.points,s=a.length,r=(s-(this.closed?0:1))*e;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=a[(o-1)%s]:(Tl.subVectors(a[0],a[1]).add(a[0]),c=Tl);const h=a[o%s],d=a[(o+1)%s];if(this.closed||o+2<s?u=a[(o+2)%s]:(Tl.subVectors(a[s-1],a[s-2]).add(a[s-1]),u=Tl),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),b=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Yu.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,b,m),Ju.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,b,m),Zu.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,b,m)}else this.curveType==="catmullrom"&&(Yu.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Ju.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Zu.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Yu.calc(l),Ju.calc(l),Zu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const a=e.points[t];this.points.push(new I().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class tu extends It{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,n=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:a},t=Math.floor(t),a=on(a,0,Math.PI*2);const s=[],r=[],o=[],l=[],c=[],u=1/t,h=new I,d=new _e,f=new I,g=new I,b=new I;let m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,b.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(b.x,b.y,b.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),l.push(f.x,f.y,f.z),b.copy(g)}for(let v=0;v<=t;v++){const M=n+v*u*a,_=Math.sin(M),E=Math.cos(M);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*_,h.y=e[w].y,h.z=e[w].x*E,r.push(h.x,h.y,h.z),d.x=v/t,d.y=w/(e.length-1),o.push(d.x,d.y);const T=l[3*w+0]*_,S=l[3*w+1],y=l[3*w+0]*E;c.push(T,S,y)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){const _=M+v*e.length,E=_,w=_+e.length,T=_+e.length+1,S=_+1;s.push(E,w,S),s.push(T,S,w)}this.setIndex(s),this.setAttribute("position",new Gt(r,3)),this.setAttribute("uv",new Gt(o,2)),this.setAttribute("normal",new Gt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tu(e.points,e.segments,e.phiStart,e.phiLength)}}class nu extends It{constructor(e=[],t=[],n=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:a};const s=[],r=[];o(a),c(n),u(),this.setAttribute("position",new Gt(s,3)),this.setAttribute("normal",new Gt(s.slice(),3)),this.setAttribute("uv",new Gt(r,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const M=new I,_=new I,E=new I;for(let w=0;w<t.length;w+=3)f(t[w+0],M),f(t[w+1],_),f(t[w+2],E),l(M,_,E,v)}function l(v,M,_,E){const w=E+1,T=[];for(let S=0;S<=w;S++){T[S]=[];const y=v.clone().lerp(_,S/w),x=M.clone().lerp(_,S/w),A=w-S;for(let D=0;D<=A;D++)D===0&&S===w?T[S][D]=y:T[S][D]=y.clone().lerp(x,D/A)}for(let S=0;S<w;S++)for(let y=0;y<2*(w-S)-1;y++){const x=Math.floor(y/2);y%2===0?(d(T[S][x+1]),d(T[S+1][x]),d(T[S][x])):(d(T[S][x+1]),d(T[S+1][x+1]),d(T[S+1][x]))}}function c(v){const M=new I;for(let _=0;_<s.length;_+=3)M.x=s[_+0],M.y=s[_+1],M.z=s[_+2],M.normalize().multiplyScalar(v),s[_+0]=M.x,s[_+1]=M.y,s[_+2]=M.z}function u(){const v=new I;for(let M=0;M<s.length;M+=3){v.x=s[M+0],v.y=s[M+1],v.z=s[M+2];const _=m(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;r.push(_,1-E)}g(),h()}function h(){for(let v=0;v<r.length;v+=6){const M=r[v+0],_=r[v+2],E=r[v+4],w=Math.max(M,_,E),T=Math.min(M,_,E);w>.9&&T<.1&&(M<.2&&(r[v+0]+=1),_<.2&&(r[v+2]+=1),E<.2&&(r[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,M){const _=v*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function g(){const v=new I,M=new I,_=new I,E=new I,w=new _e,T=new _e,S=new _e;for(let y=0,x=0;y<s.length;y+=9,x+=6){v.set(s[y+0],s[y+1],s[y+2]),M.set(s[y+3],s[y+4],s[y+5]),_.set(s[y+6],s[y+7],s[y+8]),w.set(r[x+0],r[x+1]),T.set(r[x+2],r[x+3]),S.set(r[x+4],r[x+5]),E.copy(v).add(M).add(_).divideScalar(3);const A=m(E);b(w,x+0,v,A),b(T,x+2,M,A),b(S,x+4,_,A)}}function b(v,M,_,E){E<0&&v.x===1&&(r[M]=v.x-1),_.x===0&&_.z===0&&(r[M]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nu(e.vertices,e.indices,e.radius,e.details)}}class iu extends nu{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,a=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-n,0,-a,n,0,a,-n,0,a,n,-a,-n,0,-a,n,0,a,-n,0,a,n,0,-n,0,-a,n,0,-a,-n,0,a,n,0,a],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new iu(e.radius,e.detail)}}const El=new I,Al=new I,Qu=new I,Rl=new qn;class g0 extends It{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const a=Math.pow(10,4),s=Math.cos(vr*t),r=e.getIndex(),o=e.getAttribute("position"),l=r?r.count:o.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d={},f=[];for(let g=0;g<l;g+=3){r?(c[0]=r.getX(g),c[1]=r.getX(g+1),c[2]=r.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:b,b:m,c:p}=Rl;if(b.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Rl.getNormal(Qu),h[0]=`${Math.round(b.x*a)},${Math.round(b.y*a)},${Math.round(b.z*a)}`,h[1]=`${Math.round(m.x*a)},${Math.round(m.y*a)},${Math.round(m.z*a)}`,h[2]=`${Math.round(p.x*a)},${Math.round(p.y*a)},${Math.round(p.z*a)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let v=0;v<3;v++){const M=(v+1)%3,_=h[v],E=h[M],w=Rl[u[v]],T=Rl[u[M]],S=`${_}_${E}`,y=`${E}_${_}`;y in d&&d[y]?(Qu.dot(d[y].normal)<=s&&(f.push(w.x,w.y,w.z),f.push(T.x,T.y,T.z)),d[y]=null):S in d||(d[S]={index0:c[v],index1:c[M],normal:Qu.clone()})}}for(const g in d)if(d[g]){const{index0:b,index1:m}=d[g];El.fromBufferAttribute(o,b),Al.fromBufferAttribute(o,m),f.push(El.x,El.y,El.z),f.push(Al.x,Al.y,Al.z)}this.setAttribute("position",new Gt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Po extends It{constructor(e=1,t=32,n=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const u=[],h=new I,d=new I,f=[],g=[],b=[],m=[];for(let p=0;p<=n;p++){const v=[],M=p/n;let _=0;p===0&&r===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){const w=E/t;h.x=-e*Math.cos(a+w*s)*Math.sin(r+M*o),h.y=e*Math.cos(r+M*o),h.z=e*Math.sin(a+w*s)*Math.sin(r+M*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),b.push(d.x,d.y,d.z),m.push(w+_,1-M),v.push(c++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){const M=u[p][v+1],_=u[p][v],E=u[p+1][v],w=u[p+1][v+1];(p!==0||r>0)&&f.push(M,_,w),(p!==n-1||l<Math.PI)&&f.push(_,E,w)}this.setIndex(f),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(b,3)),this.setAttribute("uv",new Gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Po(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class au extends It{constructor(e=1,t=.4,n=12,a=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:a,arc:s},n=Math.floor(n),a=Math.floor(a);const r=[],o=[],l=[],c=[],u=new I,h=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=a;g++){const b=g/a*s,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(b),h.y=(e+t*Math.cos(m))*Math.sin(b),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/a),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=a;g++){const b=(a+1)*f+g-1,m=(a+1)*(f-1)+g-1,p=(a+1)*(f-1)+g,v=(a+1)*f+g;r.push(b,m,v),r.push(m,p,v)}this.setIndex(r),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(l,3)),this.setAttribute("uv",new Gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new au(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class b0 extends Wt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Oa extends xi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cd,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Oi extends Oa{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return on(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function Pl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function eM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function tM(i){function e(a,s){return i[a]-i[s]}const t=i.length,n=new Array(t);for(let a=0;a!==t;++a)n[a]=a;return n.sort(e),n}function pp(i,e,t){const n=i.length,a=new i.constructor(n);for(let s=0,r=0;r!==n;++s){const o=t[s]*e;for(let l=0;l!==e;++l)a[r++]=i[o+l]}return a}function v0(i,e,t,n){let a=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[a++];if(s===void 0)return;let r=s[n];if(r!==void 0)if(Array.isArray(r))do r=s[n],r!==void 0&&(e.push(s.time),t.push.apply(t,r)),s=i[a++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[n],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=i[a++];while(s!==void 0);else do r=s[n],r!==void 0&&(e.push(s.time),t.push(r)),s=i[a++];while(s!==void 0)}class Or{constructor(e,t,n,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,a=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<a)){for(let o=n+2;;){if(a===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=a,a=t[++n],e<a)break e}r=t.length;break t}if(!(e>=s)){const o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(a=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}for(;n<r;){const o=n+r>>>1;e<t[o]?r=o:n=o+1}if(a=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,a)}return this.interpolate_(n,s,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,a=this.valueSize,s=e*a;for(let r=0;r!==a;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class x0 extends Or{constructor(e,t,n,a){super(e,t,n,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bh,endingEnd:bh}}intervalChanged_(e,t,n){const a=this.parameterPositions;let s=e-2,r=e+1,o=a[s],l=a[r];if(o===void 0)switch(this.getSettings_().endingStart){case vh:s=e,o=2*t-n;break;case xh:s=a.length-2,o=t+a[s]-a[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:r=e,l=2*n-t;break;case xh:r=1,l=n+a[1]-a[0];break;default:r=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=r*u}interpolate_(e,t,n,a){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(a-t),b=g*g,m=b*g,p=-d*m+2*d*b-d*g,v=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*b+.5*g,_=f*m-f*b;for(let E=0;E!==o;++E)s[E]=p*r[u+E]+v*r[c+E]+M*r[l+E]+_*r[h+E];return s}}class _0 extends Or{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(a-t),h=1-u;for(let d=0;d!==o;++d)s[d]=r[c+d]*h+r[l+d]*u;return s}}class M0 extends Or{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e){return this.copySampleValue_(e-1)}}class Bi{constructor(e,t,n,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pl(t,this.TimeBufferType),this.values=Pl(n,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Pl(e.times,Array),values:Pl(e.values,Array)};const a=e.getInterpolation();a!==e.DefaultInterpolation&&(n.interpolation=a)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new M0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new x0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wr:t=this.InterpolantFactoryMethodDiscrete;break;case Tr:t=this.InterpolantFactoryMethodLinear;break;case Ul:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return Tr;case this.InterpolantFactoryMethodSmooth:return Ul}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]*=e}return this}trim(e,t){const n=this.times,a=n.length;let s=0,r=a-1;for(;s!==a&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==a){s>=r&&(r=Math.max(r,1),s=r-1);const o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,a=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(a!==void 0&&eM(a))for(let o=0,l=a.length;o!==l;++o){const c=a[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),a=this.getInterpolation()===Ul,s=e.length-1;let r=1;for(let o=1;o<s;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(a)l=!0;else{const h=o*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){const b=t[h+g];if(b!==t[d+g]||b!==t[f+g]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];const h=o*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,a=new n(this.name,e,t);return a.createInterpolant=this.createInterpolant,a}}Bi.prototype.TimeBufferType=Float32Array;Bi.prototype.ValueBufferType=Float32Array;Bi.prototype.DefaultInterpolation=Tr;class Ls extends Bi{constructor(e,t,n){super(e,t,n)}}Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=wr;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;class Ad extends Bi{}Ad.prototype.ValueTypeName="color";class ws extends Bi{}ws.prototype.ValueTypeName="number";class y0 extends Or{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(a-t);let c=e*o;for(let u=c+o;c!==u;c+=4)en.slerpFlat(s,0,r,c-o,r,c,l);return s}}class Ts extends Bi{InterpolantFactoryMethodLinear(e){return new y0(this.times,this.values,this.getValueSize(),e)}}Ts.prototype.ValueTypeName="quaternion";Ts.prototype.InterpolantFactoryMethodSmooth=void 0;class Ds extends Bi{constructor(e,t,n){super(e,t,n)}}Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=wr;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;class Es extends Bi{}Es.prototype.ValueTypeName="vector";class S0{constructor(e="",t=-1,n=[],a=Nm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=a,this.uuid=ki(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,a=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(iM(n[r]).scale(a));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,a={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,r=n.length;s!==r;++s)t.push(Bi.toJSON(n[s]));return a}static CreateFromMorphTargetSequence(e,t,n,a){const s=t.length,r=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const u=tM(l);l=pp(l,1,u),c=pp(c,1,u),!a&&l[0]===0&&(l.push(s),c.push(c[0])),r.push(new ws(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const a=e;n=a.geometry&&a.geometry.animations||a.animations}for(let a=0;a<n.length;a++)if(n[a].name===t)return n[a];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const a={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(s);if(u&&u.length>1){const h=u[1];let d=a[h];d||(a[h]=d=[]),d.push(c)}}const r=[];for(const o in a)r.push(this.CreateFromMorphTargetSequence(o,a[o],t,n));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,g,b){if(f.length!==0){const m=[],p=[];v0(f,m,p,g),m.length!==0&&b.push(new h(d,m,p))}},a=[],s=e.name||"default",r=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let b=0;b<d[g].morphTargets.length;b++)f[d[g].morphTargets[b]]=-1;for(const b in f){const m=[],p=[];for(let v=0;v!==d[g].morphTargets.length;++v){const M=d[g];m.push(M.time),p.push(M.morphTarget===b?1:0)}a.push(new ws(".morphTargetInfluence["+b+"]",m,p))}l=f.length*r}else{const f=".bones["+t[h].name+"]";n(Es,f+".position",d,"pos",a),n(Ts,f+".quaternion",d,"rot",a),n(Es,f+".scale",d,"scl",a)}}return a.length===0?null:new this(s,l,a,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,a=e.length;n!==a;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function nM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ws;case"vector":case"vector2":case"vector3":case"vector4":return Es;case"color":return Ad;case"quaternion":return Ts;case"bool":case"boolean":return Ls;case"string":return Ds}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function iM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=nM(i.type);if(i.times===void 0){const t=[],n=[];v0(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const ha={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class w0{constructor(e,t,n){const a=this;let s=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,s===!1&&a.onStart!==void 0&&a.onStart(u,r,o),s=!0},this.itemEnd=function(u){r++,a.onProgress!==void 0&&a.onProgress(u,r,o),r===o&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(u){a.onError!==void 0&&a.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const T0=new w0;class Xa{constructor(e){this.manager=e!==void 0?e:T0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(a,s){n.load(e,a,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Xa.DEFAULT_MATERIAL_NAME="__DEFAULT";const aa={};class aM extends Error{constructor(e,t){super(e),this.response=t}}class Co extends Xa{constructor(e){super(e)}load(e,t,n,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=ha.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(aa[e]!==void 0){aa[e].push({onLoad:t,onProgress:n,onError:a});return}aa[e]=[],aa[e].push({onLoad:t,onProgress:n,onError:a});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=aa[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let b=0;const m=new ReadableStream({start(p){v();function v(){h.read().then(({done:M,value:_})=>{if(M)p.close();else{b+=_.byteLength;const E=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:f});for(let w=0,T=u.length;w<T;w++){const S=u[w];S.onProgress&&S.onProgress(E)}p.enqueue(_),v()}},M=>{p.error(M)})}}});return new Response(m)}else throw new aM(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o===void 0)return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{ha.add(e,c);const u=aa[e];delete aa[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{const u=aa[e];if(u===void 0)throw this.manager.itemError(e),c;delete aa[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class E0 extends Xa{constructor(e){super(e)}load(e,t,n,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=ha.get(e);if(r!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r;const o=Ao("img");function l(){u(),ha.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){u(),a&&a(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}}class Rd extends Xa{constructor(e){super(e)}load(e,t,n,a){const s=new un,r=new E0(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,a),s}}class Ho extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const $u=new we,mp=new I,gp=new I;class Pd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zc,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;mp.setFromMatrixPosition(e.matrixWorld),t.position.copy(mp),gp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gp),t.updateMatrixWorld(),$u.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($u),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($u)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class sM extends Pd{constructor(){super(new Pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Er*2*e.angle*this.focus,a=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||a!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=a,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class A0 extends Ho{constructor(e,t,n=0,a=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=n,this.angle=a,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new sM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const bp=new we,so=new I,eh=new I;class rM extends Pd{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,a=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),so.setFromMatrixPosition(e.matrixWorld),n.position.copy(so),eh.copy(n.position),eh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(eh),n.updateMatrixWorld(),a.makeTranslation(-so.x,-so.y,-so.z),bp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bp)}}class Cd extends Ho{constructor(e,t,n=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=a,this.shadow=new rM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class oM extends Pd{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class su extends Ho{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new oM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class R0 extends Ho{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class _r{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,a=e.length;n<a;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class P0 extends Xa{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=ha.get(e);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{a&&a(c)});return}return setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return ha.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){a&&a(c),ha.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});ha.add(e,l),s.manager.itemStart(e)}}class Ld{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=vp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function vp(){return performance.now()}const Dd="\\[\\]\\.:\\/",lM=new RegExp("["+Dd+"]","g"),Id="[^"+Dd+"]",cM="[^"+Dd.replace("\\.","")+"]",uM=/((?:WC+[\/:])*)/.source.replace("WC",Id),hM=/(WCOD+)?/.source.replace("WCOD",cM),dM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Id),fM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Id),pM=new RegExp("^"+uM+hM+dM+fM+"$"),mM=["material","materials","bones","map"];class gM{constructor(e,t,n){const a=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,a=this._bindings[n];a!==void 0&&a.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=n.length;a!==s;++a)n[a].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Rt{constructor(e,t,n){this.path=t,this.parsedPath=n||Rt.parseTrackName(t),this.node=Rt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Rt.Composite(e,t,n):new Rt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lM,"")}static parseTrackName(e){const t=pM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=n.nodeName&&n.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){const s=n.nodeName.substring(a+1);mM.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,a),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let r=0;r<s.length;r++){const o=s[r];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},a=n(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)e[t++]=n[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,a=t.propertyName;let s=t.propertyIndex;if(e||(e=Rt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[a];if(r===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Rt.Composite=gM;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const xp=new we;class bM{constructor(e,t,n=0,a=1/0){this.ray=new Ps(e,t),this.near=n,this.far=a,this.camera=null,this.layers=new Yc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xp),this}intersectObject(e,t=!0,n=[]){return Eh(e,this,n,t),n.sort(_p),n}intersectObjects(e,t=!0,n=[]){for(let a=0,s=e.length;a<s;a++)Eh(e[a],this,n,t);return n.sort(_p),n}}function _p(i,e){return i.distance-e.distance}function Eh(i,e,t,n){let a=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(a=!1),a===!0&&n===!0){const s=i.children;for(let r=0,o=s.length;r<o;r++)Eh(s[r],e,t,!0)}}class Ah{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(on(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class C0 extends qa{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zc);const vM=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Hc,AddEquation:Da,AddOperation:Im,AdditiveBlending:ri,AgXToneMapping:Kh,AlphaFormat:td,AlwaysCompare:qm,AlwaysDepth:ql,AlwaysStencilFunc:_h,AmbientLight:R0,AnimationClip:S0,ArrayCamera:l0,AttachedBindMode:gh,BackSide:yn,BasicDepthPacking:Om,Bone:_d,BooleanKeyframeTrack:Ls,Box3:li,BoxGeometry:Cs,BufferAttribute:Dt,BufferGeometry:It,ByteType:Qh,Cache:ha,Camera:Jc,CanvasTexture:p0,CatmullRomCurve3:Ed,CineonToneMapping:Xh,ClampToEdgeWrapping:Xn,Clock:Ld,Color:Ue,ColorKeyframeTrack:Ad,ColorManagement:pt,ConstantAlphaFactor:Cm,ConstantColorFactor:Rm,Controls:C0,CubeCamera:$m,CubeReflectionMapping:vs,CubeRefractionMapping:xs,CubeTexture:gd,CubeUVReflectionMapping:Bo,CubicInterpolant:x0,CullFaceBack:fh,CullFaceFront:mm,CullFaceNone:pm,Curve:m0,CustomBlending:Hl,CustomToneMapping:Fm,Data3DTexture:Kc,DataArrayTexture:fd,DataTexture:Ha,DefaultLoadingManager:T0,DepthFormat:hs,DepthStencilFormat:Ms,DepthTexture:Ro,DetachedBindMode:km,DirectionalLight:su,DiscreteInterpolant:M0,DodecahedronGeometry:iu,DoubleSide:Cn,DstAlphaFactor:Sm,DstColorFactor:Tm,EdgesGeometry:g0,EqualCompare:Gm,EqualDepth:Kl,EquirectangularReflectionMapping:Ql,EquirectangularRefractionMapping:$l,Euler:ci,EventDispatcher:qa,FileLoader:Co,Float32BufferAttribute:Gt,FloatType:Kn,FrontSide:Mi,Frustum:Zc,GLSL3:Mh,GreaterCompare:Vm,GreaterDepth:Jl,GreaterEqualCompare:jm,GreaterEqualDepth:Yl,Group:Mn,HalfFloatType:Dn,ImageBitmapLoader:P0,ImageLoader:E0,ImageUtils:Ym,InstancedBufferAttribute:Pc,InstancedMesh:Md,IntType:Gc,InterleavedBuffer:xd,InterleavedBufferAttribute:Rr,Interpolant:Or,InterpolateDiscrete:wr,InterpolateLinear:Tr,InterpolateSmooth:Ul,KeepStencilOp:ss,KeyframeTrack:Bi,LatheGeometry:tu,Layers:Yc,LessCompare:Hm,LessDepth:Xl,LessEqualCompare:ud,LessEqualDepth:bs,Light:Ho,Line:eu,LineBasicMaterial:yd,LineLoop:f0,LineSegments:d0,LinearFilter:wt,LinearInterpolant:_0,LinearMipmapLinearFilter:gi,LinearMipmapNearestFilter:mo,LinearSRGBColorSpace:Sn,LinearToneMapping:jh,LinearTransfer:zo,Loader:Xa,LoaderUtils:_r,LoadingManager:w0,LuminanceAlphaFormat:ad,LuminanceFormat:id,MOUSE:us,Material:xi,MathUtils:ds,Matrix3:lt,Matrix4:we,MaxEquation:_m,Mesh:Bt,MeshBasicMaterial:Fi,MeshDepthMaterial:vd,MeshDistanceMaterial:r0,MeshPhysicalMaterial:Oi,MeshStandardMaterial:Oa,MinEquation:xm,MirroredRepeatWrapping:To,MixOperation:Dm,MultiplyBlending:mh,MultiplyOperation:Wh,NearestFilter:Ut,NearestMipmapLinearFilter:pr,NearestMipmapNearestFilter:Zh,NeutralToneMapping:Yh,NeverCompare:zm,NeverDepth:jl,NoBlending:Yn,NoColorSpace:zn,NoToneMapping:fa,NormalAnimationBlendMode:Nm,NormalBlending:Ua,NotEqualCompare:Wm,NotEqualDepth:Zl,NumberKeyframeTrack:ws,Object3D:Ht,ObjectSpaceNormalMap:Bm,OneFactor:Vl,OneMinusConstantAlphaFactor:Lm,OneMinusConstantColorFactor:Pm,OneMinusDstAlphaFactor:wm,OneMinusDstColorFactor:Em,OneMinusSrcAlphaFactor:Fa,OneMinusSrcColorFactor:ym,OrthographicCamera:Ss,PCFShadowMap:Vh,PCFSoftShadowMap:gm,PMREMGenerator:Sh,PerspectiveCamera:Pn,Plane:ra,PlaneGeometry:ua,PointLight:Cd,Points:wd,PointsMaterial:Sd,PolyhedronGeometry:nu,PropertyBinding:Rt,Quaternion:en,QuaternionKeyframeTrack:Ts,QuaternionLinearInterpolant:y0,RED_GREEN_RGTC2_Format:wc,RED_RGTC1_Format:rd,REVISION:zc,RGBADepthPacking:ld,RGBAFormat:cn,RGBAIntegerFormat:Xc,RGBA_ASTC_10x10_Format:vc,RGBA_ASTC_10x5_Format:mc,RGBA_ASTC_10x6_Format:gc,RGBA_ASTC_10x8_Format:bc,RGBA_ASTC_12x10_Format:xc,RGBA_ASTC_12x12_Format:_c,RGBA_ASTC_4x4_Format:oc,RGBA_ASTC_5x4_Format:lc,RGBA_ASTC_5x5_Format:cc,RGBA_ASTC_6x5_Format:uc,RGBA_ASTC_6x6_Format:hc,RGBA_ASTC_8x5_Format:dc,RGBA_ASTC_8x6_Format:fc,RGBA_ASTC_8x8_Format:pc,RGBA_BPTC_Format:_o,RGBA_ETC2_EAC_Format:rc,RGBA_PVRTC_2BPPV1_Format:ic,RGBA_PVRTC_4BPPV1_Format:nc,RGBA_S3TC_DXT1_Format:bo,RGBA_S3TC_DXT3_Format:vo,RGBA_S3TC_DXT5_Format:xo,RGBFormat:nd,RGB_BPTC_SIGNED_Format:Mc,RGB_BPTC_UNSIGNED_Format:yc,RGB_ETC1_Format:ac,RGB_ETC2_Format:sc,RGB_PVRTC_2BPPV1_Format:tc,RGB_PVRTC_4BPPV1_Format:ec,RGB_S3TC_DXT1_Format:go,RGFormat:sd,RGIntegerFormat:qc,RawShaderMaterial:b0,Ray:Ps,Raycaster:bM,RedFormat:Nr,RedIntegerFormat:jc,ReinhardToneMapping:qh,RenderTarget:Jm,RepeatWrapping:Ni,ReverseSubtractEquation:vm,SIGNED_RED_GREEN_RGTC2_Format:Tc,SIGNED_RED_RGTC1_Format:Sc,SRGBColorSpace:qt,SRGBTransfer:At,Scene:gr,ShaderChunk:ct,ShaderLib:Di,ShaderMaterial:Wt,ShortType:$h,Skeleton:$c,SkinnedMesh:h0,Source:dd,Sphere:Ti,SphereGeometry:Po,Spherical:Ah,SpotLight:A0,Sprite:Rc,SpriteMaterial:za,SrcAlphaFactor:Wl,SrcAlphaSaturateFactor:Am,SrcColorFactor:Mm,StaticDrawUsage:Ac,StringKeyframeTrack:Ds,SubtractEquation:bm,SubtractiveBlending:ph,TOUCH:ls,TangentSpaceNormalMap:cd,Texture:un,TextureLoader:Rd,TorusGeometry:au,Triangle:qn,TriangleFanDrawMode:Ec,TriangleStripDrawMode:od,TrianglesDrawMode:Um,UVMapping:Jh,Uint16BufferAttribute:pd,Uint32BufferAttribute:md,UniformsLib:Ee,UniformsUtils:ys,UnsignedByteType:oi,UnsignedInt248Type:_s,UnsignedInt5999Type:ed,UnsignedIntType:Ki,UnsignedShort4444Type:Vc,UnsignedShort5551Type:Wc,UnsignedShortType:Sr,VSMShadowMap:Gi,Vector2:_e,Vector3:I,Vector4:Mt,VectorKeyframeTrack:Es,WebGL3DRenderTarget:yh,WebGLCoordinateSystem:Vi,WebGLCubeRenderTarget:e0,WebGLRenderTarget:$t,WebGLRenderer:c0,WebGLUtils:o0,WebGPUCoordinateSystem:Eo,WrapAroundEnding:xh,ZeroCurvatureEnding:bh,ZeroFactor:Gl,ZeroSlopeEnding:vh,createCanvasElement:Km},Symbol.toStringTag,{value:"Module"})),Mp={type:"change"},Fd={type:"start"},L0={type:"end"},Cl=new Ps,yp=new ra,xM=Math.cos(70*ds.DEG2RAD),fn=new I,jn=2*Math.PI,Nt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},th=1e-6;class _M extends C0{constructor(e,t=null){super(e,t),this.state=Nt.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:us.ROTATE,MIDDLE:us.DOLLY,RIGHT:us.PAN},this.touches={ONE:ls.ROTATE,TWO:ls.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new en,this._lastTargetPosition=new I,this._quat=new en().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ah,this._sphericalDelta=new Ah,this._scale=1,this._panOffset=new I,this._rotateStart=new _e,this._rotateEnd=new _e,this._rotateDelta=new _e,this._panStart=new _e,this._panEnd=new _e,this._panDelta=new _e,this._dollyStart=new _e,this._dollyEnd=new _e,this._dollyDelta=new _e,this._dollyDirection=new I,this._mouse=new _e,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=yM.bind(this),this._onPointerDown=MM.bind(this),this._onPointerUp=SM.bind(this),this._onContextMenu=CM.bind(this),this._onMouseWheel=EM.bind(this),this._onKeyDown=AM.bind(this),this._onTouchStart=RM.bind(this),this._onTouchMove=PM.bind(this),this._onMouseDown=wM.bind(this),this._onMouseMove=TM.bind(this),this._interceptControlDown=LM.bind(this),this._interceptControlUp=DM.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Mp),this.update(),this.state=Nt.NONE}update(e=null){const t=this.object.position;fn.copy(t).sub(this.target),fn.applyQuaternion(this._quat),this._spherical.setFromVector3(fn),this.autoRotate&&this.state===Nt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(n)&&isFinite(a)&&(n<-Math.PI?n+=jn:n>Math.PI&&(n-=jn),a<-Math.PI?a+=jn:a>Math.PI&&(a-=jn),n<=a?this._spherical.theta=Math.max(n,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+a)/2?Math.max(n,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(fn.setFromSpherical(this._spherical),fn.applyQuaternion(this._quatInverse),t.copy(this.target).add(fn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=fn.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=fn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Cl.origin.copy(this.object.position),Cl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Cl.direction))<xM?this.object.lookAt(this.target):(yp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Cl.intersectPlane(yp,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>th||8*(1-this._lastQuaternion.dot(this.object.quaternion))>th||this._lastTargetPosition.distanceToSquared(this.target)>th?(this.dispatchEvent(Mp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?jn/60*this.autoRotateSpeed*e:jn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){fn.setFromMatrixColumn(t,0),fn.multiplyScalar(-e),this._panOffset.add(fn)}_panUp(e,t){this.screenSpacePanning===!0?fn.setFromMatrixColumn(t,1):(fn.setFromMatrixColumn(t,0),fn.crossVectors(this.object.up,fn)),fn.multiplyScalar(e),this._panOffset.add(fn)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;fn.copy(a).sub(this.target);let s=fn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),a=e-n.left,s=t-n.top,r=n.width,o=n.height;this._mouse.x=a/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(jn*this._rotateDelta.x/t.clientHeight),this._rotateUp(jn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(jn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-jn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(jn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-jn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(n,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(n,a)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,a=e.pageY-t.y,s=Math.sqrt(n*n+a*a);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),a=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(a,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(jn*this._rotateDelta.x/t.clientHeight),this._rotateUp(jn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(n,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,a=e.pageY-t.y,s=Math.sqrt(n*n+a*a);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new _e,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function MM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function yM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function SM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(L0),this.state=Nt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function wM(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case us.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Nt.DOLLY;break;case us.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Nt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Nt.ROTATE}break;case us.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Nt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Nt.PAN}break;default:this.state=Nt.NONE}this.state!==Nt.NONE&&this.dispatchEvent(Fd)}function TM(i){switch(this.state){case Nt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Nt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Nt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function EM(i){this.enabled===!1||this.enableZoom===!1||this.state!==Nt.NONE||(i.preventDefault(),this.dispatchEvent(Fd),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(L0))}function AM(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function RM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ls.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Nt.TOUCH_ROTATE;break;case ls.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Nt.TOUCH_PAN;break;default:this.state=Nt.NONE}break;case 2:switch(this.touches.TWO){case ls.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Nt.TOUCH_DOLLY_PAN;break;case ls.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Nt.TOUCH_DOLLY_ROTATE;break;default:this.state=Nt.NONE}break;default:this.state=Nt.NONE}this.state!==Nt.NONE&&this.dispatchEvent(Fd)}function PM(i){switch(this._trackPointer(i),this.state){case Nt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Nt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Nt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Nt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Nt.NONE}}function CM(i){this.enabled!==!1&&i.preventDefault()}function LM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function DM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function IM(i,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=i.getIndex(),a=i.getAttribute("position"),s=n?n.count:a.count;let r=0;const o=Object.keys(i.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let v=0,M=o.length;v<M;v++){const _=o[v],E=i.attributes[_];l[_]=new E.constructor(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);const w=i.morphAttributes[_];w&&(c[_]||(c[_]=[]),w.forEach((T,S)=>{const y=new T.array.constructor(T.count*T.itemSize);c[_][S]=new T.constructor(y,T.itemSize,T.normalized)}))}const f=e*.5,g=Math.log10(1/e),b=Math.pow(10,g),m=f*b;for(let v=0;v<s;v++){const M=n?n.getX(v):v;let _="";for(let E=0,w=o.length;E<w;E++){const T=o[E],S=i.getAttribute(T),y=S.itemSize;for(let x=0;x<y;x++)_+=`${~~(S[h[x]](M)*b+m)},`}if(_ in t)u.push(t[_]);else{for(let E=0,w=o.length;E<w;E++){const T=o[E],S=i.getAttribute(T),y=i.morphAttributes[T],x=S.itemSize,A=l[T],D=c[T];for(let L=0;L<x;L++){const U=h[L],H=d[L];if(A[H](r,S[U](M)),y)for(let k=0,z=y.length;k<z;k++)D[k][H](r,y[k][U](M))}}t[_]=r,u.push(r),r++}}const p=i.clone();for(const v in i.attributes){const M=l[v];if(p.setAttribute(v,new M.constructor(M.array.slice(0,r*M.itemSize),M.itemSize,M.normalized)),v in c)for(let _=0;_<c[v].length;_++){const E=c[v][_];p.morphAttributes[v][_]=new E.constructor(E.array.slice(0,r*E.itemSize),E.itemSize,E.normalized)}}return p.setIndex(u),p}function Sp(i,e){if(e===Um)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ec||e===od){let t=i.getIndex();if(t===null){const r=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)r.push(l);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,a=[];if(e===Ec)for(let r=1;r<=n;r++)a.push(t.getX(0)),a.push(t.getX(r)),a.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(a.push(t.getX(r)),a.push(t.getX(r+1)),a.push(t.getX(r+2))):(a.push(t.getX(r+2)),a.push(t.getX(r+1)),a.push(t.getX(r)));a.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=i.clone();return s.setIndex(a),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class D0 extends Xa{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new OM(t)}),this.register(function(t){return new BM(t)}),this.register(function(t){return new KM(t)}),this.register(function(t){return new YM(t)}),this.register(function(t){return new JM(t)}),this.register(function(t){return new HM(t)}),this.register(function(t){return new GM(t)}),this.register(function(t){return new VM(t)}),this.register(function(t){return new WM(t)}),this.register(function(t){return new UM(t)}),this.register(function(t){return new jM(t)}),this.register(function(t){return new zM(t)}),this.register(function(t){return new XM(t)}),this.register(function(t){return new qM(t)}),this.register(function(t){return new kM(t)}),this.register(function(t){return new ZM(t)}),this.register(function(t){return new QM(t)})}load(e,t,n,a){const s=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=_r.extractUrlBase(e);r=_r.resolveURL(c,this.path)}else r=_r.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){a?a(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Co(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,r,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,a){let s;const r={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===I0){try{r[bt.KHR_BINARY_GLTF]=new $M(e)}catch(h){a&&a(h);return}s=JSON.parse(r[bt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new dy(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,r[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const h=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(h){case bt.KHR_MATERIALS_UNLIT:r[h]=new NM;break;case bt.KHR_DRACO_MESH_COMPRESSION:r[h]=new ey(s,this.dracoLoader);break;case bt.KHR_TEXTURE_TRANSFORM:r[h]=new ty;break;case bt.KHR_MESH_QUANTIZATION:r[h]=new ny;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(n,a)}parseAsync(e,t){const n=this;return new Promise(function(a,s){n.parse(e,t,a,s)})}}function FM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const bt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class kM{constructor(e){this.parser=e,this.name=bt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,a=t.length;n<a;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let a=t.cache.get(n);if(a)return a;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const u=new Ue(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Sn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new su(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Cd(u),c.distance=h;break;case"spot":c=new A0(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,sa(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),a=Promise.resolve(c),t.cache.add(n,a),a}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class NM{constructor(){this.name=bt.KHR_MATERIALS_UNLIT}getMaterialType(){return Fi}extendParams(e,t,n){const a=[];e.color=new Ue(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Sn),e.opacity=r[3]}s.baseColorTexture!==void 0&&a.push(n.assignTexture(e,"map",s.baseColorTexture,qt))}return Promise.all(a)}}class UM{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const a=this.parser.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const s=a.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class OM{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Oi}extendMaterialParams(e,t){const n=this.parser,a=n.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const s=[],r=a.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const o=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _e(o,o)}return Promise.all(s)}}class BM{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Oi}extendMaterialParams(e,t){const a=this.parser.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const s=a.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class zM{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Oi}extendMaterialParams(e,t){const n=this.parser,a=n.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const s=[],r=a.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(s)}}class HM{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Oi}extendMaterialParams(e,t){const n=this.parser,a=n.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=a.extensions[this.name];if(r.sheenColorFactor!==void 0){const o=r.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Sn)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,qt)),r.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(s)}}class GM{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Oi}extendMaterialParams(e,t){const n=this.parser,a=n.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const s=[],r=a.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(s)}}class VM{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Oi}extendMaterialParams(e,t){const n=this.parser,a=n.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const s=[],r=a.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const o=r.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(o[0],o[1],o[2],Sn),Promise.all(s)}}class WM{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Oi}extendMaterialParams(e,t){const a=this.parser.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const s=a.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class jM{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Oi}extendMaterialParams(e,t){const n=this.parser,a=n.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const s=[],r=a.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const o=r.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(o[0],o[1],o[2],Sn),r.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,qt)),Promise.all(s)}}class qM{constructor(e){this.parser=e,this.name=bt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Oi}extendMaterialParams(e,t){const n=this.parser,a=n.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const s=[],r=a.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(s)}}class XM{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Oi}extendMaterialParams(e,t){const n=this.parser,a=n.json.materials[e];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const s=[],r=a.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(s)}}class KM{constructor(e){this.parser=e,this.name=bt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,a=n.textures[e];if(!a.extensions||!a.extensions[this.name])return null;const s=a.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}}class YM{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,a=n.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],o=a.images[r.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(a.extensionsRequired&&a.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class JM{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,a=n.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],o=a.images[r.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(a.extensionsRequired&&a.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class ZM{constructor(e){this.name=bt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const a=n.extensions[this.name],s=this.parser.getDependency("buffer",a.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=a.byteOffset||0,c=a.byteLength||0,u=a.count,h=a.byteStride,d=new Uint8Array(o,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(u,h,d,a.mode,a.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(u*h);return r.decodeGltfBuffer(new Uint8Array(f),u,h,d,a.mode,a.filter),f})})}else return null}}class QM{constructor(e){this.name=bt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const a=t.meshes[n.mesh];for(const c of a.primitives)if(c.mode!==mi.TRIANGLES&&c.mode!==mi.TRIANGLE_STRIP&&c.mode!==mi.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,o=[],l={};for(const c in r)o.push(this.parser.getDependency("accessor",r[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(const g of h){const b=new we,m=new I,p=new en,v=new I(1,1,1),M=new Md(g.geometry,g.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&v.fromBufferAttribute(l.SCALE,_),M.setMatrixAt(_,b.compose(m,p,v));for(const _ in l)if(_==="_COLOR_0"){const E=l[_];M.instanceColor=new Pc(E.array,E.itemSize,E.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);Ht.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const I0="glTF",ro=12,wp={JSON:1313821514,BIN:5130562};class $M{constructor(e){this.name=bt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ro),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==I0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-ro,s=new DataView(e,ro);let r=0;for(;r<a;){const o=s.getUint32(r,!0);r+=4;const l=s.getUint32(r,!0);if(r+=4,l===wp.JSON){const c=new Uint8Array(e,ro+r,o);this.content=n.decode(c)}else if(l===wp.BIN){const c=ro+r;this.body=e.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ey{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=bt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,a=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},l={},c={};for(const u in r){const h=Rh[u]||u.toLowerCase();o[h]=r[u]}for(const u in e.attributes){const h=Rh[u]||u.toLowerCase();if(r[u]!==void 0){const d=n.accessors[e.attributes[u]],f=Mr[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,d){a.decodeDracoFile(u,function(f){for(const g in f.attributes){const b=f.attributes[g],m=l[g];m!==void 0&&(b.normalized=m)}h(f)},o,c,Sn,d)})})}}class ty{constructor(){this.name=bt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class ny{constructor(){this.name=bt.KHR_MESH_QUANTIZATION}}class F0 extends Or{constructor(e,t,n,a){super(e,t,n,a)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,a=this.valueSize,s=e*a*3+a;for(let r=0;r!==a;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,a){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=a-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,b=g-c,m=-2*f+3*d,p=f-d,v=1-m,M=p-d+h;for(let _=0;_!==o;_++){const E=r[b+_+o],w=r[b+_+l]*u,T=r[g+_+o],S=r[g+_]*u;s[_]=v*E+M*w+m*T+p*S}return s}}const iy=new en;class ay extends F0{interpolate_(e,t,n,a){const s=super.interpolate_(e,t,n,a);return iy.fromArray(s).normalize().toArray(s),s}}const mi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Mr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Tp={9728:Ut,9729:wt,9984:Zh,9985:mo,9986:pr,9987:gi},Ep={33071:Xn,33648:To,10497:Ni},nh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Rh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Aa={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},sy={CUBICSPLINE:void 0,LINEAR:Tr,STEP:wr},ih={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ry(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Oa({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mi})),i.DefaultMaterial}function as(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function sa(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function oy(i,e,t){let n=!1,a=!1,s=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(a=!0),h.COLOR_0!==void 0&&(s=!0),n&&a&&s)break}if(!n&&!a&&!s)return Promise.resolve(i);const r=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;r.push(d)}if(a){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(s){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),a&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function ly(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,a=t.length;n<a;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function cy(i){let e;const t=i.extensions&&i.extensions[bt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ah(t.attributes):e=i.indices+":"+ah(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,a=i.targets.length;n<a;n++)e+=":"+ah(i.targets[n]);return e}function ah(i){let e="";const t=Object.keys(i).sort();for(let n=0,a=t.length;n<a;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ph(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function uy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const hy=new we;class dy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new FM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,a=-1,s=!1,r=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);a=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,r=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&a<17||s&&r<98?this.textureLoader=new Rd(this.options.manager):this.textureLoader=new P0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Co(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,a=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const o={scene:r[0][a.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:a.asset,parser:n,userData:{}};return as(s,o,a),sa(o,a),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let a=0,s=t.length;a<s;a++){const r=t[a].joints;for(let o=0,l=r.length;o<l;o++)e[r[o]].isBone=!0}for(let a=0,s=e.length;a<s;a++){const r=e[a];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const a=n.clone(),s=(r,o)=>{const l=this.associations.get(r);l!=null&&this.associations.set(o,l);for(const[c,u]of r.children.entries())s(u,o.children[c])};return s(n,a),a.name+="_instance_"+e.uses[t]++,a}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const a=e(t[n]);if(a)return a}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let a=0;a<t.length;a++){const s=e(t[a]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let a=this.cache.get(n);if(!a){switch(e){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":a=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!a)throw new Error("Unknown type: "+e);break}this.cache.add(n,a)}return a}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,a=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bt.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(s,r){n.load(_r.resolveURL(t.uri,a.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const a=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+a)})}loadAccessor(e){const t=this,n=this.json,a=this.json.accessors[e];if(a.bufferView===void 0&&a.sparse===void 0){const r=nh[a.type],o=Mr[a.componentType],l=a.normalized===!0,c=new o(a.count*r);return Promise.resolve(new Dt(c,r,l))}const s=[];return a.bufferView!==void 0?s.push(this.getDependency("bufferView",a.bufferView)):s.push(null),a.sparse!==void 0&&(s.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(s).then(function(r){const o=r[0],l=nh[a.type],c=Mr[a.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=a.byteOffset||0,f=a.bufferView!==void 0?n.bufferViews[a.bufferView].byteStride:void 0,g=a.normalized===!0;let b,m;if(f&&f!==h){const p=Math.floor(d/f),v="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+p+":"+a.count;let M=t.cache.get(v);M||(b=new c(o,p*f,a.count*f/u),M=new xd(b,f/u),t.cache.add(v,M)),m=new Rr(M,l,d%f/u,g)}else o===null?b=new c(a.count*l):b=new c(o,d,a.count*l),m=new Dt(b,l,g);if(a.sparse!==void 0){const p=nh.SCALAR,v=Mr[a.sparse.indices.componentType],M=a.sparse.indices.byteOffset||0,_=a.sparse.values.byteOffset||0,E=new v(r[1],M,a.sparse.count*p),w=new c(r[2],_,a.sparse.count*l);o!==null&&(m=new Dt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,S=E.length;T<S;T++){const y=E[T];if(m.setX(y,w[T*l]),l>=2&&m.setY(y,w[T*l+1]),l>=3&&m.setZ(y,w[T*l+2]),l>=4&&m.setW(y,w[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s];let o=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){const a=this,s=this.json,r=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=r.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(s.samplers||{})[r.sampler]||{};return u.magFilter=Tp[d.magFilter]||wt,u.minFilter=Tp[d.minFilter]||gi,u.wrapS=Ep[d.wrapS]||Ni,u.wrapT=Ep[d.wrapT]||Ni,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ut&&u.minFilter!==wt,a.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,a=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const r=a.images[e],o=self.URL||self.webkitURL;let l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(h){c=!0;const d=new Blob([h],{type:r.mimeType});return l=o.createObjectURL(d),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(b){const m=new un(b);m.needsUpdate=!0,d(m)}),t.load(_r.resolveURL(h,s.path),g,void 0,f)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),sa(h,r),h.userData.mimeType=r.mimeType||uy(r.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,a){const s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),s.extensions[bt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[bt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(r);r=s.extensions[bt.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),s.associations.set(r,l)}}return a!==void 0&&(r.colorSpace=a),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const a=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Sd,xi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new yd,xi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(a||s||r){let o="ClonedMaterial:"+n.uuid+":";a&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),r&&(l.flatShading=!0),a&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Oa}loadMaterial(e){const t=this,n=this.json,a=this.extensions,s=n.materials[e];let r;const o={},l=s.extensions||{},c=[];if(l[bt.KHR_MATERIALS_UNLIT]){const h=a[bt.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),c.push(h.extendParams(o,s,t))}else{const h=s.pbrMetallicRoughness||{};if(o.color=new Ue(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Sn),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,qt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Cn);const u=s.alphaMode||ih.OPAQUE;if(u===ih.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===ih.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==Fi&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new _e(1,1),s.normalTexture.scale!==void 0)){const h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&r!==Fi&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==Fi){const h=s.emissiveFactor;o.emissive=new Ue().setRGB(h[0],h[1],h[2],Sn)}return s.emissiveTexture!==void 0&&r!==Fi&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,qt)),Promise.all(c).then(function(){const h=new r(o);return s.name&&(h.name=s.name),sa(h,s),t.associations.set(h,{materials:e}),s.extensions&&as(a,h,s),h})}createUniqueName(e){const t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,a=this.primitiveCache;function s(o){return n[bt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Ap(l,o,t)})}const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=cy(c),h=a[u];if(h)r.push(h.promise);else{let d;c.extensions&&c.extensions[bt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Ap(new It,c,t),a[u]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,a=this.extensions,s=n.meshes[e],r=s.primitives,o=[];for(let l=0,c=r.length;l<c;l++){const u=r[l].material===void 0?ry(this.cache):this.getDependency("material",r[l].material);o.push(u)}return o.push(t.loadGeometries(r)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){const b=u[f],m=r[f];let p;const v=c[f];if(m.mode===mi.TRIANGLES||m.mode===mi.TRIANGLE_STRIP||m.mode===mi.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new h0(b,v):new Bt(b,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===mi.TRIANGLE_STRIP?p.geometry=Sp(p.geometry,od):m.mode===mi.TRIANGLE_FAN&&(p.geometry=Sp(p.geometry,Ec));else if(m.mode===mi.LINES)p=new d0(b,v);else if(m.mode===mi.LINE_STRIP)p=new eu(b,v);else if(m.mode===mi.LINE_LOOP)p=new f0(b,v);else if(m.mode===mi.POINTS)p=new wd(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&ly(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),sa(p,s),m.extensions&&as(a,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return s.extensions&&as(a,h[0],s),h[0];const d=new Mn;s.extensions&&as(a,d,s),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],a=n[n.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Pn(ds.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):n.type==="orthographic"&&(t=new Ss(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),sa(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let a=0,s=t.joints.length;a<s;a++)n.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(a){const s=a.pop(),r=a,o=[],l=[];for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h){o.push(h);const d=new we;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new $c(o,l)})}loadAnimation(e){const t=this.json,n=this,a=t.animations[e],s=a.name?a.name:"animation_"+e,r=[],o=[],l=[],c=[],u=[];for(let h=0,d=a.channels.length;h<d;h++){const f=a.channels[h],g=a.samplers[f.sampler],b=f.target,m=b.node,p=a.parameters!==void 0?a.parameters[g.input]:g.input,v=a.parameters!==void 0?a.parameters[g.output]:g.output;b.node!==void 0&&(r.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),u.push(b))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],g=h[2],b=h[3],m=h[4],p=[];for(let v=0,M=d.length;v<M;v++){const _=d[v],E=f[v],w=g[v],T=b[v],S=m[v];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const y=n._createAnimationTracks(_,E,w,T,S);if(y)for(let x=0;x<y.length;x++)p.push(y[x])}return new S0(s,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,a=t.nodes[e];return a.mesh===void 0?null:n.getDependency("mesh",a.mesh).then(function(s){const r=n._getNodeRef(n.meshCache,a.mesh,s);return a.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let l=0,c=a.weights.length;l<c;l++)o.morphTargetInfluences[l]=a.weights[l]}),r})}loadNode(e){const t=this.json,n=this,a=t.nodes[e],s=n._loadNodeShallow(e),r=[],o=a.children||[];for(let c=0,u=o.length;c<u;c++)r.push(n.getDependency("node",o[c]));const l=a.skin===void 0?Promise.resolve(null):n.getDependency("skin",a.skin);return Promise.all([s,Promise.all(r),l]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,hy)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,a=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],r=s.name?a.createUniqueName(s.name):"",o=[],l=a._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(a.getDependency("camera",s.camera).then(function(c){return a._getNodeRef(a.cameraCache,s.camera,c)})),a._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(s.isBone===!0?u=new _d:c.length>1?u=new Mn:c.length===1?u=c[0]:u=new Ht,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=r),sa(u,s),s.extensions&&as(n,u,s),s.matrix!==void 0){const h=new we;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return a.associations.has(u)||a.associations.set(u,{}),a.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],a=this,s=new Mn;n.name&&(s.name=a.createUniqueName(n.name)),sa(s,n),n.extensions&&as(t,s,n);const r=n.nodes||[],o=[];for(let l=0,c=r.length;l<c;l++)o.push(a.getDependency("node",r[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++)s.add(l[u]);const c=u=>{const h=new Map;for(const[d,f]of a.associations)(d instanceof xi||d instanceof un)&&h.set(d,f);return u.traverse(d=>{const f=a.associations.get(d);f!=null&&h.set(d,f)}),h};return a.associations=c(s),s})}_createAnimationTracks(e,t,n,a,s){const r=[],o=e.name?e.name:e.uuid,l=[];Aa[s.path]===Aa.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Aa[s.path]){case Aa.weights:c=ws;break;case Aa.rotation:c=Ts;break;case Aa.position:case Aa.scale:c=Es;break;default:switch(n.itemSize){case 1:c=ws;break;case 2:case 3:default:c=Es;break}break}const u=a.interpolation!==void 0?sy[a.interpolation]:Tr,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+Aa[s.path],t.array,h,u);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),r.push(g)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Ph(t.constructor),a=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)a[s]=t[s]*n;t=a}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const a=this instanceof Ts?ay:F0;return new a(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function fy(i,e,t){const n=e.attributes,a=new li;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(a.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){const u=Ph(Mr[o.componentType]);a.min.multiplyScalar(u),a.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new I,l=new I;for(let c=0,u=s.length;c<u;c++){const h=s[c];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const b=Ph(Mr[d.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(o)}i.boundingBox=a;const r=new Ti;a.getCenter(r.center),r.radius=a.min.distanceTo(a.max)/2,i.boundingSphere=r}function Ap(i,e,t){const n=e.attributes,a=[];function s(r,o){return t.getDependency("accessor",r).then(function(l){i.setAttribute(o,l)})}for(const r in n){const o=Rh[r]||r.toLowerCase();o in i.attributes||a.push(s(n[r],o))}if(e.indices!==void 0&&!i.index){const r=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});a.push(r)}return pt.workingColorSpace!==Sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),sa(i,e),fy(i,e,t),Promise.all(a).then(function(){return e.targets!==void 0?oy(i,e.targets,t):i})}const kd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Is{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const py=new Ss(-1,1,1,-1,0,1);class my extends It{constructor(){super(),this.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Gt([0,2,0,0,2,0],2))}}const gy=new my;class ru{constructor(e){this._mesh=new Bt(gy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,py)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ou extends Is{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Wt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ys.clone(e.uniforms),this.material=new Wt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ru(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Rp extends Is{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const a=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,4294967295),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}}class by extends Is{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class vy{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new _e);this._width=n.width,this._height=n.height,t=new $t(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ou(kd),this.copyPass.material.blending=Yn,this.clock=new Ld}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let a=0,s=this.passes.length;a<s;a++){const r=this.passes[a];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Rp!==void 0&&(r instanceof Rp?n=!0:r instanceof by&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new _e);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(n,a),this.renderTarget2.setSize(n,a);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class xy extends Is{constructor(e,t,n=null,a=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ue}render(e,t,n){const a=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=a}}const _y={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ue(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Pr extends Is{constructor(e,t,n,a){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=a,this.resolution=e!==void 0?new _e(e.x,e.y):new _e(256,256),this.clearColor=new Ue(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new $t(s,r,{type:Dn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new $t(s,r,{type:Dn});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new $t(s,r,{type:Dn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),r=Math.round(r/2)}const o=_y;this.highPassUniforms=ys.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Wt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new _e(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=kd;this.copyUniforms=ys.clone(u.uniforms),this.blendMaterial=new Wt({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:ri,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ue,this.oldClearAlpha=1,this.basic=new Fi,this.fsQuad=new ru(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(n,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,a),this.renderTargetsVertical[s].setSize(n,a),this.separableBlurMaterials[s].uniforms.invSize.value=new _e(1/n,1/a),n=Math.round(n/2),a=Math.round(a/2)}render(e,t,n,a,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Pr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Pr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Wt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new _e(.5,.5)},direction:{value:new _e(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Wt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Pr.BlurDirectionX=new _e(1,0);Pr.BlurDirectionY=new _e(0,1);const My={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class yy extends Is{constructor(){super();const e=My;this.uniforms=ys.clone(e.uniforms),this.material=new b0({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ru(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===At&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===jh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Xh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Hc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Kh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Yh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Sy extends Is{constructor(e){super();const t=kd;this.textureID="tDiffuse",this.uniforms=ys.clone(t.uniforms),this.material=new Wt({uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,blending:Yn}),this.renderTarget=e,this.renderTarget===void 0&&(this.renderTarget=new $t(1,1,{type:Dn}),this.renderTarget.texture.name="SavePass.rt"),this.needsSwap=!1,this.fsQuad=new ru(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),e.setRenderTarget(this.renderTarget),this.clear&&e.clear(),this.fsQuad.render(e)}setSize(e,t){this.renderTarget.setSize(e,t)}dispose(){this.renderTarget.dispose(),this.material.dispose(),this.fsQuad.dispose()}}const k0=`
float hash13(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
// iq value noise, 0..1
float vnoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash13(i), hash13(i + vec3(1,0,0)), f.x),
        mix(hash13(i + vec3(0,1,0)), hash13(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash13(i + vec3(0,0,1)), hash13(i + vec3(1,0,1)), f.x),
        mix(hash13(i + vec3(0,1,1)), hash13(i + vec3(1,1,1)), f.x), f.y),
    f.z);
}
`,wy=`
// Rotate between octaves so lattice artefacts don't line up (iq).
const mat3 OCT_ROT = mat3( 0.00,  0.80,  0.60,
                          -0.80,  0.36, -0.48,
                          -0.60, -0.48,  0.64);
float fbm5(vec3 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p = OCT_ROT * p * 2.02;
    a *= 0.5;
  }
  return v / 0.96875;
}
// Ridged multifractal (Musgrave-style weighting) -> thin sheets / filaments
float ridgedFbm(vec3 p) {
  float v = 0.0, a = 0.5, w = 1.0;
  for (int i = 0; i < 5; i++) {
    float n = 1.0 - abs(vnoise(p) * 2.0 - 1.0);
    n = n * n * w;
    w = clamp(n * 1.5, 0.0, 1.0);
    v += a * n;
    p = OCT_ROT * p * 2.03;
    a *= 0.5;
  }
  return v / 0.96875;
}
`,Ty=`
uniform float uR;      // structure radius
uniform float uSeed;
uniform float uCoverage;

vec3 rotX(vec3 p, float a) {
  float c = cos(a), s = sin(a);
  return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z);
}

// Where nebula is allowed to exist: hugs the cage, nothing far away.
float envelope(vec3 p) {
  float R = uR;
  float r = length(p);
  // thick shell around the cage radius
  float shell = exp(-pow((r - 1.05 * R) / (0.42 * R), 2.0));
  // main broken rings are TorusGeometry in the XY plane
  vec2 t1 = vec2(length(p.xy) - 1.0 * R, p.z);
  float tor1 = exp(-dot(t1, t1) / (0.25 * R * R));
  // meridian bands: tilted ~75deg about X
  vec3 pb = rotX(p, -3.14159265 / 2.4);
  vec2 t2 = vec2(length(pb.xy) - 1.05 * R, pb.z);
  float tor2 = exp(-dot(t2, t2) / (0.1444 * R * R));
  // Prefer ring/torus dens; spherical shell was mint thunder ball (≤0.18 vs tori)
  float env = max(shell * 0.18, max(tor1, tor2 * 0.90));
  // heavier underside (refs: bottom occlusion)
  env *= 1.2 - 0.55 * smoothstep(-0.9 * R, 0.9 * R, p.y);
  // hard outer cut (no far sky) + clear star core
  env *= smoothstep(1.95 * R, 1.5 * R, r) * smoothstep(0.4 * R, 0.7 * R, r);
  return env;
}

// x: density 0..1, y: colour/warp param 0..1, z: filament mask 0..1
vec3 densityField(vec3 p) {
  vec3 x = p / uR * 1.3 + vec3(uSeed);
  // --- iq domain warping, 3D ---
  vec3 q = vec3(fbm5(x),
                fbm5(x + vec3(5.2, 1.3, 2.8)),
                fbm5(x + vec3(1.7, 9.2, 4.1)));
  vec3 xr = x + 3.0 * q;
  vec3 r = vec3(fbm5(xr + vec3(1.7, 9.2, 3.3)),
                fbm5(xr + vec3(8.3, 2.8, 6.1)),
                fbm5(xr + vec3(4.4, 7.1, 0.5)));
  float f = fbm5(x + 3.5 * r);

  // envelope evaluated in a warped domain -> organic, non-spherical boundary
  float env = envelope(p + (r - 0.5) * uR * 0.8);

  // filaments: ridged noise on the warped domain
  float fil = ridgedFbm(x * 1.9 + 2.5 * r);
  float film = fil * fil * fil * smoothstep(0.05, 0.45, env);

  float fr = smoothstep(0.35, 0.72, f);
  float cov = env * 1.1 + fr * 0.95 - uCoverage;
  float dens = smoothstep(0.0, 0.35, cov);
  dens += film * film * film * 0.9;     // fine wisps add a bit of dust

  // iq: reuse warp internals for colour variation
  float colParam = clamp(length(q) * 0.9 + r.y * 0.6 - 0.6, 0.0, 1.0);
  return vec3(clamp(dens, 0.0, 1.0), colParam, film);
}
`,Pp=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Ey=`
precision highp float;
varying vec2 vUv;
uniform float uSliceZ;      // 0..1
uniform float uHalfSize;    // box half extent (world)
${k0}
${wy}
${Ty}
void main() {
  vec3 p = (vec3(vUv, uSliceZ) * 2.0 - 1.0) * uHalfSize;
  vec3 d = densityField(p);
  gl_FragColor = vec4(d.x, d.y, 1.0, d.z);
}
`,Ay=`
precision highp float;
precision highp sampler3D;
varying vec2 vUv;
uniform float uSliceZ;
uniform float uHalfSize;
uniform sampler3D uDensityTex;
uniform vec3 uStarLocal;
uniform float uExtinction;
void main() {
  vec3 uvw = vec3(vUv, uSliceZ);
  vec3 p = (uvw * 2.0 - 1.0) * uHalfSize;
  vec4 s = texture(uDensityTex, uvw);
  const int LS = 48;
  float dist = length(uStarLocal - p);
  float ds = dist / float(LS);
  float tau = 0.0;
  for (int k = 0; k < LS; k++) {
    vec3 q = mix(p, uStarLocal, (float(k) + 0.5) / float(LS));
    tau += texture(uDensityTex, q / (2.0 * uHalfSize) + 0.5).r;
  }
  tau *= ds * uExtinction * 0.6;
  // single scattering + cheap multiple-scattering lobe (softer, longer reach)
  float T = exp(-tau) * 0.8 + exp(-tau * 0.25) * 0.2;
  gl_FragColor = vec4(s.r, s.g, T, s.a);
}
`,Ry="43A8Go3nv0Eh35AOZeIC9TPaRJNasGlK7tc68ZMTVpor0Wz7iC3Wgr2r/NoJZn3WEbKGaZwlWqcOMmCPeyihXCCCtV/TdKVm7FKxNv+BKZZrpgeBJtIXg79iJn5F4PjAYRA4q5xE8ZUKyVyFHsXvPlr5LRq4CYDcTfga4lP/kkfuMKPyVBI2uIoqzXanQFu/Hudi8MFx9i6nBJ7NaS8Bg7DqfdwGxWQg4UsxouVQjAOX3KlQ5c89bsmynUO8B8ivZtYEySiB9gGeXvEJmBfr0Eh7tDmYCkKN5nX/G7qMTtcdlUcnV3SlOH1rEpRxK6+/I245kHb8mB6JA2mANdlyETuXd0WSwdxKfBy+SNa1cIygESviUqreXLdNN1mq6qA8cFvMtecZ97LR6rr1PNBhe0fqxRRer0gw69Un8qkeVoi+UemyGVyobsvmM2eGVC8H+VnHiBrMeiENxpfdEXYj88QJ/oQ0j00AiShXqQfeFv+kC4LaKQXAY6JQt12N5Z/6FSTbbTn+LA4/jqr4Id/FPa3ZbkT9ZzSg2W8ohETQZLMymhNpocPdXpxCHcSBTZs0zGezTJ7vheF3FDvGCkgsz4NeowmKzprgulgIoHgS7mV/JJa2BJHwsT7sYfm+ClWI4XpR2EMrDm/K/HhlkOm5WYwg8zLRbUAOyv6Xbtd8ZKz2Nrjse1BlIILtKdJEkbueSxbqMVzBTIAXjAKuMOWkGD+8qyHwfbrkNa4Q2S8icwFB4XhUkBu5WYwtrxn0ukECxpBJKMMS8rNMccRirzNYAPfJpHfkDyjVV8qcT3uUbcn4AmPNk1emHoZQlvFGp9H4v5gUrMf6JqTbSoBVJZzmcNUbZ+GgQJLVAzmX/RrldYrVOVOG0Wud9nO7H9Y58SRJjy7qchX6P2jtCcxbthdmgSlf1wdlN3XpAWnQ4jiKD1CZ8HgGsFswdqbhEIVP18Ala7ILILpCrBMvRONqDrld23eiTji2BYzXLbxyO4ef40yxPO6hSIe0mUK9EqhdxLIvqlg9zvyDyB30V7lsLZ8OQ+iVY/yPNep+mGD7qILNG6wMwuOCm8lNrHudId0F8zMNy4oie+bUF2D4M5Twdh/7fwq/jS0Xat9HiiXMQK3tXoCmLcRM3wJa2LUKiipTmUT+hyhaGdolYucTQ/5kxVR3lm39UcEwDVXEI26FB0zWZ0XrI9ubU6sLwGGdffcIjs4b9dkSdaJoxR5Nzz3AA+VzZTvPs2zudzW+WdSBrJEmvdkVqQJnk6fxf9uvzT3mlxTLiGFw9bpBlO811BhScTezTXlZPbaEKfWRduxsn9UzteuUBfVDkwmk9I4LMEsY6DizW+o+0bdyOkmfG1O3J6ZzNbWjSAR84yhytAHlwZnfKb0Dm8oc6EaoOA+sJPZYfBEhqFF+MK/HSh9rt8nvoml+Rx+ahOAZJ4voA2b/jlzA91Ed5xPTOIYcWKRDaIUdX/uIaPAyjtMHWMDcYYMXQo/JX9zDZxPWVoXiO5h0XQPejPnJcjFMYPrHri583Q0yggDSeC7AX6fG9NaO/yuvSdIPp0Pirl9w/3ubLEfMuOKl+ixGnuSN+ymhzRH6J9VAwhAtpgbywJ4JVmzUQ5zEbeJBmrCL+06WC2ZLDnfL6547dMUffgtOJ7QU5IvwDJdoNgOIbww6HrtyAGN9q1OEtZZPZeVYj7B32RaWuiDzTKok8GTcO24i6Hgtt8M4GVcGkPEwVdiTzaDDP2pTsHQoT8J51LnzrXtcQe+0R+cVNfQceK/RI0QSOuyATjaJEl/Qkw9UGZ8Gz6xA3aBdldp/vN9itaL4FzbyhR/UATf52RztqlcjlU3o0pwz2STBjKFtyOo4m4Hdaswpp/fK4LB5OIS7yn7zXL2DFO6HI/dpqU0mFYdGbbx4SmLpqZLHf6FejkAQ32QuBsQWgpJqWAXgXCoISr8N/rdaixxlAXAs6gr9SSu14EaQMVVvAq5CDC/zb8vqACtb5AiZMHFaFka7CMww/oO/popsVP0LqfXPPbh9+I5gcTGhS+bAPZxSvaFa1qdylhAkatj9xUrU5I3GoD96rpnPi6XWE8r9tt4rZ+d6tGxGGfA5s95EySx4Sx+X26Ua0+ggkwZzr9p++RhCjR9lNVLI7aCzHJgrdbpWgR3XDlM6/BpBuH1PIj+G9JpPIKWR2VvPdiSiG2K8nuiHDGdSQayDVcj1FzJeIpDOasHmA/eFPXkFXjuApmEWN/1ktJHhYMJyJu1njaEFrnUP0Tz2ASqeDUvnlH/uNxRvsM0y7cMAOrLYQofE8EqrB9w6erDQE6fBTOTTDPXokwTOSCXvMQuD261YMsDx0F02wolh3VXFfvpltwTQUY3YVkD5JHmSbPspemSlCpl25C+GTp0pW9ts+iaJbrZPQMGr3nKGo7xqnUoDld4RR2zkJaDuFbhzrjaNzCw+cKsm9ALFYJ65FtpbnBzkUNE5uxNZt/IO6ZAyG5WwM5vLIX1pGppZEUDNHfM3zvl3IIOUDLRLfC+XRB/kFadY8N8Ruph8qBuJReYLyou+D3DsJWP/lm4hxHRFt/FjCulZFN8wivApuffje0+rhxhhtjqp1lb1yWjiCM7xUG6+hx56X0YuauA203NTpTdK8zCqkIDJRNekO2GqzVV+PsdGeP+kXsXUUDaOAl4r6W/GoVLrwix0PhmPWKqEYKEG20Waw/+Lz+xPD/yyJ+9qf7XVQVcBsR2KCt/4hQAq4aPXh7sDkLBDCHWoaMex2ZMKQCiPCGP7nQGu1CL+vzwqfPgxDa44B6MhvpNdg8IalwVfIZ7h9jR4UrouSxiavm8QH2grUTntGIL63CGcRxS+Vf/T4Ed9HYm76UY0cw3elbTNW2vX53RXgT+tBjHXQ+HL/HcRvGWYzvFpknbT6olN+ZSr8sJz0WSVvA08fvYydaWCaBWwyDfcXWuAmaZNZ+wgTqmRJkm4F/TLZuigcFaLqDVQiNIpShXkJceoP2CyMs48WtwOnSLkLkpc69OKZOEfuTWacOinTynLGvbYFMeKAHPxFYTIYpXdJHlLFPW7ECdoses9cauEnQRY/Q4h8Ah9uBiARYlWtqTNcaooUgXK7EwN9CZaBpXvDbVVLHusRTO43jyf+jECpTmN0LCUPHzmwxiVBd7CX0K0NH/cn5Fj426l6Mcz/AB8HZAQwbORPp1fiM/BjEPTcYRBw5HpXvzUgGMLVa/VcFG96xwuYgHSTZ3zXH4j+xHt2Y7AblI/wh9LLAZfrddpP/TlOGf7G3opst47eRr8rjOg4GYeOgmWJaHG6ngfRIf3DVpt4cb+h3ItQ822T6IveGVKGivOpoH80pvzd5ITTr2bVYLbSKPW8W0AVKRmvA9f8gaxd9C+cFcYSS27mOPEKrGcgUWiVKwe2wuNbDnTk7sKqvfiAl0TNYxTuz0g74bSJQjKLHMJV8MYl/Yu10t/xydRi/mkTeOz9pDTawhcF3o+8MEkEjfuZr6j+RPphhtU1ps7d7WU23OxF2jdyKNyM7FhqJTjuIkzSq2D4yKR6j2Z2BlELhCFNgN8qj7+jqjYZgaM3Xa3B5JKejOtYsRB9GwiiE7sLUbGB+aEKklcEeH/dxbyQh9oz+d1Pgi2bBWrdF265WmZ2Mlm7CNTyTTqTc0wVvmZ01vmxyZY3QR2KuKyy2EOv2r0VqE49q4ElrlBjU+/Nlyq/ZsPvWDJnFfUMf/KAX6v9BxaRZ/dD7aCIXGhFbNsSCuEPRXyiLtOl6aBBzX/nxzjgCPRlV56zO1qINQCnYTYC3wsVR35iUXxDoZMIpE5UiV1j8Euh3RhmgC79ZI6yxypaNqvb50e/NgWXUmSetOtiw+5cUIa2lE1p3/pLstv7EfHj9ylNNEndqW/4m6i79G9pgj7rxXO90njP13dhuwLxf2WATTMQWguyPG+5iVSQTRgpv0JwIwm+AvCVWWwGye5YzrvbX4Dr+U7ZAq0QhdjMeNAbU/nOacoxX4RJHOjU30jRlntfwy1j3M7EaNvAMfV6ylO3WagtHJGkqI8+oxTmgWuFkm7WpEZUJoq93vbiZgRgdUhllsJbY2x1Uy/MeBiuI3BpdZL56lVhdpjufiXGXWRyIMx6BJb1eMYeQzcznT2gsqe6Ndp+sjei8JOBcdXtetgxXq62u1SNPxnlAT1PRDlLXQSYifPBB+xRS6BWkizBTupHXk+yIYpt+5Jpy9A4SJWLQ0/Ibd/EF01qWso+Ug1qwItRYUcmwymG9Kuh53Paxz6mYfyNp/7kukT4J/A9GPiVvK9mPsEN21ZxH9hEr1olP55i6kyR3LVG+6f33Udm4f+0qLzYsx04lY6cCJJs4FUOce2W3u+alB1xTwk2H0Wm9BrDktirZ/RIpcAs/KIRqzVwGDunAH1lrFAhA+80GYUTnENO7gnQryC7sNb2gzsqd9HFwnbQSrRCYqta1IviUMosowu333pQ4r93Tmfzxs0Bk0T0FThviNRzmAvkD/vsuKUWK19548CmiwU/nkylGQli2+r6pUZ76Nc/hDppLr6CHXrxB9TCrwWZ1Enc1nrbZnfdCiFZDqPeucE9lOmeyc3vyDbElH6atdLpI+5QssAvffUMVSFY7RIMcyWA3HIXtxQojzXknH0MqvIkuUPv4HzPK65GqPMaxa3o3HC2Qteyor4ZaDGNB2yYOYHax3yo057niDLvwLgeh6CP7VKIDaTGINnEqjOXITZCHxJsSykIFqO+EXpCf8yR98iORmF60kEdSxFhqp4yj2A0FTghF42FGdD/HM4m/XB1mPh9XzTre+9/jC3SCSZQLod92VBytgEacYweVCsxJR/Y5z8uWqqnea21AfrWQ30IjSwmSrC2O22khCoJldrEakqhhafZStGAVl83wzodvFYot6LDJV5TOUXmNokiVvzDNRRjkIq0Bs6VJNtKNmOvKFw+UgYdK0FheVM3tCOQuxQk75WB+iLb82bP45rpRjKKm400VT7szOngFa0b+QUPiuoyADieVnygA7A/z+cTWQTiMUJ6Y8+V8YrX3y6GbF3Cjdvz7I6xh7ktCX3w1E4s5EFgL0WbCTvwQ3TOwKezWq47HE0shKYw2jcpR59sTDw20BY0mai/iFumjoM+THayKD9HETuXaR+TxLSYgSJ3V/7S+esPuCeXkSR+mTtvH5OmBddg/baTCOMMkhg5RjCAXqsI7h/L0zZtPDLo2mIWSJi3i+XeSYM+5M3dqsv7nsU0qQlYY/EA4ZyHiymRxoz/YjjRyaiZjyt+AO2zIlX0m2Q5jiW4BWqeQgcglHtAJpIf6yKUtjDabDaWvOcRrwjmT1yEO94L0/W57fLdoveXyPUB7XGkArPd+Sebu0QmDb3Thlh8wVVzo1kROAmrT7muPIGvQ/4nUktBoPGFm/VT67GiFO2zBr9oTcPl1QLr8NwqD547lAeu10VUjwndkWouSqgyXVDwus19r6VdMPSE2w3zg==";let sh=null;function Py(){if(sh)return sh;const i=atob(Ry),e=new Uint8Array(i.length);for(let n=0;n<i.length;n++)e[n]=i.charCodeAt(n);const t=new Ha(e,64,64,Nr,oi);return t.wrapS=t.wrapT=Ni,t.magFilter=t.minFilter=Ut,t.generateMipmaps=!1,t.colorSpace=zn,t.unpackAlignment=1,t.needsUpdate=!0,sh=t,t}const Cy=`
varying vec3 vWorldPos;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Ly=`
precision highp float;
precision highp sampler3D;
#define MAX_STEPS 128
#define MAX_LOBES 5
#define MAX_STARS 4

uniform sampler3D uVol;
uniform sampler2D uDepth;
uniform float uUseDepth;
uniform vec2 uResolution;
uniform float uCamNear;
uniform float uCamFar;
uniform vec3 uCamForward;

uniform vec3 uCenter;      // root world position (lobes / stars are root-local)
uniform vec3 uProxyC;      // proxy sphere centre (root-local)
uniform float uBoundR;     // proxy sphere radius
uniform float uHalfSize;   // 3D texture half extent
uniform float uR;          // structure radius
uniform float uExtinction;
uniform float uEmission;
uniform float uRim;
uniform float uGlow;
uniform float uIntensity;
uniform int uSteps;
uniform float uDetail;
uniform float uFilm;
uniform float uFilmLook; // pc24b: look's uncapped film strength (pre-pc12c 10-05 look)
uniform float uPc24Iri;
uniform float uPc25Hue; // pc25c thin-film hue drift amplitude (rad)
uniform float uPc26Hue; // pc26c density-opposed hue offset amplitude (rad)
uniform float uPc26Gain; // pc26c 1 - normalised palette hue spread (JS)
uniform vec4 uPc26Th; // pc26c thickness drive: dens smoothstep lo/hi, viewTau mix, w mix
uniform float uPc27Guard;    // pc27d: 1 = thin-edge sat cap + lime guard
uniform float uPc27ThinSat;  // pc27d: HSV saturation ceiling on thin edges
uniform float uPc27LimeBack; // pc27d: strength of the sour (yellow-green) push-back, 1 = full
uniform float uPc28Steer;    // pc28b: 1 = one-way (cyan-ward) steering of green-band hues
uniform float uPc28GreenAmp; // pc28b: max one-way shift as a multiple of the rotation amplitude A
uniform float uPc28Off;      // pc28b: offset (x A) added before clamping to [0, amp*A] (slope 1 kept)
uniform float uPc27SourD;    // pc27d: min hue distance (0..1 turn) to 105 deg that the rotation may reach
uniform float uPc24SatMax; // pc24b chroma ceiling when uPc24Iri=1  // pc24b: 0 = pc23 iridescence, 1 = restored 10-05 oil-film iridescence (colour only)       // thin-film iridescence strength 0..1
uniform float uRays;       // clear-gas star in-scatter (volumetric shafts)
uniform float uSat;        // gas palette saturation
uniform float uBaked;      // 0 until 3D bake finishes
uniform float uDensScale;  // thin / dense veil (runtime, no rebake)
uniform float uHueBias;    // <0 lean to palette core, >0 lean to palette deep
uniform float uWrapTight;  // >1 hug structure tighter (sample remap)
// Seed-driven optical reactions (no rebake):
uniform vec3  uSigmaRgb;     // chromatic extinction ratios
uniform float uFilmOpd;      // thin-film OPD fringe scale
uniform float uHgFwd;        // forward HG g mean (~0.78)
uniform float uHgBack;       // back HG g mean (~-0.36)
uniform float uHgFwdW;       // forward lobe weight (~0.72)
uniform float uDustMul;      // dark-dust albedo multiplier
uniform float uGasEmit;      // ionized-gas emission vs dust balance
uniform float uPhaseBoost;   // overall scatter phase strength

// Multi-lobe layout: the ONE baked shell is instanced per star (+ a wide
// envelope lobe for multi-star civs), each with its own rotation /
// anisotropic scale / hue shift. Soft union of densities -> nebula spreads
// across the whole system instead of hugging star 0. No rebake.
uniform int   uLobeCount;
uniform vec3  uLobeC[MAX_LOBES];    // root-local lobe centres
uniform mat3  uLobeM[MAX_LOBES];    // local offset -> baked-volume space (rot * 1/scale)
uniform float uLobeW[MAX_LOBES];    // density weight
uniform float uLobeHue[MAX_LOBES];  // hue rotation (rad) -> colour range between lobes
uniform float uLobeLit[MAX_LOBES];  // 1 = baked star-shadow valid (a star sits at centre)
// Every star lights the gas (companions included).
uniform int   uStarCount;
uniform vec3  uStarsPos[MAX_STARS];
uniform float uStarsPow[MAX_STARS];
uniform float uStarsScale[MAX_STARS];
uniform vec3  uStarsCol[MAX_STARS];
uniform float uLite;       // 1 = multi-star lite path (fewer taps / lights)
uniform float uQuality;    // 1 = cinematic rim/detail path; 0 = perf/multi lite
uniform float uStructGlow; // CPU metal×dust gate for star glow (1=clear, 0=buried)
uniform vec3  uLaneSeed;   // pc14 foreground dust-lane noise offset (seeded)
uniform float uLaneAmt;    // pc14 lane extinction strength
uniform float uLaneBright; // pc14 lane lit-dust brightness
uniform vec3  uRadFade;    // pc15 gas emission radial falloff (inR, outR, floor) in uR units
uniform vec4  uLaneFade;   // pc15 lanes: (openIn, openOut, metalIn, metalOut) in uR units
uniform float uLaneOpenEmit; // pc15 lane lit-dust emission over OPEN pixels (no metal behind)
uniform float uLaneMetalEmit; // pc15b lane lit-dust emission over metal (deck veil)

// Seed palette family (thin -> thick), NOT a fixed cyan/magenta set.
uniform vec3  uPal0;       // near-star / thin core emission
uniform vec3  uPal1;       // thin gas
uniform vec3  uPal2;       // mid optical depth
uniform vec3  uPal3;       // thick / far
uniform vec3  uPalAccent;  // spatial accent (warp-param driven)
uniform vec3  uPalDeep;    // dark dust tint
uniform vec3  uPalSilver;  // backlit lining
uniform float uAccentAmt;
uniform float uHueSpread;  // spatial hue drift across warp param (rad)
uniform float uGreenCap;   // thin-film G clamp (palette dependent)
uniform vec3  uFilmPhase;  // iq cosine phase (palette dependent)
uniform sampler2D uBlueNoise; // pc19b
uniform float uBnScramble; // pc26e
uniform float uEdgeAA; // pc27b: 3x3 depth-coverage silhouette AA for the volume clip
uniform float uEdgeAASharp; // pc27b: 0 = tent coverage, 1 = smoothstep-sharpened
uniform float uPc22Dbg; // pc22 debug view (0 off)
uniform float uPc22Thick; // pc22 dense-core extinction boost
uniform float uPc22Lo;
uniform float uPc23;     // pc23 unified physical path
uniform float uPc23Lmax; // pc23 per-sample in-scatter soft clamp
uniform float uPc23Exp; // pc23e global exposure on unified path (colour only, alpha untouched)
uniform float uPc23NearL; // pc23e near-star luminance-cap raise (screen, applies to all pixels)
uniform float uPc23Edge; // pc23d lobe-box edge density fade start (0.495 = off)
uniform float uPc23Amb;  // pc23 view-independent ambient in-scatter lift // pc22i thick ramp start
uniform float uPc22Bury;  // pc22 thick-front true-volume composite over metal (0 = pc21c)
uniform float uJitAmt; // pcJwst16
uniform float uTaa;      // pcJwst14: 1 = temporal accumulation pass (full quality)
uniform float uTaaMode;  // 0 exact full march, 1 still: reuse exact history where depth 3x3 unchanged, 2 moving: 1/N steps + reprojected blend
uniform sampler2D uTaaHist;
uniform sampler2D uTaaHistD;
uniform mat4  uTaaPrevVP;
uniform float uTaaPhase;
uniform float uTaaN;
uniform float uTaaAlpha;
uniform float uTaaClamp;
uniform float uTaaClampAbs;
uniform float uAdaptSteps; // pcJwst13: 1 = perf quality adaptive steps
uniform float uJw12; // pcJwst12: 1 = lossless perf gates on, 0 = exact legacy path (A/B)
uniform float uStarVis; // pc19e CPU LOS transmittance camera->star (0 buried .. 1 clear)

varying vec3 vWorldPos;
${k0}

const vec3 HOT_CY = vec3(0.92, 0.97, 1.00); // white-hot — no cream

vec3 saturateCol(vec3 c, float s) {
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  return max(mix(vec3(l), c, s), 0.0);
}

// Rodrigues rotation about the grey axis = cheap hue rotation.
vec3 hueRot(vec3 c, float a) {
  const vec3 k = vec3(0.57735027);
  float ca = cos(a);
  return max(c * ca + cross(k, c) * sin(a) + k * dot(k, c) * (1.0 - ca), 0.0);
}
// pc27d helpers: HSV hue (0..1) / saturation, luminance-preserving saturation ceiling, yellow-green band weight
float hue27(vec3 c) {
  float mx = max(max(c.r, c.g), c.b), mn = min(min(c.r, c.g), c.b), d = mx - mn;
  if (d < 1e-5) return 0.0;
  float h = (mx == c.r) ? mod((c.g - c.b) / d, 6.0) : ((mx == c.g) ? (c.b - c.r) / d + 2.0 : (c.r - c.g) / d + 4.0);
  return h / 6.0;
}
float sat27(vec3 c) { float mx = max(max(c.r, c.g), c.b); return mx > 1e-5 ? (mx - min(min(c.r, c.g), c.b)) / mx : 0.0; }
vec3 capSat27(vec3 c, float S) {
  float mx = max(max(c.r, c.g), c.b), mn = min(min(c.r, c.g), c.b);
  if (mx < 1e-5 || (mx - mn) / mx <= S) return c;
  float Lq = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float den = (mx - mn) - S * (mx - Lq);
  float k = den > 1e-5 ? clamp(S * Lq / den, 0.0, 1.0) : 1.0;
  return max(mix(vec3(Lq), c, k), 0.0);
}

float henyeyGreenstein(float cosT, float g) {
  g = clamp(g, -0.90, 0.90); // pc19g: |g| >= 1 is not a phase function (negative lobe / pole)
  float g2 = g * g;
  return (1.0 - g2) / pow(max(1.0 + g2 - 2.0 * g * cosT, 1e-4), 1.5);
}

void dualLobeHG_RGB(float cosT, out vec3 fwdW, out vec3 backW) {
  // pc19g: keep every channel's g a valid HG lobe (was g_B = gf + 0.08 up to 1.03)
  float gf = clamp(uHgFwd, 0.35, 0.80);
  float gb = clamp(uHgBack, -0.75, -0.05);
  vec3 gF = vec3(gf - 0.08, gf, gf + 0.06);
  vec3 gB = vec3(gb + 0.06, gb, gb - 0.06);
  float wf = clamp(uHgFwdW, 0.35, 0.92);
  float wb = 1.0 - wf;
  fwdW  = wf * vec3(
    henyeyGreenstein(cosT, gF.r),
    henyeyGreenstein(cosT, gF.g),
    henyeyGreenstein(cosT, gF.b));
  backW = wb * vec3(
    henyeyGreenstein(cosT, gB.r),
    henyeyGreenstein(cosT, gB.g),
    henyeyGreenstein(cosT, gB.b));
}

// iq cosine palette driven by thin-film OPD; phase comes from the palette.
vec3 iqCosSpectrum(float t) {
  vec3 a = vec3(0.48, 0.40, 0.52);
  vec3 b = vec3(0.50, 0.42, 0.50);
  vec3 col = a + b * cos(6.2831853 * (t + uFilmPhase));
  col.g = min(col.g, max(col.r, col.b) * uGreenCap);
  return max(col, 0.0);
}

vec3 thinFilmFromOpd(float thickness, float cosI, float fil, float rim) {
  float d = thickness * (0.55 + 0.45 * fil) * (0.65 + 0.55 * rim);
  float opd = 2.0 * 1.33 * d * max(cosI, 0.04);
  return iqCosSpectrum(opd * uFilmOpd);
}

// Optical depth -> position on the seeded palette ramp.
vec3 depthHue(float tau01) {
  float t = clamp(tau01 + uHueBias * 0.42, 0.0, 1.0);
  vec3 mid23 = mix(uPal2, uPal3, 0.5);
  vec3 c = mix(uPal0, uPal1, smoothstep(0.0, 0.22, t));
  c = mix(c, uPal2, smoothstep(0.18, 0.55, t));
  c = mix(c, mix(mid23, uPal3, smoothstep(0.55, 0.85, t)), smoothstep(0.45, 1.0, t));
  if (uHueBias < 0.0) c = mix(c, mix(uPal0, uPal1, 0.55), clamp(-uHueBias, 0.0, 1.0) * 0.45);
  else c = mix(c, mix(uPal2, mid23, 0.55), clamp(uHueBias, 0.0, 1.0) * 0.4);
  return c;
}

vec3 chromaticShadow(float Tshadow) {
  // pc12: near-achromatic extinction — kill cyan/green fringe at dens↔metal
  float s = max(Tshadow, 1e-4);
  vec3 sig = mix(vec3(1.0), max(uSigmaRgb, vec3(0.70)), 0.28);
  return pow(vec3(s), sig * 0.92);
}

// smooth erf approximation (Winitzki), |err| < 4e-4
float erfA(float x) {
  float x2 = x * x;
  float a = 0.147;
  return sign(x) * sqrt(1.0 - exp(-x2 * (1.2732395 + a * x2) / (1.0 + a * x2)));
}

float viewZToDepthDistance(float d) {
  float ndc = d * 2.0 - 1.0;
  return (2.0 * uCamNear * uCamFar) / (uCamFar + uCamNear - ndc * (uCamFar - uCamNear));
}

// Multi-lobe sample. Returns (dens, colourParam, starShadow, filament); hue out.
vec4 sampleNeb(vec3 pl, out float hueOut) {
  float keep = 1.0, fil = 0.0, wsum = 0.0, wacc = 0.0, shacc = 0.0, hacc = 0.0;
  for (int i = 0; i < MAX_LOBES; i++) {
    if (i >= uLobeCount) break;
    vec3 tc = (uLobeM[i] * (pl - uLobeC[i])) * (uWrapTight / (2.0 * uHalfSize));
    float ma23 = max(max(abs(tc.x), abs(tc.y)), abs(tc.z));
    if (ma23 > 0.495) continue;
    vec4 s = texture(uVol, tc + 0.5);
    float di = clamp(s.r * uLobeW[i], 0.0, 1.0);
    if (uPc23 > 0.5) di *= 1.0 - smoothstep(uPc23Edge, 0.495, ma23); // pc23d: no hard box faces
    keep *= 1.0 - di;
    fil = max(fil, s.a * min(uLobeW[i], 1.0));
    float wt = di + 0.15 * s.a + 1e-3;
    wsum += wt;
    wacc += wt * s.g;
    shacc += wt * mix(0.8, s.b, uLobeLit[i]);
    hacc += wt * uLobeHue[i];
  }
  float inv = 1.0 / max(wsum, 1e-4);
  hueOut = hacc * inv;
  return vec4(1.0 - keep, wacc * inv, wsum > 0.0 ? shacc * inv : 1.0, fil);
}
float sampleDens(vec3 pl) {
  float keep = 1.0;
  for (int i = 0; i < MAX_LOBES; i++) {
    if (i >= uLobeCount) break;
    vec3 tc = (uLobeM[i] * (pl - uLobeC[i])) * (uWrapTight / (2.0 * uHalfSize));
    float ma23 = max(max(abs(tc.x), abs(tc.y)), abs(tc.z));
    if (ma23 > 0.495) continue;
    float ef23 = uPc23 > 0.5 ? 1.0 - smoothstep(uPc23Edge, 0.495, ma23) : 1.0; // pc23d
    keep *= 1.0 - clamp(texture(uVol, tc + 0.5).r * uLobeW[i] * ef23, 0.0, 1.0);
  }
  return 1.0 - keep;
}

// pc14: foreground dust lanes — 3D, view-independent, shell hugging the megastructure
// hull (0.6R..1.9R) so SOME lanes always sit between camera and FG decks.
// pcJwst12 perf (lossless): 'need' = smallest lane value the caller can use (ld > 1e-3).
// Every early-out below only fires when a rigorous upper bound (vnoise in [0,1]) proves the
// final value is < 0.999 * need, i.e. the caller would discard it anyway -> identical output.
float jw12BandMax(float lo, float span) {
  float dmin = max(max(lo - 0.56, 0.56 - (lo + span)), 0.0) - 1e-4;
  return clamp(1.0 - max(dmin, 0.0) / 0.075, 0.0, 1.0);
}
float fgLane(vec3 pl, float need) {
  float r0 = length(pl);
  if (r0 > 2.4 * uR) return 0.0;
  float need9 = 0.999 * need;
  vec3 q = pl / uR * 1.35 + uLaneSeed;
  // pc14d: low-freq clump mask → lane PATCHES with clean black-metal gaps
  // (pcJwst12: evaluated first — it does not depend on lump; shell <= 1 and bb <= 1)
  float clump = smoothstep(0.42, 0.62, vnoise(q * 0.75 + vec3(31.0, 5.0, 17.0)));
  if (clump < need9) return 0.0;
  // lumpy boundary: radius warped by low-freq noise → no spherical limb doughnut
  float lump = vnoise(pl / uR * 0.85 + uLaneSeed.zxy * 0.37 + 3.1);
  float r = r0 * (0.72 + 0.62 * lump);
  float shell = smoothstep(0.22 * uR, 0.60 * uR, r0) * (1.0 - smoothstep(1.30 * uR, 1.90 * uR, r));
  if (shell < 1e-3) return 0.0;
  float cs = clump * shell;
  if (cs < need9) return 0.0;
  float wv = vnoise(q * 1.7 + 7.3);
  vec3 lq = q + vec3(wv * 0.95, wv * 0.25, -wv * 0.75);
  float n1 = 0.58 * vnoise(lq * vec3(1.0, 2.3, 1.0));
  float b1 = jw12BandMax(n1, 0.42);
  if (b1 * b1 * cs < need9) return 0.0;
  float n2 = 0.27 * vnoise(lq * 3.1 + 19.1);
  float b2 = jw12BandMax(n1 + n2, 0.15);
  if (b2 * b2 * cs < need9) return 0.0;
  float nz = n1 + n2 + 0.15 * vnoise(lq * 7.3 + 41.7);
  // ridged band → lanes are filament ribbons, not fog sheets
  float band = 1.0 - abs(nz - 0.56) / 0.075;
  float bb = clamp(band, 0.0, 1.0);
  return bb * bb * clump * shell;
}
void main() {
  if (uBaked < 0.5) discard;
  if (uTaa > 0.5 && uTaaMode > 0.5 && uTaaMode < 1.5) { // pcJwst14 still: exact history reuse
    bool same14 = true;
    for (int j14 = -1; j14 <= 1; j14++) for (int i14 = -1; i14 <= 1; i14++) {
      vec2 uq14 = (gl_FragCoord.xy + vec2(float(i14), float(j14))) / uResolution;
      if (texture(uDepth, uq14).x != texture(uTaaHistD, uq14).x) same14 = false;
    }
    if (same14) { gl_FragColor = texture(uTaaHist, gl_FragCoord.xy / uResolution); return; }
  }
  vec3 ro = cameraPosition;
  vec3 rd = normalize(vWorldPos - ro);
  float ang25 = acos(clamp(dot(rd, normalize(uStarsPos[0] + uCenter - ro)), -1.0, 1.0)); // pc25d per-ray angle to star

  vec3 oc = ro - (uCenter + uProxyC);
  float b = dot(oc, rd);
  float c = dot(oc, oc) - uBoundR * uBoundR;
  float h = b * b - c;
  if (h <= 0.0) discard;
  h = sqrt(h);
  float tNear = max(-b - h, 0.0);
  float tFar = -b + h;

  // Scene depth from opaque megastructure prepass.
  // Inner 5-tap = dens/burial silhouette; outer glow taps dilate metal coverage so
  // star glow soft-fades BEFORE the hard edge (no half-disk cookie-cut).
  float tScene = 1e20;
  float softW = 0.0;
  float backKeep = 0.0;          // fraction of behind-metal volume kept (edge AA only)
  float metalCov = 0.0;          // 0..1 opaque structure coverage of this pixel
  float metalHard = 0.0;         // 1 = this pixel's depth is metal (no soft halo 描线)
  float glowCov = 0.0;           // dilated coverage — gates star glow/halo softly
  float tFarFull = tFar;
  // pc20: centre depth only (no dilated silhouette ghosts) + FULL front-of-metal raymarch.
  // Metal pixel => tScene clips the march; dens/lanes with t < tScene WRAP in front of decks.
  // Samples at the metal contact stay absorption-only (surfFade / nearMetal) -- no gas paint-on-face.
  // Open pixel => tScene stays 1e20, full volume as before.
  if (uUseDepth > 0.5 && uEdgeAA > 0.5) { // pc27b
    float dC = texture(uDepth, gl_FragCoord.xy / uResolution).x;
    float cw27 = dC < 0.99999 ? 4.0 : 0.0;
    float dN27 = dC;
    for (int j27 = -1; j27 <= 1; j27++) for (int i27 = -1; i27 <= 1; i27++) {
      if (i27 == 0 && j27 == 0) continue;
      float dd27 = texture(uDepth, (gl_FragCoord.xy + vec2(float(i27), float(j27))) / uResolution).x;
      if (dd27 < 0.99999) { cw27 += (i27 == 0 || j27 == 0) ? 2.0 : 1.0; dN27 = min(dN27, dd27); }
    }
    float cov27 = cw27 / 16.0;
    cov27 = mix(cov27, smoothstep(0.0, 1.0, cov27), uEdgeAASharp);
    if (cov27 > 0.0) {
      bool ctr27 = dC < 0.99999;
      metalHard = ctr27 ? 1.0 : 0.0;
      metalCov = metalHard;
      glowCov = metalHard;
      float viewDist = viewZToDepthDistance(ctr27 ? dC : dN27);
      tScene = viewDist / max(dot(rd, uCamForward), 1e-4);
      tScene -= 0.01 * uR;
      softW = clamp(0.02 * uR, 0.06, 0.28);
      backKeep = 1.0 - cov27;
      if (backKeep < 1e-3) tFar = min(tFar, max(tNear + 1e-4, tScene));
    }
  } else if (uUseDepth > 0.5) {
    float dC = texture(uDepth, gl_FragCoord.xy / uResolution).x;
    if (dC < 0.99999) {
      metalHard = 1.0;
      metalCov = 1.0;
      glowCov = 1.0; // centre-only: this pixel is metal (no neighbor dilation = no echo ghosts)
      float viewDist = viewZToDepthDistance(dC);
      tScene = viewDist / max(dot(rd, uCamForward), 1e-4);
      tScene -= 0.01 * uR;
      softW = clamp(0.02 * uR, 0.06, 0.28);
      backKeep = 0.0; // hard stop -- zero volume behind opaque metal
      tFar = min(tFar, max(tNear + 1e-4, tScene));
    }
  }
  float starGlowGate = pow(max(0.0, 1.0 - glowCov), 1.15) * clamp(uStructGlow, 0.0, 1.0);
  if (uStructGlow < 0.04) starGlowGate = 0.0; // truly buried
  float sgg23 = (uPc23 > 0.5) ? ((uStructGlow < 0.04) ? 0.0 : clamp(uStructGlow, 0.0, 1.0)) : starGlowGate; // pc23 open value for all rays
  // pc20: NO early-return on metal -- march the camera->metal segment so dens/lanes wrap.
  if (tFar <= tNear) discard;

  // pcJwst13: quality 'perf' = constant-spacing adaptive steps (short rays take fewer); 'full' = original
  int stepsEff = uSteps;
  if (uAdaptSteps > 0.5) stepsEff = int(clamp(ceil(float(uSteps) * (tFar - tNear) / max(1.2 * uBoundR, 1e-3)), 24.0, float(uSteps)));
  if (uTaa > 0.5 && uTaaMode > 1.5) stepsEff = max(1, uSteps / int(uTaaN + 0.5)); // pcJwst14
  float dt = (tFar - tNear) / float(stepsEff);
  // Spatial dither only in open gas — near metal it creates circular stipple/leak rings.
  // pc19: decorrelated per-pixel dither (no IGN diagonal hatch, no metal-side slicing)
  float jitter = texture(uBlueNoise, gl_FragCoord.xy / 64.0).r; // pc19b blue noise
  if (uBnScramble > 0.5) { // pc26e: de-tile (per-64px-tile offset + value rotation)
    vec2 tile26 = floor(gl_FragCoord.xy / 64.0);
    vec3 h26 = fract(sin(vec3(dot(tile26, vec2(127.1, 311.7)), dot(tile26, vec2(269.5, 183.3)), dot(tile26, vec2(419.2, 371.9)))) * 43758.5453);
    jitter = fract(texture(uBlueNoise, (gl_FragCoord.xy + floor(h26.xy * 64.0)) / 64.0).r + h26.z);
  }
  jitter = mix(0.5, jitter, uJitAmt); // pcJwst16 test
  if (uTaa > 0.5 && uTaaMode > 1.5) jitter = (jitter + uTaaPhase) / uTaaN; // pcJwst14 interleaved subsets: union over phases == the full-mode sample set
  float t = tNear + dt * jitter;
  float taaTm = 1.0, taaA = 0.0, taaT = 0.0; // pcJwst14 opacity-weighted representative depth

  vec3 col = vec3(0.0);
  vec3 Tr = vec3(1.0);
  // Transmittance at the ray's closest approach to star 0: gas BEHIND the star
  // still adds light but must not hide the star sprite; dust in FRONT does.
  vec3 starW = uCenter + uStarsPos[0];
  float tStar = dot(starW - ro, rd);
  float dRay = length(ro + rd * tStar - starW);
  float starMask = (tStar > tNear && tStar < tFar) ? exp(-pow(dRay / (0.32 * uR), 2.0)) : 0.0;
  // Screen-ray proximity to star (constant along ray). Foreground dens on this ray
  // silhouettes the disc even when 3D nd is large — must use this, not only nd.
  // TIGHT core only (pc5 1.75*uR ionized the whole dens shell → self-emissive look)
  float rayNearStar = exp(-pow(dRay / max(0.55 * uR, 1e-3), 2.0));
  vec3 TrStar = vec3(1.0);
  bool starPassed = tStar <= tNear;
  // Transmittance accumulated ONLY in FRONT of opaque metal — drives burial alpha.
  // (Full Tr can keep marching past edge backKeep; starMask mix must not un-bury metal.)
  vec3 TrFront = vec3(1.0);
  bool frontPassed = !(tScene < 1e19);
  float densFrontMax = 0.0;
  float densFrontAcc = 0.0;
  float densNearMax = 0.0; // dens within soft band of metal depth (coplanar / near)
  float glowFrontAcc = 0.0; // glow/shaft energy in FRONT of metal (can tint without dens)
  float laneTr = 1.0;      // pc14 lane transmittance (front-to-back)
  vec3 laneL = vec3(0.0);  // pc14 lane lit-dust premul colour
  // keep aperture / star LOS open (screen-ray distance to star)
  float laneOpen = smoothstep(0.22 * uR, 0.70 * uR, dRay); // pc20e: more lane wrap near aperture rim
  // pc15: lanes are a deck VEIL — full only on metal pixels; open sky gets absorption + faint tint
  float laneMetal = max(metalHard, smoothstep(0.10, 0.50, metalCov));
  if (uPc23 > 0.5) laneMetal = 0.0; // pc23: lanes identical on hull and open rays
  // pc15b: screen-radial falloff of the deck veil — bright near aperture, outer decks stay dark
  float laneScr = mix(0.16, 1.0, 1.0 - smoothstep(0.85 * uR, 1.65 * uR, dRay));

  for (int i = 0; i < MAX_STEPS; i++) {
    if (i >= stepsEff || max(max(Tr.r, Tr.g), Tr.b) < 0.01) break;
    if (!starPassed && t >= tStar) { TrStar = Tr; starPassed = true; }
    if (!frontPassed && t >= tScene) { TrFront = Tr; frontPassed = true; }
    vec3 p = ro + rd * t;
    vec3 pl = p - uCenter;
    // pc23: hull influence only at the contact band (same gas on hull/open rays elsewhere)
    float mH23 = metalHard;
    if (uPc23 > 0.5) mH23 = (tScene < 1e19) ? (1.0 - smoothstep(0.0, 0.35 * uR, tScene - t)) : 0.0;

    // --- star lights the gas; multi-star lite = primary only (companions = sprites) ---
    float starI = 0.0;
    vec3 starCol = vec3(0.0);
    vec3 glowAcc = vec3(0.0);
    float bestI = -1.0;
    vec3 Ldir = vec3(0.0, 1.0, 0.0);
    float nd = 10.0;
    int kLit = (uLite > 0.5) ? 1 : uStarCount;
    for (int k = 0; k < MAX_STARS; k++) {
      if (k >= kLit) break;
      vec3 toP = pl - uStarsPos[k];
      float dist = length(toP);
      float ndk = dist / (uR * uStarsScale[k]);
      float ik = uStarsPow[k] / (1.0 + ndk * ndk * 2.5);
      starI += ik;
      starCol += ik * uStarsCol[k];
      if (ik > bestI) { bestI = ik; Ldir = toP / max(dist, 1e-3); nd = ndk; }
      float rel = uStarsPow[k] / max(uStarsPow[0], 1e-3);
      // Volumetric soft-ball FULLY OFF — mint thunder orb residual killed.
      float gk = (uPc23 > 0.5 && uJw12 > 0.5) ? 0.0 : exp(-ndk / 0.028); // pcJwst12: glowAcc only feeds legacy path (x0.0 in col)
      if (k == 0) {
        vec3 gcol = mix(uPal0, HOT_CY, 0.06 * exp(-ndk * 10.0));
        glowAcc += gk * gcol * uStarsCol[k] * uStarsScale[k] * 0.002;
      } else {
        glowAcc += gk * uStarsCol[k] * uPal1 * uStarsScale[k] * 0.0008 * rel;
      }
    }
    starCol /= max(starI, 1e-4);
    float cosT = dot(Ldir, -rd);

    float lobeHue;
    vec4 s = sampleNeb(pl, lobeHue);
    float densRaw = clamp(s.r * uDensScale, 0.0, 1.5);
    float dens = densRaw;
    float shadow = s.b;
    float w = s.g;
    float fil = clamp(s.a * mix(1.0, uDensScale, 0.5), 0.0, 1.5);
    // pc15: emission radial falloff — bright near star/centre, fades to dark dust toward outer shell
    float radE;
    {
      float rC = min(length(pl) / max(uR, 1e-3), nd);
      float f = smoothstep(uRadFade.x, uRadFade.y, rC);
      radE = mix(1.0, uRadFade.z, f * (2.0 - f));
    }
    // pc14: foreground lanes — only in front of metal (t < tScene) on metal pixels
    if (uLaneAmt > 1e-4 && laneOpen > 1e-3 && laneTr > 0.02 && t < tScene) {
      float rr = length(pl) / max(uR, 1e-3);
      // pc15: open pixels — lanes die out beyond ~1.1-1.7R (no dark/bright limb ring over the sky)
      float laneRadOpen = 1.0 - smoothstep(uLaneFade.x, uLaneFade.y, rr);
      float laneRadMetal = (1.0 - 0.80 * smoothstep(uLaneFade.z, uLaneFade.w, rr)) * laneScr * uLaneMetalEmit;
      float laneMul12 = laneOpen * mix(laneRadOpen, 1.0, laneMetal);
      float ld = laneMul12 > 0.0 ? fgLane(pl, uJw12 > 0.5 ? 1e-3 / laneMul12 : 0.0) * laneOpen * mix(laneRadOpen, 1.0, laneMetal) : 0.0; // pcJwst12 lossless gate (same product order)
      if (ld > 1e-3) {
        // pc16: metal lanes absorb harder so veil buries rear decks (emit still laneRadMetal)
        float la = 1.0 - exp(-ld * uLaneAmt * (7.0 / max(uR, 1e-3)) * dt * mix(1.0, 2.85, laneMetal)); // pc20b stronger FG lane absorb
        vec3 lanePal = hueRot(mix(uPal2, uPal3, 0.45), lobeHue);
        float lpl = max(dot(lanePal, vec3(0.2126, 0.7152, 0.0722)), 1e-3);
        lanePal = mix(vec3(1.0), lanePal / lpl, 0.70); // luminance-normalised, half desat
        lanePal = min(lanePal, vec3(1.6));
        float lit = (0.35 + 0.65 * shadow) / (1.0 + rr * rr * 0.9);
        vec3 laneC = lanePal * (0.012 + 0.065 * lit) * uLaneBright;
        // pc20e: open sky uses openEmit; metal gets faint lit-dust (wrap) via uLaneMetalEmit
        laneC *= mix(uLaneOpenEmit * laneRadOpen * laneRadOpen, max(laneRadMetal, 0.12) * 0.55, laneMetal);
        float trG = (Tr.r + Tr.g + Tr.b) * 0.333;
        laneL += laneTr * la * laneC * trG;
        laneTr *= 1.0 - la;
      }
    }
    // Front-of-metal dens probe uses RAW dens (pre-carve).
    // pc10d: mild bleed + narrower densNear band (avoid nebula luminance nuke)
    if ((uPc23 < 0.5 || uJw12 < 0.5) && (!frontPassed || t < tScene + softW * 0.55)) { // pcJwst12: legacy-only
      densFrontMax = max(densFrontMax, densRaw);
      densFrontAcc += densRaw * dt;
    }
    // pc13c: wider coplanar wrap so dens hugging metal buries decks
    if ((uPc23 < 0.5 || uJw12 < 0.5) && tScene < 1e19 && abs(t - tScene) < softW * 1.85) { // pcJwst12: legacy-only
      densNearMax = max(densNearMax, densRaw);
    }
    // HARD kill soft dens SHELL BALL (bake ~1.05R): carve spherical isosurface
    // so dens reads as irregular wisps/rings — mint/teal thunder orb residual.
    {
      float shellIso = exp(-pow((nd - 1.05) / 0.48, 2.0));
      float ballGate = shellIso * (1.0 - smoothstep(0.04, 0.28, fil));
      dens *= mix(1.0, 0.04 + 0.35 * fil + 0.10 * w, clamp(ballGate * 1.15, 0.0, 1.0)); // pc11b keep mid gas
      // Kill polar + mid-latitude shell → break perfect ball into ring preference
      float ny = abs(normalize(pl + 1e-4).y);
      dens *= mix(1.0, mix(1.0, 0.08, ny), clamp(ballGate * 1.2, 0.0, 1.0));
      // Broad clear cavity — empty/soft shell must not fill as glowing ball
      float coreClear = (1.0 - smoothstep(0.12, 1.15, nd)) * mix(1.0 - metalHard, 1.0, step(0.5, uPc22Bury)); // pc22c same field on hull rays
      dens *= mix(1.0, 0.004 + 0.22 * fil, coreClear);
      fil *= mix(1.0, 0.12 + 0.55 * (1.0 - shellIso), ballGate);
    }

    float viewTau = 1.0 - (Tr.r + Tr.g + Tr.b) * 0.333;
    float starTau = 1.0 - shadow;
    vec3 shRGB = chromaticShadow(shadow);

    // Hard-ish contact: narrow band only (stable under camera move; no swim)
    float surfFade = (tScene < 1e19)
      ? max(smoothstep(0.0, max(softW, dt * 0.8), tScene - t), t > tScene ? backKeep : 0.0)
      : 1.0;
    float occW = (tScene < 1e19 && t > tScene) ? backKeep : 1.0;
    // Match dens fade width — wide glowFade was the swimming halo around metal
    float glowFade = (tScene < 1e19)
      ? max(smoothstep(0.0, max(softW * 1.15, dt * 1.0), tScene - t), t > tScene ? backKeep : 0.0)
      : 1.0;

    // Soft volumetric glow. Over metalHard: kill. Open cavity: NEVER apply
    // starGlowGate — metal glowCov dilation was blackening the near-star shell.
    // pc13c: soft metalCov edges must NOT keep full gas emit (was teal glowing outline)
      // pc20: emission allowed in FRONT of metal (wrapping dens/lanes); kill only at contact.
      float nearMetal = (tScene < 1e19)
        ? (1.0 - smoothstep(0.0, max(softW * 1.6, dt * 1.8), max(tScene - t, 0.0)))
        : 0.0;
      float metalFace = max(metalHard, smoothstep(0.18, 0.72, metalCov));
      float metalEmitGate = 1.0 - nearMetal * metalFace;
      float edgeEmitGate = metalEmitGate * mix(1.0, 0.55, glowCov * glowCov * nearMetal);
    // Open-gas glow gate: full in clear sky; only soft-dim near metal face
    float openGlowGate = mix(1.0, starGlowGate, metalFace * nearMetal);
    float glowStep = length(Tr * uGlow * glowAcc) * dt * glowFade * openGlowGate * edgeEmitGate;
    // Amp 0 — residual soft sphere from volumetric glowAcc fully suppressed
    col += Tr * dt * uGlow * glowAcc * glowFade * openGlowGate * edgeEmitGate * 0.0;
    // No cavity soft-ball fill — empty core stays dark; dens blobs provide lit gas
    if (!frontPassed || t < tScene) {
      glowFrontAcc += glowStep;
    }

    vec3 nearCol = hueRot(uPal0, lobeHue);
    // Tyndall / clear-gas volumetric shafts — ALWAYS when uRays>0 (silhouette reads
    // through lit gas; multi keeps shafts at reduced strength via uniform).
    if (uRays > 1e-4) {
      float clear = (1.0 - smoothstep(0.02, 0.22, dens)) * shadow;
      float hgFwd = henyeyGreenstein(cosT, 0.84) * 0.0796;
      hgFwd = hgFwd / (1.0 + hgFwd * 2.5);
      vec3 shaftHue = mix(nearCol, mix(uPal1, uPal3, smoothstep(0.7, 1.6, nd)),
                          smoothstep(0.35, 1.2, nd));
      shaftHue = mix(shaftHue, depthHue(starTau * 0.55 + viewTau * 0.35), 0.30);
      float shaftGate = clear * smoothstep(0.25, 0.65, nd) * (1.0 - smoothstep(1.4, 2.05, nd));
      // Boost shafts slightly so megastructure cuts a readable dark form in the lit gas
      float shaftAmp = (uLite > 0.5 ? 2.4 : 3.2);
      float shaftStep = length(Tr * uRays * starI * hgFwd * shaftHue * shaftGate * shaftAmp) * dt * surfFade * edgeEmitGate;
      col += Tr * laneTr * dt * uRays * starI * hgFwd * shaftHue * shaftGate * shaftAmp * surfFade * edgeEmitGate * radE;
      if (!frontPassed || t < tScene) glowFrontAcc += shaftStep * 0.55;
    }

    if (dens > 0.003 || fil > 0.003) {
      float baseDens = dens;
      if (uDetail > 0.5) {
        float nz = 0.65 * vnoise(p * 2.4 + 11.0) + 0.35 * vnoise(p * 5.1 + 3.7);
        dens = max(0.0, dens * 1.15 - (1.0 - nz) * 0.26 * (1.0 - dens));
      }

      float gasFrac = clamp(fil * 1.35 + (1.0 - smoothstep(0.18, 0.75, baseDens)) * 0.65, 0.0, 1.0);
      // Near-CORE dens ionize only — steep nd falloff; mid/far keep dust/gas mix
      float hullNear22 = (tScene < 1e19) ? (1.0 - smoothstep(0.0, 0.35 * uR, tScene - t)) : 0.0;
      float mGate22 = mix(1.0 - metalHard, 1.0 - metalHard * hullNear22, step(0.5, uPc22Bury)); // pc22h
      float nearForce = exp(-nd * 2.6) * mGate22 // pc19c 3D only (pc22h contact-only hull gate)
                      * smoothstep(0.05, 0.25, baseDens);
      gasFrac = mix(gasFrac, max(gasFrac, 0.88), nearForce);
      float dustFrac = 1.0 - gasFrac;
      float lane = 0.5 + 0.5 * sin(6.28318531 * (w * 2.1 + nd * 0.7));
      lane = mix(0.12, 1.0, smoothstep(0.18, 0.72, lane));

      vec3 fwdW, backW;
      dualLobeHG_RGB(cosT, fwdW, backW);
      float phaseScalar = (fwdW.g + backW.g) * 0.0796;

      // Rim derivative costs a full multi-lobe fetch — skip when multi-star / perf.
      float rim = 0.0;
      if (uQuality > 0.5 && uLite < 0.5 && uStarCount <= 1) {
        float d2 = sampleDens(pl - Ldir * 0.5);
        rim = clamp((baseDens - d2) / 0.55, 0.0, 1.0);
        rim = rim * rim * (3.0 - 2.0 * rim) * 0.85;
        rim *= smoothstep(0.02, 0.3, baseDens) * (1.0 - smoothstep(0.45, 1.0, baseDens));
      } else if (uStarCount > 1) {
        // cheap lobe stand-in: density falloff vs warp param
        rim = clamp(baseDens * (1.0 - baseDens) * 1.6, 0.0, 0.55);
      }

      float thickness = mix(0.10, 1.70, w)
                      * mix(0.70, 1.35, fil)
                      * mix(0.55, 1.30, rim)
                      * mix(1.20, 0.50, abs(cosT));
      float cosI = mix(0.12, 1.0, abs(cosT));
      cosI = mix(cosI, 0.06 + 0.45 * (1.0 - abs(cosT)), rim);
      vec3 oil = saturateCol(thinFilmFromOpd(thickness, cosI, fil, rim), uSat);

      float tauHue = clamp(starTau * 0.55 + viewTau * 0.45 + nd * 0.18, 0.0, 1.0);
      vec3 gasHue = depthHue(tauHue);
      // spatial colour range: lobe hue + warp-param drift + accent pockets
      gasHue = hueRot(gasHue, lobeHue + (w - 0.5) * uHueSpread);
      float acc = smoothstep(0.58, 0.9, w + 0.18 * fil) * uAccentAmt;
      gasHue = mix(gasHue, hueRot(uPalAccent, lobeHue * 0.5), acc);
      gasHue = saturateCol(gasHue, uSat);
      // pc11c: suppress oil iridescence over/near metal (异色 fringe at dens occlusion)
      float filmGate = clamp(uFilm, 0.0, 1.0) * (1.0 - metalHard) * (1.0 - smoothstep(0.2, 0.85, metalCov));
      float film24 = clamp(mix(uFilm, uFilmLook, uPc24Iri), 0.0, 1.0);
      if (uPc23 > 0.5) filmGate = film24 * (1.0 - mH23);
      gasHue = mix(gasHue, oil, filmGate * mix(0.22 + 0.30 * rim, 0.35 + 0.45 * rim, uPc24Iri) * gasFrac);
      vec3 pre27 = gasHue; // pc27d
      float g27 = 0.0;
      float a28 = 0.0; // pc28b: total pc25+pc26 rotation (rad)
      float A28 = 0.0; // pc28b: its amplitude (max |a28| at this sample)
      if (uPc25Hue > 0.0) {
        // pc25c: thin-film style hue drift (colour only; strongest on thin edges / wisps, weak in dense cores)
        float thinW = mix(0.30, 1.0, 1.0 - smoothstep(0.15, 0.85, baseDens)) * (1.0 - 0.5 * smoothstep(0.40, 0.95, viewTau));
        thinW = max(thinW, 0.85 * fil * (1.0 - smoothstep(0.50, 0.95, baseDens)));
        float ph25 = 6.28318531 * (1.6 * ang25 + 0.85 * w + 0.20 * rim); // pc25d: ray-coherent phase
        float hShift = uPc25Hue * thinW * sin(ph25) * (1.0 - mH23 * step(0.5, uPc23)) * uPc26Gain; // pc26c: x(1-spread)
        gasHue = hueRot(gasHue, hShift);
        a28 += hShift;
        A28 += uPc25Hue * thinW * (1.0 - mH23 * step(0.5, uPc23)) * uPc26Gain;
      }

      if (uPc26Hue > 0.0) {
        // pc26c: thin edges vs thick core in opposition (+ / -), not a global tint
        float th26 = clamp(mix(smoothstep(uPc26Th.x, uPc26Th.y, baseDens), smoothstep(0.05, 0.90, viewTau), uPc26Th.z) * (1.0 - uPc26Th.w) + uPc26Th.w * smoothstep(0.25, 1.0, w), 0.0, 1.0);
        float g26 = 1.0 - 2.0 * th26;
        g27 = g26;
        float a26 = uPc26Hue * uPc26Gain * g26 * (1.0 - mH23 * step(0.5, uPc23));
        gasHue = hueRot(gasHue, a26);
        a28 += a26;
        A28 += uPc26Hue * uPc26Gain * (1.0 - mH23 * step(0.5, uPc23));
      }
      if (uPc28Steer > 0.5) { // pc28b: green band -> shifts only toward cyan / blue-violet
        float hP28 = hue27(pre27);
        float wG28 = smoothstep(0.222, 0.250, hP28) * (1.0 - smoothstep(0.486, 0.528, hP28)) * smoothstep(0.04, 0.12, sat27(pre27));
        gasHue = hueRot(pre27, mix(a28, clamp(a28 + uPc28Off * A28, 0.0, uPc28GreenAmp * A28), wG28)); // slope-1 one-way: [0, amp*A]
      }
      if (uPc27Guard > 0.5) { // pc27d: lime guard + thin-edge saturation ceiling
        // sour guard: the iridescent rotation may not bring the hue closer to yellow-green (105 deg) than
        // min(pre-rotation distance, uPc27SourD); pushes back along the hue circle (continuous, colour only).
        float hA27 = hue27(pre27), hB27 = hue27(gasHue);
        float sB27 = fract(hB27 - 0.2917 + 0.5) - 0.5;
        float sA27 = fract(hA27 - 0.2917 + 0.5) - 0.5;
        float dA27 = abs(sA27), dB27 = abs(sB27);
        float lim27 = min(dA27, uPc27SourD);
        bool cross27 = sign(sA27) != sign(sB27) && dA27 < 0.25; // rotation swept THROUGH yellow-green: return to the pre side
        if ((dB27 < lim27 || cross27) && sat27(gasHue) > 0.04) gasHue = hueRot(gasHue, (sign(sA27) * lim27 - sB27) * uPc27LimeBack * 6.2831853);
        float thin27 = max(g27, 0.0) * (1.0 - mH23 * step(0.5, uPc23));
        gasHue = capSat27(gasHue, mix(1.0, uPc27ThinSat, thin27));
      }
      // soft-clamped irradiance: shell brightness kept, core no longer saturates
      float starIc = 2.35 * starI / (1.0 + starI * 0.95); // pc11b brighter gas irradiance
      vec3 directRGB = starIc * shRGB;
      float backlit = smoothstep(0.15, 0.85, cosT);

      vec3 fwdTint  = mix(gasHue, uPalSilver, 0.55 * backlit);
      vec3 backTint = mix(uPal3, mix(mix(uPal2, uPal3, 0.5), uPalDeep, starTau), 0.65);
      vec3 phaseRGB = (fwdW * fwdTint + backW * backTint) * 0.0796;
      // soft-cap the forward-scatter spike looking INTO the star: keeps the
      // silver lining but stops gas in front of the core from turning into a
      // white plate (dust silhouettes stay readable)
      phaseRGB = max(phaseRGB, vec3(0.0)); // pc19g: cap has a pole at -0.625 — never feed it negatives
      phaseRGB = phaseRGB / (1.0 + phaseRGB * 1.6);

      float dukeBody = exp(-2.8 * baseDens) * (1.0 - 0.75 * smoothstep(0.35, 0.9, baseDens));
      // Dens-gated near-CORE ion — tight Gaussian; mid/far restore absorption dukeBody
      float densGate = smoothstep(0.04, 0.22, baseDens);
      float nearIonPre = exp(-nd * 2.8) * mGate22 * densGate; // pc19c / pc22h
      dukeBody = mix(dukeBody, max(dukeBody, 0.55), nearIonPre * 0.85);
      float nearCyan = exp(-nd * 3.2) * (0.45 + 0.55 * shadow) * densGate; // pc19c
      vec3 dukeEmit = mix(gasHue, nearCol, 0.40 * nearCyan) * dukeBody * nearCyan * 0.80;

      vec3 DUST_ALBEDO = vec3(0.016, 0.009, 0.025) * uDustMul;
      float gasW = clamp(uGasEmit, 0.35, 1.85);
      float dustW = clamp(2.0 - gasW, 0.35, 1.65);
      // Near CORE only: soften dust absorption (mid/far keep DUST_ALBEDO extinction)
      float dustNearKill = mix(1.0, 0.18, nearIonPre);
      vec3 Lsrc = DUST_ALBEDO * starCol * (directRGB * phaseScalar * 0.30) * dustFrac * dukeBody * dustW * dustNearKill;
      Lsrc += uPalDeep * starI * (0.03 + 0.10 * shadow) * dustFrac * 0.35 * dustW * dustNearKill;

      Lsrc += gasHue * starCol * (directRGB * phaseRGB * 16.5 * uPhaseBoost) * gasFrac * lane * gasW; // pc11b
      Lsrc += dukeEmit * starCol * (0.55 + 2.2 * length(directRGB)) * gasFrac * 0.72 * gasW; // pc11b
      // Cap ion emit — only tight nearIonPre; avoid global self-glow
      vec3 ionHue = mix(nearCol, gasHue, 0.40);
      // Ion emit crushed — was mint thunder orb fill in dense/emerald
      Lsrc += ionHue * starCol * (0.04 + 0.25 * length(directRGB)) * nearIonPre * gasW * 0.12;

      float sheen = rim * smoothstep(0.35, 2.0, fwdW.b);
      // pc13b: NO teal/white rim lining on metal silhouette
      float rimMetalKill = (1.0 - metalHard) * (1.0 - smoothstep(0.08, 0.55, metalCov));
      if (uPc23 > 0.5) rimMetalKill = 1.0 - mH23;
      vec3 rimCol = mix(gasHue, oil, film24 * rimMetalKill);
      rimCol = mix(rimCol, uPalSilver * starCol, sheen * 0.25 * backlit * rimMetalKill);
      Lsrc += rimCol * (rim * length(directRGB) * (0.25 + 1.0 * fwdW.b * 0.0796)) * uRim * 0.55 * gasFrac * rimMetalKill;

      // dens→sigma base (near-star ion cut applied after openEmit is known)
      float densEff = dens * mix(1.7, 0.9, gasFrac);
      densEff *= 1.0 + uPc22Thick * smoothstep(0.20, 0.65, baseDens); // pc22: dense cores go opaque
      densEff *= 1.0 + 1.35 * dustFrac * smoothstep(0.04, 0.38, baseDens);
      // Open gas near star must STAY lit — starGlowGate is metal-silhouette only.
      float nearStarGate = mix(max(sgg23, 0.92), 1.0, smoothstep(0.08, 0.85, nd)); // pc23
      // pc13c: gate by metalCov even when centre pixel is open gas (soft silhouette)
      float openEmit = metalEmitGate; // pc20: front lit, contact dark (was whole-pixel kill)
      // pc11c: bright cool rim catch along metal silhouette (readable decks vs luminous gas)
      {
        // pc13b: edgeCatch fully off
        float edgeCatch = 0.0;
        Lsrc += vec3(0.0) * edgeCatch;
      }
      // Near-CORE dens: mild extinction cut + small emit boost (mid/far keep densEff)
      float nearIon = exp(-nd * 2.8) * openEmit * densGate; // pc19c
      densEff *= mix(1.0, 0.32, nearIon);
      Lsrc *= mix(1.0, 1.40, nearIon);
      // pc19c: screen-space LOS boost removed (was the flat near-star plate)
      // pc11: kill 异色 fringe — when dens sits on/near metal, force neutral extinction
      // (chromatic σ left emerald/magenta rims at dens↔glow occlusion boundaries)
      float buryChroma = clamp(metalHard * smoothstep(0.002, 0.08, dens) + metalCov * smoothstep(0.006, 0.12, dens) * 0.95, 0.0, 1.0);
      if (uPc23 > 0.5) buryChroma = mH23 * smoothstep(0.002, 0.08, dens);
      vec3 sigBase = mix(max(uSigmaRgb, vec3(0.55)), vec3(1.0, 1.0, 1.0), buryChroma); // pc12c achromatic near metal
      vec3 sigma = densEff * uExtinction * sigBase * occW;
      vec3 stepT = exp(-sigma * dt);
      // clearLit soft-fill REMOVED near star — it painted the thunder orb into empty dens
      float clearLit = (1.0 - smoothstep(0.01, 0.22, baseDens)) * openEmit
                     * (0.55 + 0.45 * exp(-nd * 1.1));
      // Only far from star: gentle clear-gas lift. Near star: dens blobs only.
      float clearFar = clearLit * (1.0 - nearIon) * (1.0 - rayNearStar * 0.85);
      Lsrc *= mix(1.0, 1.35, clearFar);
      if (uPc23 > 0.5) {
        // pc23: world-space in-scatter soft clamp (anti plate / anti orb, identical for every ray)
        float lS = dot(Lsrc, vec3(0.2126, 0.7152, 0.0722));
        Lsrc *= uPc23Lmax / (uPc23Lmax + lS);
        // view-independent ambient in-scatter (dense unlit gas never reads as a hole)
        Lsrc += uPc23Amb * mix(gasHue, uPalDeep, 0.45) * radE * (0.35 + 0.65 * shadow);
      }
      col += Tr * laneTr * Lsrc * (1.0 - stepT) * surfFade * nearStarGate * openEmit * radE;

      float filMK23 = (uPc23 > 0.5) ? (1.0 - mH23) : (1.0 - metalHard) * (1.0 - 0.7 * metalCov);
      float dens3 = baseDens * baseDens * baseDens;
      float fl = fil * fil * dens3 * smoothstep(0.08, 0.50, fil)
               * (1.0 - 0.80 * smoothstep(0.35, 0.9, baseDens));
      vec3 filCol = mix(gasHue, oil, film24 * mix(0.22 + 0.30 * backlit, 0.40 + 0.50 * backlit, uPc24Iri) * filMK23); // pc11c / pc23
      filCol *= lane * gasFrac;
      filCol = mix(filCol, nearCol, 0.40 * nearCyan);
      col += Tr * laneTr * dt * filCol * fl * (0.02 + 1.4 * length(directRGB)) * uEmission * surfFade * openEmit * mix(1.0, 1.25, clearFar) * radE;

      Tr *= stepT;
    }
    if (uTaa > 0.5) { float tm14 = (Tr.r + Tr.g + Tr.b) * 0.333; float dA14 = taaTm - tm14; taaA += dA14; taaT += dA14 * t; taaTm = tm14; }
    t += dt;
  }

  if (!starPassed) TrStar = Tr;
  if (!frontPassed) TrFront = Tr;

  // Analytic hot core per star: Gaussian line integral, erf-clipped by the
  // ray segment and by opaque metal → smooth, resolution-free, and fully
  // dark when structure sits between camera and star (no light leak).
  {
    float tFront = min(tFarFull, tScene);
    // Companions skip analytic disc when multi/lite (sprites + primary glow)
    int kMax = (uLite > 0.5 || uStarCount > 1) ? 1 : uStarCount;
    for (int k = 0; k < MAX_STARS; k++) {
      if (k >= kMax) break;
      vec3 sW = uCenter + uStarsPos[k];
      float ts = dot(sW - ro, rd);
      float dr = length(ro + rd * ts - sW);
      float g = 0.009 * uR * uStarsScale[k]; // pinpoint — no soft analytic ball
      float lat = exp(-(dr * dr) / (g * g));
      if (lat < 1e-4) continue;
      float segF = max(0.0, 0.5 * (erfA((tFront - ts) / g) - erfA((tNear - ts) / g)));
      float segB = (tScene < 1e19) ? max(0.0, 0.5 * (erfA((tFarFull - ts) / g) - erfA((tFront - ts) / g))) : 0.0;
      float segVis = segF + segB * backKeep * backKeep;
      // Soft-gate analytic disc by metal coverage: centre-on-metal → kill;
      // edge → soft fade (never a hard half-disk cookie-cut of the glow sphere).
      float metalGlowGate = 1.0 - smoothstep(0.15, 0.85, metalCov);
      if (tScene < 1e19 && ts > tScene + softW * 0.25) {
        // star centre behind this pixel's metal → fully bury analytic glow
        metalGlowGate = min(metalGlowGate, backKeep);
      }
      segVis *= metalGlowGate * starGlowGate;
      float rel = uStarsPow[k] / max(uStarsPow[0], 1e-3);
      vec3 gc = HOT_CY;
      if (k > 0) gc = mix(gc, uStarsCol[k] * uPal1, 0.5);
      vec3 Tk = k == 0 ? TrStar : sqrt(Tr);
      // Soft residual core only — screen sprites own the bright disc (avoids dark ring under sprites)
      col += uGlow * Tk * gc * uStarsCol[k] * uStarsScale[k] * rel * (k > 0 ? 0.18 * rel : 1.0)
           * lat * segVis * (0.10 * g) * pow(clamp(Tk.r, 0.0, 1.0), 1.2);
    }
  }
  if (uPc23 > 0.5) {
    // ---- pc23 unified physical composite (hull and open identical) ----
    const vec3 LW = vec3(0.2126, 0.7152, 0.0722);
    vec3 c = (col * clamp(uIntensity, 0.0, 1.55) + laneL) * uPc23Exp;
    float Tm = clamp((Tr.r + Tr.g + Tr.b) * 0.333, 0.0, 1.0);
    float a = clamp(1.0 - Tm * laneTr, 0.0, 1.0);
    c = mix(c, c * vec3(0.55, 0.72, 1.05), pow(1.0 - Tm, 0.85) * 0.10); // cool far haze (all rays)
    float Lk = dot(c, LW);
    if (Lk > 1e-5) c *= (1.55 * (1.0 - exp(-Lk / 1.55))) / Lk; // HDR knee
    {
      float maxL = mix(2.15, 0.32, pow(a, 0.72));
      maxL = max(maxL, mix(0.32, uPc23NearL, exp(-pow(dRay / max(0.55 * uR, 1e-3), 2.0))));
      float e2 = dot(c, LW);
      if (e2 > maxL) c *= maxL / max(e2, 1e-4);
    }
    {
      float mx = max(max(c.r, c.g), c.b);
      float mn = min(min(c.r, c.g), c.b);
      float Lq = dot(c, LW);
      float sat = (mx - mn) / max(mx, 1e-5);
      float mag = clamp((min(c.r, c.b) - c.g) / max(mx, 1e-5), 0.0, 1.0);
      float cya = clamp((min(c.g, c.b) - c.r) / max(mx, 1e-5), 0.0, 1.0);
      float S = mix(0.74 - 0.30 * mag - 0.14 * cya, uPc24SatMax - 0.16 * mag - 0.06 * cya, uPc24Iri);
      if (sat > S && mx > 1e-5) {
        float den = (mx - mn) - S * (mx - Lq);
        float k = den > 1e-5 ? clamp(S * Lq / den, 0.0, 1.0) : 1.0;
        c = max(mix(vec3(Lq), c, k), 0.0);
      }
    }
    c = max(c, vec3(0.0));
    if (uTaa > 0.5 && uTaaMode > 1.5) { // pcJwst14 moving: reproject history by representative depth, clamp, blend
      vec4 cur14 = vec4(c, a);
      if (any(isnan(c)) || isnan(a) || (a < 0.0015 && dot(c, LW) < 0.0015)) cur14 = vec4(0.0);
      float tR14 = taaA > 1e-3 ? taaT / taaA : ((tScene < 1e19) ? tScene : 0.5 * (tNear + tFar));
      vec4 pc14 = uTaaPrevVP * vec4(ro + rd * tR14, 1.0);
      vec2 puv14 = pc14.xy / max(pc14.w, 1e-6) * 0.5 + 0.5;
      float w14 = uTaaAlpha;
      if (pc14.w <= 0.0 || any(lessThan(puv14, vec2(0.0))) || any(greaterThan(puv14, vec2(1.0)))) w14 = 1.0;
      else if (step(texture(uDepth, gl_FragCoord.xy / uResolution).x, 0.99999) != step(texture(uTaaHistD, puv14).x, 0.99999)) w14 = 1.0;
      vec4 h14 = texture(uTaaHist, puv14);
      vec4 r14 = uTaaClamp * cur14 + uTaaClampAbs;
      h14 = clamp(h14, cur14 - r14, cur14 + r14);
      gl_FragColor = mix(h14, cur14, w14);
      return;
    }
    if (any(isnan(c)) || isnan(a)) discard;
    if (a < 0.0015 && dot(c, LW) < 0.0015) discard;
    gl_FragColor = vec4(c, a);
    if (uPc22Dbg > 0.5) {
      float Tf3 = (TrFront.r + TrFront.g + TrFront.b) * 0.333;
      gl_FragColor = vec4(1.0 - Tf3, 1.0 - Tm, metalHard, 1.0);
    }
    return;
  }
  vec3 colPreSupp22 = col; // pc22g
  // Near-star suppress ONLY over metal silhouette — open gas keeps lit shell.
  // Old mix(starGlowGate) + wide uStructGlow kill blackened the nebula around the star.
  {
    float metalSupp = clamp(metalHard * 0.95 + metalCov * 0.35, 0.0, 1.0);
    float suppress = mix(1.0, max(starGlowGate, 0.08), metalSupp * clamp(starMask * 0.7 + glowCov * 0.35, 0.0, 1.0));
    colPreSupp22 = col; // pc22g
    col *= suppress;
  }

  float Tmean = (Tr.r + Tr.g + Tr.b) * 0.333;
  float TmeanStar = (TrStar.r + TrStar.g + TrStar.b) * 0.333;
  float Tfront = (TrFront.r + TrFront.g + TrFront.b) * 0.333;
  // Pinpoint glimmer through thick dust (sprites own the disc; volume stays soft)
  float pin = (tStar > tNear && tStar < tFar) ? exp(-pow(dRay / (0.035 * uR), 2.0)) : 0.0;
  // No pin floor through thick dens — dens must fully bury (was mint ball leak)
  TmeanStar = mix(TmeanStar, max(TmeanStar, 0.12 * pin), step(0.55, TmeanStar));
  // Optical coverage only — never invent α from glow energy (that bleached metal white).
  float Tvis = mix(Tmean, TmeanStar, starMask * 0.65);
  float opticalA = clamp(1.0 - Tvis, 0.0, 0.995);
  float frontA = clamp(1.0 - clamp(Tfront, 0.0, 1.0), 0.0, 0.995);
  // Rays through the star neighborhood: dens OD must not own α (mud silhouette)
  {
    float starNearA = rayNearStar * (1.0 - metalHard);
    opticalA *= mix(1.0, 0.28, starNearA);
    frontA *= mix(1.0, 0.32, starNearA);
  }
  col *= clamp(uIntensity, 0.0, 1.55);
  // pc11 atmospheric perspective: distant gas cools + softens
  {
    float Tnow = (Tr.r + Tr.g + Tr.b) * 0.333;
    float farHaze = pow(clamp(1.0 - Tnow, 0.0, 1.0), 0.85);
    vec3 coolFar = vec3(0.55, 0.72, 1.05);
    col = mix(col, col * coolFar, farHaze * 0.10 * (1.0 - metalHard)); // pc11b milder
  }
  // Gentle HDR knee only (OutputPass does ACES once)
  float Lc = dot(col, vec3(0.2126, 0.7152, 0.0722));
  const float KNEE = 1.55;
  if (Lc > 1e-5) col *= (KNEE * (1.0 - exp(-Lc / KNEE))) / Lc;
  float energy = dot(col, vec3(0.2126, 0.7152, 0.0722));
  vec3 colVol22 = colPreSupp22 * clamp(uIntensity, 0.0, 1.55); // pc22g: un-suppressed front march
  {
    float LcU = dot(colVol22, vec3(0.2126, 0.7152, 0.0722));
    if (LcU > 1e-5) colVol22 *= (KNEE * (1.0 - exp(-LcU / KNEE))) / LcU;
  }
  float aVol22 = clamp(1.0 - Tfront, 0.0, 1.0);

  // Optical α from transmittance. Bright emission over metal BLEACHES via
  // out=col+(1-α)·dst — so over metal we FORCE ABSORPTION-ONLY veil (dark premul).
  // densFront* = RAW dens pre shell-carve, only while t < tScene (camera→metal).
  // pc10d: dens burial stronger than pc9 for edge highlights, WITHOUT nuking nebula luminance.
  // densNear helps coplanar burial lightly; metalAny stays near pc9 (soft edge catch only).
  float densVeil = smoothstep(0.003, 0.10, densFrontMax) * 1.15
                 + smoothstep(0.0015, 0.08, densFrontAcc / max(uR, 1e-3)) * 0.85
                 + smoothstep(0.003, 0.08, densNearMax) * 0.55; // pc13 dens wins
  float alpha = clamp(max(opticalA, frontA * 0.95), 0.0, 0.995); // pc22 was 0.96 (4% bleed-through)

  float metalAny = max(metalHard, smoothstep(0.08, 0.48, metalCov)); // pc16 tighter soft-edge
  float densPresent = smoothstep(0.00012, 0.016, densFrontMax + densVeil * 0.85 + densNearMax * 0.55);
  // pc16: also count lane absorption as dens presence (lanes are the FG veil)
  densPresent = max(densPresent, (1.0 - laneTr) * 0.98);
  if (metalAny > 0.05 && densPresent > 0.008) {
    float Tf = clamp(Tfront, 0.0, 1.0);
    float aAbs = clamp(max(1.0 - Tf * Tf, densVeil * 1.65), 0.0, 0.99) * densPresent;
    aAbs = max(aAbs, smoothstep(0.0003, 0.022, densFrontMax) * 0.99 * densPresent);
    aAbs = max(aAbs, smoothstep(0.004, 0.08, densFrontAcc / max(uR, 1e-3)) * 0.96 * densPresent);
    aAbs = max(aAbs, smoothstep(0.003, 0.07, densNearMax) * 0.88 * densPresent);
    float bleachRisk = smoothstep(0.004, 0.055, energy) * (1.0 - smoothstep(0.38, 0.90, alpha));
    aAbs = max(aAbs, bleachRisk * 0.96);
    alpha = mix(alpha, max(alpha, aAbs), densPresent * metalAny);
    alpha = min(alpha, 0.98);
    // pc11b: cool luminous dens haze over metal (readable silhouette) — achromatic to kill yise,
    // NOT near-black mud. Cap raised so FG decks sit in front of visible gas, not void.
    // pc13d: VISIBLE dens burial — darkened palette dust, not invisible black-on-black
    vec3 dustAlb = mix(uPalDeep, mix(uPal0, uPal3, 0.30), 0.22) * vec3(0.085, 0.090, 0.095);
    float absorbW = densPresent * metalAny;
    absorbW = max(absorbW, bleachRisk * metalAny * 0.95);
    absorbW = max(absorbW, densPresent * metalAny * smoothstep(0.008, 0.14, densFrontMax) * 0.98);
    absorbW = max(absorbW, densPresent * metalAny * smoothstep(0.008, 0.10, densNearMax) * 0.80);
    absorbW = clamp(absorbW * 1.35, 0.0, 1.0);
    absorbW = max(absorbW, (1.0 - laneTr) * metalAny * 0.98);
    // pc20d: contact densNear crushes to dark veil; FG dens (wrap) keeps more of its marched color
    float contactCrush = smoothstep(0.0008, 0.045, densNearMax);
    absorbW *= mix(0.08, 1.0, contactCrush); // pc20e: even more FG dens kept
    float atmosFar = (tScene < 1e19) ? smoothstep(uR * 0.85, uR * 4.5, tScene) : 0.0;
    // Far metal: more luminous cool wrap (atmospheric perspective); near: darker silhouette
    vec3 coolAlb = mix(dustAlb * 0.70, dustAlb * vec3(0.88, 0.95, 1.12), atmosFar);
    // pc18: dens over metal = DARKEN only — never mix gas emission chroma onto hull albedo
    vec3 densHaz = coolAlb * mix(0.35, 0.70, atmosFar);
    float eH = dot(densHaz, vec3(0.2126, 0.7152, 0.0722));
    float hazCap = mix(0.02, 0.16, atmosFar); // pc20e brighter dusty wrap
    if (eH > hazCap) densHaz *= hazCap / max(eH, 1e-4);
    col = mix(col, densHaz, absorbW * mix(0.55, 0.30, atmosFar));
    // Kill hue fringe at dens/glow edge without zeroing energy
    {
      float eB = max(dot(col, vec3(0.2126, 0.7152, 0.0722)), 1e-5);
      vec3 neut = vec3(eB) * mix(vec3(1.0), vec3(0.90, 0.94, 1.06), atmosFar);
      col = mix(col, neut, absorbW * 0.94); // pc12b
    }
    float eM = dot(col, vec3(0.2126, 0.7152, 0.0722));
    // Soft caps: near metal dens can stay dim silhouette; far keeps haze glow
    float cap = mix(0.035, mix(0.006, 0.022, atmosFar), absorbW); // pc14c dark metal; lanes = visible dens
    if (eM > cap) col *= mix(1.0, cap / max(eM, 1e-4), absorbW);
    alpha = max(alpha, absorbW * mix(0.99, 0.88, atmosFar));
    alpha = min(alpha, 0.995); // pc13b dens fully buries metal under cloud
    // pc13d: crush ONLY bright gas lining, keep dens haze readable
    {
      float edgeKill = smoothstep(0.15, 0.65, metalCov) * (1.0 - densPresent * 0.55);
      float eK = dot(col, vec3(0.2126, 0.7152, 0.0722));
      if (eK > 0.08) col *= mix(1.0, 0.25, edgeKill * absorbW);
    }
  }

  // Sky/gas luminance cap. Crush mid/far dens; rescue ONLY tight open core (anti-mud disc).
  {
    float maxL = mix(2.15, 0.32, pow(clamp(alpha, 0.0, 1.0), 0.72)); // pc11
    float starNear = exp(-pow(dRay / max(0.55 * uR, 1e-3), 2.0));
    float openNear = starNear * (1.0 - metalHard);
    maxL = max(maxL, mix(0.32, 1.85, openNear));
    float e2 = dot(col, vec3(0.2126, 0.7152, 0.0722));
    // NO palette rescue into open disc — painted mint thunder orb into empty dens
    if (e2 > maxL) col *= maxL / max(e2, 1e-4);
  }

  // Dens-over-disc: keep existing dens energy ONLY — no synthetic lift plate
  // (lift*clear painted the yellow translucent sphere into empty cavity)
  float starOpen = rayNearStar;
  // Do NOT clear α over metal — that reopened MeshStandard specular under dens.
  float clear = starOpen * (1.0 - max(metalHard, metalAny * 0.85));
  float eNow = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float eKeep = smoothstep(0.08, 0.45, eNow);
  alpha = mix(alpha, min(alpha, mix(0.08, 0.32, eKeep)), clear * 0.45);
  // NO palette lift into empty dens — that was the glowing sphere fill

  // Crush soft dens SHELL / mint THUNDER ORB: any soft circular plate near star.
  // NEVER crush over metalAny — that deleted dens burial and left specular shining through.
  {
    float ndBall = dRay / max(uR, 1e-3);
    float shellR = abs(ndBall - 1.05);
    float shellBall = exp(-shellR * shellR * 6.0);
    float discBall = (1.0 - smoothstep(0.15, 1.25, ndBall)) * smoothstep(0.04, 0.55, alpha);
    float ball = max(shellBall, discBall * 0.92) * (1.0 - max(metalHard, metalAny));
    float softPlate = mix(1.0 - eKeep, 1.0, 0.55) * smoothstep(0.04, 0.42, alpha);
    float crush = clamp(ball * softPlate * 1.55, 0.0, 1.0);
    alpha *= mix(1.0, 0.02, crush);
    col *= mix(1.0, 0.05, crush);
  }

  // pc18: stronger contact dim beside metal — starve bloom of teal limb feed
  {
    float edgeOpen = (1.0 - metalHard) * max(smoothstep(0.06, 0.45, glowCov), smoothstep(0.04, 0.30, metalCov));
    col *= mix(1.0, 0.18, edgeOpen);
    // also neuter chroma on the contact band
    float eC = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = mix(col, vec3(eC), edgeOpen * 0.75);
  }
  // pc14: composite foreground dust lanes OVER everything behind (premul)
  // pc15: over OPEN pixels lanes may only tint gas already there — never light the black void
  {
    vec3 lw = vec3(0.2126, 0.7152, 0.0722);
    float eBehind = dot(col, lw);
    float eLane = dot(laneL, lw);
    float capL = mix(0.45 * eBehind + 0.0008, 1e3, laneMetal);
    if (eLane > capL) laneL *= capL / max(eLane, 1e-5);
  }
  col += laneL;
  alpha = 1.0 - (1.0 - clamp(alpha, 0.0, 1.0)) * laneTr;
  alpha = min(alpha, 0.995);
  // pc16c: front dens/metal must occlude rear structure — no premul bleach through hulls.
  // Premul out = col + (1-a)*dst: bright col with low a paints teal THROUGH black metal.
  {
    float laneBury = 1.0 - laneTr;
    // Coplanar dens + lanes own the veil; far densFront alone must NOT paint a teal plate
    float nearVeil = max(
      smoothstep(0.001, 0.07, densNearMax),
      laneBury
    );
    nearVeil = max(nearVeil, smoothstep(0.004, 0.12, densFrontAcc / max(uR, 1e-3)) * 0.55);
    float mHard = metalHard;
    float mSoft = max(metalAny * (1.0 - mHard), smoothstep(0.05, 0.40, metalCov) * (1.0 - mHard));
    // pc18: dense coverage / soft AA fringe → opaque near-black (no teal plate on limbs)
    // pc20d: FG dens/lanes composite OVER lit hull (spatial wrap). Desat+L-cap = no teal paint-on-face.
    if (mHard > 0.5 || metalCov > 0.18) {
      float wrapAmt = max(nearVeil, densPresent);
      wrapAmt = max(wrapAmt, (1.0 - laneTr) * 0.98);
      float eB = max(dot(col, vec3(0.2126, 0.7152, 0.0722)), 0.0);
      // allow readable dusty wrap; still far below open-gas bloom levels
      float veilCap = mix(0.04, 0.70, clamp(wrapAmt, 0.0, 1.0)); // pc20e readable wrap
      if (eB > veilCap && eB > 1e-6) col *= veilCap / eB;
      float e2 = max(dot(col, vec3(0.2126, 0.7152, 0.0722)), 0.0);
      col = mix(vec3(e2) * vec3(0.88, 0.93, 1.00), col, 0.40); // desat but keep dens identity
      alpha = clamp(max(max(alpha, wrapAmt * 0.88), (1.0 - laneTr) * 0.92), 0.0, 0.88);
      if (wrapAmt < 0.008 && (1.0 - laneTr) < 0.01) { alpha = 0.0; col = vec3(0.0); }
    } else if (mSoft > 0.02 || metalCov > 0.04) {
      float edge = clamp(max(mSoft, smoothstep(0.04, 0.22, metalCov)) * 1.55, 0.0, 1.0);
      alpha = max(alpha, mix(0.85, 1.0, edge));
      float eB = max(dot(col, vec3(0.2126, 0.7152, 0.0722)), 1e-6);
      float veilL = mix(0.0002, 0.004, nearVeil);
      float capE = mix(eB, veilL, edge);
      if (eB > capE) col *= capE / eB;
      float e2 = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(col, vec3(e2) * vec3(0.92, 0.94, 0.98), edge);
      // crush residual chroma on soft limb
      col = mix(col, vec3(e2), edge * 0.85);
    }
  }
  // pc22: THICK gas in front of metal = the metal is simply not visible. Use the physical
  // front-to-back result (premul col, alpha = 1 - T_front*laneTr). Thin/contact veil keeps pc20 path.
  if (metalHard > 0.5 && uPc22Bury > 0.0) {
    float aV = aVol22; // dens only (lanes = hull-only veil, keep pc20 path)
    float thick = smoothstep(uPc22Lo, 0.80, aV) * clamp(uPc22Bury, 0.0, 1.0); // pc22i
    vec3 cV = colVol22;
    float eV = dot(cV, vec3(0.2126, 0.7152, 0.0722));
    float maxLV = mix(2.15, 0.32, pow(aV, 0.72)); // same sky/gas cap as open pixels
    if (eV > maxLV) { cV *= maxLV / max(eV, 1e-4); eV = maxLV; }
    // crush an OPEN ray at this screen position would get (shell / disc band) -> no override there
    {
      float ndB = dRay / max(uR, 1e-3);
      float shB = exp(-(ndB - 1.05) * (ndB - 1.05) * 6.0);
      float discB = (1.0 - smoothstep(0.15, 1.25, ndB)) * smoothstep(0.04, 0.55, aV);
      float eKV = smoothstep(0.08, 0.45, eV);
      float crushV = clamp(max(shB, discB * 0.92) * mix(1.0 - eKV, 1.0, 0.55) * smoothstep(0.04, 0.42, aV) * 1.55, 0.0, 1.0);
      cV *= mix(1.0, 0.05, crushV); // pc22f same colour crush as open neighbours
    }
    col = mix(col, cV + laneL * laneTr * 0.0, thick);
    alpha = mix(alpha, max(aV, 1.0 - (1.0 - aV) * laneTr), thick);
  }
  // pc19b: anti white-plate near the star — aperture gas was a flat lavender-white disc.
  {
    float Lp = dot(col, vec3(0.2126, 0.7152, 0.0722));
    float rn = rayNearStar * rayNearStar * (3.0 - 2.0 * rayNearStar);
    col *= mix(1.0, 0.22 / (0.22 + Lp), rn); // pc19d soft knee
    // pc19e: buried star => the dens in front shows its unlit face (dim), never a glowing plate
    col *= mix(1.0, 0.22 + 0.78 * smoothstep(0.0, 0.6, clamp(uStarVis, 0.0, 1.0)), rn);
  }
  // pc19: chroma limiter — no neon magenta/cyan glow (异色). Hue kept, saturation bounded.
  {
    float mx = max(max(col.r, col.g), col.b);
    float mn = min(min(col.r, col.g), col.b);
    float Lq = dot(col, vec3(0.2126, 0.7152, 0.0722));
    float sat = (mx - mn) / max(mx, 1e-5);
    float mag = clamp((min(col.r, col.b) - col.g) / max(mx, 1e-5), 0.0, 1.0); // magenta
    float cya = clamp((min(col.g, col.b) - col.r) / max(mx, 1e-5), 0.0, 1.0); // cyan
    float S = 0.74 - 0.30 * mag - 0.14 * cya;
    if (sat > S && mx > 1e-5) {
      // pc19d: solve mix(L, c, k) so (max-min)/max == S exactly (old form under-corrected blues)
      float den = (mx - mn) - S * (mx - Lq);
      float k = den > 1e-5 ? clamp(S * Lq / den, 0.0, 1.0) : 1.0;
      col = max(mix(vec3(Lq), col, k), 0.0);
    }
  }
  col = max(col, vec3(0.0));
  if (uPc22Bury > 0.0) {
    float physA = (metalHard > 0.5) ? aVol22 : clamp(1.0 - Tmean, 0.0, 1.0);
    physA = 1.0 - (1.0 - physA) * laneTr;
    alpha = max(alpha, physA * clamp(uPc22Bury, 0.0, 1.0) * 0.995); // pc22e
  }
  if (any(isnan(col)) || isnan(alpha)) discard; // pc19g
  energy = dot(col, vec3(0.2126, 0.7152, 0.0722));
  if (alpha < 0.0015 && energy < 0.0015) discard;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  if (uPc22Dbg > 0.5) gl_FragColor = vec4(1.0 - Tfront, 1.0 - Tmean, metalHard, 1.0);
}
`,oo={cinematic:{steps:84,detail:1},perf:{steps:24,detail:0}},fs={oil:{id:"oil",label:"oil",densScale:1.12,hueBias:0,wrapTight:1.02,film:1,filmOpd:1.85,sat:1.45,emission:.58,rim:.85,glow:.11,rays:.18,extinctionMul:1.08,intensity:1.18,hgFwd:.78,hgBack:-.36,hgFwdW:.72,sigmaRgb:[.75,1,1.32],dustMul:1,gasEmit:1,phaseBoost:1,flareMul:.65,grainMul:1},cool:{id:"cool",label:"cool",densScale:1.02,hueBias:-.48,wrapTight:1.08,film:.48,filmOpd:1.55,sat:1.32,emission:1.05,rim:1.2,glow:.16,rays:.34,extinctionMul:.95,intensity:1.15,hgFwd:.86,hgBack:-.28,hgFwdW:.82,sigmaRgb:[.62,.95,1.45],dustMul:.75,gasEmit:1.25,phaseBoost:1.15,flareMul:.7,grainMul:.9},warm:{id:"warm",label:"warm",densScale:1.15,hueBias:.52,wrapTight:1.04,film:1.2,filmOpd:2.15,sat:1.52,emission:.88,rim:1,glow:.12,rays:.2,extinctionMul:1.12,intensity:1.16,hgFwd:.68,hgBack:-.48,hgFwdW:.58,sigmaRgb:[.92,1.05,1.18],dustMul:1.25,gasEmit:.78,phaseBoost:.9,flareMul:.55,grainMul:1.1},thin:{id:"thin",label:"thin",densScale:.72,hueBias:-.12,wrapTight:.94,film:1.3,filmOpd:2.35,sat:1.38,emission:1.2,rim:1.35,glow:.18,rays:.38,extinctionMul:.75,intensity:1.2,hgFwd:.9,hgBack:-.22,hgFwdW:.88,sigmaRgb:[.55,.88,1.38],dustMul:.55,gasEmit:1.45,phaseBoost:1.3,flareMul:.75,grainMul:.85},dense:{id:"dense",label:"dense",densScale:1.65,hueBias:.18,wrapTight:1.3,film:.7,filmOpd:1.35,sat:1.36,emission:.78,rim:.9,glow:.1,rays:.16,extinctionMul:1.35,intensity:1.12,hgFwd:.62,hgBack:-.55,hgFwdW:.5,sigmaRgb:[.88,1.1,1.42],dustMul:1.5,gasEmit:.65,phaseBoost:.75,flareMul:.45,grainMul:1.2}},Dc=Object.keys(fs);function ca(i){let e=i>>>0||1;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ka(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function yo(i){const e=ca((i^ka("nebula:look")^3266489909)>>>0),t={oil:1.15,cool:1.1,warm:1,thin:.95,dense:.75};let n=0;for(const s of Dc)n+=t[s]||1;let a=e()*n;for(const s of Dc)if(a-=t[s]||1,a<=0)return s;return"oil"}function Dy(i,e){const t=fs[e]||fs.oil,n=ca((i^ka("nebula:optics:"+t.id)^2246822507)>>>0),a=(r,o)=>r+(o-r)*n(),s=t.sigmaRgb||[.75,1,1.32];return{densScale:t.densScale*a(.9,1.12),hueBias:t.hueBias+a(-.1,.1),wrapTight:t.wrapTight*a(.9,1.12),film:t.film*a(.88,1.14),filmOpd:t.filmOpd*a(.85,1.2),sat:t.sat*a(.94,1.08),emission:t.emission*a(.9,1.12),rim:t.rim*a(.88,1.14),glow:t.glow*a(.85,1.2),rays:t.rays*a(.85,1.2),extinctionMul:t.extinctionMul*a(.92,1.1),intensity:t.intensity,hgFwd:t.hgFwd+a(-.06,.06),hgBack:t.hgBack+a(-.08,.08),hgFwdW:t.hgFwdW+a(-.08,.08),sigmaRgb:[s[0]*a(.9,1.12),s[1]*a(.94,1.08),s[2]*a(.9,1.12)],dustMul:t.dustMul*a(.85,1.2),gasEmit:t.gasEmit*a(.85,1.2),phaseBoost:t.phaseBoost*a(.88,1.15),flareMul:t.flareMul*a(.9,1.12),grainMul:t.grainMul*a(.9,1.12)}}function Cp(i,e){if(!i)return i;const t={...i,sigmaRgb:[...i.sigmaRgb||[.75,1,1.32]]},n=e?.warmth??.5,a=e?.sizeBias??1;return t.film=(t.film??1)*(.85+.35*n),t.filmOpd=(t.filmOpd??1.85)*(1.15-.3*n),t.hgFwd=(t.hgFwd??.78)+.08*(1-n)-.05*n,t.hgBack=(t.hgBack??-.36)-.06*n,t.hgFwdW=(t.hgFwdW??.72)+.1*(1-n)-.08*n,t.gasEmit=(t.gasEmit??1)*(1.2-.35*n),t.dustMul=(t.dustMul??1)*(.8+.4*n),t.sigmaRgb[0]*=.9+.25*n,t.sigmaRgb[2]*=1.15-.3*n,t.glow=(t.glow??.055)*(.85+.25*a),t.rays=(t.rays??.14)*(.9+.25*(1-n)+.1*a),t.flareMul=(t.flareMul??1)*(.85+.35*(e?.flareBias??1)),t.hueBias=(t.hueBias??0)+(n-.5)*.18,t}const Cr={oil:{id:"oil",label:"oil",warm:.35,greenCap:.88,film:[0,.55,.8],p0:[.02,.78,1],p1:[.08,.71,1],p2:[1,.19,.47],p3:[.46,.15,1],acc:[.69,.2,1]},hubble:{id:"hubble",label:"hubble",warm:.65,greenCap:1.25,film:[.1,.3,.62],p0:[.1,.78,1],p1:[.1,.85,.72],p2:[1,.6,.1],p3:[.8,.22,.06],acc:[.25,.45,1]},halpha:{id:"halpha",label:"halpha",warm:.8,greenCap:.8,film:[0,.62,.72],p0:[1,.5,.62],p1:[1,.22,.36],p2:[.85,.05,.2],p3:[.36,.04,.24],acc:[.22,.55,1]},emerald:{id:"emerald",label:"emerald",warm:.2,greenCap:1.5,film:[.4,.1,.62],p0:[.12,1,.85],p1:[.04,.88,.5],p2:[0,.62,.48],p3:[.02,.3,.4],acc:[.95,.28,.7]},ember:{id:"ember",label:"ember",warm:1,greenCap:.95,film:[0,.18,.42],p0:[1,.7,.22],p1:[1,.4,.08],p2:[.92,.12,.06],p3:[.38,.04,.12],acc:[.15,.7,1]},azure:{id:"azure",label:"azure",warm:0,greenCap:.95,film:[.55,.62,.78],p0:[.55,.88,1],p1:[.18,.55,1],p2:[.12,.24,.95],p3:[.14,.06,.48],acc:[.78,.4,1]},aurora:{id:"aurora",label:"aurora",warm:.25,greenCap:1.5,film:[.3,.05,.7],p0:[.18,1,.62],p1:[.08,.8,.92],p2:[.55,.2,1],p3:[.85,.1,.55],acc:[1,.72,.18]},sunset:{id:"sunset",label:"sunset",warm:.9,greenCap:.95,film:[.05,.35,.65],p0:[1,.78,.3],p1:[1,.45,.35],p2:[.92,.14,.55],p3:[.26,.1,.62],acc:[.1,.8,1]},uv:{id:"uv",label:"uv",warm:.3,greenCap:.8,film:[.6,.7,.9],p0:[.8,.6,1],p1:[.6,.25,1],p2:[.3,.2,1],p3:[.2,.04,.42],acc:[1,.3,.6]},tidal:{id:"tidal",label:"tidal",warm:.55,greenCap:1.2,film:[.45,.25,.1],p0:[.3,.95,1],p1:[0,.62,.72],p2:[.95,.45,.22],p3:[.32,.1,.16],acc:[1,.8,.28]}},Lp=Object.keys(Cr);function Dp(i,e){const t=.57735027,n=Math.cos(e),a=Math.sin(e),s=t*(i[0]+i[1]+i[2]),r=t*(i[2]-i[1]),o=t*(i[0]-i[2]),l=t*(i[1]-i[0]);return[Math.max(0,i[0]*n+r*a+t*s*(1-n)),Math.max(0,i[1]*n+o*a+t*s*(1-n)),Math.max(0,i[2]*n+l*a+t*s*(1-n))]}function Iy(i,e=null){const t=ca((Math.imul(i>>>0,2654435761)^ka("nebula:palette"))>>>0);t(),t();const n=e?.warmth??.5;let a=0;const s=Lp.map(o=>{const l=Cr[o].warm,c=.7+.6*(1-Math.abs(l-n));return a+=c,c});let r=t()*a;for(let o=0;o<s.length;o++)if(r-=s[o],r<=0)return Lp[o];return"oil"}function Ip(i,e){const t=Cr[e]||Cr.oil,n=ca((i^ka("nebula:palette:"+t.id)^2135587861)>>>0),a=(g,b)=>g+(b-g)*n(),s=a(-.32,.32),r=g=>Dp(g,s),o=r(t.p0),l=r(t.p1),c=r(t.p2),u=r(t.p3),h=Dp(t.acc,s+a(-.25,.25)),d=u.map(g=>g*.24+.012),f=o.map(g=>.55+.45*g);return{id:t.id,label:t.label,p0:o,p1:l,p2:c,p3:u,acc:h,deep:d,silver:f,accentAmt:a(.25,.6),hueSpread:a(.35,1.1)*(n()<.5?-1:1),greenCap:t.greenCap,filmPhase:t.film.map(g=>g+a(-.08,.08))}}const Fy=`
#define MAX_STARS 4
attribute float aSize;
attribute float aDens;    // local baked density 0..1 — drives occlusion alpha
attribute vec4 aRnd;      // x twinkle phase, y palette pick, z sparkle, w lobe hue
uniform float uTime;
uniform float uPixelScale;
uniform float uDustBright;
uniform float uIntensity;
uniform float uStructGlow; // metal occludes star → kill near-star dust plate
uniform sampler2D uDepth;
uniform float uHasDepth;
uniform vec2 uResolution;
uniform float uCamNear;
uniform float uCamFar;
uniform float uR;
uniform int   uStarCount;
uniform vec3  uStarsPos[MAX_STARS];
uniform float uStarsPow[MAX_STARS];
uniform float uStarsScale[MAX_STARS];
uniform vec3  uStarsCol[MAX_STARS];
uniform vec3  uPal0;
uniform vec3  uPal1;
uniform vec3  uPal2;
uniform vec3  uPalAccent;
// pc22: LOS transmittance through baked dens (stardust behind thick gas is extinguished)
precision highp sampler3D;
uniform sampler3D uVol;
uniform float uHalfSize;
uniform float uWrapTight;
uniform float uDensScale;
uniform float uExtinction;
uniform int   uLobeCount;
uniform vec3  uLobeC[5];
uniform mat3  uLobeM[5];
uniform float uLobeW[5];
uniform vec3  uCenter;
uniform vec3  uProxyC;
uniform float uBoundR;
uniform float uDustLos;
uniform float uPc22Thick;
uniform float uDustAA;      // pc24a: 1 = resolved energy-conserving Gaussian splats (no sub-pixel popping)
uniform float uDustSigMin;  // pc24a: min Gaussian sigma in px
uniform float uDustSparkGain; // pc24a: spark energy gain (perceived presence after spreading)
uniform float uDustSigK;    // pc26a: sigma per projected px (was 0.1147)
uniform float uDustPeakCap; // pc26a: max linear peak luminance of a splat (0 = off)
uniform float uDustArea;    // pc27a: 1 = pixel-area integrated splat
uniform float uDustKSig;    // pc27a: kernel Gaussian sigma (px)
uniform float uDustKBox;    // pc27a: kernel box width (px), 0 = plain Gaussian
varying vec2  vCpx;         // pc27a: projected centre (px)
varying float vArea;        // pc27a
float dustDensAt(vec3 pl) {
  float keep = 1.0;
  float inv2H = uWrapTight / (2.0 * uHalfSize);
  for (int i = 0; i < 5; i++) {
    if (i >= uLobeCount) break;
    vec3 tc = (uLobeM[i] * (pl - uLobeC[i])) * inv2H;
    float ma23 = max(max(abs(tc.x), abs(tc.y)), abs(tc.z));
    if (ma23 > 0.495) continue;
    keep *= 1.0 - clamp(texture(uVol, tc + 0.5).r * uLobeW[i] * (1.0 - smoothstep(0.40, 0.495, ma23)), 0.0, 1.0); // pc23d
  }
  return 1.0 - keep;
}
varying vec3  vCol;
varying float vSpark;
varying float vCover;
varying float vViewZ;
varying float vSig;
varying float vGlow; // pcDustJwst3: 1 = JWST mini-spike star (same style as primary)
varying float vPsz;  // pcDustJwst7: gl_PointSize for 1px analytic spike width
varying float vMag;  // pcJwst9: spike magnitude 0..1 (power-law, glow stars only)
varying float vCoreV; // pcJwst9: per-star core size variation 0..1

vec3 hueRot(vec3 c, float a) {
  const vec3 k = vec3(0.57735027);
  float ca = cos(a);
  return max(c * ca + cross(k, c) * sin(a) + k * dot(k, c) * (1.0 - ca), 0.0);
}

void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float I = 0.0;
  vec3 sc = vec3(0.0);
  for (int k = 0; k < MAX_STARS; k++) {
    if (k >= uStarCount) break;
    float nd = length(position - uStarsPos[k]) / (uR * uStarsScale[k]);
    float ik = uStarsPow[k] / (1.0 + nd * nd * 2.2);
    I += ik;
    sc += ik * uStarsCol[k];
  }
  sc /= max(I, 1e-4);
  float pick = aRnd.y;
  vec3 pal = mix(uPal0, uPal1, smoothstep(0.0, 0.5, pick));
  pal = mix(pal, uPal2, smoothstep(0.5, 0.85, pick));
  pal = mix(pal, uPalAccent, step(0.9, pick));
  pal = hueRot(pal, aRnd.w);
  float spark = step(0.5, aRnd.z);
  float glowStar = step(1.5, aRnd.z); // pcDustJwst3: rare JWST mini-spike field stars
  // pcDustJwst3: richer JWST hierarchy — cool / warm / muted / bright white layers
  float coolW = smoothstep(0.0, 0.32, pick) * (1.0 - smoothstep(0.32, 0.48, pick));
  float mutedW = smoothstep(0.42, 0.58, pick) * (1.0 - smoothstep(0.58, 0.72, pick));
  float warmW = smoothstep(0.68, 1.0, pick);
  vec3 cool = vec3(0.42, 0.82, 1.55); // ice cyan
  vec3 warm = vec3(1.55, 0.58, 0.32); // amber/orange
  vec3 muted = vec3(0.78, 0.72, 0.68); // dusty beige-grey
  vec3 baseW = vec3(1.06, 1.02, 0.98);
  vec3 tint = mix(baseW, cool, coolW * 1.05);
  tint = mix(tint, muted, mutedW * 0.95);
  tint = mix(tint, warm, warmW * 1.05);
  tint = hueRot(tint, aRnd.w * 0.55);
  // value hierarchy: most motes dim/muted; sparks punch; glowStar slightly peach-lifted
  float valMul = mix(0.55, 1.35, pow(aRnd.x, 1.35));
  vec3 c = mix(pal * 0.22 + tint * 0.78, tint, 0.40 + 0.45 * spark) * mix(sc, vec3(1.0), 0.55);
  c = mix(c, tint, 0.42) * valMul;
  c = mix(c, tint * vec3(1.12, 1.02, 0.98), glowStar * 0.55); // pcDustJwst3 bright core for spikes
  float tw = 0.88 + 0.12 * sin(aRnd.x * 43.0); // pc20: static phase (no uTime flicker)
  float size = aSize * uPixelScale / max(-mv.z, 0.1);
  float px = max(size, 1.0);
  // sub-pixel motes keep tiny energy; aRnd.x varies brightness (fine dust field)
  float cov = min(1.0, size * size);
  float brightVar = mix(0.16, 2.25, pow(aRnd.x, 1.55)); // pcDustJwst2 wider value range
  float Tl = 1.0;
  if (uDustLos > 0.0) {
    vec3 camL = cameraPosition - uCenter;
    vec3 seg = position - camL;
    float Ls = length(seg);
    vec3 rdL = seg / max(Ls, 1e-4);
    vec3 oc = camL - uProxyC;
    float bq = dot(oc, rdL);
    float hq = bq * bq - (dot(oc, oc) - uBoundR * uBoundR);
    if (hq > 0.0) {
      hq = sqrt(hq);
      float t0 = max(-bq - hq, 0.0);
      float t1 = min(-bq + hq, Ls - 0.015 * uR);
      if (t1 > t0) {
        float dtl = (t1 - t0) / 10.0;
        float tau = 0.0;
        for (int i = 0; i < 10; i++) {
          vec3 q = camL + rdL * (t0 + (float(i) + 0.5) * dtl);
          float dd = dustDensAt(q) * uDensScale;
          float ndq = length(q - uStarsPos[0]) / max(uR * uStarsScale[0], 1e-3);
          dd *= mix(1.0, 0.08, 1.0 - smoothstep(0.12, 1.15, ndq)); // same cavity carve as volume
          dd *= 1.0 + uPc22Thick * smoothstep(0.20, 0.65, dd);
          tau += dd * dtl;
        }
        Tl = exp(-tau * uExtinction * 1.45 * uDustLos);
      }
    }
  }
  vCol = Tl * c * I * uDustBright * mix(0.22, 3.6, spark) * tw * cov * brightVar * clamp(uIntensity, 0.0, 1.5);
  vSpark = spark;
  vCover = 0.0; // unused — additive sparkles only
  vViewZ = -mv.z;
  // pcDustJwst8: hard discs + rare hex spikes; smaller PG so bloom cannot square-plate
  vSig = 0.0;
  vArea = 0.0;
  vGlow = glowStar;
  vMag = glowStar > 0.5 ? (aRnd.z >= 1.95 ? clamp(aRnd.z - 2.0, 0.0, 1.0) : -1.0) : 0.0; // pcJwst9: -1 = bright core, no spikes
  vCoreV = fract(sin(aRnd.x * 91.7 + aRnd.y * 37.3) * 43758.5453); // pcJwst9 static per-star
  {
    float sE = min(size, 5.5);
    float eK = 0.0827 * sE * sE * mix(0.04, 1.25, spark) + 0.0206 * sE * sE * spark;
    vec3 eCol = Tl * c * I * uDustBright * mix(0.22, 3.6, spark) * tw * brightVar * clamp(uIntensity, 0.0, 1.5)
         * eK * mix(1.0, uDustSparkGain, spark);
    if (glowStar > 0.5) {
      // pcDustJwst8b: keep under bloom thr — hard core+needles readable without soft plate
      // pcJwst9: sprite (=spike length) scales strongly with power-law magnitude
      float mg = max(vMag, 0.0);
      float jit = 0.85 + 0.30 * fract(aRnd.x * 17.31 + aRnd.y * 5.7);
      // pcJwst11: only top field stars (m>=0.70, ~3-5) keep real spikes; the rest = tiny soft sparkle
      float topS = step(0.70, mg);
      float mmS = clamp(mg / 0.70, 0.0, 1.0);
      float twS = smoothstep(0.70, 0.98, mg); // pcJwst11b: continuous ramp, only the very brightest get full JWST length
      float PG = floor(mix(mix(7.0, 27.0, mmS), mix(27.0, 124.0, pow(twS, 1.3)), topS) * mix(0.9, 1.1, fract(aRnd.y * 23.9)) * 0.5) * 2.0 + 1.0;
      vCol = eCol * 3.20 * (vMag < 0.0 ? mix(1.40, 2.10, fract(aRnd.y * 41.3)) : mix(mix(0.95, 1.20, mmS), mix(1.25, 1.60, mg), topS) * jit);
      if (vMag < 0.0) PG = 9.0;
      gl_PointSize = PG;
      vPsz = PG;
    } else {
      float target = clamp(mix(3.0, 4.4, spark) * clamp(sE / 2.0, 0.85, 1.35), 3.0, 5.0);
      float P = min(2.0 * ceil(0.5 * target) + 1.0, 5.0);
      vCol = eCol * (1.35 / max(P * P * 0.22, 0.60));
      gl_PointSize = P;
      vPsz = P;
    }
  }
  gl_Position = projectionMatrix * mv;
  vCpx = (gl_Position.xy / gl_Position.w * 0.5 + 0.5) * uResolution; // pc27a
}
`,ky=`
uniform sampler2D uDepth;
uniform float uHasDepth;
uniform vec2 uResolution;
uniform float uCamNear;
uniform float uCamFar;
uniform float uR;
varying vec3  vCol;
varying float vSpark;
varying float vCover;
varying float vViewZ;
varying float vSig;
varying float vGlow; // pcDustJwst3 mini-spike
varying float vPsz;  // pcDustJwst7
varying float vMag;  // pcJwst9
varying float vCoreV; // pcJwst9
varying vec2  vCpx;  // pc27a
varying float vArea; // pc27a
uniform float uDustKSig;
uniform float uDustKBox;
uniform float uDustPeakK;
uniform sampler2D uPsf; // pcDustJwst3c JWST PSF impostor
float erf27(float x) { // Abramowitz-Stegun style, |err| < 2e-4
  float x2 = x * x; float a = 0.147;
  return sign(x) * sqrt(1.0 - exp(-x2 * (1.2732395 + a * x2) / (1.0 + a * x2)));
}
float Phi27(float x) { return 0.5 + 0.5 * erf27(x * 0.70710678); }
float cdf27(float u) { // CDF of Gaussian(sigma) * box(width)
  float sg = max(uDustKSig, 0.05); float wb = uDustKBox;
  if (wb < 1e-3) return Phi27(u / sg);
  float a = u + 0.5 * wb, b = u - 0.5 * wb;
  float Ga = a * Phi27(a / sg) + sg * 0.39894228 * exp(-0.5 * a * a / (sg * sg));
  float Gb = b * Phi27(b / sg) + sg * 0.39894228 * exp(-0.5 * b * b / (sg * sg));
  return (Ga - Gb) / wb;
}
float pxw27(float d) { return max(cdf27(d + 0.5) - cdf27(d - 0.5), 0.0); }
float dustViewZ(float d) {
  float ndc = d * 2.0 - 1.0;
  return (2.0 * uCamNear * uCamFar) / (uCamFar + uCamNear - ndc * (uCamFar - uCamNear));
}
void main() {
  // pcDustJwst8: CLEAR square soft plates — discard r>0.80, falloff 0.72-0.80
  // spike = hard core + DF thin needles ONLY (NO large soft halo underlay)
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float dist = length(q);
  vec3 emit = vec3(0.0);
  float alpha = 0.0;
  if (dist > 0.78) discard;
  float edgeWin = 1.0 - smoothstep(0.70, 0.78, dist);
  float psz = max(vPsz, 1.0);
  if (vGlow > 0.5) {
    // pcJwst9: photographic JWST PSF — hard core + thin needles fading smoothly (no glyph ends)
    float noSpk = step(vMag, -0.5);
    float m = max(vMag, 0.0);
    float halfPx = psz * 0.5;
    vec2 p = q * halfPx;              // pixel offset from centre
    float rpx = length(p);
    float top = step(0.70, m);          // pcJwst11
    float mm = clamp(m / 0.70, 0.0, 1.0);
    float tw = smoothstep(0.70, 0.98, m); // pcJwst11b
    float coreR = mix(mix(1.05, 1.55, mm), mix(1.55, 2.6, tw * tw), top) * mix(0.88, 1.12, vCoreV);
    if (noSpk > 0.5) coreR = mix(1.45, 2.40, vCoreV);
    float core = smoothstep(coreR + 0.75, max(coreR - 0.75, 0.0), rpx) * 3.4;
    // compact PSF shoulder only on the biggest stars (few px, not a halo)
    core += exp(-rpx / mix(0.7, 1.9, m)) * 0.55 * tw * tw * top;
    float Lpx = halfPx * 0.74;        // needle ends fade to 0 before edge window
    float sig = mix(0.40, mix(0.42, 0.56, tw), top);   // gaussian width (px) — thin
    float amp = mix((0.07 + 0.17 * mm) * smoothstep(0.15, 0.40, mm), 0.65 * (0.22 + 0.78 * tw * tw) * (0.28 + 0.72 * pow(m, 0.75)), top); // pcJwst11d // pcJwst11 low-contrast sparkle
    float kNear = mix(0.8, mix(0.9, 0.6 + 1.4 * m, tw), top); // pcJwst11e: less near-core blob on top stars      // near-core 1/r-like boost scale
    vec3 spk = vec3(0.0);
    for (int i = 0; i < 3; i++) {
      float a = float(i) * 1.04719755;
      vec2 dir = vec2(cos(a), sin(a));
      float across = abs(p.x * dir.y - p.y * dir.x);
      float along = abs(dot(p, dir));
      float prof = exp(-0.5 * across * across / (sig * sig));
      float nf = mix(0.06, mix(0.08, 0.20, tw), top);
      float nearB = nf + (1.0 - nf) / (1.0 + along / kNear);
      // per-channel length: red diffracts farther -> faint warm fringe at tips
      vec3 t = clamp(along / (Lpx * vec3(1.0, 0.94, 0.86)), 0.0, 1.0);
      vec3 fall = (1.0 - t) * (1.0 - t) * mix(1.0 - t, 1.0 - t * 0.35, tw * top);
      spk += prof * nearB * fall;
    }
    // JWST secondary: faint short pair perpendicular to the 0deg pair, biggest stars only
    {
      float sec = tw * top;
      float across = abs(p.x);
      float along = abs(p.y);
      float prof = exp(-0.5 * across * across / (0.45 * 0.45));
      float t = clamp(along / (Lpx * 0.48), 0.0, 1.0);
      spk += vec3(prof * (1.0 - t) * (1.0 - t) * 0.22 * sec / (1.0 + along / 6.0));
    }
    // spikes carry the star tint (vCol) with slightly whiter inner part
    float spkNorm = min(1.0, 3.5 / max(dot(vCol, vec3(0.2126, 0.7152, 0.0722)), 1e-3)); // pcJwst11e: arm radiance stops scaling with star brightness (no saturated fat crosses)
    vec3 shapeC = vec3(core) + spk * amp * 1.05 * spkNorm * (1.0 - noSpk);
    shapeC *= edgeWin;
    if (max(shapeC.r, max(shapeC.g, shapeC.b)) < 0.006) discard;
    emit = vCol * shapeC * vec3(1.02, 0.99, 0.96);
    alpha = 0.0;
  } else {
    // Pure hard analytic core ONLY (no micro-needles, no soft glow plate); pcJwst9 size varies per star
    float coreRadPx = mix(1.55, 2.20, vSpark) * mix(0.72, 1.12, vCoreV);
    float aaPx = mix(0.55, 0.85, vSpark);
    float r0 = (coreRadPx * 2.0) / psz;
    float aa = (aaPx * 2.0) / psz;
    float hard = smoothstep(r0 + aa, max(r0 - aa, 0.0), dist) * edgeWin;
    if (hard < 0.015) discard;
    emit = vCol * hard * mix(1.00, 1.40, vSpark) * mix(1.22, 0.95, vCoreV);
    alpha = 0.0;
  }
  // mild peak compress (spikes less compressed so needles stay readable)
  {
    float lum = dot(emit, vec3(0.2126, 0.7152, 0.0722));
    emit *= 1.0 / (1.0 + lum * mix(0.30, 0.06, vGlow)); // pcDustJwst7b: less spike crush
  }
  {
    float mx = max(emit.r, max(emit.g, emit.b));
    float K = 1.20;
    if (mx > K) { float e = mx - K; emit *= (K + e / (1.0 + e * 2.0)) / mx; } // pcJwst9 knee (max ~1.8)
  }
  if (uHasDepth > 0.5) {
    float dz = texture2D(uDepth, gl_FragCoord.xy / uResolution).x;
    if (dz < 0.99999) {
      float sceneZ = dustViewZ(dz);
      float gap = sceneZ - vViewZ;
      float band = max(0.04 * uR, 0.12);
      float gate = smoothstep(band * 0.15, band, gap);
      emit *= gate;
      alpha *= gate;
    }
  }
  if (alpha < 1e-6 && max(emit.r, max(emit.g, emit.b)) < 1e-6) discard;
  gl_FragColor = vec4(emit, alpha);
}
`;function Fp(i){const e=i(),t=i()*Math.PI*2,n=i()*Math.PI*2,a=Math.sqrt(1-e),s=Math.sqrt(e),r=new en(a*Math.sin(t),a*Math.cos(t),s*Math.sin(n),s*Math.cos(n));return new we().makeRotationFromQuaternion(r)}const kp=.04,Ny=.3,ur=5,hr=4,Ra=24e3,Np=.92,Uy=.25,Up=40;function Ll(i){let e=Math.imul((i^2654435769)>>>0,2246822507);return e^=e>>>13,e=Math.imul(e,3266489909),e^=e>>>16,(e>>>0)/4294967296}const Oy=9e4,By=4096,zy=2048;function Hy(i=500,e={}){const t=e.structureRadius??8,n=t*1.95,a=t*2,s=e.prebaked||null,r=s?.size??e.bakeSize??(e.perfMode?80:96),o=e.depthAware??!0,l=e.seed??3.1,c=1.45/(t/8),u=new Mn;u.name="NebulaWrapRoot";const h=new Mn;h.name="NebulaVolume";const d=new Mn;d.name="NebulaNear(unused)",u.add(h,d);const f={format:cn,type:oi,minFilter:wt,magFilter:wt,depthBuffer:!1,stencilBuffer:!1};let g=null,b=null,m=!1;if(s){const O=s.data instanceof ArrayBuffer?new Uint8Array(s.data):s.data,ie=new Kc(O,r,r,r);ie.format=cn,ie.type=oi,ie.minFilter=wt,ie.magFilter=wt,ie.wrapS=ie.wrapT=ie.wrapR=Xn,ie.flipY=!1,ie.unpackAlignment=1,ie.needsUpdate=!0,b=ie,m=!0}else g=new yh(r,r,r,f),g.texture.wrapS=g.texture.wrapT=g.texture.wrapR=Xn,b=g.texture;const p=new $t(1,1,{depthBuffer:!0,stencilBuffer:!1,magFilter:Ut,minFilter:Ut});p.texture.magFilter=Ut,p.texture.minFilter=Ut,p.depthTexture=new Ro(1,1),p.depthTexture.type=Ki,p.depthTexture.magFilter=Ut,p.depthTexture.minFilter=Ut;const v=new Fi({colorWrite:!1,depthWrite:!0,depthTest:!0,side:Cn}),M=new vd({depthPacking:ld,side:Cn}),_=5;let E=!1;const w=new _e,T=new I,S=[],y=new Ue,x={uVol:{value:b},uDepth:{value:p.depthTexture},uUseDepth:{value:o?1:0},uResolution:{value:new _e(1,1)},uCamNear:{value:.1},uCamFar:{value:2e3},uCamForward:{value:new I(0,0,-1)},uCenter:{value:new I},uBoundR:{value:n},uHalfSize:{value:a},uR:{value:t},uStarPos:{value:new I(0,0,0)},uStarColor:{value:new Ue(1,.95,.88)},uStarPower:{value:1},uExtinction:{value:c},uEmission:{value:.62},uRim:{value:1},uGlow:{value:.04},uFilm:{value:1},uRays:{value:0},uSat:{value:1.42},uIntensity:{value:1},uSteps:{value:oo.cinematic.steps},uDetail:{value:oo.cinematic.detail},uTime:{value:0},uQuality:{value:1},uBaked:{value:m?1:0},uDensScale:{value:1},uHueBias:{value:0},uWrapTight:{value:1},uSigmaRgb:{value:new I(.75,1,1.32)},uFilmOpd:{value:1.85},uHgFwd:{value:.78},uHgBack:{value:-.36},uHgFwdW:{value:.72},uDustMul:{value:1},uGasEmit:{value:1},uPhaseBoost:{value:1},uProxyC:{value:new I},uLobeCount:{value:1},uLobeC:{value:Array.from({length:ur},()=>new I)},uLobeM:{value:Array.from({length:ur},()=>new lt)},uLobeW:{value:new Array(ur).fill(1)},uLobeHue:{value:new Array(ur).fill(0)},uLobeLit:{value:new Array(ur).fill(1)},uStarCount:{value:1},uStarsPos:{value:Array.from({length:hr},()=>new I)},uStarsPow:{value:new Array(hr).fill(1)},uStarsScale:{value:new Array(hr).fill(1)},uStarsCol:{value:Array.from({length:hr},()=>new Ue(1,.95,.88))},uLite:{value:0},uStructGlow:{value:1},uLaneSeed:{value:new I(3.7,11.2,5.9)},uLaneAmt:{value:1},uLaneBright:{value:1},uRadFade:{value:new I(1,1.85,.05)},uLaneFade:{value:new Mt(1,1.65,1.2,2)},uLaneOpenEmit:{value:.3},uLaneMetalEmit:{value:.35},uPal0:{value:new Ue},uPal1:{value:new Ue},uPal2:{value:new Ue},uPal3:{value:new Ue},uPalAccent:{value:new Ue},uPalDeep:{value:new Ue},uPalSilver:{value:new Ue},uAccentAmt:{value:.4},uHueSpread:{value:.6},uGreenCap:{value:.88},uFilmPhase:{value:new I(0,.55,.8)},uBlueNoise:{value:Py()},uBnScramble:{value:1},uEdgeAA:{value:0},uEdgeAASharp:{value:0},uStarVis:{value:1},uPc22Dbg:{value:0},uPc22Thick:{value:.9},uPc22Bury:{value:1},uPc22Lo:{value:.3},uAdaptSteps:{value:0},uJitAmt:{value:1},uTaa:{value:0},uTaaMode:{value:0},uTaaHist:{value:null},uTaaHistD:{value:null},uTaaPrevVP:{value:new we},uTaaPhase:{value:0},uTaaN:{value:2},uTaaAlpha:{value:.5},uTaaClamp:{value:.6},uTaaClampAbs:{value:.03},uJw12:{value:1},uPc23:{value:1},uPc23Lmax:{value:.5},uPc23Amb:{value:0},uPc23Edge:{value:.4},uFilmLook:{value:1},uPc24Iri:{value:1},uPc26Hue:{value:.65},uPc27Guard:{value:1},uPc27ThinSat:{value:.62},uPc27LimeBack:{value:1},uPc27SourD:{value:.2},uPc28Steer:{value:1},uPc28GreenAmp:{value:1},uPc28Off:{value:.5},uPc26Gain:{value:1},uPc26Th:{value:new Mt(.1,.5,0,0)},uPc25Hue:{value:.4},uPc24SatMax:{value:.86},uPc23Exp:{value:.75},uPc23NearL:{value:1.85}},A=new Wt({vertexShader:Cy,fragmentShader:Ly,uniforms:x,transparent:!0,premultipliedAlpha:!0,blending:Hl,blendSrc:Vl,blendDst:Fa,blendSrcAlpha:Gl,blendDstAlpha:Fa,depthWrite:!1,depthTest:!1,side:yn}),D=new Po(1,48,32),L=new Bt(D,A);L.name="NebulaRaymarchVolume",L.scale.setScalar(n),L.frustumCulled=!1,L.renderOrder=5,h.add(L);let U=(e.layoutSeed??1)>>>0,H=!0,k=.8;const z=s?s.data instanceof ArrayBuffer?new Uint8Array(s.data):s.data:null,F=new It,j=new Float32Array(Ra*3),B=new Float32Array(Ra),V=new Float32Array(Ra),Q=new Float32Array(Ra*4);F.setAttribute("position",new Dt(j,3)),F.setAttribute("aSize",new Dt(B,1)),F.setAttribute("aDens",new Dt(V,1)),F.setAttribute("aRnd",new Dt(Q,4)),F.boundingSphere=new Ti(new I,t*6);const se={uTime:{value:0},uPixelScale:{value:700},uDustBright:{value:Np},uIntensity:x.uIntensity,uStructGlow:x.uStructGlow,uDepth:x.uDepth,uHasDepth:x.uUseDepth,uResolution:x.uResolution,uCamNear:x.uCamNear,uCamFar:x.uCamFar,uR:x.uR,uStarCount:x.uStarCount,uStarsPos:x.uStarsPos,uStarsPow:x.uStarsPow,uStarsScale:x.uStarsScale,uStarsCol:x.uStarsCol,uPal0:x.uPal0,uPal1:x.uPal1,uPal2:x.uPal2,uPalAccent:x.uPalAccent,uVol:x.uVol,uHalfSize:x.uHalfSize,uWrapTight:x.uWrapTight,uDensScale:x.uDensScale,uExtinction:x.uExtinction,uLobeCount:x.uLobeCount,uLobeC:x.uLobeC,uLobeM:x.uLobeM,uLobeW:x.uLobeW,uCenter:x.uCenter,uProxyC:x.uProxyC,uBoundR:x.uBoundR,uPc22Thick:x.uPc22Thick,uDustLos:{value:1},uDustAA:{value:0},uDustSigMin:{value:.45},uDustSparkGain:{value:1},uDustSigK:{value:.1147},uDustPeakCap:{value:0},uDustArea:{value:0},uDustKSig:{value:.14},uDustKBox:{value:0},uDustPeakK:{value:.5},uPsf:{value:null}},G=new Wt({vertexShader:Fy,fragmentShader:ky,uniforms:se,transparent:!0,premultipliedAlpha:!0,blending:ri,depthWrite:!1,depthTest:!0}),Y=new wd(F,G);Y.name="NebulaStardust",Y.frustumCulled=!1,Y.renderOrder=7,Y.visible=m,h.add(Y);function J(O){const ie=By,de=zy,oe=new Uint8Array(ie*de*4),me=ca((O^21919374877^ka("nebula:starfield"))>>>0),ye=Oy,Ve=(qe,$e,Xe,Se,Ie,at)=>{if(qe<0||$e<0||qe>=ie||$e>=de)return;const ot=($e*ie+qe)*4;oe[ot]=Math.max(oe[ot],Xe),oe[ot+1]=Math.max(oe[ot+1],Se),oe[ot+2]=Math.max(oe[ot+2],Ie),oe[ot+3]=Math.max(oe[ot+3],at)};for(let qe=0;qe<ye;qe++){const $e=me()*ie|0,Xe=me()*de|0,Se=Math.pow(me(),2.55),Ie=14+Se*200|0,at=me()<.26,ot=!at&&me()<.2,ft=at?Ie*.58|0:ot?Math.min(255,Ie*1.1|0):Ie,Tt=at?Ie*.84|0:ot?Ie*.78|0:Ie*.98|0,Vt=at?Math.min(255,Ie*1.2|0):ot?Ie*.6|0:Ie,tn=Math.min(255,40+Se*210|0);Ve($e,Xe,ft,Tt,Vt,tn)}const je=new Ha(oe,ie,de,cn);return je.needsUpdate=!0,je.colorSpace=zn,je.wrapS=Ni,je.wrapT=Xn,je.minFilter=wt,je.magFilter=wt,je.generateMipmaps=!1,je.name="NebulaStarfieldTex",je}function $(O=256){const ie=new Uint8Array(O*O*4),de=(O-1)*.5,oe=(O-1)*.5,me=1/(O*.5);for(let Ve=0;Ve<O;Ve++)for(let je=0;je<O;je++){const qe=(je-de)*me,$e=(Ve-oe)*me,Xe=Math.hypot(qe,$e),Se=Xe>=.8?0:Xe>.72?1-(Xe-.72)/.08:1,Ie=Math.exp(-Xe*Xe*110)*1.35+Math.exp(-Xe*Xe*36)*.14;let at=0;for(let Ja=0;Ja<6;Ja++){const Un=Ja*(Math.PI/3)+Math.PI/6,Za=Math.cos(Un),Hi=Math.sin(Un),Gs=Math.abs(qe*Za+$e*Hi),Qn=Math.abs(qe*Hi-$e*Za),an=Math.exp(-Gs*5.2)*1.05+Math.exp(-Gs*14)*.22;at+=Math.exp(-(Qn*Qn)*4800)*an}const ot=Math.abs(qe),ft=Math.abs($e);at+=Math.exp(-(ft*ft)*6200)*(Math.exp(-ot*3.2)*.18+Math.exp(-ot*10)*.05);const Tt=Math.min(1.8,(Ie+at*.88)*Se),Vt=Math.min(1,Ie/(Ie+at*.55+1e-4)),tn=Math.min(255,Tt*(.96+.04*Vt)*255|0),Nn=Math.min(255,Tt*(.95+.03*Vt)*255|0),Wn=Math.min(255,Tt*(.94+.02*Vt)*255|0),Ri=Math.min(255,Math.min(1,Tt)*255|0),fi=(Ve*O+je)*4;ie[fi]=tn,ie[fi+1]=Nn,ie[fi+2]=Wn,ie[fi+3]=Ri}const ye=new Ha(ie,O,O,cn);return ye.needsUpdate=!0,ye.colorSpace=zn,ye.minFilter=wt,ye.magFilter=wt,ye.wrapS=ye.wrapT=Xn,ye.generateMipmaps=!1,ye.name="NebulaJwstPsf",ye}const ne=$(256),ce=J(U),Me=new Fi({map:ce,transparent:!0,opacity:.6,depthWrite:!1,depthTest:!0,blending:ri,side:yn,fog:!1,toneMapped:!1}),Ne=new Bt(new Po(1,48,32),Me);Ne.name="NebulaStarfieldBillboard",Ne.scale.setScalar(Math.max(t*32,180)),Ne.frustumCulled=!1,Ne.renderOrder=1,Ne.visible=!0,h.add(Ne),se.uPsf.value=ne;function Oe(){const O=Re==="multi"?Je?.28:.55:Je?.75:1,ie=Math.round(Ra*k*O);F.setDrawRange(0,Math.max(0,Math.min(Ra,ie)))}function st(O){if(!z)return null;const ie=r,de=Math.floor((O[0]+.5)*ie),oe=Math.floor((O[1]+.5)*ie),me=Math.floor((O[2]+.5)*ie);if(de<0||oe<0||me<0||de>=ie||oe>=ie||me>=ie)return[0,0];const ye=((me*ie+oe)*ie+de)*4;return[z[ye]/255,z[ye+3]/255]}function W(O){if(!z)return 0;const ie=r,de=(O[0]+.5)*ie-.5,oe=(O[1]+.5)*ie-.5,me=(O[2]+.5)*ie-.5,ye=Math.floor(de),Ve=Math.floor(oe),je=Math.floor(me),qe=de-ye,$e=oe-Ve,Xe=me-je;let Se=0;for(let Ie=0;Ie<2;Ie++)for(let at=0;at<2;at++)for(let ot=0;ot<2;ot++){const ft=ye+ot,Tt=Ve+at,Vt=je+Ie;if(ft<0||Tt<0||Vt<0||ft>=ie||Tt>=ie||Vt>=ie)continue;const tn=(ot?qe:1-qe)*(at?$e:1-$e)*(Ie?Xe:1-Xe);Se+=tn*z[((Vt*ie+Tt)*ie+ft)*4]/255}return Se}function Yt(){if(H=!1,!xe.length)return;const O=ca((U^ka("nebula:stardust")^1540483477)>>>0),ie=x.uWrapTight.value,de=2*a,oe=(Se,Ie,at)=>{const ot=Math.min(1,Math.max(0,(at-Se)/(Ie-Se)));return ot*ot*(3-2*ot)},me=xe.map(Se=>Se.w*Math.max(...Se.s)**2),ye=me.reduce((Se,Ie)=>Se+Ie,0),Ve=()=>{let Se=O()*ye;for(let Ie=0;Ie<me.length;Ie++)if(Se-=me[Ie],Se<=0)return Ie;return 0},je=Je||Re==="multi"?8:18,qe=xe.map(()=>Array.from({length:je},()=>{const Se=new I(O()*2-1,O()*2-1,O()*2-1);return{dir:Se.lengthSq()>1e-4?Se.normalize():new I(0,1,0),w:.25+O()*1.75,tight:.22+O()*.55}})),$e=Array.from({length:Je?4:7},()=>{const Se=new I(O()*2-1,O()*2-1,O()*2-1);return{dir:Se.lengthSq()>1e-4?Se.normalize():new I(1,0,0),r:.28+O()*.55}});xe.filter(Se=>Se.lit>.5);const Xe=new I;for(let Se=0;Se<Ra;Se++){let Ie=0,at=0,ot=0,ft=0,Tt=.35;const Vt=O()<.22,tn=Ve(),Nn=xe[tn];let Wn=null,Ri=null;for(let Qn=0;Qn<48;Qn++){let an;const Xr=qe[tn];if(!Vt&&O()<.78){let Qi=0;for(const Ig of Xr)Qi+=Ig.w;let Ko=O()*Qi,js=0;for(;js<Xr.length&&(Ko-=Xr[js].w,!(Ko<=0));js++);const Yo=Xr[Math.min(js,Xr.length-1)],bu=(1.15-Yo.tight)*.85;an=new I(Yo.dir.x+(O()-.5)*bu,Yo.dir.y+(O()-.5)*bu,Yo.dir.z+(O()-.5)*bu).normalize()}else{if(an=new I(O()*2-1,O()*2-1,O()*2-1),an.lengthSq()<1e-4)continue;an.normalize()}let af=!1;for(const Qi of $e)if(an.dot(Qi.dir)>1-Qi.r*.55){af=!0;break}if(Ri=an,af&&O()<.92)continue;const sf=(O()+O()+O()-1.5)*.95,Vs=Vt?Math.min(3.35,Math.max(1.55,2.25+sf*.85))*t:Math.min(2.65,Math.max(.42,1.05+sf*.85))*t,Kr=[an.x*Vs,an.y*Vs,an.z*Vs],rf=st([Kr[0]/de,Kr[1]/de,Kr[2]/de]);let Ws;if(rf){const[Qi,Ko]=rf,js=oe(.015,.3,Qi)*(1-.7*oe(.48,.95,Qi));Ws=.06+.94*Math.min(1,js*1.2+.5*Ko),Tt=Qi}else Ws=Vt?.55:Math.exp(-((Vs/t-1.05)**2)/.28),Tt=Vt?.08+.2*O():Ws;const Cg=Nn.lit>.5?1.1:.5,Lg=Math.exp(-((Vs/t-.85)**2)/.7),Dg=Math.exp(-Math.max(0,Vs/t-1.85)*.85);if(Ws*=(.45+.75*Cg)*(.5+.55*Lg)*(.7+.3*Dg),Vt&&(Ws*=.85),O()<Math.min(1,Ws)){Wn=Kr;break}Wn=Kr}if(!Wn){const Qn=Ri||new I(1,0,0),an=(Vt?2.25:1.05)*t;Wn=[Qn.x*an,Qn.y*an,Qn.z*an]}Xe.set(Wn[0]*Nn.s[0],Wn[1]*Nn.s[1],Wn[2]*Nn.s[2]).divideScalar(ie).applyMatrix4(Nn.rot).add(Nn.c),Ie=Xe.x,at=Xe.y,ot=Xe.z,ft=Nn.hue,j[Se*3]=Ie,j[Se*3+1]=at,j[Se*3+2]=ot;const fi=O(),Ja=O();let Un=0;if(Vt)fi<.05&&(Un=1);else{const Qn=Tt>.42?.45:Tt>.28?.7:1;if(Ja<.22){const an=.095*Qn;fi<an?Un=2:fi<an+.28&&(Un=1)}else fi<.035&&(Un=1)}const Za=O();B[Se]=Un>=1?Un>=2?.02+.016*O():.01+.012*O():.002+.01*Math.pow(Za,4),V[Se]=Un>=1?.03:Math.min(1,Tt*1.35+.08),Q[Se*4]=O();const Hi=O();Q[Se*4+1]=Hi<.34?O()*.36:Hi<.58?.42+O()*.22:Hi<.78?.7+O()*.28:O();let Gs=Un;if(Un>=2){const Qn=Ll(Se*3+1),an=Ll(Se*3+2);Qn<Uy?Gs=2+Math.min(.999,Math.pow(an,4)):Gs=1.75}Q[Se*4+2]=Gs,Q[Se*4+3]=ft}{const Se=[];for(let Ie=0;Ie<Ra;Ie++)Q[Ie*4+2]>=1.95&&Se.push(Ie);if(Se.length>Up){Se.sort((Ie,at)=>Ll(Ie*3+1)-Ll(at*3+1));for(let Ie=Up;Ie<Se.length;Ie++)Q[Se[Ie]*4+2]=1.75}}F.attributes.position.needsUpdate=!0,F.attributes.aSize.needsUpdate=!0,F.attributes.aDens.needsUpdate=!0,F.attributes.aRnd.needsUpdate=!0,Oe()}const rt=new _e;Y.onBeforeRender=(O,ie,de)=>{if(H)try{Yt()}catch(ye){H=!1,console.warn("[nebula] rebuildDust failed",ye)}const oe=O.getRenderTarget(),me=oe?oe.height:O.getDrawingBufferSize(rt).y;de.isPerspectiveCamera&&(se.uPixelScale.value=me/(2*Math.tan(ds.degToRad(de.fov)/2)))};let et=0;function We(O,ie,de){const oe=O.getRenderTarget();oe?w.set(oe.width,oe.height):O.getDrawingBufferSize(w);const me=Math.max(1,w.x|0),ye=Math.max(1,w.y|0);(p.width!==me||p.height!==ye)&&(p.depthTexture.dispose(),p.setSize(me,ye),p.depthTexture=new Ro(me,ye),p.depthTexture.type=Ki,p.depthTexture.magFilter=Ut,p.depthTexture.minFilter=Ut,x.uDepth.value=p.depthTexture),x.uResolution.value.copy(w),et<=0||S.length===0?(S.length=0,ie.traverseVisible(ft=>{if(ft===u)return;const Tt=ft.material;(ft.isSprite||ft.isPoints||ft.isLine||ft.isLineSegments||Tt&&!Array.isArray(Tt)&&(Tt.transparent&&!Tt.depthWrite||Tt.blending!==Ua&&!Tt.depthWrite))&&ft.visible&&S.push(ft)}),et=Re==="multi"?45:90):et--,u.visible=!1;for(const ft of S)ft.visible=!1;const Ve=ie.overrideMaterial,je=O.autoClear,qe=O.xr.enabled,$e=O.shadowMap.autoUpdate,Xe=O.getClearColor(y),Se=O.getClearAlpha();O.xr.enabled=!1,O.shadowMap.autoUpdate=!1,O.autoClear=!0;const Ie=ie.background;ie.background=null;const at=de.layers.mask,ot=1<<_;O.setClearColor(16777215,1),ie.overrideMaterial=M,O.setRenderTarget(p),O.clear(!0,!0,!0),de.layers.mask=at&~ot,O.render(ie,de),at&ot&&(de.layers.mask=ot,ie.overrideMaterial=v,O.autoClear=!1,O.render(ie,de)),de.layers.mask=at,ie.background=Ie,E=!0,O.setClearColor(Xe,Se),ie.overrideMaterial=Ve,O.autoClear=je,O.xr.enabled=qe,O.shadowMap.autoUpdate=$e,O.setRenderTarget(oe);for(const ft of S)ft.visible=!0;u.visible=!0}let ht=!1,Ke=0,N=e.onBakeProgress||null;function R(O){if(m||ht||!g)return;ht=!0;const ie=new ua(2,2),de=new Ss(-1,1,1,-1,0,1),oe=new Wt({vertexShader:Pp,fragmentShader:Ey,uniforms:{uSliceZ:{value:0},uHalfSize:{value:a},uR:{value:t},uSeed:{value:l},uCoverage:{value:1.12}},depthTest:!1,depthWrite:!1}),me=new yh(r,r,r,f),ye=new Wt({vertexShader:Pp,fragmentShader:Ay,uniforms:{uSliceZ:{value:0},uHalfSize:{value:a},uDensityTex:{value:me.texture},uStarLocal:{value:new I},uExtinction:{value:c}},depthTest:!1,depthWrite:!1}),Ve=new Bt(ie,oe);Ve.frustumCulled=!1;const je=new gr;je.add(Ve);const qe=O.xr.enabled;O.xr.enabled=!1,u.updateMatrixWorld(!0);const $e=new I().setFromMatrixPosition(u.matrixWorld);ye.uniforms.uStarLocal.value.copy(x.uStarPos.value).sub($e);const Xe=[[oe,me],[ye,g]];let Se=0,Ie=0;const at=Math.max(4,Math.floor(r/16)),ot=r*2;function ft(){const Tt=O.getRenderTarget(),Vt=O.autoClear;O.autoClear=!1;const[tn,Nn]=Xe[Se];Ve.material=tn;const Wn=Math.min(Ie+at,r);for(;Ie<Wn;Ie++)tn.uniforms.uSliceZ.value=(Ie+.5)/r,O.setRenderTarget(Nn,Ie),O.render(je,de);if(O.setRenderTarget(Tt),O.autoClear=Vt,Ke=(Se*r+Ie)/ot,N&&N(Ke),Ie>=r&&(Se+=1,Ie=0),Se>=Xe.length){O.xr.enabled=qe,me.dispose(),oe.dispose(),ye.dispose(),ie.dispose(),m=!0,ht=!1,x.uBaked.value=1,Y.visible=!0,N&&N(1);return}requestAnimationFrame(ft)}requestAnimationFrame(ft)}function Z(O){R(O)}let ue=-1,fe=!1;function le(O,ie,de){if(!m||!o||!de?.isPerspectiveCamera)return x.uUseDepth.value=0,null;x.uCenter.value.setFromMatrixPosition(u.matrixWorld),vt(),x.uCamNear.value=de.near,x.uCamFar.value=de.far,de.getWorldDirection(T),x.uCamForward.value.copy(T);const oe=O.info?.render?.frame??performance.now();return!fe&&oe!==ue&&(We(O,ie,de),ue=O.info?.render?.frame??oe),x.uUseDepth.value=1,x.uDepth.value}L.onBeforeRender=(O,ie,de)=>{if(!m){R(O),x.uCenter.value.setFromMatrixPosition(u.matrixWorld),x.uUseDepth.value=0;return}le(O,ie,de),fe=!1};let Be=e.quality==="perf"?"perf":"full";const Pe=L.onBeforeRender,Le=new $t(2,2,{type:Dn,depthBuffer:!1,stencilBuffer:!1,minFilter:wt,magFilter:wt,generateMipmaps:!1});Le.texture.name="NebulaVolLo";const mt=new gr,ge=new Bt(D,A);ge.frustumCulled=!1,ge.matrixAutoUpdate=!1,mt.add(ge);const Te={tVol:{value:Le.texture},uDepth:x.uDepth,uLoRes:{value:new _e(2,2)},uFullRes:{value:new _e(2,2)},uOn:{value:0},uDepthAware:{value:1}},Qe=new Wt({uniforms:Te,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
uniform sampler2D tVol;
uniform sampler2D uDepth;
uniform vec2 uLoRes;
uniform vec2 uFullRes;
uniform float uOn;
uniform float uDepthAware;
void main() {
  if (uOn < 0.5) discard;
  vec2 uv = gl_FragCoord.xy / uFullRes;
  vec4 c;
  if (uDepthAware < 0.5) {
    c = texture2D(tVol, uv);
  } else {
    float dF = texture2D(uDepth, uv).x;
    float mF = step(dF, 0.99999);
    vec2 lp = uv * uLoRes - 0.5;
    vec2 b = floor(lp);
    vec2 f = lp - b;
    vec4 acc = vec4(0.0);
    float ws = 0.0;
    for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
      vec2 o = vec2(float(i), float(j));
      vec2 tc = (clamp(b + o, vec2(0.0), uLoRes - 1.0) + 0.5) / uLoRes;
      float dL = texture2D(uDepth, tc).x;
      float mL = step(dL, 0.99999);
      vec2 wv = mix(1.0 - f, f, o);
      float w = wv.x * wv.y + 1e-4;
      w *= mix(0.002, 1.0, 1.0 - abs(mF - mL)) / (1.0 + 4000.0 * abs(dL - dF) * mF * mL);
      acc += texture2D(tVol, tc) * w;
      ws += w;
    }
    c = acc / max(ws, 1e-6);
  }
  if (c.a < 0.0015 && dot(c.rgb, vec3(0.2126, 0.7152, 0.0722)) < 0.0015) discard;
  gl_FragColor = c;
}
`,transparent:!0,premultipliedAlpha:!0,blending:Hl,blendSrc:Vl,blendDst:Fa,blendSrcAlpha:Gl,blendDstAlpha:Fa,depthWrite:!1,depthTest:!1}),Ye=new Bt(new ua(2,2),Qe);Ye.name="NebulaVolumeComposite",Ye.frustumCulled=!1,Ye.renderOrder=5,h.add(Ye);const Fe=new Ue,dt=new _e,Ze=new _e,Ct=()=>{const O=globalThis.__volScale;return typeof O=="number"&&O>0?Math.min(1,O):Be==="perf"?.5:1};let q=e.taa!==!1&&e.taa!==0,Ae=e.perfStable===!0;const re=.25;function he(){return Ae&&globalThis.__perfStab!==0}function De(O){const ie=O===2||O==="accum";x.uTaaN.value=ie?2:1,x.uTaaAlpha.value=ie?.15:1}De(e.taa);const Ce=()=>new $t(2,2,{type:Dn,depthBuffer:!1,stencilBuffer:!1,minFilter:wt,magFilter:wt,generateMipmaps:!1}),tt=[Ce(),Ce()];let Ot=0;const nn=new $t(2,2,{type:Kn,format:Nr,depthBuffer:!1,stencilBuffer:!1,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),St={uDepth:x.uDepth,uRes:{value:new _e(2,2)}},Vn=new gr,hi=new Bt(new ua(2,2),new Wt({uniforms:St,depthTest:!1,depthWrite:!1,blending:Yn,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D uDepth; uniform vec2 uRes; void main() { gl_FragColor = vec4(texture2D(uDepth, gl_FragCoord.xy / uRes).x, 0.0, 0.0, 1.0); }"}));hi.frustumCulled=!1,Vn.add(hi);const jo=new Jc,Os=new we,Ei=new we,Bs=new I,Gr=new I,zs=new I;let Jn=!1,Vr=!1,Ka=0,Wr=0;const Hs={mode:-1,frames:0};function jr(){return q&&Be==="full"&&globalThis.__taa!==0}function mu(){let O=2166136261;const ie=oe=>{O=Math.imul(O^(Math.round(oe*1e6)|0),16777619)},de=oe=>{oe!=null&&(typeof oe=="number"?ie(oe):typeof oe=="boolean"?ie(oe?1:0):Array.isArray(oe)?oe.forEach(de):oe.isTexture?(ie(oe.id),ie(oe.version)):oe.elements?oe.elements.forEach(ie):oe.isColor?(ie(oe.r),ie(oe.g),ie(oe.b)):"x"in oe&&(ie(oe.x),ie(oe.y),"z"in oe&&ie(oe.z),"w"in oe&&ie(oe.w)))};for(const oe in x)oe.startsWith("uTaa")||oe==="uTime"||de(x[oe].value);return O>>>0}function qo(O,ie,de,oe=1){if(Pe(O,ie,de),!m)return;const me=O.getRenderTarget();me?Ze.set(me.width,me.height):O.getDrawingBufferSize(Ze);const ye=Math.max(1,Math.round(Ze.x*oe)),Ve=Math.max(1,Math.round(Ze.y*oe));let je=!1;(tt[0].width!==ye||tt[0].height!==Ve)&&(tt[0].setSize(ye,Ve),tt[1].setSize(ye,Ve),nn.setSize(ye,Ve),je=!0),Os.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse);const qe=mu();let $e=Jn&&!je;if($e){for(let tn=0;tn<16;tn++)if(Os.elements[tn]!==Ei.elements[tn]){$e=!1;break}}de.getWorldDirection(zs);let Xe,Se=x.uTaaAlpha.value;$e?Xe=Vr&&qe===Wr?1:0:(Xe=2,(!Jn||je||zs.angleTo(Gr)>.035||de.position.distanceTo(Bs)>.04*Math.max(.001,de.position.length()))&&(Se=1));const Ie=tt[Ot],at=tt[Ot^1];x.uTaa.value=1,x.uTaaMode.value=Xe,x.uTaaHist.value=Ie.texture,x.uTaaHistD.value=nn.texture,x.uTaaPrevVP.value.copy(Ei),x.uTaaPhase.value=Ka%Math.max(1,Math.round(x.uTaaN.value));const ot=x.uTaaAlpha.value;x.uTaaAlpha.value=Se,ge.matrix.copy(L.matrixWorld),ge.matrixWorldNeedsUpdate=!0,dt.copy(x.uResolution.value),x.uResolution.value.set(ye,Ve);const ft=A.blending;A.blending=Yn;const Tt=O.autoClear,Vt=O.getClearAlpha();O.getClearColor(Fe),O.setRenderTarget(at),O.setClearColor(0,0),O.clear(!0,!1,!1),O.autoClear=!1,O.render(mt,de),St.uRes.value.set(ye,Ve),O.setRenderTarget(nn),O.render(Vn,jo),O.autoClear=Tt,O.setClearColor(Fe,Vt),O.setRenderTarget(me),A.blending=ft,x.uResolution.value.copy(dt),x.uTaa.value=0,x.uTaaAlpha.value=ot,Te.tVol.value=at.texture,Te.uFullRes.value.copy(Ze),Te.uLoRes.value.set(ye,Ve),Te.uDepthAware.value=oe<.999?1:0,Te.uOn.value=1,Ot^=1,Ei.copy(Os),Bs.copy(de.position),Gr.copy(zs),Jn=!0,Wr=qe,Vr=Xe<2,Ka++,Hs.mode=Xe,Hs.frames++}function P(){x.uAdaptSteps.value=Be==="perf"?1:0;const O=Ct()<.999,ie=!O&&jr();L.visible=!O&&!ie,Ye.visible=O||ie,ie||(Jn=!1)}P(),Ye.onBeforeRender=(O,ie,de)=>{const oe=Ct(),me=oe<.999,ye=!me&&jr();if(L.visible=!me&&!ye,Te.uOn.value=0,Te.uDepthAware.value=1,Te.tVol.value=Le.texture,ye){qo(O,ie,de);return}if(!me){Jn=!1;return}if(he()){const Ie=x.uTaaN.value,at=x.uTaaAlpha.value;x.uTaaN.value=1,x.uTaaAlpha.value=typeof globalThis.__perfAlpha=="number"?globalThis.__perfAlpha:re,qo(O,ie,de,oe),x.uTaaN.value=Ie,x.uTaaAlpha.value=at;return}if(Jn=!1,Pe(O,ie,de),!m)return;const Ve=O.getRenderTarget();Ve?Ze.set(Ve.width,Ve.height):O.getDrawingBufferSize(Ze);const je=Math.max(1,Math.round(Ze.x*oe)),qe=Math.max(1,Math.round(Ze.y*oe));(Le.width!==je||Le.height!==qe)&&Le.setSize(je,qe),Te.uFullRes.value.copy(Ze),Te.uLoRes.value.set(je,qe),dt.copy(x.uResolution.value),x.uResolution.value.set(je,qe),ge.matrix.copy(L.matrixWorld),ge.matrixWorldNeedsUpdate=!0;const $e=A.blending;A.blending=Yn;const Xe=O.autoClear,Se=O.getClearAlpha();O.getClearColor(Fe),O.setRenderTarget(Le),O.setClearColor(0,0),O.clear(!0,!1,!1),O.autoClear=!1,O.render(mt,de),O.autoClear=Xe,O.setClearColor(Fe,Se),O.setRenderTarget(Ve),A.blending=$e,x.uResolution.value.copy(dt),Te.uOn.value=1};const X=c,ee=n;let te="oil";const K=!!s;function be(O){const ie=Math.max(.7,Math.min(1.6,O)),de=Math.abs(ie-x.uWrapTight.value)>1e-4;x.uWrapTight.value=ie,Et(),de&&(H=!0)}let xe=[],ke=[],Re="single";et=0;let nt=oo.cinematic.steps,Je=!!e.perfMode;function He(){const O=Math.min(Re==="multi"?3:ur,xe.length);x.uLobeCount.value=O;for(let de=0;de<O;de++){const oe=xe[de];x.uLobeC.value[de].copy(oe.c);const me=oe.rot.elements,ye=[me[0],me[1],me[2]],Ve=[me[4],me[5],me[6]],je=[me[8],me[9],me[10]],[qe,$e,Xe]=oe.s;x.uLobeM.value[de].set(ye[0]/qe,ye[1]/qe,ye[2]/qe,Ve[0]/$e,Ve[1]/$e,Ve[2]/$e,je[0]/Xe,je[1]/Xe,je[2]/Xe),x.uLobeW.value[de]=oe.w,x.uLobeHue.value[de]=oe.hue,x.uLobeLit.value[de]=oe.lit}const ie=Math.min(hr,ke.length);x.uStarCount.value=ie;for(let de=0;de<ie;de++)x.uStarsPos.value[de].copy(ke[de].pos),x.uStarsScale.value[de]=ke[de].scale;vt()}function vt(){const O=x.uStarCount.value;for(let ie=0;ie<O;ie++)x.uStarsCol.value[ie].copy(x.uStarColor.value),x.uStarsPow.value[ie]=x.uStarPower.value*(ke[ie]?.powMul??1)}function Et(){const O=x.uWrapTight.value,ie=1.95*t/Math.max(.85,Math.min(O,1.45));let de=new I;if(xe.length>1){const Ve=new li;for(const je of xe){const qe=ie*Math.max(...je.s);Ve.expandByPoint(je.c.clone().addScalar(qe)),Ve.expandByPoint(je.c.clone().addScalar(-qe))}Ve.getCenter(de)}let oe=0;for(const Ve of xe)oe=Math.max(oe,Ve.c.distanceTo(de)+ie*Math.max(...Ve.s));xe.length||(oe=ee/Math.max(.85,Math.min(O,1.45))),oe=Math.min(oe,t*5.5),x.uProxyC.value.copy(de),x.uBoundR.value=oe,L.position.copy(de),L.scale.setScalar(oe);const me=Math.max(1,ke.length||x.uStarCount.value||1),ye=Math.min(1.35,Math.max(1,oe/(ee/Math.max(.85,Math.min(O,1.45)))));if(me>1||Re==="multi"){const Ve=(me>=3,.65*(Je?.75:1)),je=Je?32:72;x.uSteps.value=Math.max(24,Math.min(je,Math.round(nt*Ve)))}else x.uSteps.value=Math.max(24,Math.min(96,Math.round(nt*Math.min(1.05,ye))))}function Ft(O,ie=U){U=ie>>>0;{const ye=ca((U^2654435769)>>>0);x.uLaneSeed.value.set(ye()*40,ye()*40,ye()*40)}const de=ca((U^ka("nebula:lobes")^374761393)>>>0),oe=(ye,Ve)=>ye+(Ve-ye)*de(),me=(O&&O.length?O:[{center:[0,0,0],radius:t}]).slice(0,hr);if(xe=[],ke=[],me.length<=1)Re="single",xe.push({c:new I,rot:Fp(de),s:[1,1,1],w:1,hue:0,lit:1}),ke.push({pos:new I,scale:1,powMul:1});else{Re="multi",et=0;const ye=Je?oe(1.08,1.28):oe(1.22,1.42),Ve=de()<.5?-1:1;let je=[0];if(me.length>=2){let qe=1,$e=-1;const Xe=new I().fromArray(me[0].center||[0,0,0]);for(let Se=1;Se<me.length;Se++){const at=new I().fromArray(me[Se].center||[0,0,0]).distanceTo(Xe);at>$e&&($e=at,qe=Se)}je.push(qe)}me.forEach((qe,$e)=>{const Xe=new I().fromArray(qe.center||[0,0,0]),Se=(qe.radius||t*.5)/t,Ie=Math.max(.42,Math.min(.95,Se*ye*($e?oe(.95,1.12):1)));ke.push({pos:Xe.clone(),scale:$e?Math.max(.38,Ie*.65):Math.max(.5,Ie),powMul:$e?oe(.32,.42):1})}),je.forEach((qe,$e)=>{const Xe=me[qe],Se=new I().fromArray(Xe.center||[0,0,0]),Ie=(Xe.radius||t*.5)/t,at=Math.max(.48,Math.min(1,Ie*ye*($e?oe(.95,1.12):1))),ot=[oe(.85,1.08),oe(.8,1.05),oe(.85,1.1)].map(ft=>ft*at);xe.push({c:Se,rot:Fp(de),s:ot,w:$e?oe(.78,.95):1,hue:$e?Ve*oe(.28,.58):0,lit:1})})}x.uLite.value=Re==="multi"?1:0,Re==="multi"&&(x.uDetail.value=0,x.uQuality.value=0),He(),Et(),dn?xt(dn,{keepIntensity:!1}):Re==="multi"&&(x.uRays.value=0,x.uDensScale.value=Math.max(x.uDensScale.value,1.15),x.uIntensity.value=Math.min(1.12,Math.max(.75,x.uIntensity.value*1.04))),H=!0,Oe()}let dn=null;function xt(O,{keepIntensity:ie=!1}={}){if(!O)return null;dn=O;const de=Re==="multi",oe=de?1.48:1.08;x.uDensScale.value=(O.densScale??1)*oe,x.uHueBias.value=O.hueBias,x.uFilm.value=de?Math.min(O.film??1,.12):Math.min(O.film??1,.28),x.uFilmLook.value=de?Math.min(O.film??1,.55):O.film??1,x.uFilmOpd.value=O.filmOpd??1.85,x.uSat.value=Math.min(O.sat??1.2,1.12);const me=K?1:.62/.85;x.uEmission.value=O.emission*me*(de?1.42:1.32),x.uRim.value=de?Math.min(.35,(O.rim??1)*.4):Math.min(.45,(O.rim??1)*.48),x.uGlow.value=de?Math.max(.008,(O.glow??.12)*.14):Math.max(.01,(O.glow??.14)*.18),x.uRays.value=0,x.uExtinction.value=X*(O.extinctionMul??1),x.uHgFwd.value=O.hgFwd??.78,x.uHgBack.value=O.hgBack??-.36,x.uHgFwdW.value=O.hgFwdW??.72;const ye=O.sigmaRgb||[.75,1,1.32];if(x.uSigmaRgb.value.set(ye[0],ye[1],ye[2]),x.uDustMul.value=O.dustMul??1,x.uGasEmit.value=Math.min(1.95,(O.gasEmit??1)*1.38),x.uPhaseBoost.value=Math.min(1.85,(O.phaseBoost??1)*1.28),be(O.wrapTight),!ie){const Ve=K?1:.8,je=(O.intensity??1.15)*Ve*(de?1.22:1.08);x.uIntensity.value=Math.min(1.55,Math.max(1,je*1.15))}return O}function Ge(O,{keepIntensity:ie=!1,seed:de=null,starLook:oe=null}={}){const me=fs[O]||fs.oil;te=me.id;let ye;return de!=null?(ye=Dy(de,me.id),oe&&(ye=Cp(ye,oe))):(ye={densScale:me.densScale,hueBias:me.hueBias,wrapTight:me.wrapTight,film:me.film,filmOpd:me.filmOpd,sat:me.sat,emission:me.emission,rim:me.rim,glow:me.glow,rays:me.rays,extinctionMul:me.extinctionMul,intensity:me.intensity,hgFwd:me.hgFwd,hgBack:me.hgBack,hgFwdW:me.hgFwdW,sigmaRgb:[...me.sigmaRgb],dustMul:me.dustMul,gasEmit:me.gasEmit,phaseBoost:me.phaseBoost,flareMul:me.flareMul,grainMul:me.grainMul},oe&&(ye=Cp(ye,oe))),xt(ye,{keepIntensity:ie}),{look:me,optics:ye}}function Ai(O,{forceLook:ie=null,forcePalette:de=null,starLook:oe=null,keepIntensity:me=!1}={}){const ye=ie&&fs[ie]?ie:yo(O),Ve=Ge(ye,{keepIntensity:me,seed:O,starLook:oe}),je=de&&Cr[de]?de:Iy(O,oe),qe=nf(je,O),$e=ca((O^ka("nebula:dust"))>>>0),Xe={thin:1.15,dense:.75}[ye]??1;return k=Math.min(1,(.96+.08*$e())*Xe),se.uDustBright.value=Np*(.8+.4*$e())*(Ve.optics?.gasEmit??1)**.3,Oe(),{...Ve,palette:qe}}function yt(O){const ie=O?oo.perf:oo.cinematic;Je=!!O,nt=ie.steps,x.uSteps.value=ie.steps,x.uDetail.value=Re==="multi"?0:ie.detail,x.uQuality.value=O||Re==="multi"?0:1,Et(),Oe()}function Zn(O){x.uIntensity.value=O}function va(O){x.uTime.value=O%1e3,se.uTime.value=0}new _e;let xn=999,xa=1;const gt=new $t(4,4,{type:Dn,format:cn,magFilter:wt,minFilter:wt,depthBuffer:!1,stencilBuffer:!1});gt.texture.name="NebulaVolOccMask";const Fn={uVol:x.uVol,uHalfSize:x.uHalfSize,uWrapTight:x.uWrapTight,uDensScale:x.uDensScale,uExtinction:x.uExtinction,uIntensity:x.uIntensity,uSigmaRgb:x.uSigmaRgb,uLobeCount:x.uLobeCount,uLobeC:x.uLobeC,uLobeM:x.uLobeM,uLobeW:x.uLobeW,uCenter:x.uCenter,uStarsPos:x.uStarsPos,uCamPos:{value:new I},uInvProjView:{value:new we},uPc23Edge25:{value:.495}},_a=new Wt({uniforms:Fn,depthTest:!1,depthWrite:!1,vertexShader:`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,fragmentShader:`
precision highp float;
precision highp sampler3D;
uniform sampler3D uVol;
uniform float uHalfSize;
uniform float uWrapTight;
uniform float uDensScale;
uniform float uExtinction;
uniform float uIntensity;
uniform vec3 uSigmaRgb;
uniform int uLobeCount;
uniform vec3 uLobeC[5];
uniform mat3 uLobeM[5];
uniform float uLobeW[5];
uniform vec3 uCenter;
uniform vec3 uStarsPos[4];
uniform vec3 uCamPos;
uniform mat4 uInvProjView;
uniform float uPc23Edge25;
varying vec2 vUv;

float densAt(vec3 pl) {
  float keep = 1.0;
  float inv2H = uWrapTight / (2.0 * uHalfSize);
  for (int i = 0; i < 5; i++) {
    if (i >= uLobeCount) break;
    vec3 tc = (uLobeM[i] * (pl - uLobeC[i])) * inv2H;
    float ma25 = max(max(abs(tc.x), abs(tc.y)), abs(tc.z));
    if (ma25 > 0.495) continue;
    float d = texture(uVol, tc + 0.5).r * uLobeW[i] * (1.0 - smoothstep(uPc23Edge25, 0.495, ma25)); // pc25e edge fade parity
    keep *= 1.0 - clamp(d, 0.0, 1.0);
  }
  return 1.0 - keep;
}

void main() {
  vec2 ndc = vUv * 2.0 - 1.0;
  vec4 nearW = uInvProjView * vec4(ndc, -1.0, 1.0);
  vec4 farW  = uInvProjView * vec4(ndc,  1.0, 1.0);
  vec3 ro = nearW.xyz / max(nearW.w, 1e-6);
  vec3 rd = normalize(farW.xyz / max(farW.w, 1e-6) - ro);
  vec3 starW = uCenter + uStarsPos[0];
  float tStar = dot(starW - ro, rd);
  if (tStar < 0.05) { gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0); return; }
  const int N = 72; // pc25e: was 6 (one dense voxel decided the flare); pc25e2: 72 = CPU starTransmittance parity
  float dt = tStar / float(N);
  float tau = 0.0;
  for (int i = 0; i < N - 1; i++) { // pc25e2: same sample positions / core stop as CPU
    float t = dt * (float(i) + 0.5);
    vec3 pl = ro + rd * t - uCenter;
    tau += densAt(pl) * uDensScale * dt;
  }
  float sig = (uSigmaRgb.x + uSigmaRgb.y + uSigmaRgb.z) * 0.333;
  float T = exp(-tau * uExtinction * sig * 2.45 * min(1.15, uIntensity)); // pc25e2: CPU parity (was 2.35*clamp(I,.5,1.35))
  T = clamp(T, 0.0, 1.0);
  gl_FragColor = vec4(T, 1.0 - T, 0.0, 1.0);
}
`}),kn=new gr,zi=new Ss(-1,1,1,-1,0,1),di=new Bt(new ua(2,2),_a);di.frustumCulled=!1,kn.add(di);const qr=new we,Zd=new we;function wg(O,ie,de=!1){if(!m||!O||!ie||(xn++,!de&&xn<(Re==="multi"?6:1)))return gt.texture;Fn.uPc23Edge25.value=x.uPc23&&x.uPc23.value>.5&&x.uPc23Edge?x.uPc23Edge.value:.495,xn=0;const me=O.getRenderTarget(),ye=64,Ve=36;(gt.width!==ye||gt.height!==Ve)&&gt.setSize(ye,Ve),Fn.uCamPos.value.copy(ie.position),Zd.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),qr.copy(Zd).invert(),Fn.uInvProjView.value.copy(qr);const je=O.autoClear;return O.autoClear=!0,O.setRenderTarget(gt),O.render(kn,zi),O.setRenderTarget(me),O.autoClear=je,gt.texture}function Tg(){return gt.texture}function Eg(){return gt}function Ag(){return xa}const gu=new I,Qd=new I,$d=new I,Ya=new I,Xo={key:"",val:1};function Rg(O,ie=0){if(!z||!m||!xe.length)return 1;const de=Re==="multi"?20:400,oe=(O.x*de).toFixed(0),me=(O.y*de).toFixed(0),ye=(O.z*de).toFixed(0),Ve=ie+":"+oe+","+me+","+ye;if(Xo.key===Ve)return Xo.val;const je=x.uCenter.value;Qd.copy(x.uStarsPos.value[ie]).add(je),gu.copy(Qd).sub(O);const qe=gu.length();if(qe<.001)return 1;const Xe=Math.max(1,x.uStarCount.value||1)>1?Je?16:24:Je?48:72,Se=qe/Xe,at=x.uWrapTight.value/(2*a),ot=x.uLobeCount.value;let ft=0;for(let Nn=0;Nn<Xe-1;Nn++){$d.copy(O).addScaledVector(gu,(Nn+.5)/Xe).sub(je);let Wn=1;for(let Ri=0;Ri<ot;Ri++){Ya.copy($d).sub(x.uLobeC.value[Ri]).applyMatrix3(x.uLobeM.value[Ri]).multiplyScalar(at);const fi=Math.max(Math.abs(Ya.x),Math.abs(Ya.y),Math.abs(Ya.z));if(fi>.495)continue;const Ja=W([Ya.x,Ya.y,Ya.z]);let Un=1;if(x.uPc23&&x.uPc23.value>.5&&x.uPc23Edge){const Za=x.uPc23Edge.value,Hi=Math.min(1,Math.max(0,(fi-Za)/Math.max(.495-Za,1e-4)));Un=1-Hi*Hi*(3-2*Hi)}Wn*=1-Math.min(1,Ja*x.uLobeW.value[Ri]*Un)}ft+=(1-Wn)*x.uDensScale.value*Se}const Tt=x.uSigmaRgb.value,Vt=(Tt.x+Tt.y+Tt.z)/3,tn=Math.exp(-ft*x.uExtinction.value*Vt*2.45*Math.min(1.15,x.uIntensity.value));return Xo.key=Ve,Xo.val=tn,ie===0&&(xa=tn),tn}let ef=null;function tf(O){if(!O)return null;ef=O,x.uPal0.value.setRGB(...O.p0),x.uPal1.value.setRGB(...O.p1),x.uPal2.value.setRGB(...O.p2),x.uPal3.value.setRGB(...O.p3),x.uPalAccent.value.setRGB(...O.acc),x.uPalDeep.value.setRGB(...O.deep),x.uPalSilver.value.setRGB(...O.silver),x.uAccentAmt.value=O.accentAmt,x.uHueSpread.value=O.hueSpread,x.uGreenCap.value=O.greenCap,x.uFilmPhase.value.set(...O.filmPhase);{let ie=0,de=0,oe=0;const me=(Ve,je)=>{const[qe,$e,Xe]=Ve,Se=Math.max(qe,$e,Xe),Ie=Math.min(qe,$e,Xe);if(Se<=0||Se-Ie<1e-4)return;const at=Se-Ie;let ot=Se===qe?($e-Xe)/at%6:Se===$e?(Xe-qe)/at+2:(qe-$e)/at+4;ot*=Math.PI/3;const ft=je*(at/Se)*Se;ie+=ft*Math.cos(ot),de+=ft*Math.sin(ot),oe+=ft};me(O.p0,1),me(O.p1,1),me(O.p2,1),me(O.acc,Math.min(1,O.accentAmt??.5));const ye=oe>0?1-Math.hypot(ie,de)/oe:0;O.pc26Spread=ye,x.uPc26Gain.value=1-Math.min(1,Math.max(0,(ye-kp)/(Ny-kp)))}return O}function nf(O,ie=U){return tf(Ip(ie,O))}function Pg(){u.removeFromParent(),F.dispose(),G.dispose(),D.dispose(),A.dispose(),v.dispose(),M.dispose(),p.depthTexture?.dispose(),p.dispose(),gt.dispose(),_a.dispose(),di.geometry.dispose(),g?.dispose(),b&&b.isData3DTexture&&b.dispose(),m=!1}return Ft(e.stars||null,U),tf(Ip(U,"oil")),yt(!!e.perfMode),Ge(e.look||"oil"),{root:u,mesh:L,material:A,midGroup:h,nearGroup:d,setQuality:yt,setIntensity:Zn,setLook:Ge,setLookFromSeed:Ai,applyOptics:xt,getLook:()=>te,getOptics:()=>dn,getPalette:()=>ef,starTransmittance:Rg,ensureVolOccMask:wg,getVolOccMask:Tg,getVolOccTarget:Eg,getHullDepthTexture:()=>E?p.texture:null,getVolOccScalar:Ag,getDepthTexture:()=>x.uUseDepth.value>.5?x.uDepth.value:null,ensureDepth:(O,ie,de)=>{fe=!1;const oe=le(O,ie,de);return fe=!0,oe},setPalette:nf,setLayout:Ft,setRenderQuality:O=>{Be=O==="perf"?"perf":"full",P()},getRenderQuality:()=>Be,setTaa:O=>{q=!!O,O&&De(O),Jn=!1,P()},getTaa:()=>jr(),setPerfStable:O=>{Ae=!!O,Jn=!1},getPerfStable:()=>he(),taaStats:Hs,taaUniforms:x,getLayout:()=>({kind:Re,lobes:xe.length,stars:ke.length,boundR:x.uBoundR.value,steps:x.uSteps.value}),dust:Y,starfield:Ne,applyWrapTight:be,update:va,dispose:Pg,bake:Z,get uniforms(){return x}}}const Ga=Math.PI*2,Gy=Math.PI*(3-Math.sqrt(5)),Xt=I;function Ia(i){return typeof i=="string"&&i.startsWith("glyph")}function N0(i){const e=[];for(let t=0;t<i;t++){const n=1-t/Math.max(1,i-1)*2,a=Math.sqrt(Math.max(0,1-n*n)),s=Gy*t;e.push(new Xt(Math.cos(s)*a,n,Math.sin(s)*a).normalize())}return e}function Vy(i){const e=Math.abs(i.x)<.9?new Xt(1,0,0):new Xt(0,1,0);return new Xt().crossVectors(i,e).normalize()}function dr(i,e,{phase:t=0,y:n=0,majEvery:a=3,gap:s=0}={}){const r=[],o=Ga-s,l=t+s/2;for(let c=0;c<=e;c++){const u=l+c/e*o;r.push(new Xt(Math.cos(u)*i,Math.sin(u)*i,n))}return{pts:r,radius:i,n:e,phase:t,y:n,majEvery:a,closed:s<1e-4,weight:"maj"}}function Op(i,e,t,n=3,a=0,s=0){const r=[];for(let o=0;o<t;o++){const l=s+o/t*Ga,c=Math.cos(l),u=Math.sin(l),h=o%n===0,d=h?e:i+(e-i)*.62;r.push({pts:[new Xt(c*i,u*i,a),new Xt(c*d,u*d,a)],weight:h?"maj":"min",maj:h})}return r}function Wy(i,e,t,n,a=6){return N0(i).map((r,o)=>{const l=o%a===0,c=l?n:t;return{pts:[r.clone().multiplyScalar(e),r.clone().multiplyScalar(c)],weight:l?"maj":"min",maj:l}})}function jy(i,e,t,n,a=28){const s=[];for(let r=0;r<t;r++){const o=r/t*Ga,l=[];for(let c=0;c<=a;c++){const u=c/a,h=i*Math.pow(e/i,u),d=o+u*n;l.push(new Xt(Math.cos(d)*h,Math.sin(d)*h,0))}s.push({pts:l,weight:r===0?"maj":"min",maj:r===0})}return s}function qy(i,e,t,n=6){const a=i.clone().normalize(),s=e.clone().normalize(),r=[];for(let o=0;o<=n;o++){const l=o/n,c=Math.max(-1,Math.min(1,a.dot(s))),u=Math.acos(c);let h;if(u<1e-4)h=a.clone();else{const d=Math.sin(u);h=a.clone().multiplyScalar(Math.sin((1-l)*u)/d).addScaledVector(s,Math.sin(l*u)/d)}r.push(h.normalize().multiplyScalar(t))}return r}function Xy(i,e,t=0){let n;n=new iu(e,0);const a=new g0(n,1),s=a.attributes.position.array,r=new Set,o=[];let l=0;const c=e*.95;for(let u=0;u<s.length;u+=6){const h=new Xt(s[u],s[u+1],s[u+2]),d=new Xt(s[u+3],s[u+4],s[u+5]),f=`${h.x.toFixed(3)},${h.y.toFixed(3)},${h.z.toFixed(3)}`,g=`${d.x.toFixed(3)},${d.y.toFixed(3)},${d.z.toFixed(3)}`,b=f<g?f+">"+g:g+">"+f;if(r.has(b))continue;r.add(b);const m=h.distanceTo(d);if(m<1e-4||m>c||h.clone().add(d).multiplyScalar(.5).length()<e*.62)continue;const v=m>e*.55?7:5,M=qy(h,d,e,v);o.push({pts:M,weight:l%3===0?"maj":"sec",maj:l%3===0}),l++}return n.dispose(),a.dispose(),o}function Ky(i,e=12,t=6,n=24){const a=[],s=(r,o)=>new Xt(i*Math.cos(r)*Math.cos(o),i*Math.sin(r),i*Math.cos(r)*Math.sin(o));for(let r=0;r<e;r++){const o=r/e*Ga,l=r%3===0,c=[];for(let u=0;u<=n;u++){const h=u/n*Math.PI-Math.PI/2;c.push(s(h,o))}a.push({pts:c,weight:l?"maj":"min",maj:l})}for(let r=1;r<t;r++){const o=r/t*Math.PI-Math.PI/2,l=r*2===t,c=[],u=n*2;for(let h=0;h<=u;h++){const d=h/u*Ga;c.push(s(o,d))}a.push({pts:c,weight:l?"maj":"min",maj:l,closed:!0})}return a}function Yy(i,e,t=.55){const n=N0(e),a=[];for(let s=0;s<e;s++){if(s%5===0)continue;const r=n[s].clone().multiplyScalar(i),o=Vy(n[s]),l=new Xt().crossVectors(n[s],o).normalize(),c=8,u=t*(.7+.3*(s*17%10)/10),h=[];for(let d=0;d<=c;d++){const f=(d/c-.5)*u;h.push(r.clone().addScaledVector(o,Math.sin(f)*i*.22).addScaledVector(l,(Math.cos(f)-1)*i*.08))}a.push({pts:h,weight:s%7===0?"maj":"min",maj:s%7===0})}return a}function Jy(i,e,{az0:t=0,perf:n=!1}={}){const a=[],s=[],r=new we().makeRotationFromEuler(new ci(.12,t*.15,.06,"YXZ")),o=h=>h.map(d=>d.clone().applyMatrix4(r)),l=h=>({...h,pts:o(h.pts)});if(i==="orrery"){const h=[.88*e,1.02*e,1.16*e,1.3*e];h.forEach((d,f)=>{const g=.55+f*.12,b=dr(d,n?36:52,{phase:Math.PI*.5+t*.2+f*.08,gap:g,majEvery:2});a.push({...b,pts:o(b.pts),weight:f<3?"maj":"sec"})}),Op(.78*e,h[h.length-1],2,1,0,t).forEach(d=>s.push(l({...d,weight:"sec",maj:!1}))),jy(1.08*e,1.22*e,1,.85,n?12:18).forEach(d=>s.push(l({...d,weight:"sec",maj:!1})))}else if(i==="radiate")Wy(n?10:12,.62*e,.88*e,1.08*e,2).forEach(d=>{s.push(l({...d,weight:"maj",maj:!0}))}),[.78,.96,1.12].forEach((d,f)=>{const g=dr(d*e,40,{phase:t+f*.15,gap:.24+f*.08});a.push({...g,pts:o(g.pts),weight:f<2?"maj":"sec"})});else if(i==="geodesic"){const h=[.9*e,1.04*e,1.18*e,1.32*e];h.forEach((d,f)=>{const g=.08+f*.1,b=t*.12+f*.18,m=.55+f*.12,p=dr(d,n?36:52,{phase:Math.PI*.5+t*.15+f*.09,gap:m,majEvery:2});p.pts=p.pts.map(v=>{const M=v.clone(),_=M.y*Math.cos(g)-M.z*Math.sin(g),E=M.y*Math.sin(g)+M.z*Math.cos(g);return M.y=_,M.z=E,M.applyAxisAngle(new Xt(0,0,1),b).applyMatrix4(r)}),a.push({...p,weight:f<3?"maj":"sec"})}),Op(.8*e,h[h.length-1],2,1,0,t).forEach(d=>s.push(l({...d,weight:"sec",maj:!1})));for(let d=0;d<2;d++){const f=(.78+d*.16)*e,g=n?22:30,b=t+d*1.05,m=Math.PI*1.25,p=[];for(let v=0;v<=g;v++){const M=b+v/g*m,_=Math.sin(v/g*Math.PI)*.24*e*(d===0?1:-.9);p.push(new Xt(Math.cos(M)*f,Math.sin(M)*f,_).applyMatrix4(r))}s.push({pts:p,weight:"maj",maj:!0})}}else if(i==="soccer"){Xy("dodeca",.92*e,0).slice(0,n?4:6).forEach((d,f)=>{s.push(l({...d,weight:f%2===0?"maj":"sec",maj:f%2===0}))});for(let d=0;d<3;d++){const f=.24+d*.34,g=dr((.78+d*.14)*e,44,{phase:t+d*.22,gap:.22+d*.1});g.pts=g.pts.map(b=>{const m=b.clone(),p=m.y*Math.cos(f)-m.z*Math.sin(f),v=m.y*Math.sin(f)+m.z*Math.cos(f);return m.y=p,m.z=v,m.applyAxisAngle(new Xt(0,1,0),t+d*.7).applyMatrix4(r)}),a.push({...g,weight:d<2?"maj":"sec"})}}else if(i==="latlong"){Ky(.98*e,n?6:8,4,n?16:24).forEach(h=>s.push(l(h)));for(let h=0;h<2;h++){const d=t+h*(Math.PI/2);s.push(l({pts:[new Xt(Math.cos(d)*.55*e,Math.sin(d)*.55*e,0),new Xt(Math.cos(d)*1.12*e,Math.sin(d)*1.12*e,0)],weight:"maj",maj:!0}))}[.82,1,1.14].forEach((h,d)=>{const f=dr(h*e,40,{phase:t+d*.1,gap:.22+d*.08});a.push({...f,pts:o(f.pts),weight:d<2?"maj":"sec"})})}else Yy(.94*e,n?14:22,.9).forEach(h=>s.push(l({...h,weight:"maj",maj:!0}))),[.84,1.02,1.16].forEach((h,d)=>{const f=dr(h*e,36,{phase:t+d*.2,gap:.3+d*.1});a.push({...f,pts:o(f.pts),weight:d<2?"maj":"sec"})});const c=new Xt(0,1,0).transformDirection(r),u=[];for(let h=0;h<8;h++){const d=t+h/8*Ga,f=new Xt(Math.cos(d)*e,Math.sin(d)*e,0).applyMatrix4(r);u.push({P:f,N:f.clone().normalize(),T:c.clone()})}return{kind:i,F:r,axis:c,rings:a,paths:s,sockets:u,ring:{F:r,axis:c,radius:e,a0:0,a1:Ga,closed:!0,virtual:!0}}}const Bp=["gimbal","crescent","tunnel","spiral","saddle"];function Zy(i,e,{phase:t=0,k:n=.5,n:a=64}={}){const s=(1+Math.sqrt(5))/2,r=1/s,o=new Xt(0,0,1),l=(d,f,g,b=null,m=a)=>Array.from({length:m+1},(p,v)=>{const M=f+v/m*g;return new Xt(Math.cos(M)*d,Math.sin(M)*d,b?b(M,v/m):0)}),c=(d,f,g,b=null)=>l(d,g+f/2,Ga-f,b),u=(d,f,g,b,m=o,p=!1)=>({pts:d,radius:f,weight:g,maj:g==="maj",upMode:b,nrm:m.clone(),stack:p}),h=[];if(i==="gimbal"){const d=1.12*e,f=d*Math.sqrt(r);h.push(u(c(d,.5+.3*n,t),d,"maj","flat",o,!0));const g=new Xt(Math.cos(t+Math.PI/2),Math.sin(t+Math.PI/2),0),b=new en().setFromAxisAngle(g,.95+.35*n);h.push(u(c(f,.85,t+Math.PI).map(m=>m.applyQuaternion(b)),f,"sec","hoop",o.clone().applyQuaternion(b)))}else if(i==="crescent"){const d=1.18*e,f=d*Math.pow(r,.4);h.push(u(c(d,2.1+.4*n,t),d,"maj","flat",o,!0)),h.push(u(l(f,t+Math.PI-1.2,2.4),f,"sec","hoop"))}else if(i==="tunnel"){const d=1*e,f=e*r*r*.8;h.push(u(c(d,.7,t,()=>f),d,"maj","hoop")),h.push(u(c(d*(1-.04*n),.7,t+Math.PI,()=>-f),d,"maj","hoop"))}else if(i==="spiral"){const d=.92*e,f=1.02*e,g=f*Math.sqrt(s),b=Math.PI*(1.25+.4*n),m=48;h.push(u(c(d,.8,t),d,"maj","flat",o,!0));const p=Array.from({length:m+1},(v,M)=>{const _=M/m,E=f*Math.pow(g/f,_),w=t+Math.PI+_*b;return new Xt(Math.cos(w)*E,Math.sin(w)*E,.1*e*Math.sin(_*Math.PI))});h.push(u(p,f,"sec","flat"))}else{const d=1.1*e,f=.18*e;h.push(u(c(d,.55,t,g=>f*Math.sin(2*(g-t)+Math.PI/2)),d,"maj","flat",o,!0))}return{form:i,members:h}}const rh=new WeakMap;class Qy extends Xa{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,a){const s=new Co(this.manager);s.setPath(this.path),s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,r=>{this.parse(r,t,a)},n,a)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,qt,n).catch(n)}decodeDracoFile(e,t,n,a,s=Sn,r=()=>{}){const o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:a||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:s};return this.decodeGeometry(e,o).then(t).catch(r)}decodeGeometry(e,t){const n=JSON.stringify(t);if(rh.has(e)){const l=rh.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let a;const s=this.workerNextTaskID++,r=e.byteLength,o=this._getWorker(s,r).then(l=>(a=l,new Promise((c,u)=>{a._callbacks[s]={resolve:c,reject:u},a.postMessage({type:"decode",id:s,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return o.catch(()=>!0).then(()=>{a&&s&&this._releaseTask(a,s)}),rh.set(e,{key:n,promise:o}),o}_createGeometry(e){const t=new It;e.index&&t.setIndex(new Dt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){const a=e.attributes[n],s=a.name,r=a.array,o=a.itemSize,l=new Dt(r,o);s==="color"&&(this._assignVertexColorSpace(l,a.vertexColorSpace),l.normalized=!(r instanceof Float32Array)),t.setAttribute(s,l)}return t}_assignVertexColorSpace(e,t){if(t!==qt)return;const n=new Ue;for(let a=0,s=e.count;a<s;a++)n.fromBufferAttribute(e,a),pt.toWorkingColorSpace(n,qt),e.setXYZ(a,n.r,n.g,n.b)}_loadLibrary(e,t){const n=new Co(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((a,s)=>{n.load(e,a,void 0,s)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{const a=n[0];e||(this.decoderConfig.wasmBinary=n[1]);const s=$y.toString(),r=["/* draco decoder */",a,"","/* worker */",s.substring(s.indexOf("{")+1,s.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([r]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const a=new Worker(this.workerSourceURL);a._callbacks={},a._taskCosts={},a._taskLoad=0,a.postMessage({type:"init",decoderConfig:this.decoderConfig}),a.onmessage=function(s){const r=s.data;switch(r.type){case"decode":a._callbacks[r.id].resolve(r);break;case"error":a._callbacks[r.id].reject(r);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+r.type+'"')}},this.workerPool.push(a)}else this.workerPool.sort(function(a,s){return a._taskLoad>s._taskLoad?-1:1});const n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function $y(){let i,e;onmessage=function(r){const o=r.data;switch(o.type){case"init":i=o.decoderConfig,e=new Promise(function(u){i.onModuleLoaded=function(h){u({draco:h})},DracoDecoderModule(i)});break;case"decode":const l=o.buffer,c=o.taskConfig;e.then(u=>{const h=u.draco,d=new h.Decoder;try{const f=t(h,d,new Int8Array(l),c),g=f.attributes.map(b=>b.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{h.destroy(d)}});break}};function t(r,o,l,c){const u=c.attributeIDs,h=c.attributeTypes;let d,f;const g=o.GetEncodedGeometryType(l);if(g===r.TRIANGULAR_MESH)d=new r.Mesh,f=o.DecodeArrayToMesh(l,l.byteLength,d);else if(g===r.POINT_CLOUD)d=new r.PointCloud,f=o.DecodeArrayToPointCloud(l,l.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());const b={index:null,attributes:[]};for(const m in u){const p=self[h[m]];let v,M;if(c.useUniqueIDs)M=u[m],v=o.GetAttributeByUniqueId(d,M);else{if(M=o.GetAttributeId(d,r[u[m]]),M===-1)continue;v=o.GetAttribute(d,M)}const _=a(r,o,d,m,p,v);m==="color"&&(_.vertexColorSpace=c.vertexColorSpace),b.attributes.push(_)}return g===r.TRIANGULAR_MESH&&(b.index=n(r,o,d)),r.destroy(d),b}function n(r,o,l){const u=l.num_faces()*3,h=u*4,d=r._malloc(h);o.GetTrianglesUInt32Array(l,h,d);const f=new Uint32Array(r.HEAPF32.buffer,d,u).slice();return r._free(d),{array:f,itemSize:1}}function a(r,o,l,c,u,h){const d=h.num_components(),g=l.num_points()*d,b=g*u.BYTES_PER_ELEMENT,m=s(r,u),p=r._malloc(b);o.GetAttributeDataArrayForAllPoints(l,h,m,b,p);const v=new u(r.HEAPF32.buffer,p,g).slice();return r._free(p),{name:c,array:v,itemSize:d}}function s(r,o){switch(o){case Float32Array:return r.DT_FLOAT32;case Int8Array:return r.DT_INT8;case Int16Array:return r.DT_INT16;case Int32Array:return r.DT_INT32;case Uint8Array:return r.DT_UINT8;case Uint16Array:return r.DT_UINT16;case Uint32Array:return r.DT_UINT32}}}var eS=function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var a=WebAssembly.validate(t)?e:i,s,r=WebAssembly.instantiate(o(a),{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),M=0;M<p.length;++M){var _=p.charCodeAt(M);v[M]=_>96?_-97:_>64?_-39:_+4}for(var E=0,M=0;M<p.length;++M)v[E++]=v[M]<60?n[v[M]]:(v[M]-60)*64+v[++M];return v.buffer.slice(0,E)}function l(p,v,M,_,E,w){var T=s.exports.sbrk,S=M+3&-4,y=T(S*_),x=T(E.length),A=new Uint8Array(s.exports.memory.buffer);A.set(E,x);var D=p(y,M,_,x,E.length);if(D==0&&w&&w(y,S,_),v.set(A.subarray(y,y+M*_)),T(y-T(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function f(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(M){var _=M.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function g(p){for(var v="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(a))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+l.toString()+m.toString(),M=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(M),E=0;E<p;++E)h[E]=f(_);URL.revokeObjectURL(_)}function b(p,v,M,_,E){for(var w=h[0],T=1;T<h.length;++T)h[T].pending<w.pending&&(w=h[T]);return new Promise(function(S,y){var x=new Uint8Array(M),A=d++;w.pending+=p,w.requests[A]={resolve:S,reject:y},w.object.postMessage({id:A,count:p,size:v,source:x,mode:_,filter:E},[x.buffer])})}function m(p){r.then(function(){var v=p.data;try{var M=new Uint8Array(v.count*v.size);l(s.exports[v.mode],M,v.count,v.size,v.source,s.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:M},[M.buffer])}catch(_){self.postMessage({id:v.id,count:v.count,action:"reject",value:_})}})}return{ready:r,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,v,M,_,E){l(s.exports.meshopt_decodeVertexBuffer,p,v,M,_,s.exports[c[E]])},decodeIndexBuffer:function(p,v,M,_){l(s.exports.meshopt_decodeIndexBuffer,p,v,M,_)},decodeIndexSequence:function(p,v,M,_){l(s.exports.meshopt_decodeIndexSequence,p,v,M,_)},decodeGltfBuffer:function(p,v,M,_,E,w){l(s.exports[u[E]],p,v,M,_,s.exports[c[w]])},decodeGltfBufferAsync:function(p,v,M,_,E){return h.length>0?b(p,v,M,u[_],c[E]):r.then(function(){var w=new Uint8Array(p*v);return l(s.exports[u[_]],w,p,v,M,s.exports[c[E]]),w})}}}();let Dl=null;function lu(){if(Dl)return Dl;const i=new Qy;return i.setDecoderPath(typeof globalThis<"u"&&globalThis.__dracoPath||"/draco/"),Dl=new D0().setDRACOLoader(i).setMeshoptDecoder(eS),Dl}const tS=!1,pe=(1+Math.sqrt(5))/2,ve=Math.PI*2,Nd=Math.PI*(3-Math.sqrt(5)),ae=I;function _i(i){let e=i>>>0||1;return function(){e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function ai(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}const C=(i,e,t)=>e+(t-e)*i(),Lr=(i,e)=>i[Math.floor(e()*i.length)],ji=(i,e,t)=>Math.min(t,Math.max(e,i));function Jt(i,e=.12,t=.06){const n=Math.min(i,1-i)/e;if(n>=1)return 1;const a=n*n*(3-2*n);return t+(1-t)*Math.sqrt(a)}function Go(i,e=.12){return e+(1-e)*Math.pow(1-i,.85)}function Vo(i){const e=Math.abs(i.y)>.92?new ae(1,0,0):new ae(0,1,0),t=new ae().crossVectors(e,i).normalize(),n=new ae().crossVectors(t,i).normalize();return{t1:t,t2:n}}function wn(i,e,t=0){return new we().makeRotationFromEuler(new ci(i,e,t,"YXZ"))}function Yi(i){const e=Math.abs(i.x)<.6?new ae(1,0,0):Math.abs(i.y)<.6?new ae(0,1,0):new ae(0,0,1);return e.sub(i.clone().multiplyScalar(e.dot(i))).normalize()}function cu(i){if(!i.length)return new It;let e=0;for(const o of i)e+=o.attributes.position.count;const t=new Float32Array(e*3),n=new Float32Array(e*3),a=[];let s=0;for(const o of i){const l=o.attributes.position,c=o.attributes.normal;if(t.set(l.array.subarray(0,l.count*3),s*3),c&&n.set(c.array.subarray(0,l.count*3),s*3),o.index){const u=o.index.array;for(let h=0;h<u.length;h++)a.push(u[h]+s)}else for(let u=0;u<l.count;u++)a.push(s+u);s+=l.count}const r=new It;return r.setAttribute("position",new Dt(t,3)),r.setAttribute("normal",new Dt(n,3)),r.setIndex(a),r}function nS(i){return i?i.perf&&i.multi?.12:i.perf?.18:i.multi?.16:.28:.28}function As(i,e,t=8){return Math.max(t,Math.round(e*nS(i)))}function iS(i){if(!i.length)return new It;let e=cu(i);try{e=IM(e,1e-4)}catch{}return e.attributes.normal||e.computeVertexNormals(),e}function aS(i,{closed:e=!1,segs:t=56,sides:n=10,section:a=()=>[.1,.1],power:s=2,roll:r=null,up:o=null,caps:l=!0,profile:c=null}={}){const u=new Ed(i,e,"centripetal"),h=e?t:t+1,d=o?null:u.computeFrenetFrames(t,e),f=!e&&l,g=c?c.flatMap((x,A)=>[x,c[(A+1)%c.length]]):null;g&&(n=g.length);const b=g?c.length:0,m=h*n+(f?g?2*(b+1):2:0),p=new Float32Array(m*3),v=new ae,M=new ae,_=new ae,E=new ae,w=new ae,T=2/s;for(let x=0;x<h;x++){const A=x/t;u.getPointAt(A,v),o?(u.getTangentAt(A,M),w.copy(typeof o=="function"?o(A,v):o),E.crossVectors(M,w),E.lengthSq()<1e-10&&E.copy(Yi(M)),E.normalize(),_.crossVectors(E,M).normalize()):(_.copy(d.normals[x]),E.copy(d.binormals[x]));const[D,L]=a(A),U=r?r(A):0;for(let H=0;H<n;H++){let k,z;if(g)k=D*g[H][0],z=L*g[H][1];else{const j=H/n*ve+U,B=Math.cos(j),V=Math.sin(j);k=D*Math.sign(B)*Math.pow(Math.abs(B),T),z=L*Math.sign(V)*Math.pow(Math.abs(V),T)}const F=(x*n+H)*3;p[F]=v.x+_.x*k+E.x*z,p[F+1]=v.y+_.y*k+E.y*z,p[F+2]=v.z+_.z*k+E.z*z}}const S=[];for(let x=0;x<t;x++){const A=e?(x+1)%h:x+1;for(let D=0;D<n;D+=g?2:1){const L=(D+1)%n,U=x*n+D,H=A*n+D,k=A*n+L,z=x*n+L;S.push(U,z,H,H,z,k)}}if(f&&g){let x=h*n;for(const[A,D,L]of[[0,0,!0],[(h-1)*n,1,!1]]){u.getPointAt(D,v),p.set([v.x,v.y,v.z],x*3);for(let U=0;U<b;U++){const H=(A+2*U)*3;p[(x+1+U)*3]=p[H],p[(x+1+U)*3+1]=p[H+1],p[(x+1+U)*3+2]=p[H+2]}for(let U=0;U<b;U++){const H=x+1+U,k=x+1+(U+1)%b;L?S.push(x,k,H):S.push(x,H,k)}x+=b+1}}else if(f){const x=h*n,A=x+1;u.getPointAt(0,v),p.set([v.x,v.y,v.z],x*3),u.getPointAt(1,v),p.set([v.x,v.y,v.z],A*3);const D=(h-1)*n;for(let L=0;L<n;L++){const U=(L+1)%n;S.push(x,U,L),S.push(A,D+L,D+U)}}const y=new It;return y.setAttribute("position",new Dt(p,3)),y.setIndex(S),y.computeVertexNormals(),y}function lo({c:i=.28,gx:e=[],gy:t=[],w:n=.14,g:a=.3}={}){const s=[],r=1-i;s.push([1,-r]);for(const o of[...e].sort((l,c)=>l-c))s.push([1,o-n],[1-a,o-n],[1-a,o+n],[1,o+n]);s.push([1,r],[r,1]);for(const o of[...t].sort((l,c)=>c-l))s.push([o+n,1],[o+n,1-a],[o-n,1-a],[o-n,1]);s.push([-r,1],[-1,r]);for(const o of[...e].sort((l,c)=>c-l))s.push([-1,o+n],[-1+a,o+n],[-1+a,o-n],[-1,o-n]);s.push([-1,-r],[-r,-1]);for(const o of[...t].sort((l,c)=>l-c))s.push([o-n,-1],[o-n,-1+a],[o+n,-1+a],[o+n,-1]);return s.push([r,-1]),s}const Rs={oct:lo({c:.32}),band:lo({c:.22,gy:[0],w:.16,g:.32}),deck:lo({c:.35,gx:[-.42,.42],w:.09,g:.28}),blade:lo({c:.45,gx:[0],w:.1,g:.3}),mast:lo({c:.3,gy:[0],w:.12,g:.25})},co=(i,e)=>Math.sign(i)*Math.pow(Math.abs(i),2/e),Fs={ribbon:{prof:i=>{const e=Math.cos(i),t=Math.sin(i),n=1+.07*t+.03*Math.sin(2*i),a=1+.12*Math.pow(Math.max(0,Math.abs(Math.sin(i*2))-.55),1.5);return[co(e,3.1)*n*a,co(t,2.9)*(1+.04*Math.abs(e))]},pinch:.06,sides:12,edge:"flat"},deck:{prof:i=>{const e=Math.cos(i),t=Math.sin(i),n=e>0?co(e,2.6)*(1+.06*t):-.48*co(-e,3.4),a=1+.14*Math.pow(Math.max(0,Math.sin(i*2)),2.2);return[n,co(t,3)*a]},pinch:.05,sides:12,edge:"flat"},blade:{prof:i=>{const e=Math.cos(i),t=Math.sin(i),n=1+.22*t+.05*Math.sin(3*i);return[e*Math.pow(Math.abs(e),.55)*n,t*(1+.03*Math.abs(e))]},pinch:.07,sides:10,edge:"sharp"},round:{prof:i=>[Math.cos(i),Math.sin(i)],pinch:0,sides:8,edge:"flat"}},U0={band:"ribbon",deck:"deck",blade:"blade",oct:"round",mast:"ribbon"};function sS(i,{segs:e=64,sides:t=12,section:n,prof:a,caps:s=!0,swap:r=!1}){const o=Array.from({length:t},(g,b)=>{const m=b/t*ve,[p,v]=a(r?-m:m);return r?[v,p]:[p,v]}),l=e+1,c=new Float32Array((l*t+(s?2:0))*3);let u=null,h=null;for(let g=0;g<l;g++){const b=g/e,m=i.frameAt(b);g===0&&(u=m.P),g===e&&(h=m.P);const[p,v]=n(b);for(let M=0;M<t;M++){const _=p*o[M][0],E=v*o[M][1],w=(g*t+M)*3;c[w]=m.P.x+m.U.x*_+m.B.x*E,c[w+1]=m.P.y+m.U.y*_+m.B.y*E,c[w+2]=m.P.z+m.U.z*_+m.B.z*E}}const d=[];for(let g=0;g<e;g++)for(let b=0;b<t;b++){const m=(b+1)%t,p=g*t+b,v=(g+1)*t+b,M=(g+1)*t+m,_=g*t+m;d.push(p,_,v,v,_,M)}if(s){const g=l*t,b=g+1;c.set([u.x,u.y,u.z],g*3),c.set([h.x,h.y,h.z],b*3);const m=(l-1)*t;for(let p=0;p<t;p++){const v=(p+1)%t;d.push(g,v,p),d.push(b,m+p,m+v)}}const f=new It;return f.setAttribute("position",new Dt(c,3)),f.setIndex(d),f.computeVertexNormals(),f}function rS(i,e){if(i==="sharp"){const n=ji(e/.2,0,1);return .16+.84*Math.pow(n*n*(3-2*n),.6)}return i==="roll"?1+.75*Math.exp(-((e/.045)**2)):.82+.18*ji(e/.12,0,1)}function uu(i,{segU:e=32,segV:t=16,closedV:n=!1,thick:a,edges:s={u0:!1,u1:!0,v0:!0,v1:!0},edge:r="flat"}){const o=e+1,l=n?t:t+1,c=o*l,u=new Array(c);for(let S=0;S<o;S++)for(let y=0;y<l;y++)u[S*l+y]=i(S/e,y/t);const h=new Float32Array(c*2*3),d=new ae,f=new ae,g=new ae,b=new ae(0,1,0);for(let S=0;S<o;S++)for(let y=0;y<l;y++){const x=S*l+y,A=Math.max(0,S-1),D=Math.min(o-1,S+1),L=n?(y-1+l)%l:Math.max(0,y-1),U=n?(y+1)%l:Math.min(l-1,y+1);d.subVectors(u[D*l+y],u[A*l+y]),f.subVectors(u[S*l+U],u[S*l+L]),g.crossVectors(d,f),g.lengthSq()<1e-14?g.copy(b):(g.normalize(),b.copy(g));const H=S/e,k=y/t;let z=.5;s.u0&&(z=Math.min(z,H)),s.u1&&(z=Math.min(z,1-H)),n||(s.v0&&(z=Math.min(z,k)),s.v1&&(z=Math.min(z,1-k)));const F=.5*Math.max(.001,a(H,k)*rS(r,z)),j=u[x];h.set([j.x+g.x*F,j.y+g.y*F,j.z+g.z*F],x*3),h.set([j.x-g.x*F,j.y-g.y*F,j.z-g.z*F],(c+x)*3)}const m=(S,y)=>S*l+y,p=n?l:l-1,v=[],M=[];for(let S=0;S<e;S++)for(let y=0;y<p;y++){const x=(y+1)%l;v.push(m(S,y),m(S+1,y),m(S,x),m(S+1,y),m(S+1,x),m(S,x)),M.push(c+m(S,y),c+m(S,x),c+m(S+1,y),c+m(S+1,y),c+m(S,x),c+m(S+1,x))}const _=[yr(h.slice(),v,null),yr(h.slice(),M,null)],E=(S,y)=>{const x=[];for(let L=0;L<S.length-1;L++){const U=S[L],H=S[L+1];x.push(U,H,U+c,H,H+c,U+c)}const A=Math.floor(S.length/2),D=u[S[A]].clone().sub(u[y[A]]);_.push(yr(h.slice(),x,()=>D))},w=S=>{const y=[];for(let x=0;x<l;x++)y.push(m(S,x));return n&&y.push(m(S,0)),y},T=S=>{const y=[];for(let x=0;x<o;x++)y.push(m(x,S));return y};return E(w(0),w(1)),E(w(e),w(e-1)),n||(E(T(0),T(1)),E(T(l-1),T(l-2))),_}function Gn(i,e,t=[2,3,5]){const n=t.map((a,s)=>({k:a,a:e*(s?C(i,.3,.65)/(s+.5):1),p:i()*ve}));return a=>{let s=0;for(const r of n)s+=r.a*Math.sin(r.k*a+r.p);return s}}function hn(i,e){const t=Gn(i,e,[1,2,3]);return n=>1+t(n*ve*.83)}function Va(i,e){const t=C(i,.9,1.7),n=i()*ve,a=i()*ve;return s=>e*(Math.sin(ve*t*s+n)+.35*Math.sin(ve*2.6*t*s+a))}function jt(i,e=.2,t=.04){const n=Math.min(i,1-i);return Jt(i,e,t)*(1+.12*Math.exp(-(((n-e*1.25)/(e*.55))**2)))}const Wa=(i,e,t)=>{const n=ji((t-i)/(e-i),0,1);return n*n*(3-2*n)};function oS(i){const e=[],t=i==="blade"?1.05:i==="deck"?.72:.78;let n=0;for(let s=0;s<=24;s++){const r=s/24,o=Math.max(.001,Math.pow(Math.sin(Math.PI*r),t)*(1+.22*(.5-r)));n=Math.max(n,o),e.push(new _e(o,r-.5))}const a=new tu(e,20);return a.rotateZ(-Math.PI/2),a.scale(1,1/n,1/n),a.deleteAttribute("uv"),a.computeVertexNormals(),a}function O0(i){let e="A",t="AB";for(;t.length<i;){const n=t;t=t+e,e=n}return t.slice(0,i).split("")}function Lo(i,e,t,{bow:n=null,segs:a=14,endScale:s=.7}={}){const r=i.clone().add(e).multiplyScalar(.5);n&&r.add(n);const o=[];for(let u=0;u<=8;u++){const h=u/8;o.push(i.clone().multiplyScalar((1-h)*(1-h)).addScaledVector(r,2*(1-h)*h).addScaledVector(e,h*h))}const l=e.clone().sub(i).normalize(),c=Yi(l);return ga({perf:!1},Dr(o,()=>c),{profile:"oct",modules:1,segs:a,section:u=>{const h=t*(s+(1.25-s)*Math.pow(Math.abs(2*u-1),3));return[h,h*1.15]}}).geos[0]}function yr(i,e,t){const n=Math.floor(e.length/6)*3;if(t&&e.length>=3){const s=u=>new ae(i[e[u]*3],i[e[u]*3+1],i[e[u]*3+2]),r=s(n),o=s(n+1),l=s(n+2);if(o.clone().sub(r).cross(l.clone().sub(r)).dot(t(r.add(o).add(l).multiplyScalar(1/3)))<0)for(let u=0;u<e.length;u+=3){const h=e[u+1];e[u+1]=e[u+2],e[u+2]=h}}const a=new It;return a.setAttribute("position",new Dt(i,3)),a.setIndex(e),a.computeVertexNormals(),a}const lS=i=>i>0;function ma({R:i,c:e,outline:t,s0:n=0,s1:a=1,psi0:s=0,psiSpan:r=ve,lift:o,thick:l,segS:c=12,segP:u=48}){const h=r>=ve-1e-6,{t1:d,t2:f}=Vo(e),g=h?u:u+1,b=c+1,m=b*g,p=new Float32Array(m*2*3);for(let D=0;D<b;D++){const L=D/c,U=n+(a-n)*L;for(let H=0;H<g;H++){const k=H/u,z=s+r*k,F=U*t(z),j=e.clone().multiplyScalar(Math.cos(F)).addScaledVector(d,Math.cos(z)*Math.sin(F)).addScaledVector(f,Math.sin(z)*Math.sin(F)),B=i*(1+o(U,z,k)),V=l(U,k),Q=D*g+H;p.set([j.x*B,j.y*B,j.z*B],Q*3),p.set([j.x*(B-V),j.y*(B-V),j.z*(B-V)],(m+Q)*3)}}const v=(D,L)=>D*g+L,M=(D,L)=>m+D*g+L,_=h?g:g-1,E=[],w=[];for(let D=0;D<c;D++)for(let L=0;L<_;L++){const U=(L+1)%g;E.push(v(D,L),v(D+1,L),v(D,U),v(D+1,L),v(D+1,U),v(D,U)),w.push(M(D,L),M(D,U),M(D+1,L),M(D+1,L),M(D,U),M(D+1,U))}const T=D=>D.clone().normalize(),S=[yr(p.slice(),E,T),yr(p.slice(),w,D=>T(D).negate())];function y(D,L){const U=[];for(let j=0;j<D.length-1;j++){const B=D[j],V=D[j+1];U.push(B,V,B+m,V,V+m,B+m)}const H=Math.floor(D.length/2),k=new ae().fromArray(p,D[H]*3),z=new ae().fromArray(p,L[H]*3),F=k.clone().sub(z);S.push(yr(p.slice(),U,()=>F))}const x=D=>{const L=[];for(let U=0;U<g;U++)L.push(v(D,U));return h&&L.push(v(D,0)),L},A=D=>{const L=[];for(let U=0;U<b;U++)L.push(v(U,D));return L};return y(x(c),x(c-1)),lS(n)&&y(x(0),x(1)),h||(y(A(0),A(1)),y(A(g-1),A(g-2))),S}const cS="/kitbash/modules.glb?v=f527be1968",La={modules:new Map,status:"idle"},Ch=new Set;function uS(){La.status!=="idle"||typeof window>"u"||(La.status="loading",lu().load(cS,i=>{i.scene.updateMatrixWorld(!0),i.scene.traverse(e=>{if(!e.isMesh||!e.userData||!e.userData.L)return;const t=e.geometry.clone();t.applyMatrix4(e.matrixWorld),La.modules.set(e.name,{geo:t,L:e.userData.L,a:e.userData.a,b:e.userData.b})}),La.status=La.modules.size?"ready":"failed";for(const e of Ch)e()},void 0,i=>{La.status="failed",console.warn("[kitbash] Blender modules unavailable → procedural loft fallback",i?.message||i)}))}const Bl=i=>La.status==="ready"&&La.modules.get(i)||null,ze={on:!1,status:"idle",units:new Map,lazy:new Map,lazyLoading:new Map,base:null,promise:null,perfBudget:12e4,fullBudget:5e5,stats:null},B0=()=>({tiles:0,tris:0,paths:0,lo:0,loft:0,majLo:0,foldRisk:0,minFold:1/0});ze.stats=B0();function hS(i,e=null){return Number.isFinite(i)&&i>0&&(ze.perfBudget=i),Number.isFinite(e)&&e>0&&(ze.fullBudget=e),ze.perfBudget}const z0="/kitbash/segments/";function dS(i,{preferLo:e=!1,cheap:t=!1}={}){return ze.on=ze.status==="ready",ze.preferLo=!!e,ze.forceCheap=!!t,ze.on}function fS(){return{on:ze.on,status:ze.status,perfBudget:ze.perfBudget,units:[...ze.units.keys()],lazy:[...ze.lazy.keys()].filter(i=>!ze.units.has(i)),stats:{...ze.stats}}}function pS(i=z0){return ze.promise||(ze.status="loading",ze.promise=(async()=>{try{const e=await fetch(i+"manifest.json",{cache:"no-cache"});if(!e.ok)throw new Error("manifest "+e.status);const t=await e.json(),n=lu();ze.base=i;const a=Object.entries(t.units||{}).filter(([s,r])=>mS.test(s)?(ze.lazy.set(s,r),!1):!0);await Promise.all(a.map(([s,r])=>H0(n,i,s,r))),ze.status=ze.units.size?"ready":"failed"}catch(e){ze.status="failed",console.warn("[glyphseg] segments unavailable → loft fallback",e?.message||e)}return ze.status})()),ze.promise}const mS=/^straight_blade(_|$)/;function H0(i,e,t,n){return new Promise(a=>{i.load(n.glb.startsWith("/")?n.glb:e+n.glb,s=>{s.scene.updateMatrixWorld(!0);const r=[];if(s.scene.traverse(o=>{if(o.isMesh){const l=o.geometry.clone();l.applyMatrix4(o.matrixWorld),r.push(l)}}),r.length){const o=r.length===1?r[0]:cu(r);o.attributes.normal||o.computeVertexNormals(),o.index||o.setIndex([...Array(o.attributes.position.count).keys()]),o.computeBoundingBox();const l=o.boundingBox;ze.units.set(t,{geo:o,L:n.L??l.max.x,a:n.a??l.max.y,b:n.b??l.max.z})}a()},void 0,s=>{console.warn("[glyphseg] unit failed",t,s?.message||s),a()})})}function gS(i){const e=(Array.isArray(i)?i:[i]).flatMap(n=>n.startsWith("straight_")?[n]:[...ze.lazy.keys()].filter(a=>a==="straight_"+n||a.startsWith("straight_"+n+"_"))),t=lu();return Promise.all(e.map(n=>{const a=ze.lazy.get(n);return!a||ze.units.has(n)?Promise.resolve():(ze.lazyLoading.has(n)||ze.lazyLoading.set(n,H0(t,ze.base||z0,n,a)),ze.lazyLoading.get(n))}))}function bS(i,e,t){if(!ze.on)return null;const n=ze.units,a="straight_"+i,s=[a];for(const r of s){const o=t&&n.get(r+"_perf")||n.get(r);if(o)return o}return ze.lazy.has(a)&&gS(i),null}function vS(i,e,{profile:t="band",modules:n=8,section:a,segs:s=160,pinch:r=null,weight:o="maj"}){const l=!!(i?.perf||i?.multi||ze.forceCheap);let c=bS(t,"A",l);if(!c)return null;const u="straight_"+t+"_B";let h=l&&ze.units.get(u+"_perf")||ze.units.get(u)||null;ze.preferLo&&(c=ze.units.get("straight_"+t+"_lo")||c,h=h&&(ze.units.get(u+"_lo")||h));const d=O0(n),f=d.map(J=>J==="A"?1:1/(pe*pe)),g=f.reduce((J,$)=>J+$,0),b=Fs[U0[t]||"ribbon"],m=[0];let p=0;for(const J of f)p+=J,m.push(p/g);const v=d.map((J,$)=>({s0:m[$],s1:m[$+1],kind:J})),M=Math.min(...v.map(J=>J.s1-J.s0)),_=Math.max(.012,M*.3),E=n>1?r??b.pinch:0,w=J=>{let $=0;for(const ne of v)ne.kind==="B"&&($=Math.max($,Wa(ne.s0-_,ne.s0+_,J)*(1-Wa(ne.s1-_,ne.s1+_,J))));return $},T=J=>{let $=0;for(let ne=1;ne<m.length-1;ne++)$+=Math.exp(-(((J-m[ne])/_)**2));return 1-E*Math.min(1,$)},S=J=>{const[$,ne]=a(J,"A");let ce=$,Me=ne;const Ne=d.includes("B")?w(J):0;if(Ne>0){const[st,W]=a(J,"B");ce=$+(st-$)*Ne,Me=ne+(W-ne)*Ne}const Oe=T(J);return[Math.max(.001,ce*Oe),Math.max(.001,Me*Oe)]},y=Math.max(1,As(i,s,i?.multi?10:12)*(l?1:2));let x=0;const A=32;for(let J=0;J<A;J++)x+=S((J+.5)/A)[0];x/=A;const D=e.length,L=(J,$)=>{const ne=J.L/J.a*x,ce=[];if($){const Me=$.L/$.a*x;let Ne=Math.max(0,Math.round((D-ne)/Math.max(ne+Me,1e-4)));2*Ne+1>y&&(Ne=Math.max(0,Math.floor((y-1)/2)));for(let Oe=0;Oe<Ne;Oe++)ce.push([J,ne],[$,Me]);ce.push([J,ne])}else{const Me=Math.min(y,Math.max(1,Math.round(D/Math.max(ne,1e-4))));for(let Ne=0;Ne<Me;Ne++)ce.push([J,ne])}return ce},U=J=>(J.geo.index?J.geo.index.count:J.geo.attributes.position.count)/3,H=J=>J.reduce(($,ne)=>$+U(ne[0]),0);let k=L(c,h);const z=l?ze.perfBudget:ze.fullBudget,F=o!=="maj";if(ze.stats.tris+H(k)>(F?.75:1)*z){const J=ze.units,$=J.get("straight_"+t+"_lo"),ne=J.get(u+"_lo")||null,ce=$?L($,h?ne:null):null,Me=ce&&H(ce)<H(k)?ce:k;if(F&&ze.stats.tris+H(Me)>z)return ze.stats.loft++,null;Me===ce&&(k=ce,ze.stats.lo++,F||ze.stats.majLo++)}const j=k.reduce((J,$)=>J+$[1],0),B=[];let V=0;for(let J=0;J<k.length;J++){const[$,ne]=k[J],ce=V,Me=J===k.length-1?1:V+ne/j;V=Me;const Ne=D*(Me-ce),Oe=new Map,st=new Map,W=4096,Yt=et=>{const We=Math.round(et*W);let ht=Oe.get(We);return ht||(ht={...e.frameAt(ce+(Me-ce)*We/W),len:Ne},Oe.set(We,ht)),ht},rt=et=>{const We=Math.round(et*W);let ht=st.get(We);return ht||(ht=S(ce+(Me-ce)*We/W),st.set(We,ht)),ht};B.push(G0($,Yt,rt))}const Q=J=>{if(!J._bul){J.geo.computeBoundingBox();const $=J.geo.boundingBox;J._bul=[Math.max(-$.min.y,$.max.y)/J.a,Math.max(-$.min.z,$.max.z)/J.b]}return J._bul},se=Math.max(...k.map(J=>Q(J[0])[0])),G=Math.max(...k.map(J=>Q(J[0])[1]));{let $=e.frameAt(0),ne=1/0;for(let ce=1;ce<=48;ce++){const Me=e.frameAt(ce/48),Ne=Me.T.clone().sub($.T),Oe=Ne.length();if(Oe>1e-5){const st=D/48/Oe,W=Ne.normalize(),[Yt,rt]=S((ce-.5)/48),et=se*Yt*Math.abs(Me.U.dot(W))+G*rt*Math.abs(Me.B.dot(W));ne=Math.min(ne,st/Math.max(et,1e-6))}$=Me}ze.stats.minFold=Math.min(ze.stats.minFold,ne),ne<1&&ze.stats.foldRisk++}const Y=B.length===1?B[0]:cu(B);return ze.stats.tiles+=k.length,ze.stats["tiles_"+t]=(ze.stats["tiles_"+t]||0)+k.length,ze.stats.tris+=(Y.index?Y.index.count:Y.attributes.position.count)/3,ze.stats.paths++,{geos:[Y],spans:v,tiled:!0}}function G0(i,e,t){const n=i.geo.attributes.position,a=i.geo.attributes.normal,s=new Float32Array(n.count*3),r=new Float32Array(n.count*3),o=new ae,l=new ae;for(let u=0;u<n.count;u++){const h=ji(n.getX(u)/i.L,0,1),d=n.getY(u)/i.a,f=n.getZ(u)/i.b,g=e(h),[b,m]=t(h);o.copy(g.P).addScaledVector(g.U,d*b).addScaledVector(g.B,f*m),s[u*3]=o.x,s[u*3+1]=o.y,s[u*3+2]=o.z,l.set(0,0,0).addScaledVector(g.T,a.getX(u)*i.L/Math.max(g.len,1e-4)).addScaledVector(g.U,a.getY(u)*i.a/Math.max(b,1e-4)).addScaledVector(g.B,a.getZ(u)*i.b/Math.max(m,1e-4)).normalize(),r[u*3]=l.x,r[u*3+1]=l.y,r[u*3+2]=l.z}const c=new It;return c.setAttribute("position",new Dt(s,3)),c.setAttribute("normal",new Dt(r,3)),i.geo.index&&c.setIndex(i.geo.index.clone()),c}const oh=new Map;function V0(i,e){const t=i+":"+e;if(!oh.has(t)){const n=aS([new ae(0,0,0),new ae(.5,0,0),new ae(1,0,0)],{segs:e,up:new ae(0,1,0),profile:Rs[i],section:()=>[1,1]});oh.set(t,{geo:n,L:1,a:1,b:1})}return oh.get(t)}function xS(i,e,t){const n=Math.cos(t),a=Math.sin(t),s=i.clone().multiplyScalar(n).addScaledVector(e,a),r=e.clone().multiplyScalar(n).addScaledVector(i,-a);return[s,r]}function Ud({F:i,radius:e,a0:t,a1:n,y:a=null,r:s=null,roll:r=null}){const o=new ae(0,1,0).transformDirection(i),l=u=>{const h=e*(s?s(u):1);return new ae(Math.cos(u)*h,a?a(u):0,Math.sin(u)*h)};let c=0;for(let u=0;u<64;u++)c+=l(t+(n-t)*u/64).distanceTo(l(t+(n-t)*(u+1)/64));return{length:c,theta:u=>t+(n-t)*u,frameAt(u){const h=t+(n-t)*u,d=l(h).applyMatrix4(i),f=l(h+.001).sub(l(h-.001)).transformDirection(i);let g=new ae().crossVectors(f,o).normalize(),b=new ae().crossVectors(g,f).normalize();return r&&([b,g]=xS(b,g,r(u))),{P:d,T:f,U:b,B:g}},ring:{F:i,axis:o,radius:e,a0:t,a1:n,y:a,r:s,closed:!1}}}function Dr(i,e){const t=new Ed(i,!1,"centripetal");return{length:t.getLength(),frameAt(n){const a=t.getPointAt(n),s=t.getTangentAt(n),r=new ae().crossVectors(s,e(n,a));r.lengthSq()<1e-10&&r.copy(Yi(s)),r.normalize();const o=new ae().crossVectors(r,s).normalize();return{P:a,T:s,U:o,B:r}}}}function ga(i,e,{kit:t=null,profile:n="band",modules:a=8,joint:s=.006,section:r,segs:o=160,pinch:l=null,glyphSeg:c=!1}){if(c&&ze.on){const p=vS(i,e,{profile:n,modules:a,section:r,segs:o,pinch:l,weight:typeof c=="string"?c:"maj"});if(p)return p}const u=O0(a),h=u.map(p=>p==="A"?1:1/(pe*pe)),d=h.reduce((p,v)=>p+v,0),f=As(i,o,i?.multi?10:12);if(i.style!=="hard"){const p=Fs[U0[n]||"ribbon"],v=[0];let M=0;for(const k of h)M+=k,v.push(M/d);const _=u.map((k,z)=>({s0:v[z],s1:v[z+1],kind:k})),E=Math.min(..._.map(k=>k.s1-k.s0)),w=Math.max(.012,E*.3),T=a>1?l??p.pinch:0,S=k=>{let z=0;for(const F of _)F.kind==="B"&&(z=Math.max(z,Wa(F.s0-w,F.s0+w,k)*(1-Wa(F.s1-w,F.s1+w,k))));return z},y=k=>{let z=0;for(let F=1;F<v.length-1;F++)z+=Math.exp(-(((k-v[F])/w)**2));return 1-T*Math.min(1,z)},x=k=>{const[z,F]=r(k,"A"),j=u.includes("B")?S(k):0;let B=z,V=F;if(j>0){const[se,G]=r(k,"B");B=z+(se-z)*j,V=F+(G-F)*j}const Q=y(k);return[Math.max(.001,B*Q),Math.max(.001,V*Q)]},[A,D]=x(.5),L=i.perf||i.multi?.55:.75,U=Math.max(6,Math.round(p.sides*L));return{geos:[sS(e,{segs:Math.max(8,Math.ceil(f*1)),sides:U,section:x,prof:p.prof,swap:A>D})],spans:_}}const g=[],b=[];let m=0;return u.forEach((p,v)=>{const M=m/d+(v?s/2:0);m+=h[v];const _=m/d-(v<u.length-1?s/2:0),E=e.length*(_-M),w=y=>({...e.frameAt(M+(_-M)*y),len:E});let T=t&&(Bl(`mod_${t}_${p}`)||Bl(`mod_${t}_A`)),S=p;T?(i.kitSource="blender",Bl(`mod_${t}_${p}`)&&(S="A")):T=V0(Rs[n]?n:"band",Math.max(3,Math.ceil(f*(_-M)))),g.push(G0(T,w,y=>r(M+(_-M)*y,S))),b.push({s0:M,s1:_,kind:p})}),{geos:g,spans:b}}function ui(i,e,{kit:t=null,modules:n=6,joint:a=.012,up:s,section:r,profile:o="band",segs:l=72}){return ga(i,Dr(e,s),{kit:t,profile:o,modules:n,joint:a,section:r,segs:l}).geos}const _S=["radial","concentric","spiral","polyNest","dumbbell"];function MS(i,e){const t=_i((e^ai(i+":grammar")^2654435769)>>>0);return{motif:Lr(_S,t),fold:Lr([5,6,7,8],t),az0:t()*ve}}function ba(i,e=i.fold,t=0){return Array.from({length:e},(n,a)=>i.az0+t+a/e*ve)}function zt(i,e,t=.12){if(!e||e.closed)return!0;const n=e.a1-e.a0,a=((i-e.a0)%ve+ve)%ve;return a>=t&&a<=n-t}function Pt(i,e,t=i.radius,n=0){const a=(i.y?i.y(e):0)+n;return i.r&&t===i.radius&&(t*=i.r(e)),new ae(Math.cos(e)*t,a,Math.sin(e)*t).applyMatrix4(i.F)}const W0=i=>[i,i/pe,i/(pe*pe),i/(pe*pe*pe)];function Ic(i,{F:e,radius:t,gap:n,phase:a,y:s=null,section:r,segs:o=72,profile:l="oct"}){const c=a+n/2,u=a+ve-n/2,h=Ud({F:e,radius:t,a0:c,a1:u,y:s}),{geos:d}=ga(i,h,{profile:typeof l=="string"?l:"oct",modules:1,segs:o,section:f=>r(f,h.theta(f))});return{geo:d[0],ring:h.ring}}function vn(i,{F:e,radius:t,gap:n,phase:a,y:s=null,r=null,roll:o=null,section:l,profile:c="band",kit:u=null,modules:h=8,joint:d=.022,segs:f=80}){const g=a+n/2,b=a+ve-n/2,m=Ud({F:e,radius:t,a0:g,a1:b,y:s,r,roll:o}),{geos:p,spans:v}=ga(i,m,{kit:u,profile:c,modules:h,joint:d*(i.lang?.joint||1)/(b-g),segs:f,section:(M,_)=>l(M,m.theta(M),_)});return{geos:p,spans:v,path:m,ring:m.ring}}const Zt=(i,e,t)=>i==="B"?[e*.92,t*1.14]:[e,t];function Lh(i,e,t,n,a,s,r){const o=Math.max(a,Math.max(s,r)*2.8),l=Math.min(s,o*.22),c=Math.min(r,o*.22),u=i.style==="hard"?i.lang.major?.kit==="deck"?"deck_B":i.lang.major?.kit==="blade"?"blade_A":"band_B":i.lang.pod;return HS(u,e,t,n,[o,l,c])}function yS(i){const{R:e,rnd:t,G:n,T:a}=i,s=wn(C(t,.95,1.3),C(t,-.7,.7),C(t,-.15,.15)),r=e*C(t,.08,.14),o=Gn(t,r*.35,[3,5]),l=Gn(t,.03,[2,3]),c=hn(t,.14),u=Va(t,.26),{geos:h,ring:d}=vn(i,{F:s,radius:e,gap:C(t,.75,1.2),phase:n.az0,y:f=>r*Math.cos(2*(f-n.az0))+o(f),r:f=>1+l(f),roll:u,...i.lang.major,modules:5,joint:.01,section:(f,g,b)=>{const m=jt(f,.18,.06)*c(f),p=.55+.45*Math.cos(2*(g-n.az0)+.4*Math.sin(g));return Zt(b,e/pe**3.4*(.55+.45*p)*m,a[0]*pe*1.15*m*(1.25-.25*p))}});return{geos:h,ring:d,axis:d.axis,label:"saddleBand"}}function SS(i){const{R:e,rnd:t,G:n,T:a}=i,s=wn(C(t,1,1.35),C(t,-.6,.6)),r=m=>{const p=Gn(t,m,[2,3]);return v=>p(v)*Math.sin(v)**2},o=r(e*.07),l=r(e*.06),c=hn(t,.14),u=hn(t,.14),h=(m,p,v)=>(M,_,E)=>{const w=jt(M,.16,.07)*p(M)*(.82+.18*Math.cos(_)**2);return Zt(E,m*w*v,a[0]*1.55*w*v)},d=vn(i,{F:s,radius:e,gap:C(t,.65,1.05),phase:n.az0,y:o,roll:Va(t,.2),...i.lang.major,modules:5,joint:.01,section:h(e/pe**3.8,c,1.15)}),f=s.clone().multiply(new we().makeRotationX(Math.PI/2+C(t,-.25,.25))),g=vn(i,{F:f,radius:e*.965,gap:C(t,.85,1.25),phase:n.az0+Math.PI,y:l,roll:Va(t,.2),...i.lang.major,modules:4,joint:.01,section:h(e/pe**4.4,u,1)}),b=[];for(const m of[0,Math.PI]){if(!zt(m,d.ring,.15)||!zt(m,g.ring,.15))continue;const p=Pt(d.ring,m),v=Pt(g.ring,m),M=p.clone().add(v).multiplyScalar(.5),_=Pt(d.ring,m+.001).sub(p).normalize(),E=a[0]*pe**2.6;b.push(Lh(i,M,_,d.ring.axis,E*2.8,E*1.25,a[0]*pe*1.3))}return{geos:[...d.geos,...g.geos],ring:d.ring,rings:[d.ring,g.ring],axis:d.ring.axis,instances:b,label:"crossedBands"}}function wS(i){const{R:e,rnd:t,G:n,T:a,perf:s}=i,r=C(t,-.1,.45),o=(t()<.5?0:Math.PI)+C(t,-.55,.55),l=new ae(Math.cos(r)*Math.cos(o),Math.sin(r),Math.cos(r)*Math.sin(o)).normalize(),c=C(t,.82,.94),u=C(t,.48,.62),h=C(t,0,ve),d=C(t,0,ve),f=C(t,0,ve),g=A=>ji(c*(1+u*Math.cos(A-h)+.14*Math.cos(2*(A-h))+.06*Math.cos(3*(A-h)+d)+.03*Math.cos(5*A+f)),.32,1.55),b=C(t,.55,.9),m=h+Math.PI,p=C(t,.18,.26),v=A=>(A-p)/(1-p),M=[];M.push(...ma({R:e*.98,c:l,outline:g,s0:p,s1:1,psi0:m+b/2,psiSpan:ve-b,lift:(A,D)=>{const L=v(A);return .045*Math.pow(Math.sin(Math.PI*L),.85)*(.55+.45*Math.cos(D-h))+.2*L*L*L*Math.pow(Math.max(0,Math.cos(D-h)),2)+.022*Math.sin(2*D+d)*Math.sin(Math.PI*L)},thick:(A,D)=>a[0]*(.38+.72*Math.pow(Math.sin(Math.PI*v(A)),.55))*(.4+.6*Math.pow(Math.sin(Math.PI*D),.35)),segS:s?5:8,segP:s?28:48}));const _=l.clone().applyAxisAngle(Yi(l),C(t,.18,.38)).normalize(),E=c/Math.sqrt(pe),w=h+C(t,.45,.95)*(t()<.5?1:-1),T=A=>ji(E*(1+u*.85*Math.cos(A-w)+.1*Math.cos(2*(A-w))),.28,1.3);if(M.push(...ma({R:e*.88,c:_,outline:T,s0:p+.06,s1:.92,psi0:m+b/2+.15,psiSpan:ve-b-.35,lift:(A,D)=>{const L=v(A);return-.04*L-.02*Math.sin(Math.PI*L)},thick:(A,D)=>a[1]*(.45+.7*Math.pow(Math.sin(Math.PI*v(A)),.55))*(.45+.55*Math.pow(Math.sin(Math.PI*D),.4)),segS:s?4:7,segP:s?22:40})),t()<.55){const A=l.clone().applyAxisAngle(Yi(l),C(t,-.45,-.2)).normalize(),D=c/pe,L=h+Math.PI*C(t,.3,.7);M.push(...ma({R:e*.72,c:A,outline:U=>ji(D*(.7+.45*Math.pow(Math.max(0,Math.cos(U-L)),1.1)),.25,1.1),s0:.22,s1:.88,psi0:L-.7,psiSpan:C(t,1.3,1.9),lift:U=>-.03*Math.sin(Math.PI*U),thick:U=>a[1]*(.35+.65*Math.sin(Math.PI*U)),segS:s?4:6,segP:s?14:24}))}const{t1:S,t2:y}=Vo(l),x=[];for(let A=0;A<12;A++){const D=m+b/2+(ve-b)*(A+.5)/12,L=g(D)*.94,U=l.clone().multiplyScalar(Math.cos(L)).addScaledVector(S,Math.cos(D)*Math.sin(L)).addScaledVector(y,Math.sin(D)*Math.sin(L));x.push({P:U.multiplyScalar(e),N:U.clone().normalize(),kind:"rim"})}return{geos:M,axis:l,shell:{c:l,A:c,psiLong:h},sockets:x,label:"mountainShell"}}function TS(i){const{R:e,rnd:t,G:n,T:a}=i,s=wn(C(t,.3,.6),C(t,0,ve),C(t,-.1,.1)),r=e*C(t,.045,.08),o=Gn(t,e*.03,[2,3,5]),l=Gn(t,.035,[2,3]),c=hn(t,.16),{geos:u,ring:h}=vn(i,{F:s,radius:e*1.02,gap:C(t,.55,.9),phase:n.az0,y:d=>r*Math.sin(d-n.az0*.5)+o(d),r:d=>1+l(d),roll:Va(t,.14),...i.lang.major,modules:6,joint:.01,section:(d,f,g)=>{const b=jt(d,.14,.07),[m,p]=[a[0]*pe*1.45*b*(.75+.25*c(d+.3)),e/pe**2.7*(.78+.22*Math.cos(3*f+.5*Math.sin(f)))*b*c(d)];return g==="B"?[m*1.18,p*.92]:[m,p]}});return{geos:u,ring:h,axis:h.axis,label:"accretionRibbon"}}function ES(i){const{R:e,rnd:t,G:n,T:a}=i,s=wn(C(t,.42,.7),C(t,0,ve),C(t,-.08,.08)),r=Gn(t,e*.05,[2,3]),o=hn(t,.18),{geos:l,ring:c}=vn(i,{F:s,radius:e*1.08,gap:C(t,.95,1.5),phase:n.az0,y:r,roll:Va(t,.24),...i.lang.major,modules:4,joint:.014,section:h=>{const d=jt(h,.22,.04)*o(h);return[a[0]*pe*1.7*d,e/pe**2.65*(.75+.3*Math.sin(Math.PI*h))*d]}}),u=[...l];if(t()<.7){const h=s.clone().multiply(new we().makeTranslation(0,-a[0]*pe*1.2,0)),d=hn(t,.2),f=vn(i,{F:h,radius:e*1.02,gap:C(t,1.1,1.7),phase:n.az0+C(t,.15,.4),y:g=>r(g)*.6,roll:Va(t,.18),...i.lang.major,modules:3,joint:.014,section:g=>{const b=jt(g,.2,.06)*d(g);return[a[1]*pe*1.25*b,e/pe**3.15*(.7+.35*Math.sin(Math.PI*g))*b]}});u.push(...f.geos)}return{geos:u,ring:c,axis:c.axis,label:"brokenRibbon",wellArm:!0}}function AS(i){const{R:e,rnd:t,G:n,T:a}=i,s=wn(C(t,.35,.8),C(t,0,ve),C(t,-.15,.15)),r=new ae(0,1,0).transformDirection(s),o=t()<.4?2:1,l=e*1.18,c=e*.36,u=C(t,1,1.3),h=Math.log(l/c)/(u*ve),d=e*C(t,.22,.38)*(t()<.5?1:-1),f=e*C(t,.018,.035),g=t()*ve,b=[],m=[];for(let v=0;v<o;v++){const M=n.az0+v*Math.PI,_=[];for(let w=0;w<=72;w++){const T=w/72*u*ve,S=l*Math.exp(-h*T),y=-d*Math.pow((l-S)/(l-c),1.5)+f*Math.sin(1.6*T+g+v);_.push(new ae(Math.cos(M+T)*S,y,Math.sin(M+T)*S).applyMatrix4(s))}for(let w=0;w<16;w+=4)m.push(US(_[w],_[w+1],r));const E=hn(t,.12);b.push(...ui(i,_,{...i.lang.major,modules:i.multi?2:5,up:()=>r,segs:As(i,96,12),section:(w,T)=>{const S=(.32+.68*Math.pow(1-w,.7))*(1+.45*Math.exp(-((w/.05)**2)))*Jt(Math.min(w,.5),.03,.6)*(1-.7*Wa(.86,1,w))*E(w),y=o===2?.9:1.2,x=a[0]*pe*1.25*S,A=a[0]*pe**3.6*S*y;return T==="B"?[x*1.18,A*.92]:[x,A]}}))}const p={F:s,axis:r,radius:l,a0:n.az0+.3,a1:n.az0+ve-.3,y:null,closed:!1,virtual:!0};return{geos:b,ring:p,axis:r,sockets:m,label:"spiralWellArm"}}function RS(i){const{R:e,rnd:t,G:n,T:a,perf:s}=i,r=wn(C(t,.35,.95),C(t,0,ve),C(t,-.25,.25)),o=new ae(0,1,0).transformDirection(r),l=[],c=[],u=t()<.35?3:2,h=n.az0+C(t,-.4,.4);for(let b=0;b<u;b++){const m=C(t,.35,.95)*(b%2?-1:1)+C(t,-.2,.2),p=h+b*(ve/u)*C(t,.55,.85)+C(t,-.35,.35),v=C(t,-.35,.35),M=wn(m,p,v),_=e*C(t,.12,.32)*(b===0?.35:1),E=p+C(t,-.6,.6),w=e*C(t,-.22,.28)*(b===0?.4:1),T=new ae(Math.cos(E)*_,w,Math.sin(E)*_).applyMatrix4(r),S=M.clone().setPosition(T),y=e*(b===0?C(t,.95,1.12):b===1?C(t,.72,.95):C(t,.55,.78)),x=C(t,1,1.6),A=ve-x,D=h+b*1.1+C(t,-.4,.4),L=Gn(t,y*.06,[2,3]),U=hn(t,.14),{geos:H,ring:k}=vn(i,{F:S,radius:y,gap:A,phase:D,y:L,roll:Va(t,.2),...i.lang.major,modules:b===0?5:3,joint:.01,section:(z,F,j)=>{const B=jt(z,.14,.1)*U(z),V=b===0?1.35:1.05;return Zt(j,e/pe**(3.4+b*.35)*B*V,a[Math.min(b,2)]*1.45*B)}});l.push(...H),c.push(k)}const d=t()<.55?2:1,f=c[0],g=c[Math.min(1,c.length-1)];for(let b=0;b<d;b++){const m=(b+.5)/d,p=f.a0+(f.a1-f.a0)*(.2+.6*m)+C(t,-.06,.06),v=g.a0+(g.a1-g.a0)*(.25+.5*((m+.35)%1))+C(t,-.06,.06);if(!zt(p,f,.05)||!zt(v,g,.05))continue;const M=Pt(f,p),_=Pt(g,v),w=M.clone().add(_).multiplyScalar(.5).clone().normalize(),T=new ae().crossVectors(f.axis,w).normalize(),S=M.distanceTo(_),y=w.multiplyScalar(S*C(t,.22,.4)).addScaledVector(T,S*C(t,-.28,.28)).addScaledVector(o,S*C(t,-.12,.12)),x=[];for(let D=0;D<=20;D++){const L=D/20;x.push(M.clone().lerp(_,L).addScaledVector(y,Math.sin(Math.PI*L)))}const A=()=>T;l.push(...ui(i,x,{modules:1,segs:s?14:28,up:A,profile:"oct",section:D=>{const L=jt(D,.16,.12)*(.6+.4*Math.sin(Math.PI*D));return[a[0]*.85*L,a[1]*pe*L]}}))}if(t()<.8){Fs[i.lang.family].edge;const b=o.clone().applyAxisAngle(Yi(o),C(t,.55,1.1)).normalize(),m=C(t,.6,.82),p=h+C(t,.4,1.8);l.push(...ma({R:e*C(t,.88,1.02),c:b,outline:v=>m*(.55+.45*Math.pow(Math.max(0,Math.cos(v-p)),1.25)),s0:.08,s1:.9,psi0:p-.95,psiSpan:C(t,1.5,2.15),lift:v=>.07*Math.sin(Math.PI*v),thick:v=>a[0]*(.35+.75*Math.sin(Math.PI*v)),segS:s?6:10,segP:s?14:24}))}return{geos:l,ring:c[0],rings:c,axis:o,label:"hyperboloidLantern",sleeveRisk:!1}}function PS(i){const{R:e,rnd:t,G:n,T:a}=i,s=wn(C(t,.6,1.2),C(t,0,ve),C(t,-.2,.2)),r=t()<.7?.5:1,o=C(t,0,Math.PI),l=Gn(t,e*.055,[2,3]),c=Gn(t,.028,[3]),u=hn(t,.14),{geos:h,ring:d}=vn(i,{F:s,radius:e*1.04,gap:C(t,.65,1.05),phase:n.az0,y:l,r:f=>1+c(f),roll:f=>o+ve*r*(f+.06*Math.sin(ve*f)),...i.lang.major,modules:5,joint:.01,section:(f,g,b)=>{const m=jt(f,.16,.06)*u(f);return Zt(b,e/pe**3.5*m*(.65+.35*Math.cos(ve*f*r)),a[0]*1.5*m)}});return{geos:h,ring:d,axis:d.axis,label:"mobiusBand"}}function CS(i){const{R:e,rnd:t,G:n,T:a}=i,s=wn(C(t,.4,1.1),C(t,0,ve),C(t,-.2,.2)),r=C(t,.22,.34),o=e*1.05*(1-r*r)/(1-r*.2),l=Gn(t,e*.06,[2,3]),c=hn(t,.12),{geos:u,ring:h}=vn(i,{F:s,radius:e,gap:C(t,.55,.95),phase:n.az0+Math.PI,r:d=>o/(1+r*Math.cos(d-n.az0))/e,y:d=>l(d)*(.5-.5*Math.cos(d-n.az0)),roll:Va(t,.18),...i.lang.major,modules:5,joint:.01,section:(d,f,g)=>{const b=jt(d,.18,.06)*c(d),m=.55+.45*Math.pow(.5+.5*Math.cos(f-n.az0),1.5);return Zt(g,e/pe**3.15*m*b,a[0]*(1.35+.65*m)*b)}});return h.ecc=!0,{geos:u,ring:h,axis:h.axis,label:"eccentricOrbit"}}function LS(i){const{R:e,rnd:t,G:n,T:a,perf:s}=i,r=wn(C(t,.28,.85),C(t,0,ve),C(t,-.3,.3)),o=new ae(0,1,0).transformDirection(r);Fs[i.lang.family].edge;const l=t()<.5?1:-1,c=C(t,.18,.5)*l,u=[],h=[],d=Math.max(4,Math.min(n.fold-1,6)),f=2,g=[];let b=d,m=n.az0+C(t,-.25,.25);for(let S=0;S<f;S++){const y=S===0?C(t,.55,.7):1,x=S===f-1?b:Math.max(2,Math.min(b-2,Math.round(b*y)));b-=x;const A=C(t,1.05,1.55)*(.6+.45*(x/d)),D=C(t,.22,.48);g.push({n:x,az0:m,span:A,sc:S===0?1:1/Math.sqrt(pe),elev:S===0?C(t,-.05,.06):C(t,.06,.16),a0:S===0?C(t,-1.05,-.88):C(t,-1,-.85),a1:S===0?C(t,.22,.4):C(t,.28,.48),thI:S===0?0:1,curl:S===0?C(t,.08,.16):C(t,.05,.12),cup:S===0?C(t,.04,.09):C(t,.05,.1),wid:S===0?C(t,1.05,1.28):C(t,.95,1.18)}),m+=A+D}const p=(S,y,x={})=>{const A=(y+.5)/S.n,D=y*(pe-1)%1,L=ji(A*.55+D*.45+C(t,-.04,.04),.04,.96),U=S.az0+L*S.span+(x.dAz||0),H=C(t,.92,1.1)*(x.scMul||1),k=C(t,-.08,.08)+(x.tilt||0),z=S.wid*C(t,.9,1.15)*(x.widMul||1),F=S.curl*C(t,.8,1.15),j=S.cup*C(t,.85,1.15),B=S.a0+S.elev+k*.25+(x.da0||0),V=S.a1+S.elev*.35+k*.55+(x.da1||0),Q=e*S.sc*H,se=a[S.thI]*.95*(x.thMul||1),G=S.span/Math.max(S.n*.5,1.1)*z,Y=(J,$)=>{const ne=2*$-1,ce=B+(V-B)*J,Me=Q*(.7+.32*J);let Ne=Me*Math.cos(ce)+F*Q*Math.pow(J,2.6),Oe=Me*Math.sin(ce)-.18*F*Q*Math.pow(J,3.2);const st=Math.pow(Math.sin(Math.PI*Math.pow(J,.85)),.65),W=1-.08*Math.abs(ne),Yt=Math.max(.03,G*(.72+.35*st)*W),rt=U+ne*Yt+c*J*J*.25,et=j*ne*ne*Math.sin(Math.PI*J);return Ne*=1+et,Oe+=et*Q*.35,new ae(Math.cos(rt)*Ne,Oe,Math.sin(rt)*Ne).applyMatrix4(r)};return u.push(...uu(Y,{segU:s?12:24,segV:s?8:14,edge:"sharp",thick:J=>se*(1.35-.65*J),edges:{u0:!1,u1:!0,v0:!0,v1:!0}})),Y};g.forEach((S,y)=>{for(let x=0;x<S.n;x++){const A=p(S,x);if(y===0&&(x===0||x===S.n-1||x===S.n>>1)){const D=A(.88,.5);h.push({P:D,N:D.clone().sub(o.clone().multiplyScalar(D.dot(o))).normalize(),kind:"rim"})}}if(y===0){const x=Math.min(2,Math.max(1,Math.floor(S.n/pe)));for(let A=0;A<x;A++)p(S,A+.45,{scMul:1/pe,widMul:C(t,1.2,1.45),thMul:.85,da0:C(t,-.1,0),da1:C(t,.05,.14),dAz:C(t,-.08,.08)});t()<.55&&p(S,.7,{scMul:1/(pe*pe),widMul:C(t,1.25,1.5),thMul:.7,da0:C(t,-.12,-.02),da1:C(t,.08,.18),dAz:C(t,-.1,.1)})}});const v=g[0],M=e*.68,_=r.clone().multiply(new we().makeTranslation(0,M*Math.sin(v.a0+.08),0)),E=hn(t,.12),w=Math.max(1.4,ve-v.span-C(t,.2,.55)),T=vn(i,{F:_,radius:M*Math.max(.35,Math.cos(v.a0+.08))*1.02,gap:w,phase:v.az0+v.span*.5+Math.PI,...i.lang.major,modules:2,joint:.012,section:(S,y,x)=>{const A=jt(S,.12,.14)*E(S);return Zt(x,a[0]*1.1*A,a[1]*pe*A)}});u.push(...T.geos);for(const S of h){const y=S.N.clone().normalize(),x=new ae().crossVectors(o,y);x.lengthSq()<1e-6&&x.crossVectors(new ae(1,0,0),y),x.normalize();const A=new ae().crossVectors(y,x).normalize(),D=C(t,.85,1.15);u.push(Ns(S.P.clone().addScaledVector(y,a[1]*.35*D),x,A,e*C(t,.16,.26)*D,a[2]*C(t,.45,.7)*D,a[1]*C(t,.35,.55)*D))}return{geos:u,axis:o,sockets:h,label:"lotusShell"}}function DS(i){const{R:e,rnd:t,G:n,T:a}=i,s=wn(C(t,.3,.75),C(t,0,ve),C(t,-.2,.2)),r=new ae(0,1,0).transformDirection(s),o=n.fold>=7?4:3,l=t()<.5?1:-1,c=e*.4,u=Gn(t,e*.025,[2,3]),h=[],d=[],f=[],g=hn(t,.12),b=vn(i,{F:s,radius:c*1.02,gap:C(t,.45,.7),phase:n.az0+Math.PI/o,y:u,...i.lang.major,modules:4,joint:.012,section:(_,E,w)=>{const T=jt(_,.12,.12)*g(_);return Zt(w,a[0]*1.4*T,a[0]*pe**2*T)}});h.push(...b.geos);const m=e*C(t,.42,.5),p=_=>[a[0]*1.35*_,a[0]*pe**3*_],v=_=>_.clone().applyMatrix4(s),M=(_,E,w,T,S,y)=>{const x=l*C(t,.35,.65)*(T?1.1:1),A=22,D=[];let L=_.x,U=_.z;const H=t()*ve;for(let ne=0;ne<=A;ne++){const ce=ne/A,Me=E+x*ce;ne&&(L+=Math.cos(Me)*(w/A),U+=Math.sin(Me)*(w/A));const Ne=_.y-e*.05*((y+ce)**1.6-y**1.6)+e*.01*Math.sin(Math.PI*ce)*Math.sin(H);D.push(new ae(L,Ne,U))}const k=T===2,z=k?.55:1/Math.sqrt(pe),F=hn(t,.08);h.push(...ui(i,D.map(v),{...i.lang.major,modules:i.multi?[2,1,1][T]:[3,2,2][T],up:()=>r,segs:As(i,[48,32,22][T],8),section:(ne,ce)=>{const Me=k?(1-(1-z)*ne)*(1+.3*Math.sin(Math.PI*Wa(.3,1,ne)))*Jt(Math.max(ne,.5),.16,.14):1-(1-z)*ne,Ne=S*Me*F(ne)*(1+.12*Math.exp(-((ne/.08)**2))),[Oe,st]=p(Ne);return ce==="B"?[Oe*1.15,st*.92]:[Oe,st]}}));const j=D[A],B=E+x;if(k){const ne=v(j);d.push({P:ne,N:ne.clone().sub(r.clone().multiplyScalar(ne.dot(r))).normalize(),kind:"rim"});return}const V=S*z,[Q,se]=p(V),G=new ae(Math.cos(B),0,Math.sin(B)).transformDirection(s),Y=C(t,.9,1.12);f.push(Lh(i,v(j),G,r,se*2.7*Y,Q*1.5*Y,se*1.1*Y));const J=C(t,.38,.55),$=j.clone().add(new ae(-Math.cos(B),0,-Math.sin(B)).multiplyScalar(se*.55));M($,B+l*J*.62,w/pe,T+1,V*1.04,y+1),M($,B-l*J,w/pe,T+1,V*.86,y+1)};for(let _=0;_<o;_++){const E=n.az0+_/o*ve,w=new ae(Math.cos(E)*c,u(E),Math.sin(E)*c),[T,S]=p(1);f.push(Lh(i,v(w),new ae(Math.cos(E),0,Math.sin(E)).transformDirection(s),r,S*2.5,T*1.5,S*1.05)),M(w,E+l*C(t,.3,.5),m,0,1,0)}return{geos:h,axis:r,sockets:d,instances:f,label:"coralDelta"}}function IS(i){const{R:e,rnd:t,G:n,T:a,perf:s}=i,r=wn(C(t,.4,1.05),C(t,0,ve),C(t,-.3,.3)),o=new ae(0,1,0).transformDirection(r),l=e*C(t,.7,.92),c=C(t,.22,.55)*(t()<.5?1:-1),u=.08,h=.88,d=.34,f=Gn(t,.035,[3,5]),g=k=>e*1.1*Math.pow(Math.sin(Math.PI*Math.pow(k,.72)),.8),b=k=>(k-d)*2*l,m=Fs[i.lang.family].edge,p=[],v=i.story&&i.story.open>1.2?1:0,M=Math.max(3,Math.min(n.fold-2-v,5)),_=2;let E=M,w=n.az0+C(t,-.3,.3);const T=[];for(let k=0;k<_;k++){const z=k===_-1?E:Math.max(2,Math.round(E*C(t,.5,.65)));E-=z;const F=C(t,1.1,1.8)*(.55+.5*(z/M));T.push({n:z,az0:w,span:F,sc:k===0?1:1/Math.sqrt(pe),elev:k===0?C(t,-.05,.1):C(t,.1,.24),wid:k===0?C(t,1.05,1.35):C(t,.95,1.2)}),w+=F+C(t,.8,1.4)}for(const k of T)for(let z=0;z<k.n;z++){const F=(z+.5)/k.n,j=k.az0+F*k.span+C(t,-.05,.05),B=C(t,.85,1.2)*k.wid,V=(Q,se)=>{const G=u+(h-u)*Q,Y=k.span/Math.max(k.n,2)*(.6+.45*Math.pow(Math.sin(Math.PI*Q),.85))*B*.6,J=j+c*(G-.5)*.65+(2*se-1)*Y,$=g(G)*k.sc*(1+f(J)*Math.sin(Math.PI*Q)),ne=b(G)+k.elev*e*Math.sin(Math.PI*Q);return new ae(Math.cos(J)*$,ne,Math.sin(J)*$).applyMatrix4(r)};p.push(...uu(V,{segU:s?16:32,segV:s?6:10,edge:m,thick:Q=>a[0]*.72*k.sc*(.75+.35*Math.cos(ve*Q)),edges:{u0:!1,u1:!0,v0:!0,v1:!0}}))}const S=T[0],y=u+.12,x=r.clone().multiply(new we().makeTranslation(0,b(y),0)),A=hn(t,.14),D=Math.min(S.span+C(t,.15,.45),2.2),L=ve-D,{geos:U,ring:H}=vn(i,{F:x,radius:g(y)*S.sc*.98,gap:L,phase:S.az0+S.span*.5-D*.5,...i.lang.major,modules:3,joint:.012,section:(k,z,F)=>{const j=jt(k,.14,.1)*A(k);return Zt(F,a[0]*pe*j,a[1]*j)}});if(p.push(...U),t()<.5){const k=h-.08,z=C(t,.4,.9),F=r.clone().multiply(new we().makeTranslation(0,b(k),0)).multiply(new we().makeRotationX(C(t,.25,.55)*(t()<.5?1:-1))).multiply(new we().makeRotationY(z)),j=C(t,.9,1.4),B=hn(t,.16),V=vn(i,{F,radius:g(k)*C(t,.72,.92),gap:ve-j,phase:S.az0+Math.PI+C(t,-.5,.5),...i.lang.major,modules:2,joint:.012,section:(Q,se,G)=>{const Y=jt(Q,.16,.1)*B(Q);return Zt(G,a[1]*pe*1.1*Y,a[1]*Y)}});p.push(...V.geos)}return{geos:p,ring:H,rings:[H],axis:o,label:"dropletVeil",sleeveRisk:!1}}function FS(i){const{R:e,rnd:t,G:n,T:a,perf:s}=i,r=wn(C(t,.35,.95),C(t,0,ve),C(t,-.3,.3)),o=new ae(0,1,0).transformDirection(r),l=t()<.5?1:-1,c=C(t,1.3,1.6),u=e*C(t,.9,1),h=e*.1,d=Math.log(u/h)/(c*ve),f=C(t,.32,.4),g=C(t,-.22,.22),b=C(t,.75,1.05),m=Fs[i.lang.family].edge,p=y=>{const x=y*c*ve,A=h*Math.exp(d*x),D=n.az0+l*x;return{r:A,er:new ae(Math.cos(D),0,Math.sin(D)),c:new ae(Math.cos(D)*A,g*A,Math.sin(D)*A)}},v=(y,x)=>f*x*(1+.4*Wa(.84,1,y)),M=y=>b*(1+.55*Wa(.78,1,y)),_=(y,x,A=0)=>{const{r:D,er:L,c:U}=p(y),H=v(y,D)+A;return U.addScaledVector(L,Math.cos(x)*H).addScaledVector(new ae(0,1,0),Math.sin(x)*H)},E=(y,x)=>{const A=M(y);return _(y,-Math.PI+A+(ve-2*A)*x).applyMatrix4(r)},w=uu(E,{segU:s?70:140,segV:s?14:26,edge:m,thick:y=>a[0]*.7*(.35+.75*y),edges:{u0:!1,u1:!0,v0:!0,v1:!0}}),T=ve/n.fold*(t()<.5?2:1.5);for(let y=T*1.5;y<c*ve*.97;y+=T){const x=y/(c*ve),A=M(x),{r:D}=p(x),L=a[0]*.55*(.3+.7*x),U=[];for(let z=0;z<=16;z++)U.push(_(x,-Math.PI+A+(ve-2*A)*(z/16),L*.5).applyMatrix4(r));const H=p(x).c.applyMatrix4(r),k=Math.max(.35,Math.min(1,D/u+.25));w.push(...ga(i,Dr(U,(z,F)=>F.clone().sub(H).normalize()),{...i.lang.major,modules:1,segs:22,section:z=>{const F=jt(z,.12,.2)*k;return[a[1]*.95*F,a[1]*pe*1.15*F]}}).geos)}const S=[];for(let y=0;y<6;y++){const x=E(.97,(y+.5)/6);S.push({P:x,N:x.clone().sub(o.clone().multiplyScalar(x.dot(o))).normalize(),kind:"rim"})}return{geos:w,axis:o,sockets:S,label:"nautilusShell"}}function kS(i){const{R:e,rnd:t,G:n,T:a,perf:s}=i,r=wn(C(t,.2,.75),C(t,0,ve),C(t,-.25,.25)),o=new ae(0,1,0).transformDirection(r),l=Fs[i.lang.family].edge,c=[],u=n.az0+C(t,-.4,.4),h=Math.max(3,Math.min(n.fold,6)),d=C(t,.08,.16),f=C(t,1.6,2.8),g=1+(t()<.55?1:0),b=e*C(t,.55,.85),m=C(t,.08,.22),p=i.story&&i.story.open>1.15?1.18:i.story&&i.story.open<.95?.92:1,v=C(t,.7,1.35)*p,M=u+Math.PI+C(t,-.3,.3),_=[],E=[];for(let L=0;L<h;L++){const U=L/Math.max(h-1,1);_.push(u+U*Math.PI*1.15*(.7+.3*(L===0?1:.4))+(L?L*.37%.5-.25:0)),E.push(d*(L===0?1.35:C(t,.35,.85)))}const w=L=>{let U=0;for(let H=0;H<h;H++){const k=Math.cos(L-_[H]);U+=E[H]*Math.pow(Math.max(0,k),f)}return U},T=L=>{const U=.72+.28*Math.pow(Math.max(0,Math.cos(L-u)),1.1);return ji(U+w(L),.35,1.55)};for(let L=0;L<g;L++){const U=1/pe**(L*.55),H=L*C(t,-.04,-.01),k=L?C(t,.15,.4)*(t()<.5?1:-1):0,z=o.clone();L&&z.applyAxisAngle(Yi(o),H*4+k*.15).normalize();const F=(j,B)=>{const V=M+v/2+(ve-v)*B+k,Q=(j-.15)*b*U,se=e*U*(.55+.45*T(V))*(1+m*(1-j)*(1-j)),G=1-.12*(1-Math.pow(Math.max(0,Math.cos(h*(V-u)/2)),2))*Math.sin(Math.PI*j),Y=se*G,J=Q+H*e+.04*e*w(V)*Math.sin(Math.PI*j);return new ae(Math.cos(V)*Y,J,Math.sin(V)*Y).applyMatrix4(r)};c.push(...uu(F,{segU:s?14:28,segV:s?48:96,edge:l,thick:(j,B)=>a[Math.min(L,2)]*(.55+.7*Math.pow(Math.sin(Math.PI*j),.55))*(.75+.45*w(M+v/2+(ve-v)*B))*(L?.85:1.15),edges:{u0:!0,u1:!0,v0:!0,v1:!0}}))}const S=C(t,1,1.7),y=r.clone().multiply(new we().makeTranslation(0,-b*.08,0)),x=hn(t,.12),A=vn(i,{F:y,radius:e*.78,gap:ve-S,phase:u-S/2,...i.lang.major,modules:3,joint:.012,section:(L,U,H)=>{const k=jt(L,.14,.1)*x(L),z=.85+.35*Math.pow(Math.max(0,Math.cos(U-u)),2);return Zt(H,a[0]*pe*1.2*k*z,a[0]*1.15*k)}});c.push(...A.geos);const D=[];for(let L=0;L<8;L++){const U=M+v/2+(ve-v)*(L+.5)/8,H=new ae(Math.cos(U)*e*T(U)*.9,b*.55,Math.sin(U)*e*T(U)*.9).applyMatrix4(r);D.push({P:H,N:H.clone().sub(o.clone().multiplyScalar(H.dot(o))).normalize(),kind:"rim"})}return{geos:c,ring:A.ring,axis:o,sockets:D,label:"ridgeCanyon",dominantAz:u}}function NS(i){const{R:e,rnd:t,G:n,T:a,perf:s}=i,r=C(t,-.2,.35),o=t()*ve,l=[],c=[];let u=null;for(let h=0;h<3;h++){const d=o+h*Nd*(1.15+h*.15)+C(t,-.2,.2),f=r+(h%2?-1:1)*C(t,.22,.5)*(1+h*.15),g=new ae(Math.cos(f)*Math.cos(d),Math.sin(f),Math.cos(f)*Math.sin(d)).normalize(),b=e*.98/pe**(h*.55),m=C(t,.95,1.25)-h*.08,p=C(t,.28,.5),v=t()*ve,M=t()*ve,_=t()*ve,E=y=>ji(m*(1+p*Math.cos(y-v)+.12*Math.cos(2*(y-v)+M)+.06*Math.cos(3*y+_)+.025*Math.cos(n.fold*y)),.35,2.2),w=C(t,.2,.36),T=h===0?C(t,.5,.9):h===1?C(t,.25,.55):0,S=y=>(y-w)/(1-w);if(l.push(...ma({R:b,c:g,outline:E,s0:w,s1:1,psi0:v+Math.PI+T/2,psiSpan:ve-T,lift:(y,x)=>{const A=S(y);return .03*Math.sin(Math.PI*A)*Math.cos(2*x+M)+.07*A*A*Math.max(0,Math.cos(x-v))-h*.025*A},thick:(y,x)=>a[0]*(.82-h*.1)*(.4+.75*Math.pow(Math.sin(Math.PI*S(y)),.55))*(T?.45+.6*Math.pow(Math.sin(Math.PI*x),.35):1),segS:s?4:7,segP:s?24:42})),h===0){u={c:g,A:m,psiLong:v};const{t1:y,t2:x}=Vo(g);for(let A=0;A<10;A++){const D=v+Math.PI+T/2+(ve-T)*(A+.5)/10,L=E(D)*.95,U=g.clone().multiplyScalar(Math.cos(L)).addScaledVector(y,Math.cos(D)*Math.sin(L)).addScaledVector(x,Math.sin(D)*Math.sin(L));c.push({P:U.multiplyScalar(b),N:U.clone().normalize(),kind:"rim"})}}}return{geos:l,axis:u.c,sockets:c,label:"nestedShells"}}function US(i,e,t){const n=e.clone().sub(i).normalize(),a=new ae().crossVectors(n,t).normalize();return a.dot(i)<0&&a.negate(),{P:i.clone(),N:a,T:n,kind:"root"}}function OS(i,e=24){const t=[],n=new ae().setFromMatrixPosition(i.F);for(let a=0;a<e;a++){const s=i.a0+(i.a1-i.a0)*(a+.5)/e,r=Pt(i,s),o=Pt(i,s+.001);t.push({P:r,N:r.clone().sub(n).normalize(),T:o.sub(r).normalize(),kind:"ring"})}return t}function BS(i){const e=[...i.sockets||[]],t=i.rings||(i.ring&&!i.ring.virtual?[i.ring]:[]);for(const n of t)e.push(...OS(n));return e}function zp(i,e,t){let n=null,a=-1/0,s=null,r=-1/0;for(const o of i.sockets){const l=o.P.clone().sub(i.center),u=(l.lengthSq()>1e-8?l.normalize():e.clone()).dot(e)*.65+o.N.dot(e)*.35;u>r&&(r=u,s=o),!t.some(h=>h.distanceTo(o.P)<i.radius*.38)&&u>a&&(a=u,n=o)}return!n&&s&&r>-.15&&(n=s),(!n||a<-.05&&r<.05)&&(n={P:i.center.clone().addScaledVector(e,i.radius*.92),N:e.clone(),kind:"virtual"}),t.push(n.P.clone()),n}const fr=new Map;function zS(i){if(i.startsWith("pod_")){const n="pod:"+i;return fr.has(n)||fr.set(n,oS(i.slice(4))),{geo:fr.get(n),kit:!1}}const e=Bl(`mod_${i}`),t=e?"kit:"+i:"proc:"+i;if(!fr.has(t)){const n=e||V0(i.split("_")[0]in Rs?i.split("_")[0]:"band",2),a=n.geo.clone();a.translate(-n.L/2,0,0),a.scale(1/n.L,1/n.a,1/n.b),a.attributes.normal||a.computeVertexNormals(),fr.set(t,a)}return{geo:fr.get(t),kit:!!e}}function HS(i,e,t,n,a){const s=new ae().crossVectors(t,n).normalize(),r=new ae().crossVectors(s,t).normalize(),o=new en().setFromRotationMatrix(new we().makeBasis(t.clone().normalize(),r,s));return{module:i,P:e.clone(),q:o,s:new ae(...a)}}function ks(i){return{...i,style:"hard"}}function hu(i){return i.lang?.major?.profile||"band"}function En(i){if(i.ring){if(Math.abs((i.ring.a1-i.ring.a0+ve*4)%ve)>=2||i.ring.virtual)return i.ring;if(!i._attachRing){const l=i.ring,c=i.dominantAz!=null?i.dominantAz:(l.a0+l.a1)/2;i._attachRing={F:l.F,axis:l.axis,radius:l.radius||i.R*.95,a0:c-Math.PI*.85,a1:c+Math.PI*.85,y:l.y||null,closed:!1,virtual:!0,fromNarrow:!0}}return i._attachRing}const{R:e,G:t}=i,n=(i.axis||new ae(0,1,0)).clone().normalize(),a=new en().setFromUnitVectors(new ae(0,1,0),n),s=new we().makeRotationFromQuaternion(a),r=i.dominantAz!=null?i.dominantAz:t.az0;return i.ring={F:s,axis:n,radius:e*.95,a0:r-Math.PI*.9,a1:r+Math.PI*.9,closed:!1,virtual:!0},i.ring}function du(i,e,t,n,a,s,r=null){const o=ks(i),l=Ud({F:e.F,radius:a,a0:t,a1:n,y:e.y||null,r:e.r||null});return ga(o,l,{profile:r||hu(i),modules:1,kit:null,segs:As(i,28,8),section:c=>s(c,l.theta(c))}).geos}function Ns(i,e,t,n,a,s){const r=e.clone().normalize(),o=new ae().crossVectors(r,t).normalize();o.lengthSq()<1e-10&&o.copy(Yi(r)),o.normalize();const l=new ae().crossVectors(o,r).normalize();let c=Math.max(1e-4,n),u=Math.max(1e-4,a),h=Math.max(1e-4,s);const d=Math.max(u,h);c<d*3&&(c=d*3),u=Math.min(u,c*.16),h=Math.min(h,c*.2);const f=new Cs(c,u,h);return f.applyMatrix4(new we().makeBasis(r,l,o).setPosition(i)),f}function GS(i){const{R:e,rnd:t,G:n,T:a}=i;if(!i.ring){const g=wn(C(t,-.06,.06),C(t,0,ve)),b=Gn(t,e*.03,[2,3]),m=hn(t,.25),{geo:p,ring:v}=Ic(i,{F:g,radius:e*1.16,gap:C(t,.7,1.1),phase:n.az0,y:b,profile:Rs.oct,section:M=>{const _=jt(M,.14,.06)*m(M);return[a[2]*pe*_,a[2]*_]}});return i.ring=v,[p]}const s=i.ring,r=(s.a0+s.a1)/2+Math.PI/2,l=s.F.clone().setPosition(0,0,0).multiply(new we().makeRotationY(-r)).multiply(new we().makeRotationX((i.orbitTilt?C(t,...i.orbitTilt):C(t,.35,.65))*(t()<.5?1:-1))).multiply(new we().makeRotationY(r)),c=s.virtual?e/pe:s.radius/pe,u=Gn(t,c*.04,[2,3]),h=hn(t,.25),{geo:d,ring:f}=Ic(i,{F:l,radius:c,gap:C(t,.6,1),phase:s.a0+Math.PI,y:u,profile:Rs.oct,section:g=>{const b=jt(g,.14,.06)*h(g);return[a[2]*b,a[2]*b*1.2]}});return i.inner=f,[d]}function VS(i){const{G:e,T:t}=i,n=i.ring;if(!n||n.virtual||n.ecc)return[];const a=e.fold,s=a===5||a===6?2:3,r=ba(e,a,.5*(ve/a)),o=[];for(let l=0;l<a;l++){const c=r[l],u=r[(l+s)%a];if(!zt(c,n)||!zt(u,n))continue;const h=Pt(n,c,n.radius*.97*(n.r?n.r(c):1)),d=Pt(n,u,n.radius*.97*(n.r?n.r(u):1)),f=new ae().setFromMatrixPosition(n.F),g=h.clone().add(d).multiplyScalar(.5);o.push(Lo(h,d,t[3],{bow:f.sub(g).multiplyScalar(.28).addScaledVector(n.axis,h.distanceTo(d)*.06)}))}return o}function WS(i){const{R:e,G:t,T:n}=i,a=i.ring;if(!a||a.virtual)return[];const s=i.inner,r=Math.min(t.fold,3),o=[],l=ba(t,Math.max(t.fold,5)).filter(c=>zt(c,a,.22));for(let c=0;c<Math.min(r,l.length);c++){const u=l[Math.floor((c+.5)*l.length/r)%l.length],h=Pt(a,u,a.radius*.98*(a.r?a.r(u):1)),d=s&&zt(u,s,.1)?Pt(s,Math.atan2(...(()=>{const b=h.clone().applyMatrix4(s.F.clone().invert());return[b.z,b.x]})()),s.radius):Pt(a,u,e/(pe*pe)),f=h.distanceTo(d),g=new ae().crossVectors(a.axis,d.clone().sub(h)).normalize();o.push(Lo(h,d,n[3],{bow:a.axis.clone().multiplyScalar(f*.18).addScaledVector(g,f*(c%2?.22:-.22)),endScale:.6}))}return o}function jS(i){const{rnd:e,G:t,T:n,perf:a}=i,s=i.ring;if(!s||s.virtual||s.ecc)return[];const r=i.ribCount||(e()<.5?2:3),o=[];let l=0;for(let c=0;c<12&&l<r;c++){const u=t.az0+Math.PI/2+c*Nd;if(!zt(u,s,.25))continue;const h=l%2?-1:1,d=Math.PI*C(e,.42,.62),f=new ae(Math.cos(u),0,Math.sin(u)).transformDirection(s.F),g=s.axis.clone().multiplyScalar(h),b=Pt(s,u).sub(f.clone().multiplyScalar(s.radius)),m=[];for(let v=0;v<=16;v++){const M=v/16*d;m.push(b.clone().addScaledVector(f,Math.cos(M)*s.radius*.985).addScaledVector(g,Math.sin(M)*s.radius*.985))}const p=new ae().crossVectors(f,g).normalize();o.push(...ui(i,m,{modules:1,segs:a?12:22,up:()=>p,profile:"oct",section:v=>{const M=Go(v,.1);return[n[2]*M,n[2]*pe*M]}})),l++}return o}function qS(i){const{R:e,rnd:t,G:n,T:a,perf:s}=i,r=i.ring;if(!r||r.virtual)return[];const o=i.armCount||1,l=r.radius*.93,c=e*.46,u=C(t,.9,1.3),h=Math.log(l/c)/(u*ve),d=i.wellArm?e*.38:0,f=[];for(let g=0;g<o;g++){const b=n.az0+Math.PI*.6+g*Math.PI,m=[];for(let p=0;p<=48;p++){const v=p/48*u*ve,M=l*Math.exp(-h*v),_=-d*Math.pow(1-(M-c)/(l-c),1.6);m.push(new ae(Math.cos(b+v)*M,_,Math.sin(b+v)*M).applyMatrix4(r.F))}f.push(...ui(i,m,{modules:1,segs:s?28:52,up:()=>r.axis,profile:"oct",section:p=>{const v=Go(p,.08)*Jt(p,.05,.4);return[a[3]*pe*v,a[2]*pe*v]}}))}return f}function XS(i){const{R:e,rnd:t,G:n,T:a,perf:s}=i;if(!i.shell)return[];const r=i.shell.c.clone().negate().applyAxisAngle(Yi(i.shell.c),C(t,.35,.6)).normalize(),o=i.shell.A/Math.sqrt(pe),l=C(t,0,ve),c=.08+.92/pe;return[[.08,c-.012],[c+.012,1]].flatMap(([u,h])=>ma({R:e*.88,c:r,outline:d=>o*(1+.5*Math.cos(d-l)+.14*Math.cos(2*(d-l))+.025*Math.cos(n.fold*d)),s0:u,s1:h,lift:d=>.05*Math.sin(Math.PI*d),thick:d=>a[2]*pe*(.22+.78*Math.pow(Math.sin(Math.PI*d),.6)),segS:s?5:9,segP:s?18:32}))}function KS(i){const{R:e,rnd:t,G:n,T:a}=i,s=i.axis,r=new en().setFromUnitVectors(new ae(0,1,0),s),o=new we().makeRotationFromQuaternion(r).multiply(new we().makeRotationX(C(t,.15,.3))),{geo:l,ring:c}=Ic(i,{F:o,radius:e*1.17,gap:C(t,1.1,1.7),phase:n.az0,profile:Rs.oct,section:u=>{const h=Jt(u,.1,.06);return[a[2]*h,a[2]*pe*h]}});return i.ring=c,[l]}function YS(i){const{rnd:e,G:t,T:n,perf:a}=i,s=En(i);if(!s)return[];const r=Math.min(t.fold,4),o=[];let l=0;for(const c of ba(t,r,.12)){if(!zt(c,s,.2))continue;const u=l++%2?-1:1,h=Pt(s,c,s.radius*.98),d=new ae(Math.cos(c),0,Math.sin(c)).transformDirection(s.F),f=new ae().crossVectors(s.axis,d).normalize(),g=s.radius*C(e,.42,.7),b=.38+e()*.2,m=[];for(let p=0;p<=16;p++){const v=p/16,M=v<b?d.clone().multiplyScalar(-v*g*.55).addScaledVector(s.axis,v*g*.15*u):d.clone().multiplyScalar(-b*g*.55-(v-b)*g*.75).addScaledVector(s.axis,b*g*.15*u+(v-b)*g*.55*u).addScaledVector(f,(v-b)*g*.12*(l%2?1:-1));m.push(h.clone().add(M))}if(o.push(...ui(i,m,{modules:2,segs:a?10:18,up:()=>f,profile:"oct",section:p=>{const v=Go(p,.22)*jt(p,.08,.18);return[n[1]*.85*v,n[2]*pe*.7*v]}})),e()<.7){const p=new ae(-Math.sin(c),0,Math.cos(c)).transformDirection(s.F);o.push(Ns(h.clone().addScaledVector(d,-n[1]*.3),p,s.axis,s.radius*C(e,.08,.14),n[1]*1.1,n[0]*.55))}}return o}function JS(i){const{R:e,rnd:t,G:n,T:a,perf:s}=i,r=En(i);if(!r)return[];const o=r.axis,{t1:l,t2:c}=Vo(o),u=[],h=t()<.4?2:1,d=i.dominantAz!=null?i.dominantAz:n.az0+C(t,-.5,.5),f=i.story||null,g=f&&f.mass!=null&&f.mass>1.12;for(let b=0;b<h;b++){const m=d+(b===0?C(t,-.12,.12):Math.PI*C(t,.55,1.05)*(t()<.5?1:-1));if(!zt(m,r,.12))continue;const p=new ae(Math.cos(m),0,Math.sin(m)).transformDirection(r.F),v=b===0,M=v?g?5:4:2+(t()<.35?1:0);for(let w=0;w<M;w++){const T=1/pe**(w*(v?.55:.75)),S=(w-(M-1)*.35)*C(t,.1,.32)*(w%2?1:-1.15)+C(t,-.1,.1),y=C(t,-.22,.28)+w*C(t,-.08,.1),x=o.clone().multiplyScalar(.08+y*.4).addScaledVector(l,Math.cos(m+S)).addScaledVector(c,Math.sin(m+S)).normalize(),A=C(t,.5,.82)*T*(v?1.15:.62),D=C(t,.85,1.7)*(v?1.1:.8)*(1.05-w*.06),L=(r.radius||e)*(.86+w*.035)*C(t,.9,1.08);u.push(...ma({R:L,c:x,outline:U=>A*(.52+.48*Math.pow(Math.max(0,Math.cos(U)),.95+w*.1)),s0:.06+w*.025,s1:.88-w*.035,psi0:m+S-D*.5,psiSpan:D,lift:U=>(.025+.03*w)*Math.sin(Math.PI*U)-.02*w*U,thick:U=>a[Math.min(w,2)]*(.6+.75*Math.sin(Math.PI*U))*(v?1.2:.9)*(1.1-w*.1),segS:s?4:7,segP:s?10:16}))}if(!v)continue;const _=Pt(r,m,r.radius*.99),E=new ae(-Math.sin(m),0,Math.cos(m)).transformDirection(r.F);if(u.push(Ns(_.clone().addScaledVector(p,a[0]*.4).addScaledVector(o,C(t,-.5,.5)*a[0]),E,o,r.radius*C(t,.18,.34),a[0]*C(t,1.35,2),a[1]*C(t,1.05,1.55))),t()<.55){const w=_.clone().addScaledVector(p,-r.radius*C(t,.28,.5)).addScaledVector(o,r.radius*C(t,.22,.45)*(t()<.5?1:-1));u.push(Lo(_.clone().addScaledVector(p,a[1]*.25),w,a[2]*1.2,{bow:E.clone().multiplyScalar(a[2]*C(t,.5,1.2)),endScale:.26}))}}return u}function ZS(i){const{rnd:e,G:t,T:n}=i,a=En(i);if(!a)return[];const s=i.dominantAz!=null?i.dominantAz:t.az0,r=1+(e()<.4?1:0),o=[],l=hn(e,.22);for(let c=0;c<r;c++){const u=s+(c?Math.PI*C(e,.6,1)*(e()<.5?1:-1):C(e,-.2,.2));if(!zt(u,a,.2))continue;const h=C(e,.55,1)*(c?.75:1.15),d=u-h/2,f=u+h/2,{geo:g}=Ic(i,{F:a.F,radius:a.radius*C(e,1.03,1.12),gap:ve-(f-d),phase:d-(ve-(f-d))/2,y:a.y||null,profile:Rs.oct,section:b=>{const m=jt(b,.18,.08)*l(b)*(c?.85:1.2);return[n[1]*1.25*m,n[0]*.75*m]}});o.push(g)}return o}function QS(i){const{R:e,rnd:t,G:n,T:a,perf:s}=i,r=i.ring;if(!r&&!i.shell)return[];const o=i.axis||r?.axis||new ae(0,1,0),l=i.dominantAz!=null?i.dominantAz:n.az0,c=2+(t()<.45?1:0),u=[],{t1:h,t2:d}=Vo(o);for(let f=0;f<c;f++){const g=l+(f-(c-1)*.35)*C(t,.45,.85)+C(t,-.12,.12),b=o.clone().multiplyScalar(.12+(f?.06:0)).addScaledVector(h,Math.cos(g)).addScaledVector(d,Math.sin(g)).normalize(),m=C(t,.55,.85)*(f===0?1.2:.78);u.push(...ma({R:(r?r.radius:e)*(.9+f*.03),c:b,outline:p=>m*(.58+.42*Math.pow(Math.max(0,Math.cos(p)),1.05+f*.1)),s0:.08,s1:.92,psi0:g-C(t,.55,.85),psiSpan:C(t,1,1.45),lift:p=>.04*Math.sin(Math.PI*p),thick:p=>a[Math.min(f,2)]*(.55+.75*Math.sin(Math.PI*p))*(f===0?1.25:.9),segS:s?4:7,segP:s?8:14})),f===0&&t()<.7&&u.push(...ma({R:(r?r.radius:e)*.72,c:b,outline:p=>m*.7*(.5+.5*Math.pow(Math.max(0,Math.cos(p+.25)),1.15)),s0:.12,s1:.8,psi0:g-.45,psiSpan:.95,lift:p=>.02*Math.sin(Math.PI*p)-.015*p,thick:p=>a[2]*pe*(.45+.65*Math.sin(Math.PI*p)),segS:s?4:6,segP:s?6:12}))}return u}function $S(i){const{rnd:e,G:t,T:n,perf:a}=i,s=En(i);if(!s)return[];const r=i.dominantAz!=null?i.dominantAz:t.az0+C(e,-.5,.5),o=e()<.45?1:2,l=[];for(let c=0;c<o;c++){const u=C(e,.55,1.05),h=r+(c?Math.PI*C(e,.55,.95)*(e()<.5?1:-1):C(e,-.15,.15)),d=h-u/2,f=h+u/2;if(!zt(d,s,.08)||!zt(f,s,.08))continue;const g=Pt(s,d,s.radius*.96),b=Pt(s,f,s.radius*.96),m=g.clone().add(b).multiplyScalar(.5).normalize(),p=s.axis.clone().multiplyScalar(g.distanceTo(b)*C(e,.22,.42)*(c?.75:1.15)),v=[];for(let _=0;_<=14;_++){const E=_/14;v.push(g.clone().lerp(b,E).addScaledVector(p,Math.sin(Math.PI*E)).addScaledVector(m,g.distanceTo(b)*.08*Math.sin(Math.PI*E)))}const M=new ae().crossVectors(b.clone().sub(g),s.axis).normalize();l.push(...ui(i,v,{modules:1,segs:a?10:20,up:()=>M,profile:"oct",section:_=>{const E=jt(_,.16,.12)*(c?.85:1.15);return[n[1]*1.1*E,n[0]*pe*.9*E]}}))}return l}function e2(i){const{rnd:e,G:t,T:n,perf:a}=i,s=En(i);if(!s)return[];const r=t.az0+Math.PI*.7;if(!zt(r,s,.3))return[];const o=Pt(s,r,s.radius*.97),l=new ae(Math.cos(r),0,Math.sin(r)).transformDirection(s.F),c=new ae().crossVectors(s.axis,l).normalize(),u=s.radius*C(e,.5,.7),h=[];for(const d of[-1,1]){const f=[];for(let g=0;g<=20;g++){const b=g/20,m=b*Math.PI*2;f.push(o.clone().addScaledVector(l,-b*u*.7).addScaledVector(s.axis,Math.sin(m)*u*.12*d).addScaledVector(c,Math.cos(m)*u*.12*d))}h.push(...ui(i,f,{modules:1,segs:a?12:22,up:()=>s.axis,profile:"oct",section:g=>{const b=jt(g,.15,.1)*Go(g,.15);return[n[3]*b,n[3]*pe*b]}}))}return h}function t2(i){const{rnd:e,G:t,T:n,perf:a}=i,s=En(i);if(!s)return[];const r=i.dominantAz!=null?i.dominantAz:t.az0,o=[],l=3+(e()<.5?1:0)+(e()<.3?1:0),c=C(e,1.4,2.2);for(let h=0;h<l;h++){const d=(h+.5)/l,f=r-c/2+d*c+C(e,-.08,.08)+h*.17%.12;if(!zt(f,s,.12))continue;const g=(h%2?-1:1)*(e()<.7?1:-1),b=Math.PI*C(e,.35,.55)*(h===Math.floor(l/2)?1.2:.85),m=new ae(Math.cos(f),0,Math.sin(f)).transformDirection(s.F),p=s.axis.clone().multiplyScalar(g),v=Pt(s,f).sub(m.clone().multiplyScalar(s.radius*.02)),M=[];for(let w=0;w<=14;w++){const T=w/14*b;M.push(v.clone().addScaledVector(m,Math.cos(T)*s.radius*.99).addScaledVector(p,Math.sin(T)*s.radius*.99))}const _=new ae().crossVectors(m,p).normalize(),E=h===Math.floor(l/2)?1.35:C(e,.7,1.05);o.push(...ui(i,M,{modules:1,segs:a?10:18,up:()=>_,profile:"oct",section:w=>{const T=Go(w,.12)*E;return[n[2]*1.15*T,n[1]*.85*T]}}))}const u=4+(e()<.5?2:0);for(let h=0;h<u;h++){const d=(h+C(e,.1,.9))/u,f=r-c*.45+d*c*.9+C(e,-.1,.1);if(!zt(f,s,.1))continue;const g=Pt(s,f,s.radius*C(e,1,1.06)),b=new ae(Math.cos(f),0,Math.sin(f)).transformDirection(s.F),m=new ae(-Math.sin(f),0,Math.cos(f)).transformDirection(s.F),p=1/pe**(h%3),v=C(e,-.35,.35),M=m.clone().applyAxisAngle(b,v),_=s.axis.clone().applyAxisAngle(b,C(e,-.2,.2));o.push(Ns(g.clone().addScaledVector(b,n[1]*C(e,.3,1)*p).addScaledVector(s.axis,C(e,-.7,.9)*n[0]),M,_,s.radius*C(e,.11,.22)*p*(h===0?1.55:1.15),n[0]*C(e,.85,1.45)*p,n[1]*C(e,.7,1.25)*p))}return o}function n2(i){const{rnd:e,G:t,T:n}=i,a=En(i);if(!a)return[];const s=i.dominantAz!=null?i.dominantAz:t.az0,r=4+(e()<.45?1:0),o=C(e,1.2,2),l=[];let c=s-o/2;for(let u=0;u<r;u++){const h=o/r*C(e,.7,1.35),d=c,f=c+h;if(c=f+C(e,.02,.08),!zt((d+f)/2,a,.1))continue;const g=u%2?1:-1,b=a.radius*(1.02+g*C(e,.01,.035));l.push(...du(i,a,d,f,b,m=>{const p=jt(m,.2,.12),v=1+.4*Math.abs(2*m-1);return[n[2]*pe*.9*p*v,n[1]*.75*p]},"oct"))}return l}function i2(i){const{rnd:e,G:t,T:n,perf:a}=i,s=En(i);if(!s)return[];const r=i.dominantAz!=null?i.dominantAz:t.az0,o=2+(e()<.4?1:0)+(e()<.25?1:0),l=[];for(let c=0;c<o;c++){const u=C(e,.8,1.6),h=r+C(e,-.7,.7)+c*.35,d=s.radius*C(e,.92,1.08),f=s.radius*C(e,.75,.95),g=[],b=2+(e()<.5?1:0);for(let m=0;m<=16;m++){const p=m/16,v=h+(p-.5)*u,M=Math.floor(p*b)/b,_=d+(f-d)*M+(f-d)*.15*Math.sin(Math.PI*(p*b%1));s.axis.clone().multiplyScalar(C(e,-.08,.08)*s.radius*Math.sin(Math.PI*p));const E=Math.sin(c*2.7+m*.9)*n[2]*.8;g.push(Pt(s,v,_).addScaledVector(s.axis,E))}l.push(...ui(i,g,{modules:1,segs:a?10:18,up:()=>s.axis,profile:"oct",section:m=>{const p=jt(m,.14,.15)*(c===0?1.2:.85);return[n[3]*1.1*p,n[3]*pe*p]}}))}return l}function a2(i){const{R:e,rnd:t,G:n,T:a}=i,s=ks(i),r=hu(i);if(!i.ring){const g=wn(C(t,-.05,.05),C(t,0,ve)),{geos:b,ring:m}=vn(s,{F:g,radius:e*1.14,gap:C(t,.55,.9),phase:n.az0,profile:r,kit:null,modules:8,joint:.018,section:(p,v,M)=>{const _=Jt(p,.08,.2);return Zt(M,a[2]*pe*_,a[1]*.85*_)}});return i.ring=m,b}const o=i.ring,l=(o.a0+o.a1)/2+Math.PI/2,u=o.F.clone().setPosition(0,0,0).multiply(new we().makeRotationY(-l)).multiply(new we().makeRotationX((i.orbitTilt?C(t,...i.orbitTilt):C(t,.4,.7))*(t()<.5?1:-1))).multiply(new we().makeRotationY(l)),h=o.virtual?e/pe:o.radius/pe,{geos:d,ring:f}=vn(s,{F:u,radius:h,gap:C(t,.5,.85),phase:o.a0+Math.PI,profile:r,kit:null,modules:6,joint:.02,section:(g,b,m)=>{const p=Jt(g,.08,.18);return Zt(m,a[2]*p,a[2]*pe*.7*p)}});return i.inner=f,d}function s2(i){const{R:e,rnd:t,G:n,T:a}=i,s=ks(i),r=i.axis,o=new en().setFromUnitVectors(new ae(0,1,0),r),l=new we().makeRotationFromQuaternion(o).multiply(new we().makeRotationX(C(t,.12,.28))),{geos:c,ring:u}=vn(s,{F:l,radius:e*1.15,gap:C(t,1,1.6),phase:n.az0,profile:hu(i),kit:null,modules:8,joint:.016,section:(h,d,f)=>{const g=Jt(h,.07,.15);return Zt(f,a[2]*g,a[1]*.7*g)}});return i.ring=u,c}function r2(i){const{rnd:e,G:t,T:n}=i,a=En(i);if(!a)return[];const s=Math.max(6,Math.min(t.fold*2,10)),r=ve/s*C(e,.55,.85),o=[],l=[1.04,1.04/pe,1.04/(pe*pe)];return ba(t,s).forEach((c,u)=>{if(!zt(c,a,.1))return;const h=c-r/2,d=c+r/2,f=u%l.length,g=a.radius*l[f],b=n[1]*(f===0?1.35:1/Math.sqrt(pe));if(o.push(...du(i,a,h,d,g,m=>{const p=Jt(m,.1,.12);return[b*.85*p,n[0]*(.85+.25*(1-f/l.length))*p]})),f===0&&u%2===0){const m=Pt(a,c,g*1.02),p=new ae(-Math.sin(c),0,Math.cos(c)).transformDirection(a.F),v=new ae(Math.cos(c),0,Math.sin(c)).transformDirection(a.F);o.push(Ns(m.clone().addScaledVector(v,n[1]*.35),p,a.axis,a.radius*r*C(e,.28,.42),n[0]*C(e,.9,1.4),n[1]*C(e,.7,1.1)))}}),o}function o2(i){const{R:e,rnd:t,G:n,T:a,perf:s}=i,r=En(i);if(!r)return[];const o=ks(i),l=i.inner?i.inner.radius:e/(pe*pe),c=Math.min(n.fold,4),u=[];for(const h of ba(n,c)){if(!zt(h,r,.15))continue;const d=Pt(r,h,r.radius*.99),f=Pt(r,h,l),g=[d,d.clone().lerp(f,.5).addScaledVector(r.axis,(t()<.5?1:-1)*a[1]*.3),f],b=new ae().crossVectors(r.axis,f.clone().sub(d)).normalize();u.push(...ui(o,g,{modules:2,kit:null,joint:.02,segs:s?6:12,up:()=>b,profile:hu(i),section:(m,p)=>{const v=Jt(m,.1,.25);return Zt(p,a[2]*v,a[2]*pe*.6*v)}}))}return u}function l2(i){const{G:e,T:t,perf:n}=i,a=En(i);if(!a||a.ecc)return[];const s=ks(i),r=e.fold,o=2,l=[],c=ba(e,r);for(let u=0;u<r;u++){const h=c[u],d=c[(u+o)%r];if(!zt(h,a,.1)||!zt(d,a,.1))continue;const f=Pt(a,h,a.radius*.96),g=Pt(a,d,a.radius*.96),b=f.clone().add(g).multiplyScalar(.5).addScaledVector(a.axis,f.distanceTo(g)*.04);for(const[m,p]of[[f,b],[b,g]]){const v=[m,m.clone().lerp(p,.5),p],M=new ae().crossVectors(p.clone().sub(m),a.axis).normalize();l.push(...ui(s,v,{modules:1,kit:null,segs:n?5:8,up:()=>M,profile:"oct",section:_=>{const E=Jt(_,.15,.35);return[t[3]*pe*E,t[3]*E]}}))}}return l}function c2(i){const{rnd:e,G:t,T:n}=i,a=En(i);if(!a)return[];const s=t.fold*3,r=ve/s*.55,o=[];return C(e,.02,.04)*a.radius,ba(t,s).forEach((l,c)=>{if(!zt(l,a,.08))return;const u=l-r/2,h=l+r/2,d=a.radius*(1.02+c%3*.008);o.push(...du(i,a,u,h,d,f=>{const g=Jt(f,.2,.1),b=1+.35*Math.abs(2*f-1);return[n[3]*pe*g*b,n[2]*.9*g]}))}),o}function u2(i){const{rnd:e,G:t,T:n}=i,a=En(i);if(!a)return[];const s=[],r=Math.min(t.fold,7);for(const o of ba(t,r)){if(!zt(o,a,.2))continue;const l=Pt(a,o,a.radius*1.02),c=new ae(Math.cos(o),0,Math.sin(o)).transformDirection(a.F),u=new ae(-Math.sin(o),0,Math.cos(o)).transformDirection(a.F);s.push(Ns(l.clone().addScaledVector(c,n[1]*.15),u,a.axis,a.radius*C(e,.14,.22),n[2]*.45,n[1]*.55)),s.push(...du(i,a,o-.22/2,o+.22/2,a.radius*1.035,d=>{const f=Jt(d,.25,.2);return[n[3]*f,n[2]*pe*f]},"oct"))}return s}function h2(i){const{rnd:e,G:t,T:n}=i,a=En(i);if(!a)return[];const s=[],r=Math.min(t.fold*2,10);for(let o=0;o<r;o++){const l=t.az0+o*Nd;if(!zt(l,a,.1))continue;const c=Pt(a,l,a.radius*C(e,.98,1.04)),u=new ae(Math.cos(l),0,Math.sin(l)).transformDirection(a.F),h=new ae(-Math.sin(l),0,Math.cos(l)).transformDirection(a.F);s.push(Ns(c.clone().addScaledVector(u,n[3]*.35),h,a.axis,a.radius*C(e,.12,.22),n[3]*C(e,.35,.55),n[2]*C(e,.28,.45)))}return s}function d2(i){const{rnd:e,G:t,T:n}=i,a=En(i);if(!a)return[];const s=ks(i),r=C(e,.9,1.4),{geos:o}=vn(s,{F:a.F,radius:a.radius*C(e,1.06,1.12),gap:r,phase:t.az0+.4,y:a.y||null,profile:"blade",kit:null,modules:10,joint:.012,section:(l,c,u)=>{const h=Jt(l,.05,.3);return Zt(u,n[1]*1.1*h,n[3]*pe*h)}});return o}function f2(i){const{R:e,G:t,T:n,perf:a}=i,s=En(i);if(!s)return[];const r=ks(i),o=i.inner?i.inner.radius:e/(pe*Math.sqrt(pe)),l=Math.min(t.fold,5),c=[],u=ba(t,Math.max(l*2,t.fold));for(let h=0;h<l;h++){const d=u[Math.floor((h+.5)*u.length/l)%u.length];if(!zt(d,s,.08))continue;const f=Pt(s,d,s.radius*.985),g=Pt(s,d,o),b=new ae(-Math.sin(d),0,Math.cos(d)).transformDirection(s.F),m=f.clone().lerp(g,.5).addScaledVector(b,(h%2?1:-1)*(s.radius-o)*.18);for(const[p,v]of[[f,m],[m,g]]){const M=[p,p.clone().lerp(v,.5),v],_=new ae().crossVectors(v.clone().sub(p),s.axis).normalize();c.push(...ui(r,M,{modules:1,kit:null,segs:a?4:7,up:()=>_,profile:"oct",section:E=>{const w=Jt(E,.2,.4);return[n[3]*w,n[3]*1.1*w]}}))}}return c}const ln={orbitalRing:{id:"orbitalRing",label:"轨道环",set:"soft",density:"line",build:GS},equatorRing:{id:"equatorRing",label:"赤道环",set:"soft",density:"line",build:KS},starChords:{id:"starChords",label:"星形弦索",set:"soft",density:"line",build:VS},pylons:{id:"pylons",label:"拱形塔柱",set:"soft",density:"line",build:WS},meridianRibs:{id:"meridianRibs",label:"悬挑经肋",set:"soft",density:"line",build:jS},spiralArm:{id:"spiralArm",label:"对数螺旋臂",set:"soft",density:"line",build:qS},counterShell:{id:"counterShell",label:"副壳叶",set:"soft",density:"surface",build:XS},softFilament:{id:"softFilament",label:"天线桁架",set:"soft",density:"line",build:YS},hullStack:{id:"hullStack",label:"叠层船体",set:"soft",density:"surface",build:JS},cuspBand:{id:"cuspBand",label:"软角装甲带",set:"soft",density:"surface",build:ZS},petalFan:{id:"petalFan",label:"船体瓣块",set:"soft",density:"surface",build:QS},drapeArc:{id:"drapeArc",label:"峡谷拱肋",set:"soft",density:"surface",build:$S},braidTendril:{id:"braidTendril",label:"编织卷须",set:"soft",density:"line",build:e2},ribPanels:{id:"ribPanels",label:"脊肋镶板",set:"soft",density:"surface",build:t2},creaseBand:{id:"creaseBand",label:"折纸棱带",set:"soft",density:"surface",build:n2},traceWeb:{id:"traceWeb",label:"迹线网",set:"soft",density:"line",build:i2},hardOrbital:{id:"hardOrbital",label:"硬轨环",set:"hard",density:"line",build:a2},hardEquator:{id:"hardEquator",label:"硬赤道环",set:"hard",density:"line",build:s2},armorPlates:{id:"armorPlates",label:"层叠装甲板",set:"hard",density:"surface",build:r2},stationRibs:{id:"stationRibs",label:"环站肋",set:"hard",density:"line",build:o2},trussWeb:{id:"trussWeb",label:"桁架网",set:"hard",density:"line",build:l2},chevronBand:{id:"chevronBand",label:"人字舷带",set:"hard",density:"surface",build:c2},bevelPanels:{id:"bevelPanels",label:"斜切面板",set:"hard",density:"surface",build:u2},destroyerPlates:{id:"destroyerPlates",label:"舰体装甲片",set:"hard",density:"surface",build:h2},cycleRail:{id:"cycleRail",label:"光轮导轨",set:"hard",density:"line",build:d2},hexLattice:{id:"hexLattice",label:"六角格架",set:"hard",density:"line",build:f2}},j0=Object.keys(ln);j0.filter(i=>ln[i].set==="soft");j0.filter(i=>ln[i].set==="hard");const Do={ribbon:{id:"ribbon",label:"带式",family:"ribbon",major:{kit:"band",profile:"band"},T0:.22,joint:.85,bridges:["arch","twist","skin"],clamp:"band_B",pod:"pod_ribbon"},deck:{id:"deck",label:"甲板式",family:"deck",major:{kit:"deck",profile:"deck"},T0:.23,joint:.65,bridges:["arch","catenary","skin","truss"],clamp:"deck_B",pod:"pod_deck"},blade:{id:"blade",label:"刃式",family:"blade",major:{kit:"blade",profile:"blade"},T0:.2,joint:1.1,bridges:["twin","arch","truss","twist"],clamp:"blade_A",pod:"pod_blade"}},p2=Object.keys(Do);function po(i,e,{modules:t=4}={}){const n=e.pts;if(!n||n.length<2)return[];const a=e.weight||(e.maj?"maj":"min"),s=!!(i.gesture&&String(i.gesture).startsWith("glyph")),r=s?a==="maj"?1.48:a==="sec"?1.18:.98:1,o=(a==="maj"?1:a==="sec"?1/pe:1/(pe*pe))*r,l=i.T[0]*o,c=i.T[Math.min(2,i.T.length-1)]*o,u=i.axis?i.axis.clone():new ae(0,1,0),h=!!(e.closed||e.radius!=null||n.length>=12),d=n.length<=3?1:a==="maj"?h?t+2:t+1:Math.max(2,t),f=e.segs||(i.perf||i.multi?n.length<=3?8:36:n.length<=3?12:h?88:64),g=e.nrm||null,b=g?e.upMode==="hoop"?(E,w)=>{const T=w.clone().addScaledVector(g,-w.dot(g));return T.lengthSq()>1e-12?T.normalize():g}:()=>g:()=>u,m=Dr(n,b);i.style;const p=h?"deck":"band",v=(E,w)=>(T,S)=>{const y=jt(T,e.endLen??.08,e.endTip??.04),x=s&&a==="maj"?1.35*E:s&&a==="sec"?1.15*E:E,A=s?h?1.32*w:1.1*w:w,[D,L]=Zt(S,l*1.35*y*x,c*2.1*y*x*A);return[D,L]},M={profile:p,kit:null,glyphSeg:a,modules:d,joint:.004,segs:f,section:i.glyphPart?v(...i.glyphPart==="ribbon"?[.7,1.4]:i.glyphPart==="blade"?[1.18,.6]:[1,1]):v(1,1)},{geos:_}=ga(i,m,M);for(const E of _)E.userData.__skel={sub:"main"};if(s&&h&&a==="maj"&&n.length>=8&&(!i.compVariant||e.stack)){const E=(g||u).clone().normalize().multiplyScalar(l*1.55),w=n.map(y=>y.clone().add(E)),T=Dr(w,b),S=ga(i,T,{profile:p,kit:null,glyphSeg:"maj",modules:Math.max(2,d-1),joint:.004,segs:Math.max(24,Math.floor(f*.75)),section:v(.78,.92)});for(const y of S.geos)y.userData.__skel={sub:"underRibbon"};_.push(...S.geos)}return _}function m2(i,e){const t=new ae(0,0,1).transformDirection(i.F),n=e.q,a=i.rings.slice(e.ringStart,e.ringStart+e.ringN);i.rings=(a.length?a:i.rings.slice(0,e.ringN)).map((r,o)=>{const l=new en().setFromAxisAngle(t,e.phase+o*e.phaseStep);return{...r,pts:r.pts.map(c=>c.clone().applyQuaternion(l).applyQuaternion(n))}});const s=r=>{const o=r[0],c=r[r.length-1].clone().sub(o),u=c.length();if(u<1e-6)return!0;c.divideScalar(u);let h=0;for(const d of r){const f=d.clone().sub(o);h=Math.max(h,f.addScaledVector(c,-f.dot(c)).length())}return h>=.06*u};return i.paths=i.paths.filter(r=>r.pts&&r.pts.length>3&&s(r.pts)).map(r=>({...r,pts:r.pts.map(o=>o.clone().applyQuaternion(n))})),i.axis=i.axis.clone().applyQuaternion(n),i.sockets=i.sockets.map(r=>({...r,P:r.P.clone().applyQuaternion(n),N:r.N.clone().applyQuaternion(n),T:r.T.clone().applyQuaternion(n)})),i.F=new we().makeRotationFromQuaternion(n).multiply(i.F),i.ring={...i.ring,F:i.F,axis:i.axis},i}function Br(i,e){const t=Jy(e,i.R,{az0:i.G?.az0??0,perf:!!i.perf}),n=i.compVariant||null;if(n&&n.form)return g2(i,e,n);n&&m2(t,n),i.axis=t.axis;const a=[],s=t.paths.filter(b=>b.weight==="maj"||b.maj),r=t.paths.filter(b=>b.weight==="sec"),o=t.paths.filter(b=>b.weight==="min"||!b.maj&&b.weight!=="sec"&&b.weight!=="maj"),l=s.length?s:r.slice(0,Math.ceil(r.length*.55)),c=s.length?r:r.slice(l.length),u=n?Math.min(t.rings.length,n.ringN):Math.min(t.rings.length,i.multi||i.perf?4:6);for(let b=0;b<u;b++){const m=t.rings[b];for(const p of po(i,m,{modules:m.weight==="maj"?8:6}))p.userData.__src={group:"ring",index:b,weight:m.weight,glyph:e},a.push(p)}const h=n?Math.min(l.length,n.bodyN):i.multi||i.perf?Math.min(l.length,12):Math.min(l.length,18);for(let b=0;b<h;b++)for(const m of po(i,l[b],{modules:i.perf?3:6}))m.userData.__src={group:"body",index:b,weight:l[b].weight,glyph:e},a.push(m);const d=n?Math.min(c.length,n.midN):i.multi||i.perf?Math.min(c.length,6):Math.min(c.length,10);for(let b=0;b<d;b++)for(const m of po(i,c[b],{modules:3}))m.userData.__src={group:"mid",index:b,weight:c[b].weight,glyph:e},a.push(m);const f=n?0:i.multi||i.perf?Math.min(o.length,2):Math.min(o.length,4);for(let b=0;b<f;b++)for(const m of po(i,o[b],{modules:1}))m.userData.__src={group:"fine",index:b,weight:o[b].weight,glyph:e},a.push(m);const g=[];return{geos:a,ring:t.ring,axis:t.axis,label:"glyph"+e[0].toUpperCase()+e.slice(1),glyph:e,sockets:t.sockets,instances:g}}function g2(i,e,t){const n=Zy(t.form,i.R,{phase:t.fphase,k:t.k,n:64}),a=t.q,s=u=>u.clone().applyQuaternion(a),r=s(new ae(0,1,0));i.axis=r;const o=[];for(let u=0;u<n.members.length;u++){const h=n.members[u],d={...h,pts:h.pts.map(s),nrm:s(h.nrm).normalize(),segs:i.perf?40:72,endLen:.05,endTip:.3};for(const f of po(i,d,{modules:h.weight==="maj"?8:5}))f.userData.__src={group:"form",index:u,weight:h.weight,glyph:e},o.push(f)}const l=new we().makeRotationFromQuaternion(a),c=[];for(let u=0;u<8;u++){const h=t.fphase+u/8*Math.PI*2,d=s(new ae(Math.cos(h)*i.R,Math.sin(h)*i.R,0));c.push({P:d,N:d.clone().normalize(),T:r.clone()})}return{geos:o,ring:{F:l,axis:r,radius:i.R,a0:0,a1:Math.PI*2,closed:!0,virtual:!0},axis:r,label:"glyph"+e[0].toUpperCase()+e.slice(1),glyph:e,sockets:c,instances:[]}}function b2(i){return Br(i,"orrery")}function v2(i){return Br(i,"radiate")}function x2(i){return Br(i,"geodesic")}function _2(i){return Br(i,"soccer")}function M2(i){return Br(i,"latlong")}function y2(i){return Br(i,"cloud")}const Ui={glyphOrrery:{id:"glyphOrrery",label:"glyphOrrery",build:b2,native:"ribbon",tStep:.75,w:2.4,tags:["disc","cage"],core:[],extra:[],hardCore:[],hardExtra:[],glyph:"orrery"},glyphRadiate:{id:"glyphRadiate",label:"glyphRadiate",build:v2,native:"blade",tStep:.75,w:2.2,tags:["shell","cage"],core:[],extra:[],hardCore:[],hardExtra:[],glyph:"radiate"},glyphGeodesic:{id:"glyphGeodesic",label:"glyphGeodesic",build:x2,native:"ribbon",tStep:.75,w:2.3,tags:["shell","cage"],core:[],extra:[],hardCore:[],hardExtra:[],glyph:"geodesic"},glyphSoccer:{id:"glyphSoccer",label:"glyphSoccer",build:_2,native:"deck",tStep:.75,w:2.1,tags:["shell","cage"],core:[],extra:[],hardCore:[],hardExtra:[],glyph:"soccer"},glyphLatlong:{id:"glyphLatlong",label:"glyphLatlong",build:M2,native:"ribbon",tStep:.75,w:2.2,tags:["shell","disc"],core:[],extra:[],hardCore:[],hardExtra:[],glyph:"latlong"},glyphCloud:{id:"glyphCloud",label:"glyphCloud",build:y2,native:"blade",tStep:.75,w:2,tags:["shell","disc"],core:[],extra:[],hardCore:[],hardExtra:[],glyph:"cloud"},lotusShell:{id:"lotusShell",label:"层叠壳",build:LS,native:"blade",tStep:0,w:.52,tags:["shell"],core:["ribPanels"],extra:["hullStack","creaseBand","petalFan"],hardCore:["armorPlates"],hardExtra:["bevelPanels","chevronBand","destroyerPlates"]},coralDelta:{id:"coralDelta",label:"分叉盘",build:DS,native:"deck",tStep:0,w:.48,tags:["disc"],core:[],extra:["hullStack","traceWeb","drapeArc","softFilament"],hardCore:[],hardExtra:["destroyerPlates","trussWeb","armorPlates"]},dropletVeil:{id:"dropletVeil",label:"变径壳带",build:IS,native:"ribbon",tStep:-.5,w:.46,tags:["shell"],core:[],extra:["hullStack","ribPanels","creaseBand","cuspBand"],hardCore:["bevelPanels"],hardExtra:["armorPlates","destroyerPlates"]},nautilusShell:{id:"nautilusShell",label:"对数螺壳",build:FS,native:"ribbon",tStep:0,w:.5,tags:["shell","disc"],core:[],extra:["ribPanels","hullStack","traceWeb","spiralArm"],hardCore:["armorPlates"],hardExtra:["bevelPanels","chevronBand"]},drapeWaterfall:{id:"drapeWaterfall",label:"脊谷壳",build:kS,native:"blade",tStep:0,w:.5,tags:["disc","shell"],core:[],extra:["ribPanels","hullStack","creaseBand","traceWeb"],hardCore:["armorPlates"],hardExtra:["bevelPanels","destroyerPlates"]},nestedShells:{id:"nestedShells",label:"嵌套壳",build:NS,native:"ribbon",tStep:0,w:.48,tags:["shell"],core:[],extra:["hullStack","ribPanels","creaseBand","counterShell"],hardCore:["armorPlates"],hardExtra:["bevelPanels","destroyerPlates"]},saddleBand:{id:"saddleBand",label:"鞍形带",build:yS,native:"ribbon",tStep:0,w:.4,tags:["disc","cage"],core:[],extra:["hullStack","creaseBand","ribPanels","cuspBand"],hardCore:[],hardExtra:["armorPlates","chevronBand","bevelPanels"]},mountainShell:{id:"mountainShell",label:"尖脊壳",build:wS,native:"ribbon",tStep:.5,w:.46,tags:["shell"],core:["counterShell"],extra:["hullStack","ribPanels","creaseBand"],hardCore:["armorPlates"],hardExtra:["bevelPanels","destroyerPlates"]},accretionRibbon:{id:"accretionRibbon",label:"环盘带",build:TS,native:"deck",tStep:0,w:.38,tags:["disc"],core:[],extra:["hullStack","ribPanels","traceWeb","creaseBand"],hardCore:[],hardExtra:["destroyerPlates","chevronBand","armorPlates"]},brokenRibbon:{id:"brokenRibbon",label:"断口环带",build:ES,native:"blade",tStep:-.5,w:.36,tags:["disc"],core:[],extra:["hullStack","creaseBand","drapeArc"],hardCore:[],hardExtra:["armorPlates","bevelPanels","destroyerPlates"],orbitTilt:[1.05,1.35],ribCount:1},crossedBands:{id:"crossedBands",label:"交叉环带",build:SS,native:"ribbon",tStep:0,w:.36,tags:["disc","cage"],core:[],extra:["hullStack","ribPanels","creaseBand"],hardCore:[],hardExtra:["armorPlates","chevronBand","bevelPanels"]},spiralWellArm:{id:"spiralWellArm",label:"螺旋臂",build:AS,native:"deck",tStep:0,w:.42,tags:["disc"],core:[],extra:["hullStack","traceWeb","ribPanels"],hardCore:[],hardExtra:["destroyerPlates","armorPlates","chevronBand"]},hyperboloidLantern:{id:"hyperboloidLantern",label:"双曲面壳",build:RS,native:"ribbon",tStep:-.5,w:.44,tags:["shell","disc"],core:[],extra:["hullStack","creaseBand","ribPanels","drapeArc"],hardCore:["bevelPanels"],hardExtra:["armorPlates","destroyerPlates"]},mobiusBand:{id:"mobiusBand",label:"扭转闭环",build:PS,native:"ribbon",tStep:0,w:.42,tags:["shell","disc"],core:[],extra:["hullStack","creaseBand","ribPanels"],hardCore:[],hardExtra:["armorPlates","chevronBand","bevelPanels"]},eccentricOrbit:{id:"eccentricOrbit",label:"偏心环",build:CS,native:"ribbon",tStep:0,w:.36,tags:["disc"],core:[],extra:["hullStack","traceWeb","creaseBand"],hardCore:[],hardExtra:["destroyerPlates","armorPlates","chevronBand"]}},Hp=Object.keys(Ui),Fc={free:{id:"free",label:"自由",tag:null},disc:{id:"disc",label:"盘/带",tag:"disc"},cage:{id:"cage",label:"笼/环",tag:"cage"},shell:{id:"shell",label:"壳/叶",tag:"shell"}},Ji={ruin:{id:"ruin",label:"",gestureBias:{brokenRibbon:1.35,hyperboloidLantern:1.25,eccentricOrbit:1.25,nestedShells:1.1,drapeWaterfall:1.1},preferSoft:["hullStack","creaseBand","drapeArc"],preferHard:["destroyerPlates","bevelPanels"],maxExtra:1,asym:1.35,mass:.85,open:1.3},ascending:{id:"ascending",label:"",gestureBias:{spiralWellArm:1.3,lotusShell:1.25,nautilusShell:1.2,mountainShell:1.15,accretionRibbon:1.1},preferSoft:["hullStack","ribPanels","spiralArm"],preferHard:["cycleRail","chevronBand"],maxExtra:2,asym:1.15,mass:1.15,open:.95},siege:{id:"siege",label:"",gestureBias:{crossedBands:1.3,saddleBand:1.15,mountainShell:1.2,nestedShells:1.15,mobiusBand:1.1},preferSoft:["hullStack","creaseBand","ribPanels"],preferHard:["armorPlates","trussWeb","bevelPanels"],maxExtra:2,asym:1.08,mass:1.25,open:.85},garden:{id:"garden",label:"",gestureBias:{coralDelta:1.35,lotusShell:1.25,dropletVeil:1.2,nestedShells:1.15,nautilusShell:1.1},preferSoft:["hullStack","petalFan","traceWeb","counterShell"],preferHard:["bevelPanels"],maxExtra:2,asym:1.25,mass:1,open:1.15},scar:{id:"scar",label:"",gestureBias:{brokenRibbon:1.3,drapeWaterfall:1.25,hyperboloidLantern:1.2,eccentricOrbit:1.15,accretionRibbon:1.1},preferSoft:["creaseBand","drapeArc","ribPanels"],preferHard:["destroyerPlates","trussWeb"],maxExtra:1,asym:1.42,mass:.9,open:1.35},beacon:{id:"beacon",label:"",gestureBias:{mountainShell:1.3,nautilusShell:1.2,lotusShell:1.15,hyperboloidLantern:1.15,saddleBand:1.1},preferSoft:["hullStack","ribPanels","creaseBand"],preferHard:["armorPlates","chevronBand"],maxExtra:2,asym:1.2,mass:1.2,open:.9}},S2=Object.keys(Ji);function q0(i){const e=_i((i^ai("story:role")^790346972)>>>0),t=S2,n=t.map(()=>1);let a=e()*n.reduce((s,r)=>s+r,0);for(let s=0;s<t.length;s++)if(a-=n[s],a<=0)return t[s];return t[0]}const w2=[["drapeArc","braidTendril","softFilament","traceWeb"],["cuspBand","petalFan","creaseBand"],["orbitalRing","equatorRing","hardOrbital","hardEquator"],["armorPlates","destroyerPlates","bevelPanels"],["ribPanels","meridianRibs","stationRibs"]];function X0(i){const e=[],t=new Set;for(const n of i){const a=w2.findIndex(s=>s.includes(n));a>=0&&t.has(a)||(a>=0&&t.add(a),e.push(n))}return e}function Gp(i,{genre:e="free",exclude:t=[],story:n=null}={}){const a=_i((i^ai("gesture:pool")^1374496523)>>>0),s=Fc[e]?.tag||null,r=n&&Ji[n]?Ji[n]:null;let o=Hp.filter(h=>!t.includes(h));o.length||(o=Hp);const l=o.filter(h=>Ia(h));l.length&&a()<.88&&(o=l);const c=o.map(h=>{let d=Ui[h].w*(s&&Ui[h].tags.includes(s)?4:1);return r?.gestureBias?.[h]&&(d*=r.gestureBias[h]),Ia(h)&&(d*=1.35),d});let u=a()*c.reduce((h,d)=>h+d,0);for(let h=0;h<o.length;h++)if(u-=c[h],u<=0)return o[h];return o[o.length-1]}function T2(i,e){const t=_i((i^ai("lang:civ")^2135587861)>>>0),n=Ui[e]?.native||"ribbon";return t()<.65?n:Lr(p2,t)}const Vp=(i,e=8)=>Math.max(0,Math.round(Math.log(e/i)/Math.log(pe)));function E2(i){const e=i.attributes.normal?.array,t=i.attributes.position.array;if(!e)return!1;const n=i.index?i.index.array:null,a=n?n.length:t.length/3;if(!a)return!0;for(let s=0;s<a;s++){const r=(n?n[s]:s)*3;if(!(e[r]*e[r]+e[r+1]*e[r+1]+e[r+2]*e[r+2]>1e-8)||!Number.isFinite(t[r]+t[r+1]+t[r+2]))return!0}return!1}const Dh=i=>i.filter(e=>E2(e)?(e.dispose(),!1):!0),qi={softBodyHardArmor:{id:"softBodyHardArmor",label:"软体硬甲",primaryStyle:"organic",softBias:.35,hardBias:1},hardFrameSoftSkin:{id:"hardFrameSoftSkin",label:"硬骨软肤",primaryStyle:"organic",softBias:.85,hardBias:.95,preferHardFrame:!0},softGestureHardAccent:{id:"softGestureHardAccent",label:"软势硬缀",primaryStyle:"organic",softBias:.9,hardBias:.7},hardGestureSoftAccent:{id:"hardGestureSoftAccent",label:"硬势软缀",primaryStyle:"hard",softBias:.7,hardBias:.85}},Il=Object.keys(qi);function K0(i,e){const t=_i((i^ai("mix:civ:"+(e||""))^739982445)>>>0),n=Ui[e]?.tags||[],a=Il.map(r=>{let o=1;return r==="softBodyHardArmor"&&n.includes("shell")&&(o=2.2),r==="hardFrameSoftSkin"&&n.includes("cage")&&(o=2.2),r==="softGestureHardAccent"&&n.includes("disc")&&(o=1.6),r==="hardGestureSoftAccent"&&n.includes("cage")&&(o=1.4),o});let s=t()*a.reduce((r,o)=>r+o,0);for(let r=0;r<Il.length;r++)if(s-=a[r],s<=0)return Il[r];return Il[0]}const uo=new Set(["equatorRing","hardEquator","orbitalRing","hardOrbital"]),Fl=new Set(["pylons","stationRibs","hexLattice"]);function A2(i,{primaryRings:e=0,sleeveRisk:t=!1,tags:n=[]}={}){let a=i.filter((u,h,d)=>d.indexOf(u)===h);const s=a.filter(u=>uo.has(u)),r=a.filter(u=>Fl.has(u)),o=t||n.includes("cage")||e>=2;if(s.length>1){const u=s.find(h=>h==="orbitalRing"||h==="hardOrbital")||s[0];a=a.filter(h=>!uo.has(h)||h===u)}e>=1&&a.some(u=>uo.has(u))&&(e>=2||o)&&(a=a.filter(u=>!uo.has(u))),(a.some(u=>uo.has(u))||e>=1||o)&&r.length&&(a=a.filter(u=>!Fl.has(u)));const c=a.filter(u=>Fl.has(u));return c.length>1&&(a=a.filter(u=>!Fl.has(u)||u===c[0])),a}function Wp(i){const e=ln[i]?.density;return e==="surface"?2.4:e==="line"?.55:1}function R2(i){const e=i.filter(s=>ln[s]?.density==="surface"),t=i.filter(s=>ln[s]?.density==="line"),n=i.filter(s=>ln[s]&&ln[s].density!=="surface"&&ln[s].density!=="line");let a=null;return t.length&&(a=["softFilament","orbitalRing","cycleRail","spiralArm","chevronBand"].find(r=>t.includes(r))||t[0]),[...e,...a?[a]:[],...n].filter((s,r,o)=>o.indexOf(s)===r)}function P2(i,e){if(!e)return Wp(i);let t=Wp(i);return(e.preferSoft?.includes(i)||e.preferHard?.includes(i))&&(t*=1.28),t}function jp(i,e,t,n){const a=[...i],s=[];for(;s.length<e&&a.length;){const r=a.map(c=>P2(c,n));let o=t()*r.reduce((c,u)=>c+u,0),l=0;for(;l<a.length&&(o-=r[l],!(o<=0));l++);l=Math.min(l,a.length-1),s.push(a.splice(l,1)[0])}return s}function C2(i,e,t,n,a=null){const s=qi[t]||qi.softBodyHardArmor,r=a&&Ji[a]?Ji[a]:null,o=_i((e^ai(i.id+":mix:"+t+":"+(a||"")))>>>0),l=[...i.core||[],...i.extra||[]].filter((m,p,v)=>ln[m]?.set==="soft"&&v.indexOf(m)===p);let c=[...i.hardCore||[],...i.hardExtra||[]].filter((m,p,v)=>ln[m]?.set==="hard"&&v.indexOf(m)===p);if(s.preferHardFrame){const m=["armorPlates","bevelPanels","destroyerPlates","hardOrbital","trussWeb"].filter(p=>c.includes(p));m.length&&(c=[...m,...c.filter(p=>!m.includes(p))])}const u=r?.maxExtra!=null?r.maxExtra:n,h=Math.max(1,Math.min(n,u)+1);let d=0,f=0;if(l.length&&c.length){d=o()<s.softBias?1:o()<.3?2:1,f=o()<s.hardBias||o()<.45?1:0;const m=i.tags||[];for((m.includes("shell")||m.includes("disc"))&&f<1&&(f=1),s.hardBias>=.95&&f<1&&(f=1),r&&(r.mass!=null&&r.mass<.95&&(d=Math.min(d,1)),r.mass!=null&&r.mass>1.15&&f<1&&c.length&&(f=1),r.open!=null&&r.open>1.2&&(f=Math.min(f,1)));d+f>h;)if(d>f&&d>1)d--;else if(f>1)f--;else if(d>1)d--;else break}else l.length?d=Math.min(l.length,o()<.5?1:Math.min(2,h)):c.length&&(f=Math.min(c.length,o()<.5?1:Math.min(2,h)));d=Math.min(d,l.length),f=Math.min(f,c.length);const g=[];for(const m of i.core||[])ln[m]&&!g.includes(m)&&g.push(m);for(const m of i.hardCore||[])ln[m]&&!g.includes(m)&&g.push(m);g.push(...jp(l.filter(m=>!g.includes(m)),d,o,r)),g.push(...jp(c.filter(m=>!g.includes(m)),f,o,r));let b=R2(g.filter((m,p,v)=>v.indexOf(m)===p));return b=X0(b),{chosen:b,mix:s,nSoft:b.filter(m=>ln[m]?.set==="soft").length,nHard:b.filter(m=>ln[m]?.set==="hard").length}}function L2({gesture:i,seed:e,R:t,perf:n,multi:a=!1,lang:s,style:r="organic",mixMode:o=null,center:l=null,maxExtra:c=2,parts:u=null,story:h=null,variant:d=null,civSeed:f=null,starIndex:g=0}){const b=Ui[i]||Ui.saddleBand,m=o&&qi[o]?o:K0(e,b.id),p=qi[m],v=h&&Ji[h]?h:q0(e^ai(b.id)),M=Ji[v],_=r==="hard"?"hard":p.primaryStyle||"organic",E=_i((e^ai(b.id)^ai("story:"+v))>>>0),w=MS(b.id,e),T=w.az0+(E()-.5)*1.2*(M?.asym||1.2),S=s.T0*pe**(b.tStep-Vp(t)),y={R:t,rnd:E,perf:n,multi:!!a,G:w,lang:s,style:_,gesture:b.id,T:W0(S),mix:m,armCount:w.motif==="spiral"?2:1,ribCount:b.ribCount||0,orbitTilt:b.orbitTilt||null,story:M,dominantAz:T};d&&(y.compVariant=d,y.glyphPart=d.part);const x=b.build(y),A=x.dominantAz!=null?x.dominantAz:T;Object.assign(y,{ring:x.ring||null,axis:x.axis,shell:x.shell||null,wellArm:!!x.wellArm,dominantAz:A}),y.ring||En(y);let D,L={mix:p,nSoft:0,nHard:0};if(u&&u.length)D=X0(u.filter(V=>ln[V]));else if(b.glyph||Ia(b.id))D=[],L={mix:p,nSoft:0,nHard:0,chosen:D};else{const V=M?.maxExtra!=null?Math.min(c,M.maxExtra):c;L=C2(b,e,m,V,v),D=L.chosen}D=A2(D,{primaryRings:x.rings&&x.rings.length||(x.ring&&!x.ring.virtual?1:0),sleeveRisk:!!x.sleeveRisk,tags:b.tags||[]}),L={...L,chosen:D,nSoft:D.filter(V=>ln[V]?.set==="soft").length,nHard:D.filter(V=>ln[V]?.set==="hard").length};const U=Dh(x.geos),H=(f??e)>>>0,k=g|0;U.forEach((V,Q)=>{const se=V.userData.__src,G=V.userData.__skel;se&&G?V.userData.memberId=`${H}/star${k}/${b.id}/${se.group}${se.index}/${G.sub}`:V.userData.memberId=`${H}/star${k}/${b.id}/m${Q}`});const z=[],F=[{id:x.label+(y.kitSource==="blender"?"·blender":""),role:"primary",count:U.length,set:_==="hard"?"hard":"soft"}];for(const V of D){const Q=Dh(ln[V].build(y));Q.forEach((se,G)=>{se.userData.memberId=`${V}/m${G}`}),z.push(...Q),F.push({id:V,role:"secondary",set:ln[V].set,count:Q.length})}const j=BS(x),B=x.instances||[];if(l){for(const V of[...U,...z])V.translate(l.x,l.y,l.z);for(const V of j)V.P.add(l);for(const V of B)V.P.add(l)}return{baseGeos:U,partGeos:z,partConfig:F,sockets:j,instances:B,G:w,T:y.T,T0Civ:s.T0*pe**-Vp(t),kitSource:y.kitSource,label:x.label,axis:x.axis,mix:m,primStyle:_,story:v,storyLabel:"",dominantAz:A}}const Ih=["glyphOrrery","glyphGeodesic","glyphRadiate","glyphCloud"],D2=["ribbon","deck","blade"];function qp(i,e,t){let n=Ih.filter(a=>a!==e&&!t.includes(a));return n.length||(n=Ih.filter(a=>a!==e)),n[Math.floor(i()*n.length)%n.length]}function I2(i,e,t){const n=i()*Math.PI*2,a=.4+i()*.55,s=i()*Math.PI*2,r=new ae(Math.cos(n),Math.sin(n),0);return{q:new en().setFromAxisAngle(r,a).multiply(new en().setFromAxisAngle(new ae(0,0,1),s)),tilt:+a.toFixed(3),ringN:2+(i()<.45?1:0),ringStart:i()<.5?0:1,phase:i()*Math.PI*2,phaseStep:.6+i()*1.4,bodyN:2+Math.floor(i()*3),midN:i()<.5?1:2,part:D2[((e>>>0)%3+t)%3]}}function F2(i,e,t,n){let a=Bp.filter(c=>!t.includes(c));a.length||(a=Bp.slice());const s=a[Math.floor(e()*a.length)%a.length];t.push(s);let r=null,o=-1;for(let c=0;c<24;c++){const u=.4+e()*.5,h=e()*Math.PI*2,d=new ae(Math.sin(u)*Math.cos(h),Math.sin(u)*Math.sin(h),Math.cos(u));let f=Math.PI;for(const g of n)f=Math.min(f,Math.acos(Math.min(1,Math.abs(d.dot(g)))));if(f>o&&(o=f,r={n:d,th:u}),f>=.62)break}n.push(r.n);const l=e()*Math.PI*2;return i.q=new en().setFromUnitVectors(new ae(0,0,1),r.n).multiply(new en().setFromAxisAngle(new ae(0,0,1),l)),i.tilt=+r.th.toFixed(3),i.form=s,i.fphase=e()*Math.PI*2,i.k=e(),i}const Io=["single","binary","triangle","hub","kite","chain","arc","cross","scatter","vee","ladder","twinHub"],k2=["arch","twin","twist","catenary","truss","skin"];function N2(i,e,t,n,a,s){const r=k2,o=e/Math.max(a,.001),l=t==="hub"||n==="hub"||t==="primary"||n==="primary",c=t==="hub"&&n==="hub"||t==="primary"&&n==="primary";let u;c?u=["skin","arch","twist"]:o>2.15?u=["catenary","skin","arch"]:o<1.35?u=["twin","twist","arch"]:l&&o>1.6?u=["arch","truss","twist","skin"]:u=["arch","twist","catenary","twin","skin"];const h=u.filter(d=>r.includes(d));return Lr(h.length?h:r,i)}function U2(i,e,t,n,a,s){const r=t[i].center.distanceTo(t[e].center),o=N2(n,r,t[i].role,t[e].role,a);return{a:i,b:e,span:o,dist:r}}function O2(i,e,t=null){const n=_i((i^ai("layout:graph")^625341585)>>>0);let a=t;if(!a||!Io.includes(a)){const m=n();a=m<.26?"single":m<.42?"binary":m<.54?"triangle":m<.66?"hub":m<.76?"scatter":m<.84?"kite":m<.92?"cross":m<.98?"twinHub":"chain"}if(a==="single")return{kind:a,stars:[{center:new ae,radius:e,role:"hub"}],edges:[],planeNormal:new ae(0,1,0)};const s=wn(C(n,.15,.65),C(n,0,ve),C(n,-.28,.28)),r=new ae(0,1,0).transformDirection(s),o=n()*ve,l=(m,p)=>e*(.22+.14/pe**((m-1)%3))*C(n,.88,1.12),c=()=>e*C(n,.78,.92),u=m=>m.map(([p,v])=>U2(p,v,d,n,e)),h=(m,p,v,M)=>Math.max(e*C(n,v,M),(m+p)*1.08);let d=[],f=[];if(a==="chain"){d=[{center:new ae,radius:c(),role:"anchor"}];const p=C(n,1.25,1.85)*(n()<.5?-1:1);let v=new ae,M=o;for(let _=1;_<3;_++){const E=l(_),w=h(d[_-1].radius,E,1,1.28);_>1&&(M+=p);const T=C(n,-.18,.18),S=new ae(Math.cos(M)*w,T*e*.25,Math.sin(M)*w);v=v.clone().add(S),d.push({center:v.clone().applyMatrix4(s),radius:E,role:_===2?"anchor":"satellite"})}return f=[[0,1],[1,2]],n()<.5&&f.push([0,2]),{kind:a,stars:d,edges:u(f),planeNormal:r}}if(a==="arc"){d=[{center:new ae,radius:c(),role:"anchor"}];const p=C(n,1.1,1.6);for(let v=1;v<3;v++){const M=v/2,_=o+(M-.5)*p,E=e*C(n,1,1.28),w=Math.sin(M*Math.PI)*C(n,.12,.35);d.push({center:new ae(Math.cos(_)*E,w*E,Math.sin(_)*E).applyMatrix4(s),radius:l(v),role:v===2?"anchor":"satellite"})}return f=[[0,1],[0,2]],{kind:a,stars:d,edges:u(f),planeNormal:r}}if(a==="cross"){d=[{center:new ae,radius:c(),role:"hub"}];for(let m=0;m<4;m++){const p=o+m*(ve/4)+C(n,-.2,.2),v=l(m+1),M=h(d[0].radius,v,1,1.3),_=C(n,-.28,.28);d.push({center:new ae(Math.cos(p)*Math.cos(_)*M,Math.sin(_)*M,Math.sin(p)*Math.cos(_)*M).applyMatrix4(s),radius:v,role:"satellite"})}return f=[[0,1],[0,2],[0,3],[0,4]],n()<.45&&f.push([1,3]),{kind:a,stars:d,edges:u(f),planeNormal:r}}if(a==="scatter"){const m=Lr([3,3,4],n);d=[{center:new ae,radius:c(),role:"hub"}],f=[];const p=m-1;for(let v=1;v<m;v++){const M=o+(v-1)/p*ve+C(n,-.45,.45)*(ve/p)*.5,_=l(v),E=h(d[0].radius,_,1,1.35),w=C(n,-.4,.4);if(d.push({center:new ae(Math.cos(M)*Math.cos(w)*E,Math.sin(w)*E,Math.sin(M)*Math.cos(w)*E).applyMatrix4(s),radius:_,role:"satellite"}),v===1||n()<.82)f.push([0,v]);else{let T=1,S=1/0;for(let y=1;y<v;y++){const x=d[y].center.distanceTo(d[v].center);x<S&&(S=x,T=y)}f.push([T,v])}}return m>=4&&n()<.35&&f.push([1,2]),f.length||f.push([0,1]),{kind:a,stars:d,edges:u(f),planeNormal:r}}if(a==="vee"){const m=n()<.55?3:4;d=[{center:new ae,radius:c(),role:"hub"}];const p=C(n,1.1,1.7);for(let v=1;v<m;v++){const M=v%2?1:-1,_=Math.ceil(v/2),E=o+M*p*.5*_/Math.ceil((m-1)/2),w=e*C(n,1,1.28)*(.9+.08*_),T=C(n,-.3,.3)*_;d.push({center:new ae(Math.cos(E)*w,T*e*.1,Math.sin(E)*w).applyMatrix4(s),radius:l(v),role:"satellite"})}return f=Array.from({length:m-1},(v,M)=>[0,M+1]),{kind:a,stars:d,edges:u(f),planeNormal:r}}if(a==="ladder"){d=[{center:new ae,radius:c(),role:"hub"}],f=[];const p=e*C(n,.95,1.2),v=e*C(n,.85,1.15);for(let M=0;M<2;M++){for(const w of[-1,1]){o+(w<0?0:Math.PI*C(n,.85,1.15));const T=(M+1)*p*(.9+.15*(w>0?1:0)),S=w*v*.5*C(n,.85,1.15),y=C(n,-.22,.22),x=new ae(Math.cos(o)*T+Math.cos(o+Math.PI/2)*S,y*e*.12,Math.sin(o)*T+Math.sin(o+Math.PI/2)*S).applyMatrix4(s);d.push({center:x,radius:l(d.length),role:"satellite"})}const _=1+M*2,E=_+1;f.push([_,E]),M===0?(f.push([0,_]),f.push([0,E])):(f.push([_-2,_]),f.push([E-2,E]))}return{kind:a,stars:d,edges:u(f),planeNormal:r}}if(a==="twinHub"){const m=e*C(n,1.15,1.4),p=o+Math.PI+C(n,-.25,.25),v=C(n,-.2,.2);d=[{center:new ae,radius:c(),role:"hub"},{center:new ae(Math.cos(p)*Math.cos(v)*m,Math.sin(v)*m,Math.sin(p)*Math.cos(v)*m).applyMatrix4(s),radius:e*C(n,.42,.55),role:"hub"}],f=[[0,1]];const M=n()<.55?1:2;for(let _=0;_<M;_++){const E=C(n,.25,.75),w=d[0].center.clone().lerp(d[1].center,E),T=new ae().crossVectors(d[1].center.clone().sub(d[0].center).normalize(),r).normalize(),S=e*C(n,.55,.85)*(_%2?1:-1),y=C(n,-.35,.35)*e*.2;d.push({center:w.addScaledVector(T,S).addScaledVector(r,y),radius:l(_+2)*.9,role:"satellite"}),f.push([0,d.length-1]),f.push([1,d.length-1])}return{kind:a,stars:d,edges:u(f),planeNormal:r}}const g={binary:2,triangle:3,hub:n()<.55?3:4,kite:4}[a];d=[{center:new ae,radius:c(),role:a==="hub"||a==="binary"?"hub":"primary"}];const b=a==="binary"?[0]:a==="triangle"?[0,C(n,.85,1.45)]:Array.from({length:g-1},(m,p)=>p/(g-1)*ve*C(n,.85,1.05)+C(n,-.25,.25));for(let m=1;m<g;m++){const p=o+b[(m-1)%b.length]+C(n,-.25,.25),v=l(m),M=a==="binary"?h(d[0].radius,v,1.05,1.32):h(d[0].radius,v,1,1.3),_=C(n,-.28,.28),E=new ae(Math.cos(p)*Math.cos(_)*M,Math.sin(_)*M,Math.sin(p)*Math.cos(_)*M).applyMatrix4(s);d.push({center:E,radius:v,role:"satellite"})}return f=a==="binary"?[[0,1]]:a==="triangle"?[[0,1],[1,2],[2,0]]:a==="hub"?d.slice(1).map((m,p)=>[0,p+1]):[[0,1],[0,2],[0,3],[1,2]],a==="kite"&&n()<.3&&f.splice(n()<.5?1:2,1),{kind:a,stars:d,edges:u(f),planeNormal:r}}function B2(i,e,t,n,a,{n:s=48,sway:r=0,side:o=null,bow:l=null,handle:c=.42}={}){const u=t.clone().sub(i).normalize(),h=e.clone().multiplyScalar(.92).addScaledVector(u,.08).normalize(),d=n.clone().multiplyScalar(.92).addScaledVector(u,-.08).normalize(),f=a*c,g=i.clone().addScaledVector(h,f).add(l||new ae),b=t.clone().addScaledVector(d,f).add(l||new ae),m=[];for(let p=0;p<=s;p++){const v=p/s,M=1-v,_=i.clone().multiplyScalar(M*M*M).addScaledVector(g,3*M*M*v).addScaledVector(b,3*M*v*v).addScaledVector(t,v*v*v);o&&r&&_.addScaledVector(o,r*Math.sin(Math.PI*v)*Math.sin(ve*v)),m.push(_)}return m}function z2(i,e){const t=hn(i,e?.04:.1);return e?n=>(.58+.62*Math.pow(Math.abs(2*n-1),2.6))*t(n):n=>1.55*(.52+.72*Math.pow(Math.abs(2*n-1),4.8))*t(n)}function Xp(i,e,t,n,a,s,r){const{rnd:o,T:l}=i,c=t.center.clone().sub(e.center).normalize(),u=zp(e,c,s),h=zp(t,c.clone().negate(),r),d=Math.min(e.radius*.03,Math.max(e.radius*.01,u.P.distanceTo(e.center)*.04)),f=Math.min(t.radius*.03,Math.max(t.radius*.01,h.P.distanceTo(t.center)*.04)),g=u.P.clone().addScaledVector(u.N,-d),b=h.P.clone().addScaledVector(h.N,-f),m=Math.max(g.distanceTo(b),.001),p=new ae().crossVectors(c,a);p.lengthSq()<1e-8&&p.copy(Yi(c)),p.normalize();const v=new ae().crossVectors(p,c).normalize(),M=m*C(o,.015,.045)*(o()<.5?1:-1),_=(U,H=As(i,48,12),k=1)=>B2(g,u.N,b,h.N,m,{n:H,sway:M*k,side:p,bow:U,handle:.44}),E=i.style==="hard",w=z2(o,E),T=E?i.multi||i.perf?2:3:1,S=[],y=[],x=As(i,E?110:140,i.multi?18:28),A=(U,H)=>{const k=Dr(U,H.up),z=H.modules!=null?H.modules:i.perf||i.multi?Math.min(T,E?2:1):T;S.push(...ga(i,k,{segs:x,pinch:E?.018:.012,...H,modules:z}).geos),y.push({path:k,sec:H.section,up:H.up})},D=(U,H)=>{if(i.perf||U.length<4)return;const k=U.length-1,z=Math.max(5,Math.floor(k*.22));for(const[F,j]of[[U.slice(0,z+1),!1],[U.slice(k-z),!0]]){const B=j?F.slice().reverse():F;A(B,{modules:1,...i.lang.major,up:()=>v,section:V=>{const Q=j?V:1-V,se=1.02+.38*Math.pow(1-Q,1.6),[G,Y]=H(.02,"A");return[G*se*1.06,Y*se*1.1]}})}};if(n==="twin"){const U=C(o,.2,.45),H=m*C(o,.1,.15),k=_(v.clone().multiplyScalar(m*.05),72);for(const z of[-1,1]){const F=k.map((B,V)=>{const Q=V/(k.length-1),se=Math.pow(Math.sin(Math.PI*Q),1.25);return B.clone().addScaledVector(p,z*H*se).addScaledVector(v,m*.03*se*z*.3)}),j=(B,V)=>{const Q=w(B)*Jt(B,.05,.5);return Zt(V,l[0]*pe*Q,l[0]*pe**2*Q)};A(F,{...i.lang.major,up:B=>v.clone().multiplyScalar(Math.cos(z*U*Math.sin(Math.PI*B))).addScaledVector(p,Math.sin(z*U*Math.sin(Math.PI*B))),section:j}),z===1&&D(F,j)}}else if(n==="twist")if(E){const U=C(o,0,Math.PI),H=(z,F)=>{const j=w(z)*Jt(z,.045,.5);return Zt(F,l[0]*pe**2.4*j,l[0]*j)},k=_(v.clone().multiplyScalar(m*C(o,.1,.18)*(o()<.5?1:-1)));A(k,{...i.lang.major,up:z=>v.clone().multiplyScalar(Math.cos(U+Math.PI*z)).addScaledVector(p,Math.sin(U+Math.PI*z)),section:H}),D(k,H)}else{const U=_(v.clone().multiplyScalar(m*C(o,.1,.18)*(o()<.5?1:-1)),72),H=C(o,.5,.8),k=o()*ve,z=m*C(o,.05,.085);let F=!1;for(const j of[0,Math.PI]){const B=[],V=U.map((se,G)=>{const Y=G/(U.length-1),J=k+j+ve*H*Y,$=v.clone().multiplyScalar(Math.cos(J)).addScaledVector(p,Math.sin(J));return B.push($),se.clone().addScaledVector($,z*Math.pow(Math.sin(Math.PI*Y),1.55))}),Q=(se,G)=>{const Y=w(se)*Jt(se,.04,.5);return Zt(G,l[0]*.95*Y,l[0]*pe**2.3*Y)};A(V,{...i.lang.major,up:se=>{const G=se*(B.length-1),Y=Math.min(B.length-2,Math.floor(G));return B[Y].clone().lerp(B[Y+1],G-Y)},section:Q}),F||(D(V,Q),F=!0)}}else if(n==="catenary"){const U=(k,z)=>{const F=w(k)*Jt(k,.04,.5),j=l[0]*1.2*F,B=l[0]*pe**2.8*F*(.85+.15*Math.cos(ve*k));return z==="B"?[j*1.2,B*.92]:[j,B]},H=_(v.clone().multiplyScalar(-m*C(o,.14,.22)));A(H,{...i.lang.major,up:()=>v,section:U}),D(H,U),A(_(v.clone().multiplyScalar(m*C(o,.18,.26)),48,-.5),{modules:1,profile:"oct",up:()=>p,section:k=>{const z=.45+.8*Math.pow(Math.abs(2*k-1),3.8);return[l[2]*z,l[2]*z]}})}else if(n==="truss"){const U=m*C(o,.1,.16),H=_(v.clone().multiplyScalar(U),48,.3),k=_(v.clone().multiplyScalar(-U*.55),48,-.2),z=(j,B)=>{const V=w(j)*Jt(j,.055,.48);return Zt(B,l[0]*.9*V,l[0]*pe*V)};A(H,{...i.lang.major,up:()=>v,section:z}),A(k,{...i.lang.major,up:()=>v,section:z}),D(H,z);const F=E?4:3;for(let j=1;j<F;j++){const B=j/F,V=Math.min(1,(j+.45)/F),Q=Math.min(H.length-1,Math.floor(B*(H.length-1))),se=Math.min(k.length-1,Math.floor(V*(k.length-1))),G=Math.min(k.length-1,Math.floor(B*(k.length-1))),Y=Math.min(H.length-1,Math.floor(V*(H.length-1)));S.push(Lo(H[Q],k[se],l[0]*.55,{bow:p.clone().multiplyScalar(m*.02*(j%2?1:-1)),segs:12,endScale:1.55})),S.push(Lo(k[G],H[Y],l[0]*.5,{bow:p.clone().multiplyScalar(m*.015*(j%2?-1:1)),segs:12,endScale:1.5}))}}else if(n==="skin"){const U=-m*C(o,.09,.17),H=_(v.clone().multiplyScalar(U).addScaledVector(p,m*C(o,-.03,.03)),80,.35),k=(z,F)=>{const j=w(z)*Jt(z,.07,.4),B=1.25+.7*Math.pow(Math.sin(Math.PI*z),.65);return Zt(F,l[0]*.5*j,l[0]*pe**3.25*j*B)};if(A(H,{...i.lang.major,modules:E?5:1,profile:E?i.lang.major.profile:"deck",up:z=>v.clone().multiplyScalar(Math.cos(.12*Math.sin(Math.PI*z))).addScaledVector(p,.18*Math.sin(Math.PI*z)),section:k}),D(H,k),!E)for(const z of[-1,1]){const F=_(v.clone().multiplyScalar(U*.65).addScaledVector(p,z*m*C(o,.05,.09)),48,.55*z);A(F,{modules:1,profile:"oct",up:()=>v,section:j=>{const B=.35+.95*Math.pow(Math.abs(2*j-1),4);return[l[2]*.75*B,l[2]*1.2*B]}})}}else{const U=E?0:C(o,.28,.6)*(o()<.5?1:-1),H=_(v.clone().multiplyScalar(m*C(o,.12,.22)*(o()<.5?1:-1)).addScaledVector(p,m*C(o,-.07,.07))),k=(z,F)=>{const j=w(z)*Jt(z,.045,.5);return Zt(F,l[0]*pe*1.3*j,l[0]*pe*1.75*j)};A(H,{...i.lang.major,up:z=>v.clone().multiplyScalar(Math.cos(U*Math.sin(Math.PI*z))).addScaledVector(p,Math.sin(U*Math.sin(Math.PI*z))),section:k}),D(H,k)}return{geos:S,instances:[],sockets:[u.kind,h.kind],span:n}}const Fh={neutron:"shell",quasar:"disc",blackhole:"disc",dyson:"cage",pulsar:"free"},kh=["organic","hard"];function H2({seed:i=1,genre:e=null,gesture:t=null,layout:n=null,language:a=null,style:s="organic",mixMode:r=null,starType:o=null,parts:l=null,perf:c=!1,radius:u=8,story:h=null}={}){ze.stats=B0(),kh.includes(s)||(s="organic");const d=u,f=e||o&&Fh[o]||"free",g=O2(i,d,n),b=h&&Ji[h]?h:q0(i),m=t&&Ui[t]?t:Gp(i,{genre:f,story:b}),p=a&&Do[a]?a:T2(i,m),v=Do[p],M=r&&qi[r]?r:K0(i,m),_=[],E=[],w=[],T=[],S=[],y=[],x=[];let A=null,D=null,L="procedural",U="organic";const H=[],k=[];g.stars.forEach((F,j)=>{const B=j===0?i:Math.imul(i^2654435769,j+1)+j*1663821227>>>0;let V,Q=null;const se=j?_i((B^ai("pc29:companion"))>>>0):null;j===0?V=m:Ia(m)?V=qp(se,m,x):V=Gp(B,{genre:f,exclude:x,story:b}),j&&Ia(V)&&!Ih.includes(V)&&(V=qp(se,m,x)),x.push(V),j&&Ia(V)&&(Q=I2(se,i,j)),Q&&F2(Q,_i((B^ai("pc29d:form"))>>>0),H,k);const G=g.stars.length>1,Y=L2({gesture:V,seed:B,R:F.radius,perf:c,multi:G,lang:v,style:s,mixMode:M,center:j?F.center:null,maxExtra:G?0:c?1:2,parts:j===0?l:null,story:b,variant:Q,civSeed:i,starIndex:j});_.push(...Y.baseGeos),E.push(...Y.partGeos),y.push(...Y.instances),S.push({center:F.center,radius:F.radius,sockets:Y.sockets,used:[]}),w.push(...Y.partConfig.map(J=>g.stars.length>1?{...J,star:j}:J)),Y.kitSource==="blender"&&(L="blender"),j===0&&(A=Y.G,D=Y.T,S[0].T0Civ=Y.T0Civ,U=Y.primStyle),T.push({center:F.center.toArray().map(J=>+J.toFixed(3)),radius:+F.radius.toFixed(3),role:F.role||(j===0?"hub":"satellite"),gesture:V,label:Ui[V].label,sockets:Y.sockets.length,mix:Y.mix,story:Y.story,...Q?{form:`${V}/${Q.form}/${Q.part}/t${Q.tilt}`}:{}})});const z=[];if(g.edges.length){const F=_i((i^ai("layout:bridges"))>>>0),j=s==="hard"?"hard":qi[M]?.primaryStyle||"organic",B={rnd:F,perf:c,multi:g.stars.length>1,lang:v,style:j,T:W0(S[0].T0Civ),kitSource:null},V=v.bridges;let Q=g.edges;if(g.stars.length>1&&Q.length>g.stars.length-1){Q=[...Q].sort((G,Y)=>(G.dist||0)-(Y.dist||0));const se=Math.max(g.stars.length-1,Math.ceil(Q.length*(c?.45:.6)));Q=Q.slice(0,se)}Ia(m)&&(Q=[]);for(const se of Q){let G=se.span;V.includes(G)||(G=Lr(V,F)),(c||g.stars.length>1)&&(G==="twin"||G==="twist")&&(G=V.find(ne=>ne==="arch"||ne==="skin"||ne==="catenary"||ne==="truss")||V[0]);let Y;Ia(m)&&(G=V.find(ne=>ne==="arch"||ne==="skin"||ne==="catenary"||ne==="truss")||V[0]),Y=Xp(B,S[se.a],S[se.b],G,g.planeNormal,S[se.a].used,S[se.b].used);const J=Dh(Y.geos);J.forEach(($,ne)=>{$.userData.memberId=`bridge${se.a}_${se.b}/m${ne}`}),_.push(...J),y.push(...Y.instances),z.push({from:se.a,to:se.b,style:G,span:G,dist:+se.dist.toFixed(3),roles:`${g.stars[se.a].role}-${g.stars[se.b].role}`,count:J.length,sockets:Y.sockets.join("/")})}B.kitSource==="blender"&&(L="blender"),w.push({id:"bridges",role:"bridge",count:z.reduce((se,G)=>se+G.count,0)})}return{baseGeos:_,partGeos:E,instances:y,voidGeos:[],mask:null,config:{seed:i,perf:c,radius:d,genre:f,language:p,style:s,mix:M,mixLabel:qi[M]?.label||M,story:b,storyLabel:"",mood:"",primStyle:U,layout:g.kind,gesture:T[0].gesture,primary:T.map(F=>F.gesture).join("+"),graph:{nodes:T.map((F,j)=>({i:j,role:F.role,radius:F.radius,center:F.center,gesture:F.gesture})),edges:z.map(F=>({a:F.from,b:F.to,span:F.span||F.style,dist:F.dist,roles:F.roles}))},stars:T,bridges:z,grammar:{...A,az0:+A.az0.toFixed(3)},thickness:D.map(F=>+F.toFixed(3)),parts:w,softParts:w.filter(F=>F.role==="secondary"&&F.set==="soft").map(F=>F.id),hardParts:w.filter(F=>F.role==="secondary"&&F.set==="hard").map(F=>F.id),instances:y.length,members:_.length+E.length,emission:tS,kitSource:L}}}function G2(i){return Math.max(1,i?.stars?.length||i?.graph?.nodes?.length||1)}function lh(i,{pinSeed:e=1}={}){const t={uStarPos:{value:new I(0,0,0)},uRimStr:{value:1},uRimCol:{value:new Ue(.86,.85,.83)},uStarFallR:{value:8},uDiffAmt:{value:.15},uRimAmt:{value:.22},uPinSeed:{value:(e>>>0)*1e-6+.13}};return i.userData.starRim=t,i.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uStarPos;
uniform float uRimStr;
uniform vec3 uRimCol;
uniform float uStarFallR;
uniform float uDiffAmt;
uniform float uRimAmt;`).replace("#include <opaque_fragment>",`// pc19: star-lit black hull (grey form + rim), no emissive / no gas colour
{
  vec3 Pv = -vViewPosition;
  vec3 Nv = normalize(normal);
  vec3 Sv = (viewMatrix * vec4(uStarPos, 1.0)).xyz;
  vec3 toL = Sv - Pv;
  float dL = length(toL);
  vec3 Lv = toL / max(dL, 1e-4);
  vec3 Vv = normalize(vViewPosition);
  float ndl = dot(Nv, Lv);
  float wrap = clamp((ndl + 0.20) / 1.20, 0.0, 1.0);
  float diff = wrap * wrap;
  float nv = clamp(dot(Nv, Vv), 0.0, 1.0);
  float fres = pow(1.0 - nv, 3.5);
  float behind = clamp(dot(-Vv, Lv) * 0.5 + 0.5, 0.0, 1.0); // star behind the hull => rim
  float rim = fres * (0.30 + 0.70 * behind) * smoothstep(-0.35, 0.25, ndl);
  float q = dL / max(uStarFallR, 1e-3);
  float fall = 1.0 / (1.0 + q * q * 1.6);
  outgoingLight += uRimCol * (diff * uDiffAmt + rim * uRimAmt) * fall * uRimStr;
}
#include <opaque_fragment>`),i.userData.starRimShader=n},i.customProgramCacheKey=()=>"starRimCatch:pc19",i.needsUpdate=!0,i}const Nh=new Map,kl=new Map;function V2(i){if(Nh.has(i))return Promise.resolve(Nh.get(i));if(kl.has(i))return kl.get(i);const e=W2(i);return kl.set(i,e),e.finally(()=>kl.delete(i)).catch(()=>{}),e}function W2(i){return new Promise((e,t)=>{lu().load(i,n=>{try{const a=[];n.scene.updateMatrixWorld(!0),n.scene.traverse(r=>{if(!r.isMesh||!r.geometry)return;const o=r.geometry.clone();o.applyMatrix4(r.matrixWorld),a.push(o)});let s;a.length?a.length===1?s=a[0]:(s=cu(a),a.forEach(r=>{try{r.dispose()}catch{}})):s=new It,s.attributes.normal||s.computeVertexNormals(),Nh.set(i,s),e(s)}catch(a){t(a)}},void 0,t)})}function j2(i){i.boundingBox||i.computeBoundingBox();const e=i.boundingBox;return e?new ae().addVectors(e.min,e.max).multiplyScalar(.5):new ae(0,0,0)}function Kp(i){if(!i)return 0;const e=i.index;if(e)return e.count/3|0;const t=i.attributes.position;return t?t.count/3|0:0}function q2(i={}){const e=i.radius??8;let t=i.genre&&Fc[i.genre]?i.genre:i.starType&&Fh[i.starType]||"free",n=i.gesture&&Ui[i.gesture]?i.gesture:null,a=i.layout&&Io.includes(i.layout)?i.layout:null,s=i.language&&Do[i.language]?i.language:null,r=kh.includes(i.style)?i.style:"organic",o=i.mixMode&&qi[i.mixMode]?i.mixMode:null,l=i.story&&Ji[i.story]?i.story:null,c=i.seed!=null?i.seed>>>0:Math.random()*4294967295>>>0,u=!!i.perfMode,h=i.partMode==="tripo"?"tripo":"greybox";const d=i.tripo||{},f=d.manifest||null,g=d.base||"/tripo/",b=new Mn;b.name="ProceduralMegastructure";const m=lh(new Oa({color:0,metalness:0,roughness:1,emissive:0,envMap:null,envMapIntensity:0,depthWrite:!0,depthTest:!0,side:Cn,toneMapped:!1}),{pinSeed:c}),p=lh(new Oa({color:0,metalness:0,roughness:1,emissive:0,envMap:null,envMapIntensity:0,depthWrite:!0,depthTest:!0,side:Cn,toneMapped:!1}),{pinSeed:(c^2779096485)>>>0});let v=null;const M=[],_=new Set,E=new Set,w=new Mn;w.name="NearStarOrbit";const T=new Mn;T.name="TripoParts";const S=new Map;function y(){for(;b.children.length;)b.remove(b.children[b.children.length-1]);for(;w.children.length;){const B=w.children[w.children.length-1];w.remove(B)}for(;T.children.length;){const B=T.children[T.children.length-1];T.remove(B)}S.clear();for(const B of M)try{B.dispose()}catch{}M.length=0}function x(B){const V=new Map,Q=f?.parts;if(!Q)return V;for(const[se,G]of Object.entries(Q))!G||G.kind!=="member"||G.seed!=null&&G.seed>>>0!==B>>>0||G.member_id&&V.set(G.member_id,{name:se,entry:G});return V}function A(){const B=h==="tripo";for(const V of S.values())V.grey&&(V.grey.visible=!B),V.tripo&&(V.tripo.visible=B&&V.loaded),B&&!V.loaded&&V.grey&&(V.grey.visible=!0)}function D(){for(const B of E)try{B(H())}catch{}}function L(B){if(B.loaded||B.loading)return;const V=B.entry.glb||`${g}${B.name}.glb`;B.loading=!0,V2(V).then(Q=>{if(!S.has(B.name)||S.get(B.name)!==B)return;const se=Q.clone();se.attributes.normal||se.computeVertexNormals(),M.push(se),B.tripo.geometry=se,B.tris=Kp(se),B.loaded=!0,B.loading=!1;try{se.computeBoundingBox();const G=se.boundingBox,Y=B.entry.glb_bbox;if(G&&Y?.size){const J=G.max.x-G.min.x,$=G.max.y-G.min.y,ne=G.max.z-G.min.z,ce=Math.max(Math.abs(J-Y.size[0])/Math.max(1e-6,Y.size[0]),Math.abs($-Y.size[1])/Math.max(1e-6,Y.size[1]),Math.abs(ne-Y.size[2])/Math.max(1e-6,Y.size[2]));ce>.02&&console.warn(`[tripo] bbox >2% for ${B.name}: rel=${(ce*100).toFixed(2)}%`)}}catch{}A(),D()}).catch(Q=>{B.loading=!1,console.warn(`[tripo] failed to load ${V}`,Q),D()})}function U(B){for(const V of B){const Q=V.entry.pivot_world||[0,0,0],se=new ae(Q[0],Q[1],Q[2]);if(!u){const Me=j2(V.geo).distanceTo(se);Me>.001&&console.assert(Me<=.001,`[tripo] pivot drift ${V.name}: ${Me}`)}const G=new Mn;G.name=V.name,G.position.copy(se);const Y=V.geo.clone();Y.translate(-se.x,-se.y,-se.z),M.push(Y);try{V.geo.dispose()}catch{}const J=new Bt(Y,m);J.name=`${V.name}/greybox`,J.frustumCulled=!1;const $=new Bt(new It,m);$.name=`${V.name}/tripo`,$.frustumCulled=!1,$.visible=!1,G.add(J),G.add($),T.add(G);const ne={name:V.name,memberId:V.memberId,pivot:se,entry:V.entry,slot:G,grey:J,tripo:$,loaded:!1,loading:!1,tris:0,greyTris:Kp(Y)};S.set(V.name,ne),h==="tripo"&&L(ne)}T.children.length&&b.add(T),A()}function H(){return[...S.values()].map(B=>({name:B.name,memberId:B.memberId,loaded:B.loaded,loading:B.loading,tris:B.tris,greyTris:B.greyTris,kind:B.entry?.kind||"member"}))}function k(B,V){const Q=B.userData.orbit;if(!Q)return;if(Q.centered){B.position.set(0,0,0);const Oe=Q.phase+V*Q.speed;B.rotation.set(Q.spinX,Oe+Q.spinY,Q.spinZ+V*Q.spin);return}const se=Q.phase+V*Q.speed,G=Q.radius*Math.cos(se),Y=Q.radius*Math.sin(se),J=Math.cos(Q.incl),$=Math.sin(Q.incl),ne=Math.cos(Q.raan),ce=Math.sin(Q.raan),Me=-Y*$,Ne=Y*J;B.position.set(G*ne-Ne*ce,Me,G*ce+Ne*ne),B.rotation.set(Q.spinX+V*Q.spin,Q.spinY+V*Q.spin*.7,Q.spinZ+V*Q.spin*1.3)}function z(){const B=_i((c^186099037)>>>0),V=lh(new Oa({color:0,metalness:0,roughness:1,emissive:0,envMap:null,envMapIntensity:0,depthWrite:!0,depthTest:!0,side:Cn,toneMapped:!1}),{pinSeed:(c^186099037)>>>0});m.userData.orbitDebrisMat=V;const Q=1+(B()<.12?1:0);for(let se=0;se<Q;se++){const G="ring",Y=e*(.055+B()*.07),J=e*(.0026+B()*.0014),$=new au(Y,J,4,u?32:48);M.push($);const ne=new Bt($,V);ne.name=`orbit_${G}_${se}`,ne.frustumCulled=!1,ne.renderOrder=-1,ne.layers.set(5);const ce=(B()-.5)*.28,Me=B()*Math.PI*2;ne.userData.orbit={radius:0,incl:ce,raan:Me,phase:B()*Math.PI*2,speed:(.012+B()*.022)*(B()<.5?1:-1),spin:.006+B()*.012,spinX:ce,spinY:0,spinZ:Me,centered:!0},k(ne,0),w.add(ne)}b.add(w)}function F(){y();const{baseGeos:B,partGeos:V,instances:Q,config:se}=H2({seed:c,genre:t,gesture:n,layout:a,language:s,style:r,mixMode:o,story:l,perf:u,radius:e});v=se;const G=new Map;for(const ce of Q)G.has(ce.module)||G.set(ce.module,[]),G.get(ce.module).push(ce);const Y=new we;for(const[ce,Me]of G){const{geo:Ne,kit:Oe}=zS(ce),st=new Md(Ne,m,Me.length);Me.forEach((W,Yt)=>st.setMatrixAt(Yt,Y.compose(W.P,W.q,W.s))),st.instanceMatrix.needsUpdate=!0,st.name=`Instances_${ce}${Oe?"·blender":""}`,st.frustumCulled=!1,b.add(st)}const J=x(c),$=[],ne=[];if(J.size)for(const ce of B){const Me=ce.userData?.memberId,Ne=Me&&J.get(Me);Ne?$.push({geo:ce,name:Ne.name,entry:Ne.entry,memberId:Me}):ne.push(ce)}else ne.push(...B);G2(se)>1;for(const[ce,Me,Ne]of[[ne,m,"Primary"],[V,p,"Secondary"]]){if(!ce.length)continue;const Oe=iS(ce);ce.forEach(W=>W.dispose()),M.push(Oe);const st=new Bt(Oe,Me);st.name=Ne,b.add(st)}$.length&&U($),z();for(const ce of _)ce(se);D()}F();const j=()=>{r==="hard"&&F()};return Ch.add(j),uS(),{group:b,material:m,setPerfMode(B){u=!!B,F()},setGenre(B){t=Fc[B]?B:"free",F()},setGesture(B){n=B&&Ui[B]?B:null,F()},setLayout(B){a=B&&Io.includes(B)?B:null,F()},setLanguage(B){s=B&&Do[B]?B:null,F()},setStyle(B){r=kh.includes(B)?B:"organic",F()},setMixMode(B){o=B&&qi[B]?B:null,F()},setStory(B){l=B&&Ji[B]?B:null,F()},setStarType(B){t=Fh[B]||"free",F()},reroll(B){return c=B!=null?B>>>0:Math.random()*4294967295>>>0,F(),c},updateOrbit(B){for(const V of w.children)k(V,B)},onRebuild(B){return _.add(B),()=>_.delete(B)},getConfig(){return{...v||{seed:c,perf:u,radius:e,parts:[],stars:[]}}},setPartMode(B){if(h=B==="tripo"?"tripo":"greybox",h==="tripo")for(const V of S.values())L(V);return A(),D(),h},getPartMode(){return h},getPartSlots:H,onPartsLoaded(B){return E.add(B),()=>E.delete(B)},dispose(){Ch.delete(j),_.clear(),E.clear(),y(),[m,p].forEach(B=>B.dispose())}}}function X2(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function K2(i,e=24){const t=X2((i>>>0^1313165903)>>>0),n=t()*Math.PI*2,a=[];for(let s=0;s<e;s++){const r=n+s*2.399963229728653,o=-.15+.9*((s*.618033988749895+t()*.15)%1);a.push({az:r,el:o})}return a}function Yp(i,e,t){const n=new i.Vector3;let a=1e9,s=-1e9,r=1e9,o=-1e9,l=!1;for(const c of t){if(n.copy(c).project(e),n.z>1){l=!0;continue}a=Math.min(a,n.x),s=Math.max(s,n.x),r=Math.min(r,n.y),o=Math.max(o,n.y)}return l||s<a?9:Math.max((s-a)/2,(o-r)/2)}function Y2({THREE:i,seed:e,target:t,star:n,distance:a,fov:s=50,aspect:r=16/9,occluders:o=[],transmittance:l=null,starRadius:c=.35,hullSamples:u=null,n:h=24,fit:d=null,contentPoints:f=null}){const g=new i.Raycaster;g.layers.enableAll();const b=K2(e,h),m=new i.Vector3,p=new i.Vector3,v=new i.Vector3,M=new i.Vector3,_=new i.PerspectiveCamera(s,r,.1,2e3),E=[];for(let S=0;S<b.length;S++){const{az:y,el:x}=b[S],A=Math.cos(y)*Math.cos(x),D=Math.sin(x),L=Math.sin(y)*Math.cos(x),U=se=>new i.Vector3(t.x+A*se,t.y+D*se,t.z+L*se);let H=a,k=null;if(d&&f&&f.length){const se=f,G=d.minDist??6,Y=d.clearance??2.5;for(let J=0;J<4;J++){if(_.position.copy(U(H)),_.lookAt(t),_.updateMatrixWorld(),_.updateProjectionMatrix(),k=Yp(i,_,se),k>=9){H=a;break}H=Math.min(a,Math.max(G,H*k/d.cov))}for(let J=0;J<12&&H<a;J++){const $=U(H);let ne=1e9;for(const ce of u||[])ne=Math.min(ne,ce.distanceToSquared($));if(Math.sqrt(ne)>=Y)break;H=Math.min(a,H*1.08)}_.position.copy(U(H)),_.lookAt(t),_.updateMatrixWorld(),_.updateProjectionMatrix(),k=Yp(i,_,se)}const z=U(H),F=l?l(z):1;let j=.5;if(u&&u.length){_.position.copy(z),_.lookAt(t),_.updateMatrixWorld(),_.updateProjectionMatrix();const se=new Set;let G=0;for(const Y of u)m.copy(Y).project(_),!(m.z>1||Math.abs(m.x)>1||Math.abs(m.y)>1)&&(G++,se.add(((m.x*.5+.5)*16|0)+16*((m.y*.5+.5)*9|0)));j=Math.exp(-((se.size/144-.42)**2)/(2*.16**2))*Math.min(1,G/(.3*u.length))}const B=j;k!=null&&(j=Math.exp(-((Math.min(k,2)-d.cov)**2)/(2*.07**2))*(.5+.5*j));const V=Math.exp(-((x-.38)**2)/(2*.35**2)),Q=Math.min(1,F/.6)*(.35+.65*j)*(.6+.4*V);E.push({i:S,az:y,el:x,T:F,frame:j,pre:Q,sVis:null,score:0,position:z,dist:H,cov:k,frameLegacy:B})}const w=E.slice().sort((S,y)=>y.pre-S.pre||S.i-y.i);let T=null;for(const S of w){const y=S.position;p.copy(n).sub(y),p.normalize(),v.crossVectors(p,m.set(0,1,0)),v.lengthSq()<1e-6&&v.set(1,0,0),v.normalize(),M.crossVectors(v,p).normalize();let x=0;const A=[[0,0],[1,0],[-1,0],[0,1],[0,-1]];for(const[D,L]of A){const H=new i.Vector3().copy(n).addScaledVector(v,D*c).addScaledVector(M,L*c).clone().sub(y),k=H.length();H.normalize(),g.set(y,H),g.far=Math.max(.01,k-.05),(o.length?g.intersectObjects(o,!0).length>0:!1)||x++}if(S.sVis=x/A.length,S.score=S.pre*(S.sVis>=1?1:.05*S.sVis),(!T||S.score>T.score)&&(T=S),S.sVis>=1)break}return{position:T.position.clone(),target:t.clone(),fov:s,score:T.score,meta:{seed:e>>>0,distance:T.dist,distanceCap:a,cov:T.cov,pick:T.i,az:T.az,el:T.el,sVis:T.sVis,T:T.T,frame:T.frame,frameLegacy:T.frameLegacy,candidates:E.map(({position:S,...y})=>y),rays:E.filter(S=>S.sVis!=null).length}}}const Od=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;function J2(){const e=new Uint8Array(262144),t=(s,r)=>{const o=Math.sin(s*127.1+r*311.7)*43758.5453;return o-Math.floor(o)},n=(s,r)=>{let o=0,l=.5,c=1;for(let u=0;u<5;u++){const h=Math.floor(s*c),d=Math.floor(r*c);o+=l*t(h,d),l*=.5,c*=2.03}return o};for(let s=0;s<256;s++)for(let r=0;r<256;r++){const o=r/256,l=s/256;let c=0;const u=[[.22,.28,.28,.55],[.78,.72,.32,.5],[.65,.25,.22,.4],[.35,.75,.25,.45]];for(const[g,b,m,p]of u){const v=Math.hypot(o-g,l-b);c+=p*Math.max(0,1-v/m)**2}c*=n(o*3,l*3);const h=t(r*1.7,s*2.3)>.985?1:0,d=Math.min(1,.55*c+.9*h),f=(s*256+r)*4;e[f]=c*255,e[f+1]=h*255,e[f+2]=d*255,e[f+3]=255}const a=new Ha(e,256,256,cn);return a.needsUpdate=!0,a.wrapS=a.wrapT=Ni,a.minFilter=gi,a.magFilter=wt,a.generateMipmaps=!0,a.colorSpace=zn,a}function Z2(i=256){const e=new Uint8Array(i*i*4),t=(i-1)*.5,n=(i-1)*.5,a=1/(i*.5);for(let r=0;r<i;r++)for(let o=0;o<i;o++){const l=(o-t)*a,c=(r-n)*a,u=Math.hypot(l,c),h=u>=.8?0:u>.72?1-(u-.72)/.08:1,d=Math.exp(-u*u*110)*1.35+Math.exp(-u*u*36)*.14;let f=0;for(let E=0;E<6;E++){const w=E*(Math.PI/3),T=Math.cos(w),S=Math.sin(w),y=Math.abs(l*T+c*S),x=Math.abs(l*S-c*T),A=Math.exp(-y*5.2)*1.05+Math.exp(-y*14)*.22;f+=Math.exp(-(x*x)*4800)*A}const g=Math.min(1.8,(d+f*.88)*h),b=Math.min(1,d/(d+f*.55+1e-4)),m=Math.min(255,g*(.96+.04*b)*255|0),p=Math.min(255,g*(.95+.03*b)*255|0),v=Math.min(255,g*(.94+.02*b)*255|0),M=Math.min(255,Math.min(1,g)*255|0),_=(r*i+o)*4;e[_]=m,e[_+1]=p,e[_+2]=v,e[_+3]=M}const s=new Ha(e,i,i,cn);return s.needsUpdate=!0,s.colorSpace=zn,s.minFilter=wt,s.magFilter=wt,s.wrapS=s.wrapT=Xn,s.generateMipmaps=!1,s.name="JwstPsfImpostor",s}let ch=null;function Q2(){return ch||(ch=Z2(256)),ch}let Pa=null;function $2(){return Pa||(Pa=J2(),new Rd().load("/lens-dirt.png",e=>{e.wrapS=e.wrapT=Ni,e.minFilter=gi,e.magFilter=wt,e.colorSpace=zn,e.needsUpdate=!0,Pa&&Pa.isDataTexture&&Pa.dispose(),Pa=e;for(const t of Y0)t.uniforms?.uDirtTex&&(t.uniforms.uDirtTex.value=e)},void 0,()=>{}),Pa)}const Y0=[],ew={name:"NebulaLensFlareShader",uniforms:{tDiffuse:{value:null},uDirtTex:{value:null},uStar:{value:new _e(.5,.5)},uAspect:{value:16/9},uTexel:{value:new _e(1/1280,1/720)},uOnScreen:{value:1},uFlare:{value:.55},uRays:{value:0},uOcclusion:{value:1},uStructOcc:{value:1},uDepthTex:{value:null},uHasDepth:{value:0},uHullDepthTex:{value:null},uHasHullDepth:{value:0},uVolOccTex:{value:null},uHasVolOcc:{value:0},uStarDepth:{value:.5},uStarRadPx:{value:12},uDirt:{value:.55},uHullVeil:{value:.62},uTint:{value:new Ue(.96,.9,.88)},uFlareTLo:{value:.04},uFlareTHi:{value:.12},uFlareGamma:{value:1},uIriFlare:{value:(()=>{try{const i=parseFloat(new URLSearchParams(location.search).get("iriflare"));return Number.isFinite(i)?i:1.5}catch{return 1.5}})()},uPsfTex:{value:null},uPsfScale:{value:.03}},vertexShader:Od,fragmentShader:`
#include <packing>
uniform sampler2D tDiffuse;
uniform sampler2D uDirtTex;
uniform sampler2D uHullDepthTex;
uniform float uHasHullDepth;
uniform vec2 uStar;
uniform float uAspect;
uniform vec2 uTexel;
uniform float uOnScreen;
uniform float uFlare;
uniform float uRays;
uniform float uOcclusion;
uniform float uStructOcc;
uniform sampler2D uDepthTex;
uniform float uHasDepth;
uniform sampler2D uVolOccTex;
uniform float uHasVolOcc;
uniform float uStarDepth;
uniform float uStarRadPx;
uniform float uDirt;
uniform float uHullVeil;
uniform vec3 uTint;
uniform float uIriFlare;
uniform float uFlareTLo;
uniform float uFlareTHi;
uniform float uFlareGamma;
uniform sampler2D uPsfTex;
uniform float uPsfScale;
varying vec2 vUv;
#define JW10_LEN 0.42
#define JW10_AMP 5.0

float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

// Ref-sampled oil-slick keys (docs/palette-from-refs.json) — match nebula.js
vec3 oilRamp(float t) {
  t = clamp(t, 0.0, 1.0) * 4.0;
  vec3 k0 = vec3(0.020, 0.780, 1.000); // CORE_CYAN
  vec3 k1 = vec3(0.079, 0.710, 1.000); // TEAL_CYAN
  vec3 k2 = vec3(1.000, 0.493, 0.193); // GOLD thin
  vec3 k3 = vec3(1.000, 0.187, 0.470); // MAGENTA
  vec3 k4 = vec3(0.464, 0.150, 1.000); // VIOLET
  float i = floor(t), f = smoothstep(0.0, 1.0, t - i);
  vec3 a = i < 0.5 ? k0 : i < 1.5 ? k1 : i < 2.5 ? k2 : k3;
  vec3 b = i < 0.5 ? k1 : i < 1.5 ? k2 : i < 2.5 ? k3 : k4;
  return mix(a, b, f);
}

float ghost(vec2 uv, vec2 c, float size) {
  vec2 d = (uv - c) * vec2(uAspect, 1.0);
  float r = length(d) / size;
  return smoothstep(1.0, 0.82, r) * (0.55 + 0.45 * smoothstep(0.3, 0.95, r));
}

void main() {
  vec4 base = texture2D(tDiffuse, vUv);

  // --- structure visibility: per-frame depth test of the star disc against
  // the opaque megastructure prepass. Metal in front → flare fully gated
  // (never half-strength "辉光只挡一半"). Fallback: CPU uStructOcc.
  float sVis = uStructOcc;
  if (uHasDepth > 0.5) {
    float seen = 0.0, wsum = 0.0;
    float centerOk = 1.0;
    // 5-tap disc (centre + 4 ring) — primary star only; companions never sample this.
    for (int i = 0; i < 5; i++) {
      float a = float(i) * 1.5707963;
      float rr = i == 0 ? 0.0 : 0.55;
      vec2 o = i == 0 ? vec2(0.0) : vec2(cos(a), sin(a)) * rr * uStarRadPx;
      float w = i == 0 ? 3.0 : 1.0; // centre dominates — half-cover must not leave half flare
      vec2 tuv = uStar + o * uTexel;
      float dz = uHasHullDepth > 0.5 ? unpackRGBAToDepth(texture2D(uHullDepthTex, tuv)) : texture2D(uDepthTex, tuv).x; // pc25f: rings never gate flare
      float ok = step(uStarDepth - 1e-5, dz); // background or metal behind star
      seen += w * ok;
      wsum += w;
      if (i == 0) centerOk = ok;
    }
    sVis = seen / wsum;
    // Soft continuous bury — no hard half-disk, no dither rings at the occlusion shoulder
    sVis = pow(smoothstep(0.08, 0.98, sVis), 1.65) * mix(0.0, 1.0, centerOk * 0.92 + 0.08 * sVis);
    sVis = min(sVis, uStructOcc); // no residual floor through dens/metal
  }

  // --- luminance probe around the star core (HDR) — low threshold so a dim
  // star still gets a findable flare when nothing blocks it ---
  float vis = 0.0, vw27 = 0.0, va27 = 0.0; // pc27c: skip ring-occluded probe taps
  for (int i = 0; i < 7; i++) {
    float a = float(i) * 1.0471976;
    vec2 puv = i == 6 ? uStar : uStar + vec2(cos(a), sin(a)) * uTexel * 3.5;
    float w = i == 6 ? 2.0 : 1.0;
    float L = lum(texture2D(tDiffuse, puv).rgb);
    va27 += w * L;
    float keep = 1.0;
    if (uHasDepth > 0.5 && uHasHullDepth > 0.5) {
      float dFull = texture2D(uDepthTex, puv).x;
      float dHull = unpackRGBAToDepth(texture2D(uHullDepthTex, puv));
      keep = (dFull < uStarDepth - 1e-5 && dHull >= uStarDepth - 1e-5) ? 0.0 : 1.0;
    }
    vis += w * keep * L;
    vw27 += w * keep;
  }
  vis = vw27 > 0.5 ? vis * 8.0 / vw27 : va27;
  // dens-in-front: CPU scalar + half-res dens/α proxy (no expensive full OD)
  float volT = uOcclusion;
  if (uHasVolOcc > 0.5) {
    // pc21: lens flare lives in the lens — gate by dens AT THE STAR (LOS) only, never per-pixel.
    // 5-tap star-disc average so a single noisy dens texel can't pop the whole flare.
    float tStar = texture2D(uVolOccTex, uStar).r * 2.0;
    for (int i = 0; i < 4; i++) {
      float a = float(i) * 1.5707963 + 0.785398;
      tStar += texture2D(uVolOccTex, uStar + vec2(cos(a), sin(a)) * uTexel * max(uStarRadPx * 0.5, 2.0)).r;
    }
    tStar /= 6.0;
    volT = min(tStar, uOcclusion);
  }
  float dustVis = pow(smoothstep(uFlareTLo, uFlareTHi, volT), uFlareGamma); // pc24d: only the densest gas (hides the megastructure) kills flare
  // Hard kill only when structure truly buries the star
  if (uStructOcc < 0.04) sVis = 0.0;
  vis = (0.35 + 0.65 * smoothstep(0.25, 1.8, vis / 8.0)) * uOnScreen * dustVis * sVis;

  vec2 d = (vUv - uStar) * vec2(uAspect, 1.0);
  float r = length(d);
  vec3 f = vec3(0.0);

  // pcDustJwst3d: very short desaturated anamorphic — bright peak, tiny extent
  float sy = abs(d.y), sx = abs(d.x);
  float streak = exp(-sy * sy * 260000.0) * (0.70 * exp(-sx * 7.5) + 0.30 * exp(-sx * 18.0));
  f += streak * vec3(0.96, 0.95, 0.96) * 0.070;

  // pcDustJwst3d: PSF impostor owns shape; analytic = needle assist near core only
  float psfR = max(uPsfScale, 1e-4);
  vec2 psfUv = d / psfR * 0.5 + 0.5;
  vec4 psf = (psfUv.x > 0.0 && psfUv.x < 1.0 && psfUv.y > 0.0 && psfUv.y < 1.0)
    ? texture2D(uPsfTex, psfUv) : vec4(0.0);
  // pcDustJwst4: thinner softer needles, near-neutral (no hard RGB split)
  // pcDustJwst7: three equal-angle lines at 0/60/120 (hex), analytic thin needles
  // pcJwst10: PRIMARY JWST diffraction spikes — dominant + longest in frame, crisp,
  // smooth 1/r x (1-t)^2 fade, same 0/60/120 set as field spike stars, + faint vertical pair
  vec2 dp = d / max(uTexel.y, 1e-6);       // pixels
  float Hpx = 1.0 / max(uTexel.y, 1e-6);
  float Lm = JW10_LEN * Hpx;               // arm length (px)
  vec3 mSp = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    float a = float(i) * 1.04719755;
    vec2 dir = vec2(cos(a), sin(a));
    float along = abs(dot(dp, dir));
    float across = abs(dp.x * dir.y - dp.y * dir.x);
    float sg = 0.95 + 0.55 * exp(-along / 40.0);   // a touch wider near the core
    float prof = exp(-0.5 * across * across / (sg * sg)) + 0.08 * exp(-across / 2.4) * exp(-along / 55.0);
    float nearB = 0.08 + 0.92 / (1.0 + along / 14.0);
    vec3 t = clamp(along / (Lm * vec3(1.0, 0.95, 0.88)), 0.0, 1.0); // red reaches furthest
    vec3 fall = (1.0 - t) * (1.0 - t);
    mSp += prof * nearB * fall;
  }
  {
    float along = abs(dp.y), across = abs(dp.x);
    float prof = exp(-0.5 * across * across / (0.8 * 0.8));
    float t = clamp(along / (Lm * 0.45), 0.0, 1.0);
    mSp += vec3(prof * (1.0 - t) * (1.0 - t) * 0.20 / (1.0 + along / 25.0));
  }
  f += mSp * vec3(1.0, 0.985, 0.97) * JW10_AMP;
  f += psf.rgb * psf.a * 1.75;

  // glare core — small extent, HIGH intensity
  vec3 fCore = mix(vec3(0.97, 0.90, 0.84), vec3(1.0, 0.99, 0.97), exp(-r * 130.0))
       * (1.05 * exp(-r * 110.0) + 0.18 * exp(-r * 32.0) + 0.03 * exp(-r * 9.0));
  f += fCore;

  // iridescent halo ring (subtle — no purple plate fringe)
  float ringR = 0.32, ringW = 0.05;
  float x = (r - ringR) / ringW;
  f += oilRamp(x * 0.5 + 0.5) * exp(-x * x * 1.6) * 0.012 * uIriFlare; // pc24c: ring back (10-05 strength) as trial

  // ghosts along the optical axis — ref magenta / cyan / gold / violet
  vec2 axis = vec2(0.5) - uStar;
  float edgeFade = (1.0 - smoothstep(0.15, 0.75, length(axis))) * uIriFlare; // pc24c: ghosts back (10-05), dialable
  f += ghost(vUv, uStar + axis * 0.45, 0.030) * vec3(0.020, 0.780, 1.000) * 0.02 * edgeFade;
  f += ghost(vUv, uStar + axis * 0.80, 0.060) * vec3(1.000, 0.187, 0.470) * 0.028 * edgeFade;
  f += ghost(vUv, uStar + axis * 1.30, 0.020) * vec3(0.690, 0.200, 1.000) * 0.035 * edgeFade; // orchid, no gold cream
  f += ghost(vUv, uStar + axis * 1.60, 0.095) * vec3(0.464, 0.150, 1.000) * 0.045 * edgeFade;
  f += ghost(vUv, uStar + axis * 2.10, 0.045) * vec3(0.079, 0.710, 1.000) * 0.025 * edgeFade;
  f += ghost(vUv, uStar + axis * 2.50, 0.140) * vec3(0.111, 0.568, 1.000) * 0.014 * edgeFade;

  // --- lens dirt: dust/smudge modulates flare; bright scene pixels reveal grit ---
  // packed texture: R=smudge, G=dust specks, B=combined dirt amount
  vec3 dirtSamp = texture2D(uDirtTex, vUv).rgb;
  float dirtAmt = dirtSamp.b;
  float dustSpeck = dirtSamp.g;
  float smudge = dirtSamp.r;
  // dirt only blooms where the analytic flare / scene is bright (dirty glass look)
  float sceneBright = smoothstep(0.35, 2.2, lum(base.rgb) + lum(f) * vis * 0.5);
  vec3 dirtGlow = vec3(0.86, 0.88, 0.90) * (0.55 * smudge + 1.1 * dustSpeck); // pc19 neutral // cool cyan grit, no cream
  // modulate flare through dirty glass (attenuation + highlight scatter)
  float dirtMask = mix(1.0, 0.55 + 0.9 * dirtAmt, uDirt);
  f *= dirtMask;
  fCore *= dirtMask;
  f += dirtGlow * sceneBright * uDirt * 0.55 * vis; // no 0.15 floor when star buried

  // --- screen-space god rays (8 taps; multi/perf sets uRays=0 so this is free) ---
  vec3 rays = vec3(0.0);
  if (uRays > 0.0 && uOnScreen > 0.0) {
    const int N = 8;
    vec2 delta = (vUv - uStar) * (0.92 / float(N));
    // Tiny temporal-ish jitter only — large spatial dither made circular leak rings on occlusion
    float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 0.25;
    vec2 uv = vUv - delta * jit;
    float decay = 1.0;
    for (int i = 0; i < N; i++) {
      uv -= delta;
      vec3 c = min(texture2D(tDiffuse, uv).rgb, vec3(3.0));
      float nearCore = exp(-length((uv - uStar) * vec2(uAspect, 1.0)) * 9.0);
      rays += c * smoothstep(1.2, 3.0, lum(c)) * decay * nearCore;
      decay *= 0.92;
    }
    rays *= uRays / float(N) * uOnScreen * dustVis * sVis;
    rays *= mix(1.0, 0.7 + 0.6 * dirtAmt, uDirt * 0.5);
  }

  // pc21: NO per-pixel metal kill — flare is camera-side and paints over hulls when the star
  // is visible. Metal truly in front of the star is handled by sVis (star-disc depth test).
  float pixHull = 0.0;
  if (uHasDepth > 0.5) pixHull = texture2D(uDepthTex, vUv).x < 0.99999 ? 1.0 : 0.0;
  vec3 fOut = f - fCore * ((1.0 - uHullVeil) * pixHull);
  gl_FragColor = vec4(base.rgb + (fOut * vis * uFlare) * uTint + rays, base.a);
}
`},tw={name:"NebulaFilmGrainShader",uniforms:{tDiffuse:{value:null},uTime:{value:0},uGrain:{value:.045},uVignette:{value:.28},uRes:{value:new _e(1280,720)}},vertexShader:Od,fragmentShader:`
uniform sampler2D tDiffuse;
uniform float uTime;
uniform float uGrain;
uniform float uVignette;
uniform vec2 uRes;
varying vec2 vUv;

float h12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec4 c = texture2D(tDiffuse, vUv);
  float fr = floor(uTime * 24.0);
  vec2 px = floor(vUv * uRes);
  float n = h12(px + fr * vec2(17.0, 59.0)) + h12(px * 1.37 + fr * vec2(-31.0, 7.0)) - 1.0;
  vec3 g = vec3(n) + 0.2 * vec3(h12(px + fr * 3.1) - 0.5, 0.0, h12(px - fr * 5.7) - 0.5);
  float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
  // Grain only on brighter gas/highlights — mid/dark metal must stay smooth (no stipple bleach)
  float amt = uGrain * smoothstep(0.12, 0.55, l) * (0.20 + 0.80 * smoothstep(0.40, 0.95, l));
  c.rgb = max(c.rgb + g * amt, 0.0);
  vec2 q = vUv - 0.5;
  c.rgb *= 1.0 - uVignette * dot(q, q) * 2.0;
  gl_FragColor = c;
}
`};function nw(){const i=new ou(ew);return i.uniforms.uDirtTex.value=$2(),i.uniforms.uPsfTex.value=Q2(),Y0.push(i),i}function iw(){return new ou(tw)}const aw={name:"NebulaBloomMetalKillShader",uniforms:{tDiffuse:{value:null},tScene:{value:null},uHasScene:{value:0},uDepthTex:{value:null},uHasDepth:{value:0},uSpill:{value:.05},uVisAlpha:{value:1}},vertexShader:Od,fragmentShader:`
uniform sampler2D tDiffuse;
uniform sampler2D tScene;
uniform float uHasScene;
uniform sampler2D uDepthTex;
uniform float uHasDepth;
uniform float uSpill;
uniform float uVisAlpha;
varying vec2 vUv;

float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

void main() {
  vec4 c = texture2D(tDiffuse, vUv);
  if (uHasDepth > 0.5) {
    // pc19: centre pixel only — exact hull coverage, no dilated echo rings.
    float metal = texture2D(uDepthTex, vUv).x < 0.99999 ? 1.0 : 0.0;
    if (metal > 0.5) {
      if (uHasScene > 0.5) {
        vec4 s4 = texture2D(tScene, vUv);
        vec3 s = s4.rgb;                                // star-lit hull as rendered
        float bl = lum(max(c.rgb - s, 0.0));            // bloom that landed on the hull
        float vis = uVisAlpha > 0.5 ? clamp(s4.a, 0.0, 1.0) : 1.0; // pc23b hull visibility
        c.rgb = mix(c.rgb, s + vec3(min(bl * uSpill, 0.02)), vis); // achromatic, capped spill
      } else {
        float L = lum(c.rgb);
        c.rgb = vec3(min(L, 0.05));
      }
    }
  }
  gl_FragColor = c;
}
`};function sw(){return new ou(aw)}function rw(i,e,t=null){if(!i?.uniforms)return;const n=i.uniforms;n.uDepthTex.value=e||null,n.uHasDepth.value=e?1:0,n.tScene.value=t||null,n.uHasScene.value=t?1:0}const Ca=new I,uh=new I,Jp=new I,Zp=new I;function ow(i,e,t,n,a,s={}){const r=i.uniforms;r.uAspect.value=n/a,r.uTexel.value.set(1/n,1/a),e.getWorldDirection(Jp),Zp.copy(t).sub(e.position);const o=Zp.dot(Jp)>0;Ca.copy(t).project(e);const l=Ca.x*.5+.5,c=Ca.y*.5+.5;r.uStar.value.set(l,c);const u=Math.max(Math.abs(Ca.x),Math.abs(Ca.y));if(r.uOnScreen.value=o?ds.clamp((1.05-u)/.15,0,1):0,r.uStarDepth.value=ds.clamp(Ca.z*.5+.5,0,1),r.uDepthTex){const f=s.depthTex||null;r.uDepthTex.value=f,r.uHasDepth.value=f?1:0}if(r.uHullDepthTex&&(r.uHullDepthTex.value=s.hullDepthTex||null,r.uHasHullDepth.value=s.hullDepthTex?1:0),r.uVolOccTex){const f=s.volOccTex||null;r.uVolOccTex.value=f,r.uHasVolOcc.value=f?1:0}s.volOccScalar!=null&&r.uOcclusion&&(r.uOcclusion.value=Math.min(r.uOcclusion.value,s.volOccScalar));const h=s.coreRadius??.6;uh.setFromMatrixColumn(e.matrixWorld,0).multiplyScalar(h).add(t).project(e);const d=Math.hypot((uh.x-Ca.x)*.5*n,(uh.y-Ca.y)*.5*a);r.uStarRadPx.value=ds.clamp(d,2,80)}const J0=document.getElementById("c"),Qp=document.getElementById("status"),Bd=document.getElementById("drop-zone"),lw=document.getElementById("fps"),cw=document.getElementById("tris"),uw=document.getElementById("draws"),$p=document.getElementById("heap"),em=document.getElementById("avg-fps");function ii(i,e=!1){Qp.textContent=i,Qp.classList.toggle("ready",e)}const Z0=1,_t=new c0({canvas:J0,antialias:!1,powerPreference:"high-performance"});_t.setPixelRatio(Math.min(window.devicePixelRatio||1,Z0));_t.setSize(window.innerWidth,window.innerHeight);_t.setClearColor(0,1);_t.toneMapping=Hc;_t.toneMappingExposure=1.35;_t.outputColorSpace=qt;_t.info.autoReset=!1;const Kt=new gr;Kt.background=null;Kt.environment=null;const Qt=new Pn(50,window.innerWidth/window.innerHeight,.1,2e3);Qt.position.set(2.8,1.6,20.5);Qt.layers.enable(5);const Tn=new _M(Qt,J0);Tn.enableDamping=!0;Tn.dampingFactor=.06;Tn.autoRotate=!0;Tn.autoRotateSpeed=.18;Tn.minDistance=6;Tn.maxDistance=60;Tn.target.set(0,0,0);const zr=8;let it=null;async function hw(i,e){const t=await fetch(i,{cache:"no-store"});if(!t.ok)throw new Error(`volume ${t.status}`);const n=Number(t.headers.get("content-length"))||0;if(!t.body||!n||!e)return new Uint8Array(await t.arrayBuffer());const a=t.body.getReader(),s=[];let r=0;for(;;){const{done:c,value:u}=await a.read();if(c)break;s.push(u),r+=u.byteLength,e(Math.min(.95,r/n))}const o=new Uint8Array(r);let l=0;for(const c of s)o.set(c,l),l+=c.byteLength;return o}async function dw(){let i=null,e=null;try{const s=await fetch("/volumes/nebula.meta.json",{cache:"no-cache"});if(s.ok){e=await s.json();const r=e.url||`/volumes/nebula-${e.size}.bin`,o=`${r}${r.includes("?")?"&":"?"}v=${encodeURIComponent(e.bakedAt||e.bytes||Date.now())}`;ii(`加载星云 ${e.size}³… 0%`);const l=await hw(o,c=>{ii(`加载星云 ${e.size}³… ${Math.round(c*100)}%`)});ii("上传星云到 GPU…"),await new Promise(c=>requestAnimationFrame(()=>requestAnimationFrame(c))),i={data:l,size:e.size}}}catch(s){console.warn("prebaked volume missing, runtime bake",s)}const t=!i,n=document.getElementById("perf-mode");n&&(n.checked=t);const a=new URLSearchParams(window.location.search).get("quality")==="perf"?"perf":"full";return it=Hy(500,{quality:a,perfStable:new URLSearchParams(window.location.search).get("perfstab")==="1",taa:(()=>{const s=new URLSearchParams(window.location.search).get("taa");return s==="0"?!1:s==="2"?2:1})(),structureRadius:e?.structureRadius??zr,seed:e?.seed??3.1,bakeSize:i?.size,prebaked:i,perfMode:t,look:"oil",layoutSeed:In,stars:wi&&Hd?.stars||null,onBakeProgress:s=>{s<1?ii(`烘焙星云… ${Math.round(s*100)}%`):Us()}}),Kt.add(it.root),Gd(),qd(In),i&&ii(`星云缠绕 · ${e.size}³ prebaked · ${Hr} · ${oa}/${No}`,!0),it}const zd=new R0(1712176,.28);Kt.add(zd);const kc=new su(16771272,.28);kc.position.set(-8,6,-4);Kt.add(kc);const Nc=new su(16767392,.22);Nc.position.set(6,3,12);Kt.add(Nc);const ps=new Cd(16773320,8,120,1.75);ps.position.set(0,0,0);Kt.add(ps);const Q0=.28,ja=new I(0,0,0),yi={neutron:{id:"neutron",label:"neutron",warmth:.08,sizeBias:.72,flareBias:.75,coreScale:.72,haloScale:1.12,hdrCore:2.15,hdrHalo:.72,haloOpacity:.34,lightColor:11069695,lightIntensity:68,lightDecay:1.75,nebulaColor:[.72,.92,1],starPower:1.05,coreStops:[[0,"rgba(255,255,255,1)"],[.22,"rgba(200,240,255,0.92)"],[.5,"rgba(140,210,255,0.35)"],[.78,"rgba(160,220,255,0.06)"],[1,"rgba(180,230,255,0)"]],haloStops:[[0,"rgba(230,250,255,0.75)"],[.18,"rgba(160,225,255,0.38)"],[.45,"rgba(120,190,255,0.12)"],[.75,"rgba(150,200,255,0.03)"],[1,"rgba(180,220,255,0)"]]},quasar:{id:"quasar",label:"quasar",warmth:.22,sizeBias:1.35,flareBias:.85,coreScale:.85,haloScale:1.38,hdrCore:2.25,hdrHalo:.78,haloOpacity:.38,lightColor:15923199,lightIntensity:72,lightDecay:1.5,nebulaColor:[.95,.97,1],starPower:1.2,coreStops:[[0,"rgba(255,255,255,1)"],[.25,"rgba(248,252,255,0.94)"],[.52,"rgba(210,235,255,0.36)"],[.8,"rgba(200,225,255,0.06)"],[1,"rgba(220,235,255,0)"]],haloStops:[[0,"rgba(255,255,255,0.85)"],[.15,"rgba(235,245,255,0.48)"],[.4,"rgba(190,225,255,0.14)"],[.7,"rgba(180,210,255,0.04)"],[1,"rgba(200,220,255,0)"]]},giant:{id:"giant",label:"giant",warmth:.92,sizeBias:1.55,flareBias:.55,coreScale:.95,haloScale:1.42,hdrCore:2.1,hdrHalo:.72,haloOpacity:.34,lightColor:16763e3,lightIntensity:58,lightDecay:1.4,nebulaColor:[1,.78,.52],starPower:1.05,coreStops:[[0,"rgba(255,252,240,1)"],[.22,"rgba(255,230,180,0.94)"],[.5,"rgba(255,180,100,0.38)"],[.78,"rgba(255,160,90,0.07)"],[1,"rgba(255,180,120,0)"]],haloStops:[[0,"rgba(255,245,210,0.82)"],[.18,"rgba(255,210,140,0.42)"],[.45,"rgba(255,160,80,0.12)"],[.75,"rgba(255,140,90,0.03)"],[1,"rgba(255,160,100,0)"]]},dwarf:{id:"dwarf",label:"dwarf",warmth:.28,sizeBias:.55,flareBias:.45,coreScale:.65,haloScale:1.02,hdrCore:1.9,hdrHalo:.52,haloOpacity:.22,lightColor:13162751,lightIntensity:48,lightDecay:1.9,nebulaColor:[.78,.85,1],starPower:1,coreStops:[[0,"rgba(245,248,255,1)"],[.24,"rgba(200,220,255,0.9)"],[.52,"rgba(150,185,255,0.32)"],[.8,"rgba(160,190,255,0.06)"],[1,"rgba(180,200,255,0)"]],haloStops:[[0,"rgba(220,230,255,0.75)"],[.2,"rgba(160,190,255,0.36)"],[.48,"rgba(120,155,255,0.1)"],[.78,"rgba(140,170,255,0.03)"],[1,"rgba(160,180,255,0)"]]},pulsar:{id:"pulsar",label:"pulsar",warmth:.18,sizeBias:.85,flareBias:.8,coreScale:.88,haloScale:1.22,hdrCore:2.15,hdrHalo:.58,haloOpacity:.26,lightColor:13674751,lightIntensity:62,lightDecay:1.65,nebulaColor:[.82,.7,1],starPower:1.1,coreStops:[[0,"rgba(255,255,255,1)"],[.22,"rgba(235,220,255,0.94)"],[.5,"rgba(200,150,255,0.36)"],[.78,"rgba(190,140,255,0.06)"],[1,"rgba(200,160,255,0)"]],haloStops:[[0,"rgba(255,236,230,0.82)"],[.18,"rgba(255,200,210,0.42)"],[.45,"rgba(210,150,220,0.12)"],[.75,"rgba(180,140,220,0.03)"],[1,"rgba(180,150,255,0)"]]},sun:{id:"sun",label:"sun",warmth:.7,sizeBias:1,flareBias:.65,coreScale:.8,haloScale:1.15,hdrCore:2.15,hdrHalo:.58,haloOpacity:.28,lightColor:16773320,lightIntensity:64,lightDecay:1.6,nebulaColor:[1,.95,.88],starPower:1.08,coreStops:[[0,"rgba(255,255,255,1)"],[.22,"rgba(255,252,245,0.94)"],[.5,"rgba(230,240,255,0.36)"],[.78,"rgba(200,230,255,0.06)"],[1,"rgba(210,235,255,0)"]],haloStops:[[0,"rgba(255,246,236,0.84)"],[.15,"rgba(255,228,210,0.46)"],[.4,"rgba(255,200,180,0.12)"],[.7,"rgba(230,190,170,0.03)"],[1,"rgba(220,200,190,0)"]]}},fw=Object.keys(yi);function $0(i){let e=i>>>0||1;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function eg(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function tg(i){const e=$0((i^eg("star:look")^668265263)>>>0),t=fw;return t[Math.floor(e()*t.length)%t.length]}function pw(i,e){const t=$0((i^eg("star:fx")^2246822519)>>>0);e?.id,t();const n=!1;t();const a=!0,s=(t()-.5)*.7,r=t()*Math.PI*2,o=new I(Math.sin(r)*Math.sin(s),Math.cos(s),Math.cos(r)*Math.sin(s)).normalize();return{jets:n,flare:a,axis:o,jetLen:18+t()*14,jetWidth:1.6+t()*1,jetTwist:(t()-.5)*1.2,jetAsym:.15+t()*.25}}function ng(i){const t=document.createElement("canvas");t.width=t.height=128;const n=t.getContext("2d",{colorSpace:"srgb"}),a=n.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);for(const[h,d]of i)a.addColorStop(h,d);n.fillStyle=a,n.fillRect(0,0,128,128);const s=n.getImageData(0,0,128,128),r=s.data,o=127*.5,l=127*.5,c=1/(128*.5);for(let h=0;h<r.length;h+=4){const d=h/4%128,f=h/4/128|0,g=Math.hypot(d-o,f-l)*c;let b=r[h+3]/255;g>.8?b=0:g>.72&&(b*=1-(g-.72)/.08);const m=.2126*r[h]+.7152*r[h+1]+.0722*r[h+2],p=.5;r[h]=Math.round((m+(r[h]-m)*p)*b),r[h+1]=Math.round((m+(r[h+1]-m)*p)*b),r[h+2]=Math.round((m+(r[h+2]-m)*p)*b),r[h+3]=Math.round(b*255)}n.putImageData(s,0,0);const u=new p0(t);return u.colorSpace=qt,u.premultiplyAlpha=!0,u}function Ir(i){return i.depthTest=!1,i.depthWrite=!1,i.blending=ri,i.premultipliedAlpha=!0,i.transparent=!0,i.toneMapped=!1,i.userData.softDepth={uDepth:{value:null},uHasDepth:{value:0},uHullDepth:{value:null},uHasHullDepth:{value:0},uResolution:{value:new _e(1,1)},uCamNear:{value:.1},uCamFar:{value:2e3},uSoft:{value:.85},uVolOcc:{value:null},uHasVolOcc:{value:0},uVolOccScalar:{value:1}},i.onBeforeCompile=e=>{const t=i.userData.softDepth;Object.assign(e.uniforms,t),e.fragmentShader=e.fragmentShader.replace("uniform float opacity;",`uniform float opacity;
#include <packing>
uniform sampler2D uDepth;
uniform float uHasDepth;
uniform sampler2D uHullDepth;
uniform float uHasHullDepth;
uniform vec2 uResolution;
uniform float uCamNear;
uniform float uCamFar;
uniform float uSoft;
uniform sampler2D uVolOcc;
uniform float uHasVolOcc;
uniform float uVolOccScalar;
float starViewZ(float d) {
  float ndc = d * 2.0 - 1.0;
  return (2.0 * uCamNear * uCamFar) / (uCamFar + uCamNear - ndc * (uCamFar - uCamNear));
}
`).replace("#include <map_fragment>",`#include <map_fragment>
float starGate = 1.0;
float metalInFront = 0.0;
if (uHasDepth > 0.5) {
  vec2 fc = gl_FragCoord.xy;
  float d0 = uHasHullDepth > 0.5 ? unpackRGBAToDepth(texture2D(uHullDepth, fc / uResolution)) : texture2D(uDepth, fc / uResolution).x; // pc26d
  if (d0 >= 0.99999) {
    starGate = 1.0;
  } else {
    float myView = starViewZ(gl_FragCoord.z);
    float sceneView = starViewZ(d0);
    float softBand = max(uSoft * 1.45, 1.25);
    float delta = sceneView - myView;
    // pc17: metal clearly in front of sprite → HARD bury (no soft leak through hulls)
    // pc20: harder bury + shorter soft shoulder (less temporal shimmer at hull contact)
    if (delta < -softBand * 0.10) {
      starGate = 0.0;
      metalInFront = 1.0;
    } else {
      starGate = smoothstep(-softBand * 0.10, softBand * 0.55, delta);
      metalInFront = 1.0 - starGate;
    }
  }
}
// Disc-core protect ONLY on open / star-in-front LOS — NEVER punch luminous pin through metal.
#ifdef USE_UV
{
  float radial = length(vUv - vec2(0.5)) * 2.0;
  float coreProtect = 1.0 - smoothstep(0.12, 0.62, radial);
  float allowPin = (1.0 - metalInFront) * step(0.20, starGate);
  starGate = max(starGate, coreProtect * 0.96 * allowPin);
}
#endif
// Volume dens/α proxy — soft LOS attenuation (pc8 densHi hard-kill removed; no fake floors)
float volGate = uVolOccScalar;
if (uHasVolOcc > 0.5) {
  float tOcc = texture2D(uVolOcc, gl_FragCoord.xy / uResolution).r;
  volGate = min(tOcc, uVolOccScalar);
}
volGate = max(pow(clamp(volGate, 0.0, 1.0), 0.55), smoothstep(0.04, 0.12, volGate)); // pc25a: sprite dense-only (thin/medium full)
starGate *= volGate;
diffuseColor.rgb *= starGate;
diffuseColor.a *= starGate;
`),i.userData.shader=e},i.customProgramCacheKey=()=>"softStarDepth:v26d",i.isSoftStarMaterial=!0,i.needsUpdate=!0,i}function ig(i,e=1){const t=ng(i),n=Ir(new za({map:t,blending:ri,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1}));return n.color.setScalar(e),new Rc(n)}function tm(i,e,t,n=1){const a=ng(e),s=i.material,r=Ir(new za({map:a,blending:ri,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1,opacity:n}));r.color.setScalar(t),i.material=r,s?.map&&s.map.dispose(),s?.dispose?.()}function mw(){const i=it?.getDepthTexture?.()||null,e=i?1:0,t=it?.getHullDepthTexture?.()||null,n=it?.getVolOccMask?.()||null,a=n?1:0,s=globalThis.__pc25LosT??it?.getVolOccScalar?.()??1;_t.getDrawingBufferSize(gs);const r=Qt.near,o=Qt.far,l=Math.max(1,Ba*1.1),c=(u,h=!1)=>{if(!u?.isSoftStarMaterial||!u.userData?.softDepth)return;const d=u.userData.softDepth;d.uDepth.value=i,d.uHasDepth.value=e,d.uHullDepth&&(d.uHullDepth.value=t,d.uHasHullDepth.value=h&&e&&t?1:0),d.uResolution.value.copy(gs),d.uCamNear.value=r,d.uCamFar.value=o,d.uSoft.value=l,d.uVolOcc&&(d.uVolOcc.value=n,d.uHasVolOcc.value=a,d.uVolOccScalar.value=s)};c(si.material,!1),c(Ln.material,!0),c(ti.core,!1),c(ti.halo,!0)}const Ln=ig(yi.sun.haloStops,yi.sun.hdrHalo);Ln.material.opacity=yi.sun.haloOpacity;Ln.scale.setScalar(yi.sun.haloScale);Ln.position.copy(ja);Ln.renderOrder=10;Kt.add(Ln);const si=ig(yi.sun.coreStops,yi.sun.hdrCore);si.scale.setScalar(yi.sun.coreScale);si.position.copy(ja);si.renderOrder=11;Kt.add(si);const Xi=new Mn;Xi.name="StarJets";Xi.visible=!1;Kt.add(Xi);new I(0,1,0);function gw(i,e){for(;Xi.children.length;){const t=Xi.children.pop();t.geometry?.dispose?.(),t.material&&(t.material.map?.dispose?.(),t.material.dispose())}Xi.visible=!1}let bi=yi.sun,Uc=bi.haloScale,Ba=bi.coreScale,Uh=bi.lightIntensity,Na=!0;const Si=new vy(_t,new $t(Math.max(1,window.innerWidth),Math.max(1,window.innerHeight),{type:Dn,samples:8}));Si.addPass(new xy(Kt,Qt));const Oh=new Sy(new $t(1,1,{type:Dn}));Si.addPass(Oh);const _n=new Pr(new _e(window.innerWidth,window.innerHeight),.07,.014,.97);if(_n.bloomTintColors){const i=_n.bloomTintColors[2],e=_n.bloomTintColors[3],t=_n.bloomTintColors[4];i&&(i.r=.18,i.g=.16,i.b=.15),e&&(e.r=.02,e.g=.015,e.b=.015),t?.setScalar&&t.setScalar(0)}Si.addPass(_n);const Oc=sw();Si.addPass(Oc);const kt=nw();Si.addPass(kt);Si.addPass(new yy);const Wi=iw();Si.addPass(Wi);const bw=new D0;let cs=null,ut=null,wi=!0;const vw=Object.fromEntries(Io.map(i=>[i,i])),rn=new URLSearchParams(window.location.search);let Fo=Fc[rn.get("genre")]?rn.get("genre"):"free",ko=Io.includes(rn.get("layout"))?rn.get("layout"):null,In=rn.get("seed")!=null?Number(rn.get("seed"))>>>0:Math.random()*4294967295>>>0,Hn=rn.get("parts")==="tripo"||rn.get("tripo")==="1"?"tripo":"greybox";const zl=rn.get("tripoBase")||"/tripo/";let br=null,Bc=!1;const nm=(rn.get("nebula")||"").toLowerCase();let vi=Dc.includes(nm)?nm:null,oa=vi||yo(In),Hr=tg(In),da=null,Bh=null,Hd=null;const im=(rn.get("palette")||"").toLowerCase(),ag=Cr[im]?im:null;let No=ag||"oil";function Gd(){if(!it?.setLayout)return;const i=wi&&Hd?.stars||null;it.setLayout(i,In)}let Vd=.6;function Wd(i=da,e=bi){const t=(i?.flareMul??1)*(e?.flareBias??1);return Math.min(1.15,Math.max(.8,.7+.5*t))}let jd=.045;function sg(i){return i?.stars?.length?i.stars.map(e=>e.gesture||"?").join(" + "):"—"}function Fr(){const i=document.getElementById("model-hint"),e=document.getElementById("gesture-readout"),t=ut?.getConfig?.(),n=yi[Hr]||bi,a=`${oa}/${No}`,s=t?vw[t.layout]||t.layout:"—";if(e){const g=t?sg(t):"—",b=t?.language||"";e.textContent=`${g} · ${n.id} · ${a} · ${s}${b?" · "+b:""}`}if(!i)return;if(!t){i.textContent=`seed ${In} · ${n.id} · ${a}${vi?" (override)":""}`;return}const r=t.parts?.filter(g=>g.role!=="primary").map(g=>g.id).filter((g,b,m)=>m.indexOf(g)===b).join(", ")||"—",o=t.bridges?.length?` · bridge ${[...new Set(t.bridges.map(g=>g.style))].join("/")}`:"",l=t.mix||"",u=window.__starFx?" · fx flare":"",h=da?` · HG${da.hgFwd?.toFixed?.(2)??""} film${da.film?.toFixed?.(2)??""}`:"",d=ut?.getPartSlots?.()||[],f=d.length?` · parts: ${Hn} ${d.filter(g=>g.loaded).length}/${d.length} loaded`:br?` · parts: ${Hn}`:"";i.textContent=`seed ${In} · ${Fo}${l?" · "+l:""}${o} · parts: ${r}${f}${u}${h}`}function Us(){const i=ut?.getConfig?.();ii(`星云缠绕 · ${sg(i)} · ${Hr} · ${oa}/${No} · seed ${In}`,!0)}function Wo(){try{const i=new URL(window.location.href);i.searchParams.set("seed",String(In)),vi?i.searchParams.set("nebula",vi):i.searchParams.delete("nebula"),Hn==="tripo"?i.searchParams.set("parts","tripo"):i.searchParams.delete("parts"),history.replaceState(null,"",i)}catch{}}const So=[];let ti={halo:Ir(new za({map:Ln.material.map,blending:ri,premultipliedAlpha:!0,toneMapped:!1,depthTest:!1,depthWrite:!1,transparent:!0,opacity:.22})),core:Ir(new za({map:si.material.map,blending:ri,premultipliedAlpha:!0,toneMapped:!1,depthTest:!1,depthWrite:!1,transparent:!0,opacity:1}))};ti.halo.color.setScalar(.8);ti.core.color.setScalar(1.6);function xw(){const i=ti.halo,e=ti.core,t=Ln.material?.map,n=si.material?.map;ti={halo:Ir(new za({map:t,blending:ri,premultipliedAlpha:!0,toneMapped:!1,depthTest:!1,depthWrite:!1,transparent:!0,opacity:Math.min(.35,(bi.haloOpacity||.5)*.45)})),core:Ir(new za({map:n,blending:ri,premultipliedAlpha:!0,toneMapped:!1,depthTest:!1,depthWrite:!1,transparent:!0,opacity:1}))},ti.halo.color.setScalar(.75),ti.core.color.setScalar(Math.min(1.35,Math.max(.85,(bi.hdrCore||2.2)*.42)));for(const a of So)a.halo.material=ti.halo,a.core.material=ti.core;i?.dispose?.(),e?.dispose?.()}function rg(i){for(const t of So)Kt.remove(t.halo),Kt.remove(t.core);if(So.length=0,!wi||!i?.stars)return;const e=i.stars[0]?.radius||zr;i.stars.slice(1).forEach(t=>{const n=Math.max(.22,t.radius/e*.9),a=new Rc(ti.halo),s=new Rc(ti.core);a.position.fromArray(t.center),s.position.fromArray(t.center),s.renderOrder=11,a.renderOrder=10,Kt.add(a),Kt.add(s),So.push({halo:a,core:s,k:n})})}function og(i){const e=yi[i]||yi.sun;Hr=e.id,bi=e,Uc=e.haloScale,Ba=e.coreScale,Uh=e.lightIntensity,tm(Ln,e.haloStops,e.hdrHalo,e.haloOpacity),tm(si,e.coreStops,e.hdrCore,1),Ln.scale.setScalar(Uc),si.scale.setScalar(Ba),ps.color.setHex(e.lightColor),ps.intensity=Uh*Q0,ps.decay=e.lightDecay;const t=e.warmth;if(Nc.color.setRGB(1,.88-.25*(1-t),.62+.3*(1-t)),Nc.intensity=1.45,kc.color.setRGB(.35+.25*(1-t),.7,.85+.15*(1-t)),kc.intensity=1.65,zd.intensity=.55,it?.uniforms){const[n,a,s]=e.nebulaColor;it.uniforms.uStarColor.value.setRGB(n,a,s),it.uniforms.uStarPower.value=e.starPower}if(kt?.uniforms?.uTint){const n=e.nebulaColor[0]*.22+.78,a=e.nebulaColor[1]*.18+.72,s=e.nebulaColor[2]*.16+.68;kt.uniforms.uTint.value.setRGB(n,a,s)}return xw(),e}function qd(i=In,{forceNebula:e=vi}={}){const t=og(tg(i));Hr=t.id;const n=pw(i,t);gw(),kt&&(kt.enabled=fu),window.__starFx={jets:n.jets,flare:n.flare,axis:n.axis.toArray()};let a=null;it?.setLookFromSeed?(a=it.setLookFromSeed(i,{forceLook:e,forcePalette:ag,starLook:t}),oa=a?.look?.id||e||yo(i),No=a?.palette?.id||No,da=a?.optics||null):it?.setLook?(oa=e||yo(i),a=it.setLook(oa,{seed:i,starLook:t}),da=a?.optics||null):oa=e||yo(i);const s=da||fs[oa]||{},r=Wd(s,t),o=s.grainMul??1;if(kt?.uniforms&&(kt.uniforms.uFlare.value=Vd*r,gg()||(kt.uniforms.uRays.value=0)),Wi?.uniforms&&(Wi.uniforms.uGrain.value=jd*o),it&&kr&&Oo){const l=it.uniforms.uIntensity.value;kr.value=String(l),Oo.textContent=Number(l).toFixed(2)}return Lw(),Fr(),{star:t,nebulaLook:oa,optics:da}}const pn={view:null,distance:21.84,pendingT:!1,userMoved:!1,wait:0};Tn.addEventListener("start",()=>{pn.userMoved=!0});function lg(){const i=it?.uniforms;return i?.uStarsPos?.value?.[0]&&i?.uCenter?.value?i.uStarsPos.value[0].clone().add(i.uCenter.value):ja.clone()}function _w(){const i=[],e=ut?.group;return e&&e.traverse(t=>{t.isMesh&&t.visible&&i.push(t)}),i}function Mw(i=1500){const e=[],t=ut?.group;if(!t)return e;const n=[];t.traverse(r=>{r.isMesh&&r.visible&&!String(r.name).startsWith("orbit_")&&n.push(r)});const a=new we,s=new I;for(const r of n){const o=r.geometry?.attributes?.position;if(!o)continue;const l=r.isInstancedMesh?r.count:1,c=Math.max(1,Math.floor(i/n.length/l)),u=Math.max(1,Math.floor(o.count/c));for(let h=0;h<l;h++){r.isInstancedMesh?(r.getMatrixAt(h,a),a.premultiply(r.matrixWorld)):a.copy(r.matrixWorld);for(let d=0;d<o.count;d+=u)e.push(s.fromBufferAttribute(o,d).applyMatrix4(a).clone())}}return e}function Xd(i={}){ut?.updateOrbit?.(0),ut?.group?.updateMatrixWorld?.(!0);const e=(i.seed??ut?.getConfig?.()?.seed??In)>>>0,t=it?.uniforms?.uBaked?.value>.5,n=Mw(),a=Y2({THREE:vM,seed:e,target:(i.target||Tn.target).clone(),star:i.star||lg(),distance:i.distance??pn.distance,fov:i.fov??Qt.fov,aspect:Qt.aspect,occluders:_w(),transmittance:t&&it?.starTransmittance?s=>it.starTransmittance(s,0):null,starRadius:Math.max(.2,(typeof Ba=="number"?Ba:.7)*.5),hullSamples:n,fit:i.fit??pn.multiStar?{cov:.78,minDist:Tn.minDistance+4,clearance:2.5}:null,contentPoints:yw(n)});return ut?.updateOrbit?.(pn.lastT||0),ut?.group?.updateMatrixWorld?.(!0),a}function yw(i){const e=i.slice(),t=it?.uniforms,n=t?.uStarCount?.value||0;for(let a=0;a<n;a++){const s=t.uStarsPos.value[a].clone().add(t.uCenter.value),r=Math.max(.8,(t.uR?.value||8)*(t.uStarsScale?.value?.[a]||.1)*.25);for(const o of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]])e.push(s.clone().add(new I(...o).multiplyScalar(r)))}return n||e.push(lg()),e}const ni={pending:!1,wait:0,cv:null,gain:null,rt:null};function cg(){const i=it?.uniforms;if(!i?.uPc26Gain)return null;const e=192,t=108;ni.rt||(ni.rt=new $t(e,t,{type:Kn,depthBuffer:!0}));const n={h25:i.uPc25Hue.value,h26:i.uPc26Hue.value};i.uPc25Hue.value=0,i.uPc26Hue.value=0;const a=_t.getRenderTarget(),s=new Ue;_t.getClearColor(s);const r=_t.getClearAlpha();_t.setRenderTarget(ni.rt),_t.setClearColor(0,1),_t.clear(!0,!0,!0),_t.render(Kt,Qt);const o=new Float32Array(e*t*4);_t.readRenderTargetPixels(ni.rt,0,0,e,t,o),_t.setRenderTarget(a),_t.setClearColor(s,r),i.uPc25Hue.value=n.h25,i.uPc26Hue.value=n.h26;const l=_t.toneMappingExposure;let c=0,u=0,h=0;for(let g=0;g<e*t;g++){const b=y=>Math.pow(Math.min(1,Math.max(0,y*l)),.45454545454545453),m=b(o[g*4]),p=b(o[g*4+1]),v=b(o[g*4+2]),M=Math.max(m,p,v),_=Math.min(m,p,v),E=M>0?(M-_)/M:0;if(M<.08||E<.15)continue;const w=M-_;let T=M===m?(p-v)/w%6:M===p?(v-m)/w+2:(m-p)/w+4;T*=Math.PI/3;const S=E*M;c+=S*Math.cos(T),u+=S*Math.sin(T),h+=S}const d=h>0?1-Math.hypot(c,u)/h:0,f=1-Math.min(1,Math.max(0,(d-.05)/.25));return i.uPc26Gain.value=f,ni.cv=d,ni.gain=f,{cv:d,gain:f}}function Sw(){ni.pending&&it?.uniforms?.uBaked?.value>.5&&(pn.pendingT&&!pn.userMoved||ni.wait-- >0||(ni.pending=!1,cg()))}function ww(){if(!pn.pendingT||pn.userMoved||!(it?.uniforms?.uBaked?.value>.5)||pn.wait-- >0)return;pn.pendingT=!1;const i=Xd();pn.view=i,Qt.position.copy(i.position),Qt.lookAt(Tn.target),Tn.update?.()}function Tw(i,e=!1){if(!i||!e&&i.layout===Bh)return;Bh=i.layout;let t=zr*1.4;for(const r of i.stars||[]){const o=r.center||[0,0,0];t=Math.max(t,Math.hypot(o[0]||0,o[1]||0,o[2]||0)+(r.radius||0)*1.35)}const n=(i.stars||[]).length>1,a=n?Math.max(22,t*1.9):Math.max(20,t*1.95);pn.distance=a,pn.multiStar=n,pn.userMoved=!1;const s=Xd({distance:a});Qt.position.copy(s.position),Qt.lookAt(Tn.target),pn.view=s,ni.pending=!0,ni.wait=12,pn.pendingT=!0,pn.wait=8,Tn.update?.()}function am(i){Hd=i||null,ut&&(ut._specMatsDirty=!0),rg(i),Gd(),Tw(i,!0),Fr()}function Ew(i,e=zr){const t=new li().setFromObject(i),n=t.getSize(new I),a=t.getCenter(new I),s=Math.max(n.x,n.y,n.z)||1,r=e*2/s;i.position.sub(a),i.scale.setScalar(r);const o=new Mn;o.name="MegastructureRoot",o.add(i);const c=new li().setFromObject(o).getCenter(new I);return o.position.sub(c),o}function Aw(i){i.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.material){const t=Array.isArray(e.material)?e.material:[e.material];for(const n of t){for(const a of Object.keys(n)){const s=n[a];s&&s.isTexture&&s.dispose()}n.dispose()}}})}function ug(){cs&&(Kt.remove(cs),Aw(cs),cs=null),ut&&(Kt.remove(ut.group),ut.dispose(),ut=null)}async function Rw(){if(Bc)return br;Bc=!0;try{const e=`${zl.endsWith("/")?zl:`${zl}/`}manifest.json`,t=await fetch(e,{cache:"no-cache"});if(!t.ok){console.warn("[tripo] manifest missing",e,t.status);const n=document.getElementById("model-hint");return n&&!br&&(n.dataset.tripoHint="Tripo manifest 404 — toggle disabled"),null}return br=await t.json(),br}catch(i){return console.warn("[tripo] manifest fetch failed",i),null}}function hg(){const i=document.getElementById("tripo-parts");i&&(i.checked=Hn==="tripo")}async function Zi(){ug(),wi=!0;const i=document.getElementById("perf-mode")?.checked??!1;Hn==="tripo"&&await Rw(),(rn.get("glyphseg")==="1"||rn.get("glyphseg")==="lo")&&((rn.get("glyphsegbudget")||rn.get("glyphsegfull"))&&hS(+rn.get("glyphsegbudget"),+rn.get("glyphsegfull")),await pS(),dS(!0,{preferLo:rn.get("glyphseg")==="lo",cheap:rn.get("quality")==="perf"}),window.__glyphSegInfo=fS),ut=q2({radius:zr,perfMode:i,genre:Fo,layout:ko,seed:In,style:rn.get("style")==="hard"?"hard":"organic",partMode:Hn,tripo:{manifest:br,base:zl}}),Kt.add(ut.group),ut.onRebuild(am),ut.onPartsLoaded?.(()=>Fr()),am(ut.getConfig()),hg(),Us(),Kd(),Fr()}function Kd(){document.querySelectorAll("[data-genre]").forEach(i=>i.classList.toggle("active",i.dataset.genre===Fo)),document.querySelectorAll("[data-layout]").forEach(i=>i.classList.toggle("active",(i.dataset.layout||null)===(ko||"")||!ko&&i.dataset.layout==="auto"))}async function Yd(i){ii(`加载模型… ${i.split("/").pop()}`),ug(),wi=!1,rg(null),Gd(),Bh=null;try{const t=(await bw.loadAsync(i)).scene;t.traverse(n=>{if(!n.isMesh)return;n.castShadow=!1,n.receiveShadow=!1;const s=(Array.isArray(n.material)?n.material:[n.material]).map(r=>{if(!r)return r;if(r.isMeshStandardMaterial)return r.color?.setHex?.(0),r.metalness=0,r.roughness=1,r.emissive?.setHex?.(0),r.map=null,r.envMap=null,r.envMapIntensity=0,r.side=Mi,r.toneMapped=!1,r;const o=new Oa({color:0,map:null,metalness:0,roughness:1,emissive:0,envMap:null,envMapIntensity:0,side:Mi,depthWrite:!0,depthTest:!0,transparent:!!r.transparent,opacity:r.opacity??1,toneMapped:!1});return r.dispose?.(),o});n.material=Array.isArray(n.material)?s:s[0]}),cs=Ew(t,zr),Kt.add(cs),ii(`已加载: ${i.split("/").pop()}`,!0),document.getElementById("model-hint").textContent=`当前: ${i.length>60?i.slice(0,57)+"…":i}`}catch(e){console.error(e),ii(`加载失败，回退程序化: ${e.message||e}`),Zi()}}function Pw(){return new URLSearchParams(window.location.search).get("model")}document.getElementById("auto-rotate").addEventListener("change",i=>{Tn.autoRotate=i.target.checked});const sm=document.getElementById("exposure"),Cw=document.getElementById("exposure-val");sm.addEventListener("input",()=>{const i=parseFloat(sm.value);_t.toneMappingExposure=i,Cw.textContent=i.toFixed(2)});const dg=document.getElementById("bloom-enabled"),Uo=document.getElementById("bloom"),fg=document.getElementById("bloom-val");function pg(){Na=dg.checked,_n.enabled=Na,_n.strength=parseFloat(Uo.value),fg.textContent=_n.strength.toFixed(2),Uo.disabled=!Na}dg.addEventListener("change",pg);Uo.addEventListener("input",()=>{_n.strength=parseFloat(Uo.value),fg.textContent=_n.strength.toFixed(2)});pg();function mg(i,e,t,n){const a=document.getElementById(i),s=document.getElementById(e),r=document.getElementById(t),o=()=>{const l=a?a.checked:!0,c=s?parseFloat(s.value):1;s&&(s.disabled=!l),r&&(r.textContent=c.toFixed(2)),n(l,c)};a?.addEventListener("change",o),s?.addEventListener("input",o),o()}let fu=!0,Jd=!0;const gg=()=>document.getElementById("perf-mode")?.checked??!1,bg=()=>{Wd(),kt.uniforms.uRays.value=0};mg("flare-enabled","flare","flare-val",(i,e)=>{fu=i,kt.enabled=i,Vd=e;const t=Wd();kt.uniforms.uFlare.value=e*t,bg()});mg("grain-enabled","grain","grain-val",(i,e)=>{Jd=i,Wi.enabled=i,jd=e;const t=da?.grainMul??1;Wi.uniforms.uGrain.value=e*t});const kr=document.getElementById("nebula"),Oo=document.getElementById("nebula-val");kr.addEventListener("input",()=>{const i=parseFloat(kr.value);it?.setIntensity(i),Oo.textContent=i.toFixed(2)});function Lw(){if(document.querySelectorAll("#nebula-look-row [data-nebula]").forEach(e=>{const t=e.dataset.nebula,n=t==="auto"?!vi:vi===t;e.classList.toggle("active",n)}),!it||!kr||!Oo)return;const i=it.uniforms.uIntensity.value;kr.value=String(i),Oo.textContent=Number(i).toFixed(2)}function Dw(i,{pushUrl:e=!0}={}){i==="auto"?vi=null:Dc.includes(i)?vi=i:vi=null,qd(In,{forceNebula:vi}),e&&Wo(),Us()}document.getElementById("nebula-look-row")?.addEventListener("click",i=>{const e=i.target.closest("[data-nebula]");e&&Dw(e.dataset.nebula)});const pu=document.getElementById("perf-mode");function vg(){const i=pu?.checked?2:4;for(const e of[Si.renderTarget1,Si.renderTarget2])e&&e.samples!==i&&(e.samples=i,e.dispose())}vg();function xg(){if(vg(),!it)return;const i=pu.checked;it.setQuality(i),ut&&ut.setPerfMode(i),bg()}pu.addEventListener("change",xg);const ms=document.getElementById("tripo-parts");function _g(){Hn=ms?.checked?"tripo":"greybox",Hn==="tripo"&&!Bc&&wi?Zi():ut?.setPartMode?ut.setPartMode(Hn):wi&&Zi(),Wo(),Fr()}ms&&(ms.checked=Hn==="tripo",ms.addEventListener("change",_g));window.addEventListener("keydown",i=>{if(!(i.target&&/^(INPUT|TEXTAREA|SELECT)$/i.test(i.target.tagName))&&(i.key==="t"||i.key==="T")){if(!ms)return;ms.checked=!ms.checked,_g()}});document.getElementById("use-procedural")?.addEventListener("click",()=>{Zi()});document.getElementById("genre-row")?.addEventListener("click",i=>{const e=i.target.closest("[data-genre]");e&&(Fo=e.dataset.genre,Kd(),wi&&ut?.setGenre?(ut.setGenre(Fo),Us()):Zi())});document.getElementById("layout-row")?.addEventListener("click",i=>{const e=i.target.closest("[data-layout]");e&&(ko=e.dataset.layout==="auto"?null:e.dataset.layout,Kd(),wi&&ut?.setLayout?(ut.setLayout(ko),Us()):Zi())});document.getElementById("reroll-kitbash")?.addEventListener("click",()=>{In=Math.random()*4294967295>>>0,vi=null,wi&&ut?.reroll?ut.reroll(In):Zi(),qd(In,{forceNebula:null}),Wo(),Us()});const zh=document.getElementById("model-file");document.getElementById("pick-model").addEventListener("click",()=>zh.click());zh.addEventListener("change",()=>{const i=zh.files?.[0];if(!i)return;const e=URL.createObjectURL(i);Yd(e)});let wo=0;window.addEventListener("dragenter",i=>{i.preventDefault(),wo++,Bd.classList.remove("hidden")});window.addEventListener("dragleave",i=>{i.preventDefault(),wo=Math.max(0,wo-1),wo===0&&Bd.classList.add("hidden")});window.addEventListener("dragover",i=>i.preventDefault());window.addEventListener("drop",i=>{i.preventDefault(),wo=0,Bd.classList.add("hidden");const e=i.dataTransfer?.files?.[0];if(!e)return;if(!/\.(glb|gltf)$/i.test(e.name)&&!e.type.includes("gltf")){ii("请拖入 .glb / .gltf 文件");return}const t=URL.createObjectURL(e);Yd(t)});function Mg(){const i=window.innerWidth,e=window.innerHeight;Qt.aspect=i/e,Qt.updateProjectionMatrix(),_t.setPixelRatio(Math.min(window.devicePixelRatio||1,Z0)),_t.setSize(i,e),Si.setSize(i,e),_n.setSize(i,e),_t.getDrawingBufferSize(gs),Wi.uniforms.uRes.value.copy(gs)}const gs=new _e;window.addEventListener("resize",Mg);Mg();let hh=0,rm=performance.now(),Nl=[],om=!1,Hh=0,Gh=0;const Iw=new Ld;function Fw(i){hh++;const e=i-rm;if(e>=500){const t=hh*1e3/e;if(hh=0,rm=i,lw.textContent=t.toFixed(1),cw.textContent=Hh.toLocaleString(),uw.textContent=String(Gh),performance.memory?$p.textContent=`${(performance.memory.usedJSHeapSize/(1024*1024)).toFixed(1)} MB`:$p.textContent="n/a",!om)if(Nl.push(t),i>=5e3){const n=Nl.reduce((a,s)=>a+s,0)/Nl.length;em.textContent=n.toFixed(1),console.log(`[nebula-tripo-demo] Average FPS after 5s idle orbit: ${n.toFixed(2)} (${Nl.length} samples, tris=${Hh}, draws=${Gh}, bloom=${Na}, flare=${fu}, grain=${Jd}, perfMode=${pu.checked}, procedural=${wi})`),om=!0}else em.textContent="…"}}let lm=[],cm=999;const um=new Ue;function kw(){if(++cm>30){cm=0;const e=new Set;(ut?.group||cs)?.traverse?.(t=>{const n=t.material?.userData?.starRim;n&&e.add(n)}),lm=[...e]}um.copy(ps.color).lerp(new Ue(1,1,1),.55);const i=Math.max(.35,Math.min(1,typeof la=="number"?la:1));for(const e of lm)e.uStarPos.value.copy(ja),e.uRimCol.value.copy(um),e.uRimStr.value=i}let la=1,hm=1,dm=0,yg=1,dh=0;function Sg(){requestAnimationFrame(Sg);const i=Iw.getElapsedTime(),e=performance.now();_t.info.reset(),it?.update(i,Qt),ut?.updateOrbit?.(i),pn.lastT=i,ww(),Sw(),dh++;const t=(ut?.getConfig?.()?.stars?.length||1)>1,n=1+.036*Math.sin(i*1.7);(!t||dh%4===0)&&(hm=it?.starTransmittance?it.starTransmittance(Qt.position,0):1);{let T=(e-dm)/1e3;dm=e,T>0||(T=1/60),T=Math.min(T,.1);const S=typeof window.__pc25LosTau=="number"?window.__pc25LosTau:.32,y=S>0?1-Math.exp(-T/S):1;la+=(hm-la)*y,globalThis.__pc25LosT=la}yg=1;const a=la,s=2.4*(1-Math.exp(-(bi.hdrCore||2)/2)),r=1.15*(1-Math.exp(-(bi.hdrHalo||.95)/1)),l=(it?.uniforms?.uDensScale?.value||1)>1.6,c=la,u=Math.max(0,Math.min(1,c)),h=Math.pow(Math.max(u,l?.14:.2),l?.62:.34);it?.uniforms?.uStructGlow&&(it.uniforms.uStructGlow.value=h),it?.uniforms?.uStarVis&&(it.uniforms.uStarVis.value=u);const d=kt?.uniforms?.uFlareTLo?.value??.04,f=kt?.uniforms?.uFlareTHi?.value??.12,g=Math.min(1,Math.max(0,(c-d)/Math.max(f-d,1e-4))),b=g*g*(3-2*g),m=Math.pow(l?.14:.2,l?.62:.34),p=m+(1-m)*b,v=p;si.material.color.setScalar(s*Math.max(.18,v)),Ln.material.color.setScalar(r*Math.max(.22,v)*1.35);const M=1.28+1.05*p;if(Ln.material.opacity=Math.min(.95,(bi.haloOpacity||.28)*M*Math.max(.28,v)),si.visible=v>.004,Ln.visible=v>.012&&Ln.material.opacity>.006,kt?.uniforms?.uOcclusion&&(kt.uniforms.uOcclusion.value=c,kt.uniforms.uStructOcc.value=1),kt?.uniforms&&(kt.uniforms.uRays.value=0,gg()&&kt.uniforms.uDirt&&(kt.uniforms.uDirt.value=0),t&&(kt.uniforms.uDirt&&(kt.uniforms.uDirt.value=Math.min(kt.uniforms.uDirt.value,.25)),kt.uniforms.uFlare&&(kt.uniforms.uFlare.value=Math.min(kt.uniforms.uFlare.value,Vd*.75)))),Na){const T=t?.28:1;_n.strength=parseFloat(Uo.value)*(.12+.4*h)*T,_n.threshold!=null&&(_n.threshold=.992-.01*h),_n.radius!=null&&(_n.radius=(t?.003:.005)+.002*h)}Wi?.uniforms&&t&&(Wi.uniforms.uGrain.value=Math.min(Wi.uniforms.uGrain.value,jd*.35)),si.scale.setScalar(Ba*n);const _=Math.min(Math.max(Uc*(.42+.16*p),.42),.75);Ln.scale.setScalar(_*.78*(1+.004*Math.sin(i*1.7)));const E=l?.97:1,w=Math.max(.08,(.2+.5*Math.max(u,.05))*E);if(ps.intensity=Uh*Q0*n*w,zd.intensity=(.18+.22*Math.max(u,.15))*E,!t||dh%2===0)for(const T of So)T.core.scale.setScalar(Ba*T.k*n),T.halo.scale.setScalar(Uc*T.k*(1+.03*Math.sin(i*1.7+1))),T.core.material&&(T.core.material.opacity=v),T.halo.material&&(T.halo.material.opacity=Math.min(.4,(bi.haloOpacity||.5)*.52)*Math.max(.06,v)),T.core.visible=v>.015,T.halo.visible=v>.06;if(Xi.visible=!1,Xi.visible){const S=(.88+.12*Math.sin(i*2.1))*(.5+.45*a);for(const y of Xi.userData.mats||[])y.opacity=(y._baseOpacity??.85)*S}if(Tn.update(),it?.ensureVolOccMask?.(_t,Qt),it?.ensureDepth?.(_t,Kt,Qt),mw(),Na||fu||Jd){_t.getDrawingBufferSize(gs);const T=it?.getDepthTexture?.()||null;rw(Oc,T,Oh.renderTarget.texture),Oc.enabled=Na,Oh.enabled=Na,kw(),ow(kt,Qt,ja,gs.x,gs.y,{depthTex:T,volOccTex:it?.getVolOccMask?.()||null,hullDepthTex:it?.getHullDepthTexture?.()||null,volOccScalar:la,coreRadius:Ba*.5}),Wi.uniforms.uTime.value=i%1e3,Si.render()}else _t.render(Kt,Qt);Hh=_t.info.render.triangles,Gh=_t.info.render.calls,Fw(e)}ii("初始化…");og(Hr);Wo();const fm=Pw();try{fm?Yd(fm).catch(i=>{console.error(i);try{Zi()}catch(e){console.error(e)}}):Zi()}catch(i){console.error(i),ii(`巨构创建失败: ${i.message||i}`)}Sg();_t.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),console.warn("[nebula] WebGL context lost"),window.__ctxLost=(window.__ctxLost||0)+1},!1);_t.domElement.addEventListener("webglcontextrestored",()=>{console.warn("[nebula] WebGL context restored -> reload"),window.location.reload()},!1);window.__nebulaDemo={camera:Qt,controls:Tn,scene:Kt,starHalo:Ln,starCore:si,jetGroup:Xi,bloomPass:_n,bloomMetalKillPass:Oc,flarePass:kt,renderer:_t,composer:Si,starPos:ja,getStarOcc:()=>la,getStructOcc:()=>yg,getConfig:()=>ut?.getConfig?.(),getHeroView:i=>Xd(i),getHeroMeta:()=>pn.view?.meta||null,getHueMeas:()=>({cv:ni.cv,gain:ni.gain}),measureBaseHueSpread:()=>cg(),getNebula:()=>it,getStarFx:()=>window.__starFx,getPartSlots:()=>ut?.getPartSlots?.()||[],getPartMode:()=>ut?.getPartMode?.()||Hn,setPartMode:i=>(Hn=i==="tripo"?"tripo":"greybox",Hn==="tripo"&&!Bc&&wi?Zi():ut?.setPartMode?.(Hn),hg(),Wo(),Fr(),Hn),getProcedural:()=>ut};requestAnimationFrame(()=>{setTimeout(()=>{dw().then(()=>{it&&it.uniforms.uStarPos.value.copy(ja),ut?.group&&ut.group.traverse(i=>{const e=i.material?.userData?.starRim;e?.uStarPos&&e.uStarPos.value.copy(ja)}),xg(),Us()}).catch(i=>{console.error(i),ii(`星云加载失败: ${i.message||i}`)})},0)});
